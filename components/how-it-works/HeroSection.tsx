export function HeroSection() {
  return (
    <section className="section relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-brand-600/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="container-narrow relative z-10">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium animate-fade-in">
            <svg className="w-4 h-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Workflow automatizzato al 100%
          </div>

          {/* Title */}
          <h1 className="section-title animate-fade-in-up">
            Dal prompt alla produzione
            <br />
            in <span className="gradient-text">4 passaggi semplici</span>
          </h1>

          {/* Subtitle */}
          <p className="section-subtitle max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Scopri come trasformiamo le richieste dei tuoi clienti in codice di qualità,
            preview live e deploy automatici. Tutto tracciato, sicuro e veloce.
          </p>

          {/* Illustration SVG */}
          <div className="mt-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <svg
              className="w-full max-w-4xl mx-auto"
              viewBox="0 0 800 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Prompt Icon */}
              <g>
                <circle cx="50" cy="100" r="40" fill="url(#gradient1)" opacity="0.2" />
                <circle cx="50" cy="100" r="30" fill="url(#gradient1)" />
                <path
                  d="M40 100 L45 105 L60 90"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Arrow 1 */}
              <path
                d="M90 100 L170 100"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                strokeDasharray="5,5"
                className="animate-pulse"
              />
              <path
                d="M165 95 L175 100 L165 105"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* AI Processing Icon */}
              <g>
                <circle cx="220" cy="100" r="40" fill="url(#gradient2)" opacity="0.2" />
                <circle cx="220" cy="100" r="30" fill="url(#gradient2)" />
                <path
                  d="M210 100 L215 95 L220 100 L215 105 Z M225 100 L230 95 L235 100 L230 105 Z"
                  fill="white"
                />
              </g>

              {/* Arrow 2 */}
              <path
                d="M260 100 L340 100"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                strokeDasharray="5,5"
                className="animate-pulse"
                style={{ animationDelay: '0.5s' }}
              />
              <path
                d="M335 95 L345 100 L335 105"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* PR + Preview Icon */}
              <g>
                <circle cx="390" cy="100" r="40" fill="url(#gradient3)" opacity="0.2" />
                <circle cx="390" cy="100" r="30" fill="url(#gradient3)" />
                <rect x="380" y="90" width="20" height="20" rx="2" fill="white" />
                <path d="M385 95 L388 98 L395 91" stroke="url(#gradient3)" strokeWidth="2" />
              </g>

              {/* Arrow 3 */}
              <path
                d="M430 100 L510 100"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                strokeDasharray="5,5"
                className="animate-pulse"
                style={{ animationDelay: '1s' }}
              />
              <path
                d="M505 95 L515 100 L505 105"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Review & Approve Icon */}
              <g>
                <circle cx="560" cy="100" r="40" fill="url(#gradient4)" opacity="0.2" />
                <circle cx="560" cy="100" r="30" fill="url(#gradient4)" />
                <path
                  d="M550 100 L555 105 L570 90"
                  stroke="white"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {/* Arrow 4 */}
              <path
                d="M600 100 L680 100"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                strokeDasharray="5,5"
                className="animate-pulse"
                style={{ animationDelay: '1.5s' }}
              />
              <path
                d="M675 95 L685 100 L675 105"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Deploy Icon */}
              <g>
                <circle cx="730" cy="100" r="40" fill="url(#gradient5)" opacity="0.2" />
                <circle cx="730" cy="100" r="30" fill="url(#gradient5)" />
                <path
                  d="M730 90 L740 100 L730 110 L720 100 Z"
                  fill="white"
                />
              </g>

              {/* Gradients */}
              <defs>
                <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0ea5e9" />
                  <stop offset="100%" stopColor="#0284c7" />
                </linearGradient>
                <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
                <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0ea5e9" />
                  <stop offset="100%" stopColor="#0369a1" />
                </linearGradient>
                <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#0369a1" />
                </linearGradient>
                <linearGradient id="gradient5" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" />
                  <stop offset="100%" stopColor="#059669" />
                </linearGradient>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 max-w-3xl mx-auto">
            <div className="card text-center">
              <div className="text-3xl font-bold gradient-text mb-2">5 min</div>
              <div className="text-sm text-white/70">Tempo medio per preview</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold gradient-text mb-2">100%</div>
              <div className="text-sm text-white/70">Tracciabilità garantita</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold gradient-text mb-2">0</div>
              <div className="text-sm text-white/70">Rischi in produzione</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
