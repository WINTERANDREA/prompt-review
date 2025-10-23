"use client";
import { useState } from "react";
import Link from "next/link";

export default function Page() {
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annual">("monthly");

  const plans = [
    {
      name: "Starter",
      description: "Perfetto per piccoli progetti e test",
      priceMonthly: 79,
      priceAnnual: 790,
      features: [
        { text: "30 richieste/mese", included: true },
        { text: "Anteprime illimitate", included: true },
        { text: "1 repository", included: true },
        { text: "GitHub integration", included: true },
        { text: "Audit base A11y/SEO", included: true },
        { text: "Supporto email", included: true },
        { text: "White-label", included: false },
        { text: "SLA garantito", included: false }
      ],
      cta: "Inizia gratis",
      highlight: false
    },
    {
      name: "Professional",
      description: "Per agenzie che gestiscono più clienti",
      priceMonthly: 199,
      priceAnnual: 1990,
      features: [
        { text: "100 richieste/mese", included: true },
        { text: "Anteprime illimitate", included: true },
        { text: "5 repository", included: true },
        { text: "White-label completo", included: true },
        { text: "Domini personalizzati", included: true },
        { text: "Governance avanzata", included: true },
        { text: "SLA standard 99%", included: true },
        { text: "Supporto prioritario", included: true }
      ],
      cta: "Inizia ora",
      highlight: true,
      badge: "Più popolare"
    },
    {
      name: "Enterprise",
      description: "Per grandi team con esigenze avanzate",
      priceMonthly: null,
      priceAnnual: null,
      features: [
        { text: "Richieste illimitate", included: true },
        { text: "Repository illimitati", included: true },
        { text: "SLA elevato 99.9%", included: true },
        { text: "SSO (SAML/OAuth)", included: true },
        { text: "Data residency (EU)", included: true },
        { text: "Supporto dedicato 24/7", included: true },
        { text: "Onboarding personalizzato", included: true },
        { text: "Account manager", included: true }
      ],
      cta: "Contattaci",
      highlight: false
    }
  ];

  const addons = [
    { name: "Richieste extra", price: "2€/richiesta", description: "Oltre il limite del piano" },
    { name: "Repository aggiuntivi", price: "20€/mese", description: "Per ogni repository in più" },
    { name: "Utenti extra", price: "15€/utente/mese", description: "Oltre i 5 utenti inclusi" },
    { name: "Audit premium", price: "50€/mese", description: "Report dettagliati mensili" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="section relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse-slow" />
        </div>

        <div className="container-narrow relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-6">
            <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            14 giorni di prova gratuita
          </div>

          <h1 className="section-title mb-4">
            Prezzi <span className="gradient-text">semplici e trasparenti</span>
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mb-12">
            Scegli il piano adatto al tuo team. Cambia o cancella quando vuoi, senza vincoli.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-2 rounded-xl glass mb-12">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                billingPeriod === "monthly"
                  ? "bg-brand-500 text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Mensile
            </button>
            <button
              onClick={() => setBillingPeriod("annual")}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                billingPeriod === "annual"
                  ? "bg-brand-500 text-white"
                  : "text-white/60 hover:text-white"
              }`}
            >
              Annuale
              <span className="ml-2 text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400">
                -17%
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="section pt-0">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <div
                key={plan.name}
                className={`card relative ${
                  plan.highlight
                    ? "border-brand-500 shadow-2xl shadow-brand-500/20 scale-105"
                    : ""
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 text-white text-sm font-bold shadow-lg">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-white/60 text-sm mb-6">{plan.description}</p>

                  {plan.priceMonthly !== null ? (
                    <div className="mb-2">
                      <span className="text-5xl font-bold gradient-text">
                        {billingPeriod === "monthly"
                          ? plan.priceMonthly
                          : Math.round(plan.priceAnnual / 12)}
                        €
                      </span>
                      <span className="text-white/60 text-lg">/mese</span>
                    </div>
                  ) : (
                    <div className="text-3xl font-bold gradient-text mb-2">
                      Contattaci
                    </div>
                  )}

                  {billingPeriod === "annual" && plan.priceAnnual !== null && (
                    <p className="text-sm text-white/50">
                      Fatturati {plan.priceAnnual}€/anno
                    </p>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      {feature.included ? (
                        <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-white/20 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                      )}
                      <span className={feature.included ? "text-white/90" : "text-white/40"}>
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={`btn w-full ${plan.highlight ? "btn-primary" : "btn-ghost"}`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="section bg-white/5">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Add-ons disponibili</h2>
            <p className="text-white/70">Personalizza il tuo piano con funzionalità extra</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {addons.map((addon, idx) => (
              <div key={idx} className="card flex items-center justify-between">
                <div>
                  <h4 className="font-semibold mb-1">{addon.name}</h4>
                  <p className="text-sm text-white/60">{addon.description}</p>
                </div>
                <div className="text-xl font-bold gradient-text whitespace-nowrap ml-4">
                  {addon.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Pricing */}
      <section className="section">
        <div className="container-narrow">
          <h2 className="text-3xl font-bold text-center mb-12">Domande frequenti</h2>

          <div className="space-y-6">
            {[
              {
                q: "Posso cambiare piano in qualsiasi momento?",
                a: "Sì, puoi fare upgrade o downgrade quando vuoi. Le modifiche hanno effetto immediato e il costo viene prorato."
              },
              {
                q: "Cosa succede se supero il limite di richieste?",
                a: "Puoi acquistare richieste extra a 2€ cadauna, oppure fare upgrade al piano successivo. Ti avvisiamo quando raggiungi l'80% del limite."
              },
              {
                q: "È previsto un periodo di prova?",
                a: "Sì, tutti i piani includono 14 giorni di prova gratuita. Nessuna carta di credito richiesta."
              },
              {
                q: "Come funziona la fatturazione?",
                a: "Ricevi una fattura elettronica ogni mese (o anno) via email. Accettiamo carte di credito, bonifico bancario e PayPal."
              }
            ].map((faq, idx) => (
              <div key={idx} className="card">
                <h4 className="font-semibold mb-2">{faq.q}</h4>
                <p className="text-white/70">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-gradient-to-br from-brand-500/10 to-brand-600/10">
        <div className="container-narrow text-center">
          <h2 className="text-4xl font-bold mb-4">
            Pronto a iniziare?
          </h2>
          <p className="text-xl text-white/70 mb-8">
            Prova gratis per 14 giorni. Nessuna carta richiesta.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="btn btn-primary btn-large">
              Inizia la prova gratuita
            </Link>
            <Link href="/how-it-works" className="btn btn-ghost btn-large">
              Guarda come funziona
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
