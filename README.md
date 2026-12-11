# Yakub Moodu · Portfolio

Animated personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4** and **Framer Motion**.

Your photo, repository count, follower count and projects are pulled **live from GitHub** (`yakub2016`) and refresh every hour.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit your details

Everything personal is in **`lib/data.ts`**: name, roles, tagline, skills, links and the "How I ship" pipeline.

## GitHub API limit (optional)

GitHub allows 60 unauthenticated requests an hour. To raise it, create a token with no scopes at
https://github.com/settings/tokens and add it as an environment variable:

```
GITHUB_TOKEN=ghp_xxx
```

## Deploy

**Vercel (easiest):** push to GitHub → import the repository at vercel.com → Deploy.

**Your own EC2 + Nginx:**

```bash
npm ci && npm run build
pm2 start npm --name portfolio -- start   # runs on port 3000
```

Then point an Nginx `server` block at it with `proxy_pass http://127.0.0.1:3000;` and run Certbot for HTTPS, the same way as your API.
