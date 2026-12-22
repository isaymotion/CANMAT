/* Registry of CANMAT documents and their sections. A section with ready:true has a data file that calls CM.section({...}).
   To add one: create data/bd-sN.js, load it in index.html and sw.js CORE, and set ready:true here. */
window.CM = { sections: {}, section: function (s) { this.sections[s.g + '/' + s.id] = s; } };
window.CM.guidelines = [
  { id: 'bd', short: 'Bipolar 2018', name: 'Bipolar disorder', title: 'CANMAT and ISBD 2018 guidelines for the management of patients with bipolar disorder',
    cite: 'Yatham LN, Kennedy SH, Parikh SV, et al. Bipolar Disorders. 2018;20:97–170.', url: 'https://doi.org/10.1111/bdi.12609',
    sections: [
      { id: '1', title: 'How to read the guideline', pages: '98–100', ready: true, blurb: 'Levels of evidence, lines of treatment and the ranking' },
      { id: '2', title: 'Foundations of management', pages: '100–108', ready: true, blurb: 'Epidemiology, diagnosis, suicide risk, psychosocial care' },
      { id: '3', title: 'Acute mania', pages: '108–114', ready: true, blurb: 'Agitation, the five steps, and matching treatment to the patient' },
      { id: '4', title: 'Acute bipolar I depression', pages: '114–121', ready: true, blurb: 'The five steps, antidepressant rules, and matching treatment to the patient' },
      { id: '5', title: 'Maintenance', pages: '121–126', ready: true, blurb: 'Preventing recurrence, adherence, long-term choices' },
      { id: '6', title: 'Bipolar II disorder', pages: '126–130', ready: true, blurb: 'Hypomania, depression and maintenance' },
      { id: '7', title: 'Specific populations', pages: '130–142', ready: true, blurb: 'Reproductive years, youth, older adults, comorbidity' },
      { id: '8', title: 'Safety and monitoring', pages: '142–146', ready: true, blurb: 'Baseline tests, follow-up, serum levels and side effects' }
    ] },
  { id: 'mdd', short: 'MDD 2023', name: 'Major depressive disorder', title: 'CANMAT 2023 update on clinical guidelines for management of major depressive disorder in adults',
    cite: 'Lam RW, Kennedy SH, Adams C, et al. Can J Psychiatry. 2024;69(9):641–687.', url: 'https://doi.org/10.1177/07067437241245384', soon: true, sections: [] }
];
