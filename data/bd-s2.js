/* Bipolar 2018, Section 2 (foundations of management). Paraphrased from Yatham et al. 2018, pp. 100-108.
   CM.look feeds the look-alikes page, its drill and a PDF handout. CM.dx feeds the diagnostic helper. js/dx.js draws both. */

/* Look-alikes. o = why it looks like bipolar disorder, d = what separates it, ask = suggested questions (the app's own wording), co = can occur together. */
CM.look = [
  { id: 'mdd', t: 'Major depressive or persistent depressive disorder', s: 'Unipolar depression', o: 'Patients are more likely to seek help when depressed, and may not remember or recognize past highs. This is the most common misdiagnosis.', d: 'You asked about manic and hypomanic episodes, and there were none.', ask: ['Has there been a time, even a few days, when you had far more energy than usual and needed less sleep?', 'What would your family say about that time?'], p: '102, 104' },
  { id: 'cyc', t: 'Cyclothymic disorder', s: 'Cyclothymic disorder', o: 'Highs and lows that go on for a long time.', d: 'The highs never meet full criteria for hypomania, and the lows never meet criteria for a major depressive episode.', ask: ['How long did the longest high last, and what changed?', 'Has a low ever lasted 2 weeks with most of the depressive symptoms?'], p: '101, 104' },
  { id: 'med', t: 'Bipolar disorder due to another medical condition', s: 'Another medical condition', o: 'The mood picture can be the same.', d: 'Mood symptoms start or worsen along with the medical condition. Examples: head injury, brain tumour (such as a frontal meningioma), multiple sclerosis, stroke, Cushing’s disease, hyperthyroidism.', ask: ['What else changed in your health around the time this started?', 'Any head injury, new headache, weakness or weight change?'], p: '104' },
  { id: 'sub', t: 'Substance- or medication-induced mood disorder', s: 'Substance or medication', o: 'Intoxication or withdrawal can look like either pole.', d: 'The episode is judged to be a result of a drug, medication or toxin. Named medications: stimulants, steroids, L-dopa and antidepressants.', ask: ['What did you take, and when, in the weeks before this started?', 'Have you ever had the same symptoms while not using anything?'], p: '103–104' },
  { id: 'psy', t: 'Schizophrenia, schizoaffective or delusional disorder', s: 'Psychotic disorder', o: 'Mania and depression can both be psychotic. Up to 30% of patients with bipolar disorder are first given a psychotic disorder diagnosis.', d: 'There are periods of psychosis without prominent mood symptoms. Look at onset, accompanying symptoms, past course and family history.', ask: ['When your mood was steady, did the voices or beliefs stay?', 'Which came first, the mood change or the psychosis?'], p: '102–104' },
  { id: 'bpd', t: 'Borderline personality disorder', s: 'Borderline personality', o: 'Unstable mood and impulsivity.', d: 'Relationships, self-image and mood are unstable from early on and over the long term, with intense fear of abandonment at the centre. Patients very seldom have real euphoria or long stretches of doing well.', ask: ['What usually sets off the mood change?', 'Have you had months when you felt well and life was steady?'], co: 1, p: '103–104' },
  { id: 'npd', t: 'Narcissistic personality disorder', s: 'Narcissistic personality', o: 'Grandiosity.', d: 'An early and lasting pattern of feeling superior, wanting praise and showing little empathy. The grandiosity does not come with a change in mood or a loss of functioning.', ask: ['Has this confidence always been there, or did it come with a change in sleep and energy?'], co: 1, p: '104' },
  { id: 'aspd', t: 'Antisocial personality disorder', s: 'Antisocial personality', o: 'Reckless or rule-breaking behaviour.', d: 'Disregard for the rights of others starts early and is not limited to manic episodes.', ask: ['Did this behaviour happen between episodes, and before the first one?'], co: 1, p: '104' },
  { id: 'adhd', t: 'Attention-deficit hyperactivity disorder', s: 'ADHD', o: 'Distractibility and overactivity. The article names ADHD among the conditions often mistaken for bipolar disorder.', d: 'ADHD is ongoing, while bipolar disorder comes in episodes. Less sleep, psychosis, and suicidal or homicidal thoughts point away from uncomplicated ADHD. This comparison is from the section on children and adolescents. For adults, the article stresses childhood history and lifetime course.', ask: ['Were you like this in grade school?', 'Is it the same all year, or are there clear periods when it is much worse?'], co: 1, p: '103, 133, 140' }
];
/* Look-alike drill: invented cases. [case, right id, wrong ids, why, page] */
CM.lookQ = [
  ['A 24-year-old woman has mood swings that last hours, usually after arguments. She has cut off friends she feared would leave her, and has felt this way since her early teens. She cannot recall a stretch of months when life was steady.', 'bpd', ['cyc', 'npd', 'psy'], 'Fear of abandonment, unstable relationships and a long course from early on. Prolonged periods of good functioning are extremely rare in borderline personality disorder.', '104'],
  ['A 31-year-old man heard voices for 3 months while his mood was steady. Two years earlier he had voices during a clear manic episode.', 'psy', ['sub', 'aspd', 'cyc'], 'Psychosis without prominent mood symptoms points to a psychotic disorder, here possibly schizoaffective.', '104'],
  ['A 58-year-old woman has her first manic symptoms. She also has new personality change, headaches and weakness on one side.', 'med', ['npd', 'cyc', 'adhd'], 'First mania after 50 calls for a search for an organic cause. A frontal meningioma is one of the named examples.', '101, 104'],
  ['A 40-year-old man becomes elated and sleepless days after starting high-dose steroids. He has no past mood episodes. Symptoms fade as the steroid is stopped.', 'sub', ['psy', 'mdd', 'npd'], 'Steroids are among the named medications, and the timing fits.', '104'],
  ['For many years a 29-year-old man has had days of extra energy and days of feeling low. Neither has ever met criteria for an episode of hypomania or major depression.', 'cyc', ['mdd', 'bpd', 'med'], 'Chronic highs and lows that stay below both thresholds.', '101, 104'],
  ['A 35-year-old man says he is the most gifted person in his office. He has said so since youth, expects praise and shows little empathy. His sleep, energy and work have not changed.', 'npd', ['aspd', 'cyc', 'sub'], 'The grandiosity is lifelong and does not come with a change in mood or functioning.', '104'],
  ['A 45-year-old woman has her third depressive episode. She and her sister both say no to every question about past highs.', 'mdd', ['cyc', 'med', 'psy'], 'Mania and hypomania were asked about, with collateral history, and not found. Keep monitoring, because bipolarity may show itself later.', '103–104'],
  ['A 26-year-old man has been arrested for theft and assault several times since his mid-teens. These happened whether or not his mood was high.', 'aspd', ['bpd', 'sub', 'adhd'], 'Violation of others’ rights began early and is not limited to manic episodes.', '104'],
  ['A 12-year-old boy has been distractible and overactive since he started school, all year round. He sleeps normally and has no clear episodes.', 'adhd', ['cyc', 'med', 'psy'], 'The symptoms are ongoing, not episodic, and his need for sleep is unchanged.', '133'],
  ['A 33-year-old man is overtalkative, awake for 2 days and suspicious. It began during a run of methamphetamine use. He has been well whenever he was not using.', 'sub', ['psy', 'aspd', 'med'], 'The symptoms appear only with an illicit drug. Reassess once it has cleared.', '104'],
  ['A 38-year-old woman develops irritability, little sleep and fast speech along with weight loss, tremor and a fast pulse. Her TSH is very low.', 'med', ['bpd', 'cyc', 'sub'], 'Hyperthyroidism is a named medical cause, and the mood change began with it.', '104']
];
/* Diagnostic helper. clues = Table 6 plus the extra features in the text: [id, text, side (b or u), page]. Not a scored scale. */
CM.dx = {
  clues: [
    ['Symptoms', [
      ['hyp', 'Sleeps more, or naps more in the day', 'b', '103'], ['ins', 'Initial insomnia or less sleep', 'u', '103'],
      ['eat', 'Eats more or gains weight', 'b', '103'], ['los', 'Less appetite or weight loss', 'u', '103'],
      ['lea', 'Leaden paralysis or other atypical symptoms', 'b', '103'], ['som', 'Somatic complaints', 'u', '103'],
      ['ret', 'Psychomotor retardation', 'b', '103'], ['act', 'Normal or increased activity level', 'u', '103'],
      ['psy', 'Psychotic features or pathological guilt', 'b', '103'], ['lab', 'Labile mood, irritability, psychomotor agitation or racing thoughts', 'b', '103'] ]],
    ['Course', [
      ['y25', 'First depression before age 25', 'b', '103'], ['o25', 'First depression after age 25', 'u', '103'],
      ['ep5', 'Five or more past episodes', 'b', '103'], ['l6m', 'Current episode longer than 6 months', 'u', '103'],
      ['ppd', 'Postpartum depression or psychosis', 'b', '102'], ['att', 'Past suicide attempt', 'b', '102'],
      ['ads', 'Manic symptoms or rapid cycling on an antidepressant', 'b', '102'] ]],
    ['Family', [
      ['fam', 'Family history of bipolar disorder', 'b', '103'], ['nof', 'No family history of bipolar disorder', 'u', '103'] ]]
  ],
  clash: [['y25', 'o25'], ['fam', 'nof'], ['hyp', 'ins'], ['eat', 'los']],
  /* The seven symptoms of a manic or hypomanic episode (p. 108) */
  sym: ['Inflated self-esteem or grandiosity', 'Less need for sleep', 'More talkative, or pressured speech', 'Racing thoughts or flight of ideas', 'Distractible', 'More goal-directed activity, or agitation', 'Risky activities with painful consequences'],
  dur: [['s', 'Less than 4 days'], ['h', '4 to 6 days'], ['w', '1 week or more']],
  flags: [
    ['sub', 'It happened only with a substance, medication or toxin, or in withdrawal', 'Substance or medication cause', 'Stimulants, steroids, L-dopa and antidepressants are named. Mania that began on antidepressant treatment or ECT still counts if it stays at full strength beyond the treatment’s physiological effect.', '104, 108'],
    ['med', 'It started or worsened along with a medical condition', 'Medical cause', 'Examples: head injury, brain tumour, multiple sclerosis, stroke, Cushing’s disease, hyperthyroidism.', '104'],
    ['a50', 'First mania after age 50', 'Late first mania', 'It can still be bipolar I, but consider and investigate organic mania.', '101'],
    ['psy', 'Psychosis also occurs while mood is steady', 'Psychotic disorder', 'Consider schizoaffective disorder, schizophrenia and delusional disorder. Look at onset, course and family history.', '104'],
    ['per', 'The pattern is lifelong rather than episodic', 'Personality disorder or ADHD', 'Compare onset, course and well intervals. These can also occur together with bipolar disorder.', '103–104, 133']
  ]
};
CM.section({ g: 'bd', id: '2',
 read: [
  { id: 'fprev', t: 'How common is it?', p: '100', b: [
    { p: 'In a survey of nine countries, **2.4%** of people had a bipolar spectrum disorder at some time in life, and 1.5% within the past year.' },
    { table: { cap: 'Prevalence by subtype', head: ['Type', 'Lifetime', 'Past 12 months'], rows: [ ['Bipolar I', '0.6%', '0.4%'], ['Bipolar II', '0.4%', '0.3%'], ['Subthreshold', '**1.4%**', '0.8%'], ['All', '**2.4%**', '1.5%'] ] } },
    { p: 'A separate Canadian survey found lifetime rates of **0.87%** for bipolar I and **0.67%** for bipolar II.' },
    { note: 'The article does not name the nine countries, apart from saying that Canada was not one of them.' } ] },
  { id: 'fage', t: 'When does it start?', p: '100–101', b: [
    { p: 'Usually in late adolescence or young adulthood. The average age at onset is about **25**.' },
    { p: 'Bipolar I seems to have three onset groups. Early onset is the largest in the statistical models and the USA sample, but not in the European one:' },
    { table: { cap: 'Average age at onset in each group (share of patients)', head: ['Sample', 'Early', 'Middle', 'Late'], rows: [ ['Statistical models', '17 (41.7%)', '24 (24.7%)', '32 (33.6%)'], ['USA', '14.5 (63%)', '26.5 (28.5%)', '39.5 (8.5%)'], ['Europe', '19 (24.8%)', '27 (50.7%)', '42 (24.5%)'] ] } },
    { p: 'An earlier start goes with a **longer delay to treatment**, worse depression, and more anxiety and substance use.' },
    { warn: 'A first mania **after 50** can still be bipolar I, but consider and investigate an **organic** cause.' },
    { note: 'Ages are rounded. The article also gives standard deviations.' } ] },
  { id: 'fburd', t: 'What it costs the patient', p: '101', b: [
    { ul: ['Patients have symptoms, mostly **depressive**, for about **half of their lives**.', 'They cannot keep up their work role about **30%** of the time or more.', 'Quality of life is lower than in healthy people, **even between episodes**.', 'Function and quality of life are worst with depressive symptoms, more past episodes or longer illness, and poorer cognition.', 'Bipolar disorder is the 16th leading cause of years lost to disability worldwide. In people aged 10 to 24, it is the **6th** leading cause of disability-adjusted life years.'] },
    { p: 'Costs per patient are higher with bipolar I, late or wrong diagnosis, non-adherence, relapse and comorbidity.' } ] },
  { id: 'fspec', t: 'The bipolar spectrum in DSM-5', p: '101', link: ['#/dx/high', 'Open the diagnostic helper'], b: [
    { p: 'DSM-5 sorts the disorders mainly by **how severe the highs get**.' },
    { table: { stack: 1, cap: 'From one end to the other', head: ['Disorder', 'Highs', 'Lows'], rows: [ ['**Bipolar I**', 'Full **manic** episodes: marked impairment, and sometimes psychosis or admission', 'Not part of the definition given here'], ['**Bipolar II**', '**Hypomanic** episodes: distinct and visible to others, but without marked impairment, admission or psychosis', 'Full depressive episodes'], ['**Cyclothymic disorder**', 'Hypomanic symptoms below the threshold for an episode', 'Depressive symptoms below the threshold for an episode. The course is chronic'] ] } },
    { p: 'DSM-5 also has categories for bipolar disorder caused by a **substance or medication** or by **another medical condition**. The old “NOS” group is now split into **other specified** and **unspecified**.' },
    { note: 'For full criteria, the article sends readers to DSM-5.' } ] },
  { id: 'fspecif', t: 'DSM-5 specifiers', p: '102', b: [
    { p: 'Specifiers describe the course, severity and features of the illness. Many also guide treatment, as Sections 3 and 4 show.' },
    { table: { cap: 'Where each specifier applies (Table 5)', head: ['Applies to', 'Specifiers'], rows: [ ['**Manic and depressive** episodes', 'Anxious distress, mixed features, psychotic features, catatonia, peripartum onset, remission, current severity'], ['**Depressive** episodes only', 'Melancholic features, atypical features'], ['**Course** of illness', 'Rapid cycling, seasonal pattern'] ] } },
    { p: '**[[Mixed features]]** replaced the old mixed episode. It can now also be added to a major depressive episode in **MDD**, which is likely to make diagnosis harder. Treatment data were still sparse in 2018.' } ] },
  { id: 'fstage', t: 'More episodes, harder illness', p: '102', b: [
    { p: 'On average, each further episode raises the risk of the next one. More episodes also go with longer and more severe later episodes, a lower threshold for new ones, and a higher long-term risk of **dementia**. This worsening is called **[[clinical progression]]**.' },
    { table: { stack: 1, cap: 'The three broad stages', head: ['Stage', 'Who'], rows: [ ['**I**', 'At risk: family history, plus some subsyndromal symptoms that predict bipolar disorder'], ['**II**', 'Fewer episodes, with very good functioning between them'], ['**III**', 'Recurrent episodes, with a decline in functioning and cognition'] ] } },
    { p: 'Staging is **not ready for clinical use**: patients differ too much, and it is not yet known whether a stage can guide prognosis or treatment. Its main lesson is to **recognize and treat early**.' } ] },
  { id: 'fmiss', t: 'Why the diagnosis is missed', p: '102–103', b: [
    { p: 'Correct diagnosis can take **up to 10 years** from the first symptoms, often after **one to four** other diagnoses. The delay means inadequate early treatment, more recurrence and poorer functioning.' },
    { table: { stack: 1, cap: 'The usual wrong labels', head: ['Diagnosis given', 'Why'], rows: [ ['**MDD** (most common)', 'Patients seek help when depressed. They may forget highs, or not see them as illness. Recall and insight are worst during acute depression'], ['**Psychotic disorder** (second)', 'It is the first diagnosis in as many as **30%**'] ] } },
    { p: 'The opposite also happens. **Borderline personality disorder, substance use disorder and ADHD** overlap with mania and hypomania, and can be wrongly labelled bipolar. They also often occur **with** it.' } ] },
  { id: 'fclue', t: 'Depressed now: bipolar or unipolar?', p: '102–103', link: ['#/dx', 'Tick the clues for a patient'], b: [
    { p: 'No single feature decides. These clues should make you ask harder about past highs.' },
    { table: { stack: 1, cap: 'Clues in a depressed patient (Table 6)', head: ['', 'Suggests bipolar', 'Suggests unipolar'], rows: [ ['**Sleep**', 'Sleeps more, naps in the day', 'Initial insomnia, less sleep'], ['**Appetite**', 'Eats more, gains weight', 'Eats less, loses weight'], ['**Activity**', 'Psychomotor retardation, or agitation', 'Normal or increased activity'], ['**Other symptoms**', 'Leaden paralysis, psychosis, pathological guilt, labile or irritable mood, racing thoughts', 'Somatic complaints'], ['**First depression**', '**Before 25**', 'After 25'], ['**Course**', '**5 or more** past episodes', 'Current episode longer than 6 months'], ['**Family history**', 'Bipolar disorder', 'No bipolar disorder'] ] } },
    { p: 'The text adds **postpartum** depression or psychosis, past **suicide attempts**, and manic symptoms or rapid cycling on an **antidepressant**. Ask about **mixed symptoms** too.' } ] },
  { id: 'fscr', t: 'Getting the diagnosis right', p: '103', b: [
    { ul: ['**Apply the diagnostic criteria strictly**. Do not rely on a gut feeling.', 'Take a careful history, including first-degree **relatives**. Ask about periods of more activity, irritability or changed behaviour.', 'Get **collateral** history from family or friends whenever you can.', 'Keep monitoring. **Mood charting** can reveal bipolarity over time, and seeing an episode unfold makes the diagnosis more certain.'] },
    { warn: 'The **[[MDQ]]** and similar self-reports are screening aids for **clinical** populations only. Sensitivity and specificity are poor, above all in the community or with much comorbidity, and people with borderline traits may screen positive. Do not use them to diagnose or to plan treatment.' } ] },
  { id: 'fmim', t: 'Comorbidity and mimics', p: '103–104', link: ['#/look', 'Compare the look-alikes'], b: [
    { p: 'Most often seen **with** bipolar disorder: substance use, impulse control, anxiety and personality disorders, particularly **cluster B**. Comorbidity makes the illness more complex and the diagnosis harder.' },
    { table: { stack: 1, cap: 'What separates the look-alikes (Table 7)', head: ['Condition', 'Key difference'], rows: [ ['**Depressive disorders**', 'Mania and hypomania were asked about and are absent'], ['**Medical condition**', 'Mood symptoms start or worsen along with the illness'], ['**Substance or medication**', 'The episode results from a drug, medication or toxin, in intoxication or withdrawal'], ['**Cyclothymic disorder**', 'Neither highs nor lows reach the threshold for an episode'], ['**Psychotic disorders**', 'Psychosis at times **without** prominent mood symptoms'], ['**Borderline** *', 'Fear of abandonment, long-standing instability. True euphoria and long well periods are extremely rare'], ['**Narcissistic** *', 'Early-onset grandiosity that is not tied to mood change'], ['**Antisocial** *', 'Early-onset violation of others’ rights, not only during mania'] ] } },
    { note: '* These personality disorders can also occur together with bipolar disorder.' } ] },
  { id: 'fsui', t: 'Suicide: how high is the risk?', p: '103', b: [
    { p: 'Suicide is a leading cause of death in bipolar disorder: about **6 to 7%** of identified patients die by suicide. Attempts are also more often fatal than in the general population.' },
    { table: { cap: 'In the past year, worldwide', head: ['Reported', 'Share of patients'], rows: [ ['Suicidal ideation', '43%'], ['A plan', '21%'], ['An attempt', '16%'] ] } },
    { p: '**High-risk times:** during and after a hospital stay. Of all suicides, **14%** are by inpatients. A further **26%** come in the first **6 weeks after leaving hospital**.' } ] },
  { id: 'fsuif', t: 'Suicide risk factors', p: '103, 105', link: ['#/why/f-sex', 'Attempts or deaths?'], b: [
    { p: 'The factors for attempts and for deaths are not the same.' },
    { table: { stack: 1, cap: 'Main factors (Table 8, shortened)', head: ['', 'Attempts', 'Deaths'], rows: [ ['**Sex**', 'Female', '**Male**'], ['**Age**', 'Younger. In older people, attempts are more lethal', 'Older: more deaths for each attempt'], ['**Current episode**', 'Depressive, mixed', 'Depressive, mixed, or manic with psychosis'], ['**Features**', 'Mixed or atypical features, anxiety, rapid cycling, more or worse episodes, suicidal ideation', 'Hopelessness, psychomotor agitation'], ['**Comorbidity**', 'Substance use, anxiety, eating or personality disorder (above all borderline or cluster B), smoking, obesity', 'Anxiety disorder'], ['**Family history**', 'Mood disorder, bipolar disorder, suicide', 'The same'], ['**Past attempt**', 'Yes', 'Yes'], ['**Life events**', 'Childhood abuse, early stress, relationship or work problems, bereavement, isolation', 'A stressor in the week before death'] ] } },
    { p: 'Attempts are also linked to being single, divorced or a single parent, early onset, and an illness that began with depression or is mostly depressive.' },
    { note: 'Source note: the text (p. 103) says only **male sex** and a **first-degree family history of suicide** were significantly linked to suicide deaths. Table 8 lists more factors for deaths than that.' } ] },
  { id: 'fsuit', t: 'Suicide: what to do', p: '103–104', b: [
    { ul: ['Assess suicide risk at **every** clinical contact.', 'Do **not** rely on a risk scale. Scales do not predict suicide accurately enough.', 'Look for risk factors you **can change**, and treat those.', '**Lithium** may help prevent attempts and deaths. **Anticonvulsants** may too, to a lesser extent. Data on antipsychotics and antidepressants are limited.', 'Weigh each drug’s benefit against its danger in overdose, because self-poisoning is the most common method in this group.'] },
    { p: 'The ISBD has tip sheets on suicide prevention for clinicians, patients and families. The link is on p. 103.' },
    { tip: 'Plan the first **6 weeks after discharge** before the patient leaves the ward. (The timing is the guideline’s; the advice to plan is the app’s reading.)' } ] },
  { id: 'fcdm', t: 'Long-term care', p: '104, 106', b: [
    { p: 'Bipolar disorder is chronic and relapsing, so care is long term and shared. After diagnosis, comorbidity and medical health have been dealt with, the first steps for **every** patient are **health education and medication**.' },
    { ul: ['**Team:** a psychiatrist and at least one other professional, typically a nurse. Include family or close friends whenever possible.', '**Primary care provider** for every patient. If a stable patient is discharged to primary care, mental health services keep supporting that provider.', '**Alliance and [[shared decision-making]]**, which improve adherence and outcomes.', '**Regular monitoring** of mood, sleep, cognition, functioning and quality of life. A daily mood diary can show early warning signs, although keeping it up can be a burden.'] },
    { p: 'Specialized teams that combine medication with psychoeducation do **better than standard community care**.' },
    { table: { stack: 1, cap: 'The chronic disease management model (Table 9)', head: ['Part', 'In practice'], rows: [ ['**Self-management support**', 'Help patients set goals, plan and solve problems'], ['**Decision support**', 'Use guidelines daily, and share them with patients'], ['**Community**', 'Link patients to good community programmes'], ['**Delivery system**', 'Defined team roles, regular follow-up, culturally suitable care, case management for complex patients'], ['**Information systems**', 'Reminders, care plans and shared information'], ['**Health system**', 'Measure outcomes and improve coordination'] ] } } ] },
  { id: 'fstig', t: 'Stigma', p: '104–105', b: [
    { p: 'Stigma can keep patients from seeking care or make them hide the illness. It lowers support, functioning and quality of life, and it affects families too. It can come from others, **including health care providers**, or from within (**[[self-stigma]]**).' },
    { p: 'Work on coping: self-esteem, empowerment and help-seeking. This can improve outcomes.' } ] },
  { id: 'fpsy', t: 'Psychosocial treatment: the line-up', p: '105, 107', b: [
    { p: 'Medication is the foundation. These treatments are **added** to it.' },
    { table: { stack: 1, cap: 'Table 10: line (level of evidence)', head: ['Treatment', 'Maintenance', 'Acute depression'], rows: [ ['**[[Psychoeducation]]**', '**First (2)**', 'Insufficient evidence'], ['[[CBT]]', 'Second (2)', 'Second (2)'], ['[[FFT]]', 'Second (2)', 'Second (2)'], ['[[IPSRT]]', 'Third (2)', 'Third (2)'], ['Peer support', 'Third (2)', 'Insufficient evidence'], ['Cognitive or functional remediation, DBT, caregiver interventions, MBCT, online', 'Insufficient evidence', 'Insufficient evidence'] ] } },
    { ul: ['**Acute mania:** no evidence, so no recommendation for any of them.', '**Maintenance:** psychoeducation for **all** patients and families, particularly at the start of the illness. Add others by need.'] },
    { note: 'Source note: Section 5 (p. 121) rates psychoeducation level 1 for maintenance, and Section 4 (p. 115) rates IPSRT level 3 for depression.' } ] },
  { id: 'fpe', t: 'Psychoeducation', p: '105–106', b: [
    { p: 'It teaches patients and families to spot early signs of relapse, manage stress, solve problems, handle stigma and denial, take medication reliably, and live healthily. The goal is a **personal plan to prevent relapse**.' },
    { ul: ['Regular sleep and wake times, regular exercise, and less alcohol, tobacco, drugs and caffeine.', 'It is thought to work better when it is **active**: practice, homework and checks of understanding.', 'Whatever the model, put alliance and empathy first, and keep monitoring symptoms.'] },
    { table: { stack: 1, cap: 'First-line formats for preventing relapse (level 2)', head: ['Format', 'Dose'], rows: [ ['**Barcelona program**, group', '**21 sessions** over 6 months'], ['**Life Goals**, group', 'Phase I: **6** weekly sessions'], ['**Individual**', 'At least **5** sessions'] ] } },
    { tip: 'Both group programmes are for patients who are **euthymic**. Psychoeducation has no significant evidence in acute mania or depression.' },
    { p: 'In a large trial, the 6-session Life Goals programme prevented relapse **as well as 20 sessions of individual CBT**, at far lower cost.' } ] },
  { id: 'ftalk', t: 'CBT, FFT and IPSRT', p: '106–107', link: ['#/why/f-pe', 'Why psychoeducation first?'], b: [
    { table: { stack: 1, cap: 'Side by side', head: ['', 'Focus and dose', 'What the evidence shows'], rows: [ ['**CBT**, second line', 'Usually a 6-month course of **20** one-to-one sessions. Boosters are common', 'Mixed. For maintenance, it suits patients with **fewer episodes** and milder illness'], ['**FFT**, second line', 'Communication and relationships in the family, above all where **[[expressed emotion]]** is high. **21** sessions over 9 months, with the family', 'Fewer new **depressive** episodes, but no effect on mania'], ['**IPSRT**, third line', 'Interpersonal therapy plus regular **social and sleep rhythms**. **24** individual sessions over 9 months', 'Limited. The first large trial showed no acute effect, but less relapse and better work functioning'] ] } },
    { p: 'In acute bipolar depression, one trial gave up to 30 sessions (average 14) of each. All three did better than a 3-session control, but medication changes, or simply having many more sessions, may explain part of the benefit.' },
    { p: 'None is recommended in **mania**, because there is no evidence.' } ] },
  { id: 'fpeer', t: 'Peer support and other approaches', p: '107–108', b: [
    { p: '**Peer support** (third line for maintenance) may reduce self-stigma and isolation. Be careful if peers are untrained or unsupported, discourage treatment, or promote substance use.' },
    { p: 'In the largest trial, 21 weekly sessions of peer support and of group psychoeducation gave a **similar time to relapse**. Psychoeducation was more acceptable, and worked better in patients with **fewer past episodes**.' },
    { p: '**No recommendation either way.** Some may help certain symptoms or functioning:' },
    { ul: ['**Caregiver interventions:** given to the family alone. They can improve the patient’s outcome.', '**DBT:** small studies suggest less depression and suicidality.', '**MBCT:** no effect on relapse, but fewer anxiety and depressive symptoms.', '**Functional remediation:** 21 group sessions over 6 months clearly improved **functioning** in a large RCT.', '**Computer-based cognitive remediation:** may improve cognition, but not functioning.', '**Online tools and apps:** acceptable and easy to use, but no clear benefit so far.'] } ] }
 ],
 hy: [
  ['Lifetime prevalence of the bipolar spectrum: **2.4%**. Subthreshold forms are the most common.', '100'],
  ['Average age at onset: about **25**. First mania **after 50**: look for an organic cause.', '100–101'],
  ['Patients have symptoms for about **half of their lives**, mostly **depressive**.', '101'],
  ['**Bipolar I** is defined by mania. **Bipolar II** has hypomania and full depressive episodes. **Cyclothymia** stays below both thresholds.', '101'],
  ['**Rapid cycling** and **seasonal pattern** describe the course. **Melancholic** and **atypical** features apply to depression only.', '102'],
  ['Correct diagnosis can take **up to 10 years**.', '102'],
  ['Most common misdiagnosis: **MDD**. Second: a **psychotic disorder**.', '102–103'],
  ['First depression **before 25**, **5 or more** episodes, atypical symptoms, psychosis and a family history suggest bipolar.', '103'],
  ['The **MDQ** is a screening aid. It does not make the diagnosis.', '103'],
  ['Psychosis **without prominent mood symptoms** points to a psychotic disorder.', '104'],
  ['In borderline personality disorder, **true euphoria** and **long well periods** are extremely rare.', '104'],
  ['About **6 to 7%** of identified patients die by suicide.', '103'],
  ['**26%** of suicides happen within **6 weeks of discharge**, and 14% during admission.', '103'],
  ['Women attempt more often. **Men** die more often.', '103, 105'],
  ['Do not use a **risk scale** to predict suicide. Target **modifiable** factors.', '103'],
  ['**Lithium** may help prevent suicide.', '104'],
  ['**Psychoeducation** is the only first-line psychosocial treatment, for **maintenance**.', '105, 107'],
  ['Acute depression: **CBT and FFT** are second line, and **IPSRT** is third.', '107'],
  ['No psychosocial treatment is recommended for **acute mania**.', '105']
 ],
 cards: [
  ['prev', 'What is the lifetime prevalence of bipolar spectrum disorders worldwide?', '2.4%: subthreshold 1.4%, bipolar I 0.6%, bipolar II 0.4%.', '100'],
  ['onset', 'What is the average age at onset?', 'About 25 years, most often in late adolescence or young adulthood.', '100'],
  ['early', 'What goes with an earlier age at onset?', 'Longer delay to treatment, more severe depression, and more anxiety and substance use.', '101'],
  ['late', 'A patient has a first manic episode at 56. What must you consider?', 'Organic mania. It can still be bipolar I, but investigate.', '101'],
  ['half', 'How much of their lives do patients spend with symptoms, and of which pole?', 'About half, mostly depressive.', '101'],
  ['young', 'Where does bipolar disorder rank as a cause of disability-adjusted life years at ages 10 to 24?', 'Sixth worldwide.', '101'],
  ['spect', 'What separates bipolar I, bipolar II and cyclothymic disorder?', 'Bipolar I: mania. Bipolar II: hypomania and full depressive episodes. Cyclothymic disorder: chronic symptoms that never meet criteria for either kind of episode.', '101'],
  ['nos', 'What replaced “bipolar disorder NOS” in DSM-5?', 'Two categories: other specified, and unspecified, bipolar and related disorder.', '101'],
  ['spdep', 'Which specifiers apply to depressive episodes only?', 'Melancholic and atypical features.', '102'],
  ['spcrs', 'Which specifiers describe the course of illness?', 'Rapid cycling and seasonal pattern.', '102'],
  ['prog', 'What does a higher number of past episodes predict?', 'More recurrence, longer and more severe episodes, a lower threshold for new ones, and a higher long-term risk of dementia.', '102'],
  ['stage', 'Name the three broad stages of bipolar disorder.', 'I: at risk. II: fewer episodes, functioning very well in between. III: recurrent episodes with decline in functioning and cognition.', '102'],
  ['stuse', 'Can staging guide treatment now?', 'No. Patients vary too much, and its value for prognosis and treatment is still unknown.', '102'],
  ['delay', 'How long can a correct diagnosis take?', 'Up to 10 years, often after one to four other diagnoses.', '102'],
  ['misdx', 'What are the two most common misdiagnoses?', 'MDD, then schizophrenia and other psychotic disorders (as many as 30% at first).', '102–103'],
  ['over', 'Which three conditions are often mistaken for bipolar disorder because symptoms overlap?', 'Borderline personality disorder, substance use disorder and ADHD.', '103'],
  ['clsl', 'In a depressed patient, which sleep and appetite pattern suggests bipolarity?', 'Sleeping more and eating more, or gaining weight.', '103'],
  ['clco', 'Which course features suggest bipolar depression?', 'First depression before 25, and five or more past episodes.', '103'],
  ['cluni', 'Which course features suggest unipolar depression?', 'First depression after 25, and a current episode longer than 6 months.', '103'],
  ['mdq', 'What is the MDQ for?', 'Screening in clinical populations, as an adjunct. Not for diagnosis or treatment planning.', '103'],
  ['mdqbpd', 'Who may screen positive on the MDQ without having bipolar disorder?', 'People with borderline traits, for example.', '103'],
  ['conf', 'What makes the diagnosis most certain?', 'Seeing episodes prospectively. Collateral history and mood charting also help.', '103'],
  ['lbpd', 'What separates borderline personality disorder from bipolar disorder?', 'Fear of abandonment, long-standing instability from early on, and almost no true euphoria or long well periods.', '104'],
  ['lpsy', 'What separates a psychotic disorder from psychotic bipolar disorder?', 'Periods of psychosis without prominent mood symptoms.', '104'],
  ['lnpd', 'How does narcissistic grandiosity differ from manic grandiosity?', 'It starts early and is not tied to a change in mood or functioning.', '104'],
  ['lmed', 'Name medical causes of a bipolar-like picture.', 'Traumatic brain injury, brain tumour, multiple sclerosis, stroke, Cushing’s disease and hyperthyroidism.', '104'],
  ['lsub', 'Which medications are named as causes of mood episodes?', 'Stimulants, steroids, L-dopa and antidepressants.', '104'],
  ['srate', 'What share of identified patients die by suicide?', 'About 6 to 7%.', '103'],
  ['syear', 'In the past year, how many patients report ideation, a plan or an attempt?', 'About 43%, 21% and 16%.', '103'],
  ['sdis', 'When around a hospital stay is suicide risk especially high?', 'During admission (14% of suicides) and in the 6 weeks after discharge (26%).', '103'],
  ['ssex', 'How does sex affect suicide attempts and deaths?', 'Women attempt more. Men die more.', '103, 105'],
  ['ssig', 'By the text, which two factors are significantly linked to suicide deaths?', 'Male sex and a first-degree family history of suicide.', '103'],
  ['sscale', 'Should a risk scale guide your suicide assessment?', 'No. It does not predict accurately enough. Focus on modifiable risk factors, at every contact.', '103'],
  ['srx', 'Which drugs may help prevent suicide in bipolar disorder?', 'Lithium, and to a lesser extent anticonvulsants.', '104'],
  ['cdm', 'Once basic clinical management is in place, what comes first for every patient?', 'Health education and medication.', '104'],
  ['team', 'Who should be on the care team?', 'The psychiatrist, at least one other professional (typically a nurse), a primary care provider, and family or friends when possible.', '104'],
  ['self', 'What is self-stigma, and what helps?', 'Stigma turned inward. Building self-esteem, empowerment and help-seeking can help.', '105'],
  ['pe1', 'Which psychosocial treatment is first line, and in which phase?', 'Psychoeducation, in maintenance.', '107'],
  ['pedose', 'How many sessions do the main psychoeducation formats use?', 'Barcelona: 21 over 6 months. Life Goals phase I: 6 weekly. Individual: at least 5.', '106'],
  ['pewhen', 'When should group psychoeducation be given?', 'When the patient is euthymic. It has no significant evidence in acute episodes.', '106'],
  ['pecbt', 'How did 6 sessions of group psychoeducation compare with 20 sessions of individual CBT?', 'Equal in preventing relapse, at far lower cost.', '106'],
  ['cbtw', 'Which patients does CBT suit in maintenance?', 'Those with fewer episodes and a less severe illness.', '106'],
  ['fftw', 'Which pole does FFT prevent?', 'Depression, not mania.', '107'],
  ['ips', 'What does IPSRT add to interpersonal therapy?', 'Regulation of social and sleep rhythms.', '107'],
  ['mania', 'Which psychosocial treatment is recommended for acute mania?', 'None. There is no evidence.', '105'],
  ['peer', 'What is the place of peer support?', 'Third line (level 2) in maintenance, as an add-on. Peers need training and support.', '107–108'],
  ['frm', 'What did functional remediation improve in a large RCT?', 'Functioning, compared with usual treatment. It has no line yet.', '107–108']
 ],
 quiz: [
  { id: 'q1', q: 'A 57-year-old man has his first manic episode. He has no psychiatric history. What fits the guideline best?', c: ['Late onset rules out bipolar disorder', 'Bipolar I is possible, but look for an organic cause', 'Diagnose cyclothymic disorder', 'No tests are needed if there is a family history'], a: 1, why: 'Mania can first appear after 50 in bipolar I, but organic mania must be considered and investigated.', w: ['Bipolar I can first show itself after 50.', '', 'A full manic episode is above the cyclothymic threshold.', 'Family history does not remove the need to investigate at this age.'], p: '101' },
  { id: 'q2', q: 'Which patient has cyclothymic disorder?', c: ['One manic episode, never depressed', 'Hypomanic episodes and major depressive episodes', 'Chronic highs and lows that never meet criteria for an episode', 'Four depressive episodes in the past year'], a: 2, why: 'Both poles stay below the threshold, and the course is chronic.', w: ['A manic episode points to bipolar I.', 'This is bipolar II.', '', 'Frequent episodes describe rapid cycling, if the illness is bipolar.'], p: '101, 104' },
  { id: 'q3', q: 'Which specifier applies to depressive episodes but not to manic ones?', c: ['Atypical features', 'Anxious distress', 'Catatonia', 'Psychotic features'], a: 0, why: 'Atypical and melancholic features apply to depressive episodes only.', w: ['', 'It applies to both poles.', 'It applies to both poles.', 'It applies to both poles.'], p: '102' },
  { id: 'q4', q: 'A 22-year-old woman is depressed for the sixth time. She sleeps 12 hours a day, eats more, and her father has bipolar I disorder. What should you do first?', c: ['Diagnose MDD, because she is depressed now', 'Diagnose bipolar disorder from these clues', 'Give the MDQ and treat by the score', 'Ask her and her family carefully about past highs'], a: 3, why: 'Early onset, many episodes, atypical symptoms and family history all suggest bipolarity. They call for a closer search, not a diagnosis.', w: ['The clues for bipolarity are strong, and MDD should follow only after highs are excluded.', 'Clues raise suspicion, but criteria make the diagnosis.', 'The MDQ is not for diagnosis or treatment planning.', ''], p: '102–103, 115' },
  { id: 'q5', q: 'What is the most common wrong diagnosis in people with bipolar disorder?', c: ['Schizophrenia', 'Major depressive disorder', 'Borderline personality disorder', 'ADHD'], a: 1, why: 'Patients usually seek help while depressed and may not report highs.', w: ['Psychotic disorders come second.', '', 'This is more often a source of over-diagnosis of bipolar disorder.', 'This is more often a source of over-diagnosis of bipolar disorder.'], p: '102–103' },
  { id: 'q6', q: 'A patient in the clinic screens positive on the MDQ. What does this mean?', c: ['Bipolar disorder is confirmed', 'Bipolar II is more likely than bipolar I', 'A mood stabilizer can be started', 'A more detailed assessment is needed'], a: 3, why: 'The MDQ flags patients for fuller assessment. It has poor sensitivity and specificity.', w: ['It cannot make the diagnosis.', 'It is not used to tell subtypes apart here.', 'It should not be used to plan treatment.', ''], p: '103' },
  { id: 'q7', q: 'A 28-year-old man had 4 weeks of delusions and hallucinations while his mood was steady. He has also had manic episodes. What does this suggest?', c: ['A psychotic disorder, such as schizoaffective disorder', 'Bipolar II disorder', 'Cyclothymic disorder', 'Narcissistic personality disorder'], a: 0, why: 'Psychosis without prominent mood symptoms is the key feature of the psychotic disorders in Table 7.', w: ['', 'He has had mania, and psychosis is not part of hypomania.', 'Full manic episodes exclude it.', 'It does not explain hallucinations.'], p: '104' },
  { id: 'q8', q: 'Which finding favours borderline personality disorder over bipolar disorder?', c: ['A week of euphoria with little need for sleep', 'Two years of good functioning between episodes', 'Lifelong unstable relationships with intense fear of abandonment', 'A father with bipolar disorder'], a: 2, why: 'True euphoria and long well periods are extremely rare in borderline personality disorder. Remember that both can be present.', w: ['True euphoria points toward bipolar disorder.', 'Prolonged well periods point toward bipolar disorder.', '', 'Family history points toward bipolar disorder.'], p: '104' },
  { id: 'q9', q: 'A patient with bipolar disorder is ready for discharge after a depressive episode. Which period needs the closest follow-up?', c: ['The sixth month', 'The first 6 weeks', 'The second year', 'Risk returns to baseline at discharge'], a: 1, why: 'About 26% of suicides happen within 6 weeks of discharge.', w: ['Risk is concentrated much earlier.', '', 'Risk is concentrated much earlier.', 'The period after discharge is one of particularly high risk.'], p: '103' },
  { id: 'q10', q: 'How should you use a suicide risk scale in bipolar disorder?', c: ['To decide who needs no further assessment', 'As the main basis for admission', 'Not as a predictor: assess clinically and target modifiable factors', 'Once a year is enough'], a: 2, why: 'Tools do not predict suicide well enough for clinical use. Assess at every contact.', w: ['A low score does not make a patient safe.', 'Scales are not accurate enough for this.', '', 'Risk should be assessed at every clinical contact.'], p: '103' },
  { id: 'q11', q: 'Which statement about sex and suicide in bipolar disorder is correct?', c: ['Women attempt more, and men die more', 'Men attempt more, and women die more', 'Women have higher rates of both', 'Men have higher rates of both'], a: 0, why: 'Female sex is linked to attempts, and male sex to deaths.', w: ['', 'This is reversed.', 'The death rate is higher in men.', 'Attempts are linked to female sex.'], p: '103, 105' },
  { id: 'q12', q: 'A patient has just recovered from a first manic episode. Which psychosocial treatment should be offered first?', c: ['DBT', 'IPSRT', 'Peer support alone', 'Psychoeducation'], a: 3, why: 'Psychoeducation is first line for maintenance. It is offered to all patients and families, particularly at illness onset.', w: ['There is insufficient evidence to give it a line.', 'Third line in maintenance.', 'Third line, and only as an add-on.', ''], p: '105, 107' },
  { id: 'q13', q: 'A patient is acutely manic. The team asks for CBT to treat the mania. What does the guideline say?', c: ['CBT is first line in mania', 'CBT is second line in mania', 'CBT is third line in mania', 'There is no evidence, so no recommendation'], a: 3, why: 'No psychosocial treatment has evidence in acute mania.', w: ['No psychosocial treatment has a line in mania.', 'CBT is second line in depression and maintenance, not in mania.', 'No psychosocial treatment has a line in mania.', ''], p: '105–106' },
  { id: 'q14', q: 'A 20-year-old lives in a critical, tense home and keeps relapsing into depression. Which add-on fits best?', c: ['Family-focused therapy', 'Computer-based cognitive remediation', 'A mood app alone', 'Mindfulness-based cognitive therapy'], a: 0, why: 'FFT targets families with high expressed emotion, and in trials it reduced depressive recurrence.', w: ['', 'It may improve cognition, not relapse.', 'Online tools have not shown clear benefit.', 'It did not reduce relapse in its RCT.'], p: '107–108' },
  { id: 'q15', q: 'Resources are limited. Which finding supports group psychoeducation over individual CBT for preventing relapse?', c: ['Psychoeducation also treats acute mania', 'Six sessions matched 20 sessions of CBT at far lower cost', 'CBT was harmful', 'CBT has no evidence at all'], a: 1, why: 'One large study found the 6-session Life Goals programme equivalent to 20 sessions of individual CBT.', w: ['It has no significant evidence in acute episodes.', '', 'The article reports no such finding.', 'CBT is second line with level 2 evidence.'], p: '106' },
  { id: 'q16', q: 'What is the main clinical lesson of staging models today?', c: ['Choose the drug by stage', 'Tell each patient their prognosis from the stage', 'Recognize and treat bipolar disorder early', 'Stage III patients do not respond to treatment'], a: 2, why: 'Staging is not ready for clinical use, but it shows why early identification matters.', w: ['Its ability to guide treatment is still unknown.', 'Its ability to guide prognosis is still unknown.', '', 'The article does not say this.'], p: '102' }
 ],
 glossary: [
  ['Clinical progression', 'Worsening of the illness as episodes add up. Its biological basis is called neuroprogression.', '102'],
  ['Staging', 'Placing patients along the course of illness, from at risk (I) to recurrent episodes with decline (III). Not yet for clinical use.', '102'],
  ['MDQ', 'Mood Disorders Questionnaire: a self-report screen for past mania or hypomania. It flags patients for fuller assessment.', '103'],
  ['Subthreshold bipolar disorder', 'Bipolar symptoms that fall short of the criteria for bipolar I or II. The most common form in the world survey.', '100'],
  ['Expressed emotion', 'Criticism, hostility and over-involvement in a family. (The article uses the term without defining it.)', '107'],
  ['Self-stigma', 'Negative beliefs about mental illness that a patient turns on himself or herself.', '105'],
  ['Shared decision-making', 'Clinician and patient choose treatment together.', '104'],
  ['Functional remediation', 'A group programme to improve daily functioning: 21 sessions over 6 months in the main trial.', '108'],
  ['DBT', 'Dialectical behavioural therapy. Includes training in distress tolerance. Insufficient evidence for a line in bipolar disorder.', '107–108'],
  ['MBCT', 'Mindfulness-based cognitive therapy. Insufficient evidence for a line; it may help anxiety.', '107–108'],
  ['Collateral history', 'Information from family, friends or others who know the patient.', '103']
 ]
});
