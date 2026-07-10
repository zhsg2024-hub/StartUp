# Ariya StartupWin Documentation

## Overview

Ariya StartupWin is a React + TypeScript startup valuation web app built from the provided PRD. The app helps founders complete a guided questionnaire and receive an estimated valuation range, confidence score, investment readiness score, risk score, AI-style insights, and recommendations.

The current implementation is a frontend MVP using Vite. Valuation history is stored locally in the browser through `localStorage`.

## Tech Stack

- React
- TypeScript
- Vite
- CSS
- Browser `localStorage` for saved valuation history

## Implemented Product Scope

The app includes the MVP features requested in the PRD:

- Landing page
- Top navigation
- Hero section
- Feature cards
- How It Works section
- Multi-step startup valuation questionnaire
- Disclaimer gate before every new valuation
- Weighted scoring valuation engine
- Results dashboard
- AI-style insights and recommendations
- Saved valuation history in guest mode
- Optional account/login placeholder UI
- Responsive black and red visual design

## Pages And Sections

### Navigation

The top navigation includes:

- Home
- Valuation Tool
- About
- Pricing
- Contact
- Start Valuation CTA

### Homepage

The homepage includes:

- Headline: `Know What Your Startup Is Worth`
- Subheadline describing AI-powered valuation
- Primary CTA: `Start Valuation`
- Secondary CTA: `Learn More`
- Visual valuation preview card

### Features

The feature section includes:

- AI Valuation
- Investor-Style Analysis
- Actionable Insights

### How It Works

The workflow includes:

1. Answer company questions
2. AI analyzes business metrics
3. Receive valuation estimate
4. Review improvement suggestions

## Valuation Wizard

The valuation wizard is split into seven sections:

1. Company Information
2. Financial Performance
3. Customer Metrics
4. Market Opportunity
5. Team
6. Technology
7. Growth Indicators

### Company Information

Fields include:

- Company Name
- Country dropdown
- Industry dropdown
- Year Founded
- Current Stage dropdown
- Number of Employees
- Business Model dropdown

The country field was changed from a text input to a dropdown list.

### Financial Performance

Fields include:

- Annual Revenue
- Monthly Recurring Revenue (MRR)
- Annual Growth Rate
- Gross Margin
- Profit Margin
- Burn Rate
- Runway
- Current Cash Balance

### Customer Metrics

Fields include:

- Number of Customers
- Monthly Active Users
- Customer Growth Rate
- Customer Retention Rate
- Churn Rate
- Customer Acquisition Cost (CAC)
- Lifetime Value (LTV)
- Net Promoter Score

### Market Opportunity

Fields include:

- Total Addressable Market (TAM)
- Serviceable Addressable Market (SAM)
- Serviceable Obtainable Market (SOM)
- Competitive Position dropdown
- International Presence

### Team

Fields include:

- Founder Experience dropdown
- Number of Founders
- Technical Founder
- Industry Expertise dropdown
- Advisors
- Previous Funding / Amount Raised
- Lead Investors

### Technology

Fields include:

- Proprietary Technology
- Patents
- AI Product
- Platform Scalability dropdown
- Tech Stack Maturity dropdown

### Growth Indicators

Fields include:

- Monthly Growth
- Annual Growth
- Revenue Growth
- User Growth
- Expansion Rate
- Partnerships
- Strategic Customers
- Awards
- Press Coverage

## Disclaimer Flow

Before every new valuation, the user must accept a disclaimer.

The required button text is:

```text
I understand and accept this disclaimer
```

The disclaimer explains that the valuation is informational only and is not financial, investment, legal, tax, accounting, fundraising advice, a formal appraisal, or a guarantee of investor interest.

When the user clicks `Start New Evaluation` from the results dashboard, the form resets and the disclaimer is shown again.

## Removed UI Element

The right-side `Live Estimate` preview card in the valuation wizard was removed at the user's request.

The wizard now shows only the questionnaire. Valuation results are displayed after completing the questionnaire in the Results Dashboard.

## Valuation Engine

The valuation engine uses a weighted scoring model based on the PRD.

Weights:

- Financial Performance: 30%
- Growth Metrics: 25%
- Market Opportunity: 15%
- Team Quality: 15%
- Technology: 10%
- Industry Attractiveness: 5%

The engine calculates:

- Estimated Valuation
- Valuation Range
- Confidence Score
- Investment Readiness Score
- Risk Score
- Financial Score
- Growth Score
- Market Score
- Team Score
- Technology Score
- Industry Score

The valuation range is intentionally shown as a range instead of a single fixed number.

## Results Dashboard

The results dashboard includes:

- Large estimated valuation card
- Confidence score gauge
- Investment readiness gauge
- Risk score gauge
- Radar chart
- Bar chart
- Trend visualization
- AI insights
- Top five recommendations
- Saved valuation history

Users can save valuation results locally in guest mode.

## Visual Design

The original blue and white SaaS UI was replaced with a black and red advanced design scheme.

Current design characteristics:

- Dark black background
- Red and orange gradients
- Glassmorphism-style cards
- Subtle glowing borders
- Red glow effects
- Dark form controls
- High-contrast typography
- Premium dashboard-style visual treatment
- Responsive layout for desktop, tablet, and mobile

## Important UI Changes

The following user-requested UI changes have been applied:

- Added disclaimer before every new valuation
- Required users to click `I understand and accept this disclaimer`
- Changed Country from text input to dropdown
- Replaced blue and white UI with black and red advanced theme
- Removed the right-side `Live Estimate` card from the valuation wizard
- Kept final valuation output in the Results Dashboard

## Main Files

- `src/App.tsx`: Main React app, form state, valuation logic, wizard, dashboard, disclaimer, and page sections
- `src/App.css`: Full visual design system and responsive styles
- `src/main.tsx`: React app entry point
- `index.html`: Vite HTML entry
- `vite.config.ts`: Vite configuration
- `package.json`: Scripts and dependencies

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev -- --host 127.0.0.1
```

Open:

```text
http://127.0.0.1:5173/
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## Verification

The app has been successfully verified with:

```bash
npm run build
```

The production dependency audit was also checked earlier with:

```bash
npm audit --omit=dev
```

Result:

```text
found 0 vulnerabilities
```

## Current Limitations

The current implementation is an MVP frontend. The following PRD items are represented as placeholders or local-only behavior:

- Google login is placeholder UI only
- Email login is placeholder UI only
- Saved valuation history is stored locally, not in PostgreSQL
- No Express backend has been implemented yet
- No Supabase/PostgreSQL persistence has been implemented yet
- AI insights are generated by deterministic frontend logic, not by a live LLM API
- Admin dashboard is not implemented yet
- PDF reports are not implemented yet

## Suggested Next Steps

- Add backend API with Node.js and Express
- Add Supabase or PostgreSQL persistence
- Add Google OAuth and email/password authentication
- Store valuation history by user account
- Connect an LLM API for generated insight summaries
- Add PDF valuation report export
- Add admin dashboard for industries, scoring weights, analytics, and reports
