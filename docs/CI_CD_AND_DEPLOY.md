# CI/CD & Deploy

## CI (GitHub Actions)
- Job: `pnpm i → lint → typecheck → test → build`
- I check devono essere **blocking** per il merge su `main`.

## Preview
- Collega repo a **Vercel** o **Cloudflare Pages** (auto).
- Ogni PR crea una **Preview URL**; salvala su `ProposedChange.previewUrl`.

## Prod
- **Mai** push diretto: solo **merge PR**.
- Al merge `main`, provider pubblica in **produzione**.
- Notifica stato a Agency/Client; scrivi AuditLog.

## Variabili ambiente
- `DATABASE_URL`, `NEXTAUTH_SECRET`, `GITHUB_APP_ID`, `GITHUB_PRIVATE_KEY`, `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `SENTRY_DSN`, ecc.
