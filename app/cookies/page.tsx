"use client";
import { useState } from "react";

export default function Page() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const cookieCategories = [
    {
      id: "essential",
      name: "Strettamente Necessari",
      color: "green",
      required: true,
      description: "Questi cookie sono essenziali per il funzionamento del sito e non possono essere disabilitati.",
      cookies: [
        {
          name: "pr_session",
          purpose: "Mantiene la tua sessione autenticata",
          duration: "7 giorni",
          type: "HTTP Cookie",
          provider: "promptreview.com"
        },
        {
          name: "pr_csrf",
          purpose: "Protezione CSRF per la sicurezza",
          duration: "Sessione",
          type: "HTTP Cookie",
          provider: "promptreview.com"
        },
        {
          name: "pr_consent",
          purpose: "Memorizza le tue preferenze sui cookie",
          duration: "1 anno",
          type: "HTTP Cookie",
          provider: "promptreview.com"
        }
      ]
    },
    {
      id: "functional",
      name: "Funzionali",
      color: "blue",
      required: false,
      description: "Migliorano la funzionalità e personalizzazione del sito (es. lingua, tema).",
      cookies: [
        {
          name: "pr_lang",
          purpose: "Memorizza la lingua preferita",
          duration: "1 anno",
          type: "HTTP Cookie",
          provider: "promptreview.com"
        },
        {
          name: "pr_theme",
          purpose: "Salva le preferenze di visualizzazione",
          duration: "1 anno",
          type: "HTTP Cookie",
          provider: "promptreview.com"
        }
      ]
    },
    {
      id: "analytics",
      name: "Analitici",
      color: "purple",
      required: false,
      description: "Ci aiutano a capire come i visitatori interagiscono con il sito per migliorarlo.",
      cookies: [
        {
          name: "_ga",
          purpose: "Google Analytics - Distingue gli utenti",
          duration: "2 anni",
          type: "HTTP Cookie",
          provider: "google.com"
        },
        {
          name: "_ga_*",
          purpose: "Google Analytics - Mantiene stato sessione",
          duration: "2 anni",
          type: "HTTP Cookie",
          provider: "google.com"
        },
        {
          name: "pr_analytics",
          purpose: "Analytics interno - traccia eventi",
          duration: "1 anno",
          type: "HTTP Cookie",
          provider: "promptreview.com"
        }
      ]
    },
    {
      id: "marketing",
      name: "Marketing",
      color: "orange",
      required: false,
      description: "Utilizzati per mostrare annunci rilevanti e misurare l'efficacia delle campagne.",
      cookies: [
        {
          name: "_fbp",
          purpose: "Facebook Pixel - Traccia conversioni",
          duration: "3 mesi",
          type: "HTTP Cookie",
          provider: "facebook.com"
        },
        {
          name: "pr_utm",
          purpose: "Traccia sorgente di traffico (UTM)",
          duration: "30 giorni",
          type: "HTTP Cookie",
          provider: "promptreview.com"
        }
      ]
    }
  ];

  const filteredCategories = activeCategory === "all"
    ? cookieCategories
    : cookieCategories.filter(cat => cat.id === activeCategory);

  return (
    <div className="container-narrow py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="section-title mb-8">
          Cookie <span className="gradient-text">Policy</span>
        </h1>

        <div className="card mb-6 bg-brand-500/10 border-brand-500/30">
          <p className="text-white/90 leading-relaxed">
            <strong>Ultimo aggiornamento:</strong> 22 Ottobre 2025
          </p>
          <p className="text-white/70 mt-2 leading-relaxed">
            Questa Cookie Policy spiega cosa sono i cookie, come li utilizziamo e come puoi gestirli.
            Utilizzando il nostro sito, acconsenti all'uso dei cookie in conformità con questa policy.
          </p>
        </div>

        <div className="space-y-8">
          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">Cosa sono i cookie?</h2>
            <p className="text-white/80 leading-relaxed mb-4">
              I cookie sono piccoli file di testo che vengono memorizzati sul tuo dispositivo (computer, tablet, smartphone)
              quando visiti un sito web. I cookie permettono al sito di ricordare le tue azioni e preferenze
              (come login, lingua, dimensione caratteri e altre preferenze di visualizzazione) per un periodo di tempo,
              così non devi reinserirle ogni volta che torni sul sito o navighi da una pagina all'altra.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mt-6">
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <span className="text-2xl">🍪</span>
                  Cookie di Prima Parte
                </h4>
                <p className="text-sm text-white/70">
                  Impostati direttamente da questo sito. Usiamo questi per funzionalità essenziali e analisi.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <span className="text-2xl">🌐</span>
                  Cookie di Terze Parti
                </h4>
                <p className="text-sm text-white/70">
                  Impostati da servizi esterni (Google Analytics, Facebook Pixel, ecc.) per analytics e marketing.
                </p>
              </div>
            </div>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">Come utilizziamo i cookie</h2>
            <p className="text-white/80 leading-relaxed mb-6">
              Utilizziamo i cookie per vari scopi, classificati in categorie. Puoi filtrare per categoria qui sotto:
            </p>

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              <button
                onClick={() => setActiveCategory("all")}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  activeCategory === "all"
                    ? "bg-brand-500 text-white"
                    : "bg-white/5 text-white/70 hover:bg-white/10"
                }`}
              >
                Tutti
              </button>
              {cookieCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    activeCategory === cat.id
                      ? "bg-brand-500 text-white"
                      : "bg-white/5 text-white/70 hover:bg-white/10"
                  }`}
                >
                  {cat.name}
                  {cat.required && (
                    <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-green-500/20 text-green-400">
                      Obbligatori
                    </span>
                  )}
                </button>
              ))}
            </div>

            {/* Cookie categories */}
            <div className="space-y-6">
              {filteredCategories.map((category) => (
                <div
                  key={category.id}
                  className="p-6 rounded-xl bg-white/5 border border-white/10"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                      <p className="text-white/70 text-sm">{category.description}</p>
                    </div>
                    {category.required && (
                      <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold whitespace-nowrap">
                        Sempre attivi
                      </span>
                    )}
                  </div>

                  <div className="space-y-4 mt-6">
                    {category.cookies.map((cookie, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-lg bg-white/5 border border-white/10"
                      >
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold mb-1 font-mono text-brand-300">
                              {cookie.name}
                            </h4>
                            <p className="text-sm text-white/70 mb-3">{cookie.purpose}</p>
                          </div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-white/50">Durata:</span>
                              <span className="text-white/90">{cookie.duration}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-white/50">Tipo:</span>
                              <span className="text-white/90">{cookie.type}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-white/50">Provider:</span>
                              <span className="text-white/90">{cookie.provider}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">Come gestire i cookie</h2>
            <p className="text-white/80 leading-relaxed mb-6">
              Hai il controllo completo sui cookie. Puoi gestirli in diversi modi:
            </p>

            <div className="space-y-6">
              <div className="p-6 rounded-lg bg-brand-500/10 border border-brand-500/30">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-brand-500/20 flex items-center justify-center">
                    ⚙️
                  </span>
                  Banner di consenso
                </h3>
                <p className="text-white/80 leading-relaxed">
                  Alla prima visita vedrai un banner che ti permette di accettare o rifiutare categorie
                  specifiche di cookie. Puoi cambiare le tue preferenze in qualsiasi momento cliccando
                  sul link "Gestisci cookie" nel footer.
                </p>
              </div>

              <div className="p-6 rounded-lg bg-white/5 border border-white/10">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                    🌐
                  </span>
                  Impostazioni del browser
                </h3>
                <p className="text-white/80 leading-relaxed mb-4">
                  Tutti i browser permettono di gestire i cookie. Ecco i link alle guide ufficiali:
                </p>
                <ul className="space-y-2">
                  {[
                    { name: "Google Chrome", url: "https://support.google.com/chrome/answer/95647" },
                    { name: "Mozilla Firefox", url: "https://support.mozilla.org/it/kb/Gestione%20dei%20cookie" },
                    { name: "Safari", url: "https://support.apple.com/it-it/guide/safari/sfri11471/mac" },
                    { name: "Microsoft Edge", url: "https://support.microsoft.com/it-it/microsoft-edge" }
                  ].map((browser) => (
                    <li key={browser.name} className="flex items-center gap-2">
                      <span className="text-brand-400">→</span>
                      <a
                        href={browser.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-400 hover:text-brand-300"
                      >
                        {browser.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 rounded-lg bg-white/5 border border-white/10">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-3">
                  <span className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center">
                    🚫
                  </span>
                  Opt-out da servizi di terze parti
                </h3>
                <p className="text-white/80 leading-relaxed mb-4">
                  Puoi disabilitare cookie specifici di terze parti:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <span className="text-brand-400">→</span>
                    <a
                      href="https://tools.google.com/dlpage/gaoptout"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-400 hover:text-brand-300"
                    >
                      Google Analytics Opt-out
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-brand-400">→</span>
                    <a
                      href="https://www.facebook.com/help/568137493302217"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-400 hover:text-brand-300"
                    >
                      Facebook Pixel Opt-out
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-brand-400">→</span>
                    <a
                      href="https://www.youronlinechoices.com/it/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-400 hover:text-brand-300"
                    >
                      Your Online Choices (EU)
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
              <p className="text-yellow-200/90 text-sm leading-relaxed">
                <strong>⚠️ Nota importante:</strong> Disabilitare alcuni cookie potrebbe influire sulla
                funzionalità del sito. I cookie "Strettamente Necessari" non possono essere disabilitati
                in quanto essenziali per il funzionamento del servizio.
              </p>
            </div>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">Altri Tecnologie di Tracciamento</h2>
            <p className="text-white/80 leading-relaxed mb-4">
              Oltre ai cookie, utilizziamo altre tecnologie simili:
            </p>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2">Local Storage</h4>
                <p className="text-sm text-white/70">
                  Memorizza preferenze e dati localmente nel browser. Non ha scadenza e rimane fino a cancellazione manuale.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2">Session Storage</h4>
                <p className="text-sm text-white/70">
                  Simile a Local Storage ma i dati vengono cancellati quando chiudi il browser.
                </p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2">Pixel di tracciamento</h4>
                <p className="text-sm text-white/70">
                  Piccole immagini invisibili nelle email per tracciare aperture e click (solo se hai acconsentito).
                </p>
              </div>
            </div>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">Modifiche a questa policy</h2>
            <p className="text-white/80 leading-relaxed">
              Potremmo aggiornare questa Cookie Policy periodicamente per riflettere cambiamenti nelle nostre
              pratiche o per altri motivi operativi, legali o normativi. La data di ultimo aggiornamento
              è indicata in cima alla pagina.
            </p>
          </section>

          <section className="card bg-brand-500/10 border-brand-500/30">
            <h2 className="text-2xl font-bold mb-4">Contatti</h2>
            <p className="text-white/90 leading-relaxed mb-4">
              Per domande sui cookie o su questa policy, contattaci:
            </p>
            <div className="space-y-2 text-white/90">
              <p><strong>Email:</strong> <a href="mailto:privacy@promptreview.com" className="text-brand-400 hover:text-brand-300">privacy@promptreview.com</a></p>
              <p><strong>Indirizzo:</strong> Via Example 123, 20100 Milano, Italia</p>
            </div>
            <div className="mt-6 pt-6 border-t border-white/20">
              <p className="text-sm text-white/70">
                Per maggiori informazioni sulla privacy, consulta la nostra{" "}
                <a href="/privacy" className="text-brand-400 hover:text-brand-300 font-semibold">
                  Privacy Policy completa
                </a>.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
