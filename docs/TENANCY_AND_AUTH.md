# Tenancy & Auth

## Tenancy
- **Domain routing**: ogni agenzia ha un sottodominio o CNAME → middleware Next risolve `Agency` dal dominio.
- **Data scoping**: tutte le query filtrano per `agencyId`.
- **Branding**: logo/colori/meta salvati in `Agency.branding`.

## Auth & Roles
- NextAuth con provider email/OAuth:
  - `admin`, `dev`, `pm`: lato agenzia
  - `client`: lato cliente
- Inviti: `admin` invita utenti associandoli alla propria `Agency`.
- Permessi (estratto):
  - `client`: creare PromptSession, vedere la propria preview, dare OK
  - `dev/pm`: vedere PR/diff, approvare, mergiare tramite action sicura
  - `admin`: billing/crediti, branding, domini

## Limits / Quotas
- Crediti per tenant: decremento per ogni PromptSession creata (o per PR aperta).
- Rate limit per IP/tenant (middleware).
