"use client";
import { useState } from "react";

export function WorkflowFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Quanto tempo ci vuole davvero per vedere una preview?",
      answer: "In media 5 minuti dal momento in cui il cliente invia il prompt. Il tempo varia leggermente in base alla complessità della richiesta (una modifica semplice può richiedere 2-3 minuti, una più complessa 8-10), ma è sempre nell'ordine dei minuti, non ore o giorni."
    },
    {
      question: "L'AI capisce davvero richieste vaghe tipo 'rendilo più accattivante'?",
      answer: "L'AI è addestrata a fare domande di chiarimento quando la richiesta è troppo vaga. Guida il cliente a specificare meglio cosa intende (es. 'Vuoi colori più vivaci, animazioni, o un layout diverso?'). Questo processo di disambiguazione è automatico e richiede pochi secondi."
    },
    {
      question: "Cosa succede se il codice generato ha bug?",
      answer: "Prima del deploy, il codice passa attraverso: linting automatico, type checking TypeScript, test unitari e di integrazione, e check di sicurezza. Se qualcosa fallisce, l'AI riprova automaticamente fino a 3 volte. Se ancora fallisce, notifica l'agenzia che può intervenire manualmente. Nel 95% dei casi il codice è perfetto al primo tentativo."
    },
    {
      question: "Come funziona l'integrazione con GitHub?",
      answer: "Installiamo una GitHub App sul tuo repository (con permessi read/write limitati). Ogni richiesta genera una PR su un branch dedicato. La PR include: diff del codice, descrizione in italiano, label automatiche, e link alla preview. Tu mantieni il pieno controllo: puoi commentare, richiedere modifiche, o fare merge quando vuoi."
    },
    {
      question: "Posso limitare cosa può modificare il cliente?",
      answer: "Assolutamente sì. Durante l'onboarding configuri le 'zone modificabili': quali pagine, quali componenti, quali tipi di modifiche sono permesse. Ad esempio puoi consentire modifiche ai testi e immagini ma non al layout o agli script. Il cliente vede solo ciò che può modificare."
    },
    {
      question: "Come gestite i conflitti se più persone lavorano sullo stesso file?",
      answer: "Il sistema rileva automaticamente i conflitti prima di creare la PR. Se due richieste modificano lo stesso file, la seconda viene messa in coda e processata solo dopo il merge della prima. Il cliente riceve una notifica che spiega l'attesa e il motivo."
    },
    {
      question: "Supportate framework diversi da Next.js?",
      answer: "Sì, supportiamo: React (CRA, Vite), Vue, Svelte, Angular, e anche HTML/CSS/JS vanilla. L'AI si adatta automaticamente al framework rilevato nel tuo repository. Se usi un framework meno comune, contattaci per verificare la compatibilità."
    },
    {
      question: "Cosa succede se voglio modificare il codice generato dall'AI?",
      answer: "La PR è normale codice Git. Puoi fare checkout del branch, modificarlo localmente, push delle tue modifiche, e poi fare merge. Oppure puoi commentare sulla PR chiedendo modifiche specifiche, e l'AI aggiornerà il codice di conseguenza. Hai pieno controllo."
    },
    {
      question: "Come gestite il deploy in produzione?",
      answer: "Noi gestiamo solo il deploy su staging (preview). Il deploy in produzione avviene automaticamente tramite il tuo setup CI/CD esistente (Vercel, Netlify, GitHub Actions, ecc.) quando fai merge della PR su main/master. Non tocchiamo mai direttamente la produzione."
    },
    {
      question: "Posso rollback se qualcosa va storto?",
      answer: "Sì. Ogni deploy è una PR separata, quindi fare rollback significa semplicemente fare revert del merge su Git. Se hai setup di deploy automatico, il revert trigghera un nuovo deploy della versione precedente. Tempo di rollback: 2-3 minuti."
    }
  ];

  return (
    <section className="section bg-white/5">
      <div className="container-narrow">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">
            Domande <span className="gradient-text">frequenti</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Le risposte alle domande più comuni sul workflow e sul funzionamento tecnico.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`card cursor-pointer transition-all duration-300 ${
                openIndex === index
                  ? 'border-brand-500 shadow-xl shadow-brand-500/20'
                  : 'hover:border-white/20'
              }`}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-2 flex items-start gap-3">
                    <span className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                      openIndex === index
                        ? 'bg-gradient-to-br from-brand-500 to-brand-600 text-white'
                        : 'bg-white/5 text-white/50'
                    }`}>
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1">{faq.question}</span>
                  </h3>

                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      openIndex === index ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="pl-11 text-white/70 leading-relaxed">
                      {faq.answer}
                    </div>
                  </div>
                </div>

                <button
                  className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                    openIndex === index
                      ? 'bg-brand-500 text-white rotate-180'
                      : 'bg-white/5 text-white/50 hover:bg-white/10'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-lg text-white/70 mb-6">
            Hai altre domande? Il nostro team è pronto ad aiutarti.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn btn-primary">
              Prenota una demo
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </a>
            <a href="/faq" className="btn btn-ghost">
              Altre FAQ
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
