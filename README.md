# Harshal Issrani Portfolio

Production-ready portfolio and lead-generation funnel built with Next.js App Router, Tailwind CSS, Framer Motion, and MongoDB.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- MongoDB Atlas with Mongoose
- Route Handlers for REST APIs

## Required Environment Variables

Create `.env.local` from `.env.example` and provide:

```env
MONGODB_URI=your-mongodb-connection-string
ADMIN_PASSWORD=your-admin-password
ADMIN_SESSION_SECRET=your-long-random-secret
NEXT_PUBLIC_SITE_URL=http://localhost:3000
SITE_URL=http://localhost:3000
```

## Local Development

1. Install Node.js 18.18+.
2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`.

## Verification

Run:

```bash
npm run lint
npm run build
```

Then verify:

- Home, Case Studies, About, and Contact pages render correctly
- Contact form submits and stores leads
- Page visits are recorded through `/api/analytics/visit`
- `/admin` shows the login gate when signed out
- `/admin` shows leads and analytics after login

## Deployment

Deploy to Vercel as a standard Next.js project and set the same environment variables in the Vercel dashboard.
"# portfolio" 
