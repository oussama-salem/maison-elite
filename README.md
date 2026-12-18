![Maison Elite · Home appliances and décor](docs/maison.svg)

<p align="center">
  <img alt="React 18" src="docs/react.svg" />
  <img alt="Vite 7" src="docs/vite.svg" />
  <img alt="Tailwind CSS 3" src="docs/tailwind.svg" />
  <img alt="Node.js 24" src="docs/node.svg" />
  <img alt="Express 5" src="docs/express.svg" />
</p>

**Maison Elite** is a responsive storefront for Moroccan homes. Browse eight appliances and décor pieces, compare prices in MAD and place a guest order for cash on delivery.

[Gallery](#gallery) · [Architecture](#architecture) · [Run locally](#run-locally) · [Checks](#checks) · [Portfolio](https://oussama-as-portfilio.vercel.app/)

## Gallery

![Home page with featured collections](docs/home.jpg)

| Browse the collection | Inspect a product |
| --- | --- |
| ![Shop filters and products](docs/shop.jpg) | ![Product detail on desktop](docs/detail.jpg) |

<img align="right" width="185" alt="Product detail in mobile dark mode" src="docs/mobile.jpg" />

### From catalog to checkout

- Search product names and descriptions or filter by category.
- Open a product page, adjust quantities in the cart or use **Buy Now**.
- Keep the cart and light or dark theme across visits in the same browser.
- Submit delivery details for a cash order. The API checks the catalog and sends an HTML confirmation by SMTP.
- Keep cart items if confirmation fails. A configured webhook can also record the order in Google Sheets.

Checkout is open to guests. Card payment displays a preview. There is no account service, payment processor or order database.

<br clear="right" />

## Architecture

```mermaid
flowchart LR
  A[React storefront] <-->|Cart and theme| B[(Browser storage)]
  C[Catalog JSON] --> A
  A -->|Axios POST| D[Express API]
  C -->|Prices| D
  D -->|Nodemailer| E[SMTP]
  D -. Optional HTTPS .-> F[Sheets webhook]
  classDef web fill:#2b2d42,color:#fff,stroke:#ff8096
  classDef server fill:#126565,color:#fff,stroke:#75dbc6
  class A,B,C web
  class D,E,F server
```

| Layer | Implementation |
| --- | --- |
| Storefront | React 18, React Router 7, Context, Vite, Tailwind CSS, Bootstrap CSS, React Slick and AOS |
| Products | `src/components/Shop/data/items.json` supplies names and prices to both apps. The browser maps images in `catalog.js`. |
| API | Node.js 24, Express 5, Nodemailer and optional HTTPS delivery to Sheets |
| Quality | ESLint, Node's test runner, npm audit and GitHub Actions |

## Run locally

Install Node.js 24 and Git. In PowerShell, prepare both apps from the repository root.

```powershell
git clone https://github.com/oussama-salem/maison-elite.git
cd maison-elite
npm ci
npm --prefix backend ci
Copy-Item .env.example .env
Copy-Item backend/.env.example backend/.env
```

Start the API and storefront in separate terminals from the root.

```sh
npm --prefix backend run dev
```

```sh
npm run dev
```

Open [the storefront](http://localhost:3000) or check [API health](http://localhost:5000/). Browsing works without SMTP. Use a sandbox mailbox for checkout testing.

### Configuration

| File | Variables | Purpose |
| --- | --- | --- |
| `.env` | `VITE_API_URL` | Public API base including `/api`. Defaults to same-origin `/api` when omitted. |
| `backend/.env` | `PORT`, `CLIENT_ORIGIN` | API port and exact browser origin including scheme and port, without a trailing slash. |
| `backend/.env` | `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS` | Use port 465 with direct TLS or port 587 with `SMTP_SECURE=false` for required STARTTLS. |
| `backend/.env` | `STORE_NAME`, `STORE_EMAIL` | Display name and verified sender address. |
| `backend/.env` | `GOOGLE_SHEETS_WEBHOOK_URL` | Optional private HTTPS endpoint. It receives customer contact and delivery details, product summary, item JSON and total. Restrict access and return `{"success":true}`. |

Keep credentials server-side. Vite embeds public variables into the browser bundle. For deployment, serve `dist/` with SPA fallback, route API requests separately, and include the shared catalog with the backend. Use HTTPS and set the deployed browser origin.

The public confirmation endpoint limits each IP to ten requests per fifteen minutes per process. Set up shared limits for multiple instances. SMTP acceptance triggers success. Sheets logging is best effort, so arrange durable order storage before relying on it for fulfillment.

## Checks

```sh
npm run lint
npm test
npm run build
npm audit
npm --prefix backend audit
```

The tests simulate SMTP and webhook calls. [Verify](.github/workflows/verify.yml) runs the build, tests, lint, dependency audits and a credential check on pushes, pull requests and a weekly schedule.

---

**Oussama AIT SALEM** · [Portfolio](https://oussama-as-portfilio.vercel.app/) · [Repository](https://github.com/oussama-salem/maison-elite)
