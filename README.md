# CollegeFinder

A production-oriented College Discovery Platform MVP built with Next.js App Router, TypeScript, TailwindCSS, Prisma, PostgreSQL, and Clerk.

## Features

- College listing with search, filters, pagination, loading UI, and empty states
- College detail pages with overview, fees, rating, placements, and save action
- Compare page for 2-3 colleges with duplicate selection prevention
- Clerk authentication with protected saved colleges
- Prisma-backed data access with Zod validation and safe server-side actions
- Seed data with realistic Indian colleges

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- TailwindCSS 4
- Prisma ORM
- PostgreSQL, recommended with Neon
- Clerk Authentication
- Vercel deployment

## Architecture

```txt
app/                  App Router pages, loading states, auth routes
components/ui/        Small reusable UI primitives
components/colleges/  Listing, filters, cards, save button
components/compare/   Compare selector and table
components/layout/    Shared header
lib/                  Prisma client, utilities, Zod schemas
actions/              Server-side queries and protected mutations
types/                Shared TypeScript types
prisma/               Schema and seed data
proxy.ts              Clerk route protection, formerly middleware.ts in older Next.js versions
```

The app keeps most data fetching in server components and server-side modules. Client components are only used where browser interaction is needed: debounced search filters, compare selection, and saving colleges.

## Environment Variables

Copy `.env.example` to `.env` and fill in real values:

```bash
DATABASE_URL="postgresql://USER:PASSWORD@HOST.neon.tech/DB?sslmode=require"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/sign-up"
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL="/"
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL="/"
```

Do not commit real Clerk or database secrets.

## Local Setup

```bash
npm install
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

Open `http://localhost:3000`.

On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm`:

```powershell
npm.cmd run dev
```

## Database

The Prisma schema includes:

- `User`: stores Clerk-linked user records
- `College`: stores searchable college data
- `SavedCollege`: join table for saved colleges with cascading deletes

Useful indexes are included for common filters: location, fees, rating, name, and saved college lookups.

## Deployment

1. Create a Neon PostgreSQL database.
2. Add the environment variables in Vercel Project Settings.
3. Deploy the repository to Vercel.
4. Run the production migration:

```bash
npx prisma migrate deploy
```

5. Seed the database if needed:

```bash
npm run prisma:seed
```

The `postinstall` script runs `prisma generate`, which keeps Vercel builds compatible with Prisma Client.

## Quality Checks

```bash
npm run lint
npm run build
```

For local build verification without real services, dummy-shaped Clerk keys are enough for compilation, but real keys are required to use authentication.
