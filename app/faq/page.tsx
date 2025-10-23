"use client";
import { useState } from "react";
import Link from "next/link";

const faqs = [
  {
    category: "Generale",
    questions: [
      {
        q: "Cos'è Prompt Review?",
        a: "Prompt Review è una piattaforma che permette ai clienti di richiedere modifiche ai siti web in linguaggio naturale. L'AI genera il codice, crea una PR su GitHub con anteprima, e l'agenzia approva prima del deploy. Elimina email infinite e rework."
      },
      {
        q: "Per chi è pensato?",
        a: "Per agenzie web, software house, freelancer e team di sviluppo che gestiscono siti per clienti esterni. Perfetto se passi troppo tempo a gestire richieste di modifica invece di sviluppare nuove feature."
      },
      {
        q: "Serve coinvolgere i developer per ogni micro-modifica?",
        a: "No: il cliente invia un prompt, generiamo una PR con anteprima automaticamente. Il team interviene solo in review per approvare o richiedere modifiche. Il 70% del lavoro è automatizzato."
      }
    ]
  },
  {
    category: "Tecnico",
    questions: [
      {
        q: "Che tecnologie supportate?",
        a: "React, Next.js, Vue, Svelte, Angular e HTML/CSS/JS vanilla. L'AI si adatta automaticamente al framework rilevato nel repository. Se usi qualcosa di diverso, contattaci per verificare la compatibilità."
      },
      {
        q: "Come prevenite errori in produzione?",
        a: "Produzione protetta da branch protection + CI/CD obbligatorio. Ogni PR deve passare lint, typecheck, test e build prima di poter essere mergiata. L'agenzia ha sempre l'ultima parola."
      },
      {
        q: "Cosa succede se l'AI genera codice con bug?",
        a: "L'AI riprova automaticamente fino a 3 volte se i check CI falliscono. Nel 95% dei casi il codice è perfetto al primo tentativo. Se fallisce comunque, notifichiamo l'agenzia che può intervenire manualmente."
      }
    ]
  },
  {
    category: "Sicurezza",
    questions: [
      {
        q: "I nostri dati sono al sicuro?",
        a: "Sì. Crittografia end-to-end, permessi GitHub minimi, audit log immutabile, data residency EU. GDPR compliant e SOC 2 Type II. Il tuo codice non lascia mai i tuoi server, accediamo solo per creare PR."
      },
      {
        q: "Posso limitare cosa può modificare il cliente?",
        a: "Assolutamente. Configuri una allow-list di file/cartelle modificabili. Es: puoi consentire modifiche a testi/immagini ma non al layout o agli script. .env e secrets sono sempre off-limits."
      },
      {
        q: "Chi può fare merge in produzione?",
        a: "Solo gli utenti che configuri tu. Branch protection attiva: serve review umana + check CI verdi. L'AI può solo proporre modifiche, mai mergiare autonomamente."
      }
    ]
  },
  {
    category: "Prezzi",
    questions: [
      {
        q: "Quanto costa?",
        a: "Starter: 79€/mese (30 richieste), Professional: 199€/mese (100 richieste), Enterprise: custom. Tutti i piani includono anteprime illimitate. Sconto 17% sul pagamento annuale. 14 giorni di prova gratuita."
      },
      {
        q: "Cosa succede se supero il limite di richieste?",
        a: "Puoi acquistare richieste extra a 2€ cadauna, oppure fare upgrade al piano successivo. Ti avvisiamo quando raggiungi l'80% del limite così puoi decidere in anticipo."
      },
      {
        q: "Posso usarlo con più clienti?",
        a: "Sì, è proprio pensato per questo. Un piano può coprire più clienti. Ogni cliente ha la sua 'Stanza' isolata con permessi separati. Nel piano Pro hai white-label per rivendere il servizio."
      }
    ]
  },
  {
    category: "Setup",
    questions: [
      {
        q: "Quanto tempo serve per iniziare?",
        a: "10-15 minuti. Installi la GitHub App, connetti il repository, configuri la allow-list di file modificabili, inviti il cliente. Fatto. Nessun codice da scrivere, nessuna infrastruttura da gestire."
      },
      {
        q: "Possiamo usare il nostro dominio/logo?",
        a: "Sì, nel piano Professional hai white-label completo. Domini personalizzati (es. review.tuaagenzia.it), logo, brand colors, email transazionali con il tuo dominio. Nessun riferimento a Prompt Review."
      },
      {
        q: "Cosa serve al cliente per usarlo?",
        a: "Solo un browser e un indirizzo email. Niente da installare, niente competenze tecniche. Accede alla sua 'Stanza', scrive cosa vuole modificare, riceve il link di anteprima. Semplice così."
      }
    ]
  }
];

export default function Page() {
  const [openCategory, setOpenCategory] = useState<string | null>("Generale");
  const [openQuestion, setOpenQuestion] = useState<string | null>(null);

  return (
    <div className="min-h-screen">
      <section className="section">
        <div className="container-narrow text-center">
          <h1 className="section-title mb-6">
            Domande <span className="gradient-text">Frequenti</span>
          </h1>
          <p className="section-subtitle max-w-2xl mx-auto mb-12">
            Trova risposte rapide alle domande più comuni. Non trovi quello che cerchi? <Link href="/contact" className="text-brand-400 hover:text-brand-300">Contattaci</Link>.
          </p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Categories sidebar */}
            <div className="lg:col-span-1">
              <div className="card sticky top-24">
                <h3 className="font-semibold mb-4">Categorie</h3>
                <nav className="space-y-2">
                  {faqs.map((cat) => (
                    <button
                      key={cat.category}
                      onClick={() => {
                        setOpenCategory(cat.category);
                        setOpenQuestion(null);
                      }}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                        openCategory === cat.category
                          ? "bg-brand-500 text-white"
                          : "hover:bg-white/5 text-white/70"
                      }`}
                    >
                      {cat.category}
                      <span className="text-xs ml-2 opacity-60">({cat.questions.length})</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Questions */}
            <div className="lg:col-span-3 space-y-4">
              {faqs
                .filter((cat) => !openCategory || cat.category === openCategory)
                .map((category) => (
                  <div key={category.category}>
                    <h2 className="text-2xl font-bold mb-6 gradient-text">
                      {category.category}
                    </h2>
                    <div className="space-y-4">
                      {category.questions.map((faq, idx) => {
                        const questionId = `${category.category}-${idx}`;
                        const isOpen = openQuestion === questionId;

                        return (
                          <div
                            key={questionId}
                            className={`card cursor-pointer transition-all duration-300 ${
                              isOpen
                                ? "border-brand-500 shadow-xl shadow-brand-500/20"
                                : "hover:border-white/20"
                            }`}
                            onClick={() => setOpenQuestion(isOpen ? null : questionId)}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <h3 className="text-lg font-semibold flex-1">
                                {faq.q}
                              </h3>
                              <button
                                className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                                  isOpen
                                    ? "bg-brand-500 text-white rotate-180"
                                    : "bg-white/5 text-white/50 hover:bg-white/10"
                                }`}
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                              </button>
                            </div>

                            <div
                              className={`overflow-hidden transition-all duration-300 ${
                                isOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
                              }`}
                            >
                              <p className="text-white/70 leading-relaxed">{faq.a}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white/5">
        <div className="container-narrow">
          <div className="card glow text-center p-12">
            <h2 className="text-3xl font-bold mb-4">
              Non hai trovato la risposta?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Siamo qui per aiutarti. Scrivici o prenota una demo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn btn-primary">
                Contattaci
              </Link>
              <Link href="/how-it-works" className="btn btn-ghost">
                Guarda come funziona
              </Link>
            </div>
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.flatMap((cat) =>
              cat.questions.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: { "@type": "Answer", text: faq.a }
              }))
            )
          })
        }}
      />
    </div>
  );
}
