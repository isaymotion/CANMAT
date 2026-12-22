/* Philippine availability. NOT from CANMAT. Psychiatric medicines copied from the PsychDrugs app (data/ph-formulary.js, checked December 2026);
   the rest checked for this app on 22 Dec 2026 in the PhilHealth copy of the list (PNF-EML_11022022.pdf):
   Philippine National Formulary (PNF) Essential Medicines List, 8th ed., as of 2 Nov 2022, plus PhilHealth advisories to 27 Jan 2025;
   MAP-MH = DOH Medicine Access Program for Mental Health (AO 2021-0012).
   A drug missing from this list was not found in the PNF. Searched and not found on 22 Dec 2026: granisetron, riluzole, inositol,
   pramipexole, pregabalin, buspirone, prazosin, omega-3 (EPA) capsules. The DOH's live list (pnf.doh.gov.ph, as of 19 Sep 2025 in PhilHealth
   Advisory 2025-0060) could not be opened, so later additions may be missing. */
CM.ph = {
  asOf: 'Philippine National Formulary, 8th ed. (as of 2 Nov 2022), with additions to 27 Jan 2025',
  drugs: {
    lithium: { map: 1, f: '450 mg MR tablet' },
    quetiapine: { map: 1, f: '25, 100, 200 and 300 mg tablet' },
    divalproex: { map: 1, f: 'Divalproex 250 and 500 mg tablet and ER tablet; valproate and valproic acid syrup; 500 mg/5 mL IV infusion' },
    aripiprazole: { f: '10, 15, 20 and 30 mg tablet; 10 and 15 mg ODT; 300 and 400 mg long-acting injection', part: 'The short-acting IM form used for agitation is not listed.' },
    paliperidone: { map: 1, f: 'Long-acting injection only (50 to 150 mg)', part: 'Oral paliperidone, the form rated for acute mania, is not listed.', no: true },
    risperidone: { map: 1, f: '1 to 4 mg tablet; 1 and 2 mg ODT; oral solution; long-acting injection' },
    olanzapine: { map: 1, f: '5 and 10 mg tablet; 10 mg ODT', part: 'The IM form used for agitation is not listed.' },
    carbamazepine: { map: 1, f: '200 mg tablet; 200 and 400 mg MR tablet; syrup' },
    oxcarbazepine: { f: '300 and 600 mg tablet; oral suspension' },
    haloperidol: { map: 1, f: '2, 5 and 10 mg tablet; 5 mg/mL ampul (IM); decanoate injection' },
    chlorpromazine: { map: 1, f: '100 and 200 mg tablet' },
    clozapine: { map: 1, f: '25 and 100 mg tablet' },
    clonazepam: { f: '500 mcg and 2 mg tablet' },
    midazolam: { f: '15 mg tablet; ampul or vial (IM, IV)' },
    lamotrigine: { map: 1, f: '50 and 100 mg tablet' },
    topiramate: { f: '25, 50 and 100 mg tablet' },
    gabapentin: { f: '100 and 300 mg capsule' },
    fluoxetine: { map: 1, f: '20 mg dispersible tablet or capsule', part: 'The fixed olanzapine-fluoxetine combination is not listed.' },
    antidepressants: { map: 1, f: 'SSRIs: escitalopram 10 mg tablet, fluoxetine 20 mg dispersible tablet or capsule, sertraline 50 mg tablet', part: 'Bupropion, SNRIs and MAOIs are not listed.' },
    sertraline: { map: 1, f: '50 mg tablet' },
    escitalopram: { map: 1, f: '10 mg tablet' },
    ketamine: { f: '50 mg/mL vial (IM, IV)', part: 'Listed as an anaesthetic. It is a dangerous drug that needs the DOH yellow prescription form and an S2 licence.' },
    memantine: { f: '5 and 10 mg film-coated tablet' },
    methylphenidate: { f: '10 mg tablet; 18, 27 and 36 mg MR tablet; 20 mg MR capsule', part: 'It is a dangerous drug that needs the DOH yellow prescription form and an S2 licence. Limited indications.' },
    stimulants: { f: 'Methylphenidate only: 10 mg tablet; 18, 27 and 36 mg MR tablet; 20 mg MR capsule', part: 'It is a dangerous drug that needs the DOH yellow prescription form and an S2 licence. Limited indications.' },
    ondansetron: { f: '8 mg tablet; 2 mg/mL ampul, 2 mL and 4 mL (IM, IV)', part: 'Limited indications.' },
    dcs: { f: 'Cycloserine 250 mg capsule', part: 'This is the tuberculosis medicine, the same compound as D-cycloserine.' },
    levothyroxine: { f: '50, 100 and 150 mcg tablet' },
    nac: { f: 'Acetylcysteine 600 mg effervescent tablet; 100 and 200 mg sachet; granules for suspension' },
    hydroxyzine: { f: '25 mg tablet; 2 mg/mL syrup' },
    tamoxifen: { f: '10 and 20 mg tablet', part: 'Listed as a cancer medicine, not for mania.' },
    selegiline: { f: 'Oral only: 5 mg tablet', part: 'The skin patch, the form rated for depression, is not listed.', no: true }
  },
  /* No tag is shown for these: not medicines. */
  unchecked: ['tdcs', 'vns']
};
