export function BeforeAfter() {
  return (
    <section className="section bg-white/5">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">
            Prima e dopo <span className="gradient-text">Prompt Review</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Confronta il vecchio modo di gestire le revisioni con il nostro workflow automatizzato.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* BEFORE */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-red-400">Prima</h3>
            </div>

            {[
              {
                step: "Richiesta cliente",
                time: "30 min",
                description: "Email confusa, chiamata di chiarimento, altra email, altro call..."
              },
              {
                step: "Scrivere specifiche",
                time: "45 min",
                description: "Il PM traduce in task Jira con acceptance criteria, mockup, ecc."
              },
              {
                step: "Sviluppo",
                time: "2-4 ore",
                description: "Dev legge task, fa domande, sviluppa, testa in locale."
              },
              {
                step: "Deploy staging",
                time: "20 min",
                description: "Push, CI build, deploy, condivisione link al cliente."
              },
              {
                step: "Feedback loop",
                time: "1-3 giorni",
                description: "Cliente vede, vuole modifiche, altro giro email/call/task."
              },
              {
                step: "Approvazione finale",
                time: "1 giorno",
                description: "Cliente approva, agenzia fa review, merge, deploy prod."
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="relative pl-8 pb-8 border-l-2 border-red-500/30 last:border-0 last:pb-0"
              >
                <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-red-500/50 border-2 border-red-500" />
                <div className="card border-red-500/20 hover:border-red-500/40">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-lg">{item.step}</h4>
                    <span className="text-xs px-2 py-1 rounded-full bg-red-500/20 text-red-400 font-mono">
                      {item.time}
                    </span>
                  </div>
                  <p className="text-sm text-white/70">{item.description}</p>
                </div>
              </div>
            ))}

            <div className="card bg-red-500/10 border-red-500/30">
              <div className="text-center">
                <div className="text-4xl font-bold text-red-400 mb-2">~3-5 giorni</div>
                <p className="text-white/70">Tempo totale medio per una modifica</p>
              </div>
            </div>
          </div>

          {/* AFTER */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-3xl font-bold text-green-400">Dopo</h3>
            </div>

            {[
              {
                step: "Cliente scrive prompt",
                time: "2 min",
                description: "Interfaccia guidata, descrive cosa vuole in linguaggio naturale."
              },
              {
                step: "AI genera codice",
                time: "1 min",
                description: "Analisi, generazione, validazione automatica. Zero intervento umano."
              },
              {
                step: "PR + Preview automatici",
                time: "2 min",
                description: "GitHub PR creata, deploy staging, link pronto da condividere."
              },
              {
                step: "Review agenzia",
                time: "10 min",
                description: "Codice pulito, test passati, preview funzionante. Quick review."
              },
              {
                step: "Merge & Deploy",
                time: "1 min",
                description: "Approve, merge, deploy automatico in produzione. Fatto."
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="relative pl-8 pb-8 border-l-2 border-green-500/30 last:border-0 last:pb-0"
              >
                <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-green-500/50 border-2 border-green-500 animate-pulse" />
                <div className="card border-green-500/20 hover:border-green-500/40">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-lg">{item.step}</h4>
                    <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400 font-mono">
                      {item.time}
                    </span>
                  </div>
                  <p className="text-sm text-white/70">{item.description}</p>
                </div>
              </div>
            ))}

            <div className="card bg-green-500/10 border-green-500/30 glow">
              <div className="text-center">
                <div className="text-4xl font-bold text-green-400 mb-2">~15 minuti</div>
                <p className="text-white/70">Tempo totale medio per una modifica</p>
              </div>
            </div>
          </div>
        </div>

        {/* Summary comparison */}
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          <div className="card text-center">
            <div className="text-5xl font-bold gradient-text mb-3">95%</div>
            <div className="text-lg font-semibold mb-2">Tempo risparmiato</div>
            <p className="text-sm text-white/60">Da giorni a minuti per ogni modifica</p>
          </div>
          <div className="card text-center">
            <div className="text-5xl font-bold gradient-text mb-3">80%</div>
            <div className="text-lg font-semibold mb-2">Meno comunicazioni</div>
            <p className="text-sm text-white/60">Niente più email/call infiniti</p>
          </div>
          <div className="card text-center">
            <div className="text-5xl font-bold gradient-text mb-3">100%</div>
            <div className="text-lg font-semibold mb-2">Tracciabilità</div>
            <p className="text-sm text-white/60">Ogni modifica è una PR su Git</p>
          </div>
        </div>
      </div>
    </section>
  );
}
