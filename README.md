# LoanIQ — AI Loan Eligibility & Financial Responsibility Platform

A high-fidelity React prototype for an AI-powered loan eligibility and financial
responsibility platform, built for a national-level fintech hackathon.

## Stack

- **React 18** + **React Router 6**
- **Bootstrap 5** + **react-bootstrap** (no Tailwind)
- **Framer Motion** for micro-interactions and animated transitions
- **Recharts** for charts (area, line, bar, pie)
- **lucide-react** for icons
- Custom design system on top of Bootstrap: glassmorphism, gradients,
  a signature animated "Trust Ring" score component reused across every
  score surface in the product.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Pages

| Route | Page |
|---|---|
| `/` | Landing page (hero, features, stats, how it works, testimonials, FAQ) |
| `/login` | Login (split-screen) |
| `/register` | Register (split-screen) |
| `/dashboard` | Main dashboard |
| `/financial-health` | Financial Health Analyzer |
| `/loan-eligibility` | Loan Eligibility |
| `/accountability-score` | Accountability Score |
| `/goal-verification` | Goal Verification |
| `/ai-advisor` | AI Loan Advisor (conversational) |
| `/alternative-credit` | Alternative Credit Score |
| `/bank-statement` | Bank Statement Analyzer |
| `/default-prediction` | Default Prediction (explainable AI) |
| `/profile` | Profile |

## Design system

Design tokens live in `src/styles/global.css` as CSS custom properties
(`--primary`, `--secondary`, `--accent`, `--success`, `--warning`, `--danger`,
plus gradient, shadow, and radius tokens). Typography uses **Poppins** for
display/headings and **Inter** for body text, loaded via Google Fonts in
`index.html`.

### Signature element — the Trust Ring

Every score in the product (Financial Health, Accountability, Alternative
Credit, Approval Probability) is rendered through one component,
`src/components/ScoreRing.jsx`: an animated circular progress ring with a
gradient stroke and an eased count-up number. Reusing one shape everywhere
means a user learns to read a single visual language instead of a different
chart per page — it's the platform's signature.

## Reusable components (`src/components`)

- `NavbarPublic`, `Sidebar`, `AppTopbar`, `AppLayout` — navigation shells
- `ScoreRing` — signature circular score/progress ring
- `RiskMeter` — semi-circular gauge for risk/default probability
- `KpiCard`, `ProgressBar` (in `KpiCard.jsx`)
- `AIInsightCard`, `LoanCard`, `EmptyState`, `Skeleton`, `ToastStack` (in `Misc.jsx`)
- `Footer`, `Stepper`, `TimelineHorizontal`, `UploadArea`, `FAB` (in `Layout.jsx`)

## Mock data

All dummy financial data (user profile, scores, transactions, charts, loan
comparisons, goal categories, etc.) lives in `src/data/mockData.js` so it can
be swapped for a real API without touching page markup.

## Notes for the hackathon demo

- All data is static/mocked — wire up your backend/ML endpoints by replacing
  the contents of `mockData.js` and the local state in each page.
- The AI Advisor chat (`/ai-advisor`) simulates responses client-side; swap
  the `send()` function in `AIAdvisor.jsx` for a real LLM API call.
- Fully responsive: sidebar collapses to an off-canvas drawer under 992px,
  grids reflow to single-column on mobile, and `prefers-reduced-motion` is
  respected globally.
