# Product Requirements — MVP

## Problema
Revisioni e micro-modifiche ai siti rallentano l’agenzia (ticket, call, fraintendimenti). Serve un flusso **prompt → preview → OK → review → deploy** tracciato, veloce e governabile.

## Utenti
- **Client user**: invia richieste, vede preview, dà OK.
- **Agency user (dev/pm)**: controlla PR/diff/checks, approva/rigetta, pubblica.
- **Agency admin**: billing, branding, domini, crediti.

## User Stories (MVP)
1. Come *client* voglio scrivere una richiesta e vedere una **Preview URL**.
2. Come *client* voglio dare **OK** e inviare in **review** all’agenzia.
3. Come *agency user* voglio vedere **diff**, **checks** e la **preview** e **approvare** con un click.
4. Come *agency admin* voglio limitare numero richieste/mese (crediti).
5. Come *agency admin* voglio avere **audit log** delle modifiche.

## Constraint
- Nessun deploy diretto da parte del cliente.
- Merge protetto da check CI verdi.
- GitHub App con scope minimi.

## Metriche (KPI)
- % richieste chiuse senza call ≥ 65%
- Lead time richiesta→preview ≤ 5 min
- % build verdi ≥ 90%
