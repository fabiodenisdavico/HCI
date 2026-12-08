/* Salva come assets/js/language-contatti.js.
   Nel head di contatti.html, subito dopo assets/js/language.js, aggiungi:
   <script defer src="assets/js/language-contatti.js"></script>
   Mantieni contatti.js e tutti gli altri script esistenti.
*/
(() => {
  'use strict';
  const pairs = [
    ['Scrivici', 'Get in touch'],
    ['Contatti.', 'Contact.'],
    ['Hai domande o suggerimenti sul progetto? Questa pagina ospiterà i recapiti del gruppo.', 'Have questions or suggestions about the project? This page will provide the team’s contact details.'],
    ['Contatti e modulo', 'Contact information and form'],
    ['Il gruppo', 'The team'],
    ['UniTo Insieme è un progetto di quattro studenti dell’Università di Torino. Trovi i nostri nomi nella pagina', 'UniTo Insieme is a project by four University of Turin students. You can find our names on the'],
    ['Chi siamo', 'About us'],
    ['Prima di scriverci, dai un’occhiata alle', 'Before contacting us, take a look at the'],
    ['domande frequenti', 'frequently asked questions'],
    ['Recapiti in arrivo', 'Contact details coming soon'],
    ['Indirizzo email e canali ufficiali verranno pubblicati qui appena saranno attivi.', 'Our email address and official channels will be published here as soon as they are active.'],
    ['Invia un messaggio', 'Send a message'],
    ['Nome', 'Name'], ['Email', 'Email'],
    ['Messaggio', 'Message'], ['Invia', 'Send']
    // Aggiungi qui i messaggi effettivi di contatti.js, ad esempio:
    // , ['Testo italiano esatto', 'English translation']
  ];
  const normalise = value => value.replace(/\s+/g, ' ').trim();
  const dictionary = new Map(pairs.map(([it, en]) => [normalise(it), { it, en }]));
  const originals = new WeakMap();
  const attributes = new WeakMap();
  function language() {
    return (window.UniToLanguage ? window.UniToLanguage.get() : document.documentElement.lang) === 'en' ? 'en' : 'it';
  }
  function updateTexts(main, lang) {
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      // Non modifica ciò che l'utente scrive né i valori dei campi.
      if (node.parentElement.closest('script,style,textarea,code,pre,[translate="no"]')) continue;
      let record = originals.get(node);
      if (!record || (node.nodeValue !== record.it && node.nodeValue !== record.en)) {
        const pair = dictionary.get(normalise(node.nodeValue));
        if (!pair) continue;
        const leading = node.nodeValue.match(/^\s*/)[0];
        const trailing = node.nodeValue.match(/\s*$/)[0];
        record = { it: node.nodeValue, en: leading + pair.en + trailing };
        originals.set(node, record);
      }
      if (node.nodeValue !== record[lang]) node.nodeValue = record[lang];
    }
    main.querySelectorAll('[aria-label],[placeholder],[title]').forEach(el => {
      if (el.closest('[translate="no"]')) return;
      let records = attributes.get(el);
      if (!records) { records = {}; attributes.set(el, records); }
      for (const attr of ['aria-label', 'placeholder', 'title']) {
        const value = el.getAttribute(attr);
        if (value === null) continue;
        let record = records[attr];
        if (!record || (value !== record.it && value !== record.en)) {
          const pair = dictionary.get(normalise(value));
          if (!pair) continue;
          record = records[attr] = { it: value, en: pair.en };
        }
        if (value !== record[lang]) el.setAttribute(attr, record[lang]);
      }
    });
  }
  function update() {
    const main = document.querySelector('main');
    if (!main || !document.getElementById('contactForm')) return;
    const lang = language();
    updateTexts(main, lang);
    document.title = lang === 'it' ? 'Contatti — UniTo Insieme' : 'Contact — UniTo Insieme';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = lang === 'it'
      ? 'Contatta il gruppo di UniTo Insieme.'
      : 'Contact the UniTo Insieme team.';
  }
  function start() {
    const main = document.querySelector('main');
    if (!main || !document.getElementById('contactForm')) return;
    document.addEventListener('unito:languagechange', update);
    // Gestisce anche i messaggi inseriti dopo la validazione, quando
    // le loro traduzioni sono state aggiunte alla tabella pairs.
    new MutationObserver(() => updateTexts(main, language())).observe(main, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ['aria-label', 'placeholder', 'title']
    });
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
