export function Features() {
  const features = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: "−70% tempo in review",
      description: "Elimina cicli infiniti di email e riunioni. Il cliente scrive, tu approvi, fatto.",
      stat: "70%"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
      title: "5 min → Preview",
      description: "Ogni richiesta genera automaticamente un link di anteprima live. Zero attesa.",
      stat: "5min"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "0 rischi in prod",
      description: "Deploy protetto da CI/CD. Nulla va online senza la tua approvazione esplicita.",
      stat: "100%"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      title: "Linguaggio naturale",
      description: "Il cliente scrive come parlerebbe. L'AI traduce in codice professionale.",
      stat: "AI"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      title: "Tutto tracciato",
      description: "Ogni modifica è una PR su GitHub. History completa, rollback immediato.",
      stat: "Git"
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: "Sicurezza enterprise",
      description: "Codice privato, dati crittografati, conformità GDPR. Il tuo repo resta tuo.",
      stat: "GDPR"
    }
  ];

  return (
    <section className="section bg-white/5">
      <div className="container-wide">
        <div className="text-center space-y-4 mb-16">
          <h2 className="section-title">
            Tutto ciò che serve per{" "}
            <span className="gradient-text">modernizzare le review</span>
          </h2>
          <p className="section-subtitle max-w-3xl mx-auto">
            Elimina l'attrito tra richiesta del cliente e deploy. Ogni feature è progettata per risparmiare tempo reale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="card-feature group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start justify-between w-full">
                <div className="p-3 rounded-xl bg-gradient-to-br from-brand-500/20 to-brand-600/20 text-brand-300 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <span className="text-xs font-mono font-bold text-brand-400 bg-brand-500/10 px-3 py-1 rounded-full">
                  {feature.stat}
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2">{feature.title}</h3>
                <p className="text-white/70 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
