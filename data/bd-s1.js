/* Bipolar 2018, Section 1. Paraphrased from Yatham et al. 2018, pp. 98-101. **bold** = key fact, [[term]] = glossary. */
CM.section({ g: 'bd', id: '1',
 read: [
  { id: 'why', t: 'What this guideline is for', p: '98–100', b: [
    { p: 'The 2018 edition is the first full rewrite since **2005**; updates came out in 2007, 2009 and 2013, the last two together with the International Society for Bipolar Disorders (ISBD).' },
    { p: 'It is meant for psychiatrists and primary care providers. The authors say it does not replace clinical judgement or set a standard of care, and that local regulators have the final word because not every medication is available in every country.' },
    { p: 'Two things are new in this edition: a **[[hierarchical ranking]]** of first- and second-line treatments, and separate ratings for **safety** and **tolerability**.' } ] },
  { id: 'levels', t: 'Levels of evidence', p: '99, 113', b: [
    { p: 'The level tells you **how good the studies are**. It says nothing yet about whether a drug is a good choice.' },
    { table: { cap: 'Level of evidence (Table 1)', head: ['Level', 'What it takes'], rows: [
      ['1', 'Meta-analysis with a **narrow** confidence interval, or **replicated** double-blind RCTs with a placebo or active comparator (at least 30 per active arm)'],
      ['2', 'Meta-analysis with a **wide** confidence interval, or **one** such double-blind RCT (at least 30 per active arm)'],
      ['3', 'At least one double-blind RCT with only **10 to 29** per active arm, or health system administrative data'],
      ['4', 'Uncontrolled trial, anecdotal reports or **expert opinion**'] ] } },
    { tip: 'Memory hook: 1 = replicated, 2 = one good trial, 3 = one small trial, 4 = no control group.' },
    { p: 'Levels can also be **negative**. "Level 1 negative" means strong evidence that a treatment does **not** work.' } ] },
  { id: 'lines', t: 'Lines of treatment', p: '99', b: [
    { p: 'The line is the **recommendation**. It combines the level of evidence with [[clinical support]] (experience with safety and tolerability) and the risk of [[treatment-emergent switch]].' },
    { table: { cap: 'Line of treatment (Table 2)', head: ['Line', 'Evidence', 'Plus'], rows: [
      ['First', 'Level 1 or 2', 'Clinical support for safety and tolerability, and **no** risk of switch'],
      ['Second', 'Level 3 or higher', 'Clinical support, and **low** risk of switch'],
      ['Third', 'Level 4 or higher', 'Clinical support for safety and tolerability'],
      ['Not recommended', 'Level 1 negative, or level 2 negative plus expert opinion', '—'] ] } },
    { warn: 'A drug can have level 1 evidence and still not be first line. Olanzapine, carbamazepine, ziprasidone and haloperidol all have level 1 evidence in acute mania but sit in second line because of safety and tolerability (p. 112).' } ] },
  { id: 'nospec', t: '"No specific recommendation" is not "not recommended"', p: '99', b: [
    { ul: ['**Not recommended**: the treatment has clearly been shown not to work in double-blind RCTs.', '**No specific recommendation / requires further study**: the evidence is too thin, or negative trials probably failed because of their methods. Efficacy is simply **unknown**.'] },
    { tip: 'Adding paliperidone or ziprasidone to lithium or divalproex in mania falls in the second group, even though both trials were negative (p. 113).' } ] },
  { id: 'rank', t: 'How the ranking works', p: '99–100', b: [
    { p: 'Within first and second line, treatments are listed **in the order to try them**. The order reflects how each one performs across **all phases** of the illness, plus acute and maintenance safety, tolerability and switch risk.' },
    { p: 'The reasoning: bipolar disorder is lifelong, and what you start in an acute episode is usually **continued into maintenance**. If two drugs work equally well for mania but only one prevents recurrence, that one ranks higher.' },
    { p: 'Go down the list only for a **patient-specific reason**: preference, previous response or non-response, or clinical features that favour a lower option.' } ] },
  { id: 'words', t: 'Words used in a special way', p: '99–101', b: [
    { ul: ['**Monotherapy** on a list means the drug may be used alone **or** added to ongoing treatment.', '**[[Adjunctive]]** means only in combination: there is no evidence for it alone, or it is unsafe alone (for example, antidepressants).', '**Mood stabilizer** is avoided on purpose, because the literature uses it inconsistently.', '**[[Divalproex]]** covers valproate, valpromide, valproic acid and divalproex sodium.', '**[[Recurrence]]** covers both "relapse" and "recurrence".', '**[[Maintenance]]** means prophylactic treatment after an acute episode has stabilized.'] } ] }
 ],
 hy: [
  ['Level 1 needs a meta-analysis with a **narrow** confidence interval or **replicated** double-blind RCTs, with at least **30** per active arm.', '99'],
  ['Level 2 is **one** adequate double-blind RCT, or a meta-analysis with a **wide** confidence interval.', '99'],
  ['Level 3 is a small double-blind RCT (**10 to 29** per arm) or **administrative data**.', '99'],
  ['Level 4 is uncontrolled trials, anecdotal reports or **expert opinion**.', '99'],
  ['First line needs level **1 or 2** evidence, clinical support, and **no** risk of treatment-emergent switch.', '99'],
  ['Treatments with level 1 evidence can be downgraded for **safety or tolerability**.', '99, 112'],
  ['The ranking weighs efficacy across **all phases**, not only the current episode.', '99–100'],
  ['"No specific recommendation" means efficacy is **unknown**, not that the treatment failed.', '99'],
  ['"Monotherapy" in this guideline can also mean **added to ongoing treatment**.', '99']
 ],
 cards: [
  ['l1', 'What qualifies as level 1 evidence?', 'Meta-analysis with a narrow confidence interval, or replicated double-blind RCTs with a placebo or active control (at least 30 per active arm).', '99'],
  ['l2', 'What qualifies as level 2 evidence?', 'Meta-analysis with a wide confidence interval, or one double-blind RCT with a placebo or active control (at least 30 per active arm).', '99'],
  ['l3', 'What qualifies as level 3 evidence?', 'At least one double-blind RCT with 10 to 29 per active arm, or health system administrative data.', '99'],
  ['l4', 'What qualifies as level 4 evidence?', 'Uncontrolled trial, anecdotal reports or expert opinion.', '99'],
  ['first', 'What makes a treatment first line?', 'Level 1 or 2 evidence, clinical support for safety and tolerability, and no risk of treatment-emergent switch.', '99'],
  ['second', 'What is the minimum evidence for second line?', 'Level 3 or higher, with clinical support and a low risk of switch.', '99'],
  ['third', 'What is the minimum evidence for third line?', 'Level 4 or higher, with clinical support for safety and tolerability.', '99'],
  ['notrec', 'When is a treatment "not recommended"?', 'Level 1 evidence that it lacks efficacy, or level 2 evidence that it lacks efficacy plus expert opinion.', '99'],
  ['nospec', 'What does "no specific recommendation" mean?', 'Evidence or experience is insufficient, or negative trials probably had methodological problems. Efficacy is unknown.', '99'],
  ['rank', 'Two drugs work equally well for mania, but only one prevents recurrence. Which ranks higher?', 'The one with maintenance evidence, because acute treatment is usually continued long term.', '99'],
  ['adj', 'What does "adjunctive" tell you?', 'Use it only with another evidence-based agent: it lacks evidence alone, or it is unsafe alone.', '99'],
  ['ms', 'Why does the guideline avoid the term "mood stabilizer"?', 'The literature uses it inconsistently.', '101']
 ],
 quiz: [
  { id: 'q1', q: 'A single double-blind, placebo-controlled RCT enrols 45 patients per arm and is positive. No other trials exist. What level of evidence is this?', c: ['Level 1', 'Level 2', 'Level 3', 'Level 4'], a: 1, why: 'One adequate RCT (at least 30 per active arm) is level 2. Level 1 needs replication or a meta-analysis with a narrow confidence interval.', p: '99' },
  { id: 'q2', q: 'Which of these can keep a drug with level 1 evidence out of first line?', c: ['It was studied before 2005', 'It is given once daily', 'Safety or tolerability concerns', 'It has been compared with an active drug rather than placebo'], a: 2, why: 'The line combines evidence with clinical support for safety and tolerability and switch risk. An active comparator is acceptable for level 1.', p: '99' },
  { id: 'q3', q: 'A treatment is listed under "no specific recommendation". What should you conclude?', c: ['It has been proven ineffective', 'Its efficacy is unknown for now', 'It is third line', 'It is contraindicated'], a: 1, why: 'This category holds treatments with too little evidence, or with negative trials that probably failed for methodological reasons.', p: '99' },
  { id: 'q4', q: 'Why might one antimanic agent rank above another with the same acute efficacy?', c: ['It is cheaper', 'It was approved first', 'It also has evidence for preventing future episodes', 'It has more dose forms'], a: 2, why: 'The ranking considers all phases of illness, because acute treatment usually becomes maintenance treatment.', p: '99–100' },
  { id: 'q5', q: 'An RCT has 18 patients in each active arm. What is the highest level it can support by itself?', c: ['Level 1', 'Level 2', 'Level 3', 'Level 4'], a: 2, why: 'A double-blind RCT with 10 to 29 per active arm is level 3.', p: '99' }
 ],
 glossary: [
  ['Hierarchical ranking', 'The order in which first- and second-line treatments should be tried, based on efficacy across all phases, safety, tolerability and switch risk.', '99–100'],
  ['Clinical support', 'The expert panel’s judgement, from clinical experience, about a treatment’s efficacy, safety and tolerability.', '99'],
  ['Treatment-emergent switch', 'A swing into mania or hypomania, or into depression, that appears during treatment.', '99'],
  ['Adjunctive', 'Used only together with another evidence-based treatment.', '99'],
  ['Divalproex', 'In this guideline, covers valproate, valpromide, valproic acid and divalproex sodium.', '101'],
  ['Recurrence', 'A mania or depression that re-emerges, whether from the same episode or a new one.', '101'],
  ['Maintenance', 'Prophylactic treatment after an acute manic or depressive episode has stabilized.', '101'],
  ['Conventional antipsychotics', 'First-generation antipsychotics with high affinity for D2 receptors.', '101'],
  ['Atypical antipsychotics', 'Second-generation antipsychotics that act on D2 and 5-HT2 receptors, including partial agonists at D2/D3.', '101']
 ]
});
