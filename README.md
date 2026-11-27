# Harshit Sharma — Engineering Portfolio

Monorepo containing Harshit Sharma's personal engineering portfolio (`apps/web`) and stateless API service (`apps/api`), configured for Vercel Services (Beta).

## Structure

- `apps/web`: React + Vite + Tailwind CSS + React Router frontend
- `apps/api`: Node.js + Express.js stateless API (`/api/health`, `/api/contact`)
- `vercel.json`: Vercel Services routing and build configuration

## Local Development

```bash
npm install
npm run dev:api   # http://localhost:3001
npm run dev:web   # http://localhost:5173 (proxies /api -> :3001)
```

Or run both services together via Vercel CLI:

```bash
vercel dev --local
```
