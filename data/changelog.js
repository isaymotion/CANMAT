/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content. Optional per item: href.
   On every release bump: this file, APP_META.version (data/app-meta.js) and VERSION (sw.js), then run make_offline_list.py. */
window.APP_CHANGELOG = [
  {
    version: '2.7.0',
    date: '2026-12-24',
    title: 'How to Use, with a guided tour',
    items: [
      { type: 'feature', text: 'New How to Use page in the menu: short guides to each part of the app. Tap Show me on a topic and the app points to the real buttons, one step at a time. New users are offered a short tour the first time they open the app.', href: '#/how-to-use' }
    ]
  },
  {
    version: '2.6.1',
    date: '2026-12-23',
    title: 'A page number and the drug list corrected',
    items: [
      { type: 'correction', text: 'Drug pages: the note under “In pregnancy and while breastfeeding” gave the page of the early PDF. It now gives the journal pages, 452–453.', href: '#/drug/lithium' },
      { type: 'correction', text: 'One drug, every phase: on phones, long drug names no longer overlap the tags, and “add-on” is no longer written twice.', href: '#/drug' }
    ]
  },
  {
    version: '2.6.0',
    date: '2026-12-23',
    title: 'Full screen from the sidebar button',
    items: [
      { type: 'feature', text: 'On computers and iPad landscape, press the sidebar button once to hide the menu and again for full screen: the top bar, menu and bottom tabs disappear and the page fills the screen. On iPad portrait one press does it. The round button in the top-right corner, or Esc, brings everything back.' }
    ]
  },
  {
    version: '2.5.2',
    date: '2026-12-23',
    title: 'Top bar moved back up',
    items: [
      { type: 'correction', text: 'The top bar on iPhone sat too low after the last update. The extra space above it is now half as tall.' }
    ]
  },
  {
    version: '2.5.1',
    date: '2026-12-22',
    title: 'Clear top bar on iPhone',
    items: [
      { type: 'correction', text: 'On newer iPhones the top bar looked blurred when the app was opened from the Home Screen. The bar now sits below the blurred area.' },
      { type: 'update', text: 'Optional: to remove the extra space above the bar, export a backup first, then delete the app from the Home Screen and add it again from Safari. Deleting it can erase your progress, so do not skip the backup.' }
    ]
  },
  {
    version: '2.5.0',
    date: '2026-12-22',
    title: 'Evidence levels checked, and corrections',
    items: [
      { type: 'correction', text: 'tDCS in OCD that is not resistant: “not recommended” applies only to tDCS added to other treatment. For tDCS alone, the article makes no recommendation.', href: '#/read/ocd/o5/e5tdcs' },
      { type: 'correction', text: 'Thoughts of harming the baby in OCD: the app now says to rule out psychosis, intent and impulsive risk first, as the article does.', href: '#/read/ocd/o7/e7preg' },
      { type: 'correction', text: 'Tamoxifen is in the Philippine National Formulary (10 and 20 mg tablets, as a cancer medicine). The app said it was not found.', href: '#/drug/tamoxifen' },
      { type: 'content', text: 'OCD in pregnancy: a table of safety points to discuss, for SSRIs, citalopram, lamotrigine, antipsychotics and breastfeeding.', href: '#/read/ocd/o7/e7preg' },
      { type: 'content', text: 'Four more places where the OCD article disagrees with itself: glycine, inositol, paliperidone, and a note under Table 7a.', href: '#/clash/ocd' },
      { type: 'update', text: 'Every evidence symbol in the perinatal and OCD tables was compared with the app. All levels matched.', href: '#/map/operi' }
    ]
  },
  {
    version: '2.4.0',
    date: '2026-12-22',
    title: 'OCD in pregnancy: the full table',
    items: [
      { type: 'content', text: 'New OCD table for pregnancy and after birth (Table 7a), with the add-ons to an SSRI: risperidone is second line, aripiprazole third line.', href: '#/map/operi' },
      { type: 'content', text: 'Two more places where the OCD article disagrees with itself: the highest dose of citalopram, and the level of evidence for haloperidol.', href: '#/clash/ocd' },
      { type: 'update', text: 'The perinatal and OCD tables were compared with the final published articles. Every line of treatment matched.', href: '#/read' }
    ]
  },
  {
    version: '2.3.0',
    date: '2026-12-22',
    title: 'Teaching mode, study plan and QR codes',
    items: [
      { type: 'feature', text: 'Teaching mode: one question at a time on a shared screen. Count the room’s votes, reveal the answer, keep facilitator notes in a second window, and see at the end what to go over again.', href: '#/teach' },
      { type: 'feature', text: 'Study plan: pick the guidelines and a finish date, and the app divides the sections over the weeks. This week’s section shows on the home page.', href: '#/plan' },
      { type: 'feature', text: 'A group quiz now has a QR code that the room can scan. You can also save it as a picture for a slide.', href: '#/group' },
      { type: 'update', text: 'Perinatal and OCD page numbers now match the final published articles: Can J Psychiatry 2025, pages 429–489, and J Psychiatr Res 2026, pages 404–488.', href: '#/read' },
      { type: 'content', text: 'Philippine formulary: memantine, ondansetron, methylphenidate, cycloserine, hydroxyzine, levothyroxine and acetylcysteine are on the list. Granisetron, riluzole and inositol were not found.', href: '#/drug/memantine' }
    ]
  },
  {
    version: '2.2.0',
    date: '2026-12-22',
    title: 'OCD 2025 is here',
    items: [
      { type: 'content', text: 'The full CANMAT and ICOCS guideline for OCD in eight sections: 46 short sections, 95 flashcards, 33 quiz questions, 5 ladder cases, 34 traps and 10 “Why this line?” cards.', href: '#/read/ocd/o1' },
      { type: 'feature', text: 'Eight OCD tables in the evidence map: medications, psychotherapy, resistant OCD, neuromodulation, complementary, children, older adults, and OCD with autism.', href: '#/map/oad' },
      { type: 'feature', text: 'Next steps for adults, resistant OCD, and children and adolescents.', href: '#/next/otr' },
      { type: 'feature', text: 'Compare the same drug in depression and in OCD, by age, and in pregnancy and breastfeeding.', href: '#/same/mocd' },
      { type: 'content', text: 'Notes on 12 places where the OCD article disagrees with itself.', href: '#/clash/ocd' },
      { type: 'update', text: 'All four guidelines are now in the app, so its tagline is now “Mood, perinatal and OCD guidelines, step by step”.' }
    ]
  },
  {
    version: '2.1.0',
    date: '2026-12-22',
    title: 'Perinatal 2024 is here',
    items: [
      { type: 'content', text: 'The full perinatal guideline in ten questions, from baby blues to postpartum psychosis: 55 short sections, 114 flashcards, 43 quiz questions, 6 ladder cases, 33 traps and 10 “Why this line?” cards.', href: '#/read/per/p1' },
      { type: 'feature', text: 'Medication in pregnancy and breastfeeding for seven conditions, in the evidence map, patient-fit view, summaries and drills.', href: '#/map/pgmdd' },
      { type: 'feature', text: 'Every drug page now shows its line in pregnancy beside its line in breastfeeding.', href: '#/drug/lithium' },
      { type: 'feature', text: 'Same drug, different answer now compares adults with pregnancy and breastfeeding.', href: '#/same/pman' },
      { type: 'feature', text: 'Next steps for thoughts of harming the baby, and for psychosis after birth.', href: '#/next/pther' },
      { type: 'correction', text: 'Bipolar Section 7: the page on treating during pregnancy now shows what the 2024 guideline changed, including folic acid and breastfeeding.', href: '#/read/bd/7/pmed' },
      { type: 'update', text: 'Page numbers now name their guideline wherever guidelines are mixed.', href: '#/numbers' }
    ]
  },
  {
    version: '2.0.0',
    date: '2026-12-22',
    title: 'MDD 2023 is here',
    items: [
      { type: 'content', text: 'The full MDD 2023 update in eight questions, from assessment to neuromodulation: 54 short sections, 126 flashcards, 50 quiz questions, 5 ladder cases, 40 traps and 10 “Why this line?” cards.', href: '#/read/mdd/m1' },
      { type: 'feature', text: 'Compare the 17 first-line antidepressants side by side: efficacy, interactions, stopping, sedation, weight and sexual side effects.', href: '#/map/compare' },
      { type: 'feature', text: 'MDD joins the evidence map, patient-fit view, next-step finder, one-page summaries, line drill and PDF handouts.', href: '#/fit/mad' },
      { type: 'feature', text: 'Same drug, different answer now shows bipolar I, bipolar II and MDD together.', href: '#/same/dep' },
      { type: 'feature', text: 'Choose one guideline or mix them in flashcards, quiz, traps, exam, numbers and high yield.', href: '#/quiz' },
      { type: 'content', text: '30 more treatment pages, 31 new numbers, and seven notes on where the MDD article disagrees with itself.', href: '#/drug' }
    ]
  },
  {
    version: '1.8.0',
    date: '2026-12-22',
    title: 'Bipolar 2018 is complete: specific populations',
    items: [
      { type: 'content', text: 'Section 7, specific populations: pregnancy and breastfeeding, youth, older adults, and comorbid conditions. Includes 62 flashcards, 22 quiz questions, 5 ladder cases, 26 traps and 8 “Why this line?” cards.', href: '#/read/bd/7' },
      { type: 'feature', text: 'Youth and older adults now have their own evidence maps, patient-fit view, next-step finder, one-page summaries and line drills.', href: '#/map/ym' },
      { type: 'feature', text: 'Same drug, different answer now compares adults with youth and older adults.', href: '#/same/agem' },
      { type: 'feature', text: 'Evidence map has a Comorbidity tab: alcohol and drug use, anxiety, OCD, personality disorders and ADHD.', href: '#/map/comorbid' },
      { type: 'feature', text: 'Drug pages show use in comorbid conditions, and the old FDA pregnancy and breastfeeding categories.', href: '#/drug/lithium' },
      { type: 'content', text: 'Two new look-alikes, ODD and DMDD, 22 new numbers, five new notes on where the article disagrees, and new PDF handouts.', href: '#/look' }
    ]
  },
  {
    version: '1.7.0',
    date: '2026-12-22',
    title: 'Bipolar 2018: foundations and diagnosis',
    items: [
      { type: 'content', text: 'Section 2, foundations of management: how common it is, DSM-5 types and specifiers, missed diagnosis, suicide risk, long-term care and psychosocial treatment. Includes 47 flashcards, 16 quiz questions, 20 traps and 6 “Why this line?” cards.', href: '#/read/bd/2' },
      { type: 'feature', text: 'Diagnostic helper: tick the clues in a depressed patient, or work through a possible high, and see what the guideline points to.', href: '#/dx' },
      { type: 'feature', text: 'Look-alikes: nine conditions that can pass for bipolar disorder, what separates each, and questions to ask, with an 11-case drill.', href: '#/look' },
      { type: 'content', text: '17 new numbers, five new notes on where the article disagrees, and three new PDF handouts.', href: '#/handouts' }
    ]
  },
  {
    version: '1.6.0',
    date: '2026-12-22',
    title: 'Bipolar 2018: safety and monitoring',
    items: [
      { type: 'content', text: 'Section 8, safety and monitoring: baseline tests, follow-up by drug, serum levels, and side effects from kidney to skin. Includes 43 flashcards, 16 quiz questions, 19 traps and 7 “Why this line?” cards.', href: '#/read/bd/8' },
      { type: 'feature', text: 'Drug pages now show Table 24, what to check and when, and what to watch for.', href: '#/drug/lithium' },
      { type: 'feature', text: 'Patient-fit view: eight new features, including metabolic risk, kidney disease, long QT, high prolactin and Asian ancestry.', href: '#/fit/maint' },
      { type: 'feature', text: 'Evidence map has a Safety tab with all of Table 24.', href: '#/map/safety' },
      { type: 'content', text: '18 new numbers on levels, monitoring and side effects, four new notes on where the article disagrees, and three new PDF handouts.', href: '#/numbers' }
    ]
  },
  {
    version: '1.5.0',
    date: '2026-12-22',
    title: 'Look-up tools and PDF handouts',
    items: [
      { type: 'feature', text: 'Next-step finder: pick the phase and what has been tried, and see the step CANMAT points to, with its page.', href: '#/next' },
      { type: 'feature', text: 'Same drug, different answer: bipolar I beside bipolar II for depression and maintenance.', href: '#/same' },
      { type: 'feature', text: 'One-page summaries for a quick look on duty.', href: '#/one' },
      { type: 'feature', text: 'Numbers to know: 26 targets, time limits and rates, with a drill.', href: '#/numbers' },
      { type: 'feature', text: 'Where the article disagrees with itself: every conflicting line or level, on one page.', href: '#/clash' },
      { type: 'feature', text: 'PDF handouts of the tables, as an answer key or a blank worksheet.', href: '#/handouts' }
    ]
  },
  {
    version: '1.4.0',
    date: '2026-12-22',
    title: 'Study tools from Kaplan Study',
    items: [
      { type: 'feature', text: 'Every section opens with “If you only have 2 minutes”, and most parts end with Check yourself questions. The five steps now have a tracker you can tap.', href: '#/read' },
      { type: 'feature', text: 'Quiz questions in every section explain why each wrong answer is wrong.', href: '#/quiz' },
      { type: 'feature', text: 'Say how sure you are before you see the answer. Results show what you were sure about but got wrong. You can switch this off on the quiz page.', href: '#/quiz' },
      { type: 'feature', text: 'Weak topics: your weakest sections and treatments, each with its own drill.', href: '#/weak' },
      { type: 'feature', text: 'Timed exam across sections, and a group quiz link that gives everyone the same questions.', href: '#/exam' },
      { type: 'feature', text: 'Pre-test and post-test for each section, to see what your reading added.', href: '#/read/bd/3' },
      { type: 'feature', text: 'Bookmark any part of the guideline, and report an error from the page you are on.', href: '#/bookmarks' },
      { type: 'update', text: 'Choose how many new flashcards you see each day: 10, 20, 40 or 80.', href: '#/cards' }
    ]
  },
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
