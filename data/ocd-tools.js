/* OCD 2025: treatment tables, cases, traps, patient-fit, why cards and look-ups. Loaded after data/per-tools.js.
   Levels are printed as symbols in the article. They were read from the image files in the PDF and checked against the levels written in the text.
   line -1 = the article is “unable to make a recommendation”. */
(function () {
  function add(to, from) { Array.prototype.push.apply(to, from); }
  var N = CM.drugNames, nm = { memantine: 'Memantine', ondansetron: 'Ondansetron', granisetron: 'Granisetron', methylphenidate: 'Methylphenidate', riluzole: 'Riluzole', inositol: 'Inositol', dcs: 'D-cycloserine' };
  Object.keys(nm).forEach(function (k) { N[k] = nm[k]; });
  function T(id, s, title, src, rows) { CM.tables[id] = { id: id, g: 'ocd', s: s, flat: 1, full: 1, title: title, src: src, own: {}, cols: [], notes: {}, rows: [], other: rows }; }
  function d(id, l, lv, p, nt, x) { x = x || {}; return Object.assign({ name: N[id], line: l, lv: lv, d: [id], p: p, nt: nt || '' }, x, { id: 'o-' + (x.id || id) }); }   // drug row, with a drug page
  function o(id, name, l, lv, p, nt, x) { return Object.assign({ id: 'o-' + id, name: name, line: l, lv: lv, ph: '', d: [], p: p, nt: nt || '' }, x || {}); }   // other row
  var A = { adj: true };

  T('oad', 'o3', 'OCD: medications', 'Table 3c, p. 418', [
    d('citalopram', 1, 1, '418', '20–40 mg. QT: not above 40 mg'), d('escitalopram', 1, 1, '418', '10–20 mg. QT: not above 20 mg'), d('fluoxetine', 1, 1, '418', '20–80 mg'), d('fluvoxamine', 1, 1, '418', '200–300 mg'), d('paroxetine', 1, 1, '418', '40–60 mg'), d('sertraline', 1, 1, '418', '100–200 mg'),
    d('clomipramine', 2, 1, '418', '100–250 mg. Side effects; seizures and arrhythmia above 250 mg'), d('venlafaxine', 3, 2, '418', '150–300 mg. The text (p. 416) says second line', { tl: 2 }) ]);
  T('oth', 'o3', 'OCD: psychotherapy', 'Tables 3d to 3h, p. 419', [
    o('erp', 'CBT/ERP, one to one or in a group', 1, 1, '419'), o('ct', 'Cognitive therapy, one to one', 1, 1, '419'), o('icbt', 'Internet CBT', 1, 1, '419', 'Better with a therapist’s guidance'),
    o('act', 'Acceptance and commitment therapy, one to one', 2, 2, '419'), o('emdr', 'EMDR', 2, 2, '419'), o('erpsri', 'CBT/ERP started with an SRI', 2, 1, '419', 'Better than an SRI alone, but not than CBT alone'), o('erpct', 'CBT/ERP with cognitive therapy', 2, 2, '419'), o('erpadd', 'CBT/ERP added to a stable SSRI', 2, 2, '419', 'First line in treatment-resistant OCD (p. 423)'),
    o('img', 'Imagery rescripting', 3, 4, '419'), o('mct', 'Metacognitive therapy', 3, 4, '419'), o('eeg', 'Mindfulness with EEG biofeedback', 3, 4, '419'), o('b4', 'Bergen 4-day treatment', 3, 4, '419', 'CBT/ERP packed into 4 days'), o('bib', 'Metacognitive self-help manual', 3, 2, '419'), o('app', 'Smartphone app CBT', 3, 4, '419'), o('fam', 'CBT/ERP with work on family accommodation', 3, 3, '419'), o('mi', 'CBT/ERP with motivational interviewing', 3, 3, '419'), o('teas', 'CBT/ERP with electrical acupoint stimulation (TEAS)', 3, 2, '419'), o('mus', 'CBT/ERP with music therapy', 3, 4, '419'), o('eega', 'CBT/ERP with EEG biofeedback', 3, 4, '419'), o('mind', 'CBT/ERP with mindfulness-based treatment', 3, 3, '419'), o('acterp', 'CBT/ERP with acceptance and commitment therapy', 3, 3, '419'), o('nab', 'CBT/ERP with nabilone', 3, 4, '419'), o('actadd', 'Acceptance and commitment therapy, or cognitive therapy, added to a stable SSRI', 3, 3, '419'),
    o('ctg', 'Cognitive therapy in a group', 0, -2, '419'), o('mbct', 'Mindfulness-based cognitive therapy', 0, -1, '419'), o('pmr', 'Progressive muscle relaxation', 0, -1, '419'), o('samt', 'Stress and anxiety management, alone or added to an SSRI', 0, -2, '419'), o('cterp', 'Cognitive therapy added to stable CBT/ERP', -1, -3, '419'), d('dcs', -1, -1, '419', 'Added to CBT/ERP', { name: 'CBT/ERP with D-cycloserine', adj: true, id: 'dcst' }) ]);
  T('ocam', 'o3', 'OCD: complementary treatments', 'Table 3i, p. 420', [
    d('inositol', 3, 4, '420', '18 g a day, one open study'), o('milk', 'Milk thistle', 3, 3, '420'), o('bor', 'Borage', 3, 3, '420'), o('val', 'Valerian root', 3, 3, '420'), o('ash', 'Ashwagandha', 3, 3, '420', 'Added to an SSRI'), o('saf', 'Saffron', 3, 3, '420', 'Compared with an SSRI in small trials'), o('kun', 'Kundalini yoga, added on', 3, 3, '420'), o('yog', 'OCD-specific yoga programme, added on', 3, 4, '420', 'The text (p. 433) shows level 3', { tx: 3 }),
    o('sjw', 'St. John’s wort', 0, -2, '420'), o('hat', 'Hatha yoga alone', 0, -2, '420'), o('can', 'Cannabis', -1, -3, '420'), o('exe', 'Aerobic exercise', -1, -3, '420', 'May help compulsions, anxiety and mood'), o('gly', 'Glycine, added on', -1, -4, '420') ]);
  function a(id, l, lv, nt, x) { return d(id, l, lv, '422', nt, Object.assign({ adj: true, id: 'r-' + id }, x || {})); }
  T('otr', 'o4', 'Treatment-resistant OCD', 'Table 4a, pp. 422–423', [
    a('aripiprazole', 1, 1), a('risperidone', 1, 1), a('haloperidol', 1, 2, 'From one small study'), o('r-erp', 'CBT/ERP, added on', 1, 1, '423', 'Did better than risperidone in partial responders (p. 439)'),
    a('lamotrigine', 2, 1, 'Raise slowly: rash'), a('memantine', 2, 2, '20 mg a day worked best in one study'), o('r-high', 'High-dose SSRI', 2, 2, '422', 'Not citalopram, because of QT (p. 437)'),
    a('topiramate', 3, 2, 'Often stopped for side effects'), a('pregabalin', 3, 3), a('ondansetron', 3, 2, 'Moved down: poor-quality evidence. Check QTc'), a('granisetron', 3, 2), a('methylphenidate', 3, 3, 'For d-amphetamine, no recommendation: its level could not be judged'), a('clomipramine', 3, 3, 'Watch clomipramine levels, ECG and seizures'), d('clomipramine', 3, 3, '422', 'Not oral', { name: 'Clomipramine IV', form: 1, id: 'r-cmiiv' }), o('r-cmissri', 'Clomipramine combined with an SSRI', 3, 4, '422', 'Watch clomipramine levels, ECG and seizures'), d('mirtazapine', 3, 4, '422', 'Used alone', { id: 'r-mir' }), d('duloxetine', 3, 4, '422', 'Used alone', { id: 'r-dul' }), d('ketamine', 3, 4, '422', 'IV, used alone. Fast but short-lived', { id: 'r-ket' }), d('inositol', 3, 4, '422', 'Used alone', { id: 'r-ino' }),
    o('r-caf', 'Caffeine, added on', 3, 3, '422'), o('r-mor', 'Morphine, added on', 3, 3, '422', 'Opioid: risk of dependence (the app’s caution)'), o('r-tra', 'Tramadol alone', 3, 4, '422', 'Serotonin syndrome if added to an SRI'), o('r-ato', 'Atorvastatin, added on', 3, 2, '423'), o('r-cel', 'Celecoxib, added on', 3, 3, '423'), o('r-dro', 'Dronabinol, added on', 3, 4, '422'), o('r-civ', 'Citalopram IV, added on', 3, 4, '422'),
    o('r-tro', 'Troriluzole, added on', 0, -2, '422'),
    a('olanzapine', -1, -1, 'Poor-quality meta-analyses. Decide case by case'), a('quetiapine', -1, -1, 'Poor-quality meta-analyses. Decide case by case'), a('paliperidone', -1, -2), a('nac', -1, -2), a('riluzole', -1, -3), a('buspirone', -1, -3), o('r-cmiiva', 'Clomipramine IV, added on', -1, -4, '422'), a('lithium', -1, -3, '', { p: '423' }), a('epa', -1, -4, '', { p: '423' }), d('clonazepam', -1, -3, '422', 'Used alone', { id: 'r-clz' }), d('venlafaxine', -1, -3, '422', 'Used alone', { id: 'r-ven' }), a('ketamine', -1, -4, 'IV or intranasal', { id: 'r-keta', name: 'Ketamine, added on' }), a('inositol', -1, -3, '', { id: 'r-inoa', name: 'Inositol, added on' }), o('r-nal', 'Naltrexone or buprenorphine, added on', -1, -3, '422'), o('r-pin', 'Pindolol, added on', -1, -2, '422'), o('r-min', 'Minocycline, added on', -1, -4, '422'), o('r-psi', 'Psilocybin', -1, 4, '422', 'Positive small studies, but safety concerns'), o('r-exe', 'Aerobic exercise, added on', -1, -3, '423') ]);
  T('oneu', 'o5', 'OCD: neuromodulation', 'Tables 4b (p. 424), 5a (p. 444) and 5b (p. 445)', [
    o('n-sma', 'rTMS, both pre-SMAs, low frequency', 1, 1, '424', 'Added on', { d: ['rtms'] }), o('n-dl', 'rTMS, both DLPFCs, high frequency', 1, 1, '424', 'Added on', { d: ['rtms'] }), o('n-rdl', 'rTMS, right DLPFC', 1, 1, '424', 'Added on. Low frequency works better', { d: ['rtms'] }),
    o('n-dtms', 'Deep TMS, high frequency', 2, 2, '424', 'Anterior cingulate and medial prefrontal cortex. Added on', { d: ['rtms'] }),
    o('n-tbs', 'Continuous theta burst, both SMAs, condensed', 3, 3, '424', 'Only studied without resistance', { d: ['rtms'] }), o('n-itbs', 'Intermittent theta burst, left DLPFC, or accelerated theta burst', 3, 4, '424', '', { d: ['rtms'] }), o('n-tdcs', 'tDCS added on, resistant OCD', 3, 3, '444', 'Three protocols', { d: ['tdcs'] }), o('n-ect', 'ECT', 3, 4, '445', 'Mainly for comorbid psychotic mood disorder, suicidality or catatonia', { d: ['ect'] }), o('n-dbs', 'Deep brain stimulation, refractory OCD', 3, 2, '445', 'Can be adjusted or switched off'), o('n-apn', 'Ablative neurosurgery, refractory OCD', 3, 4, '445', 'Permanent'),
    o('n-tdn', 'tDCS added on, without resistance', 0, -2, '444', '', { d: ['tdcs'] }),
    o('n-ldl', 'rTMS, left DLPFC', -1, -1, '424', '', { d: ['rtms'] }), o('n-ofc', 'rTMS, orbitofrontal cortex', -1, -1, '424', '', { d: ['rtms'] }), o('n-tbsx', 'Continuous theta burst, both SMAs, extended', -1, -3, '424', '', { d: ['rtms'] }), o('n-tbso', 'Continuous theta burst, orbitofrontal cortex, condensed', -1, -3, '424', '', { d: ['rtms'] }), o('n-mono', 'rTMS without other treatment', -1, -3, '424', '', { d: ['rtms'] }), o('n-tdm', 'tDCS without other treatment', -1, -3, '444', '', { d: ['tdcs'] }) ]);
  function k(id, l, lv, nt, x) { return d(id, l, lv, '454', nt, Object.assign({ id: 'k-' + id }, x || {})); }
  T('okid', 'o6', 'OCD in children and adolescents', 'Tables 6b (p. 450), 6c (p. 454) and 6d (p. 458)', [
    o('k-erp', 'CBT/ERP, in person', 1, 1, '450', '12 to 14 weekly sessions'), o('k-fam', 'Family-based CBT', 1, 2, '450'), k('escitalopram', 1, 1, '5–20 mg. After fluoxetine or sertraline, because of QT'), k('fluoxetine', 1, 1, '10–80 mg'), k('fluvoxamine', 1, 1, '25–300 mg'), k('sertraline', 1, 1, '25–200 mg; adolescents 50–300 mg'), o('k-both', 'SSRI and CBT together', 1, 1, '452', 'Moderate to severe OCD, or comorbidity'), o('k-addssri', 'After failed CBT: add an SSRI', 1, 2, '458'),
    k('paroxetine', 2, 1, '5–60 mg. Concern about suicidality'), k('clomipramine', 2, 1, '25–200 mg. Side effects and QT'), o('k-grp', 'Group CBT', 2, 3, '450'), o('k-web', 'CBT by webcam', 2, 3, '450'), o('k-int', 'Internet CBT', 2, 2, '450'), o('k-tel', 'CBT by telephone', 2, 2, '450'), o('k-more', 'After failed CBT: more or more frequent CBT', 2, 3, '458'),
    o('k-iop', 'After failed CBT: intensive outpatient care', 3, 4, '458'), o('k-addcbt', 'After a failed SSRI: add CBT/ERP, or intensive CBT', 3, 4, '458'), o('k-sw', 'After a failed SSRI: another SSRI, or clomipramine', 3, 4, '458'), d('aripiprazole', 3, 4, '458', 'Start at 2 mg', { adj: true, id: 'k-ari' }), d('risperidone', 3, 4, '458', 'Start at 0.5 mg', { adj: true, id: 'k-ris' }),
    d('riluzole', -1, -3, '458', '', { adj: true, id: 'k-ril' }), d('dcs', -1, -2, '458', 'The text (p. 455) says not recommended', { adj: true, id: 'k-dcs', tl: 0 }) ]);
  T('oold', 'o7', 'OCD in older adults', 'Section 7.2, pp. 457–460', [
    d('sertraline', 1, 4, '459', 'Start at 25–50% of the usual starting dose', { id: 'l-ser' }), d('escitalopram', 1, 4, '459', 'Care above 10 mg over 65 (p. 418)', { id: 'l-esc' }), d('citalopram', 1, 4, '459', 'Care above 20 mg over 65 (p. 418)', { id: 'l-cit' }), d('fluoxetine', 1, 4, '459', 'More interactions', { id: 'l-flx' }), d('fluvoxamine', 1, 4, '459', '', { id: 'l-flv' }), o('l-erp', 'CBT/ERP', 1, 4, '460', 'Adapt it: at home, by video, flexible'),
    d('paroxetine', 2, null, '459', 'Anticholinergic', { id: 'l-par', nd: 1 }), d('clomipramine', 2, null, '459', 'Anticholinergic and cardiac effects', { id: 'l-cmi', nd: 1 }), d('aripiprazole', 2, 4, '459', 'Lowest dose: stroke risk with antipsychotics', { adj: true, id: 'l-ari' }),
    d('lithium', 3, 4, '459', 'Case report', { adj: true, id: 'l-li' }), d('lamotrigine', 3, 4, '459', 'Case report', { adj: true, id: 'l-ltg' }), d('olanzapine', 3, 4, '459', 'Case report', { adj: true, id: 'l-ola' }), o('l-surg', 'DBS, ECT or ablative neurosurgery', 3, 4, '460', 'ECT and surgery only as a last resort') ]);
  T('oasd', 'o7', 'OCD with autism', 'Table 7b, p. 452', [
    d('fluoxetine', 1, 3, '452', 'Start low, go slow', { id: 'a-flx' }), d('fluvoxamine', 1, 2, '452', 'For OCD with restricted, repetitive behaviours', { id: 'a-flv' }), o('a-cbt', 'CBT, adapted', 2, 3, '452', 'The box under the table says first line for function-based CBT', { tl: 1 }),
    d('memantine', 3, 4, '452', '', { adj: true, id: 'a-mem' }), d('risperidone', 3, 4, '452', 'For OCD with restricted, repetitive behaviours', { adj: true, id: 'a-ris' }), o('a-dbs', 'Deep brain stimulation', 3, 4, '452'), o('a-dtms', 'Deep TMS, added on', 3, 4, '452', '', { d: ['rtms'] }) ]);

  /* Table 7a: lv = perinatal level. Drugs not studied in perinatal OCD have lv null and stay out of the drill. */
  var NS = 'Not studied in this period', ON = 'Outside this period: only as an add-on in resistant OCD';
  T('operi', 'o7', 'OCD in pregnancy and after birth', 'Table 7a, p. 451', [
    d('citalopram', 1, 4, '451', 'Level 1 outside this period. QT caution', { id: 'p-cit' }), d('escitalopram', 1, 4, '451', 'Level 1 outside this period', { id: 'p-esc' }), d('fluvoxamine', 1, 4, '451', 'Level 1 outside this period', { id: 'p-flv' }), d('sertraline', 1, 4, '451', 'Level 1 outside this period', { id: 'p-ser' }),
    d('clomipramine', 2, 4, '451', 'Level 1 outside this period', { id: 'p-cmi' }), d('fluoxetine', 2, 4, '451', 'Level 1 outside this period', { id: 'p-flx' }), d('risperidone', 2, 4, '451', ON + ' (level 1)', { adj: true, id: 'p-ris' }),
    d('paroxetine', 3, 4, '451', 'Level 1 outside this period. Perhaps more heart malformations and PPHN (p. 457)', { id: 'p-par' }), d('venlafaxine', 3, null, '451', NS + '. Level 2 outside this period', { id: 'p-ven', nd: 1 }),
    d('aripiprazole', 3, null, '451', NS + '. ' + ON + ' (level 1)', { adj: true, id: 'p-ari', nd: 1 }), d('haloperidol', 3, null, '451', NS + '. ' + ON + ' (level 3 here, level 2 in Table 4a)', { adj: true, id: 'p-hal', nd: 1 }), d('lamotrigine', 3, null, '451', NS + '. ' + ON + ' (level 1)', { adj: true, id: 'p-ltg', nd: 1 }), d('pregabalin', 3, null, '451', NS + '. ' + ON + ' (level 3)', { adj: true, id: 'p-pgb', nd: 1 }),
    d('paliperidone', 0, null, '451', NS + '. ' + ON + ' (negative, level 2)', { adj: true, id: 'p-pal', nd: 1 }),
    d('quetiapine', -1, 4, '451', 'Poor-quality evidence in resistant OCD', { adj: true, id: 'p-que' }), d('olanzapine', -1, null, '451', NS + '. Poor-quality evidence in resistant OCD', { adj: true, id: 'p-ola', nd: 1 }) ]);

  /* ---------- Patient-fit ---------- */
  CM.fitOad = [
    { id: 'old', t: 'Over 65, or on a thiazide', caut: ['o-citalopram', 'o-escitalopram', 'o-paroxetine', 'o-clomipramine'], say: 'QT dose limits are lower, and paroxetine and clomipramine are anticholinergic. Check sodium.', p: '416, 418, 458–459' },
    { id: 'qt', t: 'Heart disease or long QTc', caut: ['o-citalopram', 'o-escitalopram', 'o-clomipramine'], say: 'Monitor QTc, or choose another SSRI.', p: '416, 418' },
    { id: 'int', t: 'Takes several other medicines', caut: ['o-fluvoxamine', 'o-paroxetine', 'o-fluoxetine'], say: 'Fluvoxamine blocks CYP1A2 and 3A4, among others. Paroxetine and fluoxetine block CYP2D6.', p: '416' },
    { id: 'wt', t: 'Worried about weight gain', caut: ['o-paroxetine', 'o-clomipramine'], say: 'Paroxetine may cause more weight gain than other SSRIs. Clomipramine can cause it too.', p: '416' },
    { id: 'od', t: 'Risk of overdose, or epilepsy', caut: ['o-clomipramine'], say: 'Clomipramine is toxic in overdose, and can cause seizures and arrhythmia.', p: '416, 418' },
    { id: 'bp', t: 'High blood pressure', caut: ['o-venlafaxine'], say: 'Venlafaxine can raise blood pressure, above all at the high doses used in OCD.', p: '416' },
    { id: 'bul', t: 'Bulimia', fav: ['o-fluoxetine'], say: 'Treat both. Prefer fluoxetine.', p: '417, 423' },
    { id: 'hoa', t: 'Hoarding disorder', fav: ['o-venlafaxine', 'o-paroxetine'], say: 'Expert opinion, from small open trials.', p: '417, 421' },
    { id: 'bd', t: 'Bipolar disorder', caut: ['o-clomipramine'], say: 'Stabilize the mood first. Older studies advise against clomipramine. If you add an SSRI, watch for a switch, above all in the first 8 weeks.', p: '417, 420' },
    { id: 'preg', t: 'Pregnant or breastfeeding', fav: ['o-sertraline', 'o-escitalopram', 'o-citalopram', 'o-fluvoxamine'], caut: ['o-paroxetine'], say: 'These four are preferred. Paroxetine is third line.', p: '456' },
    { id: 'tic', t: 'Tics', say: 'The same first-line treatment. If tics are disabling, consider adding an antipsychotic to the SSRI.', p: '416–417' } ];
  CM.fitOth = [
    { id: 'sev', t: 'Severe OCD', fav: ['o-erp', 'o-ct'], caut: ['o-app', 'o-bib', 'o-icbt'], say: 'Offer therapy in person, with a therapist.', p: '431' },
    { id: 'far', t: 'No therapist nearby', fav: ['o-icbt'], say: 'Internet CBT is first line, and better with guidance.', p: '427, 431' },
    { id: 'ssri', t: 'Partial response to an SSRI', fav: ['o-erpadd'], say: 'Add CBT/ERP.', p: '419, 438–439' },
    { id: 'ref', t: 'Cannot face exposure', fav: ['o-ct', 'o-act', 'o-emdr'], say: 'Cognitive therapy is first line. ACT or EMDR are second line for those who cannot start or keep to CBT.', p: '419, 431' },
    { id: 'fam', t: 'Family joins in the rituals', fav: ['o-fam'], say: 'Work with the family to reduce accommodation.', p: '410, 415, 428' } ];
  CM.fitOcam = [ { id: 'ssri', t: 'Already takes an SSRI', fav: ['o-ash', 'o-kun', 'o-yog'], say: 'These were studied as add-ons. Interactions of herbal products need more study.', p: '420, 432–433' }, { id: 'can', t: 'Uses cannabis for OCD', caut: ['o-can'], say: 'It worked no better than placebo.', p: '420, 432' }, { id: 'sjw', t: 'Asks about St. John’s wort', caut: ['o-sjw'], say: 'It does not work in OCD.', p: '420, 432' } ];
  CM.fitOtr = [
    { id: 'noerp', t: 'Has never had proper ERP', fav: ['o-r-erp'], say: 'Offer it. It is first line, like an antipsychotic add-on.', p: '438–439' },
    { id: 'met', t: 'Overweight, or high metabolic risk', caut: ['o-r-risperidone', 'o-r-olanzapine', 'o-r-quetiapine'], say: 'Weight gain occurs with all three, and is greatest with olanzapine.', p: '435' },
    { id: 'qt', t: 'Long QTc or arrhythmia', caut: ['o-r-ondansetron', 'o-r-granisetron', 'o-r-clomipramine', 'o-r-high', 'o-r-civ'], say: 'Monitor ECG. Do not use citalopram at high doses.', p: '416, 436–437' },
    { id: 'rash', t: 'Rash on a medicine before', caut: ['o-r-lamotrigine'], say: 'Lamotrigine rarely causes a severe rash. Raise it slowly.', p: '435' },
    { id: 'sud', t: 'Substance use', caut: ['o-r-ket', 'o-r-mor', 'o-r-tra', 'o-r-methylphenidate', 'o-r-dro'], say: 'CANMAT warns about misuse of ketamine and stimulants. Caution with the opioids and dronabinol is this app’s own.', p: '435–436' },
    { id: 'fast', t: 'Needs a fast effect', fav: ['o-r-ket'], say: 'IV ketamine can work within hours, but not for long. Consider it when speed matters, as in severe OCD with suicidal thoughts, and other lines have failed.', p: '436' } ];
  CM.fitOneu = [
    { id: 'early', t: 'SSRI and CBT have failed', fav: ['o-n-sma', 'o-n-dl', 'o-n-rdl'], say: 'Consider rTMS now, not years later.', p: '442' },
    { id: 'sz', t: 'Epilepsy or brain injury, or on bupropion', caut: ['o-n-sma', 'o-n-dl', 'o-n-rdl', 'o-n-dtms', 'o-n-tbs', 'o-n-itbs'], say: 'These raise the risk of a seizure with TMS.', p: '440' },
    { id: 'bd', t: 'Bipolar disorder or impulsivity', caut: ['o-n-dbs'], say: 'DBS can cause hypomania and impulsivity.', p: '443–444' },
    { id: 'cat', t: 'Catatonia, suicidality or psychotic mood disorder too', fav: ['o-n-ect'], say: 'ECT treats these, more than OCD.', p: '445' },
    { id: 'follow', t: 'Cannot attend regularly', caut: ['o-n-dbs'], say: 'DBS needs careful programming and follow-up. Ablative surgery is often a one-off.', p: '443–444' } ];
  CM.fitOkid = [
    { id: 'sev', t: 'Severe OCD, or depression too', fav: ['o-k-both', 'o-k-fluoxetine', 'o-k-sertraline', 'o-k-fluvoxamine'], say: 'Start an SSRI early, alone or with CBT.', p: '447, 452' },
    { id: 'yng', t: 'Young child', fav: ['o-k-fam', 'o-k-erp'], caut: ['o-k-fluoxetine', 'o-k-sertraline', 'o-k-fluvoxamine', 'o-k-escitalopram'], say: 'Family-based CBT works from an early age. SSRIs cause more restlessness before puberty.', p: '449, 451' },
    { id: 'far', t: 'Lives far away', fav: ['o-k-web', 'o-k-tel', 'o-k-int'], say: 'Remote CBT is second line.', p: '450' },
    { id: 'tic', t: 'Tics', fav: ['o-k-erp'], say: 'Some data show better results with CBT, and less benefit from an SSRI alone. Findings are not consistent.', p: '453' },
    { id: 'pans', t: 'Sudden, dramatic onset', say: 'Consider PANS. The usual CBT and SSRIs come first. Antibiotics only for active infection.', p: '446, 452–453' } ];
  CM.fitOold = [
    { id: 'nsaid', t: 'Takes an NSAID or aspirin', caut: ['o-l-ser', 'o-l-esc', 'o-l-cit', 'o-l-flx', 'o-l-flv', 'o-l-par'], say: 'SSRIs raise the risk of gastric bleeding. Protect the stomach.', p: '458' },
    { id: 'na', t: 'Low sodium or kidney disease', caut: ['o-l-ser', 'o-l-esc', 'o-l-cit', 'o-l-flx', 'o-l-flv', 'o-l-par'], say: 'Check sodium, above all after a dose change.', p: '458' },
    { id: 'new', t: 'OCD began at about 50 or later', say: 'Look for a brain cause: neurological examination and imaging.', p: '457–458' },
    { id: 'cva', t: 'Past stroke', caut: ['o-l-ari', 'o-l-ola'], say: 'Antipsychotics raise the risk of stroke. Use the lowest dose.', p: '459' } ];
  CM.fitOperi = [ { id: 'more', t: 'An SSRI is not enough', fav: ['o-p-ris', 'o-p-cmi'], say: 'First raise the dose or add psychotherapy. If you must add a drug, the article names clomipramine or risperidone.', p: '457' }, { id: 'qt', t: 'Heart disease or long QTc', caut: ['o-p-cit', 'o-p-esc', 'o-p-cmi'], say: 'Monitor QTc, or choose sertraline or fluvoxamine.', p: '416, 418, 451' }, { id: 'again', t: 'May become pregnant again', caut: ['o-p-par'], say: 'Paroxetine is third line: perhaps more heart malformations. Think about the next pregnancy too.', p: '456–457' } ];
  CM.fitOasd = [ { id: 'act', t: 'Became restless on an SSRI', caut: ['o-a-flx', 'o-a-flv'], say: 'Activation is common in autism. Start low and go slow.', p: '461' }, { id: 'rrb', t: 'Restricted, repetitive behaviour stands out', fav: ['o-a-flv', 'o-a-ris'], say: 'Fluvoxamine is first line, although children may get more agitated. Risperidone is an add-on.', p: '452, 461' }, { id: 'talk', t: 'Finds it hard to describe thoughts', fav: ['o-a-cbt'], say: 'Adapt CBT: more sessions, less cognitive work, and help from caregivers.', p: '452, 460' } ];

  /* ---------- Next-step finder ---------- */
  CM.next.oad = { tab: 'First treatment', opts: [
    { id: 'new', t: 'New diagnosis, adult', step: 'CBT/ERP or an SSRI', first: 'Assess suicide risk, comorbidity, insight and family accommodation. Record a Y-BOCS.', say: ['Both work equally well in the short term. Decide together.', 'The SSRIs below are not ranked.'], l: 1, p: '413–415, 448' },
    { id: 'wk6', t: 'Under 12 weeks on an SSRI', step: 'Raise the dose and wait', say: ['Go to the highest dose that is tolerated and licensed.', 'Complete at least 12 weeks.'], p: '413, 416' },
    { id: 'bd', t: 'Bipolar disorder too', step: 'Stabilize the mood first', say: ['If OCD remains: CBT/ERP, TMS or an SSRI with a mood stabilizer.', 'Watch for a switch, above all in the first 8 weeks.'], p: '417, 420' },
    { id: 'well', t: 'Well on an SRI', step: 'Continue at least 12 months, perhaps indefinitely', say: ['If you stop, taper slowly with a relapse plan.', 'Do not rely on CBT to prevent relapse.'], p: '414–415, 424' } ] };
  CM.next.otr = { tab: 'Poor response', opts: [
    { id: 's2', t: 'First treatment was not enough', step: 'Add the other one, intensify or switch', first: 'Check the diagnosis, dose, time, adherence and comorbidity.', say: ['After an SSRI: add CBT/ERP, or switch to another SSRI or clomipramine.', 'After CBT/ERP: add or switch to an SSRI, or do more sessions.'], p: '431, 448' },
    { id: 's3', t: 'Still not enough', step: 'First-line add-ons, or TMS', say: ['If ERP has not been tried, offer it. It is a first-line add-on too.', 'Give an add-on at least 8 weeks.'], l: 1, p: '438–439, 448' },
    { id: 's4', t: 'First-line add-ons have failed', step: 'Second line', say: ['High-dose SSRI: not citalopram.'], l: 2, p: '436–438, 448' },
    { id: 's5', t: 'Second line has failed', step: 'Intensive inpatient care, DBS or neurosurgery', say: ['Surgery only for refractory, extremely severe OCD of more than 5 years.', 'After that, Figure 1 lists the remaining medication options.'], p: '442–443, 445, 448' } ] };
  CM.next.okid = { tab: 'Children', opts: [
    { id: 'new', t: 'Mild to moderate OCD', step: 'CBT/ERP with the family', say: ['12 to 14 weekly sessions.', 'Use an SSRI if therapy is not possible.'], p: '447, 450, 459' },
    { id: 'sev', t: 'Severe, or with comorbidity', step: 'CBT/ERP and an SSRI', say: ['Any first-line SSRI, but try fluoxetine or sertraline before escitalopram, because of QT.', 'Increase about every 3 weeks.'], p: '452, 454, 459' },
    { id: 'cbt', t: 'CBT was not enough', step: 'Add an SSRI', say: ['More or more frequent CBT is second line.'], p: '458' },
    { id: 'ssri', t: 'An SSRI was not enough', step: 'Add CBT/ERP, or switch', say: ['No option is first or second line here.', 'Later: clomipramine, or add aripiprazole or risperidone at a very low dose.'], p: '454–455, 458–459' },
    { id: 'sud', t: 'Started overnight', step: 'Consider PANS', first: 'Examine for infection and neurological signs.', say: ['CBT and an SSRI, as usual.', 'Antibiotics only for active infection. Immune treatment only in specialist care.'], p: '446, 452–453' } ] };

  CM.watch.oad = [['At least 12 weeks at the highest tolerated dose.', '416, 418'], ['Escitalopram 20 mg and citalopram 40 mg are the limits (QT).', '418'], ['Clomipramine: not above 250 mg.', '418'], ['Assess suicide risk in every patient.', '414'], ['Bipolar disorder: stabilize first.', '417'], ['Continue at least 12 months.', '415']];
  CM.watch.oth = [['Severe OCD: in person, with a therapist.', '431'], ['No group cognitive therapy.', '419'], ['Reassurance and relaxation are not ERP.', '419, 424–425'], ['Reduce family accommodation.', '415']];
  CM.watch.ocam = [['Nothing here is above third line.', '420'], ['No St. John’s wort for OCD.', '420'], ['Cannabis: no better than placebo.', '420, 432']];
  CM.watch.otr = [['Was it a real trial, and real ERP?', '433, 438–439'], ['Add-ons: at least 8 weeks.', '438'], ['Antipsychotic: weight, glucose, lipids.', '435'], ['Lamotrigine: raise slowly, rash.', '435'], ['Clomipramine with fluvoxamine: watch levels and QT (from the section on children).', '454']];
  CM.watch.oneu = [['Non-invasive options first.', '445'], ['TMS: ask about epilepsy, brain injury, alcohol, sleep loss and bupropion.', '440'], ['DBS: watch for hypomania.', '443–444'], ['Surgery only after more than 5 years of refractory OCD.', '442–443']];
  CM.watch.okid = [['Paroxetine is second line in children.', '454'], ['Warn about restlessness and suicidal thoughts.', '451–452'], ['Raise the dose every 3 weeks. Judge at 12 weeks.', '454'], ['Antipsychotic add-on: start at a very low dose, check metabolism.', '455'], ['Sudden onset: think of PANS.', '446']];
  CM.watch.oold = [['New at about 50 or later: brain imaging.', '457'], ['Start at 25 to 50% of the usual starting dose.', '458, 460'], ['Sodium, ECG, kidney function.', '458, 460'], ['Ask about eating, drinking and skin damage.', '457']];
  CM.watch.operi = [['Raise the dose or add psychotherapy before a second drug.', '456–457'], ['Citalopram and escitalopram: QT caution.', '418, 451'], ['Paroxetine is third line.', '451, 456'], ['Unwanted thoughts of harming the baby are not psychosis.', '456']];
  CM.watch.oasd = [['Start low, go slow.', '452'], ['Watch for activation on an SSRI.', '461'], ['Adapt CBT, and involve caregivers.', '452, 460']];

  /* ---------- Cases (invented) ---------- */
  add(CM.ladder, [
    { id: 'oc1', s: 'o2', title: 'Hands that are never clean', stem: 'Marco, 26, washes his hands 40 times a day for fear of making his family ill. He knows it is too much. His mother opens doors for him and tells him that he is clean. Y-BOCS is 24. He is otherwise well.', steps: [
      { q: 'What do you offer first?', o: [ ['CBT/ERP or an SSRI, as he prefers', 2, 'Both are first line, with similar short-term effect.'], ['Clomipramine', 1, 'It works, but is second line because of side effects.'], ['Risperidone', 0, 'Only as an add-on in resistant OCD.'], ['Relaxation training', 0, 'Not recommended for OCD.'] ], p: '413, 418–419' },
      { q: 'What do you tell his mother?', o: [ ['Slowly stop opening doors and giving reassurance, as part of the plan', 2, 'Accommodation keeps OCD going.'], ['Keep helping, because he suffers', 0, 'It is kind, but it feeds the illness.'], ['Punish the washing', 0, 'This adds conflict and does not treat OCD.'] ], p: '410, 415' },
      { q: 'He chooses sertraline. At 6 weeks on 100 mg he is a little better. What now?', o: [ ['Raise the dose and complete at least 12 weeks', 2, 'OCD needs higher doses and more time.'], ['Switch to fluoxetine', 0, 'It is too early to call it a failure.'], ['Add aripiprazole', 0, 'This comes after a full trial.'], ['Add ERP now', 1, 'Reasonable and helpful, but the dose still needs to go up.'] ], p: '413, 416, 419' } ] },
    { id: 'oc2', s: 'o4', title: 'Twelve weeks, and still counting', stem: 'Ivy, 33, took fluoxetine 80 mg for 14 weeks, and before that sertraline 200 mg for 12 weeks. She took both every day. Y-BOCS fell from 30 to 27. She has never seen a therapist.', steps: [
      { q: 'A therapist is available. Which add-on fits her best?', o: [ ['CBT/ERP', 2, 'First line, and it did better than risperidone in partial responders.'], ['Aripiprazole', 1, 'Also first line, and CANMAT does not rank the two. She has not had ERP yet, so that fits her better.'], ['Buspirone', 0, 'Negative trials.'], ['Olanzapine', 0, 'No recommendation can be made.'] ], p: '422–423, 438–439' },
      { q: 'She completes ERP, with some gain. Aripiprazole is added. When do you judge it?', o: [ ['After at least 8 weeks', 2, 'This is CANMAT’s minimum for an add-on.'], ['After 1 week', 0, 'Too early.'], ['After 2 years', 0, 'Too long without a review.'] ], p: '434, 438' },
      { q: 'It does not help enough. What is a good next step?', o: [ ['Add rTMS, or change to lamotrigine or memantine', 2, 'rTMS is first line as an add-on. Lamotrigine and memantine are second line.'], ['Deep brain stimulation', 0, 'Several options remain.'], ['Raise fluoxetine to 160 mg without an ECG or review', 0, 'High doses need a plan and monitoring.'], ['Troriluzole', 0, 'Not recommended.'] ], p: '422, 424, 438, 442' } ] },
    { id: 'oc3', s: 'o6', title: 'The girl who had to start again', stem: 'Sofia, 10, repeats her homework until it feels right. It takes 4 hours a night. She has mild tics. Her parents finish tasks for her. CY-BOCS is 22.', steps: [
      { q: 'How do you start?', o: [ ['CBT/ERP with her parents', 2, 'First line, and family involvement addresses the accommodation.'], ['Paroxetine', 0, 'Second line in children.'], ['Fluoxetine alone', 1, 'First line too, but some data show less benefit from an SSRI alone in children with tics.'], ['Haloperidol for the tics', 0, 'Mild tics do not need it, and it does not treat OCD first line.'] ], p: '447, 450, 453–454' },
      { q: 'After 14 sessions CY-BOCS is 20. What next?', o: [ ['Add an SSRI, such as sertraline', 2, 'First line after failed CBT (level 2).'], ['Continue CBT, more often', 1, 'Second line (level 3), so defensible.'], ['Stop treatment', 0, 'Many who respond late still do well.'], ['D-cycloserine', 0, 'It does not help.'] ], p: '453, 455, 458' },
      { q: 'She remits on sertraline and CBT. When do you consider tapering?', o: [ ['After about 12 months, slowly over months', 2, 'This is the advised minimum.'], ['After 4 weeks', 0, 'Relapse is likely.'], ['Never, in any child', 0, 'A taper is reasonable after a year of minimal symptoms.'] ], p: '452, 454–455' } ] },
    { id: 'oc4', s: 'o7', title: 'Checking at 66', stem: 'Mrs. Reyes, 66, began to check locks and count tiles 5 months ago. She never did this before. She walks more slowly and has fallen twice. She takes aspirin and a thiazide.', steps: [
      { q: 'What do you do first?', o: [ ['Neurological examination and brain imaging', 2, 'New OCD at this age may come from a brain disease.'], ['Start fluoxetine 60 mg', 0, 'Look for a cause first, and never start so high.'], ['Reassure her', 0, 'This is unusual and needs a work-up.'] ], p: '457–458' },
      { q: 'No treatable cause is found, and she needs medication. Which plan is safest?', o: [ ['Sertraline at 25 to 50% of the usual starting dose, with sodium and ECG checks', 2, 'First line, started low. The thiazide raises the risk of low sodium.'], ['Paroxetine at full dose', 0, 'Anticholinergic, second line, and too much.'], ['Clomipramine 150 mg', 0, 'Second line, with heart and fall risks.'] ], p: '416, 458–460' },
      { q: 'What about her aspirin?', o: [ ['Consider stomach protection', 2, 'SSRI and aspirin together raise the risk of gastric bleeding.'], ['Nothing', 0, 'There is a bleeding risk.'], ['Double it', 0, 'This would raise the risk.'] ], p: '458' } ] },
    { id: 'oc5', s: 'o3', title: 'Two illnesses, one order', stem: 'Jun, 29, has bipolar I disorder, now stable on lithium. He still prays the same sentence 200 times a day. Y-BOCS is 26.', steps: [
      { q: 'What do you add?', o: [ ['CBT/ERP', 2, 'It treats OCD without a known risk of a switch.'], ['An SSRI, with lithium at a full dose and close follow-up', 1, 'Also an option, but it needs monitoring for a switch.'], ['An SSRI, and stop lithium', 0, 'This risks mania.'], ['Clomipramine alone', 0, 'Older studies link it to switching.'] ], p: '417, 420' },
      { q: 'Later an SSRI is added. When is the risk of a switch watched most closely?', o: [ ['In the first 8 weeks', 2, 'CANMAT names this period.'], ['Only after a year', 0, 'Too late.'], ['There is no need', 0, 'Reports suggest more switches when both disorders are present.'] ], p: '420' } ] }
  ]);

  add(CM.traps, [
    ['oc-na', '“Unable to make a recommendation” means the same as “not recommended”.', false, 'It means weaker or doubtful evidence: only level 3 or 4 evidence of failure, or poor-quality data.', '407', 'o1'],
    ['oc-anx', 'In DSM-5-TR, OCD is an anxiety disorder.', false, 'It heads its own group, the obsessive-compulsive and related disorders.', '411', 'o2'],
    ['oc-men', 'Compulsions can be purely mental.', true, 'Counting, praying or repeating words silently are examples.', '408, 412', 'o2'],
    ['oc-50', 'Response in OCD needs a 50% drop in Y-BOCS.', false, '35% is enough. 50% is the usual rule in depression.', '415', 'o2'],
    ['oc-6w', 'An SSRI that has not worked after 6 weeks has failed in OCD.', false, 'Give it at least 12 weeks at the highest tolerated dose.', '413, 416', 'o2'],
    ['oc-pro', 'CBT protects against relapse when an SRI is stopped.', false, 'Do not rely on it (level 3 negative).', '415', 'o2'],
    ['oc-best', 'Escitalopram is the most effective SSRI for OCD.', false, 'No SSRI is better than another.', '415–416, 418', 'o3'],
    ['oc-cmi', 'Clomipramine is second line because it works less well.', false, 'It works well. Side effects and safety hold it back.', '416', 'o3'],
    ['oc-ven', 'Venlafaxine is first line for OCD, as it is for MDD.', false, 'Third line in the table.', '416, 418', 'o3'],
    ['oc-tic', 'A patient with OCD and tics needs an antipsychotic from the start.', false, 'Tics do not change the first treatment.', '416–417', 'o3'],
    ['oc-gct', 'Cognitive therapy works as well in a group as one to one.', false, 'In a group it is not recommended. ERP does work in groups.', '419', 'o3'],
    ['oc-net', 'Internet CBT is a first-line treatment for OCD.', true, 'Level 1, better with guidance.', '419, 427', 'o3'],
    ['oc-rel', 'Relaxation training is a reasonable alternative to ERP.', false, 'Not recommended (level 1 negative).', '419, 426', 'o3'],
    ['oc-comb', 'CBT/ERP with an SSRI works better than CBT/ERP alone in adults.', false, 'It beats an SSRI alone, not CBT alone.', '419, 429–430', 'o3'],
    ['oc-ttm', 'An SSRI is the best single drug for OCD with hair pulling.', false, 'An SSRI alone does not cover both. Add memantine or olanzapine to it, or use N-acetylcysteine.', '421', 'o3'],
    ['oc-clz', 'Clozapine can cause obsessive symptoms.', true, 'It is the antipsychotic most often linked to this.', '420', 'o3'],
    ['oc-sjw', 'St. John’s wort is third line for OCD.', false, 'Not recommended (level 2 negative).', '420', 'o3'],
    ['oc-int', 'Stopping sertraline after 10 days for nausea is a failed trial.', false, 'That is intolerance.', '433', 'o4'],
    ['oc-hal', 'Haloperidol is a first-line add-on in resistant OCD.', true, 'With aripiprazole and risperidone, although its evidence is one small study.', '422, 435', 'o4'],
    ['oc-ola', 'Olanzapine is a first-line add-on in resistant OCD.', false, 'No recommendation can be made.', '422, 434', 'o4'],
    ['oc-erp', 'In partial responders to an SRI, adding risperidone works better than adding ERP.', false, 'A drop of at least 25% in Y-BOCS was seen in 23% with risperidone and 80% with ERP.', '439', 'o4'],
    ['oc-li', 'Lithium added to an SSRI helps resistant OCD, as in resistant depression.', false, 'It did not help. In MDD it is a second-line add-on.', '423, 438', 'o4'],
    ['oc-nac', 'N-acetylcysteine is a second-line add-on in resistant OCD.', false, 'No recommendation can be made.', '422, 436', 'o4'],
    ['oc-tms', 'TMS for OCD should wait until everything else has failed.', false, 'Use it earlier, after an SSRI and CBT.', '442', 'o5'],
    ['oc-ldl', 'As in depression, the left DLPFC alone is the best rTMS target in OCD.', false, 'No recommendation can be made for the left side alone.', '424', 'o5'],
    ['oc-ect', 'ECT is a routine treatment for resistant OCD.', false, 'Use it mainly for comorbid conditions that respond to ECT.', '445', 'o5'],
    ['oc-dbs', 'Deep brain stimulation can be switched off if it causes problems.', true, 'This sets it apart from ablative surgery.', '444', 'o5'],
    ['oc-kpar', 'Paroxetine is first line for OCD at every age.', false, 'Second line in children and in older adults.', '454, 459', 'o6'],
    ['oc-kad', 'After a failed SSRI in a child, there is a clear first-line next step.', false, 'All options are third line.', '458', 'o6'],
    ['oc-kabx', 'Every child with PANDAS needs long-term antibiotics.', false, 'Only an active infection needs antibiotics.', '452–453', 'o6'],
    ['oc-kany', 'Children with OCD can always explain what they fear.', false, 'Young children may show compulsions only.', '445', 'o6'],
    ['oc-late', 'New OCD at 60 needs brain imaging.', true, 'Onset at about 50 or later is unusual, and may have an organic cause.', '457', 'o7'],
    ['oc-bab', 'A mother with OCD who fears harming her baby should be treated as psychotic.', false, 'Unwanted thoughts are typical of perinatal OCD.', '456', 'o7'],
    ['oc-pris', 'In perinatal OCD, risperidone is a second-line add-on, but aripiprazole is third line.', true, 'Outside the perinatal period both are first-line add-ons in resistant OCD. Aripiprazole has not been studied in perinatal OCD.', '422, 451', 'o7'],
    ['oc-asd', 'Lining up toys happily is a compulsion.', false, 'In autism such behaviour is comforting and has no feared outcome.', '412, 460', 'o7']
  ]);

  add(CM.why, [
    { id: 'oc-12', s: 'o2', t: 'Why wait 12 weeks in OCD, when depression is judged at 4?', a: ['OCD improves **slowly**. Three-quarters of the short-term gain comes in the first 6 weeks, and it goes on to week 12. Higher doses also work better, and they take time to reach.', 'A switch at 4 weeks would abandon drugs that were about to work.'], take: 'Higher dose, longer wait.', p: 'ocd:413, 416|mdd:669, 675' },
    { id: 'oc-cmi', s: 'o3', t: 'Why is clomipramine second line, when it may be the strongest drug?', a: ['Older trials made it look stronger, but **direct comparisons** with SSRIs show no clear difference. It is harder to tolerate, and more dangerous in overdose or with a heart problem.'], take: 'Equal benefit, more harm.', p: '416' },
    { id: 'oc-ven', s: 'o3', t: 'Why is venlafaxine third line here but first line in MDD?', a: ['In MDD it has strong placebo-controlled evidence. In OCD it has only been matched with other drugs, and the one small placebo trial was negative.', 'The doses needed in OCD also bring more side effects.'], take: 'Serotonin action is not enough: each use needs its own proof.', p: 'mdd:656|ocd:416, 418', infer: true },
    { id: 'oc-comb', s: 'o3', t: 'Why is CBT with an SSRI only second line in adults?', a: ['It is better than an SSRI alone, but **no better than CBT alone**. So CANMAT advises one effective treatment first.', 'In children with severe or comorbid OCD, the combination is first line.'], take: 'Start with one. Add when needed.', p: '419, 429–430, 452' },
    { id: 'oc-ap', s: 'o4', t: 'Why aripiprazole and risperidone, but not olanzapine or quetiapine?', a: ['The first two have the strongest pooled evidence. For the other two, pooled trials were **negative and of poor quality**, weight gain is greatest with olanzapine, and dropouts were high with quetiapine.', 'The article leaves room for a case-by-case choice.'], take: 'Do not treat the whole class as equal.', p: '434–435' },
    { id: 'oc-erp', s: 'o4', t: 'Why offer ERP before a second drug?', a: ['In people who had partly responded to an SRI, **80%** had at least a 25% drop in Y-BOCS with added ERP, against **23%** with risperidone. ERP also spares them metabolic side effects.'], take: 'CANMAT lists both as first line and does not rank them.', p: '435, 439', infer: true },
    { id: 'oc-tms', s: 'o5', t: 'Why does CANMAT want TMS earlier in OCD?', a: ['It seems to work better **before** the illness becomes resistant. It has few side effects, and does not ask the patient to face exposure.'], take: 'Do not save it for last.', p: '440–442' },
    { id: 'oc-dbs', s: 'o5', t: 'Deep brain stimulation or a capsulotomy?', a: ['Response is similar. DBS has better evidence and can be **reversed**, but it needs an implant, repeated programming, brings more impulsivity and agitation, and possibly more infection and hypomania.', 'Ablative surgery is usually done once, but it is **permanent**.'], take: 'The choice depends on the patient, not on efficacy.', p: '443–445' },
    { id: 'oc-kpar', s: 'o6', t: 'Why is paroxetine second line in children?', a: ['It works (level 1). But there is concern about **suicidality**, and the FDA has not approved it for OCD at this age.'], take: 'Safety moves it down, not efficacy.', p: '454' },
    { id: 'oc-old', s: 'o7', t: 'Why image the brain when OCD starts late?', a: ['OCD that begins around 50 or later is unusual. It can be the first sign of a stroke, infection or degenerative disease that affects the **frontal lobes or basal ganglia**.'], take: 'Late OCD is a neurological question first.', p: '457–458' }
  ]);

  CM.checks['ocd/o1'] = { e1how: ['unable', 'wait'], e1names: ['sri', 'sdm'] };
  CM.checks['ocd/o2'] = { e2what: ['obs', 'spec'], e2common: ['life', 'age'], e2sui: ['att'], e2ddx: ['ocpd', 'asd'], e2first: ['fl', 'tri'], e2meas: ['yb', 'rsp'], e2delay: ['dui'], e2keep: ['dur', 'cbtp'], e2fam: ['fa'] };
  CM.checks['ocd/o3'] = { e3ssri: ['six', 'qt', 'dser'], e3cmi: ['cmi', 'ven'], e3tic: ['tic'], e3com1: ['bd', 'sw'], e3com2: ['scz', 'ttm'], e3erp: ['erp'], e3ct: ['ct'], e3form: ['grp', 'icbt'], e3oth: ['two', 'no'], e3comb: ['com', 'dcs'], e3cam: ['cam'] };
  CM.checks['ocd/o4'] = { e4def: ['def', 'int'], e4step: ['add1', 'add2'], e4ap: ['third', 'wks'], e4cbt: ['erpv'], e4sec: ['hid', 'mem'], e4third: ['nac', 'tro'], e4ket: ['ketm'] };
  CM.checks['ocd/o5'] = { e5sum: ['dt', 'td'], e5tms: ['rt', 'wh', 'sz'], e5tdcs: ['ec'], e5dbs: ['cr', 'dv', 'hy'] };
  CM.checks['ocd/o6'] = { e6look: ['yng'], e6first: ['kfl', 'spc'], e6med: ['kss', 'kst', 'kdur'], e6non: ['kcb', 'kfs'], e6pans: ['pan', 'ptx'] };
  CM.checks['ocd/o7'] = { e7preg: ['pfl', 'mis', 'pad'], e7old: ['late', 'ofl', 'ost'], e7asd: ['aut', 'acb'] };
  CM.checks['ocd/o8'] = { e8gap: ['gap'] };
  Object.assign(CM.two, { 'ocd/o1': [1, 2], 'ocd/o2': [0, 1, 3, 4, 6, 7], 'ocd/o3': [0, 1, 2, 4, 8, 9], 'ocd/o4': [2, 3, 4, 5, 6], 'ocd/o5': [0, 1, 4, 6], 'ocd/o6': [0, 1, 2, 3, 6], 'ocd/o7': [0, 2, 3, 5], 'ocd/o8': [0, 1] });

  add(CM.numbers, CM.from('ocd', [
    ['How common', 'Lifetime prevalence of OCD', '1.3 to 2.4%', '408', ['0.01 to 0.05%', '8 to 10%', '20 to 25%']], ['How common', 'Adults with OCD in clinics who have another disorder', 'About 70%', '417', ['About 5%', 'About 20%', 'About 99%']], ['How common', 'Peak age of onset of OCD', '14.5 years', '409', ['4 years', '35 years', '52 years']], ['Suicide', 'Lifetime suicide attempts in OCD', 'About 1 in 8', '411', ['About 1 in 2', 'About 1 in 80', 'About 1 in 500']],
    ['Diagnosis', 'Severe OCD on the Y-BOCS', '30 or more', '413', ['10 or more', '16 or more', '60 or more']], ['Targets', 'Full response in OCD: drop in Y-BOCS', '35% or more', '415', ['10% or more', '50% or more', '80% or more']], ['Targets', 'Remission of OCD on the Y-BOCS', '10 or less', '413', ['0', '16 or less', '25 or less']],
    ['Time to act', 'Untreated OCD in adults, average', '7 to 10 years', '409, 414', ['3 to 6 months', '1 to 2 years', '30 to 40 years']], ['Time to act', 'Shortest adequate SSRI trial in OCD', '12 weeks', '413, 416', ['2 weeks', '4 weeks', '12 months']], ['Time to act', 'Shortest trial of an add-on in resistant OCD', '8 weeks', '434, 438', ['1 week', '3 weeks', '6 months']], ['Time to act', 'Shortest SRI treatment after response in OCD', '12 months', '414–415', ['4 weeks', '3 months', '10 years']], ['Time to act', 'OCD: duration before surgery is considered', 'More than 5 years', '442–443', ['More than 6 months', 'More than 1 year', 'More than 25 years']],
    ['Therapy dose', 'Standard first course of CBT/ERP for OCD', '12 to 14 sessions', '415, 431', ['2 to 3 sessions', '30 to 40 sessions', '50 to 60 sessions']],
    ['Treatment dose', 'Sertraline for OCD in adults', '100 to 200 mg', '418', ['25 to 50 mg', '5 to 20 mg', '400 to 800 mg']], ['Treatment dose', 'Fluvoxamine for OCD in adults', '200 to 300 mg', '418', ['25 to 50 mg', '10 to 20 mg', '600 to 900 mg']], ['Treatment dose', 'Highest recommended dose of escitalopram in OCD', '20 mg', '418', ['5 mg', '60 mg', '100 mg']], ['Treatment dose', 'Highest advised dose of clomipramine in OCD', '250 mg', '418', ['25 mg', '75 mg', '600 mg']], ['Treatment dose', 'Memantine as an add-on in resistant OCD', '20 mg', '436', ['2 mg', '100 mg', '400 mg']],
    ['Response', 'SRI-resistant patients helped by an added antipsychotic', 'About one-third', '434', ['About 2%', 'About three-quarters', 'Nearly all']], ['Response', 'At least a 25% drop in Y-BOCS when ERP is added after a partial SRI response', '80%', '439', ['5%', '23%', '40%']], ['Response', 'Patients who do not respond well enough to first- or second-line medication', '40 to 60%', '433', ['1 to 5%', '10 to 15%', '90 to 95%']],
    ['Recurrence', 'Relapse after an SRI is switched to placebo', '32 to 94%', '424', ['0 to 2%', '3 to 9%', '10 to 15%']], ['Side effects', 'Seizures with TMS', 'Under 1%', '440', ['About 5%', 'About 15%', 'About 30%']], ['Side effects', 'Serious adverse events with deep brain stimulation', 'About 31%', '443–444', ['About 0.1%', 'About 3%', 'About 90%']],
    ['Youth', 'How often to raise an SSRI in a child with OCD', 'Every 3 weeks', '451, 454', ['Every day', 'Every 3 months', 'Once a year']], ['Youth', 'Starting dose of aripiprazole as an add-on in a child with OCD', '2 mg', '455', ['10 mg', '15 mg', '30 mg']], ['Youth', 'Other changes needed for PANS, besides OCD or restricted eating', 'At least 2', '446', ['None', 'At least 5', 'All 7']], ['Older adults', 'SSRI starting dose in older adults with OCD', '25 to 50% of the usual starting dose', '458, 460', ['The full dose', '75 to 90% of the usual', 'Twice the usual']]
  ]));
  add(CM.clash, [
    ['o3', 'Line of venlafaxine', 'Text p. 416: second line', 'Table 3c (p. 418): third line', 'Shows third line. The drill accepts both.'],
    ['o3', 'CBT/ERP added to an SSRI', 'Table 3h (p. 419): second line, level 2', 'Table 4a (p. 423): first line, level 1, in resistant OCD', 'Shows each in its own table. The difference is how much treatment has already failed.'],
    ['o3', 'OCD-specific yoga', 'Text p. 433: level 3', 'Table 3i (p. 420): level 4', 'Shows the table. The drill accepts both.'],
    ['o4', 'How many failed trials make OCD resistant', 'Text p. 433: 1 or 2 failed SSRI trials', 'Text p. 438: at least 2', 'Teaches 1 or 2, and says that definitions differ.'],
    ['o4', 'N-acetylcysteine and others across tables', 'Table 3b (p. 417): considered for hair pulling and skin picking', 'Table 4a (p. 422): no recommendation in resistant OCD', 'Both are right. They are different disorders.'],
    ['o4', 'Topiramate as an add-on', 'Table 4a (p. 422): third line', 'Text p. 463: named among second-line add-ons', 'Follows the table.'],
    ['o5', 'Theta burst stimulation', 'Text pp. 441–442: no target or type can be recommended', 'Table 4b (p. 424): three protocols are third line', 'Shows third line, and says that none is clearly best.'],
    ['o6', 'Are all SSRIs equal in children?', 'Text p. 451: all are first line', 'Table 6c (p. 454): paroxetine is second line', 'Follows the table.'],
    ['o6', 'D-cycloserine in children', 'Text p. 455: not recommended', 'Table 6d (p. 458): unable to recommend', 'Shows the table. The drill accepts both.'],
    ['o6', 'Clomipramine after a failed SSRI in children', 'Text p. 454: a second-line option', 'Table 6d (p. 458): third line', 'Follows the table for non-response, and Table 6c for first use.'],
    ['o7', 'Highest dose of citalopram', 'Table 3c (p. 418): 40 mg', 'Note under Table 7a (p. 451): 20 mg, the same figures that Table 3c gives for escitalopram', 'Teaches 40 mg, and 20 mg for escitalopram. The note under Table 7a looks like a mix-up.'],
    ['o7', 'Level of evidence for added haloperidol', 'Table 4a (p. 422) and text p. 435: level 2', 'Table 7a (p. 451): level 3', 'Shows level 2.'],
    ['o7', 'CBT for OCD with autism', 'Table 7b (p. 452): second line', 'The box under it: function-based CBT is the first-line psychological treatment', 'Shows second line. The drill accepts both.'],
    ['o2', 'Relapse prevention: for how long?', 'Text pp. 414–415: at least 12 months, possibly indefinitely', 'Table 3c (p. 418): consider it indefinite in many patients', 'Teaches at least 12 months, possibly indefinitely.']
  ]);

  /* ---------- Same drug, different answer ---------- */
  var U = 'No recommendation';
  CM.contrast.mocd = [ ['Sertraline', 'First line, 50–200 mg', 'First line, 100–200 mg', 'mdd:656|ocd:418', ''], ['Fluvoxamine', 'First line, 100–300 mg', 'First line, 200–300 mg', 'mdd:656|ocd:418', ''], ['Paroxetine', 'First line, 20–50 mg', 'First line, 40–60 mg', 'mdd:656|ocd:418', ''], ['Venlafaxine', 'First line, 75–225 mg', 'Third line, 150–300 mg', 'mdd:656|ocd:418', 'oc-ven'], ['Clomipramine', 'Second line, 150–300 mg', 'Second line, 100–250 mg', 'mdd:656|ocd:418', 'oc-cmi'], ['Time before you change it', '4 weeks without early improvement', 'At least 12 weeks', 'mdd:669, 675|ocd:413, 416', 'oc-12'], ['Response', 'A 50% drop on the scale', 'A 35% drop in Y-BOCS', 'mdd:669|ocd:415', ''], ['Lithium, added on', 'Second line', U, 'mdd:676|ocd:423', ''], ['Quetiapine or olanzapine, added on', 'Second line', U, 'mdd:676|ocd:422', 'oc-ap'] ];
  CM.contrast.pocd = [ ['Citalopram, escitalopram, fluvoxamine, sertraline', 'First line', 'First line', 'First line', 'ocd:418|per:458', ''], ['Fluoxetine', 'First line', 'Second line', 'Second line', 'ocd:418|per:458', ''], ['Paroxetine', 'First line', 'Third line', 'Third line', 'ocd:418|per:458', 'pr-par'], ['Clomipramine', 'Second line', 'Second line', 'Second line', 'ocd:418|per:458', ''], ['Risperidone, added on', 'First line in resistant OCD', 'Second line', 'Second line', 'ocd:422, 451', ''], ['Aripiprazole, added on', 'First line in resistant OCD', 'Third line', 'Third line', 'ocd:422, 451', ''] ];
  CM.contrast.aocd = [ ['Fluoxetine, sertraline, fluvoxamine', 'First line', 'First line', 'First line', '418, 454, 459', ''], ['Escitalopram', 'First line', 'First line, but after fluoxetine or sertraline', 'First line, with care above 10 mg', '418, 454, 459', ''], ['Paroxetine', 'First line', 'Second line', 'Second line', '418, 454, 459', 'oc-kpar'], ['Aripiprazole, added on', 'First line in resistant OCD', 'Third line', 'Second line', '422, 458–459', ''], ['CBT/ERP with an SSRI', 'Second line', 'First line if severe or comorbid', 'Not listed', '419, 452', 'oc-comb'] ];

  var P = CM.drugPearls;
  function pearl(id, t, p) { P[id] = (P[id] || []).concat(CM.from('ocd', [[t, p]])); }
  pearl('sertraline', 'OCD: 100 to 200 mg. Prevents relapse (level 1). A common first choice in children, pregnancy and older adults.', '418, 423, 454, 456, 459');
  pearl('fluoxetine', 'OCD: 20 to 80 mg. Only 60 mg prevented relapse. Preferred with bulimia, and first line with autism.', '418, 423, 452');
  pearl('fluvoxamine', 'OCD: 200 to 300 mg. Many interactions. It raises clomipramine levels.', '416, 418, 454');
  pearl('paroxetine', 'OCD: 40 to 60 mg. First line in adults, second line in children and older adults.', '418, 454, 459');
  pearl('escitalopram', 'OCD: 10 to 20 mg. Higher doses worked in trials, but QT limits the dose.', '418');
  pearl('citalopram', 'OCD: 20 to 40 mg. Do not choose it for a high-dose strategy (QT).', '418, 436–437');
  pearl('clomipramine', 'OCD: second line, 100 to 250 mg. Above 250 mg, seizures and arrhythmia increase.', '416, 418');
  pearl('venlafaxine', 'OCD: third line, 150 to 300 mg. There is no good placebo-controlled proof.', '416, 418');
  pearl('aripiprazole', 'Resistant OCD: first-line add-on. Judge after at least 8 weeks. In children, start at 2 mg.', '434, 438, 455');
  pearl('risperidone', 'Resistant OCD: first-line add-on. In children, start at 0.5 mg and check weight and glucose.', '434, 438, 455');
  pearl('haloperidol', 'Resistant OCD: first-line add-on, but the evidence is one small study.', '422, 435');
  pearl('olanzapine', 'Resistant OCD: no recommendation as an add-on. Most weight gain of its class.', '422, 434–435');
  pearl('quetiapine', 'Resistant OCD: no recommendation as an add-on.', '422, 434');
  pearl('clozapine', 'Can start or worsen obsessive symptoms. Consider adding an SRI, aripiprazole or both. Lowering the dose may worsen psychosis.', '420–421');
  pearl('lamotrigine', 'Resistant OCD: second-line add-on. Raise slowly.', '435, 438');
  pearl('memantine', 'Resistant OCD: second-line add-on, 20 mg a day. Mild, short-lived side effects.', '436, 438');
  pearl('ondansetron', 'Resistant OCD: third-line add-on. One larger low-dose trial was stopped because it did not work. Monitor QTc in patients at risk.', '422, 437');
  pearl('granisetron', 'Resistant OCD: third-line add-on. Monitor QTc in patients at risk.', '422, 437');
  pearl('methylphenidate', 'Resistant OCD: third-line add-on, also without ADHD.', '421–422, 435');
  pearl('riluzole', 'Resistant OCD: no better than placebo.', '436');
  pearl('inositol', 'OCD: third line when used alone. No recommendation as an add-on.', '420, 422');
  pearl('dcs', 'Little or no benefit when added to ERP, in adults or children.', '429, 436, 455');
  pearl('nac', 'Resistant OCD: no recommendation. May be considered for hair pulling or skin picking.', '417, 422, 436');
  pearl('lithium', 'Resistant OCD: did not help as an add-on.', '438');
  pearl('ketamine', 'Resistant OCD: IV alone is third line. Fast, short-lived, and can be misused.', '422, 436');
  pearl('rtms', 'OCD: first-line add-on at both pre-SMAs, both DLPFCs or the right DLPFC. Use it after an SSRI and CBT have failed.', '424, 442');
  pearl('ect', 'OCD: not routine. Consider it for comorbid psychotic mood disorder, suicidality or catatonia.', '445');
  pearl('tdcs', 'OCD: third-line add-on, only in resistant OCD.', '442, 444');
})();
