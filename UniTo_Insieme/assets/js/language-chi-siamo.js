/* Salva come assets/js/language-chi-siamo.js.
   In chi-siamo.html, subito dopo assets/js/language.js, aggiungi:
   <script defer src="assets/js/language-chi-siamo.js"></script>
   Mantieni gli script esistenti.
*/
(() => {
  'use strict';
  const pairs = [
    ['Percorso', 'Breadcrumb'],
    ['/ Chi siamo', '/ About us'],
    ['Il gruppo', 'The team'],
    ['Chi siamo', 'About us'],
    ['Siamo quattro studenti dell’Università di Torino. Con UniTo insieme stiamo lavorando a un progetto per raccontare e mettere in relazione le iniziative della comunità universitaria.', 'We are four University of Turin students. Through UniTo insieme, we are working on a project to showcase and connect initiatives within the university community.'],
    ['Le persone dietro al progetto', 'The people behind the project'],
    ['Il nostro gruppo', 'Our team'],
    ['Queste sono le persone del gruppo di lavoro. Le immagini sono state inserite nelle schede del gruppo come fotografie dimostrative.', 'These are the members of our team. The images in the team profiles are illustrative photographs.'],
    ['Ritratto fotografico dimostrativo', 'Illustrative portrait photograph'],
    ['25 anni', '25 years old'],
    ['21 anni', '21 years old'],
    ['22 anni', '22 years old'],
    ['Studente dell’Università di Torino.', 'Student at the University of Turin.'],
    ['Studentessa dell’Università di Torino.', 'Student at the University of Turin.'],
    ['Le fotografie sono immagini dimostrative fornite per il sito e non identificano necessariamente le persone indicate nelle schede.', 'The photographs are illustrative images provided for the website and do not necessarily depict the people named in the profiles.'],
    ['Il progetto', 'The project'],
    ['Stiamo progettando uno spazio semplice da consultare, dove presentare iniziative universitarie e rendere più chiari i loro obiettivi e le modalità di partecipazione.', 'We are designing an easy-to-navigate space to showcase university initiatives and explain their goals and how to get involved.'],
    ['Le informazioni sulle campagne verranno pubblicate quando saranno disponibili e confermate dai gruppi che le propongono.', 'Campaign information will be published once it is available and confirmed by the teams proposing the campaigns.'],
    ['Scopri le iniziative', 'Discover the initiatives'],
    ['Consulta la pagina dei progetti e le informazioni disponibili.', 'Explore the projects page and the available information.'],
    ['Vai ai progetti →', 'Explore projects →']
  ];
  const normalise = value => value.replace(/\s+/g, ' ').trim();
  const dictionary = new Map(pairs.map(([it, en]) => [normalise(it), { it, en }]));
  const originals = new WeakMap();
  const attributeOriginals = new WeakMap();
  function language() {
    return (window.UniToLanguage ? window.UniToLanguage.get() : document.documentElement.lang) === 'en' ? 'en' : 'it';
  }
  function update() {
    const main = document.querySelector('main');
    if (!main || !document.getElementById('team-title')) return;
    const lang = language();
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
        record = { it: node.nodeValue, en: leading + pair.en + trailing };
        originals.set(node, record);
      }
      if (node.nodeValue !== record[lang]) node.nodeValue = record[lang];
    }
    main.querySelectorAll('[aria-label],[alt],[title]').forEach(el => {
      if (el.closest('[translate="no"]')) return;
      let records = attributeOriginals.get(el);
      if (!records) { records = {}; attributeOriginals.set(el, records); }
      for (const attr of ['aria-label', 'alt', 'title']) {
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
    document.title = lang === 'it' ? 'Chi siamo | UniTo insieme' : 'About us | UniTo insieme';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = lang === 'it'
      ? 'Siamo quattro studenti dell’Università di Torino e stiamo lavorando a UniTo insieme.'
      : 'We are four University of Turin students working on UniTo insieme.';
  }
  function start() {
    document.addEventListener('unito:languagechange', update);
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
