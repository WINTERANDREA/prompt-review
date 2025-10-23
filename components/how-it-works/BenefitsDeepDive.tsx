export function BenefitsDeepDive() {
  const benefits = [
    {
      category: "Per l'Agenzia",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      color: "from-blue-500 to-cyan-500",
      items: [
        {
          title: "Più progetti gestibili",
          description: "Con il 70% di tempo risparmiato in review, puoi gestire più clienti con lo stesso team.",
          metric: "+40% capacity"
        },
        {
          title: "Margini più alti",
          description: "Riduci le ore non fatturabili (email, call, rework) e aumenta la redditività di ogni progetto.",
          metric: "+25% profitto"
        },
        {
          title: "Qualità costante",
          description: "Codice sempre validato, testato e conforme. Niente più 'funziona sul mio PC'.",
          metric: "100% standard"
        },
        {
          title: "Team più felice",
          description: "Dev che scrivono codice vero invece di gestire ticket. PM che coordinano invece di fare ping-pong.",
          metric: "↑ satisfaction"
        }
      ]
    },
    {
      category: "Per il Cliente",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: "from-purple-500 to-pink-500",
      items: [
        {
          title: "Velocità impressionante",
          description: "Vede la preview in 5 minuti invece di aspettare giorni. Feedback immediato su cosa funziona.",
          metric: "20x più veloce"
        },
        {
          title: "Zero competenze tecniche",
          description: "Parla normalmente, come farebbe con te. L'AI capisce e traduce in codice professionale.",
          metric: "0 training"
        },
        {
          title: "Trasparenza totale",
          description: "Ogni richiesta è tracciata. Può vedere lo stato, la preview, quando andrà online.",
          metric: "100% visibilità"
        },
        {
          title: "Budget prevedibile",
          description: "Niente sorprese a fine mese. Ogni modifica ha un costo chiaro e concordato.",
          metric: "Flat fee"
        }
      ]
    },
    {
      category: "Per il Progetto",
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      color: "from-green-500 to-emerald-500",
      items: [
        {
          title: "Codebase pulito",
          description: "Ogni PR è atomica, reviewata, con test. Git history leggibile e utile.",
          metric: "Clean git"
        },
        {
          title: "Zero debito tecnico",
          description: "L'AI segue le best practice del progetto. Niente più 'lo sistemo dopo'.",
          metric: "0 tech debt"
        },
        {
          title: "Documentazione automatica",
          description: "Ogni modifica è auto-documentata nella PR. Commenti utili, non rumore.",
          metric: "Docs up-to-date"
        },
        {
          title: "Rollback sicuro",
          description: "Ogni deploy è tracciato. Rollback in un click se qualcosa non va.",
          metric: "1-click rollback"
        }
      ]
    }
  ];

  return (
    <section className="section bg-gradient-to-b from-white/5 to-transparent">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">
            Benefici <span className="gradient-text">per tutti</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Una soluzione win-win-win: agenzia, cliente e progetto crescono insieme.
          </p>
        </div>

        <div className="space-y-12">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="animate-fade-in-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center text-white shadow-lg`}>
                  {benefit.icon}
                </div>
                <h3 className="text-3xl font-bold">{benefit.category}</h3>
              </div>

              {/* Benefits Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {benefit.items.map((item, i) => (
                  <div
                    key={i}
                    className="card group hover:shadow-2xl"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-xl font-bold flex-1">{item.title}</h4>
                      <span className={`text-xs px-3 py-1 rounded-full bg-gradient-to-r ${benefit.color} text-white font-bold whitespace-nowrap ml-2`}>
                        {item.metric}
                      </span>
                    </div>
                    <p className="text-white/70 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ROI Calculator teaser */}
        <div className="mt-16 card glow text-center p-12">
          <h3 className="text-3xl font-bold mb-4">
            Calcola il tuo <span className="gradient-text">ROI</span>
          </h3>
          <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
            In media, le agenzie recuperano l'investimento in meno di 2 mesi grazie al tempo risparmiato.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto mb-8">
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">15h</div>
              <div className="text-sm text-white/60">risparmiate a settimana</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">€3.5k</div>
              <div className="text-sm text-white/60">risparmiati al mese</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mb-2">45 giorni</div>
              <div className="text-sm text-white/60">per break-even</div>
            </div>
          </div>
          <a href="/pricing" className="btn btn-primary btn-large">
            Vedi i piani
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
