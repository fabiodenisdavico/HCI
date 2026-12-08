/* UniTo Insieme — integrazione lingua per voices.js e impact.js.
   1. Lascia invariati voices.js e impact.js.
   2. Salva questo file sul sito come assets/js/language-widgets.js.
   3. Nella homepage aggiungi, subito DOPO lo script assets/js/voices.js:
      <script defer src="assets/js/language-widgets.js"></script>
   4. Mantieni anche assets/js/language.js nel head come già indicato.
   Questo file contiene il listener del punto 5: non incollarlo in altri file.
*/
(() => {
  'use strict';
  const entries = [
    ['Donatrice · Progetti per lo studio', 'Donor · Learning projects',
      'Mi piace l’idea che anche un piccolo contributo possa aiutare qualcuno a continuare il proprio percorso universitario. Sostenere un progetto concreto rende tutto più vicino.',
      'I like the idea that even a small contribution can help someone continue their university journey. Supporting a tangible project makes it all feel closer.'],
    ['Donatore · Cultura e accessibilità', 'Donor · Culture and accessibility',
      'Ho scelto di sostenere un’iniziativa legata alle biblioteche perché credo che la conoscenza debba essere accessibile a tutti, senza ostacoli.',
      'I chose to support a library initiative because I believe knowledge should be accessible to everyone, without barriers.'],
    ['Donatrice · Solidarietà', 'Donor · Solidarity',
      'Non serve fare grandi gesti per partecipare. Per me è importante sapere a quale idea sto dando fiducia e perché può essere utile alla comunità.',
      'You do not need grand gestures to get involved. What matters to me is knowing which idea I am putting my trust in and why it can benefit the community.'],
    ['Donatore · Sport e inclusione', 'Donor · Sport and inclusion',
      'Lo sport può creare legami e nuove opportunità. Contribuire a un progetto che mette insieme persone diverse è qualcosa in cui credo.',
      'Sport can build connections and create new opportunities. Contributing to a project that brings different people together is something I believe in.'],
    ['Beneficiaria · Supporto allo studio', 'Recipient · Study support',
      'Avere accesso a materiali e strumenti per studiare può cambiare davvero il modo in cui affronti l’università. Ti senti meno sola davanti alle difficoltà.',
      'Having access to study materials and tools can really change how you approach university. You feel less alone when facing difficulties.'],
    ['Beneficiario · Competenze digitali', 'Recipient · Digital skills',
      'Quando qualcuno investe nella tua formazione, non ricevi soltanto un aiuto pratico: trovi anche la motivazione per provare nuove strade.',
      'When someone invests in your education, you receive more than practical help: you also find the motivation to explore new paths.'],
    ['Beneficiaria · Dispensa solidale', 'Recipient · Community food pantry',
      'Un sostegno nei momenti complicati permette di concentrarsi meglio sugli esami e sul futuro. Anche un aiuto semplice può fare una grande differenza.',
      'Support during difficult times helps you focus on exams and your future. Even simple help can make a big difference.'],
    ['Beneficiario · Sport per tutti', 'Recipient · Sport for everyone',
      'Partecipare ad attività aperte a tutti significa sentirsi parte di un gruppo. Le opportunità migliori sono quelle che non lasciano nessuno indietro.',
      'Taking part in activities open to everyone means feeling part of a group. The best opportunities are those that leave no one behind.']
  ];
  const dictionary = new Map();
  entries.forEach(([itRole, enRole, itQuote, enQuote]) => {
    dictionary.set(itRole, { it: itRole, en: enRole });
    dictionary.set(enRole, { it: itRole, en: enRole });
    dictionary.set(itQuote, { it: itQuote, en: enQuote });
    dictionary.set(enQuote, { it: itQuote, en: enQuote });
  });
  const root = document.documentElement;
  const language = () => window.UniToLanguage?.get() === 'en' ||
    (!window.UniToLanguage && root.lang === 'en') ? 'en' : 'it';
  let busy = false;
  function update() {
    if (busy) return;
    busy = true;
    try {
      const lang = language();
      const locale = lang === 'en' ? 'en-GB' : 'it-IT';
      for (const id of ['voices-quote', 'voices-role']) {
        const el = document.getElementById(id);
        if (!el) continue;
        const pair = dictionary.get(el.textContent);
        if (pair && el.textContent !== pair[lang]) el.textContent = pair[lang];
      }
      const section = document.querySelector('.impact-section');
      if (!section) return;
      section.querySelectorAll('[data-count]').forEach(el => {
        // Recupera il valore corrente anche durante l'animazione originale.
        // impact.js scrive sempre con formato italiano; questo adattatore
        // conserva il numero sottostante quando riscrive in inglese.
        let raw = el.textContent;
        let n;
        if (raw === el.dataset.widgetFormatted) n = Number(el.dataset.widgetValue);
        else {
          const compact = raw.replace(/\s/g, '');
          const currency = Boolean(el.dataset.currency);
          const parsed = Number(compact.replace(/[^0-9,.-]/g, '').replace(/\./g, '').replace(',', '.'));
          if (!Number.isFinite(parsed)) return;
          n = currency ? Math.round(parsed * 1000000) : parsed;
          // Dopo l'animazione usa il valore esatto, non quello arrotondato in mln.
          if (section.classList.contains('is-visible') && currency &&
              Math.abs(n - Number(el.dataset.count)) < 5000) n = Number(el.dataset.count);
        }
        let text;
        if (el.dataset.currency) {
          text = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
            .format(n / 1000000) + (lang === 'en' ? ' million €' : ' mln €');
        } else text = new Intl.NumberFormat(locale).format(n) + (el.dataset.suffix || '');
        el.dataset.widgetValue = String(n);
        el.dataset.widgetFormatted = text;
        if (el.textContent !== text) el.textContent = text;
      });
      section.querySelectorAll('.impact-legend strong').forEach(el => {
        const raw = el.textContent.replace(/[.,\s]/g, '');
        const n = Number(raw);
        if (!Number.isFinite(n)) return;
        const text = new Intl.NumberFormat(locale).format(n);
        if (el.textContent !== text) el.textContent = text;
      });
    } finally { busy = false; }
  }
  function start() {
    document.addEventListener('unito:languagechange', update);
    const observer = new MutationObserver(update);
    for (const selector of ['.voices-card', '.impact-section']) {
      const el = document.querySelector(selector);
      if (el) observer.observe(el, { subtree: true, childList: true, characterData: true });
    }
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
