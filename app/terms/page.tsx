export const metadata = {
  title: "Termini di Servizio",
  description: "Termini e condizioni di utilizzo di Prompt Review"
};

export default function Page() {
  return (
    <div className="container-narrow py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="section-title mb-8">
          Termini di <span className="gradient-text">Servizio</span>
        </h1>

        <div className="card mb-6 bg-brand-500/10 border-brand-500/30">
          <p className="text-white/90 leading-relaxed">
            <strong>Ultimo aggiornamento:</strong> 22 Ottobre 2025
          </p>
          <p className="text-white/70 mt-2 leading-relaxed">
            Questi Termini di Servizio ("Termini") regolano l'utilizzo della piattaforma Prompt Review
            fornita da Prompt Review S.r.l. ("noi", "nostro"). Utilizzando il servizio accetti questi termini.
          </p>
        </div>

        <div className="space-y-8 prose prose-invert max-w-none">
          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">1. Definizioni</h2>
            <ul className="space-y-3 text-white/80">
              <li><strong>"Servizio":</strong> la piattaforma Prompt Review e tutte le sue funzionalità</li>
              <li><strong>"Utente" o "tu":</strong> la persona o l'entità che utilizza il Servizio</li>
              <li><strong>"Account":</strong> il tuo account registrato sul Servizio</li>
              <li><strong>"Contenuti Utente":</strong> codice, testi, dati che carichi o generi tramite il Servizio</li>
              <li><strong>"Piano":</strong> il livello di servizio sottoscritto (Starter, Professional, Enterprise)</li>
            </ul>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">2. Accettazione dei Termini</h2>
            <p className="text-white/80 leading-relaxed mb-4">
              Utilizzando il Servizio, dichiari di:
            </p>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li>Avere almeno 18 anni o l'età legale nel tuo paese</li>
              <li>Avere il potere di accettare questi Termini a nome tuo o della tua organizzazione</li>
              <li>Aver letto e compreso la nostra <a href="/privacy" className="text-brand-400 hover:text-brand-300">Privacy Policy</a></li>
              <li>Rispettare tutte le leggi applicabili nell'uso del Servizio</li>
            </ul>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">3. Registrazione e Account</h2>

            <h3 className="text-xl font-semibold mb-3 mt-6">3.1 Creazione Account</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              Per utilizzare il Servizio devi creare un Account fornendo informazioni accurate e complete.
              Sei responsabile di:
            </p>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li>Mantenere la sicurezza delle tue credenziali</li>
              <li>Tutte le attività che avvengono tramite il tuo Account</li>
              <li>Notificarci immediatamente di accessi non autorizzati</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">3.2 Requisiti Account</h3>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li>Un Account per persona o organizzazione</li>
              <li>Informazioni veritiere e aggiornate</li>
              <li>Email valida e verificata</li>
              <li>Non puoi vendere, trasferire o condividere il tuo Account</li>
            </ul>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">4. Utilizzo del Servizio</h2>

            <h3 className="text-xl font-semibold mb-3">4.1 Uso Permesso</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              Puoi utilizzare il Servizio per generare modifiche ai tuoi siti web tramite prompt,
              creare PR e gestire il workflow di revisione. L'uso deve essere conforme a questi Termini.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">4.2 Uso Proibito</h3>
            <p className="text-white/80 leading-relaxed mb-3">
              Non puoi utilizzare il Servizio per:
            </p>
            <div className="space-y-3">
              <div className="flex gap-3 text-white/80">
                <span className="text-red-400">✗</span>
                <span>Violare leggi, regolamenti o diritti di terzi</span>
              </div>
              <div className="flex gap-3 text-white/80">
                <span className="text-red-400">✗</span>
                <span>Generare malware, virus o codice dannoso</span>
              </div>
              <div className="flex gap-3 text-white/80">
                <span className="text-red-400">✗</span>
                <span>Reverse engineering, decompilazione o modifiche non autorizzate</span>
              </div>
              <div className="flex gap-3 text-white/80">
                <span className="text-red-400">✗</span>
                <span>Sovraccaricare i nostri sistemi o tentare accessi non autorizzati</span>
              </div>
              <div className="flex gap-3 text-white/80">
                <span className="text-red-400">✗</span>
                <span>Utilizzare il Servizio per creare un prodotto concorrente</span>
              </div>
              <div className="flex gap-3 text-white/80">
                <span className="text-red-400">✗</span>
                <span>Rivendere o subappaltare il Servizio senza autorizzazione</span>
              </div>
            </div>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">5. Piani e Pagamenti</h2>

            <h3 className="text-xl font-semibold mb-3">5.1 Piani</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              Offriamo diversi piani di servizio descritti sulla nostra <a href="/pricing" className="text-brand-400 hover:text-brand-300">pagina Prezzi</a>.
              Puoi cambiare piano in qualsiasi momento.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">5.2 Pagamenti</h3>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li>I pagamenti sono elaborati mensilmente o annualmente in anticipo</li>
              <li>Accettiamo carte di credito, bonifico bancario, PayPal</li>
              <li>Tutti i prezzi sono in Euro (€) e IVA esclusa (se applicabile)</li>
              <li>Il mancato pagamento può comportare la sospensione del Servizio</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">5.3 Rimborsi</h3>
            <p className="text-white/80 leading-relaxed">
              Offriamo rimborso completo entro 14 giorni dall'acquisto se non sei soddisfatto.
              Dopo questo periodo, i pagamenti non sono rimborsabili ma puoi cancellare in qualsiasi momento.
            </p>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">6. Contenuti Utente e Proprietà Intellettuale</h2>

            <h3 className="text-xl font-semibold mb-3">6.1 Proprietà dei tuoi contenuti</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              Tu mantieni tutti i diritti sui tuoi Contenuti Utente. Il codice generato dall'AI appartiene a te.
              Non rivendichiamo proprietà su nulla di ciò che crei tramite il Servizio.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">6.2 Licenza a noi</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              Ci concedi una licenza limitata, mondiale, non esclusiva per:
            </p>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li>Ospitare, memorizzare ed elaborare i tuoi Contenuti per fornire il Servizio</li>
              <li>Creare backup e copie tecniche necessarie</li>
              <li>Analizzare in forma aggregata e anonimizzata per migliorare il Servizio</li>
            </ul>
            <p className="text-white/70 text-sm mt-4">
              Questa licenza termina quando cancelli i contenuti o il tuo Account.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">6.3 Proprietà del Servizio</h3>
            <p className="text-white/80 leading-relaxed">
              Il Servizio, il suo codice sorgente, design, marchi e contenuti sono di nostra proprietà
              o dei nostri licenzianti. Questi Termini non ti concedono diritti di proprietà intellettuale
              sul Servizio.
            </p>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">7. Accesso ai Repository</h2>

            <h3 className="text-xl font-semibold mb-3">7.1 Autorizzazione GitHub</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              Per funzionare, il Servizio richiede accesso ai tuoi repository GitHub tramite OAuth.
              Richiediamo solo i permessi minimi necessari:
            </p>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li>Lettura del codice e della struttura</li>
              <li>Creazione di Pull Request</li>
              <li>Lettura/scrittura di branch specifici</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">7.2 Tua responsabilità</h3>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li>Sei responsabile di configurare correttamente i permessi GitHub</li>
              <li>Devi rivedere e approvare tutte le PR prima del merge</li>
              <li>Mantieni backup dei tuoi repository</li>
            </ul>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">8. Garanzie e Limitazioni</h2>

            <h3 className="text-xl font-semibold mb-3">8.1 "AS IS"</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              Il Servizio è fornito "così com'è" e "come disponibile". Non garantiamo che:
            </p>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li>Il Servizio sarà sempre disponibile o privo di errori</li>
              <li>I risultati saranno accurati o affidabili al 100%</li>
              <li>Tutti i bug saranno corretti</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">8.2 Limitazione di Responsabilità</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              Nei limiti consentiti dalla legge, non siamo responsabili per:
            </p>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li>Danni indiretti, incidentali, consequenziali o punitivi</li>
              <li>Perdita di profitti, dati, opportunità o reputazione</li>
              <li>Problemi causati da terze parti (GitHub, hosting provider, ecc.)</li>
            </ul>
            <p className="text-white/70 text-sm mt-4 p-4 rounded-lg bg-white/5 border border-white/10">
              <strong>Nota:</strong> La nostra responsabilità totale non supererà l'importo da te pagato
              negli ultimi 12 mesi.
            </p>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">9. Service Level Agreement (SLA)</h2>

            <h3 className="text-xl font-semibold mb-3">9.1 Uptime garantito</h3>
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="text-2xl font-bold gradient-text mb-1">95%</div>
                <div className="text-sm text-white/70">Piano Starter</div>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="text-2xl font-bold gradient-text mb-1">99%</div>
                <div className="text-sm text-white/70">Piano Professional</div>
              </div>
              <div className="p-4 rounded-lg bg-white/5 border border-white/10">
                <div className="text-2xl font-bold gradient-text mb-1">99.9%</div>
                <div className="text-sm text-white/70">Piano Enterprise</div>
              </div>
            </div>

            <h3 className="text-xl font-semibold mb-3 mt-6">9.2 Crediti SLA</h3>
            <p className="text-white/80 leading-relaxed">
              Se non rispettiamo l'SLA, potresti avere diritto a crediti di servizio.
              Consulta il nostro SLA completo per i dettagli.
            </p>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">10. Cancellazione e Terminazione</h2>

            <h3 className="text-xl font-semibold mb-3">10.1 Cancellazione da parte tua</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              Puoi cancellare il tuo Account in qualsiasi momento dalle impostazioni.
              La cancellazione ha effetto alla fine del periodo di fatturazione corrente.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">10.2 Terminazione da parte nostra</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              Possiamo sospendere o terminare il tuo Account se:
            </p>
            <ul className="space-y-2 text-white/80 list-disc list-inside">
              <li>Violi questi Termini</li>
              <li>Non paghi quanto dovuto</li>
              <li>L'uso del Servizio causa danni o rischi</li>
              <li>Siamo obbligati per legge</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">10.3 Effetti della terminazione</h3>
            <p className="text-white/80 leading-relaxed">
              Dopo la terminazione: perdi l'accesso al Servizio, i dati vengono cancellati dopo 30 giorni
              (periodo di grazia), conserviamo dati di fatturazione per obblighi legali.
            </p>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">11. Modifiche ai Termini</h2>
            <p className="text-white/80 leading-relaxed">
              Possiamo modificare questi Termini periodicamente. Ti notificheremo modifiche sostanziali
              via email almeno 30 giorni prima dell'entrata in vigore. Continuando a usare il Servizio
              dopo le modifiche, accetti i nuovi Termini. Se non sei d'accordo, puoi cancellare l'Account.
            </p>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">12. Legge Applicabile e Foro</h2>
            <p className="text-white/80 leading-relaxed mb-4">
              Questi Termini sono regolati dalla legge italiana. Per qualsiasi controversia,
              il foro competente è quello di Milano, Italia.
            </p>
            <p className="text-white/70 text-sm p-4 rounded-lg bg-white/5 border border-white/10">
              <strong>Risoluzione alternative:</strong> Prima di ricorrere al tribunale, possiamo
              cercare di risolvere le controversie tramite mediazione.
            </p>
          </section>

          <section className="card">
            <h2 className="text-2xl font-bold mb-4 gradient-text">13. Varie</h2>

            <h3 className="text-xl font-semibold mb-3">13.1 Intero accordo</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              Questi Termini costituiscono l'intero accordo tra te e noi riguardo al Servizio.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">13.2 Divisibilità</h3>
            <p className="text-white/80 leading-relaxed mb-4">
              Se una clausola è invalida, le altre rimangono in vigore.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">13.3 Rinuncia</h3>
            <p className="text-white/80 leading-relaxed">
              Il mancato esercizio di un diritto non costituisce rinuncia a tale diritto.
            </p>
          </section>

          <section className="card bg-brand-500/10 border-brand-500/30">
            <h2 className="text-2xl font-bold mb-4">14. Contatti</h2>
            <div className="space-y-3 text-white/90">
              <p>Per domande su questi Termini, contattaci a:</p>
              <p><strong>Email:</strong> <a href="mailto:legal@promptreview.com" className="text-brand-400 hover:text-brand-300">legal@promptreview.com</a></p>
              <p><strong>Indirizzo:</strong> Via Example 123, 20100 Milano, Italia</p>
              <p><strong>PEC:</strong> promptreview@pec.it</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
