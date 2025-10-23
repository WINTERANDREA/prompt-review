export function Stats() {
  const stats = [
    {
      value: "70%",
      label: "Riduzione tempi review",
      description: "Meno riunioni, più produttività"
    },
    {
      value: "5min",
      label: "Tempo medio di preview",
      description: "Dalla richiesta al link live"
    },
    {
      value: "100%",
      label: "Tracciabilità completa",
      description: "Ogni modifica è una PR"
    },
    {
      value: "0",
      label: "Deploy non autorizzati",
      description: "Controllo totale sul merge"
    }
  ];

  return (
    <section className="section bg-gradient-to-br from-brand-950/50 to-brand-900/30">
      <div className="container-wide">
        <div className="text-center space-y-4 mb-16">
          <h2 className="section-title">
            I numeri che <span className="gradient-text">contano davvero</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Risultati misurabili, dal primo giorno di utilizzo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="relative group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Card */}
              <div className="card text-center h-full flex flex-col justify-center">
                <div className="space-y-2">
                  <div className="text-6xl font-bold gradient-text mb-4 group-hover:scale-110 transition-transform duration-300">
                    {stat.value}
                  </div>
                  <div className="text-xl font-semibold text-white mb-2">
                    {stat.label}
                  </div>
                  <div className="text-white/60">
                    {stat.description}
                  </div>
                </div>
              </div>

              {/* Hover effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-500/0 to-brand-600/0 group-hover:from-brand-500/5 group-hover:to-brand-600/5 transition-all duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Testimonial section */}
        <div className="mt-20">
          <div className="card max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <div className="flex-shrink-0">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-3xl font-bold shadow-xl">
                  A
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <p className="text-xl md:text-2xl leading-relaxed mb-4 italic">
                  "Abbiamo dimezzato il tempo speso in review. I clienti sono più felici, noi più produttivi. Win-win."
                </p>
                <div>
                  <div className="font-semibold text-brand-300">Alessandro Rossi</div>
                  <div className="text-white/60 text-sm">Co-founder @ WebStudio</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
