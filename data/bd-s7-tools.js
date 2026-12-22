/* Bipolar 2018, Section 7: treatment lines for youth and older adults, cases, traps, patient-fit, why cards, numbers and disagreements.
   Loaded after bd-learn, bd-extras, bd-tables and bd-tools, and adds to them. line 9 = considered, but the article gives no line. */
(function () {
  function add(to, from) { Array.prototype.push.apply(to, from); }
  function T(id, title, src, rows) { CM.tables[id] = { id: id, g: 'bd', s: '7', flat: 1, title: title, src: src, own: {}, cols: [], notes: {}, rows: [], other: rows }; }
  T('ym', 'Youth: acute mania', 'Text, pp. 134–135', [
    { id: 'ym-li', name: 'Lithium', line: 1, lv: 1, d: ['lithium'], p: '134' },
    { id: 'ym-ris', name: 'Risperidone', line: 1, lv: 1, d: ['risperidone'], p: '134', nt: 'May be better than lithium if not obese, or with ADHD' },
    { id: 'ym-ari', name: 'Aripiprazole', line: 1, lv: 2, d: ['aripiprazole'], p: '134' },
    { id: 'ym-asn', name: 'Asenapine', line: 1, lv: 2, d: ['asenapine'], p: '134' },
    { id: 'ym-qtp', name: 'Quetiapine', line: 1, lv: 2, d: ['quetiapine'], p: '134' },
    { id: 'ym-olz', name: 'Olanzapine', line: 2, lv: 2, d: ['olanzapine'], p: '135', nt: 'Held back by safety and tolerability' },
    { id: 'ym-zip', name: 'Ziprasidone', line: 2, lv: 2, d: ['ziprasidone'], p: '135', nt: 'Held back by safety and tolerability' },
    { id: 'ym-qta', name: 'Quetiapine (adjunctive)', line: 2, lv: 3, adj: true, d: ['quetiapine'], p: '135' },
    { id: 'ym-dvp', name: 'Divalproex', line: 3, lv: 4, d: ['divalproex'], p: '135', nt: 'Low response in two trials' },
    { id: 'ym-oxc', name: 'Oxcarbazepine', line: 0, lv: -2, d: ['oxcarbazepine'], p: '135' } ]);
  T('yd', 'Youth: bipolar depression', 'Text and Figure 8, pp. 134–135', [
    { id: 'yd-lur', name: 'Lurasidone', line: 1, lv: 2, d: ['lurasidone'], p: '135', nt: 'Little clinical experience in youth so far' },
    { id: 'yd-li', name: 'Lithium', line: 2, lv: 4, d: ['lithium'], p: '134–135', nt: 'Open-label data only' },
    { id: 'yd-ltg', name: 'Lamotrigine', line: 2, lv: 4, d: ['lamotrigine'], p: '134–135', nt: 'Open-label data only' },
    { id: 'yd-ofc', name: 'Olanzapine-fluoxetine', line: 3, lv: 1, d: ['olanzapine', 'fluoxetine'], p: '135', nt: 'Metabolic concerns, little experience in youth' },
    { id: 'yd-qtp', name: 'Quetiapine', line: 3, lv: -2, d: ['quetiapine'], p: '134–135', nt: 'Negative trials, but recommended because of adult data and experience' },
    { id: 'yd-ad', name: 'Antidepressants, with a mood stabilizer', line: 9, lv: 4, adj: true, nd: 1, d: ['antidepressants'], p: '135', nt: 'With caution' },
    { id: 'yd-oxc', name: 'Oxcarbazepine', line: 0, lv: -2, d: ['oxcarbazepine'], p: '135' } ]);
  T('yt', 'Youth: maintenance', 'Text, p. 135', [
    { id: 'yt-ari', name: 'Aripiprazole', line: 1, lv: 2, d: ['aripiprazole'], p: '135', nt: 'Study lasted 30 weeks' },
    { id: 'yt-li', name: 'Lithium', line: 1, lv: 2, d: ['lithium'], p: '135' },
    { id: 'yt-dvp', name: 'Divalproex', line: 1, lv: 2, d: ['divalproex'], p: '135' },
    { id: 'yt-ltg', name: 'Lamotrigine (adjunctive)', line: 1, lv: 2, adj: true, d: ['lamotrigine'], p: '135', nt: 'May be considered from age 13' },
    { id: 'yt-asn', name: 'Asenapine', line: 3, lv: 4, d: ['asenapine'], p: '135' },
    { id: 'yt-qtp', name: 'Quetiapine', line: 3, lv: 4, d: ['quetiapine'], p: '135', nt: 'Mainly after a good acute response' },
    { id: 'yt-ris', name: 'Risperidone', line: 3, lv: 4, d: ['risperidone'], p: '135', nt: 'Mainly after a good acute response' },
    { id: 'yt-zip', name: 'Ziprasidone', line: 3, lv: 4, d: ['ziprasidone'], p: '135', nt: 'Mainly after a good acute response' } ]);
  T('om', 'Older adults: acute mania', 'Text, p. 137', [
    { id: 'om-li', name: 'Lithium', line: 1, lv: 2, d: ['lithium'], p: '137', nt: 'Start low, for example 150 mg nightly' },
    { id: 'om-dvp', name: 'Divalproex', line: 1, lv: 2, d: ['divalproex'], p: '137' },
    { id: 'om-qtp', name: 'Quetiapine', line: 2, lv: 2, d: ['quetiapine'], p: '137' },
    { id: 'om-asn', name: 'Asenapine', line: 3, lv: 4, d: ['asenapine'], p: '137' },
    { id: 'om-ari', name: 'Aripiprazole', line: 3, lv: 4, d: ['aripiprazole'], p: '137' },
    { id: 'om-ris', name: 'Risperidone', line: 3, lv: 4, d: ['risperidone'], p: '137' },
    { id: 'om-cbz', name: 'Carbamazepine', line: 3, lv: 4, d: ['carbamazepine'], p: '137' },
    { id: 'om-clz', name: 'Clozapine', line: 9, lv: 4, nd: 1, d: ['clozapine'], p: '137', nt: 'For treatment-resistant episodes' },
    { id: 'om-ect', name: 'ECT', line: 9, lv: 4, nd: 1, d: ['ect'], p: '137', nt: 'For treatment-resistant episodes' } ]);
  T('od', 'Older adults: bipolar depression', 'Text, p. 137', [
    { id: 'od-qtp', name: 'Quetiapine', line: 1, lv: 2, d: ['quetiapine'], p: '137', nt: 'From post hoc analyses' },
    { id: 'od-lur', name: 'Lurasidone', line: 1, lv: 2, d: ['lurasidone'], p: '137', nt: 'From post hoc analyses' },
    { id: 'od-dvp', name: 'Divalproex', line: 3, lv: 4, d: ['divalproex'], p: '137' },
    { id: 'od-ari', name: 'Aripiprazole', line: 3, lv: 4, d: ['aripiprazole'], p: '137' },
    { id: 'od-cbz', name: 'Carbamazepine', line: 3, lv: 4, d: ['carbamazepine'], p: '137' },
    { id: 'od-li', name: 'Lithium', line: 9, lv: 4, nd: 1, d: ['lithium'], p: '137', nt: 'May be tried first, to avoid antipsychotic side effects' },
    { id: 'od-ltg', name: 'Lamotrigine', line: 9, lv: 4, nd: 1, d: ['lamotrigine'], p: '137', nt: 'May be tried first, to avoid antipsychotic side effects' },
    { id: 'od-ect', name: 'ECT', line: 9, lv: 4, nd: 1, d: ['ect'], p: '137', nt: 'Resistant illness, suicidality, or poor food or fluid intake' } ]);

  var VPA = 'Health Canada: avoid valproate in girls and in women who could become pregnant unless other treatments fail or are not tolerated.';
  CM.fitYm = [
    { id: 'lean', t: 'Not obese, or has ADHD', fav: ['ym-ris'], say: 'Risperidone may be preferable to lithium.', p: '134' },
    { id: 'fail', t: 'First- and second-line drugs failed or were not tolerated', fav: ['ym-dvp'], say: 'Divalproex may be considered, despite low response rates in two trials.', p: '135' },
    { id: 'child', t: 'Girl or young woman', caut: ['ym-dvp'], say: VPA, p: '131' },
    { id: 'adhd', t: 'ADHD that remains once mood is stable', say: 'Mixed amphetamine salts or methylphenidate may be added in stable or euthymic youth on optimal antimanic medication.', p: '134–135' } ];
  CM.fitYd = [
    { id: 'met', t: 'Overweight, or high metabolic risk', caut: ['yd-ofc'], say: 'Metabolic concerns about olanzapine keep this combination third line. Youth are more prone to metabolic side effects than adults.', p: '134–135' },
    { id: 'ad', t: 'You are considering an antidepressant', say: 'Use it with caution and only together with a mood stabilizer. Tell the family about switching and watch for it.', p: '134–135' },
    { id: 'psy', t: 'MDD so far, with family history, early onset or psychosis', say: 'These are the strongest predictors of later bipolar disorder. Be careful with antidepressants and stimulants.', p: '134' } ];
  CM.fitYt = [
    { id: 'a13', t: 'Aged 13 or over', fav: ['yt-ltg'], say: 'Adjunctive lamotrigine may be considered.', p: '135' },
    { id: 'resp', t: 'Responded to quetiapine, risperidone or ziprasidone in the acute phase', fav: ['yt-qtp', 'yt-ris', 'yt-zip'], say: 'Staying on the drug that worked is an option, although third line.', p: '135' },
    { id: 'comb', t: 'Stable on lithium + divalproex', say: 'Few patients stayed well after stepping down to either drug alone. Most responded again when the combination was restarted.', p: '135' },
    { id: 'child', t: 'Girl or young woman', caut: ['yt-dvp'], say: VPA, p: '131' } ];
  CM.fitOm = [
    { id: 'dm', t: 'Diabetes or weight gain', caut: ['om-dvp'], say: 'Divalproex has been linked to weight gain and diabetes in this group.', p: '136' },
    { id: 'ddi', t: 'Takes many other medicines', caut: ['om-cbz', 'om-li'], say: 'Carbamazepine lowers the levels of other drugs. NSAIDs, ACE inhibitors, ARBs and thiazides call for a lithium level 5 to 7 days after any change.', p: '136' },
    { id: 'dem', t: 'Dementia', caut: ['om-qtp', 'om-asn', 'om-ari', 'om-ris', 'om-clz'], say: 'Antipsychotics are linked to higher mortality in dementia. How this applies in bipolar disorder is unclear.', p: '136' },
    { id: 'res', t: 'Treatment-resistant episode', fav: ['om-clz', 'om-ect'], say: 'Consider clozapine or ECT.', p: '137' } ];
  CM.fitOd = [
    { id: 'se', t: 'You are worried about antipsychotic side effects', fav: ['od-li', 'od-ltg'], caut: ['od-qtp', 'od-lur', 'od-ari'], say: 'Clinicians may try lithium or lamotrigine first, based on adult efficacy.', p: '137' },
    { id: 'ect', t: 'Suicidal, not eating or drinking enough, or treatment-resistant', fav: ['od-ect'], say: 'ECT is an important option.', p: '137' },
    { id: 'dem', t: 'Dementia', caut: ['od-qtp', 'od-lur', 'od-ari'], say: 'Antipsychotics are linked to higher mortality in dementia. How this applies in bipolar disorder is unclear.', p: '136' },
    { id: 'ad', t: 'You are considering an antidepressant', say: 'Not studied in older adults with bipolar disorder. An SSRI or bupropion with a mood stabilizer may help selected patients when better-supported options fail. Check interactions.', p: '137' } ];

  add(CM.ladder, [
    { id: 'sp1', s: '7', title: 'A baby next year', stem: 'Andrea, 30, has bipolar I disorder and has been well on divalproex for 3 years. She takes an oral contraceptive. She wants to try for a baby in about 9 months.', steps: [
      { q: 'What do you tell her about divalproex?', o: [ ['Plan a switch to an alternative before she conceives', 2, 'Every effort should be made to switch from valproate before conception.'], ['Continue it and add folic acid 5 mg', 0, 'There is not enough evidence that folic acid prevents spina bifida from anticonvulsants.'], ['Stop it today, with nothing in its place', 0, 'She would lose protection, and abrupt stopping brings early relapse.'], ['Stop it once the test is positive', 0, 'The fetus would already be exposed.'] ], p: '131–132' },
      { q: 'You discuss lamotrigine as one option. What interaction must you mention?', o: [ ['Her oral contraceptive can lower lamotrigine levels', 2, 'The interaction runs both ways: lamotrigine can also affect the contraceptive.'], ['There is none', 0, 'Several anticonvulsants interact with oral contraceptives.'], ['Lamotrigine makes the pill toxic', 0, 'The concern is weaker effect, not toxicity.'] ], p: '131' },
      { q: 'Months later she is pregnant and taking lithium. It is week 9. What do you arrange?', o: [ ['Fetal ultrasound and joint care with obstetrics', 2, 'Suggested when lithium is used in the first trimester, along with close liaison.'], ['Stop lithium at once', 0, 'Abrupt stopping led to recurrence after a median of 2 weeks. Weigh the risks with her first.'], ['Nothing different from before', 0, 'Pregnancy needs close monitoring.'] ], p: '131–132' },
      { q: 'She gives birth and stays well. What now?', o: [ ['Keep or optimize maintenance, protect her sleep and watch closely', 2, 'The postpartum period is high risk. Sleep loss from night feeds adds to it.'], ['Stop medication, because pregnancy is over', 0, 'Relapse was 66% in women unmedicated during pregnancy.'], ['Review her in 6 months', 0, 'Close monitoring is needed around delivery.'] ], p: '132' } ] },
    { id: 'sp2', s: '7', title: 'Sad after the baby', stem: 'Joy, 27, has been low, tearful and tired since 10 days after her first delivery. She has never seen a psychiatrist. Her brother takes lithium for bipolar disorder.', steps: [
      { q: 'What comes before treatment?', o: [ ['Screen for bipolar disorder, then interview to confirm or exclude it', 2, 'All women with postpartum depressive symptoms should be screened, for example with the MDQ and EPDS.'], ['Diagnose MDD, because she has never been manic', 0, 'Childbirth can trigger a first high, and she has a family history.'], ['Diagnose bipolar disorder from the family history', 0, 'It raises the risk, but it does not make the diagnosis.'] ], p: '131–132' },
      { q: 'She has never had a high. You and she decide on an antidepressant. What must go with it?', o: [ ['Teaching and close watch for hypomania', 2, 'Family history and early postpartum onset both raise the risk of a switch.'], ['Routine follow-up in 3 months', 0, 'Too late to catch a switch.'], ['A stimulant for tiredness', 0, 'It could trigger mania.'] ], p: '132' },
      { q: 'Two weeks later she sleeps 2 hours, talks nonstop and believes her baby has a sacred mission. What now?', o: [ ['Stop the antidepressant, secure safety for both, and treat as acute mania', 2, 'Follow the usual order for mania. Breastfeeding may not be safe while she is disorganized.'], ['Raise the antidepressant dose', 0, 'Antidepressants are stopped in mania.'], ['Encourage more night feeds', 0, 'Sleep loss makes this worse, and she may not be able to feed safely.'] ], p: '110, 132' } ] },
    { id: 'sp3', s: '7', title: 'The boy who stopped sleeping', stem: 'Enzo, 14, has had ADHD since age 6. For 8 days he has been elated, sleeping 4 hours without feeling tired, planning a world tour and far more distractible than usual. He is lean and healthy.', steps: [
      { q: 'What supports mania here rather than ADHD alone?', o: [ ['A distinct episode with less need for sleep and symptoms worse than usual', 2, 'Shared symptoms count when they intensify with the mood change.'], ['Distractibility', 0, 'On its own it fits both.'], ['His age', 0, 'Age does not separate the two.'] ], p: '133' },
      { q: 'You diagnose mania. What do you start?', o: [ ['Risperidone', 2, 'First line (level 1). It may be preferable to lithium in youth who are not obese or have ADHD.'], ['Lithium', 1, 'Also first line (level 1), so defensible.'], ['Divalproex', 0, 'Third line for mania in youth.'], ['Oxcarbazepine', 0, 'Not recommended (level 2 negative).'] ], p: '134–135' },
      { q: 'He recovers and is stable on optimal treatment, but ADHD still disrupts school. What now?', o: [ ['Add methylphenidate and keep the antimanic drug', 2, 'Supported at level 3 in stable or euthymic youth.'], ['Add atomoxetine', 1, 'It may help (level 4), but it could trigger mania and the authors want trials first.'], ['Replace the antimanic drug with methylphenidate', 0, 'Stimulants belong on top of antimanic treatment.'], ['Leave the ADHD untreated for good', 0, 'ADHD may need its own treatment.'] ], p: '134–135' } ] },
    { id: 'sp4', s: '7', title: 'First high at 71', stem: 'Mang Ernesto, 71, became irritable, overactive and sleepless over 5 days. He has never had a mood episode. He has hypertension treated with an ACE inhibitor, and takes ibuprofen for his knees. His eGFR is normal for his age.', steps: [
      { q: 'What do you add to the usual work-up?', o: [ ['Full physical and neurological examination, and neuroimaging', 2, 'Abrupt late onset is a reason for imaging. Late onset is often linked to physical illness.'], ['Genetic testing', 0, 'Not part of this work-up.'], ['Nothing, because the picture is clear', 0, 'A first episode at 71 needs a search for a cause.'] ], p: '136' },
      { q: 'No cause is found, and bipolar disorder is diagnosed. Which is first line for his age?', o: [ ['Divalproex', 2, 'First line (level 2). It avoids lithium’s interaction with his ACE inhibitor and ibuprofen.'], ['Lithium', 1, 'Also first line (level 2), but both of his medicines raise lithium risk.'], ['Risperidone', 0, 'Third line in older adults (level 4).'], ['Clozapine', 0, 'Kept for resistant episodes.'] ], p: '136–137, 144' },
      { q: 'His family asks for lithium, because it helped his sister. You agree. How do you start?', o: [ ['About 150 mg at night, stop ibuprofen if possible, and check the level 5 to 7 days after changes', 2, 'Start low, aim for the low end of the range first, and check after every change.'], ['900 mg a day, then a level in 6 months', 0, 'Too much, and checked too late.'], ['Adult doses, because older adults need the same', 0, 'Older adults generally recover on lower doses.'] ], p: '136' } ] },
    { id: 'sp5', s: '7', title: 'More than one problem', stem: 'Leo, 38, has bipolar I disorder. He is manic, drinks a bottle of rum a day and has had panic attacks for years. He takes venlafaxine from another clinic.', steps: [
      { q: 'What do you treat first?', o: [ ['The mania, while planning for his drinking', 2, 'The most dangerous problem comes first. Substance use is treated at the same time or soon after.'], ['The panic attacks', 0, 'Anxiety follows mood stabilization.'], ['The drinking, and mania only once he is abstinent', 0, 'Substance use should not delay treatment of bipolar disorder.'] ], p: '137–138' },
      { q: 'Venlafaxine has been stopped. Which treatment also has the best evidence for alcohol use?', o: [ ['Lithium + divalproex, after electrolytes, liver tests and lipase', 2, 'The only option with level 2 evidence for comorbid alcohol use disorder. In mania it is second line, so weigh both aims.'], ['Quetiapine, for his drinking', 1, 'First line for mania, but not recommended for alcohol use disorder.'], ['Acamprosate alone', 0, 'It does not treat mania, and its small trial was negative on drinking.'] ], p: '111, 138' },
      { q: 'Months later he is stable and sober, but still has panic attacks. What do you offer first?', o: [ ['CBT, with an add-on such as quetiapine if needed', 2, 'CBT is a first-line treatment for anxiety, and quetiapine has level 2 evidence.'], ['Venlafaxine again', 0, 'SNRIs switch patients more often.'], ['Long-term lorazepam', 0, 'Only short-term use may be appropriate, and he has a substance use disorder.'] ], p: '139' } ] }
  ]);

  add(CM.traps, [
    ['sp-fol', 'High-dose folic acid is proven to prevent spina bifida caused by divalproex.', false, 'There is not enough evidence for this. Avoid divalproex in pregnancy instead.', '131–132', '7'],
    ['sp-ocp', 'Oral contraceptives can lower lamotrigine levels.', true, 'And several anticonvulsants, lamotrigine included, can affect the contraceptive.', '131', '7'],
    ['sp-prot', 'You can count on pregnancy to protect women with bipolar disorder from relapse.', false, 'In one tertiary centre, 85% relapsed after stopping a mood stabilizer, and 37% despite continuing. Studies in primary care and obstetric clinics found lower rates.', '131', '7'],
    ['sp-tap', 'Stopping a mood stabilizer gradually rather than abruptly delays relapse in pregnancy.', true, 'The median was 22 weeks after a taper, and 2 weeks after an abrupt stop.', '131', '7'],
    ['sp-up', 'Drug doses usually need to be lowered in late pregnancy.', false, 'They may need to go up, because plasma volume and clearance increase.', '132', '7'],
    ['sp-fda', 'The FDA still uses the letters A, B, C, D and X.', false, 'Written summaries (PLLR) replaced them in 2015.', '130–132', '7'],
    ['sp-meno', 'Manic episodes increase during the menopause transition.', false, 'Depressive episodes increase, not manic ones.', '133', '7'],
    ['sp-pmdd', 'PMDD can be diagnosed during a depressive episode in bipolar disorder.', false, 'Diagnose it in euthymia, after at least 2 months of daily charting.', '133', '7'],
    ['sp-irr', 'Severe chronic irritability is enough to diagnose bipolar disorder in a child.', false, 'It is nonspecific. Look for distinct episodes.', '133–134', '7'],
    ['sp-crit', 'Children need a different set of symptoms from adults to be diagnosed with bipolar disorder.', false, 'The same symptoms apply.', '133', '7'],
    ['sp-olz', 'Olanzapine is second line for mania in youth.', true, 'Safety and tolerability hold it back, as in adults.', '135', '7'],
    ['sp-dvp', 'Divalproex is first line for acute mania in youth.', false, 'Third line for mania, after low response rates in two trials. It is first line for maintenance.', '135', '7'],
    ['sp-qtp', 'Quetiapine is first line for bipolar depression in youth, as in adults.', false, 'Third line: its two trials in youth were negative. Lurasidone is first line.', '135', '7'],
    ['sp-ltg', 'Adjunctive lamotrigine may be considered for maintenance from age 13.', true, 'Level 2.', '135', '7'],
    ['sp-adh', 'ADHD usually clears up once a young person’s mood is stable.', false, 'It often does not improve with mood stabilization, and may need its own treatment.', '134', '7'],
    ['sp-late', 'Most older adults with bipolar disorder fell ill after age 60.', false, '90 to 95% had their first episode before 50.', '136', '7'],
    ['sp-risold', 'Risperidone is third line for mania in older adults.', true, 'Level 4. In younger adults it is first line.', '137', '7'],
    ['sp-ari', 'Aripiprazole is first line for mania in both youth and older adults.', false, 'First line in youth, third line in older adults.', '134, 137', '7'],
    ['sp-abst', 'Wait for abstinence before treating bipolar disorder in a patient who uses drugs.', false, 'The article advises treating both together, and never waiting for abstinence.', '137–138', '7'],
    ['sp-alcq', 'Quetiapine reduces drinking in patients with bipolar disorder.', false, 'Not recommended for alcohol use disorder (level 1 negative).', '138', '7'],
    ['sp-pre', 'Pregabalin has been tested for anxiety in bipolar disorder and shown to work.', false, 'It works in primary GAD and does not destabilize mood, but it has not been tested in bipolar disorder.', '139', '7'],
    ['sp-bzd', 'Lorazepam and clonazepam can trigger mania.', false, 'They do not cause mood instability. The concerns are dependence and misuse.', '139', '7'],
    ['sp-ocd', 'Most patients with bipolar disorder and OCD need an antidepressant.', false, 'Treating bipolar disorder may be enough for most.', '140', '7'],
    ['sp-mph', 'Methylphenidate alone is safe in adults with bipolar disorder and ADHD.', false, 'Alone it raised the risk of mania. With a mood stabilizer the risk fell.', '140', '7'],
    ['sp-bmi', 'A patient with a normal BMI does not need metabolic checks.', false, 'Metabolic problems can occur at any weight.', '141', '7'],
    ['sp-can', 'Lithium was linked to a higher risk of cancer.', false, 'It was linked to a lower risk than anticonvulsants, with no effect on genitourinary cancer in a later study.', '142', '7']
  ]);

  add(CM.why, [
    { id: 'sp-taper', s: '7', t: 'Why not simply stop everything when a patient becomes pregnant?', a: ['In one tertiary centre, **85%** of women who stopped a mood stabilizer had an episode during pregnancy, against 37% of those who continued. After an abrupt stop, the median time to recurrence was 2 weeks.', 'So both choices carry risk. The guideline asks for an individual decision, ideally made **before** conception, with one drug at the lowest effective dose if she needs treatment.'], take: 'No treatment is also a risk.', p: '131–132' },
    { id: 'sp-vpa', s: '7', t: 'Why is divalproex singled out in pregnancy?', a: ['It combines three harms: neural tube defects in up to **5%**, other malformations that are even more common, and developmental delay with a loss of about **9 IQ points** at age 3.', 'Folic acid has not been shown to prevent spina bifida caused by anticonvulsants.'], take: 'Plan the switch before conception.', p: '131–132' },
    { id: 'sp-ydvp', s: '7', t: 'Why is divalproex third line for mania in youth but first line for maintenance?', a: ['In mania, two trials in youth showed **low response rates**, so it rests on adult experience and open-label studies (level 4).', 'In maintenance it was tested against lithium for 18 months, and both are rated level 2. The trial was small, with 30 participants.'], take: 'Lines belong to a phase and an age group, not to a drug.', p: '135', infer: true },
    { id: 'sp-yqtp', s: '7', t: 'Why is quetiapine recommended for youth depression after two negative trials?', a: ['One trial had only 32 participants, and 67% responded to placebo. The other used 150 to 300 mg/day, with a 55% placebo response. The authors argue that these may be **failed** trials rather than truly negative ones.', 'Adult evidence and clinical experience are strong enough for third line, but not higher.'], take: 'A failed trial is not the same as a negative one.', p: '134–135' },
    { id: 'sp-yli', s: '7', t: 'Why are lithium and lamotrigine second line in youth with only level 4 evidence?', a: ['By evidence alone they would be third line. The authors moved them up because of **clinical experience**, good tolerability and adult evidence.', 'The better-studied alternatives have problems: olanzapine-fluoxetine has metabolic risk, and quetiapine’s trials were negative.'], take: 'Where trials are few, experience and tolerability weigh more.', p: '134–135' },
    { id: 'sp-old', s: '7', t: 'Why do most atypicals drop to third line for mania in older adults?', a: ['The line depends on evidence **in that age group**. Only one trial has studied older adults alone, and it compared lithium with divalproex. Quetiapine has level 2 data; the others have level 4.', 'Side effects also weigh more: motor effects, sedation, and metabolic and cognitive effects.'], take: 'Good evidence in adults does not transfer at full value.', p: '136–137', infer: true },
    { id: 'sp-alc', s: '7', t: 'Why is quetiapine not recommended for alcohol use when it works for bipolar disorder?', a: ['Added to other treatment, it did not beat placebo on drinks per day or other alcohol measures (level 1 negative).', 'You may still choose it for mood. Just do not expect it to reduce drinking. **Lithium + divalproex** has the best evidence there.'], take: 'Ask which problem the drug is meant to treat.', p: '138' },
    { id: 'sp-anx', s: '7', t: 'Why not treat comorbid anxiety as you would primary anxiety?', a: ['SSRIs and SNRIs work in primary anxiety, but no large trial has tested them for anxiety in bipolar disorder, and they can destabilize mood.', 'So the order is mood first, then CBT and options that do not switch patients. If an antidepressant is needed, use an SSRI with antimanic cover.'], take: 'Stabilize first, then treat what remains.', p: '139' }
  ]);

  CM.checks['bd/7'] = { ppre: ['precon', 'fert', 'taper'], pcon: ['ocp', 'vpa', 'fol'], pscr: ['scr'], prel: ['rel', 'abrupt'], pmed: ['dvpp', 'liu', 'dose'], ptab: ['fda', 'l4'], ppost: ['pp', 'ppad'], pbf: ['bf', 'bfn'], pmens: ['pmdd', 'meno'], ydx: ['yons', 'dmdd'], ytab: ['ysl', 'yirr', 'yadhd'], ysw: ['yconv'], ymania: ['ym1', 'yris', 'ym2'], ydep: ['yd1', 'yd2', 'yqtp'], ymaint: ['yt1', 'ydvp'], yco: ['ystim'], olook: ['olate', 'ocog'], omed: ['oimg'], odose: ['ostart', 'omon'], orx: ['om1', 'od1', 'oect'], cprin: ['cfirst'], csud: ['sudw', 'alc', 'alcq'], canx: ['anxq', 'anxad'], cocd: ['ocd'], cpd: ['pd'], cadhd: ['adhd'], cmet: ['met', 'bari'], coth: ['str'] };
  CM.two['bd/7'] = [1, 2, 7, 12, 15];

  CM.next.ym = { opts: [
    { id: 'new', t: 'Not treated yet', step: 'First line, not ranked', first: 'Confirm a distinct episode. Assess suicide risk, metabolic risk and comorbidity.', say: ['Risperidone may be preferable to lithium if the patient is not obese or has ADHD.'], l: 1, p: '133–134' },
    { id: 'one', t: 'First-line treatment failed or was not tolerated', step: 'Second line, not ranked', say: ['The article gives no step list for youth. Olanzapine and ziprasidone are held back by safety and tolerability.'], l: 2, p: '135' },
    { id: 'many', t: 'First- and second-line treatments have failed', step: 'Third line', say: ['Avoid divalproex in girls and young women unless other treatments fail or are not tolerated.'], l: 3, p: '131, 135' } ] };
  CM.next.yd = { opts: [
    { id: 'new', t: 'Not treated yet', step: 'First line', first: 'Assess suicide risk. Ask about past highs and family history.', say: ['Lurasidone is the only first-line option.'], l: 1, p: '134–135' },
    { id: 'one', t: 'Lurasidone failed or does not suit the patient', step: 'Second line, not ranked', say: ['Both rest on open-label data, adult evidence and experience.'], l: 2, p: '134–135' },
    { id: 'many', t: 'First- and second-line treatments have failed', step: 'Third line, not ranked', say: ['Any antidepressant goes with a mood stabilizer, and with caution.'], l: 3, p: '134–135' } ] };
  CM.next.yt = { opts: [
    { id: 'rec', t: 'Recovered on a drug', step: 'Let the acute response guide you', say: ['Quetiapine, risperidone and ziprasidone (third line) suit mainly those who responded to them acutely.', 'If a combination brought remission, stepping down to lithium or divalproex alone often failed.'], p: '135' },
    { id: 'new', t: 'Needs maintenance, with no acute response to guide you', step: 'First line, not ranked', say: ['Adjunctive lamotrigine may be considered only from age 13.', 'Avoid divalproex in girls and young women unless other treatments fail or are not tolerated.'], l: 1, p: '131, 135' },
    { id: 'many', t: 'First-line treatments have not worked', step: 'Third line: there is no second line', say: ['No other treatment has level 3 evidence or better.'], l: 3, p: '135' } ] };
  CM.next.om = { opts: [
    { id: 'new', t: 'Not treated yet', step: 'First line, not ranked', first: 'Full physical and neurological examination, laboratory tests, and imaging if indicated.', say: ['Start low and go slow. Check interactions.'], l: 1, p: '136–137' },
    { id: 'one', t: 'Lithium or divalproex failed or does not suit the patient', step: 'Second line', say: ['Antipsychotic doses may need to be lower.'], l: 2, p: '136–137' },
    { id: 'many', t: 'First- and second-line treatments have failed', step: 'Third line, not ranked', say: ['For treatment-resistant episodes, also consider clozapine or ECT (both level 4).'], l: 3, p: '137' } ] };
  CM.next.od = { opts: [
    { id: 'new', t: 'Not treated yet', step: 'First line, not ranked', first: 'Assess suicide risk, and food and fluid intake.', say: ['If antipsychotic side effects worry you, lithium or lamotrigine may be tried first (level 4).'], l: 1, p: '137' },
    { id: 'many', t: 'First-line treatments have not worked', step: 'Third line: no second line is listed', say: ['Lithium and lamotrigine are also options, although the article gives them no line.', 'ECT is important in resistant illness.', 'An SSRI or bupropion with a mood stabilizer may help selected patients.'], l: 3, p: '137' },
    { id: 'fast', t: 'Suicidal, or not eating or drinking enough', step: 'Out of the usual order', first: 'Settle safety and medical needs.', say: ['Consider ECT (level 4).'], p: '137' } ] };
  CM.watch.ym = [['Look for a distinct episode. Chronic irritability is not enough.', '133–134'], ['Weigh the patient and check metabolic risk: youth are more prone to these side effects.', '134'], ['Divalproex is only third line here.', '135'], ['Oxcarbazepine is not recommended.', '135']];
  CM.watch.yd = [['Never an antidepressant without a mood stabilizer.', '135'], ['Tell the family about the risk of switching.', '134'], ['Quetiapine’s two trials in youth were negative.', '135']];
  CM.watch.yt = [['Stepping down from a combination often fails.', '135'], ['Adjunctive lamotrigine only from age 13.', '135'], ['Avoid divalproex in girls and young women unless other treatments fail.', '131']];
  CM.watch.om = [['Late or abrupt onset: look for a physical or neurological cause.', '136'], ['Start lithium low, for example 150 mg nightly.', '136'], ['Lithium level 5 to 7 days after a change in lithium, NSAID, ACE inhibitor, ARB or thiazide.', '136'], ['Level and kidney function at least every 3 to 6 months.', '136'], ['Antipsychotics raise mortality concerns in dementia.', '136']];
  CM.watch.od = [['No trial has been done in older adults alone.', '137'], ['Lithium or lamotrigine may come first if antipsychotic side effects are a worry.', '137'], ['Consider ECT if the patient is suicidal or not eating or drinking.', '137'], ['Limit anticholinergic load.', '136']];

  add(CM.numbers, CM.from('bd', [
    ['Pregnancy', 'Counselling before a planned pregnancy', 'At least 3 months', '130–131', ['At least 1 week', 'At least 2 weeks', 'At least 2 years']],
    ['Pregnancy', 'Stability needed before tapering medication for a pregnancy', 'At least 4 to 6 months', '131', ['At least 2 weeks', 'At least 1 month', 'At least 5 years']],
    ['Pregnancy', 'Mood episode in pregnancy after stopping a mood stabilizer', '85%', '131', ['10%', '37%', '50%']],
    ['Pregnancy', 'Mood episode in pregnancy while on a mood stabilizer', '37%', '131', ['5%', '66%', '85%']],
    ['Pregnancy', 'Neural tube defects with divalproex', 'Up to 5%', '132', ['Up to 0.05%', 'Up to 25%', 'Up to 50%']],
    ['Pregnancy', 'Average IQ loss at age 3 after divalproex exposure', '9 points', '132', ['1 point', '25 points', '40 points']],
    ['Pregnancy', 'Postpartum episode if unmedicated in pregnancy', '66%', '132', ['5%', '23%', '95%']],
    ['Pregnancy', 'Postpartum episode if treated in pregnancy', '23%', '132', ['1%', '66%', '85%']],
    ['Pregnancy', 'Symptom charting needed to diagnose PMDD', 'At least 2 months', '133', ['At least 1 week', 'At least 6 months', 'At least 1 year']],
    ['Youth', 'Young people with MDD who later develop bipolar disorder', '28%', '134', ['3%', '55%', '80%']],
    ['Youth', 'Other manic symptoms needed when the mood is irritable', 'At least 4', '133', ['At least 1', 'At least 2', 'At least 7']],
    ['Youth', 'Youngest age for adjunctive lamotrigine in maintenance', '13', '135', ['6', '10', '18']],
    ['Older adults', 'Older patients whose first episode came before 50', '90 to 95%', '136', ['10 to 15%', '40 to 50%', '60 to 65%']],
    ['Older adults', 'Older patients with significant cognitive deficits', 'More than 30%', '136', ['Less than 1%', 'About 5%', 'More than 90%']],
    ['Older adults', 'Lithium level after a change in lithium, NSAID, ACE inhibitor, ARB or thiazide', '5 to 7 days', '136', ['12 hours', '4 to 6 weeks', '3 to 6 months']],
    ['Older adults', 'Suggested low starting dose of lithium', '150 mg nightly', '136', ['25 mg nightly', '600 mg nightly', '900 mg nightly']],
    ['Comorbidity', 'Substance use disorder in clinic patients', 'About 45%', '137', ['About 5%', 'About 15%', 'About 90%']],
    ['Comorbidity', 'Anxiety disorders in clinic patients', '24 to 56%', '139', ['1 to 5%', '8 to 12%', '80 to 90%']],
    ['Comorbidity', 'Any personality disorder', '42%', '140', ['4%', '16%', '85%']],
    ['Comorbidity', 'OCD in bipolar disorder', '10 to 20%', '139', ['1 to 2%', '40 to 50%', '70 to 80%']],
    ['Comorbidity', 'Metabolic syndrome', '20 to 65%', '141', ['1 to 5%', '5 to 10%', '80 to 95%']],
    ['Comorbidity', 'BMI for bariatric surgery without weight-related illness', 'At least 30', '141', ['At least 25', 'At least 27', 'At least 40']]
  ]));
  add(CM.clash, [
    ['7', 'Folic acid with anticonvulsants', 'Text p. 131: not enough evidence that it prevents spina bifida from anticonvulsants, even at high doses', 'Text p. 132: high-dose folic acid (5 mg/day) is recommended', 'Shows both. The recommendation is for pregnancy in general, not proof of protection.'],
    ['7', 'Olanzapine-fluoxetine in youth depression', 'Text p. 135: level 1, from one trial', 'Table 1 (p. 99): level 1 needs replicated trials or a meta-analysis', 'Keeps the published level 1.'],
    ['7', 'Oxcarbazepine in youth depression', 'Text p. 135: “not recommended” in bipolar depression', 'It cites the same trial as the mania recommendation on that page', 'Shows it in both lists, as published.'],
    ['7', 'When to treat a substance use disorder', 'Text p. 137: at the same time or in sequence, depending on severity', 'Text p. 138: treat both simultaneously', 'Teaches treating both together, and names the first version under what to treat first.'],
    ['7', 'Atomoxetine for comorbid ADHD', 'Text p. 135: wait for trials before recommending it in youth', 'Text p. 140: listed among effective add-ons in adults (level 4)', 'Shows each for its own age group.']
  ]);

  CM.contrast.agem = [
    ['Divalproex', 'First line', 'Third line', 'First line', '111, 135, 137', 'sp-ydvp'],
    ['Risperidone', 'First line', 'First line; may suit ADHD', 'Third line', '111, 134, 137', 'sp-old'],
    ['Aripiprazole', 'First line', 'First line', 'Third line', '111, 134, 137', 'sp-old'],
    ['Quetiapine', 'First line', 'First line', 'Second line', '111, 134, 137', ''],
    ['Olanzapine', 'Second line', 'Second line', 'Not listed', '111, 135, 137', '']
  ];
  CM.contrast.aged = [
    ['Quetiapine', 'First line', 'Third line (negative trials)', 'First line', '116, 135, 137', 'sp-yqtp'],
    ['Lurasidone', 'First line', 'The only first line', 'First line', '116, 135, 137', ''],
    ['Lithium', 'First line', 'Second line', 'May be tried first; no line given', '116, 135, 137', 'sp-yli'],
    ['Lamotrigine', 'First line', 'Second line', 'May be tried first; no line given', '116, 135, 137', 'sp-yli'],
    ['Olanzapine-fluoxetine', 'Second line', 'Third line', 'Not listed', '116, 135, 137', '']
  ];
  CM.contrast.aget = [
    ['Quetiapine', 'First line', 'Third line', '123, 135', ''],
    ['Asenapine', 'First line', 'Third line', '123, 135', ''],
    ['Divalproex', 'First line', 'First line', '123, 135', 'sp-ydvp'],
    ['Lamotrigine', 'First line', 'First line only as an add-on, from age 13', '123, 135', '']
  ];

  /* Look-alikes: ODD and DMDD from Table 22 and p. 134 */
  add(CM.look, [
    { id: 'odd', t: 'Oppositional defiant disorder', s: 'Oppositional defiant disorder', o: 'Irritability and defiance in a child can look like irritable mania or grandiosity.', d: 'Irritability is part of the diagnosis, without distinct, prolonged episodes. The need for sleep does not change, and other manic symptoms do not come and go with it.', ask: ['Is he like this most of the time, or are there weeks that are clearly different?', 'When he is at his worst, does he sleep less and still have energy?'], co: 1, p: '133' },
    { id: 'dmdd', t: 'Disruptive mood dysregulation disorder', s: 'DMDD', o: 'Severe outbursts and irritability.', d: 'Irritability is chronic. Mania comes in episodes. In DSM-5, bipolar disorder rules out DMDD, although about 25% of adolescents with bipolar disorder show a similar picture.', ask: ['Between outbursts, what is the mood like?', 'Has there ever been a stretch of days with high mood and little sleep?'], p: '133–134' }
  ]);
  add(CM.lookQ, [
    ['A 10-year-old argues with teachers, refuses rules and is touchy most days of the year. He sleeps normally, though he fights bedtime. There are no distinct spells of high mood.', 'odd', ['adhd', 'sub', 'psy'], 'Irritability without distinct episodes, defiance that is not tied to mood, and an unchanged need for sleep.', '133'],
    ['An 11-year-old has been irritable almost all the time for 2 years, with severe rages several times a week. There has never been a period of elation or reduced need for sleep.', 'dmdd', ['med', 'sub', 'cyc'], 'Chronic irritability with outbursts, and no episodes, is not enough for bipolar disorder.', '133–134']
  ]);

  var P = CM.drugPearls;
  function pearl(id, l) { P[id] = (P[id] || []).concat(l); }
  pearl('lithium', [['Older adults: first line for mania. Start low (for example 150 mg nightly), and check the level 5 to 7 days after any change in lithium, NSAIDs, ACE inhibitors, ARBs or thiazides.', '136–137'], ['Older adults, maintenance: level 2 data.', '137'], ['Pregnancy: its risks may have been overestimated. Arrange a fetal ultrasound if used in the first trimester.', '132']]);
  pearl('divalproex', [['Avoid in pregnancy: neural tube defects in up to 5%, other malformations, and developmental delay.', '132'], ['Older adults, maintenance: level 3 data.', '137']]);
  pearl('lamotrigine', [['Oral contraceptives can lower its level, and folic acid may weaken it.', '131–132'], ['Older adults, maintenance: level 2 data.', '137']]);
  pearl('quetiapine', [['Postpartum bipolar depression: level 4 evidence.', '132']]);
  pearl('risperidone', [['Raises prolactin, which can reduce fertility. It may need to be stopped before conception.', '131']]);
  pearl('lorazepam', [['Does not cause mood instability. For comorbid anxiety, only short-term use may be appropriate.', '139']]);
  pearl('clonazepam', [['Does not provoke mood instability. It eases anxiety fast and may help with early warning signs of mania by bringing on sleep.', '139']]);
  Object.keys(P).forEach(function (k) { CM.from('bd', P[k]); });   // all key points so far are from the bipolar guideline
})();
