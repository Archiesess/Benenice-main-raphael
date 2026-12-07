# Benenice: A Web-Based Food Ordering and Menu Management System

**Course:** Web Development  
**Section & Group:** 3-1N — Group 6  

## Frontend quick start

**Current implementation:** a root homepage with menu/cart demo popups, login/sign-up popups with standalone fallbacks, a profile editing demo, and Menu Management, Orders and Reports frontend pages. Shared styling lives in `shared/styles/`. Admin data currently uses browser localStorage; customer cart/payment previews are demonstrations. The product scope and backend architecture later in this README remain proposals, not a claim of complete integration. See [the repository map](docs/STRUCTURE.md).

Open a terminal in this repository's root directory. No database, payment account, npm installation, or build step is required to start the development server. These commands serve the existing frontend pages.

With Python 3 installed, start a local static server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

On Windows, if `python3` is unavailable:

```powershell
py -3 -m http.server 8000 --bind 127.0.0.1
```

Open [the homepage](http://127.0.0.1:8000/). Keep the terminal running; press **Ctrl+C** to stop it. Refresh after saving changes. All seven HTML pages are at the repository root:

| Page | URL |
| --- | --- |
| Home | `/` or `/index.html` |
| Login | `/login.html` |
| Sign-up | `/signin.html` |
| My profile (demo) | `/profile.html` |
| Menu Management | `/MenuManagement.html` |
| Orders | `/Order.html` |
| Reports | `/Report.html` |

Menu and customer cart remain popups on the homepage. About and Contact remain homepage sections. Navigation now includes Log in and a Cart quantity badge. The existing account links switch between login and sign-up in the popup; see [auth/README.md](auth/README.md) for completed frontend work and pending session/payment integration.

If PHP 8.x is already installed, its local development server is an alternative; do not run both servers on the same port:

```sh
php -S 127.0.0.1:8000 -t .
```

Use the same root URL and page paths. Python serves static files only; PHP is needed to execute the existing email-code endpoints. Neither command completes authentication, registration or payments. Existing PHP files and PHPMailer remain in `signin/`; this migration does not alter their contents. Both commands bind to this computer's loopback interface and are for local development.

**Current quick check:** open `/`, choose **Our menu**, add an item and inspect the demo cart. Open the authentication and admin URLs above separately. Optional browser checks and their runtime requirements are documented in [the repository map](docs/STRUCTURE.md#verification). These checks use synthetic data and do not validate live backend services.

**Troubleshooting:**

- **Command not found:** install Python 3 or use the PHP alternative if available; reopen the terminal after installation.
- **Port already in use:** stop your other server or replace `8000` with `8001` in both command and URL.
- **404:** confirm the terminal is in the repository root and the requested file exists. Use the root page URLs above; former nested HTML paths have moved and are not redirected.
- **Edits not visible:** save the file and refresh the browser; check developer tools for console/network errors.

### Frontend workflow documents

| File | Purpose |
| --- | --- |
| [FRONTEND_DEVELOPER_GUIDE.md](FRONTEND_DEVELOPER_GUIDE.md) | Draft tasks by window, Figma references, acceptance checks, and open scope decisions. |
| [AGENTS.md](AGENTS.md) | Repository instructions for coding agents. Attach explicitly in agents that do not read this file automatically. |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Draft local contribution, verification, and review conventions. |
| [docs/SKILL_SETUP.md](docs/SKILL_SETUP.md) | Pinned Impeccable, Taste Skill, and Modern Web Guidance setup. |
| [docs/BRAND_STANDARDS.md](docs/BRAND_STANDARDS.md) | Active client brand palette, local Blue Winter/Poppins assets, readable pairings, and rollout verification. |
| [rubric.md](rubric.md) | Grading and individual-defense requirements. |

The current directory structure and routes are recorded in [docs/STRUCTURE.md](docs/STRUCTURE.md). Team ownership/review arrangements and unresolved account/payment decisions still need agreement.

### Project Team

| Role | Name |
| :--- | :--- |
| **Project Leader** | Harold Gorospe |
| **Member** | Raphael Petancio |
| **Member** | Samantha Mhillie Cunanan |
| **Member** | John Dominic San Agustin |
| **Member** | Hanzel Gueverra |

---

## 1. Project Overview

**Benenice** is a web-based food ordering and menu management system developed for a local food business that primarily serves university students while remaining open to faculty, staff, and external patrons. Built around real-world campus operations—including designated order pickup at the **PUP Lagoon** and on-campus delivery—the platform makes it easy for customers to browse available dishes, review menu details, and place prepaid orders online.

For the business owner and authorized staff, Benenice replaces manual, message-based order tracking with a centralized administrative portal for managing products, categories, item availability, order fulfillment workflows, and sales records. Beyond improving daily operations, the website serves as a dedicated digital storefront that strengthens the business's online visibility and brand presence.

---

## 2. Significance of the Study

* **Customers (Students, Faculty, and General Patrons):** Eliminates long physical waiting lines at the PUP Lagoon and removes the friction of manual order coordination. Customers benefit from real-time menu availability, transparent pricing, account-free guest checkout, and self-service order tracking using unique reference numbers.
* **Business Owner and Staff:** Reduces order-taking errors, miscommunication, and peak-hour bottlenecks through automated order calculations, structured fulfillment queues, and searchable digital sales logs. Establishing a dedicated web platform also improves **digital visibility**, enabling easier menu sharing and brand discovery across and beyond campus.
* **Future Developers and Researchers:** Provides a practical reference implementation for building lightweight, secure, database-driven web applications for small-scale campus food vendors.

---

## 3. System Scope & Functional Modules

### Customer Module
* **Digital Menu Catalog:** Displays available food products with names, descriptions, categories, prices, images, and real-time availability indicators.
* **Shopping Cart:** Allows customers to add items, remove items, and adjust quantities dynamically before checkout.
* **Guest Checkout:** Enables customers to submit orders without creating an account or logging in.
* **Customer Information:** Collects the customer's full name and active contact number for order coordination.
* **Order Type Selection:** Lets customers choose between designated pickup at **PUP Lagoon** or **On-Campus Delivery**.
* **Delivery Information:** Captures specific campus delivery location details (building, room, or drop-off point) when delivery is selected.
* **Online Payment Processing:** Supports prepaid cashless checkout via online wallets (e.g., GCash) and credit/debit cards before order preparation begins.
* **Order Confirmation:** Displays a unique, system-generated order reference number and full itemized summary upon submission.
* **Order Status Tracking:** Allows customers to check real-time fulfillment status using their order reference number.

### Admin / Staff Module
* **Admin Login:** Provides secure role-based access to the administrative dashboard using hashed credentials and protected server-side sessions.
* **Operations & Sales Dashboard:** Displays active order queues, order summaries, and aggregated sales metrics.
* **Product Management:** Supports full CRUD operations (create, edit, delete) for food items, pricing, descriptions, and imagery.
* **Category Management:** Creates and organizes product categories for clear menu navigation.
* **Product Availability Control:** Toggles products between available and unavailable in real time.
* **Order Management:** Enables staff to review incoming orders, verify payment status, and confirm, reject, or process orders.
* **Order Status Management:** Updates customer-facing progress stages from confirmation to completion.
* **Customer Order Records:** Maintains searchable logs of customer fulfillment details and historical transactions.

### Order Management Module (Core Engine)
* Generates unique, non-sequential alphanumeric order reference numbers (e.g., `BN-YYYYMMDD-XXXX`) to prevent order enumeration.
* Recalculates item subtotals and final totals server-side to prevent client-side price tampering.
* Logs timestamps for order creation, payment confirmation, and status transitions.
* Distinguishes pickup orders (defaulting to **PUP Lagoon**) from on-campus delivery orders (retaining validated campus delivery locations).
* Persists normalized order, line-item, and payment records for reporting and reconciliation.

---

## 4. Proposed Technology Stack

Benenice uses **HTML, CSS, JavaScript, and PHP** as its core development stack, paired with a proposed relational database, web server, and payment gateway layer:

| Layer | Technology | Role in the System |
| :--- | :--- | :--- |
| **Frontend Structure & Styling** | **HTML5, CSS3** | Semantic markup and mobile-first responsive layouts for student customers and desktop staff dashboards. |
| **Client-Side Interactivity** | **JavaScript (ES6+)** | Interactive cart management, menu filtering, client-side validation, and asynchronous order-status tracking (`Fetch API`). |
| **Backend Logic & Routing** | **PHP 8.x** | Request routing, server-side total recalculation, reference number generation, authentication, and session security. |
| **Database Management** *(Proposed)* | **MySQL / MariaDB** | Normalized relational storage for staff accounts, categories, products, guest orders, line items, and payments via **PHP PDO** prepared statements. |
| **Web Server** *(Proposed)* | **Apache / Nginx** | HTTP/HTTPS request handling and PHP execution (compatible with local XAMPP setups and standard PHP hosting). |
| **Payment Integration** *(Proposed)* | **Hosted Payment Gateway API** *(e.g., PayMongo or Maya Checkout)* | Off-site PCI-DSS-compliant handling of GCash e-wallet and card transactions via redirect URLs and webhook callbacks. |

---

## 5. Proposed System Architecture

> **Status:** *Architectural Design Proposal — pending final team confirmation.*

A **Three-Tier Client-Server Architecture** structured internally around a lightweight **Model-View-Controller (MVC)** pattern is proposed to match PHP and MySQL cleanly while maintaining clear separation of concerns.

```text
+-------------------------------------------------------------------+
|                     PRESENTATION TIER (Client)                    |
|              HTML5  |  CSS3  |  JavaScript (Fetch API)            |
|  [ Customer Storefront & Tracker ]    [ Admin / Staff Portal ]    |
+-------------------------------------------------------------------+
                         |                        ^
                 HTTPS Requests            HTML / JSON Responses
                         v                        |
+-------------------------------------------------------------------+
|                  APPLICATION TIER (PHP 8.x / MVC)                 |
|  +-----------------+   +-------------------+   +---------------+  |
|  |   Controllers   |-->|  Business Logic   |-->|    Models     |  |
|  | (Request Router |   | - Cart Validation |   | (PDO Queries, |  |
|  |  & Auth Guards) |   | - Price Calc      |   |  Prepared     |  |
|  |                 |   | - Ref# Generator  |   |  Statements)  |  |
|  +-----------------+   +-------------------+   +---------------+  |
|                                 |                       |         |
+---------------------------------|-----------------------|---------+
                                  |                       |
                     Payment API / Webhook          SQL via PDO
                                  v                       v
                  +-----------------------+   +---------------------+
                  |  External Payment     |   |   DATA TIER (MySQL) |
                  |  Gateway (GCash/Card) |   |  - users (admins)   |
                  +-----------------------+   |  - categories       |
                                              |  - products         |
                                              |  - orders           |
                                              |  - order_items      |
                                              |  - payments         |
                                              +---------------------+
```

### Core Architectural Responsibilities
* **Presentation Tier:** Renders mobile-friendly storefronts and structured admin dashboards. Client-side JavaScript manages temporary cart state and asynchronous tracking requests while treating all client inputs as untrusted.
* **Application Tier (PHP):** Acts as the authoritative layer for pricing, item availability checks, CSRF protection, `password_hash()`/`password_verify()` staff authentication, and order state transitions.
* **Data Tier (MySQL):** Enforces referential integrity across `users`, `categories`, `products`, `orders`, `order_items`, and `payments`. Capturing `unit_price` snapshots inside `order_items` ensures historical sales logs remain accurate even when menu prices are later updated.

---

## 6. Transaction, Checkout, and Data Privacy Boundaries

### Payment Processing Policy
* **Accepted Payment Methods:** Benenice supports **prepaid online payments** via **e-wallets (e.g., GCash)** and **debit/credit cards**. Orders enter kitchen preparation only after payment verification.
* **Payment Gateway & Academic Deployment Boundary:** Card and e-wallet transactions are processed through a hosted third-party payment gateway to avoid storing sensitive financial credentials locally. During academic testing or while merchant KYC approval is pending, the platform can run in gateway sandbox mode with an optional manual GCash reference-number verification workflow for staff.
* **Exclusion of Cash on Delivery (COD):** Although the client supports on-campus delivery, **Cash on Delivery is excluded from the initial release** to protect the business against fraudulent or unverified deliveries ("prank orders"). COD may be reconsidered in future iterations if verification controls (such as SMS OTP or registered customer accounts) are implemented.

### Guest Checkout, Session Management, and Data Privacy
* **Cart & Session Handling:** Active guest cart items are managed temporarily in browser `localStorage`, synced with PHP `$_SESSION` during checkout validation, and cleared upon successful order submission.
* **Guest Order Persistence:** Customer contact details (`customer_name`, `contact_number`, and optional `delivery_address`) are stored directly with the `orders` record rather than a persistent user account table.
* **Privacy-Safe Tracking:** The public Order Status Tracking page requires the randomized order reference number and displays only fulfillment status, itemized products, and pickup/delivery type—masking contact numbers and exact delivery addresses.
* **Data Minimization (RA 10173 Alignment):** In alignment with the Philippine Data Privacy Act of 2012, Benenice collects only the minimum personal information necessary to fulfill an order, restricting full customer record access exclusively to authenticated staff.

---

## 7. System Limitations

* **No Real-Time GPS Courier Tracking:** Provides milestone-based staff status updates rather than live GPS map tracking of delivery personnel.
* **No Third-Party Aggregator Integration:** Operates independently without integration into external delivery marketplaces such as GrabFood or Foodpanda.
* **Campus-Bounded Fulfillment Scope:** Pickup is designated exclusively at **PUP Lagoon**, and delivery is restricted to university campus zones supported by the client's staff.
* **Internet & Hosting Dependency:** Requires stable internet connectivity and active web server/database availability for both customer ordering and administrative tasks.
* **No Customer Account Ecosystem (Phase 1):** Account-dependent features such as saved addresses, loyalty points, or personal order-history dashboards are outside the initial guest-checkout scope.

---

## 8. Order Lifecycle Workflow

```text
[Customer Submits Cart]
          │
          ▼
  (Pending Payment) ────[Payment Failed / Expired]───► (Cancelled)
          │
  [Online Payment Verified]
          │
          ▼
     (Confirmed) ───────[Item Unavailable / Rejected]─► (Rejected / Refund)
          │
          ▼
     (Preparing)
          │
    ┌─────┴──────────────────┐
    ▼                        ▼
(Ready for Pickup      (Out for Delivery
 at PUP Lagoon)         on Campus)
    │                        │
    └─────┬──────────────────┘
          ▼
     (Completed)
```
