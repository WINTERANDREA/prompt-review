# GitHub App Setup

## Scopes consigliati (minimo necessario)
- Repository permissions:
  - **Contents**: Read & write
  - **Pull requests**: Read & write
  - **Checks**: Read-only
- Webhooks:
  - `pull_request`, `check_suite`, `check_run`, `status`, `installation_repositories`

## Passi
1) Crea GitHub App (org personale o organizzazione).
2) Imposta webhook URL → `/api/webhooks/github` (firma HMAC).
3) Genera private key (.pem), App ID, Client ID/Secret; salva come secrets.
4) Installa l’app **solo** sui repo necessari per ogni `Site`.

## Note
- Salva `installationId` per repo in `Site.ghInstallationId`.
- Firma e verifica i payload (clock skew < 5 min).
