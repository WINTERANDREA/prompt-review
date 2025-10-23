# Security Threat Model (MVP)

## Attacchi e mitigazioni
1) **Privilege escalation**: RBAC rigoroso + scoping per `agencyId`.
2) **Repo tampering**: GitHub App con scope minimi; no PAT client-side.
3) **Bypass dei check**: branch protection e required checks.
4) **Prompt abuse**: rate limit per tenant/IP; throttling crediti.
5) **Webhook forgery**: firma HMAC + timestamp + clock skew limit.
6) **Data leakage**: niente secrets in patch; allow-list path.
7) **DDoS**: quota per tenant; backoff su retry; cache eventi webhook.

## Audit
- Hash-chain su eventi critici (PR, merge, deploy).
- Log retention & export.
