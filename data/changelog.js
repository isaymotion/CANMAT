/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content. Optional per item: href.
   On every release bump: this file, APP_META.version (data/app-meta.js) and VERSION (sw.js), then run make_offline_list.py. */
window.APP_CHANGELOG = [
  {
    version: '1.3.0',
    date: '2026-12-22',
    title: 'Bipolar 2018: bipolar II disorder',
    items: [
      { type: 'content', text: 'Section 6, bipolar II disorder: hypomania, depression, the antidepressant question and maintenance. Includes 40 flashcards and 15 quiz questions.', href: '#/read/bd/6' },
      { type: 'feature', text: 'Bipolar II depression and maintenance join the evidence map, patient-fit view, and Line and level drill. CANMAT doesn’t rank these, so they aren’t in Rank the line.', href: '#/map/b2d' },
      { type: 'content', text: 'Six new ladder cases, 20 new traps and nine new “Why this line?” cards.', href: '#/ladder' },
      { type: 'feature', text: 'Sertraline, venlafaxine, bupropion, paroxetine, escitalopram, tranylcypromine and agomelatine now have their own drug pages.', href: '#/drug/sertraline' },
      { type: 'update', text: 'Quiz questions in this section explain why each wrong answer is wrong.', href: '#/quiz/bd/6' }
    ]
  },
  {
    version: '1.2.0',
    date: '2026-12-22',
    title: 'Bipolar 2018: maintenance',
    items: [
      { type: 'content', text: 'Section 5, maintenance: recurrence, adherence, the five steps, who responds to what, and treatment resistance. Includes 39 flashcards and 15 quiz questions.', href: '#/read/bd/5' },
      { type: 'feature', text: 'Maintenance joins the evidence map, patient-fit view, Rank the line, and Line and level drill.', href: '#/map/maint' },
      { type: 'content', text: 'Six new ladder cases, 21 new traps and nine new “Why this line?” cards.', href: '#/ladder' },
      { type: 'update', text: 'Drug pages now show the maintenance line, and point out where the article’s ranking tables disagree.', href: '#/drug/lamotrigine' }
    ]
  },
  {
    version: '1.1.0',
    date: '2026-12-22',
    title: 'Bipolar 2018: acute bipolar I depression',
    items: [
      { type: 'content', text: 'Section 4, acute bipolar I depression: reading, high yield, 40 flashcards, 15 quiz questions and new glossary terms.', href: '#/read/bd/4' },
      { type: 'feature', text: 'Evidence map: the depression ranking table joins mania and agitation.', href: '#/map/dep' },
      { type: 'feature', text: 'Patient-fit view, Rank the line, and Line and level drill now cover depression too.', href: '#/fit/dep' },
      { type: 'content', text: 'Seven new ladder cases, 22 new traps and 10 new “Why this line?” cards.', href: '#/ladder' },
      { type: 'update', text: 'One drug, every phase now shows the line for mania and for depression. Lurasidone, antidepressants, ketamine and eight others are new.', href: '#/drug' },
      { type: 'update', text: 'The trap deck can be filtered by section.', href: '#/traps' }
    ]
  },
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
