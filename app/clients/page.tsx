import Link from "next/link";

export const metadata = { title: "Per clienti" };

export default function Page() {
  return (
    <div className="min-h-screen">
      <section className="section relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse-slow" />
        </div>

        <div className="container-narrow relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-6">
            ✨ Zero competenze tecniche richieste
          </div>

          <h1 className="section-title mb-6">
            Chiedi modifiche al tuo sito
            <br />
            <span className="gradient-text">parlando normalmente</span>
          </h1>

          <p className="section-subtitle max-w-3xl mx-auto mb-12">
            Niente gergo tecnico, niente ticket complicati. Scrivi cosa vuoi cambiare come se parlassi con il tuo team,
            vedi l'anteprima in pochi minuti, dai l'OK. Semplice così.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn btn-primary btn-large">
              Prova con una demo
            </Link>
            <Link href="/how-it-works" className="btn btn-ghost btn-large">
              Guarda come funziona
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-white/5">
        <div className="container-wide">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "💬",
                title: "Parli, non apri ticket",
                description: "Descrivi cosa vuoi modificare in linguaggio naturale. L'AI capisce e traduce in codice professionale per te."
              },
              {
                icon: "👀",
                title: "Preview immediate",
                description: "In 5 minuti hai un link per vedere le modifiche live. Condividilo con chi vuoi, raccogli feedback prima di pubblicare."
              },
              {
                icon: "✅",
                title: "Tu decidi quando pubblicare",
                description: "Dai l'OK solo quando sei sicuro. Niente sorprese, niente modifiche non autorizzate, controllo totale."
              }
            ].map((item, idx) => (
              <div key={idx} className="card-feature text-center">
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                <p className="text-white/70 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          <h2 className="section-title text-center mb-12">
            Come funziona per <span className="gradient-text">te</span>
          </h2>

          <div className="space-y-6">
            {[
              {step: "1", title: "Accedi alla tua 'Stanza'", desc: "La tua agenzia ti ha dato accesso. Login con email, nessuna installazione."},
              {step: "2", title: "Scrivi cosa vuoi cambiare", desc: "Es: 'Voglio il bottone CTA più grande e di colore rosso nella homepage'"},
              {step: "3", title: "Ricevi il link di anteprima", desc: "In pochi minuti vedi esattamente come sarà. Funziona su tutti i device."},
              {step: "4", title: "Dai OK o chiedi modifiche", desc: "Se va bene approvi, altrimenti descrivi cosa sistemare. Ripeti finché sei soddisfatto."},
              {step: "5", title: "L'agenzia pubblica", desc: "Una volta approvato, il team fa partire il deploy. Tu ricevi notifica quando è live."}
            ].map((item, idx) => (
              <div key={idx} className="card flex items-start gap-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-xl font-bold flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-white/70">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-gradient-to-b from-white/5 to-transparent">
        <div className="container-narrow">
          <div className="card glow text-center p-12">
            <h2 className="text-4xl font-bold mb-4">
              Vuoi provare?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Chiedi alla tua agenzia di attivare Prompt Review.
              Oppure contattaci per una demo.
            </p>
            <Link href="/contact" className="btn btn-primary btn-large">
              Contattaci
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
