/* MDD 2023: treatment tables, antidepressant comparison, cases, traps, patient-fit, why cards and look-ups. Loaded after the bipolar tool files and adds to them.
   Levels in Tables 2.4, 3.2, 3.3, 3.6, 3.7, 4.3, 7.2 and 8.1 to 8.3 are printed as symbols and were read from the page images. line 8 = investigational. */
(function () {
  function add(to, from) { Array.prototype.push.apply(to, from); }
  function T(id, s, title, src, rows) { CM.tables[id] = { id: id, g: 'mdd', s: s, flat: 1, title: title, src: src, own: {}, cols: [], notes: {}, rows: [], other: rows }; }
  var N = CM.drugNames, nm = { citalopram: 'Citalopram', fluvoxamine: 'Fluvoxamine', desvenlafaxine: 'Desvenlafaxine', duloxetine: 'Duloxetine', levomilnacipran: 'Levomilnacipran', mirtazapine: 'Mirtazapine', vilazodone: 'Vilazodone', vortioxetine: 'Vortioxetine', mianserin: 'Mianserin', milnacipran: 'Milnacipran', amitriptyline: 'Amitriptyline', clomipramine: 'Clomipramine', desipramine: 'Desipramine', doxepin: 'Doxepin', imipramine: 'Imipramine', nortriptyline: 'Nortriptyline', protriptyline: 'Protriptyline', trimipramine: 'Trimipramine', moclobemide: 'Moclobemide', trazodone: 'Trazodone', dxmbup: 'Dextromethorphan-bupropion', nefazodone: 'Nefazodone', selegiline: 'Selegiline, transdermal', phenelzine: 'Phenelzine', reboxetine: 'Reboxetine', brexpiprazole: 'Brexpiprazole', esketamine: 'Esketamine, intranasal', stimulants: 'Stimulants', tdcs: 'tDCS', vns: 'Vagus nerve stimulation' };
  Object.keys(nm).forEach(function (k) { N[k] = nm[k]; });
  add(CM.ph.unchecked, ['tdcs', 'vns', 'stimulants']);

  /* Table 3.5, p. 658: 1 more favourable, 0 neutral, -1 less favourable. Order: efficacy, acceptability, interactions, discontinuation, sedation, weight, sexual, other */
  CM.compare = { cols: ['Efficacy', 'Acceptability', 'Interactions', 'Stopping', 'Sedation', 'Weight', 'Sexual', 'Other'],
    full: ['Efficacy', 'Acceptability', 'Drug interactions', 'Discontinuation symptoms', 'Sedation', 'Weight gain', 'Sexual side effects', 'Other side effects'],
    rows: [ ['citalopram', 'SSRI', [0, 1, 1, 0, 1, 0, -1, 0], 'Monitoring for QTc prolongation is recommended'], ['escitalopram', 'SSRI', [1, 1, 1, 0, 1, 1, -1, 1]], ['fluoxetine', 'SSRI', [0, 1, -1, 1, 1, 1, -1, 1]], ['fluvoxamine', 'SSRI', [0, 0, -1, 0, 1, 1, -1, 0]], ['paroxetine', 'SSRI', [1, 0, -1, -1, 0, -1, -1, 0]], ['sertraline', 'SSRI', [1, 1, 0, 0, 1, 0, 0, 1]],
      ['desvenlafaxine', 'SNRI', [0, 0, 1, 0, 1, 1, 1, 1]], ['duloxetine', 'SNRI', [0, 0, 0, 0, 1, 0, -1, 0]], ['levomilnacipran', 'SNRI', [0, 0, 1, 0, 1, 1, 0, 0]], ['milnacipran', 'SNRI', [0, 0, 1, 0, 1, 0, 0, 0]], ['venlafaxine', 'SNRI', [1, 0, 0, -1, 1, 0, -1, -1]],
      ['agomelatine', 'Other', [1, 1, 1, 1, 0, 1, 1, 1], 'Monitoring of liver function is recommended'], ['bupropion', 'Other', [1, 0, 0, 1, 1, 1, 1, 1]], ['mianserin', 'Other', [0, 0, 1, 0, -1, 0, 0, 1]], ['mirtazapine', 'Other', [1, 1, 1, 1, -1, -1, 1, 0]], ['vilazodone', 'Other', [0, 0, 1, 0, 1, 1, 1, 1]], ['vortioxetine', 'Other', [1, 1, 1, 1, 1, 1, 1, 0]] ] };

  function a(id, l, dose, cls, x) { x = x || {}; return { id: 'md-' + id, name: (x.nm || N[id]), line: l, lv: x.lv || 1, d: [id], p: '656', nt: dose + '. ' + cls + (x.nt ? '. ' + x.nt : '') }; }
  var NC = 'Not available in Canada';
  T('mad', 'm3', 'MDD: antidepressants', 'Table 3.3, p. 656', [
    a('citalopram', 1, '20–40 mg', 'SSRI'), a('escitalopram', 1, '10–20 mg', 'SSRI'), a('fluoxetine', 1, '20–60 mg', 'SSRI'), a('fluvoxamine', 1, '100–300 mg', 'SSRI'), a('paroxetine', 1, '20–50 mg', 'SSRI'), a('sertraline', 1, '50–200 mg', 'SSRI'),
    a('desvenlafaxine', 1, '50–100 mg', 'SNRI'), a('duloxetine', 1, '60–120 mg', 'SNRI'), a('levomilnacipran', 1, '40–120 mg', 'SNRI'), a('venlafaxine', 1, '75–225 mg', 'SNRI', { nm: 'Venlafaxine XR' }),
    a('bupropion', 1, '150–450 mg', 'NDRI', { nt: 'Divide doses above 300 mg' }), a('mirtazapine', 1, '30–60 mg', 'α2 and 5-HT2 antagonist'), a('vilazodone', 1, '20–40 mg', 'Serotonin reuptake inhibitor, 5-HT1A agonist'), a('vortioxetine', 1, '10–20 mg', 'Serotonin reuptake inhibitor with several receptor actions'),
    a('agomelatine', 1, '25–50 mg', 'Melatonin agonist, 5-HT2 antagonist', { nt: NC }), a('mianserin', 1, '30–90 mg', 'α2 and 5-HT2 antagonist', { nt: NC }), a('milnacipran', 1, '50–200 mg', 'SNRI', { nt: NC }),
    a('amitriptyline', 2, '75–300 mg', 'Tricyclic'), a('clomipramine', 2, '150–300 mg', 'Tricyclic'), a('desipramine', 2, '100–300 mg', 'Tricyclic'), a('doxepin', 2, '75–300 mg', 'Tricyclic'), a('imipramine', 2, '75–300 mg', 'Tricyclic'), a('nortriptyline', 2, '75–150 mg', 'Tricyclic'), a('protriptyline', 2, '30–60 mg', 'Tricyclic'), a('trimipramine', 2, '75–300 mg', 'Tricyclic'),
    a('moclobemide', 2, '150–450 mg', 'Reversible MAO-A inhibitor', { nt: 'At 600 mg, MAOI drug and food restrictions apply' }), a('trazodone', 2, '150–400 mg', 'Serotonin reuptake inhibitor, 5-HT2 antagonist'), a('quetiapine', 2, '150–300 mg', 'Atypical antipsychotic', { nt: 'Used alone' }),
    a('dxmbup', 2, '45/105 to 90/210 mg', 'NMDA antagonist with NDRI', { lv: 2, nt: NC }), a('nefazodone', 2, '300–600 mg', 'Serotonin reuptake inhibitor, 5-HT2 antagonist', { nt: NC }), a('selegiline', 2, '6–12 mg', 'MAO-B inhibitor', { lv: 2, nt: NC }),
    a('phenelzine', 3, '45–90 mg', 'MAOI'), a('tranylcypromine', 3, '30–60 mg', 'MAOI'), a('reboxetine', 3, '8–12 mg', 'Norepinephrine reuptake inhibitor', { nt: NC }) ]);

  function th(id, name, l, lv, nt) { return { id: 'mt-' + id, name: name, line: l, lv: lv, ph: '', d: [], p: '655', nt: nt }; }
  T('mth', 'm3', 'MDD: psychotherapy', 'Table 3.2, p. 655', [
    th('cbt', 'Cognitive-behavioural therapy (CBT)', 1, 1, 'One to one, group, phone or online'), th('ipt', 'Interpersonal therapy (IPT)', 1, 1), th('ba', 'Behavioural activation (BA)', 1, 1),
    th('cbasp', 'CBASP', 2, 2), th('mbct', 'Mindfulness-based cognitive therapy (MBCT)', 2, 2), th('pst', 'Problem-solving therapy', 2, 2), th('stpp', 'Short-term psychodynamic therapy', 2, 2), th('td', 'Transdiagnostic treatment of emotional disorders', 2, 2, 'May suit comorbid anxiety'),
    th('act', 'Acceptance and commitment therapy (ACT)', 3, 3), th('pdt', 'Long-term psychodynamic therapy', 3, 3), th('mct', 'Metacognitive therapy', 3, 3), th('mi', 'Motivational interviewing', 3, 4) ]);

  function j(id, name, l, lv, nt, d) { return { id: 'mj-' + id, name: name, line: l, lv: lv, adj: true, d: d || [id], p: '676', nt: nt }; }
  T('madj', 'm7', 'MDD: adjunctive medications', 'Table 7.2, p. 676', [
    j('aripiprazole', 'Aripiprazole', 1, 1, '2–10 mg'), j('brexpiprazole', 'Brexpiprazole', 1, 1, '0.5–2 mg'),
    j('bupropion', 'Bupropion', 2, 1, '150–450 mg'), j('esketamine', 'Esketamine, intranasal', 2, 1, '56–84 mg. After 2 or more failed antidepressants'), j('ketamine', 'Ketamine, IV racemic', 2, 1, '0.5–1.0 mg/kg'), j('olanzapine', 'Olanzapine', 2, 1, '2.5–10 mg. Weight and metabolic effects'), j('quetiapine', 'Quetiapine XR', 2, 1, '150–300 mg. Sedation and metabolic effects'), j('risperidone', 'Risperidone', 2, 1, '1–3 mg. Prolactin, sexual side effects, EPS'), j('lithium', 'Lithium', 2, 1, '600–1200 mg. Level 0.5–0.8 mmol/L'),
    j('cariprazine', 'Cariprazine', 2, 2, '1.5–3 mg'), j('mirtazapine', 'Mirtazapine or mianserin', 2, 2, '30–60 mg or 30–90 mg', ['mirtazapine', 'mianserin']), j('modafinil', 'Modafinil', 2, 2, '100–400 mg'), j('levothyroxine', 'T3 (triiodothyronine)', 2, 2, '25–50 mcg'),
    j('antidepressants', 'Other antidepressants, including tricyclics', 3, 3, 'Dose varies'), j('stimulants', 'Stimulants', 3, 3, 'Dose varies. Early gains may fade'), j('lamotrigine', 'Lamotrigine', 3, 3, '100–300 mg. Titrate slowly'), { id: 'mj-ket2', name: 'Ketamine, not IV (oral, nasal, IM)', line: 3, lv: 3, adj: true, form: 1, d: ['ketamine'], p: '676', nt: 'Protocols vary' }, j('pramipexole', 'Pramipexole', 3, 3, '1–2 mg twice daily'), j('ziprasidone', 'Ziprasidone', 3, 3, '20–80 mg twice daily. Mixed results'),
    { id: 'mj-psy', name: 'Psychedelic-assisted psychotherapy', line: 8, lv: 3, adj: true, nd: 1, ph: '', d: [], p: '676, 678', nt: 'Moderate to high dose with psychotherapy' },
    { id: 'mj-can', name: 'Cannabis', line: 0, lv: null, ph: '', d: [], p: '676, 678', nt: 'No randomized trials, and use is linked to worse depression outcomes' } ]);

  function s(id, name, l, lv, p, nt, d) { return { id: 'ml-' + id, name: name, line: l, lv: lv, ph: '', d: d || [], p: p, nt: nt }; }
  T('mlife', 'm2', 'MDD: lifestyle, complementary and digital', 'Tables 2.4 (p. 652), 3.7 (p. 663) and 4.3 (p. 667)', [
    s('ex', 'Supervised exercise, mild depression', 1, 1, '652', '30–40 minutes, 3–4 times a week, at least 9 weeks'), s('ltw', 'Light therapy, winter depression', 1, 1, '652', '10,000 lux, 30 minutes daily', ['light']), s('sjw', 'St. John’s wort, mild depression', 1, 1, '663', 'Many interactions'), s('icbta', 'Guided internet CBT added on, mild to moderate', 1, 1, '667'), s('icbt', 'Guided internet CBT alone, mild depression', 1, 2, '667'),
    s('ltn', 'Light therapy, mild non-seasonal depression', 2, 2, '652', '', ['light']), s('exa', 'Exercise added on, moderate depression', 2, 2, '652'), s('lta', 'Light therapy added on, moderate non-seasonal depression', 2, 2, '652', '', ['light']), s('sleep', 'Sleep hygiene and CBT-I, added on', 2, 3, '652'), s('acu', 'Acupuncture, mild depression', 2, 2, '663'), s('sjwm', 'St. John’s wort, moderate depression', 2, 2, '663'), s('acua', 'Acupuncture added on, moderate depression', 2, 2, '663'), s('fol', 'L-methylfolate added on, mild to moderate', 2, 2, '663'), s('self', 'Self-directed digital tool added on, with clinician guidance', 2, 3, '667', 'Mild to moderate'), s('iba', 'Guided internet behavioural activation, added on', 2, 3, '667', 'Mild to moderate'),
    s('diet', 'Healthy diet, added on', 3, 3, '652'), s('med', 'Mediterranean diet, added on', 3, 3, '652'), s('wake', 'Sleep deprivation, added on', 3, 3, '652', 'Can trigger hypomania'), s('same', 'SAM-e added on, mild to moderate', 3, 2, '663'), s('dhea', 'DHEA, mild depression', 3, 3, '663'), Object.assign(s('om3', 'Omega-3 fatty acids, mild depression', 3, 3, '663', 'The text shows level 2'), { tx: 2 }), s('herb', 'Saffron, lavender or roseroot, mild depression', 3, 3, '663'), s('selfm', 'Self-directed digital tool alone, mild depression', 3, 3, '667', 'Only if nothing else is available'),
    s('prob', 'Probiotics', -1, null, '652–653', 'Insufficient evidence'), s('bot', 'Chatbots', -1, null, '667–668', 'Insufficient evidence') ]);

  function n(id, name, l, lv, nt, d, x) { return Object.assign({ id: 'mn-' + id, name: name, line: l, lv: lv, d: d || [], ph: '', p: '681', nt: nt }, x || {}); }
  T('mneu', 'm8', 'MDD: neuromodulation', 'Table 8.3, p. 681', [
    n('ects', 'ECT for severe depression', 1, 1, 'Psychosis, catatonia, severe suicidality or physical decline. Maintenance: level 1', ['ect']), n('tms', 'rTMS for TRD', 1, 1, 'Maintenance: level 3', ['rtms']), n('ectd', 'ECT for difficult-to-treat depression', 2, 1, 'Maintenance: level 3', ['ect']),
    n('tdcs', 'tDCS added on, mild to moderate depression', 3, 2, 'Maintenance: level 3', ['tdcs']), n('vns', 'Vagus nerve stimulation for difficult-to-treat depression', 3, 3, 'Maintenance: level 3', ['vns']),
    n('dbs', 'Deep brain stimulation', 8, 3, 'Maintenance: not known', [], { nd: 1 }), n('mst', 'Magnetic seizure therapy', 8, 3, 'Maintenance: not known', [], { nd: 1 }) ]);

  /* Patient-fit. Side-effect features come straight from Table 3.5. */
  function by(i, v) { return CM.compare.rows.filter(function (r) { return r[2][i] === v; }).map(function (r) { return 'md-' + r[0]; }); }
  function cf(id, t, i, say, p) { return { id: id, t: t, fav: by(i, 1), caut: by(i, -1), say: say, p: p }; }
  var FL = CM.compare.rows.map(function (r) { return 'md-' + r[0]; }), TCA = ['amitriptyline', 'clomipramine', 'desipramine', 'doxepin', 'imipramine', 'nortriptyline', 'protriptyline', 'trimipramine'].map(function (d) { return 'md-' + d; });
  CM.fitMad = [
    { id: 'cog', t: 'Trouble concentrating or remembering', fav: ['md-vortioxetine', 'md-bupropion', 'md-duloxetine'], say: 'Vortioxetine is first line for this. Bupropion, duloxetine and SSRIs are second line.', p: '659–660' },
    { id: 'slp', t: 'Poor sleep', fav: ['md-agomelatine', 'md-mirtazapine', 'md-quetiapine', 'md-trazodone'], say: 'Agomelatine is first line for this. Mirtazapine, quetiapine XR and trazodone are second line.', p: '660' },
    { id: 'pain', t: 'Pain', fav: ['md-duloxetine', 'md-desvenlafaxine', 'md-levomilnacipran', 'md-venlafaxine', 'md-milnacipran'], say: 'Duloxetine is first line for this, and other SNRIs are second line. Later in treatment, amitriptyline may suit comorbid pain.', p: '659–660, 675' },
    { id: 'fat', t: 'Fatigue', fav: ['md-bupropion', 'md-duloxetine'], say: 'Bupropion is first line for this. Duloxetine and SSRIs are second line.', p: '660' },
    { id: 'psy', t: 'Psychotic features', say: 'Combine a first-line antidepressant with an atypical antipsychotic. In very severe or life-threatening illness, consider ECT.', p: '654, 660' },
    { id: 'mix', t: 'Mixed features', say: 'First-line antidepressants may be used. Watch for activation, suicidal thoughts and a switch, and involve a psychiatrist. Lurasidone is second line.', p: '659–660' },
    { id: 'anx', t: 'Anxious distress', say: 'Any first-line antidepressant. None is proven better, and response is generally poorer.', p: '659–660' },
    { id: 'you', t: 'Aged 25 or under', fav: ['md-fluoxetine', 'md-agomelatine'], say: 'Fluoxetine or agomelatine may have the better balance. Warn about suicidal thoughts and monitor closely in the first 4 weeks.', p: '659, 661' },
    { id: 'old', t: 'Over 65', fav: ['md-duloxetine', 'md-desvenlafaxine', 'md-levomilnacipran', 'md-venlafaxine', 'md-milnacipran'], say: 'SSRIs may work less well, and SNRIs such as duloxetine may do better. Watch for hyponatraemia, bleeding and falls.', p: '658–659, 662' },
    cf('int', 'Takes several other medicines', 2, 'Fluoxetine and paroxetine block CYP2D6. Fluvoxamine blocks CYP1A2, 2C19 and 3A4.', '658, 662'),
    cf('wt', 'Worried about weight gain', 5, 'From Table 3.5. Mirtazapine and paroxetine do worst.', '658'),
    cf('sex', 'Worried about sexual side effects', 6, 'From Table 3.5. Ask about sexual function before you start.', '658'),
    cf('sed', 'Must stay alert', 4, 'From Table 3.5. Mirtazapine and mianserin are rated less favourable.', '658'),
    cf('miss', 'Often misses doses, or had trouble stopping before', 3, 'Short half-life drugs, above all paroxetine and venlafaxine, bring more discontinuation symptoms.', '658, 672'),
    { id: 'od', t: 'High risk of overdose', caut: TCA, say: 'Prefer an SSRI. Tricyclics can be fatal in overdose.', p: '662' },
    { id: 'liv', t: 'Liver disease', fav: ['md-citalopram', 'md-escitalopram'], caut: ['md-agomelatine', 'md-bupropion', 'md-duloxetine', 'md-nefazodone'], say: 'Check liver function at baseline, then every 6 to 12 months.', p: '662, 670' },
    { id: 'qt', t: 'Heart disease or long QTc', caut: ['md-citalopram'], say: 'Citalopram can prolong QTc, although the clinical risk is low. Consider an ECG. Tricyclics are cardiotoxic in overdose.', p: '648, 658, 662' },
    { id: 'bp', t: 'High blood pressure', caut: ['md-desvenlafaxine', 'md-duloxetine', 'md-levomilnacipran', 'md-venlafaxine', 'md-milnacipran'], say: 'SNRIs can raise blood pressure.', p: '662' } ];
  CM.fitMth = [
    { id: 'anx', t: 'Anxiety as well', fav: ['mt-td', 'mt-cbt'], say: 'Transdiagnostic treatment may be particularly useful. CBT is supported with concurrent anxiety.', p: '659, 664' },
    { id: 'sui', t: 'Suicide attempt in the past 6 months', fav: ['mt-cbt'], say: 'CBT halved further attempts in this group.', p: '655' },
    { id: 'pd', t: 'Personality disorder', fav: ['mt-cbt'], say: 'CBT of 16 to 20 sessions is recommended.', p: '664' },
    { id: 'sud', t: 'Substance use or ADHD', fav: ['mt-cbt'], say: 'CBT is supported with concurrent substance use or ADHD.', p: '664' },
    { id: 'rel', t: 'High risk of relapse', fav: ['mt-cbt', 'mt-mbct', 'mt-ipt', 'mt-cbasp', 'mt-pst'], say: 'These prevent relapse to a similar degree. Add them once medication works, and keep the medication in recurrent, severe illness.', p: '654, 671' },
    { id: 'psy', t: 'Psychotic now', say: 'Leave structured psychotherapy until psychosis settles.', p: '654' } ];
  CM.fitMadj = [
    { id: 'part', t: 'Partial response, first drug well tolerated', fav: ['mj-aripiprazole', 'mj-brexpiprazole'], say: 'This is when to add rather than switch. Start with the first-line add-ons.', p: '675–676' },
    { id: 'none', t: 'No response, or poor tolerability', say: 'Consider switching first.', p: '675' },
    { id: 'fast', t: 'Severe suicidal ideation, needs speed', fav: ['mj-ketamine', 'mj-esketamine'], say: 'Both reduce suicidal ideation quickly. Consider ECT as well.', p: '677, 681' },
    { id: 'met', t: 'Overweight, or high metabolic risk', caut: ['mj-olanzapine', 'mj-quetiapine', 'mj-aripiprazole', 'mj-brexpiprazole', 'mj-mirtazapine'], say: 'Olanzapine and quetiapine XR have metabolic effects. Aripiprazole and brexpiprazole can also cause weight gain, and mirtazapine raises appetite, weight and metabolic risk.', p: '662, 677' },
    { id: 'prl', t: 'Sexual side effects or high prolactin', caut: ['mj-risperidone'], say: 'Risperidone raises prolactin.', p: '677' },
    { id: 'aka', t: 'Akathisia before', caut: ['mj-aripiprazole', 'mj-brexpiprazole'], say: 'Akathisia is common with both.', p: '677' },
    { id: 'cog', t: 'Low energy or poor executive function', fav: ['mj-modafinil'], say: 'Modafinil showed small benefits and improved executive function in one review.', p: '678' },
    { id: 'kid', t: 'Cannot have regular blood tests', caut: ['mj-lithium', 'mj-levothyroxine', 'mj-olanzapine', 'mj-quetiapine', 'mj-aripiprazole', 'mj-brexpiprazole'], say: 'Lithium needs serum levels, and T3 needs thyroid monitoring. Drugs that cause weight gain need glucose and lipids every 6 months.', p: '668, 670, 677–678' },
    { id: 'old', t: 'Older adult', caut: ['mj-aripiprazole', 'mj-brexpiprazole', 'mj-olanzapine', 'mj-quetiapine', 'mj-risperidone', 'mj-cariprazine', 'mj-ziprasidone'], say: 'In studies of other conditions, long-term antipsychotic use at older ages was linked to higher mortality.', p: '677' } ];
  CM.fitMlife = [
    { id: 'win', t: 'Depression every winter', fav: ['ml-ltw'], say: 'Light therapy is first line: 10,000 lux for 30 minutes each morning.', p: '652–653' },
    { id: 'ssri', t: 'Already takes an SSRI or SNRI', caut: ['ml-sjw', 'ml-sjwm'], say: 'St. John’s wort may cause serotonin syndrome with these, and it induces CYP3A4.', p: '663' },
    { id: 'bd', t: 'Possible bipolar disorder', caut: ['ml-wake'], say: 'Overnight sleep deprivation can trigger hypomania.', p: '653' },
    { id: 'ins', t: 'Insomnia', fav: ['ml-sleep'], say: 'Sleep hygiene and CBT-I are second line as add-ons.', p: '652–653' },
    { id: 'far', t: 'No therapist nearby', fav: ['ml-icbt', 'ml-icbta'], say: 'Guided internet CBT is first line in mild depression, and as an add-on up to moderate depression.', p: '666–667' } ];
  CM.fitMneu = [
    { id: 'sev', t: 'Psychosis, catatonia, severe suicidality or physical decline', fav: ['mn-ects'], caut: ['mn-tdcs'], say: 'ECT is first line. tDCS is not supported in severe depression.', p: '680–681' },
    { id: 'work', t: 'Needs to keep working, or fears memory loss', fav: ['mn-tms'], say: 'rTMS needs no anaesthesia, has no cognitive side effects, and lets the patient keep working.', p: '679, 681' },
    { id: 'prev', t: 'Did well on ECT before', fav: ['mn-ects', 'mn-ectd'], say: 'A prior good response is a reason to use ECT as a first choice.', p: '681' },
    { id: 'bzd', t: 'Takes a benzodiazepine', caut: ['mn-ects', 'mn-ectd', 'mn-tms'], say: 'Benzodiazepines may reduce the effect of ECT and rTMS. Stop or hold them before ECT.', p: '679–680' } ];

  CM.next.mad = { tab: 'First treatment', opts: [
    { id: 'mild', t: 'Mild, low safety risk', step: 'Psychotherapy, if available', first: 'Full assessment. Exclude bipolar disorder and medical causes. Assess suicide risk.', say: ['Medication works about as well, but psychotherapy carries fewer risks.', 'First-line therapies: CBT, interpersonal therapy, behavioural activation.', 'Exercise, St. John’s wort or guided internet CBT may be used alone if the patient prefers them.'], p: '653–655' },
    { id: 'mod', t: 'Moderate, low to moderate safety risk', step: 'Psychotherapy or an antidepressant, or both', first: 'Decide with the patient.', say: ['Medication is slightly better in the short term, CBT at 6 to 12 months.', 'Any first-line antidepressant can be chosen. The order below is not a ranking.'], l: 1, p: '653–656' },
    { id: 'sev', t: 'Severe, not psychotic', step: 'Antidepressant and psychotherapy', first: 'Settle safety. Consider admission.', say: ['Start both together, or add psychotherapy once medication is under way.'], l: 1, p: '651, 654' },
    { id: 'psy', t: 'Severe with psychotic symptoms', step: 'Antidepressant and atypical antipsychotic', first: 'Settle safety. Consider admission.', say: ['Leave structured psychotherapy until psychosis settles.', 'ECT is an alternative.'], p: '651, 654, 659–660' },
    { id: 'life', t: 'Life-threatening: extreme suicide risk or physical decline', step: 'Consider ECT first', first: 'Admit and keep the patient safe.', say: ['ECT is first line for severe depression with psychotic or catatonic features, severe suicidal ideation or physical deterioration.'], p: '654, 681' },
    { id: 'well', t: 'In remission on an antidepressant', step: 'Maintenance', say: ['Continue for at least 6 to 12 months after remission.', 'Continue for 2 years or more with risk factors, above all residual symptoms or childhood maltreatment.', 'Recurrent and severe: add psychotherapy and keep the medication.', 'When you stop, taper over weeks to months.'], p: '671–673' } ] };
  CM.next.madj = { tab: 'Poor response', opts: [
    { id: 'early', t: 'Under 4 weeks on the drug', step: 'Wait and measure', first: 'Check adherence and side effects.', say: ['Look for at least 20% improvement by 2 to 4 weeks.'], p: '669, 675' },
    { id: 'four', t: 'Less than 20% better at 4 weeks', step: 'Optimize the dose', first: 'Recheck the diagnosis (bipolar disorder?), adherence, comorbidity, medical causes and stress.', say: ['Raise the dose if tolerated. Switch if side effects are a problem.', 'Consider adding first-line psychotherapy early.'], p: '673–675' },
    { id: 'none', t: 'No response at a good dose, or poor tolerability', step: 'Switch', say: ['Choose another first-line antidepressant with superior efficacy and check its tolerability, because paroxetine and venlafaxine have several less favourable ratings. Superior efficacy: ' + CM.compare.rows.filter(function (r) { return r[2][0] === 1; }).map(function (r) { return N[r[0]].toLowerCase(); }).join(', ') + '.', 'Cross-taper in most cases. Before an MAOI, wait 2 weeks, or 5 weeks after fluoxetine.'], p: '657–658, 675' },
    { id: 'part', t: 'Partial response, well tolerated', step: 'Add a medication', say: ['Consider this early, after the first or second antidepressant.', 'Adding CBT is a second-line option in difficult-to-treat depression.'], l: 1, p: '675–678' },
    { id: 'more', t: 'First-line add-ons have failed or do not suit', step: 'Second-line add-ons', say: ['Not ranked. Choose by side effects and what the patient needs.', 'Also consider rTMS once two antidepressants have failed.'], l: 2, p: '676–678, 681' },
    { id: 'dtd', t: 'Many treatments have failed', step: 'Difficult-to-treat depression', first: 'Shift the goal to function and quality of life.', say: ['rTMS generally comes before ECT, unless the situation is urgent.', 'Tricyclics and MAOIs are options when first- and second-line drugs fail.'], l: 3, p: '673–676, 681' } ] };
  CM.watch.mad = [['Exclude bipolar disorder first.', '673'], ['Under 25: warn about suicidal thoughts. Watch everyone closely for 4 weeks.', '661'], ['Ask about side effects within 2 weeks.', '657'], ['SSRI + NSAID: bleeding. SSRI + diuretic: low sodium.', '662'], ['Tricyclics are dangerous in overdose.', '662'], ['Continue at least 6 to 12 months after remission.', '671']];
  CM.watch.mth = [['Not during active psychosis.', '654'], ['12 to 16 sessions, twice a week if possible.', '655'], ['Use one complete therapy, not a mix of parts.', '655']];
  CM.watch.madj = [['Recheck the diagnosis before you add anything.', '673–674'], ['Doses are lower than in schizophrenia or bipolar disorder.', '677'], ['Akathisia and weight gain on aripiprazole and brexpiprazole.', '677'], ['Weight, glucose and lipids: baseline and every 6 months.', '668'], ['Lithium level 0.5 to 0.8 mmol/L.', '676']];
  CM.watch.mlife = [['Complementary treatments alone: only in mild depression.', '663'], ['St. John’s wort: many interactions; caution with SSRIs and SNRIs.', '663'], ['Sleep deprivation can trigger hypomania.', '653'], ['Check an app’s evidence and privacy before you recommend it.', '665']];
  CM.watch.mneu = [['Before ECT, hold benzodiazepines, anticonvulsants, lithium and cannabis.', '679'], ['60 to 80% relapse within 6 months of ECT: plan maintenance.', '679'], ['Outside emergencies, rTMS usually comes before ECT.', '681'], ['tDCS is not for severe depression.', '680']];

  add(CM.ladder, [
    { id: 'md1', s: 'm3', title: 'The first low', stem: 'Tina, 29, has had 5 weeks of low mood, poor sleep and little interest. She still works, with some effort. PHQ-9 is 8. She has no suicidal thoughts and no past highs. A CBT therapist has an opening.', steps: [
      { q: 'What do you suggest first?', o: [ ['CBT', 2, 'In mild depression, psychotherapy works as well as medication, with fewer risks.'], ['Escitalopram', 1, 'It works as well, but carries more risk than psychotherapy. Reasonable if she prefers it.'], ['Escitalopram with aripiprazole', 0, 'Add-ons are for poor response.'], ['Watch without any treatment', 0, 'Effective low-risk treatments are available.'] ], p: '653–655' },
      { q: 'She also wants to do something on her own. Which has the best support?', o: [ ['Supervised exercise, 3 to 4 times a week', 2, 'First line for mild depression (level 1).'], ['Probiotics', 0, 'Insufficient evidence.'], ['Omega-3 capsules', 1, 'Third line, since 2023.'], ['Cannabis', 0, 'Not recommended; it worsens outcomes.'] ], p: '652, 663, 678' } ] },
    { id: 'md2', s: 'm3', title: 'Which antidepressant?', stem: 'Ramon, 45, has moderate depression, constant back pain and no energy. He takes ibuprofen most days. He prefers medication.', steps: [
      { q: 'Which first-line drug fits his symptoms best?', o: [ ['Duloxetine', 2, 'First line when pain is prominent, and second line for fatigue.'], ['Sertraline', 1, 'First line for MDD, but SNRIs do better for pain.'], ['Amitriptyline', 0, 'It may help pain, but tricyclics are second line because of side effects and overdose risk.'], ['Trazodone', 0, 'Second line, and suited to poor sleep.'] ], p: '656, 659–660' },
      { q: 'What must you address because of his ibuprofen?', o: [ ['Gastrointestinal bleeding: stop the NSAID or add a proton pump inhibitor', 2, 'SNRIs share this risk with SSRIs.'], ['Serotonin syndrome', 0, 'NSAIDs are not serotonergic.'], ['Nothing', 0, 'The combination raises bleeding risk.'] ], p: '662' },
      { q: 'When do you see him again?', o: [ ['Within 2 weeks, for side effects and safety', 2, 'Ask about side effects within 2 weeks, and watch suicidality in the first 4 weeks.'], ['In 3 months', 0, 'Too late for safety, tolerability and early response.'], ['Only if he calls', 0, 'Active monitoring is recommended.'] ], p: '657, 661' } ] },
    { id: 'md3', s: 'm7', title: 'Halfway better', stem: 'Celeste, 38, has taken sertraline 50 mg for 4 weeks. PHQ-9 went from 19 to 17. She takes it every day and has no side effects.', steps: [
      { q: 'What now?', o: [ ['Recheck the diagnosis and raise the dose', 2, 'She has improved by about 10%. Under 20% at 4 weeks predicts poor response, and she has room to go up.'], ['Wait 8 more weeks at the same dose', 0, 'Later response is unlikely without a change.'], ['Add olanzapine', 0, 'Optimize the dose first, and start with first-line add-ons.'] ], p: '669, 673–675' },
      { q: 'On 150 mg for 6 weeks, PHQ-9 is 11 and she feels well on the drug. What now?', o: [ ['Add aripiprazole', 2, 'Partial response and good tolerability favour adding. It is first line.'], ['Switch to paroxetine', 0, 'Switching risks losing her gains.'], ['Add mirtazapine', 1, 'Second line as an add-on (level 2), so defensible.'], ['Add cannabis', 0, 'Not recommended.'] ], p: '675–676' },
      { q: 'She remits. She was maltreated as a child. How long should treatment continue?', o: [ ['2 years or more', 2, 'Childhood maltreatment is a robust risk factor for recurrence.'], ['6 weeks', 0, 'The minimum is 6 to 12 months.'], ['6 to 12 months, then stop', 1, 'This is the minimum for everyone. She has a risk factor, so longer is advised.'] ], p: '671' } ] },
    { id: 'md4', s: 'm8', title: 'Not eating', stem: 'Mang Lito, 66, has severe depression. He believes his organs have rotted, refuses food and has lost 9 kg. He takes sertraline and clonazepam.', steps: [
      { q: 'What is the first-choice treatment?', o: [ ['ECT', 2, 'First line with psychosis and physical deterioration.'], ['Sertraline with an antipsychotic', 1, 'Right for psychotic depression, but his physical state is dangerous.'], ['rTMS', 0, 'For TRD when things are not urgent.'], ['CBT', 0, 'Not until psychosis settles.'] ], p: '654, 681' },
      { q: 'What do you do about his medicines before ECT?', o: [ ['Stop or hold clonazepam; sertraline may continue', 2, 'Benzodiazepines can weaken ECT. Antidepressants can usually continue.'], ['Stop both', 0, 'Antidepressants may improve the outcome.'], ['Change nothing', 0, 'Clonazepam can interfere.'] ], p: '679' },
      { q: 'He recovers after 8 sessions. What next?', o: [ ['Maintenance with continuation ECT or medication', 2, '60 to 80% relapse by 6 months.'], ['No treatment, because he is well', 0, 'Relapse is common.'], ['Vagus nerve stimulation', 0, 'Third line, for difficult-to-treat depression.'] ], p: '679, 681' } ] },
    { id: 'md5', s: 'm6', title: 'Time to stop?', stem: 'Bea, 33, has been in remission on venlafaxine XR for 14 months after a single episode. She has no risk factors for recurrence. She would like to stop.', steps: [
      { q: 'What do you advise?', o: [ ['Taper over several weeks or months', 2, 'She has passed 6 to 12 months. Venlafaxine has a high risk of discontinuation symptoms.'], ['Stop tomorrow', 0, 'Abrupt stopping makes symptoms more likely.'], ['Continue for life', 0, 'She has no risk factors.'] ], p: '671–673' },
      { q: 'Three days after a dose cut she is dizzy and nauseated, with electric shock feelings. Her mood is fine. What is this?', o: [ ['Discontinuation symptoms', 2, 'Onset in days with physical symptoms.'], ['Relapse', 0, 'Relapse comes on over weeks and resembles the first episode.'], ['Mania', 0, 'Nothing suggests it.'] ], p: '672' },
      { q: 'The symptoms are severe. What do you do?', o: [ ['Go back to the last dose, then taper more slowly', 2, 'Symptoms usually improve fast once the dose is restored.'], ['Switch to fluoxetine and taper that', 1, 'A valid alternative described in the guideline.'], ['Stop completely to get it over with', 0, 'This would make it worse.'] ], p: '672–673' } ] }
  ]);

  add(CM.traps, [
    ['md-ord', 'In the MDD tables, the first drug in a line is CANMAT’s favourite.', false, 'The order follows level of evidence, then class or alphabet. It is not a ranking.', '645', 'm1'],
    ['md-scr', 'CANMAT recommends screening every adult for depression.', false, 'Only people with risk factors, when follow-up is available.', '647', 'm1'],
    ['md-phq', 'A PHQ-2 score of 2 is a positive screen.', true, 'Follow it with the PHQ-9.', '647', 'm1'],
    ['md-ct', 'Every first depressive episode needs brain imaging.', false, 'Only with neurological signs, cognitive impairment or sudden change, and possibly in late-life onset.', '648', 'm1'],
    ['md-spec', 'DSM-5-TR specifiers usually decide which antidepressant to use.', false, 'They have limited value here, except psychotic features and seasonal pattern.', '648', 'm1'],
    ['md-scale', 'Suicide risk scales predict attempts reliably.', false, 'Low sensitivity and predictive power. Use them only with clinical judgement.', '651', 'm2'],
    ['md-exer', 'Exercise is a first-line treatment for mild depression.', true, 'Supervised, level 1. In moderate depression it is a second-line add-on.', '652', 'm2'],
    ['md-light', 'Light therapy only helps winter depression.', false, 'It is second line for mild non-seasonal depression, and as an add-on in moderate depression.', '652–653', 'm2'],
    ['md-prob', 'Probiotics are third line for MDD.', false, 'There is insufficient evidence to recommend them.', '652–653', 'm2'],
    ['md-mild', 'In mild depression, antidepressants work better than psychotherapy.', false, 'Benefits are similar. Psychotherapy is preferred because it carries fewer risks.', '653–654', 'm3'],
    ['md-psy', 'Psychotic depression should be treated with an antidepressant and an antipsychotic.', true, 'Level 1. Consider ECT in very severe illness.', '654', 'm3'],
    ['md-mbct', 'MBCT is a first-line psychotherapy for acute MDD.', false, 'Second line. First line: CBT, IPT and behavioural activation.', '655', 'm3'],
    ['md-qtp', 'Quetiapine alone is first line for MDD.', false, 'Second line, despite level 1 evidence. In bipolar I and II depression it is first line.', '656', 'm3'],
    ['md-tca', 'Tricyclics are second line because they do not work well.', false, 'They have level 1 evidence. Side effects and overdose risk hold them back.', '656, 662', 'm3'],
    ['md-maoi', 'Phenelzine and tranylcypromine have level 1 evidence but are third line.', true, 'Interactions and food restrictions move them down.', '656, 662', 'm3'],
    ['md-mirt', 'Mirtazapine is a good choice for a patient worried about weight.', false, 'It is rated less favourable for weight gain and sedation.', '658', 'm3'],
    ['md-young', 'In placebo-controlled trials, antidepressants raise suicidal behaviour at every age.', false, 'Higher under 25, no effect from 25 to 65, lower from 65. Observational studies differ, with a modest rise at all ages.', '661', 'm3'],
    ['md-mix', 'First-line antidepressants may be used in MDD with mixed features.', true, 'With close monitoring. Lurasidone is second line.', '659–660', 'm3'],
    ['md-pgx', 'Pharmacogenetic testing should guide the first antidepressant.', false, 'Not recommended routinely. It may help after unusual side effects or poor response.', '662', 'm3'],
    ['md-sjw', 'St. John’s wort is safe to add to an SSRI.', false, 'There is an uncertain risk of serotonin syndrome.', '663', 'm3'],
    ['md-om3', 'Omega-3 is still second line for mild depression.', false, 'It was moved down to third line.', '663', 'm3'],
    ['md-pd', 'A personality disorder means CBT will not help depression.', false, 'Newer evidence supports CBT of 16 to 20 sessions.', '664', 'm3'],
    ['md-bot', 'Chatbots are second line for mild depression.', false, 'Insufficient evidence.', '667–668', 'm4'],
    ['md-gui', 'Guided digital programmes work better than self-directed ones.', true, 'Support helps people to complete them.', '666', 'm4'],
    ['md-rem', 'A PHQ-9 of 7 means remission.', false, 'Remission is 4 or less on the PHQ-9. Seven is the HAM-D cut-off.', '669', 'm5'],
    ['md-lab', 'Patients on SSRIs need routine blood tests.', false, 'Only for a reason, such as liver disease or older age (sodium).', '670', 'm5'],
    ['md-6mo', 'Antidepressants can be stopped as soon as the patient remits.', false, 'Continue for at least 6 to 12 months.', '671', 'm6'],
    ['md-flx', 'Fluoxetine must be tapered slowly.', false, 'Its long half-life makes a taper unnecessary.', '673', 'm6'],
    ['md-hyp', 'CANMAT recommends hyperbolic tapering.', false, 'There is insufficient evidence.', '672–673', 'm6'],
    ['md-disc', 'Shock-like feelings two days after stopping paroxetine suggest relapse.', false, 'These are typical discontinuation symptoms.', '672', 'm6'],
    ['md-cls', 'In trials, switching to another class works better than switching within a class.', false, 'Studies found no difference.', '675', 'm7'],
    ['md-add', 'Partial response with good tolerability favours adding over switching.', true, 'Adding keeps the gains.', '675', 'm7'],
    ['md-brex', 'Brexpiprazole is a first-line add-on.', true, 'With aripiprazole.', '676', 'm7'],
    ['md-ket', 'IV ketamine is a first-line add-on because it works fast.', false, 'Second line: side effects and monitoring hold it back.', '676–677', 'm7'],
    ['md-li', 'As an add-on in MDD, lithium should reach 0.8 to 1.2 mmol/L.', false, 'The target is 0.5 to 0.8. The higher range is for acute bipolar treatment.', '676', 'm7'],
    ['md-mao5', 'You must wait 5 weeks between fluoxetine and an MAOI.', true, 'Two weeks is enough for other serotonergic drugs.', '675', 'm7'],
    ['md-ectl', 'ECT is only a last resort in MDD.', false, 'It is first line in severe depression with psychosis, catatonia, severe suicidality or physical decline.', '681', 'm8'],
    ['md-ectr', 'After successful ECT, relapse is uncommon.', false, '60 to 80% relapse by 6 months.', '679', 'm8'],
    ['md-tms', 'Low-frequency rTMS is given over the right DLPFC.', true, 'High frequency is given over the left.', '679–680', 'm8'],
    ['md-tdcs', 'tDCS is recommended for severe depression.', false, 'Third line, for mild to moderate depression only.', '680–681', 'm8']
  ]);

  add(CM.why, [
    { id: 'md-psy', s: 'm3', t: 'Why is psychotherapy preferred in mild depression?', a: ['It works **as well** as medication, and it carries **fewer risks**. When benefits are equal, safety decides.', 'This holds only if a trained therapist is available. If not, guided internet CBT or medication are reasonable.'], take: 'Equal benefit, so choose the lower risk.', p: '653–654, 666–667' },
    { id: 'md-tca', s: 'm3', t: 'Why are tricyclics and irreversible MAOIs not first line with level 1 evidence?', a: ['Both work. But tricyclics have more side effects and can be **fatal in overdose**. MAOIs can cause **serotonin syndrome** and **hypertensive crisis** with other drugs and some foods.', 'They still have a place when newer drugs fail.'], take: 'The level measures proof. The line adds safety.', p: '656, 662, 675' },
    { id: 'md-qtp', s: 'm3', t: 'Why is quetiapine second line in MDD but first line in bipolar depression?', a: ['In both, its evidence is level 1. In MDD, **17 other drugs** are also level 1, and many are easier to live with. In bipolar depression few drugs work, and most antidepressants are a poor option.', 'As an add-on in MDD, sedation and metabolic side effects are the stated reason for second line.'], take: 'The line depends on the competition.', p: 'bd:116–117|mdd:656, 677', infer: true },
    { id: 'md-ad', s: 'm3', t: 'Why may an antidepressant be used alone in MDD but not in bipolar I?', a: ['In MDD, antidepressants alone are first line. In bipolar I depression they do not work well alone and may trigger mania, so CANMAT 2018 advises against it.', 'That is why a history of **highs** must be excluded before you treat depression.'], take: 'The same drug can be right or wrong, depending on the diagnosis.', p: 'bd:118–119|mdd:655–656, 673', infer: true },
    { id: 'md-dur', s: 'm6', t: 'Why continue for 6 to 12 months after the patient is well?', a: ['Maintenance halves relapse. Newer analyses show that patients who continue for **6 to 12 months** do better than those who stop before 6 months. In 2016 the advice was 6 to 9 months.'], take: 'Feeling well is the start of the maintenance phase, not the end.', p: '670–671' },
    { id: 'md-add', s: 'm7', t: 'Why does CANMAT now suggest adding earlier?', a: ['Switching is **not clearly better** than staying on the same drug, and response falls after the first switch. Direct comparisons favour add-ons, which also work faster.', 'Two drugs bring more side effects than one, so the first should be well tolerated and partly working.'], take: 'Do not keep switching.', p: '675' },
    { id: 'md-ari', s: 'm7', t: 'Why are aripiprazole and brexpiprazole ahead of olanzapine, quetiapine and risperidone?', a: ['All five have level 1 evidence. The first two are better tolerated. The others bring weight gain, metabolic effects, sedation or high prolactin.'], take: 'Same proof, different side effects.', p: '676–677' },
    { id: 'md-li', s: 'm7', t: 'Why does lithium stay second line as an add-on?', a: ['It has evidence, but the trials are **old and small**, and tested it only with **tricyclics**. It also needs blood levels.', 'After ECT it has a clearer role: with nortriptyline or venlafaxine XR it prevents relapse better than the antidepressant alone.'], take: 'Useful, but proven mostly with older drugs.', p: '678–679' },
    { id: 'md-tms', s: 'm8', t: 'Why try rTMS before ECT when ECT works better?', a: ['ECT is more effective, but needs anaesthesia and can affect memory. rTMS needs neither, and patients can keep working.', 'In an **emergency** the balance changes, and ECT comes first.'], take: 'Urgency decides.', p: '679–681' },
    { id: 'md-tdcs', s: 'm8', t: 'Why did tDCS fall to third line?', a: ['Pooled trials favoured it over sham, but the studies differ widely, sham response is high, and **recent large trials were negative**.'], take: 'New large trials can overturn a promising treatment.', p: '680–681' }
  ]);

  CM.checks['mdd/m1'] = { a1how: ['lvl', 'line', 'order'], a1words: ['sev', 'adj'], a1common: ['life', 'fixed'], a1screen: ['who', 'phq'], a1assess: ['lab', 'img'], a1spec: ['spec', 'pdd'] };
  CM.checks['mdd/m2'] = { a2phase: ['ph'], a2rem: ['res'], a2sui: ['mod', 'scale', 'month'], a2plan: ['steps'], a2sdm: ['sdm'], a2life: ['ex', 'exl', 'ltl'], a2care: ['step'] };
  CM.checks['mdd/m3'] = { a3first: ['mild', 'sevr', 'psyc', 'ectf'], a3comb: ['seq'], a3psy: ['th1', 'th2'], a3dose: ['ses'], a3ad: ['n17'], a3ad2: ['sec', 'thi'], a3cmp: ['eff', 'sex', 'int'], a3spec: ['cog', 'slp', 'pain', 'mix'], a3sui: ['age', 'wk4'], a3safe: ['cyp', 'nsaid'], a3test: ['pgx'], a3cam: ['sjw', 'sam'], a3com: ['pdc'] };
  CM.checks['mdd/m4'] = { a4what: ['def', 'drop'], a4guide: ['icbt', 'self', 'bot'], a4check: ['chk'] };
  CM.checks['mdd/m5'] = { a5mbc: ['mbc', 'freq'], a5def: ['early', 'resp', 'rem'], a5lab: ['na', 'li'] };
  CM.checks['mdd/m6'] = { a6keep: ['min', 'half'], a6risk: ['rob', 'two'], a6psy: ['pst'], a6stop: ['tap', 'sho'], a6disc: ['fin', 'dif'], a6drug: ['hi'] };
  CM.checks['mdd/m7'] = { a7why: ['resp', 'dx'], a7trd: ['trd', 'dtd'], a7seq: ['sw', 'ad'], a7switch: ['xv', 'mao'], a7add: ['a1', 'a2', 'a3'], a7sda: ['ris'], a7ket: ['esk', 'ketd'], a7oth: ['liv'], a7psy: ['psi', 'cbt'] };
  CM.checks['mdd/m8'] = { a8sum: ['ord'], a8when: ['ect1', 'er'], a8how: ['en', 'ep', 'eh'], a8cog: ['erel', 'em'], a8tms: ['tr', 'tp'], a8oth: ['tdcs', 'inv'] };
  Object.assign(CM.two, { 'mdd/m1': [0, 3, 4, 6], 'mdd/m2': [0, 3, 4, 5, 6], 'mdd/m3': [0, 1, 2, 3, 5, 9], 'mdd/m4': [0, 1, 3], 'mdd/m5': [0, 1, 2, 3], 'mdd/m6': [0, 1, 4, 5, 7], 'mdd/m7': [1, 3, 4, 5, 6], 'mdd/m8': [0, 1, 3, 5, 7] });

  add(CM.numbers, CM.from('mdd', [
    ['Diagnosis', 'Positive PHQ-2 score', '2 or more', '647', ['1 or more', '4 or more', '6 or more']], ['Diagnosis', 'Positive PHQ-9 score on screening', '10 or more', '647', ['4 or more', '7 or more', '20 or more']],
    ['How common', 'Lifetime depressive episode, Canadians aged 12 and over', 'About 12%', '646', ['About 1%', 'About 30%', 'About 50%']], ['How common', 'MDD cases missed or misidentified in primary care', 'Up to 60%', '647', ['Up to 5%', 'Up to 20%', 'Up to 95%']], ['How common', 'Depressive episodes that run longer than 2 years', '20 to 30%', '648', ['1 to 2%', '5 to 10%', '60 to 70%']],
    ['Suicide', 'Risk of attempts in MDD compared with the general population', '5 times', '651', ['1.2 times', '2 times', '50 times']], ['Suicide', 'Cut in further attempts with CBT after a recent attempt', 'By half', '655', ['By 5%', 'By 10%', 'By 95%']],
    ['Treatment dose', 'Light therapy', '10,000 lux for 30 minutes', '652–653', ['500 lux for 30 minutes', '1,000 lux for 2 hours', '100,000 lux for 5 minutes']], ['Treatment dose', 'Shortest exercise programme CANMAT recommends', '9 weeks', '652', ['1 week', '3 weeks', '26 weeks']],
    ['Treatment dose', 'Best number of sessions of a first-line psychotherapy in MDD', '12 to 16', '655', ['3 to 5', '6 to 8', '30 to 40']], ['Treatment dose', 'Usual ECT course', '6 to 12 sessions', '679', ['1 to 2 sessions', '20 to 30 sessions', '40 to 50 sessions']],
    ['Treatment dose', 'Right unilateral ECT, relative to seizure threshold', '6 times', '678', ['1.5 times', '3 times', '12 times']], ['Treatment dose', 'Bifrontal ECT, relative to seizure threshold', '1.5 times', '678', ['3 times', '6 times', '10 times']],
    ['Targets', 'Early improvement on a depression scale', '20% or more', '669', ['5% or more', '50% or more', '75% or more']], ['Targets', 'Response on a depression scale', '50% or more', '669', ['20% or more', '30% or more', '90% or more']],
    ['Targets', 'Remission on the PHQ-9', '4 or less', '669', ['7 or less', '9 or less', '12 or less']], ['Targets', 'Remission on the HAM-D', '7 or less', '669', ['4 or less', '14 or less', '20 or less']], ['Targets', 'Remission on the MADRS', '10 or less', '669', ['4 or less', '16 or less', '25 or less']],
    ['Targets', 'Lithium level as an add-on in MDD', '0.5 to 0.8 mmol/L', '676', ['0.1 to 0.3 mmol/L', '0.8 to 1.2 mmol/L', '1.2 to 1.5 mmol/L']],
    ['Time to act', 'No early improvement in MDD: raise the dose or switch at', '4 weeks', '669, 675', ['5 days', '12 weeks', '6 months']], ['Time to act', 'Ask about side effects after starting an antidepressant within', '2 weeks', '657', ['6 weeks', '3 months', '6 months']],
    ['Time to act', 'Shortest antidepressant treatment after remission', '6 to 12 months', '671', ['2 to 4 weeks', '3 months', '5 years']], ['Time to act', 'Antidepressant treatment with risk factors for recurrence', '2 years or more', '671', ['3 months', '6 months', '9 months']], ['Time to act', 'Washout from fluoxetine before an MAOI', '5 weeks', '675', ['3 days', '1 week', '2 weeks']], ['Time to act', 'Washout from other serotonergic drugs before an MAOI', 'At least 2 weeks', '675', ['1 day', '3 days', 'At least 12 weeks']],
    ['Response', 'Remission on a first antidepressant at 8 weeks', 'About one-third', '673', ['About 5%', 'About two-thirds', 'About 90%']], ['Response', 'Response to ECT in depression', '65 to 75%', '678', ['10 to 20%', '30 to 40%', '95 to 99%']], ['Response', 'Response to rTMS in difficult-to-treat depression', '40 to 50%', '680', ['5 to 10%', '70 to 80%', '90 to 95%']],
    ['Recurrence', 'Drop in relapse with maintenance antidepressants', 'About 50%', '670', ['About 5%', 'About 15%', 'About 95%']], ['Recurrence', 'Relapse within 6 months of ECT', '60 to 80%', '679', ['1 to 5%', '10 to 20%', '30 to 40%']], ['Side effects', 'Patients with discontinuation symptoms after long-term antidepressants', 'Up to 50%', '672', ['Up to 1%', 'Up to 10%', 'Up to 95%']]
  ]));
  add(CM.clash, [
    ['m3', 'Omega-3 fatty acids', 'Table 3.7 (p. 663): level 3', 'Text on the same page: the level 2 symbol', 'Shows the table. The drill accepts both.'],
    ['m3', 'Which table summarizes drug interactions', 'Text p. 662: Table 3.4', 'Interactions are in Table 3.5 (p. 658); Table 3.4 lists side effects', 'Uses Table 3.5.'],
    ['m3', 'Level of evidence for ECT', 'Table 3.1 (p. 654): level 3 for choosing ECT first in life-threatening illness', 'Table 8.3 (p. 681): level 1 for ECT in severe depression', 'Both are right. The first rates the choice of ECT as first treatment, the second how well it works.'],
    ['m6', 'Length of maintenance', 'Table 2.1 (p. 650): the maintenance phase lasts about 6 to 24 months', 'Table 6.1 (p. 671): at least 6 to 12 months, or 2 years or more with risk factors', 'Teaches Table 6.1.'],
    ['m7', 'Switching: same class or different?', 'Figure 7.1 (p. 674): choose a distinct mechanism', 'Text p. 675: no difference in outcome', 'Shows both. The trap follows the text.'],
    ['m7', 'Definition of response', 'Text p. 669: 50% or more', 'Text p. 673: more than 50%', 'Uses 50% or more.'],
    ['m8', 'Theta burst to the right or left', 'Table 8.2 (p. 679): first line is intermittent TBS to the left DLPFC', 'Text p. 680: “TBS” is first line, without saying which kind', 'Follows the table.']
  ]);

  /* MDD joins the depression comparison: [treatment, bipolar I, bipolar II, MDD, pages, why card] */
  var M = { 'Antidepressant alone': 'First line', 'Lithium': 'Second line, added on', 'Lamotrigine': 'Third line, added on', 'Lurasidone': 'Second line, only with mixed features', 'Olanzapine': 'Second line, added on', 'Ziprasidone': 'Third line, added on' },
    PG = { 'Antidepressant alone': '656', 'Lurasidone': '660' };
  CM.contrast.dep = CM.contrast.dep.map(function (c) { return [c[0], c[1], c[2], M[c[0]], 'bd:' + c[3] + '|mdd:' + (PG[c[0]] || '676'), c[0] === 'Antidepressant alone' ? 'md-ad' : c[4]]; });
  CM.contrast.dep.unshift(['Quetiapine', 'First line', 'First line (the only one)', 'Second line, alone or added on', 'bd:116, 126|mdd:656, 676', 'md-qtp']);
  CM.contrast.dep.push(['Aripiprazole', 'Alone, not recommended', 'Not listed', 'First line, added on', 'bd:119, 126|mdd:676', ''], ['ECT', 'Second line', 'Second line', 'First line if severe, second line if difficult to treat', 'bd:116, 126|mdd:681', '']);

  var P = CM.drugPearls;
  function pearl(id, l) { P[id] = (P[id] || []).concat(CM.from('mdd', l)); }
  pearl('aripiprazole', [['MDD: first-line add-on. Low doses (2–10 mg). Watch for akathisia and weight gain.', '676–677']]);
  pearl('lurasidone', [['MDD: second line when there are mixed features.', '659–660']]);
  pearl('lithium', [['MDD: second-line add-on, level 0.5 to 0.8 mmol/L. After ECT, with nortriptyline or venlafaxine XR, it prevents relapse better than the antidepressant alone.', '676, 678–679']]);
  pearl('ketamine', [['MDD: IV ketamine is a second-line add-on with a rapid effect, also on suicidal ideation. Monitor blood pressure and dissociation.', '676–677']]);
  pearl('esketamine', [['Add-on after 2 or more failed antidepressants. Maintenance every 1 to 4 weeks.', '677']]);
  pearl('fluoxetine', [['MDD: may suit patients up to 25. Strong CYP2D6 inhibitor. Needs no taper, but wait 5 weeks before an MAOI.', '659, 662, 673, 675']]);
  pearl('paroxetine', [['MDD: strong CYP2D6 inhibitor, and one of the two hardest antidepressants to stop.', '662, 672']]);
  pearl('fluvoxamine', [['Strong inhibitor of CYP1A2, CYP2C19 and CYP3A4.', '662']]);
  pearl('citalopram', [['Can prolong QTc, although the clinical risk is low. It was used safely in large trials in heart disease.', '658']]);
  pearl('escitalopram', [['MDD: superior efficacy and good acceptability, with no relevant extra QTc risk.', '657–658']]);
  pearl('sertraline', [['MDD: superior efficacy, and rated favourable for acceptability and sedation.', '657–658']]);
  pearl('venlafaxine', [['MDD: superior efficacy, but one of the two hardest antidepressants to stop. Can raise blood pressure.', '657, 662, 672']]);
  pearl('duloxetine', [['First choice when pain is prominent. May do better than an SSRI over 65. More risk of liver injury.', '658–660, 662']]);
  pearl('bupropion', [['MDD: first choice for fatigue, with few sexual side effects. As an add-on, second line.', '658, 660, 676']]);
  pearl('vortioxetine', [['First choice for cognitive symptoms.', '660']]);
  pearl('mirtazapine', [['Helps sleep, with few sexual side effects, but more weight gain, sedation and long-term metabolic risk. The best-supported antidepressant to add to another, together with mianserin.', '658, 660, 662, 677']]);
  pearl('agomelatine', [['MDD: first choice for poor sleep, and may suit patients up to 25. Liver function must be monitored.', '658–660']]);
  pearl('trazodone', [['Second line, and an option when sleep is poor.', '656, 660']]);
  pearl('nortriptyline', [['The tricyclic with the fewest anticholinergic and hypotensive effects, with good results in older and post-stroke patients. Used with lithium after ECT.', '675, 679']]);
  pearl('amitriptyline', [['May suit comorbid pain when first- and second-line options fail.', '675']]);
  pearl('clomipramine', [['May suit comorbid OCD when first- and second-line options fail.', '675']]);
  pearl('tranylcypromine', [['MDD: third line. Teach the patient which medicines and foods to avoid. Wait 2 weeks after other serotonergic drugs, 5 after fluoxetine.', '656, 662, 675']]);
  pearl('phenelzine', [['Teach the patient which medicines and foods to avoid. Wait 2 weeks after other serotonergic drugs, 5 after fluoxetine.', '662, 675']]);
  pearl('dxmbup', [['New since 2022 in the USA. Limited evidence, potential for misuse and no long-term safety data.', '659']]);
  pearl('nefazodone', [['Higher risk of liver injury.', '662']]);
  pearl('brexpiprazole', [['First-line add-on. Watch for akathisia and weight gain.', '676–677']]);
  pearl('levothyroxine', [['MDD: T3 is a second-line add-on. Trials are old and only with tricyclics.', '676, 678']]);
  pearl('modafinil', [['MDD: second-line add-on with a small effect. May help executive function.', '678']]);
  pearl('ect', [['MDD: 65 to 75% respond, and 60 to 80% relapse by 6 months, so plan maintenance.', '678–679']]);
  pearl('rtms', [['MDD: 40 to 50% respond. High frequency or iTBS on the left, low frequency on the right.', '679–680']]);
  pearl('light', [['MDD: first line for winter depression. 10,000 lux for 30 minutes each morning.', '652–653']]);
  pearl('tdcs', [['Not for severe or difficult-to-treat depression. Recent large trials were negative.', '680–681']]);
  pearl('vns', [['No short-term benefit over sham. Open studies suggest benefit over 2 to 5 years.', '680']]);
})();
