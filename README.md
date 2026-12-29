# Capvanta

**Capvanta — By a founder, for founders.**

Capvanta is a strategic business advisory and venture-readiness platform for startups, MSMEs, and growth-stage founders. It combines public-facing brand and knowledge experiences with role-based dashboards for fundraising, advisory, partner management, compliance, and capital connectivity.

**Live site:** https://capvanta-revamp.vercel.app/

## Overview

The platform supports founders and MSME teams through the complete growth journey:

- Venture readiness and startup profile management
- Fundraising rounds and investor pipeline tracking
- Advisor discovery and advisory sessions
- CRM-style lead and investor contact management
- Capital providers and capital request workflows
- MSME business, compliance, financial health, and employee management
- Events, tasks, notifications, analytics, and knowledge resources
- Administrative user and platform management

## Tech Stack

### Frontend

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Wouter
- TanStack React Query
- React Hook Form + Zod
- Framer Motion
- Lucide React

### Backend

- Node.js
- Express 5
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT authentication
- Google OAuth and LinkedIn OAuth integrations
- Swagger API documentation
- Google Gemini, Razorpay, Stripe, Nodemailer

## Project Structure

```text
AnataraGlobal/
├── frontend/           # React and Vite client application
│   ├── public/         # Static assets
│   └── src/
│       ├── components/ # Shared UI and dashboard components
│       ├── pages/      # Public, auth, and dashboard routes
│       ├── lib/        # API and application utilities
│       └── data/       # Frontend data definitions
├── backend/            # Express API and integrations
│   ├── prisma/         # Database schema, migrations, and seed data
│   └── src/
│       ├── config/     # Environment and service configuration
│       ├── controllers/
│       ├── middlewares/
│       ├── routes/
│       ├── services/
│       └── utils/
├── package.json        # npm workspace scripts
└── .env.example        # Environment variable template
```

## Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- PostgreSQL database
- API credentials for any integrations you plan to use

## Local Development

### 1. Clone the repository

```bash
git clone https://github.com/piyush-yadav2005/AnataraGlobal.git
cd AnataraGlobal
git checkout feat/capvanta-revamp
```

### 2. Install dependencies

```bash
npm install
```

The root project uses npm workspaces for `frontend` and `backend`.

### 3. Configure environment variables

Create an environment file from the template:

```bash
cp .env.example .env
```

Configure the variables required by the services you use. Key groups include:

- `DATABASE_URL` and `DIRECT_URL`: PostgreSQL connection strings
- `JWT_SECRET`, `JWT_EXPIRES_IN`, `JWT_REFRESH_EXPIRES_IN`: authentication
- `VITE_API_URL` and `FRONTEND_URL`: client/API connectivity
- `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `GOOGLE_CALLBACK_URL`: Google OAuth
- `LINKEDIN_CLIENT_ID`, `LINKEDIN_CLIENT_SECRET`, `LINKEDIN_CALLBACK_URL`: LinkedIn OAuth
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`: transactional email
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`: Razorpay payments
- `STRIPE_SECRET_KEY`: Stripe integration
- `GEMINI_API_KEY`: Google Gemini integration
- `ADMIN_EMAIL`, `SALES_EMAIL`: platform contact accounts
- `PORT`: backend server port

Do not commit real credentials or `.env` files.

### 4. Initialize Prisma

```bash
npm run prisma:generate --workspace=antara-backend
npm run prisma:migrate --workspace=antara-backend
```

Optionally seed the database:

```bash
npm run seed --workspace=antara-backend
```

### 5. Start the application

```bash
npm run dev
```

The root development command builds the frontend and backend, then starts the Express server on port `3000` by default.

For separate development processes:

```bash
# Frontend (Vite)
npm run dev --workspace=pilot

# Backend
npm run dev --workspace=antara-backend
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Builds frontend/backend and serves the combined application |
| `npm run build` | Builds both workspaces |
| `npm run build:frontend` | Builds the React frontend |
| `npm run build:backend` | Generates Prisma client and builds the backend |
| `npm start` | Starts the built Express server |
| `npm run lint` | Runs workspace build checks |

## Key Routes

### Public

- `/` and `/about`
- `/services`
- `/solutions`
- `/target-audience`
- `/ecosystem`
- `/differentiator`
- `/core-values`
- `/knowledge`
- `/blog` and `/blog/:slug`
- `/team`
- `/contact`

### Authentication

- `/login`
- `/register`
- `/verify-otp`
- `/verify-email`
- `/forgot-password`
- `/reset-password`
- `/mfa/setup`
- `/mfa/verify`
- `/devices`
- `/sessions`

### Dashboards

- `/dashboard/founder`
- `/dashboard/msme`
- `/dashboard/admin`
- `/dashboard/events`
- `/dashboard/knowledge`
- `/dashboard/tasks`
- `/dashboard/crm`
- `/dashboard/partners`
- `/dashboard/capital`
- `/dashboard/payments`
- `/dashboard/analytics`
- `/dashboard/notifications`

## API Documentation

When the backend is running, Swagger documentation is available through the server's configured API documentation route.

## Deployment

The frontend includes a Vercel configuration in `frontend/vercel.json`. Configure the `VITE_API_URL` build variable to point to the deployed backend.

For the backend, deploy `backend/dist` as a Node.js service after running:

```bash
npm install
npm run build
npm start
```

Configure the backend environment variables and a reachable PostgreSQL database in the deployment environment.

## Branch

This README documents the `feat/capvanta-revamp` branch.
