# DU.today website (no-pay edition)

Next.js 14 + Tailwind with dark mode, gradient brand (FAC301 → F50057), submissions and secure headers.
**Payments removed**. Promote page collects enquiries instead.

## Quick start
```bash
npm i
cp .env.example .env.local
npm run dev
```

## Deploy on Vercel
- Import repo, set `NEXT_PUBLIC_SITE_URL` to your domain, deploy.
- Point DNS to Vercel (Apex A 76.76.21.21, `www` CNAME `cname.vercel-dns.com`).

## Notes
- API: only `/api/submit` for tip submissions (logs on server). Plug a DB or email later.
