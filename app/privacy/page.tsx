export const metadata = {
  title: "Privacy Policy",
  description: "Informativa sulla privacy di Prompt Review"
};

export default function Page() {
  return (
    <div className="container-narrow py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="section-title mb-8">
          Privacy <span className="gradient-text">Policy</span>
        </h1>

        <div className="card mb-6 bg-brand-500/10 border-brand-500/30">
          <p className="text-white/90 leading-relaxed">
            <strong>Ultimo aggiornamento:</strong> 22 Ottobre 2025
          </p>
          <p className="text-white/70 mt-2 leading-relaxed">
            Prompt Review ("noi", "nostro") rispetta la tua privacy e si impegna a proteggere i tuoi dati personali.
            Questa informativa spiega come raccogliamo, utilizziamo e proteggiamo le tue informazioni.
          </p>
        </div>

        <div className="space-y-8 prose prose-invert max-w-none">
          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">1. Dati che raccogliamo</h2>

            <h3 className="text-xl font-semibold mb-3 mt-6">1.1 Dati forniti direttamente</h3>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li><strong>Informazioni di registrazione:</strong> nome, email, nome azienda, ruolo</li>
              <li><strong>Informazioni di fatturazione:</strong> indirizzo, partita IVA, dati di pagamento (elaborati tramite Stripe)</li>
              <li><strong>Comunicazioni:</strong> contenuto delle tue richieste di supporto, feedback e messaggi</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">1.2 Dati raccolti automaticamente</h3>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li><strong>Dati di utilizzo:</strong> pagine visitate, funzionalità utilizzate, tempo trascorso</li>
              <li><strong>Dati tecnici:</strong> indirizzo IP, tipo di browser, sistema operativo, device ID</li>
              <li><strong>Cookie e tecnologie simili:</strong> vedi la nostra <a href="/cookies" className="text-brand-400 hover:text-brand-300">Cookie Policy</a></li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">1.3 Dati del repository</h3>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li><strong>Accesso al codice:</strong> solo con tuo esplicito consenso tramite GitHub OAuth</li>
              <li><strong>Dati raccolti:</strong> struttura file, contenuto dei file modificati, commit history limitato</li>
              <li><strong>Limitazioni:</strong> accesso read-only salvo per creazione PR</li>
            </ul>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">2. Come utilizziamo i tuoi dati</h2>
            <p className="text-white/80 mb-4 leading-relaxed">Utilizziamo i tuoi dati personali per:</p>

            <ul className="space-y-3 text-white/80">
              <li className="flex gap-3">
                <span className="text-brand-400">✓</span>
                <span><strong>Fornire il servizio:</strong> generare PR, creare anteprime, gestire il workflow</span>
              </li>
              <li className="flex gap-3">
                <span className="text-brand-400">✓</span>
                <span><strong>Comunicare:</strong> inviare notifiche, aggiornamenti, risposte al supporto</span>
              </li>
              <li className="flex gap-3">
                <span className="text-brand-400">✓</span>
                <span><strong>Migliorare:</strong> analizzare l'utilizzo per ottimizzare il servizio</span>
              </li>
              <li className="flex gap-3">
                <span className="text-brand-400">✓</span>
                <span><strong>Fatturazione:</strong> gestire pagamenti e fatture</span>
              </li>
              <li className="flex gap-3">
                <span className="text-brand-400">✓</span>
                <span><strong>Sicurezza:</strong> rilevare e prevenire frodi e abusi</span>
              </li>
              <li className="flex gap-3">
                <span className="text-brand-400">✓</span>
                <span><strong>Conformità:</strong> rispettare obblighi legali</span>
              </li>
            </ul>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">3. Base giuridica (GDPR)</h2>
            <p className="text-white/80 mb-4 leading-relaxed">
              Elaboriamo i tuoi dati personali sulla base di:
            </p>

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2">Esecuzione del contratto</h4>
                <p className="text-sm text-white/70">Dati necessari per fornire il servizio (Art. 6(1)(b) GDPR)</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2">Consenso</h4>
                <p className="text-sm text-white/70">Cookie analitici e marketing (Art. 6(1)(a) GDPR)</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2">Interessi legittimi</h4>
                <p className="text-sm text-white/70">Miglioramento servizio, sicurezza, fraud prevention (Art. 6(1)(f) GDPR)</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2">Obbligo legale</h4>
                <p className="text-sm text-white/70">Fatturazione, tassazione (Art. 6(1)(c) GDPR)</p>
              </div>
            </div>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">4. Condivisione dei dati</h2>
            <p className="text-white/80 mb-4 leading-relaxed">
              Non vendiamo mai i tuoi dati. Condividiamo informazioni solo con:
            </p>

            <div className="space-y-3">
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🔧</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Fornitori di servizi</h4>
                    <p className="text-sm text-white/70">AWS (hosting), Stripe (pagamenti), SendGrid (email), Vercel (deploy)</p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">⚖️</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Autorità competenti</h4>
                    <p className="text-sm text-white/70">Solo se richiesto per legge o per proteggere i nostri diritti</p>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-xl">🏢</span>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">In caso di M&A</h4>
                    <p className="text-sm text-white/70">Se veniamo acquisiti, i dati potrebbero essere trasferiti (con preavviso)</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">5. Trasferimenti internazionali</h2>
            <p className="text-white/80 leading-relaxed mb-4">
              I tuoi dati sono principalmente ospitati in data center <strong>EU (Irlanda, Germania)</strong>.
              Se utilizziamo servizi extra-EU (es. AWS US), garantiamo protezioni adeguate tramite:
            </p>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li>Clausole contrattuali standard UE (SCC)</li>
              <li>Meccanismi di certificazione (Privacy Shield successori)</li>
              <li>Data Processing Agreements conformi GDPR</li>
            </ul>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">6. I tuoi diritti</h2>
            <p className="text-white/80 leading-relaxed mb-4">
              In base al GDPR hai diritto a:
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2">✓ Accesso</h4>
                <p className="text-sm text-white/70">Ottenere copia dei tuoi dati</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2">✓ Rettifica</h4>
                <p className="text-sm text-white/70">Correggere dati inesatti</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2">✓ Cancellazione</h4>
                <p className="text-sm text-white/70">Richiedere la rimozione ("diritto all'oblio")</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2">✓ Limitazione</h4>
                <p className="text-sm text-white/70">Limitare il trattamento</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2">✓ Portabilità</h4>
                <p className="text-sm text-white/70">Esportare i dati in formato leggibile</p>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <h4 className="font-semibold mb-2">✓ Opposizione</h4>
                <p className="text-sm text-white/70">Opporti al trattamento</p>
              </div>
            </div>

            <div className="mt-6 p-4 rounded-lg bg-brand-500/10 border border-brand-500/30">
              <p className="text-white/90 leading-relaxed">
                <strong>Come esercitare i tuoi diritti:</strong> invia una mail a{" "}
                <a href="mailto:privacy@promptreview.com" className="text-brand-400 hover:text-brand-300">
                  privacy@promptreview.com
                </a>
                {" "}indicando il diritto che vuoi esercitare. Risponderemo entro 30 giorni.
              </p>
            </div>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">7. Conservazione dei dati</h2>
            <p className="text-white/80 leading-relaxed mb-4">
              Conserviamo i tuoi dati solo per il tempo necessario:
            </p>
            <ul className="space-y-2 text-white/80">
              <li><strong>Account attivo:</strong> per tutta la durata del servizio</li>
              <li><strong>Dopo cancellazione:</strong> 30 giorni (periodo di grazia per ripristino)</li>
              <li><strong>Dati di fatturazione:</strong> 10 anni (obbligo fiscale italiano)</li>
              <li><strong>Log di sicurezza:</strong> 90 giorni</li>
            </ul>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">8. Sicurezza</h2>
            <p className="text-white/80 leading-relaxed mb-4">
              Implementiamo misure tecniche e organizzative per proteggere i tuoi dati:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <span className="text-green-400">✓</span>
                <span className="text-white/80">Crittografia in transito (TLS 1.3)</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400">✓</span>
                <span className="text-white/80">Crittografia a riposo (AES-256)</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400">✓</span>
                <span className="text-white/80">Accesso basato su ruoli (RBAC)</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400">✓</span>
                <span className="text-white/80">Audit log immutabili</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400">✓</span>
                <span className="text-white/80">Penetration testing regolari</span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-green-400">✓</span>
                <span className="text-white/80">Backup giornalieri crittografati</span>
              </div>
            </div>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">9. Cookie e tracciamento</h2>
            <p className="text-white/80 leading-relaxed">
              Per informazioni dettagliate sui cookie che utilizziamo, consulta la nostra{" "}
              <a href="/cookies" className="text-brand-400 hover:text-brand-300 font-semibold">
                Cookie Policy
              </a>.
            </p>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">10. Minori</h2>
            <p className="text-white/80 leading-relaxed">
              Il nostro servizio non è destinato a minori di 16 anni. Non raccogliamo consapevolmente
              dati di minori. Se scopriamo di aver raccolto dati di un minore, li cancelleremo immediatamente.
            </p>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">11. Modifiche a questa policy</h2>
            <p className="text-white/80 leading-relaxed">
              Potremmo aggiornare questa policy periodicamente. Ti informeremo di modifiche sostanziali via email
              e aggiorneremo la data in cima alla pagina. Continuando a usare il servizio dopo le modifiche,
              accetti la nuova policy.
            </p>
          </section>

          <section className="card bg-brand-500/10 border-brand-500/30">
            <h2 className="text-2xl font-bold mb-4">12. Contatti</h2>
            <div className="space-y-3 text-white/90">
              <p><strong>Titolare del trattamento:</strong> Prompt Review S.r.l.</p>
              <p><strong>Indirizzo:</strong> Via Example 123, 20100 Milano, Italia</p>
              <p><strong>Email:</strong> <a href="mailto:privacy@promptreview.com" className="text-brand-400 hover:text-brand-300">privacy@promptreview.com</a></p>
              <p><strong>PEC:</strong> promptreview@pec.it</p>
              <p className="mt-4 pt-4 border-t border-white/10">
                <strong>Autorità di controllo:</strong> Garante per la Protezione dei Dati Personali{" "}
                <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener" className="text-brand-400 hover:text-brand-300">
                  www.garanteprivacy.it
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
