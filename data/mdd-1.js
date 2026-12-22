/* MDD 2023 update, Questions 1 to 4. Paraphrased from Lam et al., Can J Psychiatry 2024;69(9):641-687, pp. 641-668.
   Section ids are m1 to m8 so that they never clash with the bipolar sections. PDF page = journal page minus 640. */
CM.section({ g: 'mdd', id: 'm1',
 read: [
  { id: 'a1how', t: 'How to read this guideline', p: '643–646', b: [
    { p: 'This is the 2023 update for **adults** with MDD. It replaces the 2016 version. It is built as eight questions that follow the patient, from assessment to what to do when treatment fails.' },
    { table: { cap: 'Levels of evidence', head: ['Level', 'What it takes'], rows: [ ['**1**', 'A strong, precise meta-analysis, or at least **2** trials of adequate size'], ['**2**', 'A weaker or less precise meta-analysis, or at least **1** trial of adequate size'], ['**3**', 'Small trials, non-randomized controlled studies, or high-quality retrospective studies'], ['**4**', 'Expert opinion or consensus'] ] } },
    { p: 'Adequate means at least **30 participants per arm**.' },
    { ul: ['**First line:** level 1 or 2, plus [[clinical support]].', '**Second line:** level 3 or better, plus clinical support.', '**Third line:** level 4 or better, plus clinical support.'] },
    { tip: 'Good evidence alone does not make a treatment first line. Side effects and safety can move a level 1 drug down.' },
    { note: 'Within a line, treatments are listed by level of evidence and then by alphabet or class. The order is **not a ranking**, unlike the bipolar I tables.' } ] },
  { id: 'a1words', t: 'Words used in a special way', p: '645–646', b: [
    { ul: ['**Severity** follows symptoms or impairment, **whichever is worse**. Mild symptoms with moderate impairment count as a moderate episode.', '**Adjunctive** means added to a treatment already in use. **Combination** means two treatments started together.', '**Relapse and recurrence** mean the same thing here.', '**Serotonin-dopamine activity modulator** is another name for an atypical antipsychotic.'] } ] },
  { id: 'a1common', t: 'How common, and who is at risk', p: '646–647', b: [
    { p: 'In Canada, about **12%** of people aged 12 and over report a lifetime episode, and **4.7%** had one in the past year. Depression is the second leading medical cause of disability worldwide.' },
    { table: { stack: 1, cap: 'Risk factors (Table 1.1, shortened)', head: ['Type', 'Examples'], rows: [ ['**Fixed**', 'Female sex, family history of mood disorder, childhood adversity or maltreatment, death of a spouse'], ['**May be changed**', 'Chronic illness, anxiety and other psychiatric disorders, alcohol and substance use, insomnia, night shifts, hormonal change, recent stress, job strain, bereavement, bullying, gender dysphoria, sedentary life and screen time'] ] } },
    { tip: 'The sex difference is clearest in youth and middle age. It disappears in older age.' } ] },
  { id: 'a1screen', t: 'Whom to screen, and how', p: '647', b: [
    { p: 'Up to **60%** of people with MDD are missed or misidentified in primary care. Even so, CANMAT does not ask you to screen everyone.' },
    { p: 'Screen people **with risk factors**, using a validated scale, **if** you can offer a full assessment and treatment to those who screen positive.' },
    { ol: ['**[[PHQ-2]]**: a score of **2 or more** is positive.', 'Then **[[PHQ-9]]**: a score of **10 or more** is positive.', 'Then a **full diagnostic assessment**.'] },
    { warn: 'A positive screen is not a diagnosis.' } ] },
  { id: 'a1assess', t: 'The assessment', p: '647–648', b: [
    { p: 'Cover emotional, cognitive and physical symptoms, strengths and vulnerabilities over the life course, and culture. Get collateral information when you can. Ask gently about childhood maltreatment and trauma, because patients may not offer it.' },
    { ul: ['**CBC and TSH** are cheap and help rule out anaemia and thyroid disease, although direct evidence for routine blood tests is slim.', '**Other blood tests** only if the history or examination points to them, or in older adults, comorbid illness, substance use or self-neglect.', '**ECG:** consider it in heart disease if the drug may prolong QTc.', '**Neuroimaging:** consider it for neurological signs, new or persistent cognitive impairment, or a sudden change in mood, behaviour or personality. It may also be advised in new **late-life** depression.', '**EEG:** not routine.'] } ] },
  { id: 'a1spec', t: 'Specifiers and chronic depression', p: '648–649', b: [
    { p: 'DSM-5-TR specifiers describe the episode and help with prognosis. They seldom tell you **what to prescribe**. The exceptions are **psychotic features** and **seasonal pattern**.' },
    { p: 'Symptom dimensions may help more: cognitive trouble, poor sleep, pain, fatigue and [[anhedonia]].' },
    { p: 'About **20 to 30%** of patients have a course longer than 2 years. DSM-5-TR puts these under **persistent depressive disorder** (PDD), together with dysthymia and partial remission. Response is poorer, so aim for **function and quality of life** (see Question 7).' } ] },
  { id: 'a1equity', t: 'Reaching patients who are left out', p: '649', b: [
    { p: 'MDD is more common in racialized, Indigenous and gender-minority groups and in some religious groups, yet they get less care. Barriers include cost, stigma, language, beliefs, distance and fear of being judged.' },
    { ul: ['Screen, with tools in the patient’s own language.', 'Give culturally competent care, and trauma-informed care where needed.', 'Use collaborative care, telehealth and digital tools adapted to the group.'] } ] }
 ],
 hy: [
  ['First line needs **level 1 or 2** evidence plus **clinical support**.', '644'],
  ['MDD tables list treatments **without ranking** them inside a line.', '645'],
  ['Severity is set by symptoms or impairment, **whichever is worse**.', '645'],
  ['Screen people **with risk factors**, only if follow-up is available.', '647'],
  ['**PHQ-2** (2 or more), then **PHQ-9** (10 or more), then a full assessment.', '647'],
  ['**CBC and TSH** are reasonable. ECG, EEG and imaging only when indicated.', '647–648'],
  ['Only **psychotic features** and **seasonal pattern** clearly guide treatment.', '648'],
  ['In **PDD**, aim for function and quality of life.', '648–649']
 ],
 cards: [
  ['lvl', 'What makes level 1 evidence in the MDD guideline?', 'A strong meta-analysis with precise results, or at least 2 RCTs of adequate size.', '644'],
  ['n30', 'What sample size is adequate?', 'At least 30 participants per randomized condition.', '644'],
  ['line', 'What evidence do first-, second- and third-line treatments need?', 'Level 1 or 2, level 3 or better, and level 4 or better. Each also needs clinical support.', '644'],
  ['order', 'Does the order inside a line show preference in the MDD tables?', 'No. It follows level of evidence, then alphabet or class.', '645'],
  ['sev', 'How is severity decided when symptoms and impairment differ?', 'By whichever is higher.', '645'],
  ['adj', 'Adjunctive or combination: what is the difference?', 'Adjunctive: added to a current treatment. Combination: both started at the same time.', '646'],
  ['life', 'Lifetime and past-year prevalence of a major depressive episode in Canada?', 'About 12% and 4.7%.', '646'],
  ['fixed', 'Name four fixed risk factors for MDD.', 'Female sex, family history of mood disorder, childhood adversity or maltreatment, and death of a spouse.', '646'],
  ['who', 'Who should be screened for depression?', 'People with risk factors, in primary and secondary care, if assessment and treatment are available.', '647'],
  ['phq', 'What are the PHQ-2 and PHQ-9 cut-offs?', 'PHQ-2: 2 or more. PHQ-9: 10 or more.', '647'],
  ['lab', 'Which two blood tests are named as low cost and useful?', 'CBC and TSH.', '647'],
  ['img', 'When should neuroimaging be considered in depression?', 'Neurological signs, new or persistent cognitive impairment, sudden change in mood, behaviour or personality, and possibly new late-life depression.', '648'],
  ['spec', 'Which specifiers help to select treatment?', 'Psychotic features and seasonal pattern.', '648'],
  ['pdd', 'How common is a chronic course, and what is the treatment focus?', '20 to 30% last more than 2 years. Focus on quality of life and functioning.', '648–649']
 ],
 quiz: [
  { id: 'q1', q: 'A clinic wants to screen every adult patient for depression, but has no one to assess those who screen positive. What does CANMAT advise?', c: ['Screen everyone yearly', 'Screen people with risk factors, once follow-up is in place', 'Never screen', 'Screen with an EEG'], a: 1, why: 'Screening is recommended for people with risk factors, provided diagnosis and treatment are available.', w: ['Routine screening of adults at average risk is not CANMAT’s recommendation.', '', 'Screening has a place when risk factors and resources are present.', 'EEG is not a screening tool for depression.'], p: '647' },
  { id: 'q2', q: 'A patient scores 3 on the PHQ-2. What comes next?', c: ['Diagnose MDD', 'PHQ-9', 'Start an SSRI', 'Repeat the PHQ-2 in a month'], a: 1, why: 'A PHQ-2 of 2 or more should be followed by the PHQ-9, then a full assessment if positive.', w: ['Questionnaires do not diagnose.', '', 'Treatment follows diagnosis.', 'The first screen is already positive.'], p: '647' },
  { id: 'q3', q: 'A 30-year-old has a first depressive episode. She has no other symptoms, and her examination is normal. Which test is most reasonable?', c: ['CT scan of the head', 'EEG', 'CBC and TSH', 'Vitamin D and testosterone'], a: 2, why: 'They are low cost and can reveal anaemia or thyroid disease.', w: ['Imaging needs a clinical reason.', 'Not supported as a routine test.', '', 'Only if history or examination suggests a deficiency.'], p: '647–648' },
  { id: 'q4', q: 'A patient has mild symptoms but cannot work and has moderate impairment. How severe is the episode?', c: ['Mild', 'Moderate', 'Severe', 'It cannot be graded'], a: 1, why: 'Severity follows the higher of symptoms and impairment.', w: ['Impairment is worse than the symptoms, so it decides.', '', 'Neither is severe.', 'The guideline gives a rule for this.'], p: '645–646' },
  { id: 'q5', q: 'A drug has level 1 evidence but is listed as third line. What explains this?', c: ['A printing error', 'Safety or side effects lowered its clinical support', 'It is new', 'It is ranked by alphabet'], a: 1, why: 'Level 1 treatments can be moved down for clinical reasons. MAOIs are an example.', w: ['The guideline describes this on purpose.', '', 'Age of the drug does not decide the line.', 'The alphabet orders drugs within a line, not between lines.'], p: '643–644, 656' }
 ],
 glossary: [
  ['Clinical support', 'Expert consensus on whether a treatment is tolerable, safe and feasible. Every line needs it, on top of the evidence.', '643–644'],
  ['PHQ-2', 'The first two items of the PHQ-9, on low mood and loss of interest over the past 2 weeks.', '647'],
  ['PHQ-9', 'Patient Health Questionnaire, nine items. Used to screen for depression and to follow treatment.', '647, 669'],
  ['Anhedonia', 'Reduced ability to feel pleasure. Up to 70% of patients with MDD report it.', '661']
 ]
});

CM.section({ g: 'mdd', id: 'm2',
 read: [
  { id: 'a2phase', t: 'Two phases of treatment', p: '649–650', b: [
    { table: { stack: 1, cap: 'Phases (Table 2.1, shortened)', head: ['Phase', 'How long', 'Aims'], rows: [ ['**Acute**', 'About **8 to 16 weeks**, until remission', 'Safety, remission, better function'], ['**Maintenance**', 'About **6 to 24 months**, or longer if needed', 'Stay in remission, restore function and quality of life, prevent recurrence'] ] } },
    { p: 'Psychoeducation and self-management belong in both phases.' } ] },
  { id: 'a2rem', t: 'Remission is the target, not the finish', p: '650', b: [
    { p: 'Patients who remit relapse less. But patients often care more about **functioning and quality of life** than about symptom scores.' },
    { p: '**Leftover symptoms** are common even after remission, and are a major risk factor for recurrence. Find them and treat them.' },
    { tip: 'If several good treatments have failed, move the goal from remission to the best possible function and quality of life.' } ] },
  { id: 'a2sui', t: 'Suicide risk', p: '651', b: [
    { p: 'Suicide attempts are **5 times** more common in MDD than in the general population. About **half** of people who die by suicide have MDD.' },
    { p: 'Assess risk in every psychiatric interview. Look for what can be **changed**: a plan or intent, hopelessness, anxiety, impulsivity, psychosis, recent stress, PTSD, substance use (above all alcohol), personality disorder, poor sleep and chronic pain.' },
    { warn: 'Male sex, older age and family history go with more suicide deaths across a population. They do not help you judge **this** patient. Rating scales also predict poorly, so use them only alongside your own judgement.' },
    { ul: ['Consider **admission** when risk is high, for example intent to act or psychosis.', 'Reduce access to lethal means, increase support, and arrange follow-up.', 'Watch more closely in the **month after starting** and the **month after stopping** an antidepressant.'] } ] },
  { id: 'a2plan', t: 'The safety plan', p: '651', b: [
    { ol: ['Warning signs', 'Personal ways of coping', 'Distraction and company', 'Friends, family and community support', 'Professional and crisis contacts', 'A safer environment'] },
    { note: 'The article gives the crisis number 9-8-8, which works only in Canada and the USA. Use your local crisis line.' } ] },
  { id: 'a2sdm', t: 'Deciding together', p: '651–652', b: [
    { p: '**[[Shared decision-making]]** improves knowledge, communication and satisfaction. It may not improve adherence or symptoms much, but it is still recommended.' },
    { ul: ['Explain every type of treatment, and why you suggest one.', 'Offer at least one alternative.', 'Talk about cost and access. A plan the patient cannot afford will fail.'] } ] },
  { id: 'a2life', t: 'Lifestyle treatments', p: '652–653', link: ['#/map/mlife', 'Open the evidence map'], b: [
    { table: { stack: 1, cap: 'Lifestyle treatments (Table 2.4)', head: ['Line', 'Treatment', 'Level'], rows: [
      ['**First**', 'Supervised **exercise** for **mild** depression', '1'], ['**First**', '**Light therapy** for **seasonal** (winter) depression', '1'],
      ['**Second**', 'Light therapy for mild non-seasonal depression', '2'], ['**Second**', 'Exercise added on, moderate depression', '2'], ['**Second**', 'Light therapy added on, moderate non-seasonal depression', '2'], ['**Second**', 'Sleep hygiene and CBT-I, added on', '3'],
      ['**Third**', 'Healthy diet, Mediterranean diet, or sleep deprivation, each added on', '3'], ['Insufficient evidence', 'Probiotics', 'None'] ] } },
    { ul: ['**Exercise dose:** low to moderate intensity, **30 to 40 minutes, 3 to 4 times a week, for at least 9 weeks**.', '**Light dose:** **10,000 lux** of white light for **30 minutes** each morning, soon after waking.'] },
    { warn: 'Overnight sleep deprivation can trigger hypomania in people with undiagnosed bipolar disorder.' } ] },
  { id: 'a2care', t: 'Models of care', p: '653', b: [
    { ul: ['**Stepped care:** start with the least intensive treatment that works, then move up or down.', '**Stratified care:** match the starting treatment to severity and complexity.', '**Collaborative care:** a team of two or more health professionals in primary care. It lowers depression and suicidal ideation, and helps most with comorbid illness and in disadvantaged groups.'] } ] }
 ],
 hy: [
  ['Acute phase: about **8 to 16 weeks**. Maintenance: about **6 to 24 months** or longer.', '650'],
  ['**Residual symptoms** are a major risk factor for recurrence.', '650'],
  ['Suicide attempts are **5 times** more common in MDD.', '651'],
  ['Assess **modifiable** risk factors. Suicide scales predict poorly.', '651'],
  ['Risk is higher in the month after **starting** and after **stopping** an antidepressant.', '651'],
  ['**Exercise** is first line for **mild** depression.', '652'],
  ['**Light therapy** is first line for **winter** depression.', '652–653'],
  ['Light: **10,000 lux**, **30 minutes** each morning.', '653']
 ],
 cards: [
  ['ph', 'How long are the acute and maintenance phases?', 'About 8 to 16 weeks, then about 6 to 24 months or longer.', '650'],
  ['res', 'Why treat residual symptoms after remission?', 'They are a major risk factor for recurrence.', '650'],
  ['sui5', 'How much higher is the risk of suicide attempts in MDD?', 'Five times that of the general population.', '651'],
  ['mod', 'Name five modifiable risk factors for suicide in MDD.', 'Any five of: plan or intent, hopelessness, anxiety, impulsivity, psychosis, stress, PTSD, substance use, personality disorder, sleep disorder, chronic pain.', '651'],
  ['scale', 'What is the role of suicide risk scales?', 'Only alongside clinical judgement. Their sensitivity and predictive power are low.', '651'],
  ['month', 'Which two periods around antidepressant use carry a higher suicide risk?', 'The month after starting and the month after stopping.', '651'],
  ['steps', 'What are the six steps of the safety plan?', 'Warning signs, coping, distraction and company, social supports, professional contacts, safe environment.', '651'],
  ['sdm', 'What does shared decision-making improve?', 'Knowledge, communication and satisfaction. Not clearly adherence or symptoms.', '651–652'],
  ['ex', 'What exercise dose is recommended?', 'Supervised, low to moderate intensity, 30 to 40 minutes, 3 to 4 times a week, for at least 9 weeks.', '652'],
  ['exl', 'What line is exercise for mild and for moderate depression?', 'Mild: first line alone. Moderate: second line, added on.', '652'],
  ['lt', 'Typical light therapy protocol?', '10,000 lux white light for 30 minutes daily, in the morning shortly after waking.', '653'],
  ['ltl', 'What line is light therapy?', 'First line for seasonal depression. Second line for mild non-seasonal, and as an add-on for moderate non-seasonal depression.', '652–653'],
  ['wake', 'What is a risk of overnight sleep deprivation?', 'Hypomania in people with undiagnosed bipolar disorder.', '653'],
  ['step', 'Stepped or stratified care: what is the difference?', 'Stepped: start low and move up as needed. Stratified: match the first treatment to severity and complexity.', '653']
 ],
 quiz: [
  { id: 'q1', q: 'A patient’s depression has remitted, but she still sleeps badly. What does this mean?', c: ['Nothing, because she is in remission', 'Her risk of recurrence is higher, so treat it', 'She has a new disorder', 'She must restart acute treatment'], a: 1, why: 'Residual symptoms are a major risk factor for recurrence.', w: ['Residual symptoms matter even in remission.', '', 'Leftover insomnia is common after MDD.', 'A symptom-targeted treatment may be enough.'], p: '650' },
  { id: 'q2', q: 'Which finding is most useful for judging this patient’s suicide risk?', c: ['Male sex', 'Older age', 'Hopelessness with a detailed plan', 'A low score on a risk scale'], a: 2, why: 'Potentially modifiable factors such as plan, intent and hopelessness guide care.', w: ['Linked to suicide deaths in populations, but not helpful in assessing one person.', 'Linked to suicide deaths in populations, but not helpful in assessing one person.', '', 'Scales have low sensitivity and predictive power.'], p: '651' },
  { id: 'q3', q: 'A man with mild depression wants no medication and likes running. What fits the guideline?', c: ['Supervised exercise, 30 to 40 minutes, 3 to 4 times a week', 'Probiotics', 'Sleep deprivation', 'He must take an SSRI'], a: 0, why: 'Supervised exercise is first line for mild depression (level 1).', w: ['', 'Insufficient evidence.', 'Third line, and only as an add-on.', 'Psychotherapy, exercise and other options suit mild depression.'], p: '652–653' },
  { id: 'q4', q: 'For which patient is light therapy a first-line treatment on its own?', c: ['Severe psychotic depression', 'Depression every winter', 'Moderate non-seasonal depression', 'Depression with mixed features'], a: 1, why: 'It is first line for a seasonal (winter) pattern.', w: ['Needs an antidepressant with an antipsychotic, or ECT.', '', 'Second line, as an add-on.', 'Not a listed use.'], p: '652–654' },
  { id: 'q5', q: 'You stop an antidepressant in a stable patient. When should you watch more closely for suicidality?', c: ['Only before stopping', 'In the month after stopping', 'After one year', 'No extra monitoring is needed'], a: 1, why: 'Risk rises in the month after both starting and stopping.', w: ['The weeks after stopping matter as well.', '', 'Too late.', 'Enhanced monitoring is advised.'], p: '651, 661' }
 ],
 glossary: [
  ['Shared decision-making', 'Clinician and patient choose together, using the evidence and the patient’s values.', '651–652'],
  ['CBT-I', 'Cognitive-behavioural therapy adapted for insomnia.', '652–653'],
  ['Collaborative care', 'Primary care delivered by a team of two or more health professionals, such as a case manager, family doctor and psychiatrist.', '649, 653']
 ]
});

CM.section({ g: 'mdd', id: 'm3',
 read: [
  { id: 'a3first', t: 'Choosing the first treatment', p: '653–654', link: ['#/next/mad', 'Open the next-step finder'], b: [
    { table: { stack: 1, cap: 'First treatment by severity (Table 3.1)', head: ['Episode', 'What to choose'], rows: [
      ['**Mild**, low safety risk', '**Psychotherapy** is preferred if available: it works as well as medication, with fewer risks. Exercise, some [[CAM]] treatments or guided digital tools are options if the patient prefers them'],
      ['**Moderate**, low to moderate risk', '**Psychotherapy or an antidepressant**, or both. Exercise, CAM and digital tools can be added'],
      ['**Severe**, not psychotic', '**Antidepressant and psychotherapy** together, or one after the other'],
      ['**Severe, psychotic**', '**Antidepressant + antipsychotic**. Leave psychotherapy until psychosis settles'],
      ['**Life-threatening**', 'Consider **ECT first**'] ] } },
    { p: 'In moderate depression, medication does slightly better on low mood, guilt, suicidal thoughts, anxiety and physical symptoms in the short term. **CBT** does slightly better at **6 to 12 months**.' } ] },
  { id: 'a3comb', t: 'Medication and psychotherapy together', p: '654', b: [
    { p: 'The two together work **better than either alone**, and lower the risk of recurrence.' },
    { p: 'The best-supported plan is **sequential**: start the antidepressant, then add CBT (or [[MBCT]]) once it is working. This suits **recurrent or severe** depression most. In these patients, keep the antidepressant going during therapy.' } ] },
  { id: 'a3psy', t: 'Which psychotherapy', p: '654–655, 659', link: ['#/map/mth', 'Open the evidence map'], b: [
    { table: { cap: 'Psychological treatments (Table 3.2)', head: ['Line', 'Treatment (level)'], rows: [ ['**First**', 'CBT (1), interpersonal therapy (1), behavioural activation (1)'], ['**Second**', 'CBASP, MBCT, problem-solving therapy, short-term psychodynamic therapy, transdiagnostic treatment (all 2)'], ['**Third**', 'ACT (3), long-term psychodynamic therapy (3), metacognitive therapy (3), motivational interviewing (4)'] ] } },
    { ul: ['CBT works one to one, in groups, and by phone or online.', 'Age, sex, education and culture do **not** help you choose the type.', 'In people who attempted suicide in the past 6 months, CBT cut further attempts by **half**.', '**Transdiagnostic** treatment may suit patients with anxiety as well.'] },
    { warn: 'The evidence is for complete therapies given by trained, supervised therapists. It does not support mixing parts of different ones.' } ] },
  { id: 'a3dose', t: 'How many sessions', p: '655', b: [
    { ul: ['**12 to 16 sessions** suit most patients on a first-line therapy.', '**Twice a week** works better than once a week for CBT and IPT.', 'Less than once a week has little support.', 'Most gains come early.'] } ] },
  { id: 'a3ad', t: 'First-line antidepressants', p: '655–656', link: ['#/map/mad', 'Open the evidence map'], b: [
    { p: 'There are **17** first-line antidepressants, all level 1. Any of them can come first. Decide with the patient, by symptoms, side effects, interactions, cost and preference.' },
    { table: { stack: 1, cap: 'First-line antidepressants, with product-monograph dose ranges (Table 3.3)', head: ['Class', 'Drugs and daily dose in mg'], rows: [
      ['**SSRI**', 'Citalopram 20–40, escitalopram 10–20, fluoxetine 20–60, fluvoxamine 100–300, paroxetine 20–50, sertraline 50–200'],
      ['**SNRI**', 'Desvenlafaxine 50–100, duloxetine 60–120, levomilnacipran 40–120, venlafaxine XR 75–225, milnacipran 50–200'],
      ['**Others**', 'Bupropion 150–450, mirtazapine 30–60, vilazodone 20–40, vortioxetine 10–20, agomelatine 25–50, mianserin 30–90'] ] } },
    { note: 'These ranges come from product monographs. They are not dosing advice, and doses outside them are sometimes used. Check local labelling. Agomelatine, mianserin and milnacipran are not sold in Canada.' } ] },
  { id: 'a3ad2', t: 'Second- and third-line antidepressants', p: '656, 659, 662', b: [
    { ul: ['**Second line:** tricyclics, moclobemide, trazodone, **quetiapine**, nefazodone (all level 1), dextromethorphan-bupropion and transdermal selegiline (level 2).', '**Third line:** phenelzine, tranylcypromine and reboxetine (all level 1).'] },
    { p: 'They work. Most sit lower because of side effects and safety: tricyclics are dangerous in **overdose**, and MAOIs carry a risk of **serotonin syndrome** and **hypertensive crisis**.' },
    { p: '**Dextromethorphan-bupropion** is new. Evidence is limited, it can be misused, and long-term safety is unknown.' } ] },
  { id: 'a3cmp', t: 'Comparing first-line antidepressants', p: '657–659', link: ['#/map/compare', 'Compare them side by side'], b: [
    { ul: ['**Slightly better response** (by 5 to 10 percentage points): agomelatine, bupropion, escitalopram, mirtazapine, paroxetine, sertraline, venlafaxine XR, vortioxetine.', '**Fewer sexual side effects:** agomelatine, bupropion, desvenlafaxine, mirtazapine, vilazodone, vortioxetine.', '**More interactions:** fluoxetine, fluvoxamine, paroxetine.', '**Worst for stopping:** paroxetine, venlafaxine.', '**More weight gain and sedation:** mirtazapine. Paroxetine also does poorly for weight.'] },
    { p: 'The differences are small. Ask about side effects within **2 weeks** of starting, and ask about sexual function **before** you start.' },
    { ul: ['**Over 65:** SSRIs may work less well, and SNRIs such as duloxetine may do better.', '**Up to 25:** fluoxetine or agomelatine may have the better balance.'] } ] },
  { id: 'a3spec', t: 'Matching the drug to the symptoms', p: '659–661', link: ['#/fit/mad', 'Open the patient-fit view'], b: [
    { table: { stack: 1, cap: 'By specifier or symptom (Table 3.6)', head: ['Feature', 'First line', 'Second line'], rows: [
      ['**Anxious, atypical or melancholic**', 'Any first-line antidepressant (1)', 'Any second-line antidepressant (1)'],
      ['**Mixed**', 'Any first-line antidepressant (1), with close watch', 'Lurasidone (2)'],
      ['**Psychotic**', 'First-line antidepressant + atypical antipsychotic (1)', 'None in this table; ECT is an option'],
      ['**Catatonic**', 'Benzodiazepine + first-line antidepressant (2)', 'None in this table; ECT is an option'],
      ['**Cognitive trouble**', 'Vortioxetine (1)', 'Bupropion, duloxetine, SSRIs (2)'],
      ['**Poor sleep**', 'Agomelatine (1)', 'Mirtazapine, quetiapine XR, trazodone (2)'],
      ['**Pain**', 'Duloxetine (1)', 'Other SNRIs (2)'],
      ['**Fatigue**', 'Bupropion (1)', 'Duloxetine, SSRIs (2)'] ] } },
    { warn: 'With **mixed features**, watch for agitation, new suicidal thoughts and a switch to hypomania. Manage these patients together with a psychiatrist.' },
    { p: '**[[Anhedonia]]** predicts poorer remission on SSRIs. No drug is proven better for it.' } ] },
  { id: 'a3sui', t: 'Antidepressants and suicidality', p: '661', b: [
    { p: 'Overall, antidepressants **reduce** suicidal thoughts and behaviour. A small group may get worse at the start.' },
    { table: { cap: 'Suicidal behaviour in trials, compared with placebo', head: ['Age', 'Effect'], rows: [ ['Under 25', '**Higher** risk'], ['25 to 65', 'No effect'], ['65 and over', '**Lower** risk'] ] } },
    { note: 'Observational studies found something different: a modest rise that did not depend on age. It was not seen with SSRIs alone.' },
    { p: 'Monitor everyone, above all in the first **4 weeks** and after stopping. Warn young patients before they start.' },
    { tip: 'Teach the patient what to do if suicidal thoughts grow: see it as a side effect, treat it as urgent, use the safety plan, and call for help.' } ] },
  { id: 'a3safe', t: 'Safety and interactions', p: '661–662', b: [
    { ul: ['**SSRI + NSAID:** more gastrointestinal bleeding. A proton pump inhibitor lowers the risk.', '**SSRI + diuretic:** more hyponatraemia, above all in older adults. Mianserin and agomelatine are the only antidepressants not linked to hyponatraemia.', '**SSRIs:** more falls and fractures in older adults.', '**SNRIs:** can raise blood pressure.', '**Liver:** more risk with agomelatine, bupropion, duloxetine and nefazodone. Less with citalopram and escitalopram. It can appear up to 6 months after starting.', '**Citalopram:** QTc prolongation, although the clinical risk is low.'] },
    { table: { cap: 'Strong enzyme inhibitors', head: ['Drug', 'Blocks'], rows: [ ['**Fluoxetine, paroxetine**', 'CYP2D6'], ['**Fluvoxamine**', 'CYP1A2, CYP2C19, CYP3A4'] ] } },
    { p: '**Under 25:** more akathisia, agitation and aggression. **Over 65:** more bleeding, hyponatraemia, liver injury and QTc problems.' },
    { warn: 'If overdose is a real risk, prefer an **SSRI** to a tricyclic. With an **MAOI**, teach the patient which medicines and foods to avoid.' },
    { p: '**Generic or brand, immediate or extended release:** any is acceptable. Once one works, avoid changing it.' } ] },
  { id: 'a3test', t: 'Gene tests and biomarkers', p: '662–663', b: [
    { p: '**Not routine:** pharmacogenetic tests, antidepressant blood levels (except perhaps for tricyclics), inflammatory markers and EEG. The gains are too small to justify a delay.' },
    { p: 'Gene tests or blood levels **may help** when a patient has severe side effects at a low dose, or no response at a full dose.' } ] },
  { id: 'a3cam', t: 'Complementary treatments', p: '663–664', b: [
    { table: { cap: 'CAM treatments (Table 3.7)', head: ['Line', 'Treatment (level)'], rows: [ ['**First**', 'St. John’s wort for **mild** depression (1)'], ['**Second**', 'Mild: acupuncture (2). Moderate: St. John’s wort (2), acupuncture added on (2). Mild to moderate: L-methylfolate added on (2)'], ['**Third**', 'SAM-e added on (2), DHEA (3), omega-3 (3), saffron, lavender or roseroot (3)'] ] } },
    { p: 'Use CAM **alone only in mild** depression. In moderate depression, add it to standard treatment.' },
    { warn: '**St. John’s wort** induces CYP3A4, so it interacts with many drugs. With an SSRI or SNRI there is an uncertain risk of serotonin syndrome.' } ] },
  { id: 'a3com', t: 'Comorbidity and culture', p: '664', b: [
    { p: 'Comorbid illness makes depression harder to treat, but **antidepressants still work**: they beat placebo in patients with heart disease, stroke, diabetes, cancer and more.' },
    { ul: ['Limit the number of drugs, check interactions, and avoid side effects that worsen the other illness.', 'Psychotherapy works about as well with medical illness as without it.', '**CBT** is recommended with a personality disorder (**16 to 20 sessions**), and is supported with anxiety, substance use or ADHD.', 'Adapt therapy to the patient’s culture and religion where you can.'] } ] }
 ],
 hy: [
  ['**Mild** depression: prefer **psychotherapy** if available.', '653–654'],
  ['**Severe** non-psychotic: antidepressant **and** psychotherapy.', '654'],
  ['**Psychotic** depression: antidepressant **+ antipsychotic**. Life-threatening: consider **ECT first**.', '654'],
  ['First-line therapies: **CBT, IPT, behavioural activation**.', '655'],
  ['Optimal dose of therapy: **12 to 16 sessions**.', '655'],
  ['**17** first-line antidepressants, all **level 1**.', '655–656'],
  ['Tricyclics and **quetiapine** alone are second line. The irreversible **MAOIs** (phenelzine, tranylcypromine) are third line.', '656'],
  ['Cognition: **vortioxetine**. Pain: **duloxetine**. Fatigue: **bupropion**.', '660'],
  ['Mixed features: **lurasidone** is second line.', '659–660'],
  ['Suicidal behaviour on antidepressants: **higher under 25**, lower from 65.', '661'],
  ['**Fluoxetine and paroxetine** block CYP2D6.', '662'],
  ['SSRI + NSAID: **bleeding**. SSRI + diuretic: **hyponatraemia**.', '662'],
  ['Pharmacogenetic testing is **not routine**.', '662'],
  ['**St. John’s wort** is first line for **mild** depression only.', '663']
 ],
 cards: [
  ['mild', 'Preferred first treatment for mild MDD with low safety risk?', 'Psychotherapy, if readily accessible, because it has fewer risks.', '653–654'],
  ['modr', 'In moderate MDD, what are the relative strengths of medication and CBT?', 'Medication is slightly better acutely. CBT is slightly better at 6 to 12 months.', '654'],
  ['sevr', 'Treatment for severe MDD without psychosis?', 'Antidepressant plus psychotherapy, together or in sequence.', '654'],
  ['psyc', 'Treatment for severe MDD with psychosis?', 'Antidepressant plus atypical antipsychotic. Delay psychotherapy until psychosis settles.', '654'],
  ['ectf', 'When is ECT the first choice?', 'Very severe or life-threatening depression, such as severe suicide risk or physical deterioration.', '654'],
  ['seq', 'What is planned sequential treatment?', 'Adding psychotherapy after an initial response to medication. Best for recurrent and severe depression.', '654'],
  ['th1', 'First-line psychotherapies for MDD?', 'CBT, IPT and behavioural activation (all level 1).', '655'],
  ['th2', 'Name the second-line psychotherapies.', 'CBASP, MBCT, problem-solving therapy, short-term psychodynamic therapy and transdiagnostic treatment (all level 2).', '655'],
  ['ses', 'How many sessions, and how often?', '12 to 16 sessions. Twice a week beats once a week for CBT and IPT.', '655'],
  ['cbts', 'What can CBT do after a recent suicide attempt?', 'Halve further attempts in people who attempted in the past 6 months.', '655'],
  ['n17', 'How many antidepressants are first line, and at what level?', '17, all level 1.', '655–656'],
  ['sec', 'Name the second-line antidepressants.', 'Tricyclics, moclobemide, trazodone, quetiapine, nefazodone, dextromethorphan-bupropion and transdermal selegiline.', '656'],
  ['thi', 'Name the third-line antidepressants.', 'Phenelzine, tranylcypromine and reboxetine.', '656'],
  ['eff', 'Which eight antidepressants show slightly superior response?', 'Agomelatine, bupropion, escitalopram, mirtazapine, paroxetine, sertraline, venlafaxine XR and vortioxetine.', '657'],
  ['sex', 'Which antidepressants have fewer sexual side effects?', 'Agomelatine, bupropion, desvenlafaxine, mirtazapine, vilazodone and vortioxetine.', '658'],
  ['int', 'Which first-line antidepressants have the most interactions?', 'Fluoxetine, fluvoxamine and paroxetine.', '658, 662'],
  ['side', 'When should you ask about side effects after starting?', 'Within 2 weeks.', '657'],
  ['old', 'What may suit patients over 65 better than an SSRI?', 'An SNRI such as duloxetine.', '658–659'],
  ['cog', 'First-line choice when cognitive symptoms are prominent?', 'Vortioxetine (level 1).', '660'],
  ['slp', 'Which drugs suit poor sleep?', 'Agomelatine first line. Mirtazapine, quetiapine XR and trazodone second line.', '660'],
  ['pain', 'First choice for pain, and for fatigue?', 'Pain: duloxetine. Fatigue: bupropion.', '660'],
  ['mix', 'What is recommended for MDD with mixed features?', 'A first-line antidepressant with close monitoring, or lurasidone as second line. Involve a psychiatrist.', '659–660'],
  ['cat', 'What is recommended for catatonic features?', 'A benzodiazepine with a first-line antidepressant (level 2). ECT is another option.', '659–660'],
  ['age', 'In trials, how does age change the effect of antidepressants on suicidal behaviour?', 'Higher risk under 25, no effect from 25 to 65, lower risk from 65.', '661'],
  ['wk4', 'When should suicide risk be watched most closely on a new antidepressant?', 'The first 4 weeks, and after stopping.', '661'],
  ['cyp', 'Which SSRIs are strong enzyme inhibitors?', 'Fluoxetine and paroxetine (CYP2D6). Fluvoxamine (CYP1A2, 2C19, 3A4).', '662'],
  ['nsaid', 'What happens when an SSRI is combined with an NSAID or a diuretic?', 'NSAID: gastrointestinal bleeding, reduced by a proton pump inhibitor. Diuretic: hyponatraemia.', '662'],
  ['liv', 'Which antidepressants carry more risk of liver injury?', 'Agomelatine, bupropion, duloxetine and nefazodone.', '662'],
  ['pgx', 'When may pharmacogenetic testing help?', 'Severe or unusual side effects at low doses, or poor response at therapeutic doses. Not routinely.', '662'],
  ['sjw', 'What line is St. John’s wort, and what is its main danger?', 'First line for mild, second line for moderate depression. It induces CYP3A4 and may cause serotonin syndrome with SSRIs or SNRIs.', '663'],
  ['sam', 'Which two CAM treatments moved from second to third line?', 'SAM-e and omega-3 fatty acids.', '663'],
  ['pdc', 'Does a personality disorder rule out CBT for depression?', 'No. CBT of 16 to 20 sessions is recommended.', '664']
 ],
 quiz: [
  { id: 'q1', q: 'A 26-year-old has her first, mild depressive episode, with low safety risk. A CBT therapist is available. What does CANMAT prefer?', c: ['CBT', 'Escitalopram', 'Escitalopram with aripiprazole', 'ECT'], a: 0, why: 'Benefits are similar in mild illness, but psychotherapy carries fewer risks.', w: ['', 'Works as well, but with more risk of side effects.', 'Adjuncts are for poor response.', 'For severe or life-threatening illness.'], p: '653–654' },
  { id: 'q2', q: 'A man has severe depression with delusions of guilt. He eats and drinks, and is safe on the ward. Which treatment fits best?', c: ['CBT alone', 'Sertraline alone', 'Sertraline with an atypical antipsychotic', 'St. John’s wort'], a: 2, why: 'Psychotic depression calls for an antidepressant plus an antipsychotic (level 1).', w: ['Structured psychotherapy waits until psychosis settles.', 'The combination is recommended when psychosis is present.', '', 'Only for mild to moderate depression.'], p: '654, 660' },
  { id: 'q3', q: 'Which psychotherapy is first line for MDD?', c: ['Acceptance and commitment therapy', 'Interpersonal therapy', 'Short-term psychodynamic therapy', 'Metacognitive therapy'], a: 1, why: 'First line: CBT, IPT and behavioural activation.', w: ['Third line.', '', 'Second line.', 'Third line.'], p: '655' },
  { id: 'q4', q: 'A patient stopped sertraline because of sexual side effects. Which drug is rated more favourable on this point?', c: ['Paroxetine', 'Duloxetine', 'Bupropion', 'Venlafaxine XR'], a: 2, why: 'Bupropion is among the drugs with lower rates of sexual side effects.', w: ['Rated less favourable.', 'Rated less favourable.', '', 'Rated less favourable.'], p: '658' },
  { id: 'q5', q: 'Which drug would you avoid first in a patient who takes a CYP2D6 substrate with a narrow safety margin?', c: ['Escitalopram', 'Paroxetine', 'Desvenlafaxine', 'Mirtazapine'], a: 1, why: 'Paroxetine, like fluoxetine, strongly inhibits CYP2D6.', w: ['Rated favourable for interactions.', '', 'Rated favourable for interactions.', 'Rated favourable for interactions.'], p: '658, 662' },
  { id: 'q6', q: 'A 74-year-old on hydrochlorothiazide starts an SSRI. Which problem is most typical of this pairing?', c: ['Hyponatraemia', 'Hyperprolactinaemia', 'Hypertensive crisis', 'Agranulocytosis'], a: 0, why: 'SSRIs with diuretics raise the risk of hyponatraemia, above all in older adults.', w: ['', 'Linked to risperidone, not to this pairing.', 'Linked to MAOIs.', 'Not described with this pairing.'], p: '662' },
  { id: 'q7', q: 'A 20-year-old starts fluoxetine. What must you tell him?', c: ['Suicidal thoughts can increase early on; if so, treat it as urgent and call', 'Suicidal thoughts are impossible on this drug', 'He needs no review for 3 months', 'He should stop at once if he has nausea'], a: 0, why: 'Under 25, suicidal behaviour is more frequent than on placebo, so warn and monitor, above all in the first 4 weeks.', w: ['', 'A small group gets worse.', 'Ask about side effects within 2 weeks and suicidality in the first 4 weeks.', 'Nausea is common. He should talk to you before stopping.'], p: '657, 661' },
  { id: 'q8', q: 'A depressed patient’s main complaint is that he cannot think or concentrate at work. Which is first line for this symptom?', c: ['Vortioxetine', 'Trazodone', 'Mirtazapine', 'Amitriptyline'], a: 0, why: 'Vortioxetine is first line for cognitive dysfunction (level 1).', w: ['', 'Second line for poor sleep.', 'Second line for poor sleep.', 'A second-line tricyclic, not singled out for cognition.'], p: '660' },
  { id: 'q9', q: 'A patient has MDD with mixed features. Which statement is correct?', c: ['Antidepressants are forbidden', 'A first-line antidepressant may be used with close monitoring', 'Lithium is the only option', 'St. John’s wort is preferred'], a: 1, why: 'First-line antidepressants stay first line, with a watch for activation and switching. Lurasidone is second line.', w: ['They remain first line in MDD, with close monitoring.', '', 'Not listed for mixed features.', 'Not listed for mixed features.'], p: '659–660' },
  { id: 'q10', q: 'A colleague orders a gene test for every new patient with depression. What does CANMAT say?', c: ['Good practice', 'Not recommended as a routine', 'Required before SNRIs', 'Forbidden in all cases'], a: 1, why: 'The benefit is modest and inconsistent, and waiting delays treatment.', w: ['The gains are too small for routine use.', '', 'No such rule.', 'It may help in selected cases, such as severe side effects at low doses.'], p: '662' },
  { id: 'q11', q: 'Why is quetiapine second line for MDD as a single drug, with level 1 evidence?', c: ['It does not work', 'Clinical concerns such as side effects lower its line', 'It is not sold in Canada', 'It is only for children'], a: 1, why: 'Level 1 treatments move down when safety or side effects weigh against them.', w: ['Its evidence is level 1.', '', 'It has no such mark in Table 3.3.', 'The guideline covers adults.'], p: '643–644, 656' },
  { id: 'q12', q: 'A patient with mild depression takes St. John’s wort and now needs an SSRI. What is the concern?', c: ['Serotonin syndrome', 'Lithium toxicity', 'Hypothyroidism', 'None'], a: 0, why: 'Combining it with serotonergic drugs brings an uncertain risk of serotonin syndrome. It also induces CYP3A4.', w: ['', 'Lithium is not involved.', 'Not described.', 'Caution is advised.'], p: '663' },
  { id: 'q13', q: 'How many sessions of a first-line psychotherapy suit most patients?', c: ['4 to 6', '12 to 16', '30 to 40', 'As many as possible'], a: 1, why: 'This is the best-supported dose. Gains shrink after the early sessions.', w: ['Below the recommended range.', '', 'More than most patients need.', 'Returns diminish with more sessions.'], p: '655' },
  { id: 'q14', q: 'A patient with borderline personality disorder and MDD asks for psychotherapy. What does the 2023 update say?', c: ['Psychotherapy does not work with a personality disorder', 'CBT of 16 to 20 sessions is recommended', 'Only medication should be used', 'Wait until the personality disorder is treated'], a: 1, why: 'Newer evidence no longer supports the older view that personality disorder reduces the benefit.', w: ['In 2016 the benefit was thought to be reduced. Newer evidence does not support even that.', '', 'CBT is recommended.', 'No need to wait.'], p: '664' }
 ],
 glossary: [
  ['CAM', 'Complementary and alternative medicine, such as herbs, supplements and acupuncture.', '663'],
  ['MBCT', 'Mindfulness-based cognitive therapy.', '645, 655'],
  ['CBASP', 'Cognitive behavioural analysis system of psychotherapy.', '645, 655'],
  ['Transdiagnostic treatment', 'One psychotherapy for several emotional disorders, such as depression and anxiety together. Also called unified treatment.', '659'],
  ['NDRI', 'Norepinephrine-dopamine reuptake inhibitor. Bupropion is the example here.', '645, 656'],
  ['Serotonin syndrome', 'A dangerous reaction to too much serotonin activity. Named here with MAOIs and St. John’s wort. (The article does not list its signs.)', '662–663']
 ]
});

CM.section({ g: 'mdd', id: 'm4',
 read: [
  { id: 'a4what', t: 'What digital health interventions are', p: '664–665', b: [
    { p: 'A **digital health intervention** ([[DHI]]) here means an internet programme or phone app that **treats** depression. Video calls and trackers are not included.' },
    { ul: ['**Good for:** mild to moderate depression, access at any time, and tailoring by language or group.', '**Limits:** few are properly tested, privacy is often weak, and fewer than **one-third** of users with depression are still using one after **6 weeks**.', '**Severe depression** may make them too hard to use.'] } ] },
  { id: 'a4guide', t: 'Guided or self-directed', p: '666–668', b: [
    { p: '**Guided** programmes include support from a therapist, coach or peer, usually 15 to 60 minutes a week. They generally work **better** than self-directed ones.' },
    { table: { stack: 1, cap: 'Digital interventions (Table 4.3)', head: ['Line', 'Use', 'Level'], rows: [ ['**First**', 'Guided internet CBT, added on, mild to moderate', '1'], ['**First**', 'Guided internet CBT alone, mild', '2'], ['**Second**', 'Self-directed, added on, with guidance from the clinician, mild to moderate', '3'], ['**Second**', 'Guided internet behavioural activation, added on, mild to moderate', '3'], ['**Third**', 'Self-directed alone, mild, only if nothing else is available', '3'], ['Insufficient evidence', 'Chatbots', 'None'] ] } },
    { tip: 'You can be the guide. Ask at each visit whether the patient used the app and what they learned.' } ] },
  { id: 'a4check', t: 'Checking an app before you recommend it', p: '665–666', b: [
    { ul: ['**Does it work?** Evidence-based content, tested in similar patients.', '**Is it private?** A clear policy, password protection, no sale of data, and the option to delete.', '**Is it safe?** No delay to proper care, no harmful advice, and a plan for crises.', '**Can the patient use it?** Cost, language, time and digital skills.'] },
    { warn: 'App-store ranking and good user reviews do not show that an app works.' } ] }
 ],
 hy: [
  ['**Guided** digital tools work better than self-directed ones.', '666'],
  ['Guided internet CBT is **first line**: alone in **mild**, added on in **mild to moderate** depression.', '666–667'],
  ['Self-directed tools alone: only if **mild** and **nothing else** is available.', '666–667'],
  ['**Chatbots**: insufficient evidence.', '667–668'],
  ['Fewer than **one-third** still use the app after 6 weeks.', '665']
 ],
 cards: [
  ['def', 'What counts as a digital health intervention in this guideline?', 'Internet programmes or mobile apps that deliver depression treatment.', '664'],
  ['gd', 'Guided or self-directed: which is more effective?', 'Guided.', '666'],
  ['icbt', 'What line is guided internet CBT?', 'First line: alone for mild depression (level 2), and added on for mild to moderate depression (level 1).', '667'],
  ['self', 'When may a self-directed programme be used alone?', 'Mild depression, when no other clinical intervention is available (third line, level 3).', '667'],
  ['bot', 'What does CANMAT say about chatbots for MDD?', 'Insufficient evidence to recommend them.', '667–668'],
  ['drop', 'How many users with depression still use a digital tool after 6 weeks?', 'Fewer than one-third.', '665'],
  ['chk', 'What four areas should you check before recommending an app?', 'Efficacy, privacy and security, risks, and access.', '665']
 ],
 quiz: [
  { id: 'q1', q: 'A patient with mild depression lives far from any therapist but can have weekly calls from a coach. Which option is first line?', c: ['Guided internet CBT', 'A chatbot', 'A self-directed app with no support', 'No digital tool is recommended'], a: 0, why: 'Guided internet CBT is first line for mild depression (level 2).', w: ['', 'Insufficient evidence.', 'Third line, only when nothing else is available.', 'Guided internet CBT is recommended.'], p: '666–667' },
  { id: 'q2', q: 'Which is the best evidence that an app is worth recommending?', c: ['It is the top result in the app store', 'It has five-star user reviews', 'It was tested in trials in patients with MDD', 'It has many features'], a: 2, why: 'Efficacy is the most important consideration.', w: ['Store ranking reflects popularity.', 'Reviews do not match expert evaluation reliably.', '', 'Features do not prove benefit.'], p: '665' },
  { id: 'q3', q: 'A patient with moderate MDD on sertraline likes a self-directed app. How should you use it?', c: ['Replace sertraline with it', 'Add it, and ask about it at each visit', 'Forbid it', 'Use it only if she becomes severe'], a: 1, why: 'Self-directed tools are second line as add-ons when a clinician gives support.', w: ['Not a replacement in moderate depression.', '', 'It can help as an add-on.', 'Severe depression makes these tools harder to use.'], p: '664, 666–668' }
 ],
 glossary: [
  ['DHI', 'Digital health intervention: an internet programme or app that delivers treatment for depression.', '664'],
  ['iCBT', 'CBT delivered over the internet.', '666–667']
 ]
});
