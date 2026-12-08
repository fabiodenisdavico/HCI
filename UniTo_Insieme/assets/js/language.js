(() => {
  "use strict";
  const KEY = "unito-language";
  let language = "it";
  try { const saved = localStorage.getItem(KEY); if (saved === "it" || saved === "en") language = saved; } catch (_) {}
  const pairs = [
    ["UniTo Insieme · Progetti della comunità universitaria", "UniTo Insieme · University community projects"],
    ["UN PROGETTO STUDENTESCO", "A STUDENT PROJECT"],
    ["Vai al contenuto", "Skip to content"],
    ["Progetti", "Projects"], ["Come funziona / FAQ", "How it works / FAQ"],
    ["Chi siamo", "About us"], ["Contatti", "Contact"],
    ["Area personale", "My account"], ["Accedi / Registrati", "Log in / Sign up"],
    ["✦ Insieme, le idee diventano realtà", "✦ Together, ideas become reality"],
    ["Le idee migliori", "The best ideas"], ["crescono insieme.", "grow together."],
    ["Una comunità, tante possibilità. Scopri e sostieni i progetti che avvicinano l’università alle persone e al territorio.", "One community, many possibilities. Discover and support projects that connect the university with people and the local area."],
    ["Scopri i progetti", "Explore projects"],
    ["Micro-donazioni universitarie", "University micro-donations"],
    ["Raccolta in corso", "Fundraising in progress"], ["Iniziativa studentesca", "Student initiative"],
    ["Cultura e Accessibilità", "Culture and Accessibility"], ["👥 142 sostenitori", "👥 142 supporters"],
    ["Archivi e biblioteche per tutti", "Archives and libraries for everyone"],
    ["Rendere accessibili i fondi storici e digitalizzare materiali di studio per tutta la comunità universitaria.", "Making historical collections accessible and digitising study materials for the entire university community."],
    ["💳 Seleziona l'importo della donazione:", "💳 Choose your donation amount:"],
    ["Sostegno base", "Basic support"], ["Materiale studio", "Study materials"],
    ["Libro accessibile", "Accessible book"], ["Postazione studio", "Study station"],
    ["Sostieni questo progetto con", "Support this project with"],
    ["Raccolta fondi universitaria", "University fundraising"],
    ["Piccole donazioni, progetti da realizzare insieme.", "Small donations, projects we can achieve together."],
    ["UniTo Insieme è una piattaforma di raccolta fondi per i progetti della comunità universitaria. Il", "UniTo Insieme is a fundraising platform for university community projects."],
    ["significa proprio questo: tante persone uniscono le proprie donazioni per sostenere un obiettivo comune.", "means just that: many people combining their donations to support a shared goal."],
    ["Scegli un progetto", "Choose a project"], ["Scopri le iniziative e gli obiettivi che vuoi sostenere.", "Discover the initiatives and goals you want to support."],
    ["Contribuisci con una donazione", "Make a donation"], ["Consulta nella scheda del progetto le modalità per dare il tuo contributo.", "Check the project page to find out how to contribute."],
    ["Aiuta le idee a crescere", "Help ideas grow"], ["Il tuo contributo si unisce a quello delle altre persone per sostenere il progetto.", "Your contribution joins those of other people to support the project."],
    ["Iniziative", "Initiatives"], ["Progetti della comunità", "Community projects"],
    ["Qui troverai le iniziative con informazioni verificate e aggiornate.", "Find initiatives with verified, up-to-date information."],
    ["Vai alla pagina Progetti →", "Go to the Projects page →"], ["Scopri il progetto", "Explore the project"],
    ["Cultura e accessibilità", "Culture and accessibility"], ["Archivi e biblioteche", "Archives and libraries"],
    ["Rendere più facili da consultare i fondi storici delle biblioteche universitarie, anche per chi ha una disabilità visiva.", "Making historical university library collections easier to consult, including for people with visual impairments."],
    ["Solidarietà", "Solidarity"], ["Dispensa solidale", "Community food pantry"],
    ["Raccogliere e distribuire alimenti a studentesse e studenti in difficoltà economica, insieme alle realtà solidali del territorio.", "Collecting and distributing food to students facing financial difficulties, together with local community organisations."],
    ["Sport e inclusione", "Sport and inclusion"], ["Sport per tutti", "Sport for everyone"],
    ["Attività sportive gratuite nei parchi cittadini, guidate da studenti, per bambine e bambini di ogni provenienza.", "Free sports activities in city parks, led by students, for children from all backgrounds."],
    ["Istruzione", "Education"], ["Studio per tutti", "Learning for everyone"],
    ["Tutoraggio tra pari, materiali didattici condivisi e incontri di supporto per affrontare esami e difficoltà scolastiche.", "Peer tutoring, shared learning materials and support sessions to tackle exams and learning difficulties."],
    ["Ricerca", "Research"], ["Ricerca in laboratorio", "Laboratory research"],
    ["Strumenti e materiali per attività formative di laboratorio e piccoli progetti di ricerca promossi dagli studenti.", "Equipment and materials for laboratory learning activities and small student-led research projects."],
    ["Tecnologia", "Technology"], ["Competenze digitali", "Digital skills"],
    ["Laboratori pratici di informatica, alfabetizzazione digitale e formazione gratuita per la comunità.", "Hands-on computing workshops, digital literacy and free training for the community."],
    ["IL NOSTRO IMPATTO", "OUR IMPACT"], ["Le idee che diventano risultati.", "Ideas that deliver results."],
    ["Una comunità che cresce, un progetto alla volta.", "A growing community, one project at a time."],
    ["Progetti sostenuti", "Projects supported"], ["Idee che hanno trovato supporto", "Ideas that found support"],
    ["Progetti di successo", "Successful projects"], ["Obiettivi raggiunti", "Goals achieved"],
    ["Tasso di successo", "Success rate"], ["Risultati concreti", "Tangible results"],
    ["Fondi raccolti", "Funds raised"], ["Risorse per nuove opportunità", "Resources for new opportunities"],
    ["Una crescita costante", "Steady growth"], ["Progetti conclusi con successo, anno dopo anno", "Projects successfully completed, year after year"],
    ["↗ Crescita dei progetti completati nel periodo illustrato", "↗ Growth in completed projects over the period shown"],
    ["Il successo in numeri", "Success in numbers"], ["Risultati dei 1.280 progetti sostenuti", "Results for the 1,280 projects supported"],
    ["di successo", "successful"], ["Progetti riusciti", "Successful projects"], ["Altri progetti", "Other projects"],
    ["Più di 8 progetti su 10 raggiungono il traguardo.", "More than 8 out of 10 projects reach their goal."],
    ["Un percorso chiaro", "A clear path"], ["Come partecipare", "How to participate"],
    ["Scopri", "Discover"], ["Consulta le iniziative e approfondisci obiettivi e attività.", "Explore initiatives and learn about their goals and activities."],
    ["Informati", "Learn more"], ["Verifica chi propone il progetto, come verranno usate le risorse e quali sono le modalità di partecipazione.", "Check who is proposing the project, how resources will be used and how to participate."],
    ["Partecipa", "Participate"], ["Segui le istruzioni indicate nella scheda del progetto, quando disponibili.", "Follow the instructions on the project page, when available."],
    ["LE VOCI DELLA COMUNITÀ", "COMMUNITY VOICES"], ["Ogni gesto ha una storia.", "Every gesture has a story."],
    ["Due prospettive, un unico desiderio: fare la differenza.", "Two perspectives, one shared wish: to make a difference."],
    ["Donatori", "Donors"], ["Riceventi", "Recipients"],
    ["Le opinioni sono racconti esemplificativi creati per rappresentare possibili esperienze di donatori e beneficiari.", "These illustrative testimonials were created to represent possible experiences of donors and beneficiaries."],
    ["Vuoi conoscere il gruppo?", "Want to meet the team?"],
    ["Siamo quattro studenti dell’Università di Torino e stiamo lavorando a UniTo insieme.", "We are four University of Turin students working on UniTo insieme."],
    ["Incontra il gruppo →", "Meet the team →"],
    ["Idee, persone e progetti che fanno crescere la comunità universitaria.", "Ideas, people and projects that help the university community grow."],
    ["Progetto indipendente realizzato da studenti, non sito ufficiale dell’Ateneo.", "An independent student project, not the University's official website."],
    ["Esplora", "Explore"], ["Domande frequenti", "Frequently asked questions"],
    ["Restiamo in contatto", "Stay in touch"], ["Hai una domanda, un'idea o vuoi saperne di più?", "Have a question, an idea or want to know more?"],
    ["Vai ai contatti", "Contact us"], ["Sito ufficiale UniTo", "Official UniTo website"], ["Costruiamo qualcosa insieme.", "Let's build something together."],
    ["Scorri i progetti", "Browse projects"], ["Scorri ai progetti precedenti", "Scroll to previous projects"], ["Scorri ai progetti successivi", "Scroll to next projects"],
    ["Progetti scorribili orizzontalmente", "Horizontally scrollable projects"], ["Navigazione principale", "Main navigation"], ["Esplora il sito", "Explore the website"],
    ["Filtra le opinioni", "Filter testimonials"], ["Opinione precedente", "Previous testimonial"], ["Opinione successiva", "Next testimonial"],
    ["Modalità scura", "Dark mode"], ["Attiva il tema chiaro", "Enable light mode"], ["Attiva il tema scuro", "Enable dark mode"],
    ["Corridoio di un archivio con scaffali di faldoni a sinistra e custodie nere a destra", "Archive corridor with shelves of files on the left and black cases on the right"],
    ["Un volontario con mascherina consegna una borsa blu con generi alimentari a una persona, accanto a casse di frutta e verdura", "A masked volunteer hands a blue bag of groceries to a person beside crates of fruit and vegetables"],
    ["Un gruppo di bambine e bambini corre su un prato verso un pallone da calcio, sorridendo", "A group of smiling children runs across a lawn towards a football"],
    ["Studenti impegnati nello studio in aula", "Students studying in a classroom"], ["Ricercatore con guanti utilizza una pipetta in laboratorio", "A researcher wearing gloves uses a pipette in a laboratory"],
    ["Aula informatica attrezzata con computer e postazioni", "Computer classroom with computers and workstations"],
    ["Progetti di successo: 2022 95, 2023 145, 2024 205, 2025 275, 2026 355", "Successful projects: 2022 95, 2023 145, 2024 205, 2025 275, 2026 355"],
    ["84% dei progetti ha avuto successo: 1075 su 1280", "84% of projects were successful: 1075 out of 1280"]
  ];
  const normalise = value => value.replace(/\s+/g, " ").trim();
  const translations = new Map(pairs.map(([it, en]) => [normalise(it), en]));
  const originals = new WeakMap();
  const attributes = new WeakMap();
  function translateText(node) {
    const value = node.nodeValue;
    let original = originals.get(node);
    if (!original || (value !== original.it && value !== original.en)) {
      const translated = translations.get(normalise(value));
      if (!translated) return;
      const leading = value.match(/^\s*/)[0], trailing = value.match(/\s*$/)[0];
      original = { it: value, en: leading + translated + trailing };
      originals.set(node, original);
    }
    const next = original[language];
    if (value !== next) node.nodeValue = next;
  }
  function translatePage() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!node.parentElement.closest('script,style,textarea,code,pre,[data-language-switch],[translate="no"]')) translateText(node);
    }
    document.querySelectorAll('[aria-label],[alt],[title]').forEach(el => {
      if (el.closest('[data-language-switch],[translate="no"]')) return;
      let record = attributes.get(el); if (!record) { record = {}; attributes.set(el, record); }
      for (const attr of ['aria-label', 'alt', 'title']) {
        const value = el.getAttribute(attr); if (value === null) continue;
        let original = record[attr];
        if (!original || (value !== original.it && value !== original.en)) {
          const en = translations.get(normalise(value)); if (!en) continue;
          original = record[attr] = { it: value, en };
        }
        if (value !== original[language]) el.setAttribute(attr, original[language]);
      }
    });
    document.documentElement.lang = language;
    document.title = language === 'it' ? 'UniTo insieme | Progetti universitari' : 'UniTo insieme | University projects';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = language === 'it' ? 'UniTo insieme: uno spazio per presentare e sostenere progetti della comunità universitaria.' : 'UniTo insieme: a space to showcase and support university community projects.';
  }
  const flags = {
    it: '<svg viewBox="0 0 30 30" aria-hidden="true" focusable="false"><path fill="#009246" d="M0 0h10v30H0z"/><path fill="#fff" d="M10 0h10v30H10z"/><path fill="#ce2b37" d="M20 0h10v30H20z"/></svg>',
    en: '<svg viewBox="0 0 60 60" aria-hidden="true" focusable="false"><svg x="0" y="0" width="60" height="60" viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice"><path fill="#012169" d="M0 0h60v30H0z"/><path stroke="#fff" stroke-width="6" d="m0 0 60 30M60 0 0 30"/><path stroke="#c8102e" stroke-width="2" d="m0 -1 30 15m30 17L30 16M60 -1 30 14M0 31l30-15"/><path stroke="#fff" stroke-width="10" d="M30 0v30M0 15h60"/><path stroke="#c8102e" stroke-width="6" d="M30 0v30M0 15h60"/></svg></svg>'
  };
  function syncControls() {
    document.querySelectorAll('[data-language-switch]').forEach(group => {
      if (!group.querySelector('.language-button')) {
        group.innerHTML = ['it', 'en'].map(lang => `<button class="language-button" type="button" data-language="${lang}" lang="${lang}">${flags[lang]}</button>`).join('');
      }
      group.dataset.language = language;
      const groupLabel = language === 'it' ? 'Lingua del sito' : 'Website language';
      if (group.getAttribute('aria-label') !== groupLabel) {
        group.setAttribute('aria-label', groupLabel);
      }

      group.querySelectorAll('.language-button').forEach(button => {
        const selected = button.dataset.language === language;
        button.setAttribute('aria-pressed', String(selected));
        const label = button.dataset.language === 'it' ? 'Italiano' : 'English';
        if (button.getAttribute('aria-label') !== label) {
          button.setAttribute('aria-label', label);
        }
        if (button.getAttribute('title') !== label) {
          button.setAttribute('title', label);
        }

      });
    });
  }
  function setLanguage(next, { persist = true, notify = true } = {}) {
    if (next !== 'it' && next !== 'en') return;
    const previousLanguage = language; language = next;
    if (persist) { try { localStorage.setItem(KEY, language); } catch (_) {} }
    syncControls(); translatePage();
    if (notify) document.dispatchEvent(new CustomEvent('unito:languagechange', { detail: { language, previousLanguage } }));
  }
  window.UniToLanguage = { set: setLanguage, get: () => language };
  function start() {
    setLanguage(language, { persist: false });
    document.addEventListener('click', event => {
      if (!(event.target instanceof Element)) return;
      const group = event.target.closest('[data-language-switch]'); if (!group) return;
      const button = event.target.closest('.language-button');
      setLanguage(button ? button.dataset.language : (language === 'it' ? 'en' : 'it'));
    });
    let scheduled = false;
    new MutationObserver(() => {
      if (scheduled) return; scheduled = true;
      queueMicrotask(() => { scheduled = false; syncControls(); translatePage(); });
    }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'alt', 'title'] });
    window.addEventListener('storage', event => {
      if (event.key !== KEY && event.key !== null) return;
      setLanguage(event.newValue === 'en' ? 'en' : 'it', { persist: false });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
