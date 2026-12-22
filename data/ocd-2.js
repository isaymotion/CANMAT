/* OCD 2025 guideline (CANMAT with ICOCS), Sections 4 to 8. Paraphrased from Van Ameringen, Fineberg et al., J Psychiatr Res 2026;199:433-464. */
CM.section({ g: 'ocd', id: 'o4',
 read: [
  { id: 'e4def', t: 'What counts as resistant?', p: '433, 438', b: [
    { p: 'About **40 to 60%** of patients do not respond well enough to first- or second-line medication.' },
    { ul: ['**[[Treatment-resistant OCD]]:** usually, 1 or 2 proper SSRI trials have failed, each at least 8 to 12 weeks at a good dose. Stopping for side effects does **not** count as failure.', '**[[Refractory OCD]]:** no response to all available treatments, including 3 or more SRIs, and clomipramine and/or CBT added to an SRI.'] },
    { p: 'A study tip, not from the article: before you call it resistant, check the diagnosis, the dose, the time, adherence and comorbidity. Has the patient ever had **real ERP**?' },
    { note: 'There is no agreed definition. The article uses “1 or 2” failed trials on p. 433 and “at least 2” on p. 438.' } ] },
  { id: 'e4step', t: 'The path for adults', p: '438, 448', link: ['#/next/otr', 'Open the next-step finder'], b: [
    { ol: ['**Start:** CBT/ERP or an SSRI.', '**Not enough:** add the other one, intensify CBT, or switch (another SSRI, clomipramine or cognitive therapy).', '**Still not enough:** add **aripiprazole, risperidone, haloperidol or CBT/ERP** to the SRI, or add TMS. For therapy, add cognitive therapy or TEAS, or change to ACT or EMDR.', '**Then:** add **lamotrigine or memantine**, or raise the SSRI above the usual dose.', '**Then:** intensive inpatient treatment, deep brain stimulation or neurosurgery.', '**After that:** another level 3 medicine.'] },
    { p: 'You can try more than one option in a step before you move on.' } ] },
  { id: 'e4ap', t: 'Adding an antipsychotic', p: '422, 434–435', link: ['#/map/otr', 'Open the table'], b: [
    { p: 'This helps about **one-third** of patients who did not respond to an SRI.' },
    { ul: ['**First line:** **aripiprazole** and **risperidone** (level 1), and haloperidol (level 2, from one small study).', '**No recommendation:** olanzapine, quetiapine and paliperidone. For the first two, the pooled trials were negative and of poor quality, so decide case by case. Paliperidone has one small negative trial.'] },
    { warn: 'Give it at least **8 weeks**, then judge. Check weight, glucose and lipids. Weight gain is greatest with olanzapine.' } ] },
  { id: 'e4cbt', t: 'Adding CBT/ERP', p: '438–439', b: [
    { p: 'First line, level 1. In people who had partly responded to an SRI, **80%** had at least a 25% drop in Y-BOCS when ERP was added, against **23%** with risperidone and 15% with placebo.' },
    { tip: 'Make sure the patient has been offered ERP. It is first line beside the antipsychotics.' } ] },
  { id: 'e4sec', t: 'Second-line options', p: '422, 435–438', b: [
    { ul: ['**Lamotrigine**, added on (level 1). Raise it slowly, because of severe rash.', '**Memantine**, added on (level 2). In one study, 20 mg a day worked better than less. Well tolerated.', '**High-dose SSRI** (level 2): sertraline up to 400 mg or escitalopram up to 40 mg has been studied. Avoid **citalopram** for this, because of the QT interval.'] } ] },
  { id: 'e4third', t: 'Third line, and what has failed', p: '416, 422–423, 435–439, 454', b: [
    { p: '**Third line** includes topiramate, pregabalin, ondansetron, granisetron, methylphenidate, clomipramine with an SSRI, mirtazapine alone, and atorvastatin or celecoxib added on. Most rest on one or two small trials.' },
    { p: '**Do not expect help from** troriluzole (not recommended), riluzole, N-acetylcysteine, buspirone, naltrexone, lithium, clonazepam alone or exercise (no recommendation).' },
    { warn: 'Clomipramine with fluvoxamine, fluoxetine or paroxetine can raise clomipramine levels. Topiramate is often stopped for side effects. Ketamine can be misused. Tramadol with an SRI can cause serotonin syndrome.' } ] },
  { id: 'e4ket', t: 'Ketamine and psilocybin', p: '422, 436–437', b: [
    { p: '**IV ketamine** alone is third line (level 4). It can act within hours, but the effect does not last. Consider it only when speed matters and other lines have failed. Screen for substance use. **Psilocybin:** no recommendation, mainly for safety reasons.' } ] },
  { id: 'e4imm', t: 'Immune treatments', p: '439', b: [
    { p: 'There are signs of low-grade inflammation in OCD, but no useful blood test, and no immune treatment to recommend in adults.' } ] }
 ],
 hy: [
  ['**40 to 60%** do not respond well enough to first- or second-line medication.', '433'],
  ['Stopping for **side effects** is not a failed trial.', '433'],
  ['First-line add-ons: **aripiprazole, risperidone, haloperidol or CBT/ERP**.', '422–423, 438'],
  ['Added antipsychotics help about **one-third**. Judge after at least **8 weeks**.', '434'],
  ['Adding ERP: **80%** had at least a 25% drop in Y-BOCS, against **23%** with risperidone.', '439'],
  ['Second line: **lamotrigine, memantine, or a high-dose SSRI**.', '438'],
  ['**Olanzapine and quetiapine** have no recommendation as add-ons.', '422, 434'],
  ['Do not use **citalopram** for a high-dose strategy (QT).', '436–437']
 ],
 cards: [
  ['def', 'Usual definition of treatment-resistant OCD?', 'One or two proper SSRI trials have failed, each at least 8 to 12 weeks at an adequate dose.', '433'],
  ['refr', 'Refractory OCD?', 'No response to all available treatments, including 3 or more SRIs, and clomipramine and/or CBT added to an SRI.', '433, 445'],
  ['int', 'Does stopping an SSRI for side effects count as a failed trial?', 'No.', '433'],
  ['add1', 'First-line add-ons to an SRI in resistant OCD?', 'Aripiprazole, risperidone, haloperidol and CBT/ERP.', '422–423, 438'],
  ['third', 'How many patients benefit from an added antipsychotic?', 'About one-third.', '434'],
  ['wks', 'How long do you try an add-on?', 'At least 8 weeks.', '434, 438'],
  ['erpv', 'ERP versus risperidone added to an SRI?', '80% versus 23% had at least a 25% drop in Y-BOCS.', '439'],
  ['add2', 'Second-line options in resistant OCD?', 'Add lamotrigine or memantine, or use a high-dose SSRI.', '438'],
  ['ola', 'Why is there no recommendation for adding olanzapine or quetiapine?', 'Pooled trials were negative, and of poor quality.', '422, 434'],
  ['hid', 'Which SSRI should not be used above usual doses, and why?', 'Citalopram, because of QT prolongation.', '436–437'],
  ['mem', 'Which memantine dose may work best in resistant OCD?', '20 mg a day, from one study.', '436'],
  ['nac', 'N-acetylcysteine as an add-on?', 'No recommendation: results conflict, and pooled data are negative.', '422, 436'],
  ['ketm', 'Place of ketamine in OCD?', 'IV alone is third line (level 4). Fast, but short-lived.', '422, 436'],
  ['tro', 'Which add-on is “not recommended” in resistant OCD?', 'Troriluzole (level 2 negative).', '422, 436']
 ],
 quiz: [
  { id: 'q1', q: 'Rey has taken sertraline 200 mg for 14 weeks, with a 10% drop in Y-BOCS. He has never had ERP, and a therapist is available. What fits best?', c: ['Add CBT/ERP', 'Add olanzapine', 'Deep brain stimulation', 'Add buspirone'], a: 0, why: 'Adding CBT/ERP is first line, and did better than risperidone in partial responders.', w: ['', 'No recommendation can be made.', 'For refractory OCD only.', 'Negative trials.'], p: '438–439' },
  { id: 'q2', q: 'A patient with resistant OCD has completed ERP. Which drug do you add first?', c: ['Quetiapine', 'Lithium', 'Aripiprazole', 'Naltrexone'], a: 2, why: 'Aripiprazole and risperidone have the best evidence (first line, level 1).', w: ['Pooled trials were negative.', 'It does not help resistant OCD.', '', 'It did not work.'], p: '422–423, 434' },
  { id: 'q3', q: 'Aripiprazole was added 3 weeks ago with no change. What now?', c: ['Continue to at least 8 weeks', 'Stop, it has failed', 'Add risperidone too', 'Refer for neurosurgery'], a: 0, why: 'Judge an add-on after at least 8 weeks.', w: ['', 'Too early.', 'Judge the first add-on before you change anything.', 'Far too early.'], p: '434, 438' },
  { id: 'q4', q: 'Which patient has had a failed SSRI trial?', c: ['Stopped paroxetine at 2 weeks for nausea', 'Took fluoxetine 60 mg every day for 12 weeks without change', 'Took sertraline 50 mg now and then for a year', 'Never started escitalopram'], a: 1, why: 'The dose, the time and adherence were all adequate.', w: ['This is intolerance.', '', 'The dose and adherence were too low.', 'No trial took place.'], p: '433' },
  { id: 'q5', q: 'First-line add-ons have not helped. Which is second line?', c: ['Memantine', 'Riluzole', 'Troriluzole', 'Pindolol'], a: 0, why: 'Memantine and lamotrigine are second-line add-ons, and a high-dose SSRI is an alternative.', w: ['', 'No recommendation (level 3 negative).', 'Not recommended.', 'No recommendation (level 2 negative).'], p: '422, 438' }
 ],
 glossary: [
  ['Treatment-resistant OCD', 'OCD that has not responded to 1 or 2 adequate SSRI trials. Definitions vary.', '433, 438'],
  ['Refractory OCD', 'The highest level of resistance: no response to all available treatments, including 3 or more SRIs, and clomipramine and/or CBT added to an SRI.', '433, 445']
 ]
});

CM.section({ g: 'ocd', id: 'o5',
 read: [
  { id: 'e5sum', t: 'From least to most invasive', p: '424, 444–445', link: ['#/map/oneu', 'Open the table'], b: [
    { table: { stack: 1, cap: 'Neuromodulation for OCD, added to other treatment', head: ['Treatment', 'Line and level'], rows: [ ['**rTMS**, three protocols', 'First line, level 1'], ['**Deep TMS**', 'Second line, level 2'], ['**tDCS**', 'Third line, level 3, only in resistant OCD'], ['**ECT**', 'Third line, level 4, in refractory OCD. Not routine: mainly for comorbid illness that needs it'], ['**Deep brain stimulation**', 'Third line, level 2, only in refractory OCD'], ['**[[Ablative neurosurgery]]**', 'Third line, level 4, only in refractory OCD'] ] } },
    { tip: 'Always try the non-invasive options first.' } ] },
  { id: 'e5tms', t: 'TMS', p: '424, 440–442', b: [
    { p: 'CANMAT advises TMS **earlier** than usual: once an SSRI and CBT have failed. It may work better before OCD becomes resistant.' },
    { table: { stack: 1, cap: 'rTMS protocols that work, added on (Table 4b)', head: ['Target', 'Frequency'], rows: [ ['**Pre-SMA**, both sides', 'Low'], ['**DLPFC**, both sides', 'High'], ['**Right DLPFC**', 'Low or high; low works better'] ] } },
    { ul: ['**Deep TMS:** high frequency over the anterior cingulate and medial prefrontal cortex.', '**No recommendation:** left DLPFC, orbitofrontal cortex, and rTMS without other treatment.', '**Theta burst:** three protocols are third line. None is clearly best.'] },
    { p: 'Side effects are mostly headache and scalp pain. Seizures occur in under 1%. Risk factors include epilepsy, brain injury, alcohol, sleep loss and bupropion.' } ] },
  { id: 'e5tdcs', t: 'tDCS and ECT', p: '442, 444–445', b: [
    { p: '**tDCS** is third line as an add-on in resistant OCD. Without resistance, adding it is **not recommended** (level 2, negative), and there is **no recommendation** for tDCS alone (level 3, negative).' },
    { p: '**ECT** is not a routine treatment for OCD. Consider it for what comes with OCD: psychotic mood disorder, suicidality or catatonia.' } ] },
  { id: 'e5dbs', t: 'Deep brain stimulation and neurosurgery', p: '442–445', b: [
    { p: 'These are last resorts: refractory, extremely severe OCD for **more than 5 years**, after adequate medication, an add-on trial and CBT.' },
    { table: { stack: 1, cap: 'Two surgical options', head: ['', 'Deep brain stimulation', 'Ablative neurosurgery'], rows: [ ['**How**', 'Implanted electrodes and a pulse generator', 'A small permanent lesion, most often a **capsulotomy**'], ['**Response**', 'About half or more', 'About half'], ['**Reversible?**', 'Yes: adjust it or switch it off', '**No**'], ['**Main problems**', '**Hypomania**, impulsivity, infection, seizure, brain bleed, device faults. About 31% have a serious event', 'Headache, and rarely seizure, brain bleed, or lasting personality or cognitive change'], ['**Suits**', 'Someone who can attend for programming', 'Someone who cannot, or who has a high risk of impulsivity or bipolar illness'] ] } } ] }
 ],
 hy: [
  ['**rTMS** added on is **first line** at the pre-SMA, both DLPFCs or the right DLPFC.', '424, 442'],
  ['Use TMS **earlier**: after an SSRI and CBT have failed.', '442'],
  ['**Deep TMS** is second line.', '424'],
  ['**tDCS** only in resistant OCD, third line.', '442, 444'],
  ['**DBS and neurosurgery**: refractory OCD only, after more than **5 years**.', '442–443, 445'],
  ['DBS can cause **hypomania**, usually reversible by reprogramming.', '443–444'],
  ['**ECT** is not routine for OCD.', '445']
 ],
 cards: [
  ['rt', 'rTMS targets that are first line in OCD?', 'Both pre-SMAs (low frequency), both DLPFCs (high), or the right DLPFC (low preferred).', '424, 442'],
  ['wh', 'When should TMS be considered in OCD?', 'After an SSRI and CBT have failed, before OCD becomes very resistant.', '442'],
  ['dt', 'Deep TMS in OCD: line and target?', 'Second line. High frequency at the anterior cingulate and medial prefrontal cortex.', '424, 442'],
  ['sz', 'Seizure risk with TMS?', 'Under 1%.', '440'],
  ['td', 'tDCS in OCD?', 'Third line as an add-on in resistant OCD. Without resistance: not recommended as an add-on, and no recommendation for tDCS alone.', '442, 444'],
  ['ec', 'When do you consider ECT in someone with OCD?', 'For comorbid psychotic mood disorder, suicidality or catatonia.', '445'],
  ['cr', 'Who can be considered for DBS or neurosurgery?', 'Refractory, extremely severe OCD for more than 5 years, after adequate medication, add-ons and CBT.', '442–443'],
  ['dv', 'Main advantage of DBS over ablative surgery?', 'It can be adjusted, switched off and tested against sham.', '444'],
  ['hy', 'Typical psychiatric side effect of DBS?', 'Hypomania, usually reversible by reprogramming.', '443–444'],
  ['cap', 'Most common ablative operation for OCD?', 'Capsulotomy.', '443']
 ],
 quiz: [
  { id: 'q1', q: 'An SSRI and CBT/ERP have not been enough. The patient wants no more tablets. What fits the guideline?', c: ['Add rTMS', 'Capsulotomy', 'tDCS alone', 'ECT as routine'], a: 0, why: 'Adjunctive rTMS is first line for three protocols, and should be used earlier than usual.', w: ['', 'Only for refractory OCD.', 'tDCS alone did not work.', 'Not routine in OCD.'], p: '424, 442, 448' },
  { id: 'q2', q: 'Which rTMS plan has no recommendation in OCD?', c: ['Low frequency over both pre-SMAs', 'High frequency over both DLPFCs', 'Low frequency over the orbitofrontal cortex', 'Low frequency over the right DLPFC'], a: 2, why: 'Orbitofrontal rTMS did not beat sham in pooled data.', w: ['First line.', 'First line.', '', 'First line.'], p: '424, 441' },
  { id: 'q3', q: 'Two weeks after a change in DBS settings, a patient sleeps 3 hours and spends freely. What is most likely?', c: ['OCD relapse', 'Hypomania from stimulation', 'Baby pinks', 'A normal response'], a: 1, why: 'Hypomania is a known effect of DBS, and often settles with reprogramming.', w: ['Relapse brings obsessions and rituals.', '', 'This is after childbirth.', 'It needs action.'], p: '443–444' },
  { id: 'q4', q: 'Who comes closest to the criteria for surgery?', c: ['OCD for 1 year, one SSRI tried', 'Extremely severe OCD for 9 years, after several SRIs, add-ons and proper ERP', 'Mild OCD, wants a quick cure', 'OCD with good response to fluoxetine'], a: 1, why: 'Duration over 5 years, extreme severity and failure of adequate treatments are required.', w: ['Far too early.', '', 'Severity is too low.', 'Treatment works.'], p: '442–443' }
 ],
 glossary: [ ['Ablative neurosurgery', 'Surgery that makes a small, permanent lesion in a brain circuit, such as capsulotomy or cingulotomy.', '443'] ]
});

CM.section({ g: 'ocd', id: 'o6',
 read: [
  { id: 'e6look', t: 'How OCD looks in children', p: '445–446', b: [
    { p: 'The criteria are the same as in adults. But young children may show **compulsions without a clear reason**, and may do them to ease a feeling that something is “not right”.' },
    { ul: ['**Insight** is fair to excellent in 89%, and poorer in younger children.', '**Comorbidity** in 64%, most often anxiety. Tics and ADHD are also common.', '**Family accommodation** goes with more severe OCD, and falls with CBT.', '**Tic-related OCD:** symmetry, counting, ordering, “just right”.'] },
    { p: 'The **[[CY-BOCS]]** is the gold standard: 0 to 40, severe from 30.' } ] },
  { id: 'e6first', t: 'First treatment', p: '447, 449–454, 459', link: ['#/map/okid', 'Open the table'], b: [
    { table: { stack: 1, cap: 'Three first-line options', head: ['Option', 'When'], rows: [ ['**CBT/ERP**, with the family', 'Often preferred. 12 to 14 weekly sessions'], ['**SSRI**', 'Severe illness, comorbidity, low motivation, or no therapist'], ['**Both together**', 'Moderate to severe OCD, or comorbidity'] ] } },
    { p: 'CBT and SSRIs work about equally well. Group, telephone, video and internet CBT are **second line**.' },
    { p: '**SPACE** works with the **parents only**, to reduce accommodation. The first results are promising (level 4).' } ] },
  { id: 'e6med', t: 'Medication for children', p: '451–452, 454, 464', b: [
    { table: { cap: 'Daily doses (Table 6c)', head: ['Drug', 'Line', 'Dose'], rows: [ ['Fluoxetine', 'First', '10–80 mg'], ['Sertraline', 'First', '25–200 mg; adolescents 50–300 mg'], ['Fluvoxamine', 'First', '25–300 mg'], ['Escitalopram', 'First, but after fluoxetine or sertraline (QT)', '5–20 mg'], ['Paroxetine', '**Second** (suicidality concern)', '5–60 mg'], ['Clomipramine', '**Second** (side effects, QT)', '25–200 mg'] ] } },
    { ol: ['Start low. Increase about every **3 weeks**.', 'Give it at least **12 weeks**.', 'If it works, continue for **12 months**, then taper over months.'] },
    { warn: 'Watch for agitation and restlessness (behavioural activation), above all before puberty, and for suicidal thoughts. In depression trials these rose slightly. In OCD and anxiety trials they did not.' } ] },
  { id: 'e6non', t: 'When the first treatment is not enough', p: '453–455, 458–459', b: [
    { p: 'A quarter to a third do not respond to the first treatment.' },
    { table: { stack: 1, cap: 'Next steps (Table 6d)', head: ['After', 'Options'], rows: [ ['**CBT/ERP**', 'First line: add an SSRI. Second line: more or more frequent CBT. Third line: intensive outpatient care'], ['**An SSRI**', 'All third line: add CBT/ERP, switch SSRI, switch to clomipramine, intensive CBT, or add aripiprazole or risperidone'] ] } },
    { p: 'If you add an antipsychotic, start very low: risperidone **0.5 mg** or aripiprazole **2 mg**. Check weight, glucose, HbA1c and lipids. Stop it if it does not help in 8 to 12 weeks.' },
    { p: 'D-cycloserine is **not recommended**, and no recommendation can be made for riluzole. Among tricyclics, only clomipramine works.' } ] },
  { id: 'e6good', t: 'Outlook', p: '453, 455', b: [
    { p: 'About **62%** reach remission over time. Even children who did poorly with early CBT did well if treatment went on: at 3 years, 90% had responded and 73% were in remission.' },
    { tip: 'Do not give up after the first 14 weeks.' } ] },
  { id: 'e6pans', t: 'PANDAS and PANS', p: '446, 452–453', b: [
    { p: '**[[PANS]]** is a **sudden**, dramatic start of OCD **or** severely restricted eating, with at least **2** other changes: anxiety, mood swings, aggression, regression, school decline, motor or sensory signs, or physical signs such as poor sleep or bedwetting. **[[PANDAS]]** is the form linked to group A streptococcus. Both are still debated, and no test proves them.' },
    { ul: ['**First line:** the usual CBT and SSRIs.', '**Antibiotics:** only for an **active** infection.', '**Not recommended or not proven:** steroids, tonsillectomy, IVIG, plasma exchange. Leave immune treatment to research or specialist teams.', '**NSAID:** a trial may be considered (level 4).'] } ] }
 ],
 hy: [
  ['Children: **CBT/ERP with the family, an SSRI, or both** are first line.', '447, 450, 452, 459'],
  ['**Paroxetine** is second line in children, unlike in adults.', '454'],
  ['Increase SSRIs about every **3 weeks**, and judge after **12 weeks**.', '454'],
  ['After failed CBT, **add an SSRI** (first line).', '458'],
  ['After a failed SSRI, all options are only **third line**.', '458'],
  ['Continue for **12 months** after response.', '454'],
  ['**PANS**: sudden OCD or restricted eating, plus **2** other changes.', '446'],
  ['**Antibiotics** only if there is an active infection.', '452–453'],
  ['With longer treatment, **73%** were in remission at 3 years.', '453, 455']
 ],
 cards: [
  ['yng', 'How may OCD look different in a young child?', 'Compulsions without a clear obsession, often to ease a “not right” feeling.', '445'],
  ['kfl', 'First-line treatment of OCD in children?', 'CBT/ERP with family involvement, an SSRI, or both if severe or comorbid.', '450, 452, 454, 459'],
  ['kss', 'First-line SSRIs for children with OCD?', 'Fluoxetine, sertraline and fluvoxamine. Escitalopram too, but after fluoxetine or sertraline.', '454'],
  ['kpar', 'Why is paroxetine second line in children?', 'Concern about suicidality, and no FDA approval for this use.', '454'],
  ['kst', 'How fast do you raise an SSRI in a child?', 'About every 3 weeks.', '451, 454'],
  ['kdur', 'How long do you treat a child who responds?', '12 months, then taper over months.', '452, 454'],
  ['kcb', 'CBT/ERP has failed in a child. What next?', 'Add an SSRI (first line, level 2).', '458'],
  ['kfs', 'An SSRI has failed in a child. What next?', 'No first- or second-line option. Third line: add CBT, switch, or add aripiprazole or risperidone.', '458'],
  ['kap', 'Starting doses of risperidone and aripiprazole as add-ons in children?', '0.5 mg and 2 mg a day.', '455'],
  ['spc', 'What is SPACE?', 'A programme for parents only. It reduces family accommodation.', '449'],
  ['pan', 'Core features of PANS?', 'Sudden OCD or severely restricted eating, with 2 or more other neuropsychiatric changes.', '446'],
  ['pda', 'What links PANDAS to PANS?', 'PANDAS is the form associated with group A streptococcus.', '446'],
  ['ptx', 'First-line treatment of PANDAS or PANS?', 'The usual CBT and SSRIs. Antibiotics only for active infection.', '452–453'],
  ['act', 'What is behavioural activation as a side effect?', 'Restlessness, agitation or impulsivity on an SSRI, above all before puberty.', '451, 461']
 ],
 quiz: [
  { id: 'q1', q: 'Ella, 9, has mild to moderate OCD. A trained therapist is available, and her parents are keen. What is the best start?', c: ['CBT/ERP with her parents involved', 'Paroxetine', 'Risperidone', 'Antibiotics'], a: 0, why: 'CBT/ERP and family-based CBT are first line, and often preferred.', w: ['', 'Second line in children.', 'Only an add-on.', 'Only for active infection.'], p: '447, 450' },
  { id: 'q2', q: 'A 15-year-old has severe OCD with depression. What fits best?', c: ['Self-guided app', 'CBT/ERP with an SSRI', 'Hypnosis', 'Clomipramine first'], a: 1, why: 'Combined treatment is first line in moderate to severe OCD or with comorbidity.', w: ['Too little for severe OCD.', '', 'Not supported.', 'Second line.'], p: '452, 459' },
  { id: 'q3', q: 'Ben, 11, did not improve after 14 sessions of good CBT/ERP. Which step is first line?', c: ['Add an SSRI', 'Add D-cycloserine', 'Add riluzole', 'Stop treatment'], a: 0, why: 'Adding an SSRI is first line (level 2). More CBT is second line.', w: ['', 'No recommendation; trials were negative.', 'No recommendation.', 'Many respond later.'], p: '458' },
  { id: 'q4', q: 'An 8-year-old wakes one day with severe washing rituals, terror at bedtime, bedwetting and new tics. The throat swab is negative. What is right?', c: ['Long-term antibiotics', 'Suspect PANS; examine, and offer CBT and an SSRI', 'Tonsillectomy', 'High-dose steroids'], a: 1, why: 'Sudden onset with several other changes suggests PANS. The usual OCD treatments come first.', w: ['Antibiotics are for active infection.', '', 'It showed no effect.', 'Not recommended.'], p: '446, 452–453' },
  { id: 'q5', q: 'A 7-year-old becomes restless, impulsive and giggly 5 days after an increase in fluoxetine. What is most likely?', c: ['OCD is worse', 'Behavioural activation', 'PANDAS', 'Seizures'], a: 1, why: 'It is common before puberty, and may limit the dose.', w: ['Rituals would increase.', '', 'There is no sudden OCD onset.', 'Nothing suggests them.'], p: '451' }
 ],
 glossary: [
  ['CY-BOCS', 'Children’s Yale-Brown Obsessive Compulsive Scale, 0 to 40.', '446'],
  ['PANS', 'Paediatric acute-onset neuropsychiatric syndrome: sudden OCD or restricted eating, with at least 2 other changes.', '446'],
  ['PANDAS', 'The form of PANS linked to group A streptococcal infection.', '446']
 ]
});

CM.section({ g: 'ocd', id: 'o7',
 read: [
  { id: 'e7preg', t: 'Pregnancy and breastfeeding', p: '451, 456–457', link: ['#/map/operi', 'Open the table'], b: [
    { p: 'OCD is more common in the **third trimester and after birth**. Typical fears are contamination, and harming the baby by accident or on purpose.' },
    { warn: '**Assess before you reassure.** Rule out psychosis, a real intent to harm, a reason she gives for harming the baby, and a high risk of impulsive harm. Unwanted thoughts also occur in depression and anxiety. Mistaking OCD for psychosis has a cost too: a child may be taken away for no reason.' },
    { ul: ['**First line:** CBT/ERP, or **sertraline, escitalopram, citalopram or fluvoxamine**.', '**Second line:** fluoxetine, clomipramine. **Third line:** paroxetine, venlafaxine.', '**Before a second drug:** raise the dose, or add psychotherapy (level 4).', '**Add-ons to an SSRI:** risperidone is second line. Aripiprazole, haloperidol, lamotrigine and pregabalin are third line. No recommendation for quetiapine or olanzapine. Paliperidone is not recommended.', '**After birth:** time-intensive CBT helps (level 3), because weekly visits are hard with a newborn. An SSRI may come first if she is too unwell to do ERP.', '**Evidence is thin:** no medication trial in postpartum OCD alone, only case series and open studies (level 4). Otherwise follow the general adult advice.'] },
    { table: { stack: 1, cap: 'Safety points to discuss (pp. 451, 456–457)', head: ['Medication', 'What the article says'], rows: [ ['**SSRIs and SNRIs**', 'Perhaps slightly more heart malformations after first-trimester use. PPHN: about 2 in 1000 babies, perhaps 3 in 1000 after third-trimester use. Poor neonatal adaptation: up to 30%, usually gone in 2 to 3 days'], ['**Citalopram**', 'QT: above 20 mg, regular ECGs. Take care in pregnancy and breastfeeding'], ['**Lamotrigine**', 'Clearance can rise from week 5, by more than 200%, so levels fall'], ['**Any antiepileptic**', 'Folic acid, at least 0.4 mg a day'], ['**Antipsychotics**', 'Gestational diabetes and large babies, more with olanzapine than quetiapine. Risperidone: slightly more heart defects in some analyses'], ['**Breastfeeding**', 'SSRIs are generally low risk. Least in milk: sertraline, fluvoxamine, paroxetine. The lines are the same as in pregnancy'] ] } },
    { note: 'The antidepressant lines agree with the 2024 perinatal guideline, which does not rank add-ons for OCD. The add-on lines rest mostly on studies of resistant OCD outside this period.' } ] },
  { id: 'e7old', t: 'Older adults', p: '457–460', link: ['#/map/oold', 'Open the table'], b: [
    { warn: 'New OCD around **50 or later** is unusual. Look for a brain cause: examination and **imaging**.' },
    { ul: ['**First line:** an SSRI other than paroxetine, or CBT/ERP (level 4).', '**Second line:** paroxetine and clomipramine, because of anticholinergic and heart effects.', '**Start** at **25 to 50%** of the usual starting dose, and go slowly.', '**Check** sodium, ECG and kidney function. Protect the stomach if the patient takes an NSAID or aspirin.', '**Resistant:** add aripiprazole (second line), or lithium, lamotrigine or olanzapine (third line). Antipsychotics raise the risk of stroke.'] },
    { p: 'Scruples about sin and ritual handwashing are more common at this age. Watch for harm from restricted eating or drinking, or damaged skin.' } ] },
  { id: 'e7asd', t: 'OCD with autism', p: '412, 452, 460–461', link: ['#/map/oasd', 'Open the table'], b: [
    { p: 'Each can hide the other. In autism, repetitive behaviour has no clear feared outcome. In OCD, it answers an obsession, and checking is more common.' },
    { ul: ['**Medication:** fluoxetine is first line (level 3). Fluvoxamine is first line for OCD with restricted, repetitive behaviours (level 2). **Start low, go slow**, and watch for activation.', '**CBT:** adapt it. More sessions, less cognitive work, and ask caregivers to help plan and to report progress.', '**Risperidone** added on: third line.'] },
    { note: 'Table 7b lists CBT as second line. The box under it calls function-based CBT the first-line psychological treatment.' } ] }
 ],
 hy: [
  ['Unwanted, distressing thoughts of harming the baby are common in **perinatal OCD**. Still **rule out** psychosis, intent and impulsive risk.', '456'],
  ['Pregnancy and breastfeeding: **sertraline, escitalopram, citalopram or fluvoxamine**, or CBT/ERP.', '456'],
  ['New OCD at **50 or later**: look for a **brain** cause.', '457–458'],
  ['Older adults: start at **25 to 50%** of the usual dose, and avoid paroxetine first.', '458–460'],
  ['Older adults: check **sodium, ECG and kidneys**.', '458, 460'],
  ['OCD with autism: **fluoxetine** first, and adapted CBT.', '452, 461']
 ],
 cards: [
  ['when', 'When in the perinatal period is OCD more common?', 'In the third trimester and after birth.', '456'],
  ['mis', 'What is the danger of mistaking perinatal OCD for psychosis?', 'Wrong treatment, and even removal of the child.', '456'],
  ['pfl', 'First-line medication for OCD in pregnancy?', 'Sertraline, escitalopram, citalopram or fluvoxamine.', '451, 456'],
  ['add', 'An SSRI is not enough in pregnancy. What before a second drug?', 'A higher dose, or added psychotherapy.', '456–457'],
  ['pad', 'Second-line add-on to an SSRI in perinatal OCD?', 'Risperidone. Aripiprazole, first line in other adults with resistant OCD, is third line here.', '422, 451'],
  ['late', 'New OCD at 62: what must you do?', 'Look for an organic brain cause, with examination and imaging.', '457'],
  ['ofl', 'First-line drugs for OCD in older adults?', 'SSRIs other than paroxetine.', '459–460'],
  ['ost', 'Starting dose of an SSRI in older adults with OCD?', '25 to 50% of the usual adult starting dose.', '458, 460'],
  ['och', 'What do you monitor on an SSRI in older adults?', 'Sodium, ECG and kidney function.', '458, 460'],
  ['oap', 'Second-line add-on for resistant OCD in older adults?', 'Aripiprazole.', '459'],
  ['aut', 'First-line medication for OCD with autism?', 'Fluoxetine, started low.', '452, 461'],
  ['acb', 'How do you adapt CBT for OCD with autism?', 'More sessions, less cognitive restructuring, and caregivers who help plan and report progress.', '452, 461']
 ],
 quiz: [
  { id: 'q1', q: 'Mr. Cruz, 68, starts checking the stove 50 times a day. He has no past psychiatric illness. What comes first?', c: ['Reassure him: OCD is common at this age', 'Neurological examination and brain imaging', 'Clomipramine 250 mg', 'Deep brain stimulation'], a: 1, why: 'New OCD after about 50 is unusual and may signal a vascular, infectious or degenerative brain disease.', w: ['It is rare at this age.', '', 'Second line, and unsafe at this dose here.', 'This is a last resort.'], p: '457–458' },
  { id: 'q2', q: 'Which SSRI should not be the first choice for OCD in an older adult?', c: ['Sertraline', 'Paroxetine', 'Escitalopram', 'Fluvoxamine'], a: 1, why: 'Paroxetine is anticholinergic and second line at this age.', w: ['First line.', '', 'First line, with a QT limit.', 'First line.'], p: '458–460' },
  { id: 'q3', q: 'A boy with autism lines up his toys for hours and is content. He gets upset only if interrupted. What does this suggest?', c: ['OCD', 'Repetitive behaviour of autism', 'Mania', 'Psychosis'], a: 1, why: 'There is no feared outcome or relief from distress, so this fits autism.', w: ['There is no obsession to answer.', '', 'There is no mood change.', 'There are no psychotic symptoms.'], p: '412, 460' },
  { id: 'q4', q: 'A mother with a 4-week-old baby and OCD cannot come weekly. Which format has support?', c: ['Time-intensive CBT', 'No therapy until the baby is 1', 'Progressive muscle relaxation', 'Stress management'], a: 0, why: 'Time-intensive CBT reduced symptoms after birth (level 3).', w: ['', 'Do not delay treatment.', 'Not recommended for OCD.', 'Not recommended for OCD.'], p: '457' }
 ],
 glossary: []
});

CM.section({ g: 'ocd', id: 'o8',
 read: [
  { id: 'e8gap', t: 'What we still do not know', p: '462–464', b: [
    { ul: ['**Resistance:** one agreed definition, and the best order of add-ons.', '**First treatment:** who does better with CBT, and who with medication.', '**Duration:** how long to treat, and how to stop safely.', '**CBT:** how lasting the benefit is, and what counts as an adequate trial.', '**TMS:** the best target, the best time to use it, and maintenance.', '**Children:** tests for PANDAS and PANS, and more trials of add-ons.', '**Perinatal, older and autistic patients:** almost no trials.'] },
    { tip: 'When an examiner asks “what is the evidence?”, it is fine to say that trials are missing.' } ] }
 ],
 hy: [
  ['There is **no agreed definition** of resistant OCD.', '463'],
  ['There are **almost no trials** in older adults or perinatal patients.', '457, 460, 464']
 ],
 cards: [
  ['gap', 'Name two important gaps in OCD research.', 'No agreed definition of resistance, and few trials in perinatal, older or autistic patients.', '463–464'],
  ['gen', 'Can a genetic test choose the SSRI for OCD today?', 'Not in routine care. The data are too few.', '423, 462–463']
 ],
 quiz: [
  { id: 'q1', q: 'Why do studies of “resistant OCD” often disagree?', c: ['They use different definitions of resistance', 'OCD does not exist in some countries', 'The Y-BOCS cannot measure change', 'All were done in children'], a: 0, why: 'Without one definition, studies include very different patients.', w: ['', 'It is found worldwide.', 'It is the gold standard for change.', 'Most were in adults.'], p: '438, 463' }
 ],
 glossary: []
});
