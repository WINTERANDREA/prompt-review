"use client";
import { useState } from "react";

export function DetailedWorkflow() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: "01",
      title: "Il cliente invia il prompt",
      subtitle: "Richiesta in linguaggio naturale",
      description: "Il tuo cliente accede a un'interfaccia semplice e intuitiva dove può descrivere esattamente cosa vuole modificare sul sito. Non servono competenze tecniche, basta scrivere come se parlasse con te.",
      details: [
        {
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          ),
          title: "Interfaccia guidata",
          description: "Form strutturato che guida il cliente passo dopo passo: quale pagina modificare, cosa cambiare, obiettivo finale."
        },
        {
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          ),
          title: "Contesto automatico",
          description: "Il sistema carica automaticamente il contesto della pagina: layout attuale, componenti esistenti, stile grafico."
        },
        {
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          ),
          title: "Criteri di accettazione",
          description: "Il cliente può specificare come vuole verificare che la modifica sia corretta (es. 'il bottone deve essere visibile su mobile')."
        }
      ],
      illustration: (
        <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Browser window */}
          <rect x="50" y="40" width="300" height="220" rx="8" fill="url(#browserGradient)" />
          <rect x="50" y="40" width="300" height="30" rx="8" fill="#1e293b" />
          <circle cx="70" cy="55" r="5" fill="#ef4444" />
          <circle cx="90" cy="55" r="5" fill="#f59e0b" />
          <circle cx="110" cy="55" r="5" fill="#10b981" />

          {/* Form content */}
          <rect x="70" y="90" width="260" height="20" rx="4" fill="#334155" opacity="0.5" />
          <rect x="70" y="120" width="200" height="20" rx="4" fill="#334155" opacity="0.5" />
          <rect x="70" y="150" width="260" height="60" rx="4" fill="#334155" opacity="0.3" />
          <rect x="70" y="220" width="100" height="30" rx="6" fill="url(#buttonGradient)" />

          {/* Cursor */}
          <path d="M150 180 L150 200 L155 195 L160 205 L165 203 L160 193 L170 193 Z" fill="#0ea5e9" className="animate-pulse" />

          <defs>
            <linearGradient id="browserGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="buttonGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      number: "02",
      title: "L'AI genera il codice",
      subtitle: "Traduzione intelligente in codice professionale",
      description: "Il nostro sistema AI analizza la richiesta, comprende l'intento e genera codice di qualità production-ready che rispetta le convenzioni del tuo progetto e le best practice del settore.",
      details: [
        {
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          ),
          title: "Comprensione del contesto",
          description: "L'AI analizza il codebase esistente, individua i pattern utilizzati, le librerie, il design system e lo stile di codifica del team."
        },
        {
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          ),
          title: "Generazione del codice",
          description: "Produce codice pulito, commentato e testabile. Segue TypeScript strict, accessibilità WCAG AA, performance best practices."
        },
        {
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
          title: "Validazione automatica",
          description: "Il codice viene validato: linting, type checking, test unitari. Se qualcosa non va, l'AI riprova fino a ottenere codice valido."
        }
      ],
      illustration: (
        <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* AI Brain */}
          <circle cx="200" cy="150" r="80" fill="url(#brainGradient)" opacity="0.2" />
          <circle cx="200" cy="150" r="60" fill="url(#brainGradient)" />

          {/* Neural connections */}
          <g opacity="0.6">
            <line x1="140" y1="120" x2="100" y2="80" stroke="#0ea5e9" strokeWidth="2" className="animate-pulse" />
            <line x1="260" y1="120" x2="300" y2="80" stroke="#0ea5e9" strokeWidth="2" className="animate-pulse" style={{animationDelay: '0.3s'}} />
            <line x1="140" y1="180" x2="100" y2="220" stroke="#0ea5e9" strokeWidth="2" className="animate-pulse" style={{animationDelay: '0.6s'}} />
            <line x1="260" y1="180" x2="300" y2="220" stroke="#0ea5e9" strokeWidth="2" className="animate-pulse" style={{animationDelay: '0.9s'}} />

            <circle cx="100" cy="80" r="8" fill="#0ea5e9" />
            <circle cx="300" cy="80" r="8" fill="#0ea5e9" />
            <circle cx="100" cy="220" r="8" fill="#0ea5e9" />
            <circle cx="300" cy="220" r="8" fill="#0ea5e9" />
          </g>

          {/* Code symbols */}
          <text x="185" y="145" fill="white" fontSize="20" fontFamily="monospace">&lt;/&gt;</text>
          <text x="180" y="165" fill="white" fontSize="16" fontFamily="monospace">AI</text>

          <defs>
            <linearGradient id="brainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#7dd3fc" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      number: "03",
      title: "PR e Preview automatici",
      subtitle: "Tutto pronto in 5 minuti",
      description: "In pochi minuti viene creata automaticamente una Pull Request su GitHub completa di diff, descrizione e link di anteprima live. Il cliente e l'agenzia possono vedere immediatamente il risultato.",
      details: [
        {
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
          ),
          title: "Pull Request su GitHub",
          description: "Creazione automatica di una PR con titolo descrittivo, body dettagliato, label appropriate e assignment all'owner del progetto."
        },
        {
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          ),
          title: "Preview environment",
          description: "Deploy automatico su ambiente di staging (Vercel, Netlify, ecc.). Link univoco condivisibile immediatamente con il cliente."
        },
        {
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ),
          title: "CI/CD checks",
          description: "Esecuzione automatica di: build, test, linting, lighthouse audit, accessibility check. Tutto deve essere verde prima dell'approvazione."
        }
      ],
      illustration: (
        <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* GitHub PR Card */}
          <rect x="50" y="60" width="300" height="180" rx="12" fill="url(#cardGradient)" />

          {/* Header */}
          <circle cx="80" cy="90" r="15" fill="#10b981" />
          <rect x="110" y="80" width="150" height="8" rx="4" fill="#0ea5e9" />
          <rect x="110" y="95" width="100" height="6" rx="3" fill="#64748b" />

          {/* Diff lines */}
          <g opacity="0.8">
            <rect x="70" y="120" width="260" height="6" rx="3" fill="#10b981" opacity="0.3" />
            <rect x="70" y="135" width="260" height="6" rx="3" fill="#10b981" opacity="0.3" />
            <rect x="70" y="150" width="200" height="6" rx="3" fill="#ef4444" opacity="0.3" />
          </g>

          {/* Preview link */}
          <rect x="70" y="175" width="260" height="30" rx="6" fill="#0ea5e9" opacity="0.2" />
          <text x="90" y="195" fill="#0ea5e9" fontSize="12" fontFamily="sans-serif">🔗 Preview URL</text>

          {/* Checks */}
          <g>
            <circle cx="80" cy="220" r="8" fill="#10b981" />
            <text x="95" y="225" fill="#10b981" fontSize="10">✓ Build</text>

            <circle cx="160" cy="220" r="8" fill="#10b981" />
            <text x="175" y="225" fill="#10b981" fontSize="10">✓ Tests</text>

            <circle cx="250" cy="220" r="8" fill="#10b981" />
            <text x="265" y="225" fill="#10b981" fontSize="10">✓ Lint</text>
          </g>

          <defs>
            <linearGradient id="cardGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      number: "04",
      title: "Review e approvazione",
      subtitle: "Controllo totale prima del deploy",
      description: "L'agenzia ha pieno controllo: può rivedere il codice, testare la preview, richiedere modifiche o approvare direttamente. Solo dopo l'approvazione esplicita si può procedere al deploy in produzione.",
      details: [
        {
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
          ),
          title: "Code review facilitata",
          description: "Diff colorato, commenti inline, suggestion. Tutto quello che ti aspetti da GitHub, più report automatici su qualità, performance e accessibilità."
        },
        {
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          ),
          title: "Report automatici",
          description: "Lighthouse score, bundle size analysis, accessibility audit WCAG AA/AAA, SEO check. Tutto documentato nella PR."
        },
        {
          icon: (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          ),
          title: "Merge protetto",
          description: "Branch protection attiva: nessuno può fare merge senza approvazione. Review required, checks passati, niente force push."
        }
      ],
      illustration: (
        <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Checklist */}
          <rect x="100" y="50" width="200" height="200" rx="12" fill="url(#checklistGradient)" />

          {/* Checkmarks */}
          <g>
            <circle cx="130" cy="90" r="12" fill="#10b981" />
            <path d="M125 90 L128 93 L135 86" stroke="white" strokeWidth="2" fill="none" />
            <text x="150" y="95" fill="white" fontSize="14">Code quality</text>

            <circle cx="130" cy="130" r="12" fill="#10b981" />
            <path d="M125 130 L128 133 L135 126" stroke="white" strokeWidth="2" fill="none" />
            <text x="150" y="135" fill="white" fontSize="14">Tests passing</text>

            <circle cx="130" cy="170" r="12" fill="#10b981" />
            <path d="M125 170 L128 173 L135 166" stroke="white" strokeWidth="2" fill="none" />
            <text x="150" y="175" fill="white" fontSize="14">Performance</text>

            <circle cx="130" cy="210" r="12" fill="#f59e0b" className="animate-pulse" />
            <path d="M130 205 L130 215 M125 210 L135 210" stroke="white" strokeWidth="2" />
            <text x="150" y="215" fill="white" fontSize="14">Pending review</text>
          </g>

          <defs>
            <linearGradient id="checklistGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
        </svg>
      )
    }
  ];

  return (
    <section className="section bg-gradient-to-b from-transparent to-white/5">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">
            Il processo <span className="gradient-text">nel dettaglio</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Ogni step è pensato per massimizzare qualità, velocità e trasparenza.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Steps navigation */}
          <div className="space-y-4 lg:sticky lg:top-24">
            {steps.map((step, index) => (
              <button
                key={step.number}
                onClick={() => setActiveStep(index)}
                className={`w-full text-left card transition-all duration-300 ${
                  activeStep === index
                    ? 'border-brand-500 shadow-xl shadow-brand-500/20 scale-[1.02]'
                    : 'hover:border-white/20 opacity-60 hover:opacity-100'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center text-xl font-bold ${
                    activeStep === index
                      ? 'bg-gradient-to-br from-brand-500 to-brand-600 text-white'
                      : 'bg-white/5 text-white/50'
                  }`}>
                    {step.number}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold mb-1">{step.title}</h3>
                    <p className="text-sm text-white/60">{step.subtitle}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Active step details */}
          <div className="space-y-6">
            <div className="card animate-fade-in">
              <div className="aspect-video rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-8 mb-6">
                {steps[activeStep].illustration}
              </div>

              <h3 className="text-2xl font-bold mb-3">{steps[activeStep].title}</h3>
              <p className="text-lg text-white/80 leading-relaxed mb-6">
                {steps[activeStep].description}
              </p>

              <div className="space-y-4">
                {steps[activeStep].details.map((detail, idx) => (
                  <div
                    key={idx}
                    className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-brand-500/50 transition-all"
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-brand-500/20 to-brand-600/20 flex items-center justify-center text-brand-300">
                      {detail.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold mb-1">{detail.title}</h4>
                      <p className="text-sm text-white/70 leading-relaxed">
                        {detail.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
