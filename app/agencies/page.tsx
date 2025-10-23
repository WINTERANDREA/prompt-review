import Link from "next/link";

export const metadata = { title: "Per agenzie" };

export default function Page() {
  const benefits = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "Più progetti, stesso team",
      description: "Con il 70% di tempo risparmiato in review, puoi gestire più clienti senza aumentare il team. Ogni developer è più produttivo.",
      metric: "+40% capacity"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Margini più alti",
      description: "Riduci drasticamente le ore non fatturabili (email, call, rework). Aumenta la redditività su ogni progetto senza alzare i prezzi.",
      metric: "+25% profitto"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Qualità costante",
      description: "Codice sempre validato, testato e conforme agli standard. Elimina il 'funziona sul mio PC' e le regressioni in produzione.",
      metric: "100% standard"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Clienti più felici",
      description: "Preview immediate, tracciabilità totale, zero gergo tecnico. I clienti vedono risultati in minuti invece di giorni.",
      metric: "↑ satisfaction"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Team più felice",
      description: "Developer che scrivono codice invece di gestire ticket. PM che coordinano invece di fare ping-pong via email.",
      metric: "↑ retention"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: "Scalabilità reale",
      description: "Aggiungi nuovi clienti senza stress. Il sistema scala automaticamente, tu mantieni il controllo totale su cosa va in produzione.",
      metric: "Illimitato"
    }
  ];

  const features = [
    {
      title: "White-label completo",
      description: "Logo, colori, dominio personalizzato. I tuoi clienti vedono solo il tuo brand.",
      items: [
        "Domini personalizzati (es. review.tuaagenzia.it)",
        "Logo e brand colors personalizzabili",
        "Email transazionali con il tuo dominio",
        "Nessun riferimento a Prompt Review"
      ]
    },
    {
      title: "Multi-tenant sicuro",
      description: "Ogni cliente ha la sua 'Stanza' isolata con dati e permessi separati.",
      items: [
        "Isolamento completo tra clienti",
        "Permessi granulari per utente",
        "Dashboard centralizzata per l'agenzia",
        "Gestione team e collaboratori"
      ]
    },
    {
      title: "Governance avanzata",
      description: "Controllo totale su chi può fare cosa. Audit trail immutabile di ogni azione.",
      items: [
        "Branch protection rules configurabili",
        "Required reviewers per client",
        "Audit log con hash-chain immutabile",
        "Alerting su eventi critici"
      ]
    },
    {
      title: "Billing semplificato",
      description: "Un'unica fattura per tutti i clienti, oppure fatturazione separata per reselling.",
      items: [
        "Fatturazione mensile/annuale consolidata",
        "Reselling con margine personalizzabile",
        "Report utilizzo per cliente",
        "Supporto multi-valuta"
      ]
    }
  ];

  const useCases = [
    {
      title: "Agenzia Web",
      description: "Gestisci 20+ siti per retail/e-commerce con team di 5 developer",
      challenge: "Clienti che chiedono continue modifiche last-minute",
      solution: "Preview immediate per ogni richiesta, deploy controllato senza interrompere gli sprint",
      result: "Da 3 a 12 clienti gestiti con lo stesso team"
    },
    {
      title: "Software House",
      description: "Manutenzione di 50+ progetti legacy per aziende enterprise",
      challenge: "Ogni modifica richiede analisi, preventivo, pianificazione sprint",
      solution: "Modifiche minori gestite automaticamente, team focalizzato su feature complesse",
      result: "60% di tempo risparmiato su task ripetitivi"
    },
    {
      title: "Freelance Network",
      description: "Collettivo di 10 freelancer che condividono clienti",
      challenge: "Coordinamento caotico, nessuna standardizzazione, cliente confuso",
      solution: "Workflow unificato, stessa qualità da tutti i freelancer, cliente sempre aggiornato",
      result: "Passaggi di consegne istantanei tra freelancer"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="section relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse-slow" />
        </div>

        <div className="container-narrow relative z-10">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium">
              <svg className="w-4 h-4 text-brand-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
              </svg>
              Trusted by 200+ agencies
            </div>

            <h1 className="section-title">
              Trasforma la tua agenzia in una
              <br />
              <span className="gradient-text">macchina da produttività</span>
            </h1>

            <p className="section-subtitle max-w-3xl mx-auto">
              Gestisci più clienti senza aumentare il team. Elimina email infinite, call inutili e rework.
              Consegna modifiche in minuti invece di giorni.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/contact" className="btn btn-primary btn-large">
                Prenota demo personalizzata
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </Link>
              <Link href="/pricing" className="btn btn-ghost btn-large">
                Vedi piani e prezzi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section bg-white/5">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">
              Perché le agenzie ci <span className="gradient-text">adorano</span>
            </h2>
            <p className="section-subtitle max-w-2xl mx-auto">
              Risultati concreti dal primo giorno. Nessuna promessa, solo numeri reali.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, idx) => (
              <div key={idx} className="card-feature group">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-brand-500/20 to-brand-600/20 text-brand-300 group-hover:scale-110 transition-transform duration-300">
                    {benefit.icon}
                  </div>
                  <span className="text-xs font-mono font-bold text-brand-400 bg-brand-500/10 px-3 py-1 rounded-full">
                    {benefit.metric}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                <p className="text-white/70 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">
              Tutto ciò che ti serve per <span className="gradient-text">scalare</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="card">
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-white/70 mb-6">{feature.description}</p>
                <ul className="space-y-3">
                  {feature.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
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

      {/* Use Cases */}
      <section className="section bg-gradient-to-b from-white/5 to-transparent">
        <div className="container-narrow">
          <div className="text-center mb-16">
            <h2 className="section-title mb-4">
              Chi lo usa e <span className="gradient-text">perché</span>
            </h2>
            <p className="section-subtitle">
              Casi d'uso reali da agenzie che hanno già fatto il salto.
            </p>
          </div>

          <div className="space-y-8">
            {useCases.map((useCase, idx) => (
              <div key={idx} className="card">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-xl font-bold flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{useCase.title}</h3>
                    <p className="text-white/60">{useCase.description}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mt-6">
                  <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30">
                    <div className="text-sm font-semibold text-red-400 mb-2">❌ Challenge</div>
                    <p className="text-sm text-white/80">{useCase.challenge}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/30">
                    <div className="text-sm font-semibold text-blue-400 mb-2">💡 Solution</div>
                    <p className="text-sm text-white/80">{useCase.solution}</p>
                  </div>
                  <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30">
                    <div className="text-sm font-semibold text-green-400 mb-2">✓ Result</div>
                    <p className="text-sm text-white/80">{useCase.result}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-narrow">
          <div className="card glow text-center p-12">
            <h2 className="text-4xl font-bold mb-4">
              Pronto a scalare la tua agenzia?
            </h2>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Prenota una demo di 30 minuti. Ti mostriamo come funziona sul TUO progetto reale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn btn-primary btn-large">
                Prenota demo ora
              </Link>
              <Link href="/pricing" className="btn btn-ghost btn-large">
                Vedi piani e prezzi
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
