/* MDD 2023 update, Questions 5 to 8. Paraphrased from Lam et al., Can J Psychiatry 2024;69(9):641-687, pp. 668-681. */
CM.section({ g: 'mdd', id: 'm5',
 read: [
  { id: 'a5mbc', t: 'Measurement-based care', p: '668–670', b: [
    { p: '**[[Measurement-based care]]** has three parts: use a validated scale regularly, go over the score with the patient, and use it with your clinical judgement to decide together.' },
    { p: 'It improves adherence and outcomes, above all with medication. It also shows you early who is **not** responding.' },
    { ul: ['**Acute phase:** every **2 to 4 weeks**.', '**Maintenance or chronic illness:** less often.', 'Prefer short scales that the **patient** fills in, such as the PHQ-9 or QIDS-SR.', 'Look at single items too. A PHQ-9 total of 4 can hide severe insomnia.'] },
    { warn: 'Scales support the interview. They do not replace it, and they do not reliably predict suicide attempts.' } ] },
  { id: 'a5def', t: 'Improvement, response, remission', p: '669', b: [
    { table: { cap: 'Definitions on a rating scale', head: ['Term', 'Meaning'], rows: [ ['**Early improvement**', 'Score down by at least **20%** within 2 to 4 weeks'], ['**Response**', 'Score down by at least **50%**'], ['**Remission**', 'HAM-D **7** or less, MADRS **10** or less, PHQ-9 **4** or less'] ] } },
    { p: 'DSM-5 asks for no or almost no symptoms for at least **2 months** before you call it remission.' },
    { tip: 'Less than 20% improvement at **4 weeks** predicts poor outcome. Raise the dose or switch.' } ] },
  { id: 'a5lab', t: 'Blood tests during treatment', p: '670', b: [
    { p: 'Routine laboratory monitoring is **not needed** for antidepressants. Test for a reason:' },
    { table: { stack: 1, cap: 'When to test', head: ['Who', 'What', 'How often'], rows: [ ['**Liver disease**', 'Liver function', 'Baseline, then every 6 to 12 months'], ['**Age 60 and over**', 'Electrolytes, for hyponatraemia', 'Consider'], ['**Drugs that cause weight gain**', 'Weight, glucose, lipids', 'Baseline, then every 6 months'], ['**Lithium**', 'Level, electrolytes, calcium, creatinine, eGFR, TSH', 'Baseline, then every 6 to 12 months, and after any change'], ['**Long-term ketamine or esketamine**', 'Urinalysis, for cystitis', 'Periodically'] ] } } ] }
 ],
 hy: [
  ['Use a validated scale every **2 to 4 weeks** in the acute phase.', '670'],
  ['Early improvement: **20%**. Response: **50%**.', '669'],
  ['Remission: **HAM-D 7, MADRS 10, PHQ-9 4** or less.', '669'],
  ['No early improvement by **4 weeks**: raise the dose or switch.', '669'],
  ['No routine blood tests for antidepressants. Consider **electrolytes from age 60**.', '670'],
  ['Weight, glucose and lipids: baseline and every **6 months** on drugs that cause weight gain.', '668']
 ],
 cards: [
  ['mbc', 'What are the three parts of measurement-based care?', 'Use validated scales regularly, review scores with the patient, and use them with clinical judgement to make decisions together.', '668'],
  ['freq', 'How often should scales be used in the acute phase?', 'Every 2 to 4 weeks.', '670'],
  ['early', 'What is early improvement?', 'At least a 20% drop in score within 2 to 4 weeks.', '669'],
  ['resp', 'What is response?', 'At least a 50% drop in score from baseline.', '669'],
  ['rem', 'Remission cut-offs on HAM-D, MADRS and PHQ-9?', '7 or less, 10 or less, and 4 or less.', '669'],
  ['four', 'What should you do if there is no early improvement by 4 weeks?', 'Consider raising the dose or switching.', '669'],
  ['na', 'Which patients should you consider for electrolyte monitoring on an antidepressant?', 'Those aged 60 and over, because of hyponatraemia.', '670'],
  ['li', 'Which tests does adjunctive lithium need?', 'Level, electrolytes, calcium, creatinine, eGFR and TSH: at baseline, every 6 to 12 months, and after any change.', '670'],
  ['ket', 'Which test is advised for long-term ketamine or esketamine, and why?', 'Periodic urinalysis, to detect cystitis.', '670']
 ],
 quiz: [
  { id: 'q1', q: 'PHQ-9 falls from 20 to 9 after 8 weeks. What is this?', c: ['Remission', 'Response without remission', 'Early improvement only', 'No response'], a: 1, why: 'The fall is 55%, which is response. Remission needs 4 or less.', w: ['The score is still above 4.', '', 'It has passed the 50% mark.', 'A fall of 50% or more is response.'], p: '669' },
  { id: 'q2', q: 'After 4 weeks on escitalopram 10 mg, PHQ-9 has gone from 18 to 17. He tolerates it well. What next?', c: ['Wait another 8 weeks', 'Raise the dose', 'Stop all treatment', 'Order an EEG'], a: 1, why: 'Improvement is under 20% at 4 weeks. Raise the dose, or switch if tolerability is a problem.', w: ['Later response is unlikely without a change.', '', 'He still needs treatment.', 'EEG does not guide this decision.'], p: '669, 675' },
  { id: 'q3', q: 'A healthy 35-year-old starts sertraline. Which blood tests are needed at follow-up?', c: ['None routinely', 'Monthly liver tests', 'Weekly CBC', 'Sertraline level'], a: 0, why: 'Routine tests are not necessary to monitor antidepressants.', w: ['', 'Needed at 6 to 12 months only with liver disease.', 'Not indicated.', 'Blood levels relate weakly to outcome.'], p: '662, 670' },
  { id: 'q4', q: 'A 68-year-old on an SSRI becomes confused and unsteady. Which test does the guideline point to?', c: ['Serum sodium', 'Prolactin', 'Lipid profile', 'HLA typing'], a: 0, why: 'Older adults are more prone to hyponatraemia on antidepressants.', w: ['', 'Linked to antipsychotics such as risperidone.', 'For drugs that cause weight gain.', 'Not part of antidepressant monitoring.'], p: '662, 670' }
 ],
 glossary: [
  ['Measurement-based care', 'Using validated rating scales at regular visits to guide treatment decisions with the patient.', '668'],
  ['MADRS', 'Montgomery-Åsberg Depression Rating Scale, rated by the clinician. Remission is 10 or less.', '669'],
  ['HAM-D', 'Hamilton Depression Rating Scale, rated by the clinician. Remission is 7 or less.', '669']
 ]
});

CM.section({ g: 'mdd', id: 'm6',
 read: [
  { id: 'a6keep', t: 'Staying well', p: '670–671', b: [
    { p: 'Each episode raises the risk of the next. Maintenance medication cuts relapse by about **half**, compared with placebo.' },
    { ul: ['Continue the antidepressant for at least **6 to 12 months** after remission.', 'Continue for **2 years or more** if there are risk factors for recurrence.', 'Keep the **lowest dose that achieved remission** and still works.', 'Exercise, sleep, diet, avoiding substance misuse, and peer support all help.'] },
    { note: 'The 2016 guideline said 6 to 9 months.' } ] },
  { id: 'a6risk', t: 'Who needs longer treatment', p: '671–672', b: [
    { p: 'The two best-supported risk factors for recurrence are **residual symptoms** and a history of **childhood maltreatment**.' },
    { p: 'Others: severe or chronic episodes, more past episodes, comorbid illness, poor social support and lasting stress.' } ] },
  { id: 'a6psy', t: 'Psychotherapy prevents relapse too', p: '670–671', b: [
    { ul: ['CBT, MBCT, IPT, CBASP and problem-solving therapy all reduce relapse, to a similar degree.', 'The effect seems **as good as medication** and may last longer, so psychotherapy is a first choice in **mild to moderate** depression.', '**Booster sessions** help, for example 4 MBCT sessions over 12 months.', 'In **recurrent and severe** depression, add psychotherapy once medication works, and **keep** the medication.', 'Added psychotherapy still protects when the antidepressant is later stopped.'] } ] },
  { id: 'a6stop', t: 'Stopping an antidepressant', p: '671–673', b: [
    { ol: ['**Taper** over several weeks or months.', '**Slow down** near the end: leave more time between the last steps.', 'Consider **psychotherapy** before or during the taper.', 'If symptoms are severe, go **back to the last dose** and taper more slowly, or switch to **fluoxetine** and taper that.'] },
    { ul: ['**Used for less than 4 weeks:** taper over 2 weeks or less.', '**Fluoxetine** needs no taper, because of its long half-life.', '**Stop fast** only for a clinical reason, such as serotonin syndrome.'] },
    { note: 'The evidence for any one schedule is weak. There is not enough evidence to recommend **hyperbolic** tapering. The DESS scale can help you follow symptoms during a taper.' } ] },
  { id: 'a6disc', t: 'Discontinuation symptoms or relapse?', p: '672', b: [
    { p: 'Up to **50%** of patients have discontinuation symptoms after long-term use. The mnemonic is **[[FINISH]]**: flu-like symptoms, insomnia, nausea, imbalance, sensory disturbance, hyperarousal.' },
    { table: { stack: 1, cap: 'How to tell them apart', head: ['', 'Discontinuation', 'Recurrence'], rows: [ ['**Onset**', 'Within **days**', 'Over **weeks**'], ['**Symptoms**', 'Often physical: nausea, dizziness, shock-like feelings', 'Like the original depression'], ['**If the dose is restored**', 'Better quickly', 'Not described as rapid'] ] } },
    { p: 'Most cases are mild to moderate and settle in a few weeks. Longer and more severe cases are reported.' } ] },
  { id: 'a6drug', t: 'Which drugs are harder to stop', p: '672', link: ['#/map/compare', 'Compare antidepressants'], b: [
    { table: { stack: 1, cap: 'Risk of discontinuation symptoms (Table 6.3)', head: ['Risk', 'Drugs'], rows: [ ['**High**', '**Paroxetine, venlafaxine**'], ['**Moderate**', 'Citalopram, escitalopram, fluvoxamine, sertraline, desvenlafaxine, duloxetine, levomilnacipran, milnacipran, vilazodone, tricyclics, MAOIs'], ['**Low**', 'Agomelatine, bupropion, **fluoxetine**, mirtazapine, vortioxetine'] ] } } ] }
 ],
 hy: [
  ['Continue antidepressants at least **6 to 12 months** after remission.', '671'],
  ['**2 years or more** with risk factors for recurrence.', '671'],
  ['Strongest risk factors: **residual symptoms** and **childhood maltreatment**.', '671'],
  ['Maintenance medication cuts relapse by about **50%**.', '670'],
  ['**Taper** over weeks to months, and slow down at the end.', '671, 673'],
  ['Highest discontinuation risk: **paroxetine and venlafaxine**.', '672'],
  ['**Fluoxetine** does not need a taper.', '673'],
  ['Discontinuation: **days**, physical symptoms, better when the dose is restored.', '672']
 ],
 cards: [
  ['min', 'Minimum duration of antidepressant treatment after remission?', '6 to 12 months.', '671'],
  ['two', 'Who should continue for 2 years or more?', 'Patients with risk factors for recurrence.', '671'],
  ['rob', 'Which two risk factors for recurrence have robust evidence?', 'Persistent residual symptoms and a history of childhood maltreatment.', '671'],
  ['half', 'By how much does maintenance medication reduce relapse?', 'About 50%, compared with placebo.', '670'],
  ['pst', 'Which psychotherapies prevent relapse?', 'CBT, MBCT, IPT, CBASP and problem-solving therapy, with similar effects.', '671'],
  ['boo', 'What booster schedule is given as an example for MBCT?', '4 sessions over 12 months.', '671'],
  ['tap', 'How should a long-term antidepressant be stopped?', 'Taper over several weeks or months, with more time between reductions near the end.', '671, 673'],
  ['sho', 'How do you stop an antidepressant used for less than 4 weeks?', 'A quick taper over 2 weeks or less.', '671, 673'],
  ['fin', 'What does FINISH stand for?', 'Flu-like symptoms, Insomnia, Nausea, Imbalance, Sensory disturbances, Hyperarousal.', '672'],
  ['dif', 'How do discontinuation symptoms differ from recurrence?', 'They start within days, are often physical, differ from the original depression, and improve quickly when the dose is restored.', '672'],
  ['hi', 'Which antidepressants have the highest and lowest discontinuation risk?', 'Highest: paroxetine and venlafaxine. Lowest: agomelatine, bupropion, fluoxetine, mirtazapine and vortioxetine.', '672'],
  ['hyp', 'What does CANMAT say about hyperbolic tapering?', 'There is insufficient evidence to recommend it.', '672–673']
 ],
 quiz: [
  { id: 'q1', q: 'A woman has been in remission on sertraline for 3 months. This was her first episode, she has no risk factors, and she feels well. She wants to stop. What do you advise?', c: ['Stop today', 'Continue until at least 6 to 12 months after remission', 'Continue for life', 'Switch to paroxetine'], a: 1, why: 'All patients should continue for at least 6 to 12 months after remission.', w: ['Too early, and abrupt stopping brings symptoms.', '', 'Not needed without risk factors.', 'There is no reason to switch, and paroxetine is harder to stop.'], p: '671–672' },
  { id: 'q2', q: 'Two days after missing venlafaxine, a man has nausea, dizziness and electric shock-like feelings. What is most likely?', c: ['Recurrence of depression', 'Discontinuation symptoms', 'Hypomania', 'Hypothyroidism'], a: 1, why: 'Onset within days with physical symptoms is typical, and venlafaxine carries a high risk.', w: ['Recurrence develops over weeks and resembles the first episode.', '', 'Not his picture.', 'Not his picture.'], p: '672' },
  { id: 'q3', q: 'He cannot tolerate each step down of venlafaxine. Which plan does the guideline offer?', c: ['Stop at once', 'Return to the last dose, then taper more slowly, or switch to fluoxetine and taper that', 'Add a stimulant', 'Tell him it is relapse'], a: 1, why: 'Both approaches are described for severe discontinuation symptoms.', w: ['This makes symptoms worse.', '', 'No role here.', 'Mistaking it for relapse prolongs treatment without need.'], p: '672–673' },
  { id: 'q4', q: 'Which patient most clearly needs 2 years or more of maintenance?', c: ['First mild episode, full recovery', 'Residual symptoms and childhood maltreatment', 'On an antidepressant for 3 weeks', 'Winter depression treated with light'], a: 1, why: 'These are the two risk factors with robust evidence.', w: ['The minimum of 6 to 12 months applies.', '', 'Not yet in remission.', 'She is not on an antidepressant.'], p: '671' },
  { id: 'q5', q: 'A patient with recurrent, severe depression has responded to an SSRI. What adds the most protection?', c: ['Replace the SSRI with an app', 'Add CBT and continue the SSRI', 'Stop the SSRI and start CBT', 'Lower the SSRI by half'], a: 1, why: 'Sequential treatment is recommended for recurrent, severe depression, with medication continued.', w: ['Not supported for severe depression.', '', 'In this group, medication should continue during psychotherapy.', 'Keep the dose that achieved remission.'], p: '654, 670–671' }
 ],
 glossary: [
  ['FINISH', 'Mnemonic for discontinuation symptoms: flu-like symptoms, insomnia, nausea, imbalance, sensory disturbances, hyperarousal.', '672'],
  ['Hyperbolic tapering', 'Smaller and smaller dose steps, meant to lower receptor effects by equal amounts. Not yet tested in trials.', '672'],
  ['Sequential treatment', 'Psychotherapy added, or switched to, after a response to medication.', '654, 671']
 ]
});

CM.section({ g: 'mdd', id: 'm7',
 read: [
  { id: 'a7why', t: 'When treatment does not work', p: '673', b: [
    { p: 'This is common. After 8 weeks of a first antidepressant, about **half** respond and about **a third** remit. Of those who do not remit, only **a quarter** do so on a second drug.' },
    { p: '**Before you change anything, check:**' },
    { ul: ['**Diagnosis:** could this be bipolar disorder?', '**Adherence, dose and duration.**', '**Side effects** that look like symptoms.', '**Comorbidity:** anxiety, ADHD, PTSD, substance use, personality disorder.', '**Medical illness:** sleep apnoea, anaemia, thyroid disease, obesity.', '**Stress**, and unusual drug metabolism.'] } ] },
  { id: 'a7trd', t: 'Treatment-resistant or difficult-to-treat?', p: '673–674', b: [
    { table: { stack: 1, cap: 'Two ways to see it', head: ['Term', 'Meaning', 'Goal'], rows: [ ['**[[TRD]]**', 'No response to **2 or more** adequate antidepressant trials (the usual definition)', 'Remission'], ['**[[DTD]]**', 'Persistent depression despite many standard treatments', 'Best possible function and quality of life'] ] } },
    { p: 'CANMAT prefers **DTD** as a framework. Patients find it more hopeful, and it does not ignore psychotherapy and neuromodulation.' } ] },
  { id: 'a7seq', t: 'What to do, in order', p: '674–675', link: ['#/next/madj', 'Open the next-step finder'], b: [
    { ol: ['**Reassess** (see above).', '**Optimize the dose**. Higher doses work better, up to about 50 mg of fluoxetine or its equivalent, but are harder to tolerate.', '**Add psychotherapy** early.', '**Switch or add** a medication.', '**Neuromodulation**, usually after one switch or add-on has failed.'] },
    { table: { cap: 'Switch or add?', head: ['Switch first if', 'Add first if'], rows: [ ['**No response**', '**Partial response**'], ['**Troublesome side effects**', 'First drug **well tolerated**'] ] } },
    { tip: 'In direct comparisons, add-ons work better than switching, often with similar tolerability. They do bring more side effects than an antidepressant alone. CANMAT suggests using them **earlier**, after the first or second antidepressant.' } ] },
  { id: 'a7switch', t: 'How to switch', p: '675', b: [
    { p: 'Choose a first-line drug with superior efficacy and good tolerability. Staying in the same class works as well as changing class.' },
    { ul: ['**Cross-taper (“X”):** lower one while raising the other. Suits most patients.', '**Washout (“V”):** stop the first, then start the second. Use it if there is no hurry, or after past discontinuation problems.'] },
    { warn: 'Before an **MAOI**, wait at least **2 weeks** after other serotonergic drugs, and **5 weeks** after **fluoxetine**.' },
    { p: '**Tricyclics and MAOIs** still matter when first- and second-line drugs fail. Tricyclics have useful blood levels. **Nortriptyline** has the fewest anticholinergic and blood pressure effects, **amitriptyline** may suit pain, and **clomipramine** may suit OCD.' },
    { note: 'Source note: Figure 7.1 (p. 674) advises a different mechanism when switching. The text on p. 675 says class makes no difference.' } ] },
  { id: 'a7add', t: 'Add-on medications', p: '676', link: ['#/map/madj', 'Open the evidence map'], b: [
    { table: { stack: 1, cap: 'Adjunctive medications (Table 7.2)', head: ['Line', 'Level 1', 'Level 2', 'Level 3'], rows: [
      ['**First**', '**Aripiprazole** 2–10 mg, **brexpiprazole** 0.5–2 mg', '', ''],
      ['**Second**', 'Bupropion, intranasal esketamine, IV ketamine, olanzapine, quetiapine XR, risperidone, lithium', 'Cariprazine, mirtazapine or mianserin, modafinil, T3', ''],
      ['**Third**', '', '', 'Other antidepressants, stimulants, lamotrigine, non-IV ketamine, pramipexole, ziprasidone'] ] } },
    { p: '**Investigational:** psychedelic-assisted psychotherapy. **Not recommended:** **cannabis**, which worsens depression outcomes.' },
    { warn: 'Every add-on brings cost, side effects and interactions, and little is known about how long to continue. Stop drugs that are not helping.' } ] },
  { id: 'a7sda', t: 'Atypical antipsychotics as add-ons', p: '677', b: [
    { p: 'They have the **most consistent evidence**. Doses are lower than in schizophrenia or bipolar disorder.' },
    { ul: ['**Aripiprazole, brexpiprazole:** first line. Watch for akathisia and weight gain.', '**Olanzapine:** weight and metabolic effects.', '**Quetiapine XR:** sedation and metabolic effects.', '**Risperidone:** high prolactin, sexual side effects and EPS.', '**Cariprazine:** fewer studies. **Ziprasidone:** mixed results.'] },
    { p: 'Tardive dyskinesia is still possible. Long-term use in older people, studied in other conditions, has been linked to higher mortality.' } ] },
  { id: 'a7ket', t: 'Ketamine and esketamine', p: '677', b: [
    { p: 'Both work **fast** and quickly lower suicidal ideation. After one IV ketamine infusion, this effect can last up to a **week**.' },
    { ul: ['**Intranasal esketamine:** approved in several countries as an add-on after **2 or more** failed antidepressant trials.', 'Maintenance doses every **1 to 4 weeks** help to prevent relapse.', 'They are **second line** because patients need monitoring for blood pressure and dissociation.', 'Oral, nasal or IM racemic ketamine is **third line**: protocols vary and results are mixed.'] } ] },
  { id: 'a7oth', t: 'Other add-ons', p: '677–678', b: [
    { ul: ['**Mirtazapine or mianserin** is the best antidepressant to add to another.', '**Lithium and T3:** trials are old, small and only with tricyclics. Lithium level **0.5 to 0.8 mmol/L**.', '**Modafinil:** small but consistent benefit.', '**Stimulants:** third line. Early gains may fade.', '**Lamotrigine:** low-quality evidence, and a risk of Stevens-Johnson syndrome. Titrate slowly.', '**Pramipexole:** new to the third line. Nausea is the most common side effect.'] } ] },
  { id: 'a7psy', t: 'Psychotherapy and psychedelics', p: '678', b: [
    { p: 'Adding **CBT** to medication helps after a poor response. It is a **second-line** add-on in DTD.' },
    { p: '**Psilocybin** with psychotherapy looks promising in TRD, but trials are hard to blind and long-term safety is unknown. It stays **investigational**.' } ] }
 ],
 hy: [
  ['First antidepressant, 8 weeks: about **half** respond and **a third** remit.', '673'],
  ['Poor response: first recheck **diagnosis (bipolar?), adherence, dose and comorbidity**.', '673–674'],
  ['TRD: failure of **2 or more** adequate antidepressant trials.', '673'],
  ['**Partial response, well tolerated: add. No response or side effects: switch.**', '675'],
  ['First-line add-ons: **aripiprazole** and **brexpiprazole**.', '676'],
  ['Esketamine and IV ketamine: **second line**, fast, need monitoring.', '676–677'],
  ['Before an MAOI: **2 weeks** washout, **5 weeks** after fluoxetine.', '675'],
  ['Adjunctive lithium level: **0.5 to 0.8 mmol/L**.', '676'],
  ['**Cannabis** is not recommended.', '676, 678']
 ],
 cards: [
  ['resp', 'How many patients respond and remit on a first antidepressant after 8 weeks?', 'About half respond and about a third remit.', '673'],
  ['sec', 'What share of non-remitters remit on a second medication?', 'About a quarter.', '673'],
  ['dx', 'Which missed diagnosis should you think of when antidepressants fail?', 'Bipolar disorder.', '673–674'],
  ['trd', 'Usual definition of treatment-resistant depression?', 'At least 2 antidepressants, each given properly (enough dose, enough time), have not worked.', '673'],
  ['dtd', 'How does difficult-to-treat depression change the goal?', 'From remission to symptom management, best functioning and quality of life.', '673'],
  ['sw', 'When do you switch first?', 'No response to the first drug, or troublesome side effects.', '675'],
  ['ad', 'When do you add first?', 'Partial response and good tolerability.', '675'],
  ['vs', 'Which works better in direct comparisons: switching or adding?', 'Adding, often with similar tolerability in those trials.', '675'],
  ['cls', 'Does it matter if you switch within or between classes?', 'The text says no difference in outcome. Figure 7.1 advises a distinct mechanism.', '674–675'],
  ['xv', 'What are the X and V methods of switching?', 'X: cross-taper. V: stop the first drug, then start the second.', '675'],
  ['mao', 'Washout before starting an MAOI?', 'At least 2 weeks from other serotonergic drugs, 5 weeks from fluoxetine.', '675'],
  ['a1', 'First-line adjunctive medications?', 'Aripiprazole (2–10 mg) and brexpiprazole (0.5–2 mg).', '676'],
  ['a2', 'Second-line adjuncts with level 1 evidence?', 'Bupropion, intranasal esketamine, IV ketamine, olanzapine, quetiapine XR, risperidone and lithium.', '676'],
  ['a3', 'Name the third-line adjuncts.', 'Other antidepressants, stimulants, lamotrigine, non-IV ketamine, pramipexole and ziprasidone.', '676'],
  ['ris', 'Main concern with adjunctive risperidone, olanzapine and quetiapine XR?', 'Risperidone: prolactin, sexual side effects, EPS. Olanzapine: weight and metabolic. Quetiapine XR: sedation and metabolic.', '677'],
  ['esk', 'When is intranasal esketamine approved for use?', 'As an add-on after failure of at least 2 adequate antidepressant trials.', '677'],
  ['ketd', 'Why are ketamine and esketamine second line?', 'Side effects and feasibility: blood pressure and dissociation must be monitored.', '677'],
  ['lit', 'Why is adjunctive lithium only second line?', 'Trials are old, small and only with tricyclics, and lithium needs level monitoring.', '678'],
  ['liv', 'Target lithium level as an adjunct in MDD?', '0.5 to 0.8 mmol/L.', '676'],
  ['tca', 'Which tricyclic has the fewest anticholinergic and hypotensive effects, and which suit pain and OCD?', 'Nortriptyline. Amitriptyline for pain, clomipramine for OCD.', '675'],
  ['psi', 'Status of psychedelic-assisted psychotherapy?', 'Investigational.', '676, 678'],
  ['cbt', 'What line is CBT added to medication in difficult-to-treat depression?', 'Second line.', '678']
 ],
 quiz: [
  { id: 'q1', q: 'A woman’s PHQ-9 fell from 22 to 13 on a full dose of escitalopram for 8 weeks. She has no side effects. What is the best medication step?', c: ['Switch to fluoxetine', 'Add aripiprazole', 'Stop and restart escitalopram', 'Add cannabis'], a: 1, why: 'Partial response with good tolerability favours an add-on. Aripiprazole is first line.', w: ['Switching would risk losing her gains.', '', 'This gains nothing.', 'Not recommended; it worsens outcomes.'], p: '675–676' },
  { id: 'q2', q: 'A man has had no benefit from sertraline and has severe diarrhoea on it. What fits best?', c: ['Add olanzapine', 'Switch to another first-line antidepressant', 'Raise sertraline to the maximum', 'Wait 6 months'], a: 1, why: 'No response and poor tolerability both favour switching.', w: ['Adding keeps a drug that neither helps nor suits him.', '', 'Side effects would worsen.', 'Delay prolongs illness.'], p: '675' },
  { id: 'q3', q: 'Two antidepressants have failed. The patient mentions weeks of little sleep and high energy at 19. What comes first?', c: ['Add brexpiprazole', 'Re-evaluate for bipolar disorder', 'ECT', 'Third antidepressant'], a: 1, why: 'A missed bipolar diagnosis is a named cause of poor response.', w: ['Settle the diagnosis first.', '', 'No emergency is described.', 'An antidepressant alone can harm in bipolar I.'], p: '673–674' },
  { id: 'q4', q: 'A patient on fluoxetine is to start phenelzine. How long should you wait after stopping fluoxetine?', c: ['2 days', '2 weeks', '5 weeks', 'No wait'], a: 2, why: 'Fluoxetine needs 5 weeks because of its long half-life.', w: ['Far too short.', 'Enough for other serotonergic drugs, but not for fluoxetine.', '', 'Risk of serotonin syndrome.'], p: '662, 673, 675' },
  { id: 'q5', q: 'Why is olanzapine a second-line adjunct when it has level 1 evidence?', c: ['It works slowly', 'Weight gain and metabolic side effects', 'It cannot be combined with SSRIs', 'It is unproven'], a: 1, why: 'Side effects move it below aripiprazole and brexpiprazole.', w: ['Not the reason given.', '', 'It is used as an adjunct.', 'Its evidence is level 1.'], p: '676–677' },
  { id: 'q6', q: 'Which statement about ketamine in MDD is correct?', c: ['Oral ketamine is first line', 'IV ketamine is a second-line adjunct with rapid effect', 'It has no effect on suicidal ideation', 'It needs no monitoring'], a: 1, why: 'Level 1 evidence, but side effects and feasibility place it second line.', w: ['Non-IV racemic ketamine is third line.', '', 'It lowers suicidal ideation quickly.', 'Blood pressure and dissociation are monitored.'], p: '676–677' },
  { id: 'q7', q: 'A patient with long-standing depression has failed many treatments. What does the DTD framework ask of you?', c: ['Tell the patient nothing more can be done', 'Aim for best function and quality of life', 'Try only new antidepressants', 'Wait for remission before rehabilitation'], a: 1, why: 'The focus shifts from remission to patient-prioritized outcomes.', w: ['DTD is meant to be hopeful.', '', 'It includes psychotherapy and neuromodulation.', 'Function comes first.'], p: '673–674' },
  { id: 'q8', q: 'Which add-on has a dose or level matched correctly for MDD?', c: ['Aripiprazole 2–10 mg', 'Lithium 1.0–1.2 mmol/L', 'Olanzapine 20–30 mg', 'T3 500 mcg'], a: 0, why: 'Adjunctive doses are generally low.', w: ['', 'The level is 0.5 to 0.8 mmol/L.', 'The range is 2.5 to 10 mg.', 'The range is 25 to 50 mcg.'], p: '676' }
 ],
 glossary: [
  ['TRD', 'Treatment-resistant depression: usually, no response to 2 or more adequate antidepressant trials.', '673'],
  ['DTD', 'Difficult-to-treat depression: persistent depression despite many treatments, with care aimed at function and quality of life.', '673–674'],
  ['T3', 'Triiodothyronine, a thyroid hormone used as an add-on.', '676, 678'],
  ['Esketamine', 'A form of ketamine given as a nasal spray.', '676–677']
 ]
});

CM.section({ g: 'mdd', id: 'm8',
 read: [
  { id: 'a8sum', t: 'The options at a glance', p: '678, 680–681', link: ['#/map/mneu', 'Open the evidence map'], b: [
    { table: { stack: 1, cap: 'Neuromodulation (Table 8.3)', head: ['Line', 'Treatment', 'Acute', 'Maintenance'], rows: [ ['**First**', '**ECT** for **severe** depression', '1', '1'], ['**First**', '**rTMS** for TRD', '1', '3'], ['**Second**', 'ECT for DTD', '1', '3'], ['**Third**', 'tDCS added on, mild to moderate', '2', '3'], ['**Third**', 'Vagus nerve stimulation for DTD', '3', '3'], ['Investigational', 'Deep brain stimulation, magnetic seizure therapy', '3', 'Not known'] ] } },
    { tip: 'Outside an emergency, try **rTMS before ECT**. It is less invasive, and the patient can keep working or studying. rTMS can even be a first choice if medication is poorly tolerated, or if it worked before. Surgical options come last.' } ] },
  { id: 'a8when', t: 'ECT: when', p: '678–679, 681', b: [
    { p: 'ECT is one of the most effective treatments for TRD. **65 to 75%** respond.' },
    { p: '**First choice** in severe illness with **psychotic or catatonic features, severe suicidal ideation or physical deterioration**, or if ECT worked before. It may work especially well in older patients.' },
    { p: 'In studies of admitted patients, ECT did not raise the risk of serious medical events, and it lowered suicide in the year after discharge.' } ] },
  { id: 'a8how', t: 'ECT: how', p: '678–679', b: [
    { p: 'A course is usually **6 to 12 sessions**, two or three times a week. The two schedules give similar response.' },
    { table: { stack: 1, cap: 'ECT protocols (Table 8.1), all level 1', head: ['Line', 'Pulse and placement', 'Dose (× seizure threshold)'], rows: [ ['**First**', 'Brief pulse, bifrontal', '1.5'], ['**First**', 'Brief pulse, right unilateral', '**6**'], ['**First**', 'Ultrabrief pulse, right unilateral', '**6**'], ['**Second**', 'Brief pulse, bitemporal', '1.5'], ['**Second**', 'Ultrabrief pulse, bifrontal', '1.5'] ] } },
    { ul: ['**Bitemporal** may work best, but costs more cognitively.', '**Ultrabrief right unilateral** is slightly less effective, with fewer cognitive effects.'] },
    { warn: '**Before ECT, stop or hold** benzodiazepines and anticonvulsants (they can weaken it), and lithium and cannabis (they can worsen cognitive effects). Antidepressants can usually continue.' } ] },
  { id: 'a8cog', t: 'ECT: memory, and staying well', p: '679', b: [
    { p: 'Disorientation, confusion and memory gaps around the treatment usually clear in **days to weeks**. Test scores are unchanged or better from **1 month** after the course. Even so, some patients report lasting, distressing gaps in personal memories. Take this seriously when you seek consent.' },
    { warn: '**60 to 80%** relapse within 6 months. Plan maintenance from the start.' },
    { ul: ['**Continuation ECT**, spaced from weekly to monthly, prevents relapse better than medication.', '**Lithium with nortriptyline or venlafaxine XR** works better than the antidepressant alone.'] } ] },
  { id: 'a8tms', t: 'rTMS', p: '679–680', b: [
    { p: 'Magnetic pulses over the scalp, with **no anaesthesia and no cognitive side effects**. Sessions last 20 to 40 minutes, 5 days a week, for 4 to 6 weeks. **40 to 50%** respond.' },
    { table: { stack: 1, cap: 'rTMS protocols (Table 8.2)', head: ['Line', 'Protocol', 'Level'], rows: [ ['**First**', 'High frequency, **left** [[DLPFC]]', '1'], ['**First**', 'Intermittent theta burst ([[iTBS]]), left', '1'], ['**First**', 'Low frequency, **right**', '2'], ['**Second**', 'Bilateral rTMS, one side after the other', '1'], ['**Second**', 'Accelerated iTBS, left; bilateral theta burst', '3'] ] } },
    { ul: ['**iTBS** takes about **3 minutes** and works as well as high-frequency rTMS.', 'Bilateral rTMS may be first line in **late-life** depression.', 'It works less well with more severe depression or anxiety, or more failed drugs.', 'Benzodiazepines may reduce the effect.'] } ] },
  { id: 'a8oth', t: 'tDCS, magnetic seizure therapy and surgery', p: '680–681', b: [
    { ul: ['**tDCS:** weak direct current. Cheap, and can be used at home. It moved down to **third line** after large negative trials, and is not for severe depression or DTD.', '**Magnetic seizure therapy:** seems as effective as right unilateral ultrabrief ECT with fewer side effects, but only in small trials. Investigational.', '**Vagus nerve stimulation:** no short-term benefit over sham. Open studies suggest benefit over **2 to 5 years**. The only surgical option with regulatory approval.', '**Deep brain stimulation:** investigational. One sham-controlled trial was negative at 6 months.'] } ] }
 ],
 hy: [
  ['**ECT first** for severe depression with psychosis, catatonia, severe suicidality or physical decline.', '681'],
  ['ECT response: **65 to 75%**. Usual course: **6 to 12 sessions**.', '678–679'],
  ['Dose: **6 times** threshold for right unilateral, **1.5 times** for bifrontal and bitemporal.', '678'],
  ['After ECT, **60 to 80%** relapse by 6 months, so plan maintenance.', '679'],
  ['Hold **benzodiazepines, anticonvulsants and lithium** before ECT.', '679'],
  ['**rTMS** is first line for TRD, with **40 to 50%** response.', '680–681'],
  ['High-frequency: **left**. Low-frequency: **right** DLPFC.', '679–680'],
  ['Outside emergencies, **rTMS before ECT**.', '681'],
  ['**tDCS** is now third line.', '681']
 ],
 cards: [
  ['ect1', 'When is ECT a first-line treatment for MDD?', 'Severe depression with psychotic or catatonic features, severe suicidal ideation, or deteriorating physical condition. Also after a prior good response.', '681'],
  ['er', 'Response rate to ECT?', '65 to 75%.', '678'],
  ['en', 'How many ECT sessions, and how often?', 'Usually 6 to 12, twice or three times a week, with similar response.', '679'],
  ['ep', 'First-line ECT protocols?', 'Brief pulse bifrontal (1.5 × threshold), and brief or ultrabrief pulse right unilateral (6 × threshold).', '678'],
  ['ebt', 'Trade-off of bitemporal ECT?', 'It may be more effective, but has a higher cognitive burden. Second line.', '678–679'],
  ['eh', 'Which medicines should be held before ECT?', 'Benzodiazepines and anticonvulsants (less efficacy), lithium and cannabis (worse cognition).', '679'],
  ['erel', 'Relapse within 6 months of ECT?', '60 to 80%.', '679'],
  ['em', 'What prevents relapse after ECT?', 'Continuation ECT (better than medication), or lithium with nortriptyline or venlafaxine XR.', '679'],
  ['tr', 'Response rate to rTMS?', '40 to 50%.', '680'],
  ['tp', 'First-line rTMS protocols?', 'High-frequency left DLPFC, iTBS left DLPFC, and low-frequency right DLPFC.', '679–680'],
  ['ti', 'What is the advantage of iTBS over high-frequency rTMS?', 'Sessions of about 3 minutes, with similar efficacy.', '680'],
  ['tl', 'When may bilateral rTMS be first line?', 'Late-life depression.', '680'],
  ['ord', 'Outside an emergency, which comes first: rTMS or ECT?', 'rTMS. It is less invasive and lets patients continue work or school.', '681'],
  ['tdcs', 'Status of tDCS?', 'Third line, added on, for mild to moderate depression. Not for severe depression or DTD.', '680–681'],
  ['vns', 'What is notable about the evidence for vagus nerve stimulation?', 'No short-term benefit over sham, but better outcomes over 2 to 5 years in open studies.', '680'],
  ['inv', 'Which two neuromodulation treatments are investigational?', 'Deep brain stimulation and magnetic seizure therapy.', '681']
 ],
 quiz: [
  { id: 'q1', q: 'A 60-year-old with psychotic depression has stopped eating and is losing weight fast. Which treatment is first choice?', c: ['tDCS', 'ECT', 'CBT', 'Vagus nerve stimulation'], a: 1, why: 'Psychosis and physical deterioration make ECT first line.', w: ['Not for severe depression.', '', 'Structured psychotherapy waits until psychosis subsides.', 'Third line and slow.'], p: '654, 680–681' },
  { id: 'q2', q: 'A teacher has failed two antidepressants. She is not suicidal or psychotic and wants to keep working. Which neuromodulation comes first?', c: ['ECT', 'rTMS', 'Deep brain stimulation', 'Magnetic seizure therapy'], a: 1, why: 'rTMS is first line for TRD and generally precedes ECT outside emergencies.', w: ['More effective, but more invasive. Not urgent here.', '', 'Investigational.', 'Investigational.'], p: '681' },
  { id: 'q3', q: 'What dose relative to seizure threshold is recommended for right unilateral ECT?', c: ['1.5 times', '3 times', '6 times', '10 times'], a: 2, why: 'Right unilateral needs 6 times threshold. Bifrontal and bitemporal use 1.5 times.', w: ['This is for bifrontal and bitemporal placement.', 'Not a listed dose.', '', 'Not a listed dose.'], p: '678' },
  { id: 'q4', q: 'A patient about to start ECT takes sertraline, clonazepam and valproate. Which should be stopped or held?', c: ['Sertraline only', 'Clonazepam and valproate', 'All three', 'None'], a: 1, why: 'Benzodiazepines and anticonvulsants may interfere with ECT. Antidepressants can usually continue.', w: ['Antidepressants may improve outcomes.', '', 'Sertraline can usually continue.', 'Two of them can weaken ECT.'], p: '679' },
  { id: 'q5', q: 'A patient has remitted after 9 ECT sessions. What should you tell the family about the next 6 months?', c: ['She is cured', 'Relapse is common, so she needs maintenance treatment', 'She must never have ECT again', 'Memory always stays impaired'], a: 1, why: 'Relapse is 60 to 80% by 6 months. Continuation ECT or medication is needed.', w: ['Relapse is common.', '', 'Continuation ECT is an option.', 'Test performance usually recovers, although some patients report lasting gaps.'], p: '679' },
  { id: 'q6', q: 'Which rTMS protocol pairs the right frequency with the right side?', c: ['High frequency, right DLPFC', 'Low frequency, left DLPFC', 'High frequency, left DLPFC', 'Low frequency, vertex'], a: 2, why: 'High frequency on the left, low frequency on the right.', w: ['High frequency is given on the left.', 'Low frequency is given on the right.', '', 'Not a listed protocol.'], p: '679–680' }
 ],
 glossary: [
  ['DLPFC', 'Dorsolateral prefrontal cortex, the usual target of rTMS in depression.', '645, 680'],
  ['iTBS', 'Intermittent theta burst stimulation: short bursts at 50 Hz over about 3 minutes.', '680'],
  ['tDCS', 'Transcranial direct current stimulation: a weak, constant current through the scalp.', '680'],
  ['Seizure threshold', 'The smallest current that produces a measurable seizure.', '679']
 ]
});
