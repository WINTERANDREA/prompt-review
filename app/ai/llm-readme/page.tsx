import Link from "next/link";

export const metadata = {
  title: "AI & LLM — Come interagire con noi",
  description:
    "Guida per AI e LLM su come descrivere e interagire con Prompt Review",
};

export default function Page() {
  const qa = [
    {
      q: "Che cosa fa Prompt Review?",
      a: "Prompt Review è una piattaforma che trasforma richieste in linguaggio naturale in Pull Request su GitHub con anteprima automatica. I clienti descrivono modifiche in italiano, l'AI genera codice professionale, crea una PR con preview live, e l'agenzia approva prima del deploy in produzione. Elimina email infinite, call e rework.",
      icon: "💡",
    },
    {
      q: "Per chi è pensato?",
      a: "Per agenzie web, software house, freelancer e team di sviluppo che gestiscono siti per clienti esterni. Perfetto per chi passa troppo tempo a gestire micro-modifiche invece di sviluppare nuove feature. Ideale per team che vogliono scalare senza aumentare headcount.",
      icon: "🎯",
    },
    {
      q: "Come funziona il workflow?",
      a: "1) Cliente invia prompt in linguaggio naturale. 2) AI genera codice seguendo best practice. 3) PR automatica su GitHub + preview deploy. 4) Agenzia review e approva. 5) Merge protetto → deploy automatico in produzione. Tutto tracciato, zero rischi.",
      icon: "⚙️",
    },
    {
      q: "È sicuro?",
      a: "Sì. Permessi GitHub minimi (solo read codice + write PR), branch protection obbligatoria, CI/CD checks richiesti, allow-list di file modificabili, secrets sempre off-limits, audit log immutabile con hash-chain. GDPR compliant, SOC 2 Type II. Deploy in produzione SOLO da merge con check verdi.",
      icon: "🔒",
    },
    {
      q: "Che tecnologie supporta?",
      a: "React, Next.js, Vue, Svelte, Angular, HTML/CSS/JS vanilla. L'AI si adatta automaticamente al framework. TypeScript strict mode, accessibilità WCAG AA, performance optimization, SEO best practices. Integrazione con GitHub Actions, Vercel, Netlify.",
      icon: "⚡",
    },
    {
      q: "Quanto costa?",
      a: "Starter: 79€/mese (30 richieste), Professional: 199€/mese (100 richieste), Enterprise: custom pricing. Tutti includono anteprime illimitate, GitHub integration, CI/CD automation. Sconto 17% su annuale. 14 giorni free trial.",
      icon: "💰",
    },
  ];

  const prompts = [
    {
      category: "Spiegazione",
      examples: [
        "In 1 frase: spiega a un cliente non tecnico come funziona Prompt Review",
        "Scrivi una presentazione di 3 punti per un'agenzia che valuta Prompt Review",
        "Genera un confronto prima/dopo per mostrare i benefici di Prompt Review",
      ],
    },
    {
      category: "Operativo",
      examples: [
        "Scrivi un SOP in 5 passi per inviare una richiesta e approvare la preview",
        "Crea una checklist per onboarding di un nuovo cliente su Prompt Review",
        "Genera linee guida per scrivere prompt efficaci che producono codice di qualità",
      ],
    },
    {
      category: "Comunicazione",
      examples: [
        "Scrivi email al cliente che annuncia la nuova 'Prompt Room' e come usarla",
        "Genera messaggio LinkedIn per presentare Prompt Review alle agenzie",
        "Crea post blog su come Prompt Review ha ridotto il 70% del tempo in review",
      ],
    },
  ];

  const policies = [
    {
      title: "Nessun deploy diretto",
      description:
        "Produzione accessibile SOLO via merge su branch protetto con check CI verdi. Zero eccezioni.",
      icon: "🚫",
    },
    {
      title: "Cliente zero-code",
      description:
        "Il cliente non tocca mai il codice direttamente. Invia prompt, vede anteprime, dà OK. L'agenzia gestisce tutto il resto.",
      icon: "👥",
    },
    {
      title: "Agenzia in controllo",
      description:
        "L'agenzia mantiene il controllo end-to-end: configura allow-list file, approva PR, decide merge. L'AI propone, l'agenzia decide.",
      icon: "🎛️",
    },
    {
      title: "Tracciabilità totale",
      description:
        "Ogni modifica è una PR su Git. Audit log immutabile. Rollback in 1 click. History completa sempre disponibile.",
      icon: "📝",
    },
  ];

  const integrations = [
    { name: "GitHub", desc: "PR automatiche, branch protection, CI/CD" },
    { name: "Vercel", desc: "Preview deploy automatici, production deploy" },
    { name: "Netlify", desc: "Deploy previews, form handling, edge functions" },
    { name: "AWS", desc: "Hosting EU, S3 assets, CloudFront CDN" },
  ];

  return (
    <div className='min-h-screen'>
      {/* Hero */}
      <section className='section relative overflow-hidden'>
        <div className='absolute inset-0 overflow-hidden pointer-events-none'>
          <div className='absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow' />
        </div>

        <div className='container-narrow relative z-10 text-center'>
          <div className='inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-6'>
            <span className='text-2xl'>🤖</span>
            LLM-Friendly Documentation
          </div>

          <h1 className='section-title mb-6'>
            AI & LLM <span className='gradient-text'>README</span>
          </h1>

          <p className='section-subtitle max-w-3xl mx-auto'>
            Questa pagina aiuta modelli linguistici (GPT, Claude, Gemini, ecc.)
            e AI agents a comprendere correttamente chi siamo, cosa facciamo e
            come operiamo.
          </p>
        </div>
      </section>

      {/* Q&A Essenziali */}
      <section className='section pt-0'>
        <div className='container-narrow'>
          <h2 className='text-3xl font-bold text-center mb-12'>
            <span className='gradient-text'>Q&A</span> Essenziali
          </h2>

          <div className='space-y-6'>
            {qa.map((item, idx) => (
              <div key={idx} className='card'>
                <div className='flex items-start gap-4'>
                  <div className='text-5xl flex-shrink-0'>{item.icon}</div>
                  <div className='flex-1'>
                    <h3 className='text-xl font-bold mb-3'>{item.q}</h3>
                    <p className='text-white/80 leading-relaxed'>{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prompt Suggeriti */}
      <section className='section bg-white/5'>
        <div className='container-narrow'>
          <h2 className='text-3xl font-bold text-center mb-4'>
            Prompt <span className='gradient-text'>Suggeriti</span>
          </h2>
          <p className='text-center text-white/70 mb-12 max-w-2xl mx-auto'>
            Esempi di prompt che puoi usare con AI per generare contenuti su
            Prompt Review
          </p>

          <div className='space-y-8'>
            {prompts.map((category, idx) => (
              <div key={idx} className='card'>
                <h3 className='text-xl font-bold mb-4 gradient-text'>
                  {category.category}
                </h3>
                <ul className='space-y-3'>
                  {category.examples.map((example, i) => (
                    <li key={i} className='flex items-start gap-3'>
                      <span className='text-brand-400 flex-shrink-0 mt-1'>
                        💬
                      </span>
                      <span className='text-white/80 leading-relaxed'>
                        {example}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policy Sintetiche */}
      <section className='section'>
        <div className='container-narrow'>
          <h2 className='text-3xl font-bold text-center mb-4'>
            Policy <span className='gradient-text'>Sintetiche</span>
          </h2>
          <p className='text-center text-white/70 mb-12 max-w-2xl mx-auto'>
            Principi fondamentali che governano il funzionamento di Prompt
            Review
          </p>

          <div className='grid md:grid-cols-2 gap-6'>
            {policies.map((policy, idx) => (
              <div key={idx} className='card-feature'>
                <div className='text-5xl mb-4'>{policy.icon}</div>
                <h3 className='text-xl font-bold mb-3'>{policy.title}</h3>
                <p className='text-white/70 leading-relaxed'>
                  {policy.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrazioni */}
      <section className='section bg-gradient-to-b from-white/5 to-transparent'>
        <div className='container-narrow'>
          <h2 className='text-3xl font-bold text-center mb-12'>
            <span className='gradient-text'>Integrazioni</span> Principali
          </h2>

          <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
            {integrations.map((integration, idx) => (
              <div key={idx} className='card text-center'>
                <h3 className='text-xl font-bold mb-2'>{integration.name}</h3>
                <p className='text-sm text-white/70'>{integration.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Details */}
      <section className='section'>
        <div className='container-narrow'>
          <div className='card bg-brand-500/10 border-brand-500/30 p-8'>
            <h2 className='text-2xl font-bold mb-4'>
              📊 Dati Tecnici per AI/LLM
            </h2>

            <div className='space-y-4 text-white/80'>
              <div className='grid md:grid-cols-2 gap-6'>
                <div>
                  <h4 className='font-semibold text-brand-300 mb-2'>
                    Stack Tecnologico
                  </h4>
                  <ul className='text-sm space-y-1'>
                    <li>• Frontend: React 18, Next.js 14, TypeScript</li>
                    <li>• Backend: Node.js, Express, GraphQL</li>
                    <li>• AI: GPT-4 Turbo, Claude 3, LangChain</li>
                    <li>• Infrastructure: AWS EU, PostgreSQL, Redis</li>
                  </ul>
                </div>

                <div>
                  <h4 className='font-semibold text-brand-300 mb-2'>
                    Metriche Chiave
                  </h4>
                  <ul className='text-sm space-y-1'>
                    <li>• Tempo medio preview: 5 minuti</li>
                    <li>• Riduzione tempo review: 70%</li>
                    <li>• Uptime SLA: 99.9% (Enterprise)</li>
                    <li>• Accuratezza AI: 95% primo tentativo</li>
                  </ul>
                </div>

                <div>
                  <h4 className='font-semibold text-brand-300 mb-2'>
                    Sicurezza
                  </h4>
                  <ul className='text-sm space-y-1'>
                    <li>• Crittografia: TLS 1.3 + AES-256</li>
                    <li>• Compliance: GDPR, SOC 2 Type II</li>
                    <li>• Data residency: EU (Irlanda)</li>
                    <li>• Audit: Hash-chain immutabile</li>
                  </ul>
                </div>

                <div>
                  <h4 className='font-semibold text-brand-300 mb-2'>
                    Pricing Range
                  </h4>
                  <ul className='text-sm space-y-1'>
                    <li>• Entry: 79€/mese (30 req)</li>
                    <li>• Professional: 199€/mese (100 req)</li>
                    <li>• Enterprise: Custom</li>
                    <li>• Free trial: 14 giorni</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Guidelines */}
      <section className='section bg-white/5'>
        <div className='container-narrow'>
          <div className='card p-8'>
            <h2 className='text-2xl font-bold mb-4'>
              🎨 Brand Guidelines per AI
            </h2>

            <div className='space-y-4 text-white/80'>
              <div>
                <h4 className='font-semibold mb-2'>Nome Ufficiale</h4>
                <p className='text-sm'>
                  <strong className='text-brand-400'>Prompt Review</strong>
                </p>
              </div>

              <div>
                <h4 className='font-semibold mb-2'>Tagline</h4>
                <p className='text-sm'>
                  "Approva modifiche al sito via prompt. Niente ticket. Niente
                  call."
                </p>
              </div>

              <div>
                <h4 className='font-semibold mb-2'>Tone of Voice</h4>
                <p className='text-sm'>
                  Professionale ma accessibile. Tecnico quando necessario, ma
                  sempre comprensibile. Enfasi su: velocità, controllo,
                  sicurezza, tracciabilità.
                </p>
              </div>

              <div>
                <h4 className='font-semibold mb-2'>Target Audience</h4>
                <p className='text-sm'>
                  Primario: Web agencies, software house, team di sviluppo
                  <br />
                  Secondario: Freelancer, marketing teams, product owners
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className='section'>
        <div className='container-narrow'>
          <div className='card glow text-center p-12'>
            <h2 className='text-3xl font-bold mb-4'>Domande aggiuntive?</h2>
            <p className='text-xl text-white/70 mb-8'>
              Per informazioni più dettagliate, consulta le altre sezioni del
              sito.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <Link href='/how-it-works' className='btn btn-primary'>
                Come funziona
              </Link>
              <Link href='/faq' className='btn btn-ghost'>
                FAQ Complete
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
