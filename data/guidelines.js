/* Registry of CANMAT documents and their sections. A section with ready:true has a data file that calls CM.section({...}).
   To add one: create data/bd-sN.js, load it in index.html and sw.js CORE, and set ready:true here. */
window.CM = { sections: {}, section: function (s) { this.sections[s.g + '/' + s.id] = s; },
  /* Marks each entry of a shared list with its guideline id (entry.g). Every number, key point and disagreement needs one:
     page numbers alone do not say which article they come from. A page string can also name its guidelines itself: 'bd:116|mdd:656'. */
  from: function (g, list) { list.forEach(function (x) { x.g = g; }); return list; } };
window.CM.guidelines = [
  { id: 'bd', tag: 'Bipolar', short: 'Bipolar 2018', ref: 'Yatham et al., Bipolar Disorders 2018;20:97-170', name: 'Bipolar disorder', title: 'CANMAT and ISBD 2018 guidelines for the management of patients with bipolar disorder',
    cite: 'Yatham LN, Kennedy SH, Parikh SV, et al. Bipolar Disorders. 2018;20:97–170.', url: 'https://doi.org/10.1111/bdi.12609', word: 'Section', kicker: 'CANMAT/ISBD BIPOLAR 2018',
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
  { id: 'mdd', tag: 'MDD', short: 'MDD 2023', ref: 'Lam et al., Can J Psychiatry 2024;69:641-687', name: 'Major depressive disorder', title: 'CANMAT 2023 update on clinical guidelines for management of major depressive disorder in adults',
    cite: 'Lam RW, Kennedy SH, Adams C, et al. Can J Psychiatry. 2024;69(9):641–687.', url: 'https://doi.org/10.1177/07067437241245384', word: 'Question', kicker: 'CANMAT MDD 2023', sections: [
      { id: 'm1', title: 'Assessment and diagnosis', pages: '641–649', ready: true, blurb: 'Levels of evidence, screening, work-up, specifiers' },
      { id: 'm2', title: 'Principles of care', pages: '649–653', ready: true, blurb: 'Phases, suicide risk, shared decisions, lifestyle' },
      { id: 'm3', title: 'Choosing treatment', pages: '653–664', ready: true, blurb: 'Psychotherapy, antidepressants, safety, complementary care' },
      { id: 'm4', title: 'Digital health', pages: '664–668', ready: true, blurb: 'Guided and self-directed programmes, choosing an app' },
      { id: 'm5', title: 'Monitoring', pages: '668–670', ready: true, blurb: 'Rating scales, response, remission, blood tests' },
      { id: 'm6', title: 'Maintenance and stopping', pages: '670–673', ready: true, blurb: 'How long to treat, tapering, discontinuation symptoms' },
      { id: 'm7', title: 'When treatment fails', pages: '673–678', ready: true, blurb: 'Switch or add, adjuncts, ketamine, difficult-to-treat depression' },
      { id: 'm8', title: 'Neuromodulation', pages: '678–681', ready: true, blurb: 'ECT, rTMS, tDCS and others' }
    ] },
  { id: 'per', tag: 'Perinatal', short: 'Perinatal 2024', ref: 'Vigod et al., Can J Psychiatry 2025;70:429-489', name: 'Perinatal mood, anxiety and related disorders', title: 'CANMAT 2024 clinical practice guideline for the management of perinatal mood, anxiety, and related disorders',
    cite: 'Vigod SN, Frey BN, Clark CT, et al. Can J Psychiatry. 2025;70(6):429–489.', url: 'https://doi.org/10.1177/07067437241303031', word: 'Question', kicker: 'CANMAT PERINATAL 2024', sections: [
      { id: 'p1', title: 'Assessment and finding cases', pages: '431–440', ready: true, blurb: 'Risk, blues or disorder, severity, screening tools' },
      { id: 'p2', title: 'Organizing care', pages: '440–442', ready: true, blurb: 'Barriers, collaborative care, mother–baby units' },
      { id: 'p3', title: 'Lifestyle', pages: '442–443', ready: true, blurb: 'Exercise, sleep protection, bright light' },
      { id: 'p4', title: 'Psychosocial support', pages: '443–444', ready: true, blurb: 'Peer support, co-parenting, listening visits' },
      { id: 'p5', title: 'Psychotherapy', pages: '444–446', ready: true, blurb: 'Prevention and treatment, by condition' },
      { id: 'p6', title: 'Medication in pregnancy and breastfeeding', pages: '447–462', ready: true, blurb: 'Safety, monitoring, and lines for seven conditions' },
      { id: 'p7', title: 'Neuromodulation', pages: '462–465', ready: true, blurb: 'ECT, rTMS and tDCS' },
      { id: 'p8', title: 'Complementary treatments', pages: '465–466', ready: true, blurb: 'Yoga, acupuncture, supplements, what to avoid' },
      { id: 'p9', title: 'High-risk situations', pages: '465–469', ready: true, blurb: 'Postpartum psychosis, agitation, suicide, thoughts of harming the baby' },
      { id: 'p10', title: 'Fathers and co-parents', pages: '469–470', ready: true, blurb: 'How common, who is at risk, how to detect it' }
    ] },
  { id: 'ocd', tag: 'OCD', short: 'OCD 2025', ref: 'Van Ameringen et al., J Psychiatr Res 2026;199:404-488', name: 'Obsessive-compulsive disorder', title: 'CANMAT and ICOCS 2025 international guidelines for the management of patients with obsessive-compulsive disorder',
    cite: 'Van Ameringen M, Fineberg NA, et al. CANMAT and ICOCS 2025. J Psychiatr Res. 2026;199:404–488.', url: 'https://doi.org/10.1016/j.jpsychires.2025.12.039', word: 'Section', kicker: 'CANMAT/ICOCS OCD 2025', sections: [
      { id: 'o1', title: 'Reading the guideline', pages: '406–408', ready: true, blurb: 'Levels, lines, and new names for old drugs' },
      { id: 'o2', title: 'Foundations of management', pages: '408–415', ready: true, blurb: 'Diagnosis, look-alikes, first choice, Y-BOCS, how long to treat' },
      { id: 'o3', title: 'Treatments', pages: '415–433', ready: true, blurb: 'SSRIs, comorbidity, ERP, digital and complementary care' },
      { id: 'o4', title: 'Treatment-resistant OCD', pages: '433–439', ready: true, blurb: 'What counts as resistant, add-ons, the adult path' },
      { id: 'o5', title: 'Neuromodulation', pages: '439–445', ready: true, blurb: 'TMS, tDCS, ECT, deep brain stimulation, surgery' },
      { id: 'o6', title: 'Children and adolescents', pages: '445–456', ready: true, blurb: 'Family CBT, doses, next steps, PANDAS and PANS' },
      { id: 'o7', title: 'Other populations', pages: '456–461', ready: true, blurb: 'Pregnancy, older adults, autism' },
      { id: 'o8', title: 'What we do not know yet', pages: '462–464', ready: true, blurb: 'The main gaps in the evidence' }
    ] }
];
