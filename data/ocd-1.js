/* OCD 2025 guideline (CANMAT with ICOCS), Sections 1 to 3. Paraphrased from Van Ameringen, Fineberg et al., J Psychiatr Res 2026;199:404-488 (cited to p. 464).
   Section ids are o1 to o8. Journal page = page of the in-press PDF + 403. The tables are in data/ocd-tools.js. */
CM.section({ g: 'ocd', id: 'o1',
 read: [
  { id: 'e1how', t: 'How to read this guideline', p: '406–408', b: [
    { p: 'This is CANMAT’s first OCD guideline, written with the International College of Obsessive-Compulsive Spectrum Disorders ([[ICOCS]]). It covers all ages. The literature search ended in April 2024.' },
    { table: { cap: 'Levels of evidence', head: ['Level', 'What it takes'], rows: [ ['**1**', 'A precise meta-analysis, or at least 2 controlled double-blind trials with 30 or more per arm'], ['**2**', 'A less precise meta-analysis, or 1 such trial'], ['**3**', 'At least 1 controlled double-blind trial with 10 to 29 per arm, or health system data'], ['**4**', 'Trials without an active control or placebo, open trials, case series, expert opinion'] ] } },
    { p: 'For psychotherapy, a **waiting list does not count** as a proper control. Such a trial gives only level 4.' },
    { table: { cap: 'Lines of treatment', head: ['Line', 'What it takes'], rows: [ ['**First**', 'Level 1 or 2, plus clinical support'], ['**Second**', 'Level 3 or better, plus clinical support'], ['**Third**', 'Level 4 or better, plus clinical support'], ['**Not recommended**', 'Level 1 or 2 evidence that it does **not** work'], ['**Unable to recommend**', 'Level 3 or 4 evidence that it does not work'] ] } },
    { tip: '“Not recommended” means good proof of failure. “Unable to recommend” means weak or doubtful proof. This app shows the second as “No specific recommendation”.' },
    { p: 'Some lines were changed because the meta-analyses were of poor quality. For example, olanzapine and quetiapine as add-ons moved to “unable to recommend” (pp. 422–423).' } ] },
  { id: 'e1names', t: 'New names for old drugs', p: '408', b: [
    { p: 'The article often names drugs by what they do ([[Neuroscience-based Nomenclature]]). An atypical antipsychotic becomes a **serotonin-dopamine modulator**. **[[SRI]]** means an SSRI **or clomipramine**.' } ] }
 ],
 hy: [
  ['A waiting-list trial of psychotherapy gives only **level 4** evidence.', '407'],
  ['**Not recommended** means level 1 or 2 proof of failure. **Unable to recommend** means level 3 or 4.', '407'],
  ['**SRI** means the SSRIs **and clomipramine**.', '415–416'],
  ['This is the first CANMAT guideline for OCD, and it covers **all ages**.', '406']
 ],
 cards: [
  ['unable', '“Not recommended” versus “unable to recommend” in the OCD guideline?', 'Not recommended: level 1 or 2 evidence of no effect. Unable to recommend: only level 3 or 4 evidence of no effect.', '407'],
  ['wait', 'Why is a waiting-list trial of CBT rated only level 4?', 'A waiting list is not an active control, so expectation could explain the result.', '407'],
  ['sri', 'What does SRI include?', 'The SSRIs and clomipramine.', '415–416'],
  ['sdm', 'What is a serotonin-dopamine modulator?', 'The mechanism-based name for an atypical antipsychotic.', '408']
 ],
 quiz: [
  { id: 'q1', q: 'A psychotherapy trial in OCD beats a waiting list, with 40 patients per arm. What level of evidence is it?', c: ['Level 1', 'Level 2', 'Level 3', 'Level 4'], a: 3, why: 'Without an active control, even a larger trial is level 4 here.', w: ['This needs an active control and more trials.', 'This needs an active control.', 'This needs an active control too.', ''], p: '407' },
  { id: 'q2', q: 'A drug fails in one small double-blind trial with 15 patients per arm. Which label fits?', c: ['Not recommended', 'Unable to recommend', 'Third line', 'Second line'], a: 1, why: 'Level 3 negative evidence leads to “unable to recommend”.', w: ['This needs level 1 or 2 evidence of failure.', '', 'A line needs evidence that the drug works.', 'A line needs evidence that the drug works.'], p: '407' }
 ],
 glossary: [
  ['ICOCS', 'International College of Obsessive-Compulsive Spectrum Disorders, CANMAT’s partner for this guideline.', '406'],
  ['Neuroscience-based Nomenclature', 'A system that names psychiatric drugs by mechanism instead of by use.', '408'],
  ['SRI', 'Serotonin reuptake inhibitor: the SSRIs and clomipramine.', '415–416']
 ]
});

CM.section({ g: 'ocd', id: 'o2',
 read: [
  { id: 'e2what', t: 'What OCD is', p: '408, 411–412', b: [
    { p: '**Obsessions** are unwanted thoughts, urges or images that keep coming back and cause distress. **Compulsions** are acts, visible or mental, done in response. They are clearly excessive, or not realistically linked to what they should prevent.' },
    { p: 'For a diagnosis, symptoms must take time, or cause clear distress or impairment. DSM-5-TR adds two specifiers: **insight** and **tic-related**. About 30% have a tic disorder at some time.' },
    { p: 'OCD is no longer an anxiety disorder in DSM. It leads its own group, the **[[OCRDs]]**, with body dysmorphic, hoarding, hair-pulling and skin-picking disorders.' } ] },
  { id: 'e2common', t: 'How common, and when it starts', p: '408–411', b: [
    { ul: ['**Lifetime:** 1.3 to 2.4%, and probably underestimated, because of secrecy, stigma and lack of information.', '**Heritability:** about 50%.', '**Onset:** peak at 14.5 years. About 45% start before 18 and 64% before 25 (counting related disorders too). New OCD after 50 is rare.', '**Boys** start earlier than girls.'] },
    { p: 'The course is long and fluctuates. It costs work, family life and health. Mortality is about **twice** that of the general population.' } ] },
  { id: 'e2sui', t: 'Suicide risk', p: '411', b: [
    { p: 'About **1 in 8** patients has attempted suicide, and almost half have had suicidal thoughts at some time. Assess the risk in **every** patient.' },
    { p: 'Watch closely with severe obsessions, depression, substance use, long untreated illness, or a family history of psychiatric illness.' } ] },
  { id: 'e2ddx', t: 'What else could it be?', p: '412', b: [
    { table: { stack: 1, cap: 'Look-alikes (Table 2a, shortened)', head: ['Condition', 'How it differs from OCD'], rows: [ ['**Generalized anxiety**', 'Worries about real-life matters, without compulsions'], ['**Depression**', 'Thoughts fit the low mood and are self-critical. No rituals'], ['**Psychosis**', 'Hallucinations or thought disorder as well'], ['**[[OCPD]]**', 'A lasting need for order and control. No intrusions'], ['**Tics**', 'Simpler movements, not aimed at relieving an obsession'], ['**Autism**', 'Repetitive acts are comforting. Social difficulties since early life'], ['**Body dysmorphic, eating, illness anxiety**', 'Limited to appearance, weight and food, or illness'], ['**Addictions, impulse control**', 'The act usually brings pleasure'] ] } },
    { warn: 'Poor insight is part of the OCD spectrum. A firmly held obsession is not automatically psychosis.' } ] },
  { id: 'e2first', t: 'Choosing the first treatment', p: '413–415, 448', b: [
    { p: 'Two choices are first line and work equally well in the short term: **[[CBT/ERP]]** and an **SSRI**. Decide with the patient, by preference, access, comorbidity, insight and severity.' },
    { table: { cap: 'A proper first trial', head: ['Treatment', 'What is enough'], rows: [ ['**CBT/ERP**', '12 to 14 one-to-one sessions (range 5 to 23)'], ['**SSRI**', 'At least **12 weeks**, up to the highest licensed dose she or he can tolerate'] ] } },
    { p: 'Side effects and the distress of exposure come **before** the benefit, so prepare the patient. Do not switch too early. With SSRIs, about three-quarters of the short-term gain comes in the first 6 weeks.' },
    { p: 'Refer early to a specialist if the illness is severe or complex, or if first-line treatment fails.' } ] },
  { id: 'e2meas', t: 'Measuring change', p: '413, 415', b: [
    { p: 'The **[[Y-BOCS]]** is the gold standard: 10 items, 0 to 40. **30 or more** is severe, and **10 or less** is remission.' },
    { table: { cap: 'Response in OCD', head: ['Word', 'Drop in Y-BOCS'], rows: [ ['**Full response**', '35% or more, and much or very much improved'], ['**Partial response**', 'More than 25% but less than 35%'], ['**No response**', 'Less than 25%'] ] } },
    { tip: 'In depression, response means a 50% drop. In OCD, **35%** is enough.' } ] },
  { id: 'e2delay', t: 'The cost of delay', p: '409, 414', b: [
    { p: 'Adults wait **7 to 10 years** before their first proper treatment. More than **24 months** untreated predicts a poorer response. So ask about OCD, above all if it runs in the family.' } ] },
  { id: 'e2keep', t: 'How long to treat', p: '414–415, 423–424', b: [
    { p: 'Relapse after stopping an SRI is common: 32 to 94% in placebo-switch trials. Continue for **at least 12 months**, and possibly **without end**, if it is well tolerated (level 4).' },
    { ul: ['Taper slowly, with a relapse plan. Watch for relapse and suicide risk.', '**Do not rely on CBT** to prevent relapse after an SRI is stopped (level 3 negative).', 'Booster sessions may help to keep the gains of CBT.'] } ] },
  { id: 'e2fam', t: 'The family', p: '410, 415, 446', b: [
    { p: '**[[Family accommodation]]** means that relatives join in rituals, follow the rules of OCD or keep giving reassurance. It is meant kindly, but it feeds the illness and causes conflict. Help families to reduce it, at **any** age.' } ] }
 ],
 hy: [
  ['First line: **CBT/ERP or an SSRI**. They work equally well in the short term.', '413'],
  ['An SSRI trial takes at least **12 weeks**, at the highest dose the patient tolerates.', '413, 416'],
  ['CBT/ERP: **12 to 14 sessions**.', '415'],
  ['Response in OCD is a **35%** drop in Y-BOCS. Remission is **10 or less**.', '413, 415'],
  ['Continue a working SRI for **at least 12 months**, possibly indefinitely.', '414–415'],
  ['Adults wait **7 to 10 years** for proper treatment.', '409, 414'],
  ['About **1 in 8** patients has attempted suicide.', '411'],
  ['**Family accommodation** feeds OCD. Reduce it at any age.', '410, 415, 446'],
  ['New OCD after **50** is rare.', '409']
 ],
 cards: [
  ['obs', 'Obsession versus compulsion?', 'Obsession: an unwanted, distressing thought, urge or image. Compulsion: a visible or mental act done in response.', '408'],
  ['spec', 'The two DSM-5-TR specifiers for OCD?', 'Insight, and tic-related.', '411–412'],
  ['life', 'Lifetime prevalence of OCD?', '1.3 to 2.4%.', '408'],
  ['age', 'When does OCD usually start?', 'Peak at 14.5 years. 64% start before 25. After 50 it is rare.', '409'],
  ['att', 'Lifetime suicide attempts in OCD?', 'About 1 in 8.', '411'],
  ['gad', 'OCD versus generalized anxiety?', 'GAD worries are about real-life matters and come without compulsions.', '412'],
  ['ocpd', 'OCD versus OCPD?', 'OCPD is a lasting pattern of perfectionism and control, without intrusions or repetitive rituals.', '412'],
  ['asd', 'OCD versus repetitive behaviour in autism?', 'In autism the behaviour is comforting. In OCD it is meant to relieve distress or prevent harm.', '412'],
  ['fl', 'First-line choices for OCD?', 'CBT/ERP or an SSRI (both level 1).', '413'],
  ['tri', 'What is an adequate SSRI trial in OCD?', 'At least 12 weeks at the highest tolerated licensed dose.', '413, 415–416'],
  ['yb', 'Y-BOCS: range, severe, remission?', '0 to 40. Severe is 30 or more. Remission is 10 or less.', '413'],
  ['rsp', 'Response, partial response and non-response in OCD?', 'A Y-BOCS drop of 35% or more, over 25% but under 35%, and under 25%.', '415'],
  ['dui', 'How long do adults with OCD go untreated?', 'Usually 7 to 10 years. Beyond 24 months, response is poorer.', '409, 414'],
  ['dur', 'How long do you continue an SRI that works?', 'At least 12 months, possibly indefinitely.', '414–415'],
  ['cbtp', 'Does CBT protect against relapse when an SRI is stopped?', 'Do not rely on it (level 3 negative).', '414–415'],
  ['fa', 'What is family accommodation?', 'Relatives join rituals, follow OCD’s rules or give repeated reassurance, which keeps OCD going.', '410, 446']
 ],
 quiz: [
  { id: 'q1', q: 'Paolo has moderate OCD and no other illness. He asks if medicine is stronger than therapy. What do you say?', c: ['Medicine is always better', 'CBT/ERP and SSRIs work equally well in the short term, so we can choose together', 'Therapy is only for children', 'Neither works alone'], a: 1, why: 'Both are first line with level 1 evidence.', w: ['Short-term efficacy is similar.', '', 'It is first line in adults too.', 'Both work alone.'], p: '413' },
  { id: 'q2', q: 'After 5 weeks on sertraline 100 mg, Y-BOCS has gone from 28 to 24. She tolerates it. What next?', c: ['Switch at once', 'Raise the dose and complete at least 12 weeks', 'Add an antipsychotic', 'Refer for deep brain stimulation'], a: 1, why: 'OCD responds slowly, and higher doses work better. Judge after 12 weeks at the highest tolerated dose.', w: ['Too early.', '', 'This is for resistant OCD.', 'This is a last resort.'], p: '413, 416' },
  { id: 'q3', q: 'Y-BOCS falls from 30 to 19, and the patient is much improved. How do you describe this?', c: ['Remission', 'Full response', 'Partial response', 'No response'], a: 1, why: 'The drop is 37%, above the 35% needed. Remission needs a score of 10 or less.', w: ['The score is still 19.', '', 'Partial is more than 25% but under 35%.', 'He has improved by more than a third.'], p: '413, 415' },
  { id: 'q4', q: 'A man arranges his desk for hours because “it must be done properly”. He is proud of it. He has no intrusive thoughts, and has been this way since youth. What fits best?', c: ['OCD', 'OCPD', 'Tic disorder', 'Psychosis'], a: 1, why: 'Lifelong perfectionism without intrusions, and with pride, points to OCPD.', w: ['There are no obsessions or distress.', '', 'This is not a brief movement.', 'There are no psychotic symptoms.'], p: '412' },
  { id: 'q5', q: 'Dina has been well on fluoxetine for 5 months and wants to stop. What do you advise?', c: ['Stop now', 'Continue to at least 12 months, then review', 'Stop and start CBT as protection', 'Halve the dose every day'], a: 1, why: 'Relapse is common after stopping. CBT should not be relied on to prevent it.', w: ['Relapse is likely.', '', 'CANMAT advises against relying on this.', 'Withdrawal should be gradual, and it is too early.'], p: '414–415' }
 ],
 glossary: [
  ['OCRDs', 'Obsessive-compulsive and related disorders: OCD, body dysmorphic, hoarding, hair-pulling and skin-picking disorders, and others.', '408'],
  ['OCPD', 'Obsessive-compulsive personality disorder: lasting perfectionism, rules and control, without true obsessions or compulsions.', '412'],
  ['CBT/ERP', 'Cognitive behavioural therapy with exposure and response prevention: face the trigger, and do not carry out the compulsion.', '424–425'],
  ['Y-BOCS', 'Yale-Brown Obsessive Compulsive Scale, 0 to 40. The gold standard for severity.', '413'],
  ['Family accommodation', 'Changes that relatives make to fit in with OCD, such as joining rituals or giving reassurance.', '410']
 ]
});

CM.section({ g: 'ocd', id: 'o3',
 read: [
  { id: 'e3ssri', t: 'SSRIs: the six first-line drugs', p: '415–416, 418', link: ['#/map/oad', 'Open the table'], b: [
    { p: 'All six SSRIs are first line (level 1), and **none is more effective** than another.' },
    { table: { cap: 'Daily doses for OCD (Table 3c)', head: ['Drug', 'Dose'], rows: [ ['Sertraline', '100–200 mg'], ['Fluoxetine', '20–80 mg'], ['Fluvoxamine', '200–300 mg'], ['Paroxetine', '40–60 mg'], ['Escitalopram', '10–20 mg'], ['Citalopram', '20–40 mg'] ] } },
    { tip: 'OCD often needs **higher doses** and **more time** than depression.' },
    { warn: '**QT:** do not go above escitalopram **20 mg** or citalopram **40 mg**. Over 65, take care above escitalopram 10 mg or citalopram 20 mg. The same citalopram limit applies to CYP2C19 poor metabolizers and with CYP2C19 inhibitors.' } ] },
  { id: 'e3pick', t: 'Which SSRI?', p: '416', b: [
    { p: 'Choose by side effects, interactions and comorbidity.' },
    { ul: ['**Paroxetine:** more weight gain.', '**Citalopram, escitalopram:** monitor QTc.', '**Fluvoxamine:** many interactions, for example through CYP1A2 and 3A4. **Paroxetine, fluoxetine:** CYP2D6.', '**Everyone:** ask about sexual side effects. Check sodium in older patients and with thiazides.'] },
    { p: 'Most side effects are worst in the first 2 weeks. Sexual effects and weight gain may last.' } ] },
  { id: 'e3cmi', t: 'Clomipramine and venlafaxine', p: '416, 418', b: [
    { p: '**Clomipramine** (100 to 250 mg) is **second line**. It works, but not clearly better than an SSRI, and it is harder to tolerate: anticholinergic effects, weight gain, sedation, and rare arrhythmia or seizures. Above **250 mg** the risk of seizures and arrhythmia rises.' },
    { p: '**Venlafaxine** (150 to 300 mg) is **third line** in the table. It matched paroxetine in one trial, but no good placebo trial supports it, and high doses can raise blood pressure.' },
    { note: 'The text on p. 416 calls venlafaxine second line. Table 3c says third line, and this app follows the table.' } ] },
  { id: 'e3tic', t: 'OCD with tics', p: '416–417', b: [
    { p: 'Start with the **same first-line treatment**. Tics do not change the response to SSRIs over 2 years, and an added antipsychotic does not work better with tics (level 1 negative). If tics are disabling, consider an SSRI with an antipsychotic.' } ] },
  { id: 'e3pred', t: 'Who responds less well', p: '416–417, 423', b: [
    { table: { stack: 1, cap: 'Factors linked to a poorer response', head: ['To CBT', 'To medication'], rows: [ ['Severe depression, tics, poor insight, hoarding, family history of OCD, past failed CBT, **homework not done**, weak alliance', 'Early onset or long untreated illness, hoarding, past poor response, **poor adherence**'] ] } },
    { p: 'The type of obsession does not predict response well enough to guide treatment. **Pharmacogenetic testing** is not recommended in routine care.' } ] },
  { id: 'e3com1', t: 'OCD with depression, anxiety or bipolar disorder', p: '417–420', b: [
    { p: 'About **70%** of adults seen in clinics have another disorder. Depression is very common, at about 40%.' },
    { ul: ['**Depression:** an SRI treats both.', '**Anxiety disorders:** an SSRI, ideally one that covers both. Social anxiety predicts a poorer response.', '**Bipolar disorder: stabilize the mood first.** If OCD remains, add CBT/ERP, TMS or an SSRI. Keep the mood stabilizer at a therapeutic dose, and watch for a switch, above all in the first **8 weeks**.'] },
    { warn: 'Reports in people with both disorders suggest **more** manic switches on SRIs, although SSRIs added to a mood stabilizer look safe in bipolar disorder in general. CBT and TMS do not seem to cause switches.' } ] },
  { id: 'e3com2', t: 'OCD with schizophrenia, ADHD or related disorders', p: '417, 420–421, 423', b: [
    { table: { stack: 1, cap: 'Expert advice (Table 3b, shortened)', head: ['With OCD', 'Consider'], rows: [ ['**Schizophrenia**', 'Add an SRI, aripiprazole or both, or switch the antipsychotic (not clozapine) to aripiprazole. CBT/ERP if possible'], ['**ADHD**', 'An SRI and a psychostimulant'], ['**Body dysmorphic disorder**', 'An SRI, at high doses'], ['**Hoarding**', 'Venlafaxine or paroxetine'], ['**Eating disorder**', 'Treat both. Bulimia: fluoxetine. Binge eating: lisdexamfetamine. Anorexia: olanzapine'], ['**Skin picking**', 'An SSRI, memantine or N-acetylcysteine'], ['**Hair pulling**', 'An SSRI alone does not cover both. Add memantine or olanzapine to it, or use N-acetylcysteine'] ] } },
    { p: '**Clozapine** can start or worsen obsessive symptoms. Lowering its dose is not well supported, and may worsen psychosis.' } ] },
  { id: 'e3erp', t: 'CBT with exposure and response prevention', p: '424–425, 431', link: ['#/map/oth', 'Open the psychotherapy table'], b: [
    { p: 'The best-supported psychotherapy (first line, level 1).' },
    { ol: ['**Teach:** what OCD is, and how rituals keep it going.', '**Build a ladder** of feared situations, from easy to hard.', '**Expose:** face the trigger, in real life, in imagination or in virtual reality.', '**Prevent the response:** no ritual, no safety behaviour, no avoidance. The patient learns that distress falls without them.', '**Practise at home**, and plan for relapse.'] },
    { p: 'Few patients drop out of trials, but in ordinary clinics 31 to 65% may.' } ] },
  { id: 'e3ct', t: 'Cognitive therapy', p: '425', b: [
    { p: 'It works on what the patient **makes of** the intrusive thought, not on the thought itself: too much responsibility, overestimated danger, perfectionism, or the belief that thinking something is as bad as doing it. First line (level 1), usually about 16 sessions, one to one. In a **group**, it is not recommended.' } ] },
  { id: 'e3form', t: 'Alone, in a group or online?', p: '419, 426–428, 431–432', b: [
    { ul: ['**One to one, in person** is preferred, above all in severe OCD.', '**Group CBT/ERP** also works (first line, level 1).', '**Internet CBT** is first line (level 1), and better with a therapist’s guidance.', '**Smartphone apps** are third line (level 4).', '**Inpatient or intensive CBT** is for the most severe illness.'] },
    { tip: 'If self-guided CBT fails, the next step is CBT with a therapist, not giving up on CBT.' } ] },
  { id: 'e3oth', t: 'Other psychotherapies', p: '419, 425–426', b: [
    { ul: ['**Second line:** acceptance and commitment therapy, and [[EMDR]] (level 2).', '**Third line:** imagery rescripting, metacognitive therapy, and mindfulness with EEG biofeedback (level 4).', '**Not recommended:** stress management, relaxation, and mindfulness-based cognitive therapy.'] } ] },
  { id: 'e3comb', t: 'Therapy and medication together', p: '419, 429–431', b: [
    { p: 'CBT/ERP with an SRI works better than an **SRI alone**, but **not** better than CBT/ERP alone (level 1). So the combination is second line: try one treatment first.' },
    { ul: ['**On an SSRI with too little response:** add CBT/ERP.', '**After CBT/ERP with too little response:** add an SSRI, or switch to one.', '**D-cycloserine** adds little or nothing to CBT (level 1 negative).'] } ] },
  { id: 'e3cam', t: 'Complementary treatments', p: '420, 432–433', link: ['#/map/ocam', 'Open the table'], b: [
    { p: 'No complementary treatment has strong evidence, so none is above **third line**. Examples are saffron, ashwagandha, milk thistle, valerian, borage, inositol and Kundalini yoga.' },
    { ul: ['**Not recommended:** St. John’s wort, and Hatha yoga alone (level 2 negative).', '**Cannabis:** no better than placebo (level 3 negative).', '**Exercise:** no recommendation for OCD, though it may help compulsions, anxiety and mood.'] } ] }
 ],
 hy: [
  ['All **six SSRIs** are first line, with no difference in efficacy.', '415–416, 418'],
  ['QT limits: escitalopram **20 mg**, citalopram **40 mg**.', '418'],
  ['**Clomipramine** is second line because of side effects. Stay at or below **250 mg**.', '416, 418'],
  ['Tics do **not** change the first treatment.', '416–417'],
  ['Bipolar disorder with OCD: **stabilize the mood first**.', '417, 420'],
  ['**Clozapine** can cause or worsen obsessive symptoms.', '420–421'],
  ['ERP means facing the trigger **without** the ritual.', '424–425'],
  ['**CT in a group** is not recommended. **ERP in a group** is first line.', '419'],
  ['CBT + SRI beats an SRI alone, but **not CBT alone**.', '419, 429–430'],
  ['Not recommended: **relaxation, stress management, MBCT**.', '419'],
  ['**St. John’s wort** does not work in OCD.', '420, 432']
 ],
 cards: [
  ['six', 'First-line medications for OCD?', 'The six SSRIs: sertraline, fluoxetine, fluvoxamine, paroxetine, citalopram and escitalopram.', '416, 418'],
  ['dser', 'Sertraline dose for OCD?', '100 to 200 mg a day.', '418'],
  ['dflx', 'Fluoxetine dose for OCD?', '20 to 80 mg a day.', '418'],
  ['dflv', 'Fluvoxamine dose for OCD?', '200 to 300 mg a day.', '418'],
  ['dpar', 'Paroxetine dose for OCD?', '40 to 60 mg a day.', '418'],
  ['qt', 'Highest recommended doses of escitalopram and citalopram?', '20 mg and 40 mg, because of QT prolongation.', '418'],
  ['cmi', 'Why is clomipramine second line?', 'Side effects and safety: anticholinergic effects, arrhythmia, seizures and toxicity in overdose.', '416'],
  ['cmax', 'Highest advised clomipramine dose, and why?', '250 mg. Above this, seizures and arrhythmias increase.', '418'],
  ['ven', 'Venlafaxine in OCD?', 'Third line in Table 3c (the text says second). There is no good placebo-controlled proof.', '416, 418'],
  ['tic', 'How do tics change the first treatment?', 'They do not. Consider adding an antipsychotic if the tics are disabling.', '416–417'],
  ['bd', 'OCD with bipolar disorder: what first?', 'Stabilize the mood. Then CBT/ERP, TMS or an SSRI if OCD remains.', '417, 420'],
  ['sw', 'When is a manic switch on an SSRI most to be watched for in OCD with bipolar disorder?', 'The first 8 weeks.', '420'],
  ['scz', 'OCD with schizophrenia: options?', 'Add an SRI, aripiprazole or both, or switch a non-clozapine antipsychotic to aripiprazole.', '417, 421'],
  ['clz', 'Which antipsychotic is best known for causing obsessive symptoms?', 'Clozapine.', '420'],
  ['ttm', 'Is an SSRI alone enough for OCD with hair pulling?', 'No. Add memantine or olanzapine to the SSRI, or use N-acetylcysteine.', '417, 421'],
  ['erp', 'What are the two parts of ERP?', 'Exposure to the trigger, and prevention of the compulsion.', '424–425'],
  ['ct', 'What does cognitive therapy target in OCD?', 'The meaning given to the thought, such as responsibility, danger or thought-action fusion.', '425'],
  ['grp', 'ERP and cognitive therapy in groups?', 'ERP: first line. Cognitive therapy: not recommended.', '419'],
  ['icbt', 'Line and level of internet CBT for OCD?', 'First line, level 1. Guidance by a therapist helps.', '419, 427'],
  ['two', 'Second-line psychotherapies for OCD?', 'Acceptance and commitment therapy, and EMDR (level 2).', '419'],
  ['no', 'Psychotherapies not recommended for OCD?', 'Stress management, progressive relaxation, and mindfulness-based cognitive therapy.', '419'],
  ['com', 'Is CBT with an SRI better than CBT alone?', 'No. It is better than an SRI alone.', '419, 429–430'],
  ['dcs', 'D-cycloserine with CBT?', 'Little or no benefit (level 1 negative).', '419, 429'],
  ['cam', 'Highest line of any complementary treatment in OCD?', 'Third line.', '420, 433']
 ],
 quiz: [
  { id: 'q1', q: 'An SSRI is chosen for a 70-year-old with OCD who takes hydrochlorothiazide. What needs special care?', c: ['Sodium, and QTc on citalopram or escitalopram', 'Only blood sugar', 'Nothing', 'Vitamin K'], a: 0, why: 'Age and thiazides raise the risk of hyponatraemia, and QT dose limits are lower over 65.', w: ['', 'This is not the main SSRI risk.', 'There are two clear risks.', 'Not relevant here.'], p: '416, 418' },
  { id: 'q2', q: 'A patient on escitalopram 20 mg has improved only a little. She asks for 40 mg. What is true?', c: ['40 mg is the licensed dose', 'Doses above 20 mg have been studied but are not recommended, because of QT risk', 'More never helps in OCD', 'QT risk does not depend on dose'], a: 1, why: 'Higher doses worked in trials, but QT prolongation limits the recommended dose. If they are used at all, ECG monitoring is needed.', w: ['The recommended maximum is 20 mg.', '', 'Higher doses do work better in OCD.', 'It does.'], p: '416, 418' },
  { id: 'q3', q: 'Leo has bipolar I disorder and is manic. He also washes for hours, as he has for years. What is the first step?', c: ['High-dose fluoxetine', 'Stabilize the mood', 'ERP today', 'Clomipramine'], a: 1, why: 'Mood stabilization comes first, and may ease OCD too.', w: ['An SSRI may worsen mania.', '', 'He cannot use it well while manic.', 'Older studies link it to switching.'], p: '417, 420' },
  { id: 'q4', q: 'Which instruction belongs to ERP?', c: ['Touch the door handle, and wait to wash your hands', 'Relax your muscles when the thought comes', 'Push the thought away', 'Ask your wife whether it is clean'], a: 0, why: 'Exposure without the ritual lets distress fall by itself.', w: ['', 'Relaxation is not recommended for OCD.', 'This is avoidance.', 'Reassurance feeds OCD.'], p: '424–425' },
  { id: 'q5', q: 'A clinic can offer only group treatment. Which one is supported for OCD?', c: ['Group cognitive therapy', 'Group CBT/ERP', 'Group mindfulness-based cognitive therapy', 'Group relaxation'], a: 1, why: 'Group CBT/ERP is first line (level 1).', w: ['Not recommended in group format.', '', 'Not recommended.', 'Relaxation is not recommended.'], p: '419' },
  { id: 'q6', q: 'CBT/ERP has helped, but not enough. The patient has never taken medication. What next?', c: ['Add or switch to an SSRI', 'D-cycloserine', 'St. John’s wort', 'Stop treatment'], a: 0, why: 'CANMAT advises adding an SSRI, or switching to one.', w: ['', 'It adds little or nothing.', 'It does not work in OCD.', 'He has partly responded.'], p: '431' },
  { id: 'q7', q: 'A man with schizophrenia develops checking rituals after starting clozapine, which controls his psychosis well. Which is most reasonable?', c: ['Stop clozapine at once', 'Add an SRI, aripiprazole or both', 'Add a stimulant', 'Hypnosis'], a: 1, why: 'This is the guideline’s advice. Reducing clozapine may worsen psychosis.', w: ['This may bring back psychosis.', '', 'This is for ADHD.', 'There is not enough evidence.'], p: '417, 420–421' }
 ],
 glossary: [ ['EMDR', 'Eye movement desensitization and reprocessing, a trauma-based therapy. Second line in OCD.', '425'] ]
});
