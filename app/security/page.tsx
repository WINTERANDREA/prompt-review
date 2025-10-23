import Link from "next/link";

export const metadata = { title: "Sicurezza" };

export default function Page() {
  return (
    <div className="min-h-screen">
      <section className="section">
        <div className="container-narrow text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-6">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Security by design
          </div>

          <h1 className="section-title mb-6">
            La sicurezza è la nostra <span className="gradient-text">priorità #1</span>
          </h1>

          <p className="section-subtitle max-w-3xl mx-auto">
            Il tuo codice è sacro. Implementiamo ogni misura di sicurezza per proteggerlo.
          </p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "🔐",
                title: "Permessi minimi",
                description: "GitHub App con solo i permessi strettamente necessari. Read su codice, write solo su PR. Niente PAT pericolosi sul client.",
                color: "green"
              },
              {
                icon: "🔒",
                title: "Produzione protetta",
                description: "Deploy in produzione SOLO via merge su main/master. Branch protection attiva, required reviewers, check CI obbligatori.",
                color: "blue"
              },
              {
                icon: "🛡️",
                title: "No secrets in patch",
                description: "Allow-list di file modificabili. .env, credentials, secrets sono off-limits. Scan automatico prima di ogni PR.",
                color: "purple"
              },
              {
                icon: "📝",
                title: "Audit immutabile",
                description: "Ogni azione tracciata in audit log con hash-chain. Impossibile modificare la history, compliance garantita.",
                color: "orange"
              },
              {
                icon: "🔍",
                title: "Code review obbligatoria",
                description: "Nessuna PR può essere mergiata senza review umana. L'AI propone, l'agenzia decide. Sempre.",
                color: "red"
              },
              {
                icon: "🚨",
                title: "Alerting real-time",
                description: "Notifiche immediate su eventi critici: tentativi di accesso non autorizzato, modifiche sospette, anomalie.",
                color: "yellow"
              }
            ].map((item, idx) => (
              <div key={idx} className="card-feature">
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-white/70 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-white/5">
        <div className="container-narrow">
          <h2 className="text-3xl font-bold text-center mb-12">Standard di sicurezza</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {title: "Crittografia", items: ["TLS 1.3 in transito", "AES-256 a riposo", "Chiavi ruotate ogni 90gg"]},
              {title: "Compliance", items: ["GDPR compliant", "SOC 2 Type II", "ISO 27001 in corso"]},
              {title: "Infrastructure", items: ["AWS EU (Irlanda)", "Backup giornalieri", "99.9% uptime SLA"]},
              {title: "Testing", items: ["Penetration test trimestrali", "Vulnerability scanning continuo", "Bug bounty program"]}
            ].map((section, idx) => (
              <div key={idx} className="card">
                <h3 className="text-xl font-bold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-white/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          <div className="card bg-brand-500/10 border-brand-500/30 p-8">
            <h3 className="text-2xl font-bold mb-4">Segnala una vulnerabilità</h3>
            <p className="text-white/80 mb-6">
              Abbiamo un programma di responsible disclosure. Se trovi una vulnerabilità, segnalacela:
            </p>
            <a href="mailto:security@promptreview.com" className="btn btn-primary">
              security@promptreview.com
            </a>
          </div>

          <div className="mt-8 text-center">
            <Link href="/faq" className="btn btn-ghost">
              Altre domande? Leggi le FAQ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
