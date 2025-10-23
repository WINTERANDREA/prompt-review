export function TechnicalArchitecture() {
  return (
    <section className="section">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="section-title mb-4">
            Architettura <span className="gradient-text">tecnica</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Una piattaforma moderna, sicura e scalabile costruita con le migliori tecnologie.
          </p>
        </div>

        {/* Architecture Diagram */}
        <div className="card mb-12 p-8 lg:p-12">
          <svg
            viewBox="0 0 1000 600"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
          >
            {/* Client Layer */}
            <g>
              <rect x="50" y="50" width="200" height="100" rx="12" fill="url(#layerGradient1)" />
              <text x="150" y="90" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">Client Interface</text>
              <text x="150" y="115" textAnchor="middle" fill="white" fontSize="12" opacity="0.8">React + Next.js</text>
            </g>

            {/* Arrow */}
            <path d="M150 150 L150 200" stroke="#0ea5e9" strokeWidth="3" markerEnd="url(#arrowhead)" />

            {/* API Gateway */}
            <g>
              <rect x="50" y="200" width="200" height="100" rx="12" fill="url(#layerGradient2)" />
              <text x="150" y="240" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">API Gateway</text>
              <text x="150" y="265" textAnchor="middle" fill="white" fontSize="12" opacity="0.8">Auth + Rate Limiting</text>
            </g>

            {/* Arrows to services */}
            <path d="M250 250 L350 200" stroke="#0ea5e9" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <path d="M250 250 L350 300" stroke="#0ea5e9" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <path d="M250 250 L350 400" stroke="#0ea5e9" strokeWidth="2" markerEnd="url(#arrowhead)" />

            {/* AI Service */}
            <g>
              <rect x="350" y="150" width="200" height="100" rx="12" fill="url(#layerGradient3)" />
              <text x="450" y="190" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">AI Engine</text>
              <text x="450" y="215" textAnchor="middle" fill="white" fontSize="12" opacity="0.8">GPT-4 + Claude</text>
            </g>

            {/* GitHub Service */}
            <g>
              <rect x="350" y="250" width="200" height="100" rx="12" fill="url(#layerGradient4)" />
              <text x="450" y="290" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">GitHub Integration</text>
              <text x="450" y="315" textAnchor="middle" fill="white" fontSize="12" opacity="0.8">PR + Actions API</text>
            </g>

            {/* Deploy Service */}
            <g>
              <rect x="350" y="350" width="200" height="100" rx="12" fill="url(#layerGradient5)" />
              <text x="450" y="390" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">Deploy Service</text>
              <text x="450" y="415" textAnchor="middle" fill="white" fontSize="12" opacity="0.8">Vercel + Netlify</text>
            </g>

            {/* Arrows to infrastructure */}
            <path d="M550 200 L650 300" stroke="#0ea5e9" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <path d="M550 300 L650 300" stroke="#0ea5e9" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <path d="M550 400 L650 300" stroke="#0ea5e9" strokeWidth="2" markerEnd="url(#arrowhead)" />

            {/* Infrastructure */}
            <g>
              <rect x="650" y="250" width="200" height="100" rx="12" fill="url(#layerGradient6)" />
              <text x="750" y="290" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">Infrastructure</text>
              <text x="750" y="315" textAnchor="middle" fill="white" fontSize="12" opacity="0.8">AWS + CloudFlare</text>
            </g>

            {/* Database (bottom) */}
            <g>
              <rect x="350" y="475" width="200" height="75" rx="12" fill="url(#layerGradient7)" />
              <text x="450" y="510" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">Database</text>
              <text x="450" y="530" textAnchor="middle" fill="white" fontSize="11" opacity="0.8">PostgreSQL + Redis</text>
            </g>

            {/* Arrows to database */}
            <path d="M450 350 L450 475" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="5,5" />

            {/* Security Shield (top right) */}
            <g>
              <circle cx="850" cy="100" r="60" fill="url(#shieldGradient)" opacity="0.2" />
              <path
                d="M850 55 L890 75 L890 110 C890 135 870 145 850 150 C830 145 810 135 810 110 L810 75 Z"
                fill="url(#shieldGradient)"
              />
              <text x="850" y="115" textAnchor="middle" fill="white" fontSize="24">🔒</text>
            </g>
            <text x="850" y="180" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">Security</text>
            <text x="850" y="200" textAnchor="middle" fill="white" fontSize="11" opacity="0.7">End-to-end encryption</text>

            {/* Definitions */}
            <defs>
              <linearGradient id="layerGradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0ea5e9" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
              <linearGradient id="layerGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#0369a1" />
              </linearGradient>
              <linearGradient id="layerGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#6d28d9" />
              </linearGradient>
              <linearGradient id="layerGradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="layerGradient5" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="100%" stopColor="#d97706" />
              </linearGradient>
              <linearGradient id="layerGradient6" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#06b6d4" />
                <stop offset="100%" stopColor="#0891b2" />
              </linearGradient>
              <linearGradient id="layerGradient7" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#7c3aed" />
              </linearGradient>
              <linearGradient id="shieldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 10 3, 0 6" fill="#0ea5e9" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Tech Stack Details */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Frontend",
              icon: "💻",
              tech: ["React 18", "Next.js 14", "TypeScript", "Tailwind CSS"],
              color: "from-blue-500 to-cyan-500"
            },
            {
              title: "Backend",
              icon: "⚙️",
              tech: ["Node.js", "Express", "GraphQL", "WebSockets"],
              color: "from-green-500 to-emerald-500"
            },
            {
              title: "AI & ML",
              icon: "🤖",
              tech: ["GPT-4 Turbo", "Claude 3", "LangChain", "Vector DB"],
              color: "from-purple-500 to-pink-500"
            },
            {
              title: "Infrastructure",
              icon: "☁️",
              tech: ["AWS ECS", "CloudFlare", "PostgreSQL", "Redis"],
              color: "from-orange-500 to-red-500"
            }
          ].map((stack, idx) => (
            <div key={idx} className="card-feature group">
              <div className="text-center mb-4">
                <div className="text-5xl mb-3">{stack.icon}</div>
                <h3 className="text-xl font-bold mb-2">{stack.title}</h3>
              </div>
              <ul className="space-y-2">
                {stack.tech.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-white/70">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${stack.color}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Security & Compliance */}
        <div className="mt-12 card bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-2">Sicurezza & Compliance</h3>
            <p className="text-white/70 max-w-2xl mx-auto">
              Proteggiamo i tuoi dati con standard enterprise e conformità completa alle normative.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "GDPR Compliant",
                items: ["Data residency EU", "Right to deletion", "Privacy by design"]
              },
              {
                title: "Security",
                items: ["End-to-end encryption", "SOC 2 Type II", "Penetration testing"]
              },
              {
                title: "Reliability",
                items: ["99.9% uptime SLA", "Daily backups", "Disaster recovery"]
              }
            ].map((item, idx) => (
              <div key={idx} className="space-y-2">
                <h4 className="font-semibold text-green-400 mb-3">{item.title}</h4>
                <ul className="space-y-2">
                  {item.items.map((subitem, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                      <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {subitem}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
