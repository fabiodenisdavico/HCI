/* Salva come assets/js/language-progetti.js.
   In progetti.html, subito dopo lo script assets/js/language.js, aggiungi:
   <script defer src="assets/js/language-progetti.js"></script>
   Mantieni progetti.js e language.js invariati.
   I testi delle sei schede e gli alt già presenti nel dizionario della
   homepage continuano a essere tradotti da language.js.
*/
(() => {
  'use strict';
  const pairs = [
    ['Percorso', 'Breadcrumb'],
    ['/ Progetti', '/ Projects'],
    ['Iniziative della comunità', 'Community initiatives'],
    ['Progetti', 'Projects'],
    ['Qui trovi i progetti della comunità universitaria, con obiettivi e informazioni condivise dai rispettivi gruppi.', 'Here you can find university community projects, with goals and information shared by their teams.'],
    ['Elenco dei progetti', 'Project list'],
    ['Filtra progetti per categoria', 'Filter projects by category'],
    ['Tutti', 'All'], ['Solidarietà', 'Solidarity'],
    ['Sport e inclusione', 'Sport and inclusion'], ['Cultura', 'Culture'],
    ['Istruzione', 'Education'], ['Ricerca', 'Research'], ['Tecnologia', 'Technology'],
    ['Approfondisci il progetto', 'Learn more about the project'],
    ['Dona ora al progetto →', 'Donate to this project now →'],
    ['Laboratori pratici di informatica, alfabetizzazione digitale e formazione gratuita per la comunità e per la collettività.', 'Hands-on computing workshops, digital literacy and free training for the university community and the wider public.']
  ];
  const normalise = text => text.replace(/\s+/g, ' ').trim();
  const dictionary = new Map();
  pairs.forEach(([it, en]) => {
    dictionary.set(normalise(it), { it, en });
    dictionary.set(normalise(en), { it, en });
  });
  const originals = new WeakMap();
  const language = () => (window.UniToLanguage ? window.UniToLanguage.get() : document.documentElement.lang) === 'en' ? 'en' : 'it';
  let main, counter;
  function updateCounter() {
    if (!counter) return;
    const cards = [...main.querySelectorAll('.project-grid .project-card')];
    // Legge la visibilità effettiva dopo il filtro di progetti.js,
    // includendo hidden, classi CSS e display:none.
    const visible = cards.filter(card => !card.hidden && getComputedStyle(card).display !== 'none').length;
    const text = language() === 'en'
      ? `${visible} of ${cards.length} projects available`
      : `${visible} di ${cards.length} progetti disponibili`;
    if (counter.textContent === text) return;
    const strong = counter.querySelector('strong');
    if (strong && counter.children.length === 1) strong.textContent = text;
    else counter.textContent = text;
  }
  function update() {
    if (!main) return;
    const lang = language();
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('script,style,textarea,#filter-count,[translate="no"]')) continue;
      let record = originals.get(node);
      if (!record || (node.nodeValue !== record.it && node.nodeValue !== record.en)) {
        const pair = dictionary.get(normalise(node.nodeValue));
        if (!pair) continue;
        const leading = node.nodeValue.match(/^\s*/)[0];
        const trailing = node.nodeValue.match(/\s*$/)[0];
        record = { it: leading + pair.it + trailing, en: leading + pair.en + trailing };
        originals.set(node, record);
      }
      if (node.nodeValue !== record[lang]) node.nodeValue = record[lang];
    }
    main.querySelectorAll('[aria-label]').forEach(el => {
      const value = el.getAttribute('aria-label');
      const pair = dictionary.get(normalise(value));
      if (pair && value !== pair[lang]) el.setAttribute('aria-label', pair[lang]);
    });
    main.querySelectorAll('[data-filter]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.classList.contains('active') || button.classList.contains('is-active')));
    });
    document.title = lang === 'it' ? 'Progetti | UniTo insieme' : 'Projects | UniTo insieme';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = lang === 'it'
      ? 'Scopri i progetti della comunità universitaria presentati su UniTo insieme.'
      : 'Discover the university community projects showcased on UniTo insieme.';
    updateCounter();
  }
  function start() {
    main = document.querySelector('main');
    counter = document.getElementById('filter-count');
    if (!main || !main.querySelector('.project-filters')) return;
    document.addEventListener('unito:languagechange', update);
    // Il microtask esegue l'aggiornamento dopo i listener del filtro originale.
    main.querySelector('.project-filters').addEventListener('click', () => queueMicrotask(update));
    new MutationObserver(updateCounter).observe(main.querySelector('.project-grid'), {
      subtree: true, attributes: true, attributeFilter: ['hidden', 'class', 'style'], childList: true
    });
    if (counter) new MutationObserver(updateCounter).observe(counter, { subtree: true, childList: true, characterData: true });
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
