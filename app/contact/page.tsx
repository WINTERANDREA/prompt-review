"use client";
import { useState } from "react";

export default function Page() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen">
      <section className="section">
        <div className="container-narrow text-center">
          <h1 className="section-title mb-6">
            Parliamo del tuo <span className="gradient-text">progetto</span>
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mb-12">
            Prenota una demo personalizzata o scrivici per qualsiasi domanda.
            Ti rispondiamo entro 24 ore.
          </p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a href="mailto:hello@promptreview.com" className="text-brand-400 hover:text-brand-300 text-sm">
                      hello@promptreview.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Sede</h3>
                    <p className="text-white/70 text-sm">
                      Via Example 123<br />
                      20100 Milano, Italia
                    </p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Orari</h3>
                    <p className="text-white/70 text-sm">
                      Lun-Ven: 9:00 - 18:00<br />
                      Risposta entro 24h
                    </p>
                  </div>
                </div>
              </div>

              <div className="card bg-brand-500/10 border-brand-500/30">
                <h3 className="font-semibold mb-3">Social</h3>
                <div className="flex gap-3">
                  {[
                    {name: "Twitter", icon: "𝕏", url: "#"},
                    {name: "LinkedIn", icon: "in", url: "#"},
                    {name: "GitHub", icon: "", url: "#"}
                  ].map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      className="w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                      aria-label={social.name}
                    >
                      <span className="text-lg">{social.icon || social.name[0]}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="card p-8">
                {!submitted ? (
                  <form
                    className="space-y-6"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSubmitted(true);
                    }}
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Nome e cognome *
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full rounded-xl bg-white/5 border border-white/10 p-4 outline-none focus:border-brand-500 transition-colors"
                          placeholder="Mario Rossi"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          required
                          className="w-full rounded-xl bg-white/5 border border-white/10 p-4 outline-none focus:border-brand-500 transition-colors"
                          placeholder="mario@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Azienda
                        </label>
                        <input
                          type="text"
                          className="w-full rounded-xl bg-white/5 border border-white/10 p-4 outline-none focus:border-brand-500 transition-colors"
                          placeholder="La tua agenzia"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Telefono
                        </label>
                        <input
                          type="tel"
                          className="w-full rounded-xl bg-white/5 border border-white/10 p-4 outline-none focus:border-brand-500 transition-colors"
                          placeholder="+39 123 456 7890"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Cosa vuoi fare? *
                      </label>
                      <select
                        required
                        className="w-full rounded-xl bg-white/5 border border-white/10 p-4 outline-none focus:border-brand-500 transition-colors"
                      >
                        <option value="">Seleziona...</option>
                        <option value="demo">Prenotare una demo</option>
                        <option value="info">Richiedere informazioni</option>
                        <option value="pricing">Discutere prezzi</option>
                        <option value="support">Supporto tecnico</option>
                        <option value="other">Altro</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">
                        Messaggio *
                      </label>
                      <textarea
                        required
                        rows={6}
                        className="w-full rounded-xl bg-white/5 border border-white/10 p-4 outline-none focus:border-brand-500 transition-colors resize-none"
                        placeholder="Raccontaci il tuo progetto e cosa vorresti ottenere con Prompt Review..."
                      />
                    </div>

                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        id="privacy"
                        required
                        className="mt-1"
                      />
                      <label htmlFor="privacy" className="text-sm text-white/70">
                        Accetto la{" "}
                        <a href="/privacy" className="text-brand-400 hover:text-brand-300">
                          Privacy Policy
                        </a>{" "}
                        e autorizzo il trattamento dei miei dati personali *
                      </label>
                    </div>

                    <button type="submit" className="btn btn-primary btn-large w-full">
                      Invia richiesta
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
                      <svg className="w-10 h-10 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold mb-3">Grazie per il tuo interesse!</h3>
                    <p className="text-white/70 mb-6">
                      Abbiamo ricevuto la tua richiesta. Ti risponderemo entro 24 ore.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn btn-ghost"
                    >
                      Invia un altro messaggio
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
