/* Bipolar 2018 ratings as data. Everything the ranking tools show is built from here.
   Evidence: 1-4 = level, negative = level N negative, null = no data (n.d.). Concerns: 0 to 3 = - / + / ++ / +++.
   cols order for mania (Table 12, p. 111): acute mania, prevent any episode, prevent mania, prevent depression, acute depression |
   acute safety, acute tolerability, maintenance safety, maintenance tolerability | risk of depressive switch.
   n = footnote marks per column index. */
CM.tables = {
  mania: { id: 'mania', g: 'bd', s: '3', title: 'Acute mania', src: 'Table 12, p. 111',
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
