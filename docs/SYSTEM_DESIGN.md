# System Design

## Componenti
- **Web App (Next.js)**: dashboard agency + client room; server actions per orchestrazione.
- **GitHub Integration**: GitHub App; API server-to-server + Webhooks.
- **CI/CD**: GitHub Actions → Vercel/Cloudflare Pages (preview on PR, prod on merge).
- **DB (Postgres)**: tenants, sites, prompt sessions, PR link, audit, usage.
- **Queue (facoltativa)**: Upstash/QStash per job idempotenti (PR creation, summarization).

## Flusso principale
1. Client crea `PromptSession(draft)`.
2. Backend crea `branch`, applica `patch` (regole: patch atomiche), apre **PR**.
3. CI parte; provider produce **Preview URL** → salviamo su `ProposedChange`.
4. Client **OK** → stato `client_ok`.
5. Agency review (diff/checks) → **Approve** → merge.
6. Deploy prod → AuditLog → `done`.

## Sequence Diagram (ridotto)

Client -> WebApp: createPromptSession()
WebApp -> GitHub: createBranch+commit+openPR()
GitHub -> CI: runChecks()
CI -> DeployProvider: previewDeploy()
DeployProvider -> WebApp: previewUrl
Client -> WebApp: approveForReview()
Agency -> WebApp: approveAndMerge()
WebApp -> GitHub: mergePR()
GitHub -> DeployProvider: prodDeploy()
DeployProvider -> WebApp: deployed
WebApp -> DB: writeAuditLog()
