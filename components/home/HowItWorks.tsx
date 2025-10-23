export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Il cliente scrive il prompt",
      description: "Accede a un'interfaccia semplice e descrive cosa vuole modificare. Nessuna competenza tecnica richiesta.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      )
    },
    {
      number: "02",
      title: "L'AI genera il codice",
      description: "Il sistema traduce la richiesta in codice pulito, seguendo le best practice del tuo progetto.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      number: "03",
      title: "PR + Preview automatici",
      description: "Viene creata una Pull Request su GitHub con link di anteprima live. Tutto in 5 minuti.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      )
    },
    {
      number: "04",
      title: "Tu approvi e vai live",
      description: "Rivedi il codice, testa l'anteprima e fai merge quando sei pronto. Deploy automatico in produzione.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <section className="section relative">
      <div className="container-narrow">
        <div className="text-center space-y-4 mb-16">
          <h2 className="section-title">
            Come <span className="gradient-text">funziona</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Dalla richiesta al deploy in 4 passaggi semplici. Niente da installare, niente da configurare.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-500 via-brand-400 to-brand-500 hidden md:block" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative flex flex-col md:flex-row gap-6 items-start"
              >
                {/* Step number indicator */}
                <div className="flex-shrink-0 relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-2xl font-bold shadow-lg shadow-brand-500/50">
                    {step.number}
                  </div>
                </div>

                {/* Content card */}
                <div className="flex-1 card group">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-brand-500/10 text-brand-300 group-hover:scale-110 transition-transform duration-300">
                      {step.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                      <p className="text-white/70 leading-relaxed text-lg">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <a href="/how-it-works" className="btn btn-primary btn-large">
            Scopri tutti i dettagli
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
