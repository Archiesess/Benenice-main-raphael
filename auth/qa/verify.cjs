/* Optional browser checks with synthetic PHP responses only. No email or account requests
   reach a real service; use the same existing Playwright runtime as shared/qa/verify.cjs. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.BENENICE_PLAYWRIGHT_MODULE || 'playwright');
const base = process.env.BENENICE_BASE_URL || 'http://127.0.0.1:8000';
const captures = process.env.BENENICE_AUTH_CAPTURES;
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.BENENICE_BROWSER_PATH || chromium.executablePath() });
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const errors = [], posts = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*.php', route => {
    const request = route.request();
    posts.push({ path: new URL(request.url()).pathname, method: request.method(), fields: Object.fromEntries(new URLSearchParams(request.postData())) });
    return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ ok: true, message: 'Synthetic QA verification response.' }) });
  });
  const capture = async name => {
    if (!captures) return;
    fs.mkdirSync(captures, { recursive: true });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(captures, name + '.png') });
  };
  const openLogin = async () => {
    await page.locator('[data-open-auth="login"]').click();
    await page.locator('#benenice-auth #login-form').waitFor({ state: 'visible' });
  };
  const fits = async label => {
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, label + ': page overflow');
    assert.equal(await page.locator('#benenice-auth').evaluate(n => n.scrollWidth > n.clientWidth + 1), false, label + ': dialog overflow');
    assert.equal(await page.locator('#benenice-auth .ui-control:visible').evaluateAll(nodes => nodes.every(n => { const r = n.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth + 1; })), true, label + ': field bounds');
  };
  try {
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(base + '/');
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator('.header-actions').isVisible(), true);
      await page.locator('[data-open-cart]').click();
      assert.equal(await page.locator('#benenice-menu').getAttribute('aria-labelledby'), 'bn-cart-title');
      assert.equal(await page.locator('.bn-cart-empty').isVisible(), true);
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('[data-open-cart]').evaluate(n => n === document.activeElement), true);
      await openLogin();
      assert.equal(await page.locator('#benenice-auth').evaluate(n => n.matches(':modal')), true);
      await fits('login ' + width);
      await page.locator('#login-btn').click();
      assert.match(await page.locator('#email-error').textContent(), /valid email/);
      await page.locator('#create-account-link').click();
      await page.locator('#benenice-auth #step1Form').waitFor({ state: 'visible' });
      await fits('signup ' + width);
      await page.locator('#emailInput').fill('popup@example.test');
      await page.locator('#codeInput').fill('123456');
      await page.locator('#step1Form button[type="submit"]').click();
      await page.locator('#step2Form').waitFor({ state: 'visible' });
      await fits('signup details ' + width);
      if (width === 1440 || width === 390) await capture('signup-details-' + width);
      await page.locator('#benenice-auth a[href$="login.html"]').click();
      await page.locator('#login-form').waitFor({ state: 'visible' });
      if (width === 1440 || width === 390) await capture('login-' + width);
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('#benenice-auth').isVisible(), false);
      assert.equal(await page.locator('[data-open-auth="login"]').evaluate(n => n === document.activeElement), true);
      console.log(`PASS ${width}px: navbar actions, direct empty cart, login/signup/details popups, fit, Escape and native focus return`);
    }

    await page.goto(base + '/');
    await page.getByRole('button', { name: 'Explore our menu', exact: true }).click();
    const add = page.getByRole('button', { name: 'Add Chicken Poppers to demo cart', exact: true });
    await add.click(); await add.click();
    assert.equal(await page.locator('[data-cart-count]').textContent(), '2');
    await page.keyboard.press('Escape');
    await page.locator('[data-open-cart]').click();
    assert.equal(await page.locator('.bn-cart-item').count(), 1);
    await page.getByRole('button', { name: 'Increase Chicken Poppers quantity', exact: true }).click();
    assert.equal(await page.locator('[data-cart-count]').textContent(), '3');
    await page.getByRole('button', { name: 'Decrease Chicken Poppers quantity', exact: true }).click();
    assert.equal(await page.locator('[data-cart-count]').textContent(), '2');
    await page.keyboard.press('Escape');
    await openLogin();
    await page.locator('#email').fill('popup@example.test');
    await page.locator('#password').fill('synthetic-demo-password');
    await page.locator('#login-btn').click();
    assert.match(await page.locator('#form-status').textContent(), /Ready to authenticate/);
    assert.equal(await page.locator('[data-open-auth="login"]').textContent(), 'Log in');
    await page.locator('.bn-auth-close').click();
    await openLogin();
    assert.equal(await page.locator('#password').inputValue(), '');
    await page.locator('#create-account-link').click();
    await page.locator('#emailInput').fill('popup@example.test');
    const before = posts.length;
    await page.locator('#sendCodeBtn').click();
    await page.waitForFunction(() => !document.querySelector('#sendCodeBtn').disabled);
    assert.equal(posts.length, before + 1, 'one verification request per click');
    await page.keyboard.press('Escape');
    await page.locator('[data-open-cart]').click();
    assert.equal(await page.locator('[data-cart-count]').textContent(), '2');
    await page.getByRole('button', { name: 'Remove Chicken Poppers from demo cart', exact: true }).click();
    assert.equal(await page.locator('[data-cart-count]').textContent(), '0');
    await page.keyboard.press('Escape');
    console.log('PASS quantity badge, retained cart across account popup, unchanged login placeholder and verification request contract, cleared passwords on close');

    await page.route('**/login.html', route => route.fulfill({ status: 503, body: 'Synthetic unavailable fixture' }));
    await page.locator('[data-open-auth="login"]').click();
    await page.getByRole('button', { name: 'Try again', exact: true }).waitFor();
    assert.match(await page.getByRole('link', { name: 'Open full page', exact: true }).getAttribute('href'), /login.html$/);
    await page.unroute('**/login.html');
    await page.getByRole('button', { name: 'Try again', exact: true }).click();
    await page.locator('#login-form').waitFor({ state: 'visible' });
    await page.keyboard.press('Escape');
    assert(posts.every(p => p.method === 'POST' && ['/signin/LogIN/send_code.php', '/signin/LogIN/verify_code.php'].includes(p.path) && p.fields.email === 'popup@example.test'));
    assert.deepEqual(errors, []);
    console.log('PASS unavailable-form recovery, existing PHP paths only, no script exceptions or new authentication/payment endpoints');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
