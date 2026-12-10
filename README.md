# QuestAfrika Frontend

The QuestAfrika web application is a production Next.js and React frontend for robotics, drones, solar-energy solutions, support, partnerships, orders, and customer accounts.

## Stack

- React 19
- Next.js App Router
- React Router
- Tailwind CSS
- Lucide React icons

## Getting started

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:5173` by default.

## Available commands

```bash
npm run dev       # Start the Next.js development server
npm run build     # Create a production build
npm run start     # Serve the production build
npm run preview   # Preview the production build locally
```

## Environment configuration

Create a `.env` file in the project root when using a different API server:

```env
VITE_API_ORIGIN=https://your-api.example.com
```

`VITE_API_URL` is also supported for compatibility. If neither variable is set, the frontend uses the configured production API origin in `src/config/api.js`.

Do not place passwords, private keys, payment secrets, or other server-only credentials in `VITE_` variables. Vite exposes these variables to the browser.

## Main routes

| Route | Purpose |
| --- | --- |
| `/` | QuestAfrika homepage |
| `/robots` | Robotics solutions |
| `/drones` | Drone solutions |
| `/solarpanels` | Solar-energy solutions |
| `/robots/catalog` | Robot catalogue |
| `/latest-models` | Latest models |
| `/about` | About QuestAfrika |
| `/partners` | Partnership information |
| `/careers` | Careers |
| `/news` | News and updates |
| `/support` | Customer support |
| `/contact` | Contact form and contact channels |
| `/order` | Product ordering and payment flow |
| `/demo` | Demo request information |
| `/login` | Customer sign-in |
| `/signup` | Account registration |
| `/privacy` | Privacy Policy |
| `/cookies` | Cookie Policy |

## Privacy and cookie consent

The site includes a consent banner in `src/components/CookieConsent.jsx`. It provides controls for necessary, analytics, and marketing storage, including accept-all, reject-optional, and custom preferences.

The consent choice is stored in browser `localStorage` under `questafrika-cookie-consent`. Optional analytics and marketing scripts must be loaded only after checking the corresponding saved preference. The current application does not intentionally load third-party analytics or advertising scripts.

Policy pages:

- `src/pages/PrivacyPolicy.jsx`
- `src/pages/CookiePolicy.jsx`

Before production launch, confirm the legal entity name, registered address, privacy contact, retention periods, third-party providers, and applicable jurisdictions in those policies.

## Project structure

```text
src/
├── components/    Shared UI such as navigation, footer, logo, and consent
├── config/        API configuration
├── pages/         Route-level page components
├── services/      API request helpers
├── assets/        Images, videos, and other static assets
├── App.jsx        Application routes and shared shell
└── main.jsx       React entry point
```

## Deployment

Build the application with:

```bash
npm run build
```

Deploy the generated `.next/` build with `npm run start`, or connect the repository to Vercel. The App Router catch-all route currently provides a compatibility boundary for the existing page components while they are being converted to native Next.js routes.
