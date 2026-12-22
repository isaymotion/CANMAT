/* Bipolar 2018 ratings as data. Everything the ranking tools show is built from here.
   Evidence: 1-4 = level, negative = level N negative, null = no data (n.d.). Concerns: 0 to 3 = - / + / ++ / +++.
   cols order for mania (Table 12, p. 111): acute mania, prevent any episode, prevent mania, prevent depression, acute depression |
   acute safety, acute tolerability, maintenance safety, maintenance tolerability | risk of depressive switch.
   n = footnote marks per column index. */
CM.tables = {
  mania: { id: 'mania', g: 'bd', s: '3', title: 'Acute mania', src: 'Table 12, p. 111', own: {},
    cols: [
      { k: 'am', t: 'Acute mania', kind: 'ev' }, { k: 'pa', t: 'Prevent any episode', kind: 'ev' }, { k: 'pm', t: 'Prevent mania', kind: 'ev' }, { k: 'pd', t: 'Prevent depression', kind: 'ev' }, { k: 'ad', t: 'Acute depression', kind: 'ev' },
      { k: 'as', t: 'Safety, acute', kind: 'con' }, { k: 'at', t: 'Tolerability, acute', kind: 'con' }, { k: 'ms', t: 'Safety, maintenance', kind: 'con' }, { k: 'mt', t: 'Tolerability, maintenance', kind: 'con' }, { k: 'sw', t: 'Depressive switch', kind: 'con' } ],
    notes: { a: 'Did not separate from placebo in people with an index manic episode; no studies in index depression.', c: 'No controlled trials, but clinical experience suggests it is useful.', d: 'Did not separate from placebo on core symptoms of depression.', e: 'Use divalproex and carbamazepine with caution in women of childbearing age.' },
    /* The PDF marks aripiprazole and paliperidone "a" and aripiprazole + Li/DVP "b" in this column; its footnote b carries the wording used here for all three
       (footnote a is about choosing combination therapy). Keys below are this app's own. */
    rows: [
      { id: 'li', name: 'Lithium', line: 1, grp: 'mono', d: ['lithium'], v: [1,1,1,1,2, 1,1,2,2,0] },
      { id: 'qtp', name: 'Quetiapine', line: 1, grp: 'mono', d: ['quetiapine'], v: [1,1,1,1,1, 1,2,2,2,0] },
      { id: 'dvp', name: 'Divalproex', line: 1, grp: 'mono', d: ['divalproex'], v: [1,1,3,2,2, 0,1,2,1,0], n: { 7: 'e' } },
      { id: 'asn', name: 'Asenapine', line: 1, grp: 'mono', d: ['asenapine'], v: [1,2,2,2,null, 0,1,0,1,0] },
      { id: 'ari', name: 'Aripiprazole', line: 1, grp: 'mono', d: ['aripiprazole'], v: [1,2,2,null,-1, 0,1,0,1,0], n: { 3: 'a' } },
      { id: 'pal', name: 'Paliperidone (>6 mg)', line: 1, grp: 'mono', d: ['paliperidone'], v: [1,2,2,null,null, 0,1,1,2,0], n: { 3: 'a' } },
      { id: 'ris', name: 'Risperidone', line: 1, grp: 'mono', d: ['risperidone'], v: [1,4,4,null,null, 0,1,1,2,0] },
      { id: 'car', name: 'Cariprazine', line: 1, grp: 'mono', d: ['cariprazine'], v: [1,null,null,null,1, 0,1,0,0,0] },
      { id: 'qtpc', name: 'Quetiapine + Li/DVP', line: 1, grp: 'combo', d: ['quetiapine','lithium','divalproex'], v: [1,1,1,1,4, 1,2,3,2,0], n: { 4: 'c', 7: 'e' } },
      { id: 'aric', name: 'Aripiprazole + Li/DVP', line: 1, grp: 'combo', d: ['aripiprazole','lithium','divalproex'], v: [2,2,2,null,4, 1,1,2,2,0], n: { 3: 'a', 7: 'e' } },
      { id: 'risc', name: 'Risperidone + Li/DVP', line: 1, grp: 'combo', d: ['risperidone','lithium','divalproex'], v: [1,4,4,null,4, 1,2,3,2,0], n: { 7: 'e' } },
      { id: 'asnc', name: 'Asenapine + Li/DVP', line: 1, grp: 'combo', d: ['asenapine','lithium','divalproex'], v: [2,4,4,null,4, 1,1,2,1,0], n: { 7: 'e' } },
      { id: 'olz', name: 'Olanzapine', line: 2, grp: 'second', d: ['olanzapine'], v: [1,1,1,1,1, 1,2,3,2,0], n: { 4: 'd' } },
      { id: 'cbz', name: 'Carbamazepine', line: 2, grp: 'second', d: ['carbamazepine'], v: [1,2,2,2,3, 2,1,2,2,0], n: { 7: 'e' } },
      { id: 'olzc', name: 'Olanzapine + Li/DVP', line: 2, grp: 'second', d: ['olanzapine','lithium','divalproex'], v: [1,4,4,4,null, 1,2,3,2,0], n: { 7: 'e' } },
      { id: 'lidvp', name: 'Lithium + divalproex', line: 2, grp: 'second', d: ['lithium','divalproex'], all: true, v: [3,3,3,null,null, 1,2,2,2,0] },
      { id: 'zip', name: 'Ziprasidone', line: 2, grp: 'second', d: ['ziprasidone'], v: [1,4,4,null,-1, 2,2,2,1,0] },
      { id: 'hal', name: 'Haloperidol', line: 2, grp: 'second', d: ['haloperidol'], v: [1,null,4,-4,null, 1,2,3,2,2] },
      { id: 'ect', name: 'ECT', line: 2, grp: 'second', d: ['ect'], v: [3,4,4,4,4, 1,2,1,2,0] }
    ],
    /* Table 13, p. 113, and text p. 113. line: 3 third, 0 not recommended, -1 no specific recommendation */
    other: [
      { id: 'cbzc', name: 'Carbamazepine or oxcarbazepine + Li/DVP', line: 3, lv: 3, d: ['carbamazepine','oxcarbazepine','lithium','divalproex'], p: '112–113' },
      { id: 'cpz', name: 'Chlorpromazine', line: 3, lv: 2, d: ['chlorpromazine'], p: '112–113' },
      { id: 'clo', name: 'Clonazepam', line: 3, lv: 2, d: ['clonazepam'], p: '112–113' },
      { id: 'clz', name: 'Clozapine', line: 3, lv: 4, d: ['clozapine'], p: '112–113' },
      { id: 'halc', name: 'Haloperidol + Li/DVP', line: 3, lv: 2, d: ['haloperidol','lithium','divalproex'], p: '112–113' },
      { id: 'rtms', name: 'rTMS (with medication)', line: 3, lv: 3, d: ['rtms'], p: '113' },
      { id: 'tam', name: 'Tamoxifen', line: 3, lv: 2, d: ['tamoxifen'], p: '112–113' },
      { id: 'tamc', name: 'Tamoxifen + Li/DVP', line: 3, lv: 2, d: ['tamoxifen','lithium','divalproex'], p: '112–113' },
      { id: 'allo', name: 'Allopurinol', line: 0, lv: -1, d: [], p: '113' },
      { id: 'esl', name: 'Eslicarbazepine / licarbazepine', line: 0, lv: -2, d: [], p: '113' },
      { id: 'gbp', name: 'Gabapentin', line: 0, lv: -2, d: ['gabapentin'], p: '113' },
      { id: 'ltg', name: 'Lamotrigine', line: 0, lv: -1, d: ['lamotrigine'], p: '113' },
      { id: 'om3', name: 'Omega-3 fatty acids', line: 0, lv: -1, d: [], p: '113' },
      { id: 'tpm', name: 'Topiramate', line: 0, lv: -1, d: ['topiramate'], p: '113' },
      { id: 'vnd', name: 'Valnoctamide', line: 0, lv: -2, d: [], p: '113' },
      { id: 'zns', name: 'Zonisamide', line: 0, lv: -2, d: [], p: '113' },
      { id: 'palc', name: 'Paliperidone + Li/DVP', line: -1, lv: -2, d: ['paliperidone','lithium','divalproex'], p: '113' },
      { id: 'zipc', name: 'Ziprasidone + Li/DVP', line: -1, lv: -2, d: ['ziprasidone','lithium','divalproex'], p: '113' },
      { id: 'olzcbz', name: 'Olanzapine + carbamazepine', line: -1, lv: -2, d: ['olanzapine','carbamazepine'], all: true, p: '113' },
      { id: 'riscbz', name: 'Risperidone + carbamazepine', line: -1, lv: -3, d: ['risperidone','carbamazepine'], all: true, p: '113' }
    ] },
  /* Table 14, p. 116 (an image in the PDF, transcribed by eye). Cols: acute depression, prevent any episode, prevent depression, prevent mania, acute mania |
     acute safety, acute tolerability, maintenance safety, maintenance tolerability | risk of manic or hypomanic switch.
     One ranked list: monotherapies and add-ons together. tx = level printed in the text when it differs from the table. x = text to show in place of the rating. */
  dep: { id: 'dep', g: 'bd', s: '4', title: 'Acute bipolar I depression', src: 'Table 14, p. 116', own: {},
    cols: [
      { k: 'ad', t: 'Acute depression', kind: 'ev' }, { k: 'pa', t: 'Prevent any episode', kind: 'ev' }, { k: 'pd', t: 'Prevent depression', kind: 'ev' }, { k: 'pm', t: 'Prevent mania', kind: 'ev' }, { k: 'am', t: 'Acute mania', kind: 'ev' },
      { k: 'as', t: 'Safety, acute', kind: 'con' }, { k: 'at', t: 'Tolerability, acute', kind: 'con' }, { k: 'ms', t: 'Safety, maintenance', kind: 'con' }, { k: 'mt', t: 'Tolerability, maintenance', kind: 'con' }, { k: 'sm', t: 'Manic switch', kind: 'con' } ],
    /* a to d are the article's own footnotes; e to g are this app's */
    notes: { a: 'Rated lower because there was only a trend for superiority on the main outcome.', b: 'Effective when the index episode was depressive.', c: 'The negative trial probably had methodological problems; the rating is expert opinion.', d: 'Use divalproex and carbamazepine with caution in women of childbearing age.',
      e: 'The text on p. 118 rates ECT level 3.', f: 'The text on p. 119 rates cariprazine level 2.', g: 'Printed as ++/+ in the article, without an explanation. Sorted here as ++.' },
    rows: [
      { id: 'dqtp', name: 'Quetiapine', line: 1, grp: 'dfirst', d: ['quetiapine'], v: [1,1,1,1,1, 1,2,2,2,0] },
      { id: 'dlurc', name: 'Lurasidone + Li/DVP', line: 1, grp: 'dfirst', d: ['lurasidone','lithium','divalproex'], v: [1,3,3,4,null, 1,2,2,2,0], n: { 1: 'a', 2: 'b', 3: 'c', 7: 'd', 8: 'g' }, x: { 8: '++/+' } },
      { id: 'dli', name: 'Lithium', line: 1, grp: 'dfirst', d: ['lithium'], v: [2,1,1,1,1, 1,1,2,2,0] },
      { id: 'dltg', name: 'Lamotrigine', line: 1, grp: 'dfirst', d: ['lamotrigine'], v: [2,1,1,2,-1, 2,0,0,0,0] },
      { id: 'dlur', name: 'Lurasidone', line: 1, grp: 'dfirst', d: ['lurasidone'], v: [2,4,4,4,null, 0,1,0,1,0] },
      { id: 'dltga', name: 'Lamotrigine (adjunctive)', line: 1, grp: 'dfirst', adj: true, d: ['lamotrigine'], v: [2,4,4,4,-4, 2,1,2,2,0] },
      { id: 'ddvp', name: 'Divalproex', line: 2, grp: 'dsecond', d: ['divalproex'], v: [2,1,2,3,1, 0,1,2,1,0], n: { 7: 'd' } },
      { id: 'dssri', name: 'SSRI or bupropion (adjunctive)', line: 2, grp: 'dsecond', adj: true, main: 'antidepressants', d: ['antidepressants','fluoxetine','sertraline','escitalopram','paroxetine','bupropion'], v: [1,null,4,null,null, 0,1,0,1,1] },
      { id: 'dect', name: 'ECT', line: 2, grp: 'dsecond', d: ['ect'], tx: 3, v: [4,4,4,4,3, 1,2,1,2,0], n: { 0: 'e' } },
      { id: 'dcar', name: 'Cariprazine', line: 2, grp: 'dsecond', d: ['cariprazine'], tx: 2, v: [1,null,null,null,1, 0,1,0,0,0], n: { 0: 'f' } },
      { id: 'dofc', name: 'Olanzapine-fluoxetine', line: 2, grp: 'dsecond', d: ['olanzapine','fluoxetine'], all: true, v: [2,null,null,null,null, 1,2,3,1,1] }
    ],
    /* Table 15, p. 119, and text pp. 119-120 */
    other: [
      { id: 'daria', name: 'Aripiprazole (adjunctive)', line: 3, lv: 4, adj: true, d: ['aripiprazole'], p: '119' },
      { id: 'darm', name: 'Armodafinil (adjunctive)', line: 3, lv: 4, adj: true, d: ['armodafinil'], p: '118–119' },
      { id: 'dasn', name: 'Asenapine (adjunctive)', line: 3, lv: 4, adj: true, d: ['asenapine'], p: '119' },
      { id: 'dcbz', name: 'Carbamazepine', line: 3, lv: 2, d: ['carbamazepine'], p: '119' },
      { id: 'depa', name: 'EPA (adjunctive)', line: 3, lv: 2, adj: true, d: ['epa'], p: '119' },
      { id: 'dket', name: 'Ketamine IV (adjunctive)', line: 3, lv: 3, adj: true, d: ['ketamine'], p: '119' },
      { id: 'dlgt', name: 'Light therapy, with or without total sleep deprivation (adjunctive)', line: 3, lv: 3, adj: true, d: ['light'], p: '119' },
      { id: 'dt4', name: 'Levothyroxine (adjunctive)', line: 3, lv: 3, adj: true, d: ['levothyroxine'], p: '119' },
      { id: 'dmod', name: 'Modafinil (adjunctive)', line: 3, lv: 2, adj: true, d: ['modafinil'], p: '118–119' },
      { id: 'dnac', name: 'N-acetylcysteine (adjunctive)', line: 3, lv: 3, adj: true, d: ['nac'], p: '119' },
      { id: 'dolz', name: 'Olanzapine', line: 3, lv: 1, d: ['olanzapine'], p: '119' },
      { id: 'dppx', name: 'Pramipexole (adjunctive)', line: 3, lv: 3, adj: true, d: ['pramipexole'], p: '119' },
      { id: 'drtms', name: 'rTMS (adjunctive)', line: 3, lv: 2, tx: 3, adj: true, d: ['rtms'], p: '119' },
      { id: 'dsnri', name: 'SNRI or MAOI (adjunctive)', line: 3, lv: 2, adj: true, d: ['antidepressants','venlafaxine','tranylcypromine'], p: '119' },
      { id: 'dadm', name: 'Antidepressant monotherapy', line: 0, lv: -2, d: ['antidepressants','fluoxetine','sertraline','escitalopram','paroxetine','venlafaxine','bupropion','tranylcypromine'], p: '118–119' },
      { id: 'darim', name: 'Aripiprazole monotherapy', line: 0, lv: -1, d: ['aripiprazole'], p: '119' },
      { id: 'dltgf', name: 'Lamotrigine + folic acid', line: 0, lv: -2, adj: true, d: ['lamotrigine'], p: '119' },
      { id: 'dmif', name: 'Mifepristone (adjunctive)', line: 0, lv: -2, adj: true, d: [], p: '119' },
      { id: 'dzip', name: 'Ziprasidone, alone or adjunctive', line: 0, lv: -1, d: ['ziprasidone'], p: '119' },
      { id: 'dasp', name: 'Aspirin (adjunctive)', line: -1, lv: -3, adj: true, d: [], p: '119' },
      { id: 'dclx', name: 'Celecoxib (adjunctive)', line: -1, lv: -3, adj: true, d: [], p: '119–120' },
      { id: 'dgbp', name: 'Gabapentin', line: -1, lv: -3, d: ['gabapentin'], p: '120' },
      { id: 'dlev', name: 'Levetiracetam (adjunctive)', line: -1, lv: -3, adj: true, d: [], p: '120' },
      { id: 'dlis', name: 'Lisdexamfetamine (adjunctive)', line: -1, lv: -3, adj: true, d: [], p: '120' },
      { id: 'dmem', name: 'Memantine (adjunctive)', line: -1, lv: 3, adj: true, d: [], p: '120' },
      { id: 'dpio', name: 'Pioglitazone (adjunctive)', line: -1, lv: 3, adj: true, d: [], p: '120' },
      { id: 'dril', name: 'Riluzole', line: -1, lv: -4, d: [], p: '120' },
      { id: 'drisa', name: 'Risperidone (adjunctive)', line: -1, lv: 3, adj: true, d: ['risperidone'], p: '120' },
      { id: 'dpreg', name: 'Pregnenolone (adjunctive)', line: -1, lv: 2, adj: true, d: [], p: '120' }
    ] },
  /* Table 17, p. 123 (an image in the PDF, transcribed by eye). Cols: prevent any episode, prevent depression, prevent mania, acute depression, acute mania |
     acute safety, acute tolerability, maintenance safety, maintenance tolerability. This table has no switch column.
     own = notes not repeated on drug pages. form = a row for one dose form, kept apart from the oral drug on the drug pages. */
  maint: { id: 'maint', g: 'bd', s: '5', title: 'Bipolar I maintenance', src: 'Table 17, p. 123', own: { g: 1 },
    cols: [
      { k: 'pa', t: 'Prevent any episode', kind: 'ev' }, { k: 'pd', t: 'Prevent depression', kind: 'ev' }, { k: 'pm', t: 'Prevent mania', kind: 'ev' }, { k: 'ad', t: 'Acute depression', kind: 'ev' }, { k: 'am', t: 'Acute mania', kind: 'ev' },
      { k: 'as', t: 'Safety, acute', kind: 'con' }, { k: 'at', t: 'Tolerability, acute', kind: 'con' }, { k: 'ms', t: 'Safety, maintenance', kind: 'con' }, { k: 'mt', t: 'Tolerability, maintenance', kind: 'con' } ],
    /* a to e are the article's own footnotes; f and g are this app's */
    notes: { a: 'Did not beat placebo after an index manic episode; not studied after an index depressive episode.', b: 'Did not beat placebo on core symptoms of depression.', c: 'Use divalproex and carbamazepine with caution in women of childbearing age.', d: 'Rated lower because there was only a trend for superiority on the main outcome.', e: 'Effective when the index episode was depressive.',
      f: 'Printed as ++/− in the article, without an explanation. Sorted here as ++.', g: 'Rated differently in Table 12 or Table 14. The drug page shows both.' },
    rows: [
      { id: 'mli', name: 'Lithium', line: 1, grp: 'mfirst', d: ['lithium'], v: [1,1,1,2,1, 1,1,2,2] },
      { id: 'mqtp', name: 'Quetiapine', line: 1, grp: 'mfirst', d: ['quetiapine'], v: [1,1,1,1,1, 1,2,2,2] },
      { id: 'mdvp', name: 'Divalproex', line: 1, grp: 'mfirst', d: ['divalproex'], v: [1,2,3,2,1, 0,1,2,1], n: { 7: 'c' } },
      { id: 'mltg', name: 'Lamotrigine', line: 1, grp: 'mfirst', d: ['lamotrigine'], v: [1,1,2,1,-1, 2,0,0,0], n: { 3: 'g' } },
      { id: 'masn', name: 'Asenapine', line: 1, grp: 'mfirst', d: ['asenapine'], v: [2,2,2,null,1, 0,1,0,1] },
      { id: 'mqtpc', name: 'Quetiapine + Li/DVP', line: 1, grp: 'mfirst', d: ['quetiapine','lithium','divalproex'], v: [1,1,1,4,1, 1,2,3,2], n: { 7: 'c' } },
      { id: 'maric', name: 'Aripiprazole + Li/DVP', line: 1, grp: 'mfirst', d: ['aripiprazole','lithium','divalproex'], v: [2,null,2,4,2, 1,1,2,2], n: { 1: 'a', 7: 'c' } },
      { id: 'mari', name: 'Aripiprazole', line: 1, grp: 'mfirst', d: ['aripiprazole'], v: [2,null,2,-1,1, 0,1,0,1], n: { 1: 'a' } },
      { id: 'mariom', name: 'Aripiprazole, once monthly', line: 1, grp: 'mfirst', form: 1, d: ['aripiprazole'], v: [2,null,2,null,null, 0,1,0,1], n: { 1: 'a' } },
      { id: 'molz', name: 'Olanzapine', line: 2, grp: 'msecond', d: ['olanzapine'], v: [1,1,1,1,1, 1,2,3,2], n: { 3: 'b' } },
      { id: 'mris', name: 'Risperidone LAI', line: 2, grp: 'msecond', form: 1, d: ['risperidone'], v: [1,null,1,null,null, 0,1,1,2], n: { 1: 'a' } },
      { id: 'mrisa', name: 'Risperidone LAI (adjunctive)', line: 2, grp: 'msecond', form: 1, adj: true, d: ['risperidone'], v: [2,4,2,null,null, 1,2,3,2] },
      { id: 'mcbz', name: 'Carbamazepine', line: 2, grp: 'msecond', d: ['carbamazepine'], v: [2,2,2,3,1, 2,2,1,2], n: { 6: 'g', 7: 'c' } },
      { id: 'mpal', name: 'Paliperidone (>6 mg)', line: 2, grp: 'msecond', d: ['paliperidone'], v: [2,null,2,null,1, 0,1,1,2], n: { 1: 'a' } },
      { id: 'mlurc', name: 'Lurasidone + Li/DVP', line: 2, grp: 'msecond', d: ['lurasidone','lithium','divalproex'], v: [3,3,4,2,null, 1,2,2,2], n: { 0: 'd', 1: 'e', 3: 'g', 7: 'c', 8: 'f' }, x: { 8: '++/−' } },
      { id: 'mzipc', name: 'Ziprasidone + Li/DVP', line: 2, grp: 'msecond', d: ['ziprasidone','lithium','divalproex'], v: [2,null,2,-3,-2, 2,2,2,1], n: { 1: 'a', 7: 'c' } }
    ],
    /* Table 18, p. 124, and text p. 125 */
    other: [
      { id: 'mariltg', name: 'Aripiprazole + lamotrigine', line: 3, lv: 2, d: ['aripiprazole','lamotrigine'], p: '124–125' },
      { id: 'mclz', name: 'Clozapine (adjunctive)', line: 3, lv: 4, adj: true, d: ['clozapine'], p: '124–125' },
      { id: 'mgbp', name: 'Gabapentin (adjunctive)', line: 3, lv: 4, adj: true, d: ['gabapentin'], p: '124–125' },
      { id: 'mofc', name: 'Olanzapine-fluoxetine', line: 3, lv: 2, d: ['olanzapine','fluoxetine'], p: '124–125' },
      { id: 'mper', name: 'Perphenazine', line: 0, lv: -2, d: [], p: '124–125' },
      { id: 'mtca', name: 'Tricyclic antidepressants, alone or adjunctive', line: 0, lv: -2, ph: 'n', d: ['antidepressants'], p: '124–125' },
      { id: 'mcar', name: 'Cariprazine', line: -1, lv: 4, d: ['cariprazine'], p: '125' },
      { id: 'mflu', name: 'Flupenthixol', line: -1, lv: -3, d: [], p: '125' },
      { id: 'moxc', name: 'Oxcarbazepine (adjunctive)', line: -1, lv: 4, adj: true, d: ['oxcarbazepine'], p: '125' },
      { id: 'mtpm', name: 'Topiramate', line: -1, lv: -4, d: ['topiramate'], p: '125' }
    ] },
  /* Table 19, p. 126, with pp. 127-129. Text table, unranked: line and level only, so there are no rows with rating columns (flat).
     nd = left out of the drill because the article contradicts itself; tl / tx = line / level given in the text when it differs; nt = short note; r = why it has no level. */
  b2d: { id: 'b2d', g: 'bd', s: '6', flat: 1, title: 'Acute bipolar II depression', src: 'Table 19, p. 126, and text p. 129', own: {}, cols: [], notes: {}, rows: [],
    other: [
      { id: '2qtp', name: 'Quetiapine', line: 1, lv: 1, d: ['quetiapine'], p: '126, 129', nt: 'The only first-line option' },
      { id: '2li', name: 'Lithium', line: 2, lv: 2, d: ['lithium'], p: '126–127', nt: 'Aim for 0.8 to 1.2 mEq/L' },
      { id: '2ltg', name: 'Lamotrigine', line: 2, lv: 2, d: ['lamotrigine'], p: '126, 128', nt: 'Slow titration, delayed effect' },
      { id: '2bup', name: 'Bupropion (adjunctive)', line: 2, lv: 2, adj: true, nd: 1, d: ['bupropion'], p: '126–127', nt: 'Listed twice in Table 19. Figure 6 gives second line for bupropion used alone.' },
      { id: '2ect', name: 'ECT', line: 2, lv: 3, d: ['ect'], p: '126, 129', nt: 'Refractory illness or need for a fast response' },
      { id: '2ser', name: 'Sertraline', line: 2, lv: 2, d: ['sertraline'], p: '126, 129', nt: 'Pure (non-mixed) depression' },
      { id: '2ven', name: 'Venlafaxine', line: 2, lv: 2, d: ['venlafaxine'], p: '126, 129', nt: 'Pure (non-mixed) depression' },
      { id: '2ago', name: 'Agomelatine (adjunctive)', line: 3, lv: 4, adj: true, d: ['agomelatine'], p: '126, 129' },
      { id: '2bup3', name: 'Bupropion (adjunctive), second listing', line: 3, lv: 4, adj: true, nd: 1, d: ['bupropion'], p: '126, 129', nt: 'The text on p. 129 gives only this line and level.' },
      { id: '2dvp', name: 'Divalproex', line: 3, lv: 4, d: ['divalproex'], p: '126, 129' },
      { id: '2epa', name: 'EPA (adjunctive)', line: 3, lv: 4, adj: true, d: ['epa'], p: '126, 129' },
      { id: '2flx', name: 'Fluoxetine', line: 3, lv: 3, d: ['fluoxetine'], p: '126, 129', nt: 'Pure (non-mixed) depression' },
      { id: '2ket', name: 'Ketamine, IV or sublingual (adjunctive)', line: 3, lv: 3, adj: true, d: ['ketamine'], p: '126, 129', nt: 'Fast onset. The text covers IV only.' },
      { id: '2nac', name: 'N-acetylcysteine (adjunctive)', line: 3, lv: 4, adj: true, d: ['nac'], p: '126, 129' },
      { id: '2ppx', name: 'Pramipexole (adjunctive)', line: 3, lv: 3, adj: true, d: ['pramipexole'], p: '126, 129' },
      { id: '2thy', name: 'T3 or T4 thyroid hormone (adjunctive)', line: 3, lv: 4, adj: true, d: ['levothyroxine'], p: '126, 129' },
      { id: '2tcp', name: 'Tranylcypromine', line: 3, lv: 3, d: ['tranylcypromine'], p: '126, 129' },
      { id: '2zip', name: 'Ziprasidone', line: 3, lv: 3, d: ['ziprasidone'], p: '126, 129', nt: 'Only for depression with mixed hypomania' },
      { id: '2par', name: 'Paroxetine', line: 0, lv: -2, d: ['paroxetine'], p: '126, 129' }
    ].concat([['ces', 'Cranial electrotherapy stimulation'], ['dxm', 'Dextromethorphan + quinidine'], ['lgt', 'Light therapy', 'light'], ['lis', 'Lisdexamfetamine (adjunctive)'], ['olz', 'Olanzapine', 'olanzapine'], ['pio', 'Pioglitazone'], ['preg', 'Pregnenolone (adjunctive)'], ['clx', 'Celecoxib'], ['lev', 'Levetiracetam'], ['sam', 'S-adenosylmethionine'], ['alc', 'Acetyl-L-carnitine + alpha-lipoic acid'], ['mod', 'Modafinil (adjunctive)', 'modafinil'], ['rtms', 'rTMS', 'rtms'], ['mem', 'Memantine']].map(function (x) { return { id: '2' + x[0], name: x[1], line: -1, lv: null, adj: /adjunctive/.test(x[1]), d: x[2] ? [x[2]] : [], p: '129' }; })) },
  /* Table 20, p. 128, with pp. 129-130 */
  b2m: { id: 'b2m', g: 'bd', s: '6', flat: 1, title: 'Bipolar II maintenance', src: 'Table 20, p. 128, and text pp. 129–130', own: {}, cols: [], notes: {}, rows: [],
    other: [
      { id: '3qtp', name: 'Quetiapine', line: 1, lv: 1, d: ['quetiapine'], p: '128–129', nt: 'Relapse risk 67% lower for any episode' },
      { id: '3li', name: 'Lithium', line: 1, lv: 2, d: ['lithium'], p: '128–130', nt: 'Trial levels 0.8 to 1.2 mEq/L' },
      { id: '3ltg', name: 'Lamotrigine', line: 1, lv: 2, d: ['lamotrigine'], p: '128–130', nt: 'Helped in rapid cycling (post hoc)' },
      { id: '3ven', name: 'Venlafaxine', line: 2, lv: 2, d: ['venlafaxine'], p: '128, 130', nt: 'Trial enrolled acute responders without a switch' },
      { id: '3cbz', name: 'Carbamazepine', line: 3, lv: 3, d: ['carbamazepine'], p: '128, 130' },
      { id: '3dvp', name: 'Divalproex', line: 3, lv: 3, tx: 4, d: ['divalproex'], p: '128, 130', nt: 'Text says level 4' },
      { id: '3esc', name: 'Escitalopram', line: 3, lv: 3, d: ['escitalopram'], p: '128, 130' },
      { id: '3flx', name: 'Fluoxetine', line: 3, tl: 2, lv: 3, d: ['fluoxetine'], p: '128, 130', nt: 'Text says second line' },
      { id: '3oad', name: 'Other antidepressants', line: 3, lv: 3, ph: '', d: ['antidepressants'], p: '128, 130' },
      { id: '3ris', name: 'Risperidone', line: 3, lv: 4, d: ['risperidone'], p: '128, 130', nt: 'Mainly to prevent hypomania' },
      { id: '3olz', name: 'Olanzapine', line: -1, lv: null, d: ['olanzapine'], p: '130' }
    ] },
  /* Table 11, p. 110. Doses are those used in the trials, not dosing advice. */
  agitation: { id: 'agitation', g: 'bd', s: '3', title: 'Agitation, short term', src: 'Table 11, p. 110', rows: [
    { name: 'Aripiprazole IM', line: 1, lv: 2, d: ['aripiprazole'], one: '9.75 mg', max: '15 mg' },
    { name: 'Lorazepam IM', line: 1, lv: 2, d: ['lorazepam'], one: '2 mg', max: 'not given' },
    { name: 'Loxapine, inhaled', line: 1, lv: 1, d: ['loxapine'], one: '5 mg', max: '10 mg' },
    { name: 'Olanzapine IM', line: 1, lv: 2, d: ['olanzapine'], one: '2.5 mg', max: '10 mg (26.3% received two or three 10 mg injections)' },
    { name: 'Asenapine, sublingual', line: 2, lv: 3, d: ['asenapine'], one: '10 mg', max: 'not given' },
    { name: 'Haloperidol IM', line: 2, lv: 3, d: ['haloperidol'], one: '5 mg', max: '15 mg' },
    { name: 'Haloperidol + midazolam IM', line: 2, lv: 3, d: ['haloperidol','midazolam'], all: true, one: '2.5 mg + 7.5 mg', max: '5 mg + 15 mg' },
    { name: 'Haloperidol + promethazine IM', line: 2, lv: 3, d: ['haloperidol','promethazine'], all: true, one: '2.5 mg + 25 mg', max: '5 mg + 50 mg', nb: true },
    { name: 'Risperidone ODT', line: 2, lv: 3, d: ['risperidone'], one: '2 mg', max: '4 mg', nb: true },
    { name: 'Ziprasidone IM', line: 2, lv: 3, d: ['ziprasidone'], one: '2 mg', max: '20 mg', nb: true },
    { name: 'Haloperidol, oral', line: 3, lv: 4, d: ['haloperidol'], one: '5 mg', max: '15 mg' },
    { name: 'Loxapine IM', line: 3, lv: 4, d: ['loxapine'], one: 'not given', max: 'not given' },
    { name: 'Quetiapine, oral', line: 3, lv: 4, d: ['quetiapine'], one: 'mean 486.7 mg/day (SD 317.2)', max: 'not given' },
    { name: 'Risperidone, oral', line: 3, lv: 4, d: ['risperidone'], one: '2 mg', max: 'not given', nb: true }
  ] }
};
