/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content. Optional per item: href.
   On every release bump: this file, APP_META.version (data/app-meta.js) and VERSION (sw.js), then run make_offline_list.py. */
window.APP_CHANGELOG = [
  {
    version: '1.0.0',
    date: '2026-12-22',
    title: 'Bipolar 2018: reading the guideline and acute mania',
    items: [
      { type: 'content', text: 'CANMAT/ISBD 2018 bipolar guideline, Section 1 (levels of evidence, lines and ranking) and Section 3 (acute mania and agitation), paraphrased with page references.', href: '#/read' },
      { type: 'feature', text: 'Climb the ladder: six cases that move through CANMAT’s steps when a patient isn’t responding.', href: '#/ladder' },
      { type: 'feature', text: 'Rank the line: put treatments in CANMAT’s order from memory.', href: '#/rank' },
      { type: 'feature', text: 'Trap deck, and Line and level drill.', href: '#/practice' },
      { type: 'feature', text: 'Evidence map: the mania ranking table as a grid you can sort and filter, plus the agitation table.', href: '#/map' },
      { type: 'feature', text: 'Patient-fit view, One drug, every phase, and Why this line?', href: '#/tools' },
      { type: 'feature', text: 'Philippine National Formulary tags on every option, kept separate from CANMAT content. They can be switched off.' },
      { type: 'feature', text: 'Flashcards with spaced repetition, quiz, high-yield page with hidden facts, glossary, search, backup and an offline copy.' }
    ]
  }
];
