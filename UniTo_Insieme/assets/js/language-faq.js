/* Salva come assets/js/language-faq.js.
   In faq.html aggiungi dopo assets/js/language.js:
   <script defer src="assets/js/language-faq.js"></script>
   Lascia invariato assets/js/faq.js.
*/
(() => {
  'use strict';
  const pairs = [
    ['Ti aiutiamo a orientarti', 'We help you find your way'],
    ['Domande frequenti.', 'Frequently asked questions.'],
    ['Qui trovi informazioni sul progetto, sui contenuti del sito e sulle iniziative disponibili. Se non trovi quello che cerchi, puoi scriverci dalla pagina Contatti.', 'Here you can find information about the project, the website and available initiatives. If you cannot find what you need, you can get in touch through the Contact page.'],
    ['Cerca tra le domande', 'Search the questions'],
    ['Inserisci una parola chiave o un argomento...', 'Enter a keyword or topic...'],
    ['Domande e risposte', 'Questions and answers'],
    ['Categorie FAQ', 'FAQ categories'],
    ['In questa pagina', 'On this page'],
    ['Il progetto', 'The project'],
    ['Servizi e account', 'Services and accounts'],
    ['Progetti e informazioni', 'Projects and information'],
    ['Nessuna domanda corrisponde alla ricerca. Prova con un termine diverso.', 'No questions match your search. Try a different term.'],
    ['Che cos’è UniTo Insieme?', 'What is UniTo Insieme?'],
    ['È un progetto studentesco dell’Università di Torino che presenta iniziative e idee legate alla comunità universitaria.', 'It is a University of Turin student project showcasing initiatives and ideas related to the university community.'],
    ['Chi cura il sito?', 'Who runs the website?'],
    ['Il sito è curato dal gruppo di studenti presentato nella pagina', 'The website is run by the student team introduced on the'],
    ['Chi siamo', 'About us'],
    ['Posso effettuare una donazione dal sito?', 'Can I make a donation through the website?'],
    ['No. Al momento il sito non gestisce donazioni né pagamenti. Non inserire coordinate bancarie o altri dati sensibili.', 'No. The website does not currently process donations or payments. Do not enter bank details or other sensitive information.'],
    ['Posso creare un account o accedere all’area personale?', 'Can I create an account or access my account area?'],
    ['Nella', 'In the'], ['Area personale', 'My account area'],
    ['trovi le schede di accesso e registrazione, ma non sono ancora collegate a un servizio di autenticazione: le credenziali non vengono inviate né salvate.', 'you will find login and registration forms, but they are not yet connected to an authentication service: credentials are neither sent nor saved.'],
    ['Come posso chiedere informazioni?', 'How can I request information?'],
    ['Puoi consultare la pagina', 'You can visit the'], ['Contatti', 'Contact'],
    ['Dove trovo i dettagli dei progetti?', 'Where can I find project details?'],
    ['Nella pagina', 'On the'], ['Progetti', 'Projects'],
    ['. I progetti verranno pubblicati man mano che saranno disponibili informazioni reali e verificate.', '. Projects will be published as genuine, verified information becomes available.'],
    ['Come vengono aggiornate le informazioni?', 'How is the information updated?'],
    ['I contenuti vengono aggiornati dal gruppo quando sono disponibili informazioni verificabili. Se noti qualcosa da correggere, scrivici dalla pagina Contatti.', 'The team updates the content when verifiable information becomes available. If you notice anything that needs correcting, get in touch through the Contact page.'],
    ['Non hai trovato la risposta?', 'Could not find the answer?'],
    ['Vai alla pagina Contatti per le informazioni disponibili.', 'Visit the Contact page for the available information.'],
    ['Vai ai contatti', 'Contact us']
  ];
  const normalise = text => text.replace(/\s+/g, ' ').trim();
  const dictionary = new Map();
  pairs.forEach(([it, en]) => {
    const pair = { it, en };
    dictionary.set(normalise(it), pair);
    dictionary.set(normalise(en), pair);
  });
  const originals = new WeakMap();
  function lang() {
    return (window.UniToLanguage ? window.UniToLanguage.get() : document.documentElement.lang) === 'en' ? 'en' : 'it';
  }
  function update() {
    const main = document.querySelector('main');
    if (!main || !document.getElementById('faqSearch')) return;
    const language = lang();
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('script,style,textarea,[translate="no"]')) continue;
      let record = originals.get(node);
      if (!record || (node.nodeValue !== record.it && node.nodeValue !== record.en)) {
        const pair = dictionary.get(normalise(node.nodeValue));
        if (!pair) continue;
        const leading = node.nodeValue.match(/^\s*/)[0];
        const trailing = node.nodeValue.match(/\s*$/)[0];
        record = { it: leading + pair.it + trailing, en: leading + pair.en + trailing };
        originals.set(node, record);
      }
      if (node.nodeValue !== record[language]) node.nodeValue = record[language];
    }
    main.querySelectorAll('[aria-label],[placeholder]').forEach(el => {
      for (const attr of ['aria-label', 'placeholder']) {
        const value = el.getAttribute(attr);
        if (value === null) continue;
        const pair = dictionary.get(normalise(value));
        if (pair && value !== pair[language]) el.setAttribute(attr, pair[language]);
      }
    });
    document.title = language === 'it' ? 'FAQ — UniTo Insieme' : 'Frequently asked questions — UniTo Insieme';
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = language === 'it' ? 'Domande frequenti sul progetto UniTo Insieme.' : 'Frequently asked questions about the UniTo Insieme project.';
    // Riapplica il filtro esistente senza cancellare ciò che l'utente ha scritto.
    // Funziona se faq.js filtra leggendo il testo corrente al suo evento input.
    document.getElementById('faqSearch').dispatchEvent(new Event('input', { bubbles: true }));
  }
  function start() {
    // language.js esegue prima i suoi aggiornamenti; questo listener applica
    // poi quelli specifici delle FAQ, compresi titolo e descrizione.
    document.addEventListener('unito:languagechange', update);
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
