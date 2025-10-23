# Prompt Review — Repository Overview

**Scopo**  
Piattaforma multi-tenant per agenzie web: ogni cliente ha una “stanza” dove invia richieste in linguaggio naturale, vede la **Preview URL** (da PR), approva, e l’agenzia decide se **pubblicare** (merge PR → deploy prod).

## Stack

- **Frontend**: Next.js (App Router), TypeScript, Tailwind/Shadcn
- **Backend**: Next.js server actions + API routes, code-first
- **DB**: Postgres (Supabase/Neon) + Prisma
- **Auth/Tenancy**: NextAuth (email/OAuth) + domain-based tenancy (CNAME)
- **Git**: integrazione via **GitHub App** (least privilege)
- **CI/CD**: GitHub Actions + Vercel/Cloudflare Pages
- **Observability**: Sentry; Webhook handlers (GitHub, Deploy provider)

## Come si usa (high level)

1. L’agenzia crea un **Site** e collega il relativo **repo GitHub** (tramite la nostra GitHub App).
2. Il cliente scrive una **richiesta** nella sua “Client Room”.
3. Il sistema genera una **PR** (branch dedicato, patch atomica, summary) e fa partire i check CI.
4. Il provider di deploy crea la **Preview URL** e la notifichiamo al cliente.
5. Cliente **OK** → l’agenzia **approva**; al merge, il provider pubblica in **produzione**.
6. Scriviamo **Audit Log** (hash-chain) e aggiorniamo il consumo **crediti** del tenant.

## Documentazione

- `PRODUCT_REQUIREMENTS.md` — PRD “vivo”
- `SYSTEM_DESIGN.md` — componenti e sequence diagram
- `API_SPEC_OPENAPI.yaml` — contratti REST (prima iterazione)
- `DB_SCHEMA.prisma` — schema dati v1
- `TENANCY_AND_AUTH.md` — domini/ruoli/permessi
- `GITHUB_APP_SETUP.md` — scope, webhook, install wizard
- `CI_CD_AND_DEPLOY.md` — pipeline CI e collegamento a Vercel/Pages
- `SECURITY_THREAT_MODEL.md` — minacce e mitigazioni
