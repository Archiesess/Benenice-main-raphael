"""Copy pinned skill folders or check their entrypoints. No upstream code is run."""

import argparse
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile


ROOT = Path(__file__).resolve().parent.parent


def problems(folder, skill):
    issues = []
    for relative, expected in skill["checks"].items():
        path = folder / relative
        if not path.is_file():
            issues.append("missing " + relative)
        elif hashlib.sha256(path.read_bytes()).hexdigest() != expected:
            issues.append("fingerprint mismatch: " + relative)
    if "expectedEngineVersion" in skill:
        version_file = folder / "scripts" / "VERSION"
        if not version_file.is_file():
            issues.append("missing scripts/VERSION")
        elif version_file.read_text().strip() != skill["expectedEngineVersion"]:
            issues.append("engine version mismatch")
    return issues


def run_git(*args):
    subprocess.run(["git", *args], check=True)


def install(destination, skill):
    target = destination / skill["name"]
    if target.exists() or target.is_symlink():
        issues = problems(target, skill)
        if issues:
            raise ValueError(str(target) + ": " + "; ".join(issues)
                             + ". Existing installation was not changed.")
        print("PRESENT " + skill["name"] + " (entrypoint matches; left unchanged)")
        return

    with tempfile.TemporaryDirectory(prefix="benenice-skill-") as temporary:
        checkout = Path(temporary) / "source"
        checkout.mkdir()
        run_git("init", "--quiet", str(checkout))
        run_git("-C", str(checkout), "remote", "add", "origin", skill["repository"])
        run_git("-C", str(checkout), "fetch", "--quiet", "--depth", "1",
                "origin", skill["commit"])
        run_git("-c", "core.autocrlf=false", "-C", str(checkout),
                "checkout", "--quiet", "--detach", "FETCH_HEAD")
        actual = subprocess.check_output(
            ["git", "-C", str(checkout), "rev-parse", "HEAD"], text=True
        ).strip()
        if actual != skill["commit"]:
            raise ValueError("Fetched commit did not match the pin")
        source = checkout / skill["sourcePath"]
        issues = problems(source, skill)
        if issues:
            raise ValueError(skill["name"] + ": " + "; ".join(issues))
        destination.mkdir(parents=True, exist_ok=True)
        # Stage a complete copy before making the installed folder visible.
        with tempfile.TemporaryDirectory(prefix=".benenice-stage-", dir=destination) as stage:
            staged = Path(stage) / skill["name"]
            shutil.copytree(source, staged)
            if target.exists() or target.is_symlink():
                raise ValueError("Destination appeared during setup; left unchanged: " + str(target))
            staged.rename(target)
        print("INSTALLED " + skill["name"] + " @ " + skill["commit"])


def main():
    manifest = json.loads((ROOT / "tools" / "skills-lock.json").read_text())
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["install", "check"])
    parser.add_argument("--skills-dir", type=Path, default=ROOT / ".agents" / "skills",
                        help="Destination/installation directory; defaults to project .agents/skills")
    parser.add_argument("--skill", action="append", choices=[s["name"] for s in manifest["skills"]],
                        help="Limit to this skill; repeat to select several")
    args = parser.parse_args()
    destination = args.skills_dir.expanduser().resolve()
    failures = 0
    for skill in manifest["skills"]:
        if args.skill and skill["name"] not in args.skill:
            continue
        try:
            if args.action == "install":
                install(destination, skill)
            else:
                issues = problems(destination / skill["name"], skill)
                if issues:
                    raise ValueError("; ".join(issues))
                print("MATCH " + skill["name"])
        except (OSError, ValueError, subprocess.CalledProcessError) as error:
            failures += 1
            print("FAIL " + skill["name"] + ": " + str(error), file=sys.stderr)
    print("Entrypoint/version checks only; helper contents, agent discovery, runtime downloads, "
          "and browser audits are not verified by check.")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
