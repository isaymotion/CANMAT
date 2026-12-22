/* Perinatal 2024 guideline, Questions 1 to 5. Paraphrased from Vigod, Frey et al., Can J Psychiatry 2025;70(6):429-489.
   Section ids are p1 to p10. Journal page = page of the online-first PDF + 428. Shared lists name their guideline (CM.from).
   Levels in Tables 5 to 9 are printed as symbols and were read from the page images. */
CM.section({ g: 'per', id: 'p1',
 read: [
  { id: 'c1how', t: 'What this guideline covers', p: '431–434', b: [
    { p: 'This is CANMAT’s first guideline only about mental health in **pregnancy and the first year after birth**. It covers depression, anxiety, OCD, PTSD, bipolar disorder and postpartum psychosis, together called **[[PMADs]]**. It is written for everyone who sees these patients, not only psychiatrists.' },
    { p: 'It has ten questions, in the order a patient meets them: finding cases, organizing care, non-drug care, medication, neuromodulation, complementary care, emergencies, and the other parent.' },
    { table: { cap: 'Lines of treatment', head: ['Line', 'What it takes'], rows: [ ['**First**', 'Level 1 or 2, plus clinical support'], ['**Second**', 'Level 3 or better, plus clinical support'], ['**Third**', 'Level 4 or better, plus clinical support'], ['**Not recommended**', 'Level 1 or 2 evidence that it does not work, **or safety concerns**, plus clinical support'] ] } },
    { warn: 'There are **no** randomized trials of medication in pregnancy, and few after birth. So for medicines, the authors combine proof from **other adults** with perinatal safety data. A drug can be first line with only level 4 evidence in pregnancy.' },
    { note: 'The article prints green circles for “works”, red squares for “does not work”, and blue circles for the strength of the **safety** evidence. A blue circle does not say that a drug is safe.' } ] },
  { id: 'c1common', t: 'How common, and what is at stake', p: '434–435', b: [
    { table: { cap: 'How often it happens', head: ['Condition', 'Figure'], rows: [ ['Depression, any time in the perinatal period', '6.5 to 12.9%'], ['Postpartum depressive symptoms / full episode', 'up to 19% / 7%'], ['Clinically significant anxiety symptoms', 'up to 20%'], ['[[Fear of childbirth]]', 'up to 14%'], ['OCD', 'about 2%'], ['PTSD', 'about 3% in pregnancy, 4% after birth'], ['Postpartum psychosis', '1 to 2 in 1,000 births'] ] } },
    { p: 'Bipolar disorder has the **highest postpartum relapse rate** of any mental disorder: 30 to 50%, and up to **66%** in people who took no medication in pregnancy. Most relapses are depressive without psychosis, but as many as **1 in 6** are psychosis, mania or episodes severe enough for admission.' },
    { p: 'Untreated illness matters for the pregnancy and the child: preterm birth, low birth weight, less breastfeeding, and more physical, cognitive and emotional problems later.' },
    { tip: 'Not treating is also an exposure. Weigh it against the risks of a medicine.' } ] },
  { id: 'c1risk', t: 'Who is at risk', p: '434–435', b: [
    { p: 'The strongest risk factors are a **past history** of the same condition, and symptoms that are untreated or undertreated before or during pregnancy.' },
    { table: { stack: 1, cap: 'Risk factors (Table 4, shortened)', head: ['Type', 'Ask about'], rows: [ ['**Mental and physical health**', 'Past perinatal or other mental illness, premenstrual disorders or symptoms on the contraceptive pill, family history (above all a mother or sister), chronic illness'], ['**Pregnancy and birth**', 'Unintended pregnancy, first birth, twins, complications, past loss, poor sleep, breastfeeding problems'], ['**Social**', 'Adolescence or age over 40, poverty, recent stress, little support, conflict with the partner, violence'] ] } } ] },
  { id: 'c1assess', t: 'The first assessment', p: '435–436', b: [
    { p: 'Take a full psychiatric history, and add what is special to this period: past pregnancies and losses, how this pregnancy and birth went, feeding, sleep, who helps at home, and what happened when past treatment was **stopped**. Ask about partner violence and the co-parent’s mental health.' },
    { ul: ['**Safety:** thoughts of self-harm, and thoughts of harming the baby or others.', '**Blood tests:** TSH, and CBC or ferritin, to look for thyroid disease and iron deficiency.', '**EEG or brain imaging:** only if you suspect seizures, brain injury, encephalitis or another serious medical cause.', '**Past trauma:** ask gently. Examinations, labour pain and loss of control can bring it back.'] },
    { tip: '[[Trauma-informed care]] means giving choice, control and safety at every step. It is not the same as treating PTSD.' } ] },
  { id: 'c1dx', t: 'Blues, pinks or a disorder?', p: '436–437', b: [
    { table: { stack: 1, cap: 'Early mood changes after birth', head: ['', 'What you see', 'What you do'], rows: [ ['**[[Baby blues]]**', '40 to 80% of people. Mild sadness, tears, mood swings, worry, poor sleep', 'Usually goes away by itself within a few weeks. Follow until it does'], ['**[[Baby pinks]]**', 'Mild elation, irritability, energy, talkativeness in the first 2 weeks', 'Usually goes away by itself. Follow until it does'], ['**Disorder**', 'Persistent, severe or impairing symptoms', 'Full assessment and treatment'] ] } },
    { p: 'Follow blues and pinks closely, because some studies link both to a higher risk of depression at 6 to 8 weeks (level 4 advice).' },
    { p: 'DSM-5-TR’s “peripartum onset” means onset in pregnancy or within **4 weeks** of birth, and it exists only for depression and bipolar episodes. Clinicians usually count onset **up to 1 year** after birth. The risk of postpartum depression is usually highest in the first 6 months (p. 434).' },
    { ul: ['**Depression:** guilt and rumination about being a bad parent.', '**Anxiety:** worry about the baby’s health and about coping.', '**In all of these, and in OCD:** unwanted thoughts or images of harm to the baby, often with checking, reassurance seeking or avoidance. In OCD, obsessions or compulsions dominate.', '**[[CB-PTSD]]:** PTSD symptoms about the birth itself, even when nothing went wrong medically.'] } ] },
  { id: 'c1sev', t: 'Severity decides where to start', p: '437–438, 447', b: [
    { table: { stack: 1, cap: 'Severity and first treatment (Figure 1, shortened)', head: ['', 'Mild', 'Moderate', 'Severe'], rows: [ ['**[[EPDS]]**', '10–12', '13–18', '19 or more, or item 10 above 0'], ['**PHQ-9**', '5–9', '10–14', '15 or more, or item 9 above 0'], ['**GAD-7**', '5–9', '10–14', '15 or more'], ['**Function**', 'Some interference', 'Basic functions kept', 'Needs help with basic functions'], ['**Usual start**', 'Lifestyle, support or complementary care', 'Psychotherapy', 'Medication or other somatic treatment'], ['**Where**', 'Community, primary care', 'Primary and specialist care', 'Specialist care'] ] } },
    { p: 'Treatments for milder illness can be added to those for more severe illness.' },
    { ul: ['**Mild:** psychotherapy if lifestyle, support or complementary care is not possible.', '**Moderate:** medication if the patient prefers it, cannot get therapy, has bipolar disorder or psychosis, or is at high risk of worsening or relapse.'] },
    { warn: 'Any answer above 0 on the self-harm item needs a full risk assessment, whatever the total score. Bipolar disorder and postpartum psychosis need medication at **any** severity.' } ] },
  { id: 'c1plan', t: 'Before, during and after pregnancy', p: '437', b: [
    { ul: ['**Before:** aim for a stable mood before conception, and discuss options early.', '**Goals:** remission, no relapse, treated comorbidity, and the least risk to the baby.', '**Monitor** with the same scale: every 1 to 3 weeks while symptomatic, then every 6 to 8 weeks once well (level 4).', '**Involve** the partner if the patient agrees, and social services for food, housing, money or violence.'] } ] },
  { id: 'c1screen', t: 'Finding cases', p: '437–439', b: [
    { p: 'For depression, use the **EPDS** first. A cut-off of **11 or more** gives the best accuracy (level 3).' },
    { table: { stack: 1, cap: 'Screening tools', head: ['Tool', 'Cut-off', 'Note'], rows: [ ['**EPDS**', '11 or more', 'Preferred. Translated into 60 languages'], ['**PHQ-9**', '10 or more', 'Similar accuracy, if easier to use'], ['**PHQ-2, Whooley**', 'n/a', 'Short, but more false positives'], ['**GAD-7**', '7 may suit pregnancy', 'One study. The usual cut-off is 10'], ['**[[MDQ]]**', '7 or more, without the extra questions', 'Past or present mania. Over 90% negative predictive value, but only half of positives have bipolar disorder'], ['**[[Highs]]**', '8 or more', 'Made for mania and hypomania after birth. Use at 1 and 6 weeks'] ] } },
    { warn: 'Ask about past mania or hypomania before you treat depression. It can change the whole plan.' },
    { p: 'A score never makes the diagnosis. A patient below the cut-off may still need care.' } ] },
  { id: 'c1routine', t: 'Should everyone be screened?', p: '439–440', b: [
    { p: '**CANMAT: yes, for depression.** Questionnaires improve detection, treatment and outcomes (level 2). The US task force agrees. The Canadian Task Force advised **against** routine questionnaires, because of false positives and cost.' },
    { p: 'When: for example once every trimester, at the postpartum check, and in family and child health visits up to **12 months** (level 4). For other disorders there is no proof yet that routine questionnaires help.' },
    { p: 'Cut-offs may not transfer. **Lower cut-offs** may suit South and East Asian populations. Stigma, fear of losing the child and disability can all keep patients silent, so ask in person too.' } ] }
 ],
 hy: [
  ['Lines for medicines rest on trials in **other adults** plus perinatal safety data, because there are **no randomized trials of medication in pregnancy**.', '433–434'],
  ['The strongest risk factors are a **past history** of the same disorder and **untreated symptoms** before or during pregnancy.', '434'],
  ['Bipolar disorder has the **highest postpartum relapse** of any mental disorder, up to **66%** without medication in pregnancy.', '434'],
  ['**Baby blues** affect **40 to 80%**, are mild and settle within a few weeks.', '436'],
  ['DSM-5-TR “peripartum onset” is limited to **4 weeks** after birth. Clinicians use **1 year**.', '436'],
  ['EPDS: **11 or more** suggests depression. Severe is **19 or more, or any score above 0 on item 10**.', '438'],
  ['Mild: **lifestyle and support**. Moderate: **psychotherapy**. Severe: **medication or ECT**.', '437–438'],
  ['Bipolar disorder and postpartum psychosis need **medication at any severity**.', '437, 447'],
  ['MDQ: **7 or more**, leaving out the extra questions. Good at **ruling out** bipolar disorder.', '439'],
  ['CANMAT supports **routine questionnaires for perinatal depression**. The Canadian Task Force does not.', '439']
 ],
 cards: [
  ['scope', 'Which conditions does the perinatal guideline cover?', 'Depression, anxiety disorders, OCD, PTSD, bipolar disorder and postpartum psychosis, from pregnancy to 1 year after birth.', '431'],
  ['why4', 'How can a drug be first line in pregnancy with level 4 evidence there?', 'Its efficacy is proven in other adults (level 1 or 2), and its perinatal safety data are reassuring.', '433–434'],
  ['blue', 'What does a blue circle mean in the article?', 'The strength of the safety evidence. It does not say whether the drug is safe.', '433'],
  ['ppd', 'How common is a major depressive episode after birth?', 'About 7%. Significant depressive symptoms: up to 19%.', '434'],
  ['bdr', 'Postpartum relapse in bipolar disorder without medication in pregnancy?', 'Up to 66%.', '434'],
  ['pps', 'How common is postpartum psychosis?', '1 to 2 in 1,000 births, and more common with bipolar disorder or a past episode.', '434'],
  ['risk', 'Strongest risk factors for a perinatal disorder?', 'A past history of that disorder, and untreated or undertreated symptoms before or during pregnancy.', '434'],
  ['labs', 'Which blood tests help in the first assessment?', 'TSH, and CBC or ferritin.', '436'],
  ['blues', 'How do you recognize baby blues?', 'Mild tears, mood swings and worry soon after birth, in 40 to 80%. They settle within a few weeks.', '436'],
  ['pinks', 'What are baby pinks?', 'Mild elation, energy and talkativeness in the first 2 weeks after birth, without impairment.', '436'],
  ['dsm', 'DSM-5-TR peripartum onset: until when?', 'Within 4 weeks after birth. Clinicians usually count up to 1 year.', '436'],
  ['epds', 'EPDS cut-off for depression?', '11 or more.', '438'],
  ['sev', 'EPDS bands: mild, moderate, severe?', '10–12, 13–18, and 19 or more (or any score above 0 on item 10).', '438'],
  ['start', 'Where do you start in mild, moderate and severe illness?', 'Mild: lifestyle, support or complementary care. Moderate: psychotherapy. Severe: medication or another somatic treatment.', '437–438'],
  ['mdq', 'MDQ in perinatal patients: cut-off, and what is it good for?', '7 or more, without the supplementary questions. It rules out bipolar disorder well, but half of positives are false.', '439'],
  ['highs', 'What is the Highs?', 'A 7-item scale for hypomania and mania after birth. Cut-off 8, best at 1 and 6 weeks.', '439'],
  ['mon', 'How often do you repeat a rating scale?', 'Every 1 to 3 weeks while symptomatic, every 6 to 8 weeks after remission.', '437'],
  ['rout', 'Does CANMAT support routine questionnaires for perinatal depression?', 'Yes, on level 2 evidence. The Canadian Task Force recommended against it.', '439']
 ],
 quiz: [
  { id: 'q1', q: 'Four days after birth, Joy cries easily and feels anxious. She sleeps when the baby sleeps, feeds him well and enjoys him. What do you do?', c: ['Start sertraline', 'Explain, support, and follow until it settles', 'Refer for ECT', 'Tell her it is nothing and discharge her'], a: 1, why: 'These are baby blues: mild, early and self-limiting. CANMAT still advises follow-up until they resolve.', w: ['Mild symptoms without impairment do not need medication.', '', 'There is no severe illness.', 'Blues can precede depression, so follow-up matters.'], p: '436' },
  { id: 'q2', q: 'A pregnant patient scores 9 in total on the EPDS, but 2 on item 10. What is right?', c: ['No action, because the total is low', 'Repeat it next trimester', 'Do a full suicide risk assessment now', 'Diagnose severe depression from the score'], a: 2, why: 'Any score above 0 on the self-harm item needs a full risk assessment, whatever the total.', w: ['The item matters more than the total here.', 'Too late.', '', 'Scores do not make a diagnosis.'], p: '438–439' },
  { id: 'q3', q: 'A patient in the postpartum clinic screens positive on the MDQ. What does this mean?', c: ['She has bipolar disorder', 'She needs a diagnostic assessment, since about half of positives do not have it', 'She has postpartum psychosis', 'The result can be ignored after birth'], a: 1, why: 'The MDQ is strong at ruling bipolar disorder out, not at ruling it in.', w: ['Only about 50% of positives do.', '', 'The MDQ does not test for psychosis.', 'It has been studied in perinatal patients.'], p: '439' },
  { id: 'q4', q: 'A woman at 20 weeks has moderate depression, no past highs and access to a therapist. She has no strong preference. What is the usual first step?', c: ['Psychotherapy', 'ECT', 'Two antidepressants', 'Wait until after birth'], a: 0, why: 'For moderate illness, psychotherapy is the usual starting point. Lifestyle and support can be added.', w: ['', 'ECT is for very severe or urgent illness.', 'One medicine is preferred when medicines are needed.', 'Untreated depression harms parent and child.'], p: '434, 437–438, 453' },
  { id: 'q5', q: 'A colleague says that depression starting 4 months after birth cannot be called perinatal. What is the best reply?', c: ['Correct, DSM-5-TR says 4 weeks', 'Clinicians usually count onset up to 1 year after birth', 'Only if she breastfeeds', 'Only if it is psychotic'], a: 1, why: 'The DSM-5-TR specifier stops at 4 weeks, but this guideline and most clinicians use the first year.', w: ['That is the specifier, not the clinical definition.', '', 'Feeding does not define it.', 'Psychosis does not define it.'], p: '434, 436' },
  { id: 'q6', q: 'Why is citalopram first line for depression in pregnancy although its evidence there is level 4?', c: ['Trials in pregnancy are large', 'It is proven in other adults and its safety data are reassuring', 'It is the cheapest', 'Level 4 is the highest level'], a: 1, why: 'For medicines, the line combines efficacy outside pregnancy with perinatal safety.', w: ['There are no randomized trials in pregnancy.', '', 'Cost is not the reason given.', 'Level 1 is the highest.'], p: '433–434, 453–454' }
 ],
 glossary: [
  ['PMADs', 'Perinatal mood, anxiety and related disorders: depression, bipolar, anxiety disorders, OCD and PTSD in pregnancy or up to 1 year after birth.', '431'],
  ['Baby blues', 'Mild tearfulness, mood swings and anxiety soon after birth. Settles within a few weeks.', '436'],
  ['Baby pinks', 'Mild elation, energy and talkativeness within 2 weeks of birth, without impairment. Settles by itself.', '436'],
  ['Fear of childbirth', 'Intense fear of pregnancy or birth, such as fear of pain, loss of control or death. Also called tokophobia.', '436'],
  ['CB-PTSD', 'Childbirth-related PTSD: symptoms that centre on a traumatic birth and its reminders.', '431, 436'],
  ['EPDS', 'Edinburgh Postnatal Depression Scale, a 10-item questionnaire. CANMAT’s preferred tool for perinatal depression.', '438'],
  ['Highs', 'A 7-item questionnaire made for manic and hypomanic symptoms after birth.', '439'],
  ['Trauma-informed care', 'Care that recognizes how common trauma is and gives safety, choice and collaboration at every step.', '435']
 ]
});

CM.section({ g: 'per', id: 'p2',
 read: [
  { id: 'c2bar', t: 'Why patients do not get care', p: '440', b: [
    { ul: ['**In the patient:** shame, guilt, exhaustion, and fear of losing the child.', '**In knowledge:** not knowing that symptoms can be treated, or thinking that medicine is the only option.', '**Practical:** money, childcare, transport, time and internet.', '**In the system:** few specialized services, above all outside cities, and no clear pathway.'] },
    { p: 'Adolescents, migrants, Indigenous and racialized people, disabled people and sexual and gender minorities meet more of these barriers. In racial and ethnic minority groups, culturally adapted care can improve adherence and outcomes.' },
    { tip: 'Ask what stands in the way: “Who can watch the baby during your visits?”' } ] },
  { id: 'c2mod', t: 'Three models of care', p: '441', b: [
    { table: { stack: 1, cap: 'Care models (Table 5)', head: ['Model', 'Line and level', 'How it works'], rows: [ ['**[[Collaborative care]]**', 'First line, level 2', 'A team in primary or obstetric care finds, assesses, treats and follows every patient. A trained coordinator tracks symptoms, and a psychiatrist advises'], ['**[[Stepped care]]**', 'Second line, level 3', 'Start with the least intensive treatment that works for this severity, and step up if needed'], ['**[[Staged care]]**', 'Third line, level 4', 'Match the patient to a treatment by severity from the beginning'] ] } },
    { p: 'Collaborative care helps depression and anxiety in some, but not all, trials. There is little research on care models for bipolar disorder, PTSD or OCD.' } ] },
  { id: 'c2who', t: 'Who gives care, and where', p: '441–442', b: [
    { ul: ['**[[Task-sharing]]:** trained nurses, midwives and peers can deliver brief therapy.', '**Virtual care:** works about as well as in person for depression and anxiety (level 2).', '**Psychiatrist:** for complex, severe, high-risk or non-responding illness.', '**Day programmes:** for more severe illness (level 4).', '**[[Mother–baby unit]]:** admits both together. It helps the mother, the bond and the child (level 4), and is not available in Canada.', '**Patient navigation:** someone helps the patient reach the right service (level 4).'] } ] }
 ],
 hy: [
  ['**Collaborative care** is the only **first-line** care model (level 2).', '441'],
  ['**Stepped** care starts low and moves up. **Staged** care matches severity from the start.', '441'],
  ['**Virtual** care works about as well as in-person care for perinatal depression and anxiety (level 2).', '441–442'],
  ['Fear of **losing the child** keeps some patients from telling you their symptoms.', '440'],
  ['A **mother–baby unit** treats severe illness without separating mother and child (level 4).', '442']
 ],
 cards: [
  ['col', 'Which care model is first line for perinatal mental health?', 'Collaborative care (level 2).', '441'],
  ['stp', 'Stepped versus staged care?', 'Stepped: start with the least intensive option, then step up. Staged: match treatment to severity from the start.', '441'],
  ['bar', 'Name four barriers to perinatal mental health care.', 'Stigma, fear of losing the child, cost or childcare, and lack of services or pathways.', '440'],
  ['vir', 'Is virtual care as good as in-person care?', 'Its effect is comparable for perinatal depression and anxiety (level 2).', '441–442'],
  ['mbu', 'What does a mother–baby unit do?', 'It admits mother and baby together during severe illness, to treat her and protect the bond (level 4).', '442'],
  ['nav', 'What is patient navigation?', 'Someone helps the patient find and reach the right service (level 4).', '442']
 ],
 quiz: [
  { id: 'q1', q: 'An obstetric clinic wants the care model with the best support. Which is it?', c: ['Staged care', 'Collaborative care', 'Referral letters when needed', 'Stepped care'], a: 1, why: 'Collaborative care is first line with level 2 evidence.', w: ['Third line, level 4.', '', 'Unsystematic referral is thought to contribute to low treatment rates.', 'Second line, level 3.'], p: '441' },
  { id: 'q2', q: 'In a programme, every patient starts with peer support and moves to CBT only if she does not improve. What is this?', c: ['Staged care', 'A mother–baby unit', 'Stepped care', 'Patient navigation'], a: 2, why: 'Starting low and moving up by response is stepped care.', w: ['Staged care assigns treatment by severity at the start.', 'That is an inpatient unit.', '', 'Navigation connects patients to services.'], p: '441' },
  { id: 'q3', q: 'A mother with mild anxiety lives far away and has no childcare. She asks about video sessions. What do you say?', c: ['They work about as well as visits', 'They are not recommended', 'They only suit bipolar disorder', 'They replace the diagnosis'], a: 0, why: 'Virtual care has comparable effect for perinatal depression and anxiety, and removes barriers.', w: ['', 'They have level 2 support.', 'The evidence is in depression and anxiety.', 'Assessment is still needed.'], p: '441–442' }
 ],
 glossary: [
  ['Collaborative care', 'Mental health care built into primary or obstetric care, with a trained coordinator, regular follow-up and an advising psychiatrist.', '441'],
  ['Stepped care', 'Begin with the least intensive effective treatment and step up if the response is poor.', '441'],
  ['Staged care', 'Match patients to treatment by severity from the beginning.', '441'],
  ['Task-sharing', 'Moving some tasks, such as brief therapy, to trained people who are not specialists.', '441'],
  ['Mother–baby unit', 'An inpatient unit that admits a mother with severe mental illness together with her baby.', '442']
 ]
});

CM.section({ g: 'per', id: 'p3',
 read: [
  { id: 'c3ex', t: 'Exercise', p: '442–443', link: ['#/map/plife', 'Open the table'], b: [
    { ul: ['**Prevents depressive symptoms:** first line, level 2. The benefit is greatest with at least **moderate** intensity for more than **150 minutes a week**.', '**Treats depressive symptoms:** first line, level 2. Even walking helps.', '**Prevents and treats anxiety symptoms** (data from pregnancy): second line, level 3.'] },
    { p: 'Most studies measured symptoms, not diagnosed disorders. Fit the plan to the pregnancy, the recovery after birth, childcare and money. Ask about eating disorders and injuries, and have exercise supervised.' } ] },
  { id: 'c3sleep', t: 'Sleep', p: '442–443', b: [
    { p: 'Broken sleep raises the risk of relapse, above all in **bipolar disorder**. **[[Sleep protection]]** is third line to prevent depressive symptoms, and to treat depressive or anxiety symptoms (level 4), and it is highly recommended in bipolar disorder.' },
    { ul: ['Let another adult give a **night feed** with pumped milk or formula, so that the mother gets one long stretch of sleep.', 'Treat insomnia. **CBT-I** works in pregnancy (level 1), with early evidence in postpartum depression (level 4).'] },
    { warn: 'General sleep education, and training the baby to sleep, do **not** seem to prevent postpartum depression in non-clinical populations (level 2 negative). Infant sleep training can still help the child’s sleep and the mother’s sleep quality.' } ] },
  { id: 'c3light', t: 'Light and diet', p: '442–443', b: [
    { ul: ['**Bright light therapy:** first line for **postpartum** depressive symptoms (level 2). In the 3 trials in pregnancy, the effect was not significant.', '**Diet:** studies are too weak for advice.'] } ] }
 ],
 hy: [
  ['**Exercise** is first line to prevent and treat **depressive** symptoms (level 2), second line for **anxiety** (level 3).', '443'],
  ['Best prevention: at least **moderate** exercise for more than **150 minutes a week**.', '442'],
  ['**Bright light** is first line **after birth**, not in pregnancy.', '442–443'],
  ['**CBT-I** for insomnia in pregnancy has **level 1** evidence.', '442–443'],
  ['**Sleep protection** is essential in **bipolar disorder** and postpartum psychosis.', '443'],
  ['In non-clinical populations, sleep education and infant sleep training do **not** seem to prevent postpartum depression.', '442–443']
 ],
 cards: [
  ['exd', 'Exercise for perinatal depressive symptoms: line and level?', 'First line, level 2, for prevention and treatment.', '443'],
  ['exa', 'Exercise for perinatal anxiety symptoms: line and level?', 'Second line, level 3.', '443'],
  ['min', 'How much exercise best prevents perinatal depressive symptoms?', 'At least moderate intensity, more than 150 minutes a week.', '442'],
  ['blt', 'When is bright light therapy first line?', 'For postpartum depressive symptoms (level 2). The effect was not significant in pregnancy.', '442–443'],
  ['slp', 'Give one practical way to protect sleep.', 'Another adult gives a night feed with pumped milk or formula.', '442–443'],
  ['cbti', 'Evidence for CBT-I in pregnancy?', 'Level 1. It improves sleep, insomnia, depressive and anxiety symptoms.', '442–443'],
  ['inf', 'Does infant sleep training prevent postpartum depression?', 'It does not seem to, in non-clinical populations (level 2 negative). It can help the child’s and mother’s sleep.', '442–443']
 ],
 quiz: [
  { id: 'q1', q: 'A mother has mild depressive symptoms 3 months after birth. She wants a treatment without medicine or therapy. Which option is first line?', c: ['Omega-3', 'Bright light therapy', 'Sleep education', 'A special diet'], a: 1, why: 'Bright light is first line for postpartum depressive symptoms, as is exercise.', w: ['Mixed evidence, so no recommendation.', '', 'It does not prevent postpartum depression in the general population.', 'Studies are too weak for advice.'], p: '442–443, 465' },
  { id: 'q2', q: 'Lea has bipolar disorder and is about to give birth. Which plan matters most for sleep?', c: ['Wake for every feed', 'Another adult covers a night feed', 'No plan is needed', 'Train the newborn to sleep alone'], a: 1, why: 'Sleep loss can trigger relapse. Protecting a long stretch of sleep is highly recommended in bipolar disorder.', w: ['This breaks sleep most.', '', 'Sleep loss is a known trigger.', 'This does not prevent illness.'], p: '442–443' },
  { id: 'q3', q: 'A pregnant woman has depression and insomnia. Which sleep treatment has level 1 evidence in pregnancy?', c: ['CBT-I', 'Zolpidem every night', 'Sleep education leaflets', 'Bright light therapy'], a: 0, why: 'CBT-I improves insomnia, sleep quality, depression and anxiety in pregnancy.', w: ['', 'Hypnotics are for short-term use only.', 'Education alone did not prevent depression.', 'Its effect was not significant in pregnancy, and it treats depression.'], p: '442–443, 452' }
 ],
 glossary: [ ['Sleep protection', 'Steps that give the mother longer unbroken sleep, from sharing night feeds to treating insomnia.', '442–443'] ]
});

CM.section({ g: 'per', id: 'p4',
 read: [
  { id: 'c4peer', t: 'Peer support', p: '443–444', link: ['#/map/psoc', 'Open the table'], b: [
    { p: 'Feeling unsupported is a strong risk factor. Strengthen the help of family and friends in everyone (level 4). **Trained [[peer support]]** has the best evidence.' },
    { ul: ['**Treats depressive symptoms:** first line, level 1.', '**Prevents depression** in people at risk or with early symptoms: first line, level 2.', '**Treats anxiety symptoms:** second line, level 3.', '**Bipolar disorder:** may be added to medication (level 4).'] },
    { p: 'It works in person, by phone or online, alone or in groups. At least **once a week** seems best, and under 3 months works as well as longer.' } ] },
  { id: 'c4co', t: 'Co-parenting programmes', p: '444', b: [
    { p: 'These teach both parents to share roles and work as a team. After birth they **prevent** depressive symptoms (second line, level 2) and anxiety symptoms (third line, level 3).' } ] },
  { id: 'c4not', t: 'What does not help, and two exceptions', p: '444', b: [
    { ul: ['**Structured psychoeducation programmes:** not recommended to prevent or treat depression or anxiety (level 2 negative). Exception: co-parenting programmes, above.', '**Home visits with unstructured support:** not recommended (level 2 negative for depression, level 3 negative for anxiety).'] },
    { tip: 'The exception among home visits is **[[listening visits]]**: about 4 to 6 structured home visits by a trained visitor who listens and helps solve problems. Second line for postpartum depressive symptoms (level 2).' },
    { note: 'Teaching patients about their illness is still part of good care. It is most of the packaged programmes that did not change symptoms.' } ] }
 ],
 hy: [
  ['**Trained peer support** is first line for perinatal depressive symptoms (level **1**).', '443–444'],
  ['Peer support: at least **once a week**. Under 3 months works as well as longer.', '443'],
  ['**Co-parenting** programmes prevent postpartum depressive symptoms (second line, level 2).', '444'],
  ['**Psychoeducation programmes** (other than co-parenting) and **unstructured home visits** are **not recommended**.', '444'],
  ['**Listening visits** (4 to 6, structured) are second line for postpartum depressive symptoms.', '444']
 ],
 cards: [
  ['peer', 'Which psychosocial treatment is first line for perinatal depressive symptoms?', 'Trained peer support (level 1).', '443–444'],
  ['prev', 'Who should get peer support to prevent depression?', 'People with risk factors or early symptoms (level 2).', '443–444'],
  ['freq', 'How often, and how long, for peer support?', 'At least weekly. Under 3 months is as effective as longer.', '443'],
  ['cop', 'What does a co-parenting programme prevent?', 'Postpartum depressive symptoms (second line) and anxiety symptoms (third line).', '444'],
  ['hv', 'Which home visits work?', 'For postpartum depressive symptoms, listening visits: about 4 to 6 structured visits by a trained listener. Unstructured visits do not.', '444'],
  ['edu', 'Are psychoeducation programmes recommended to prevent perinatal depression?', 'No (level 2 negative), except co-parenting programmes after birth. Informing patients remains good practice.', '444']
 ],
 quiz: [
  { id: 'q1', q: 'A health centre can fund one programme for mothers with mild postpartum depressive symptoms. Which has the best evidence?', c: ['Group psychoeducation', 'Weekly trained peer support', 'Friendly home visits without a structure', 'Leaflets'], a: 1, why: 'Trained peer support is first line with level 1 evidence.', w: ['Level 2 negative.', '', 'Level 2 negative.', 'No recommendation supports this.'], p: '443–444' },
  { id: 'q2', q: 'What makes listening visits different from ordinary home visits?', c: ['They are longer', 'They use trained listening and problem-solving in 4 to 6 sessions', 'They include medication', 'They are for the baby only'], a: 1, why: 'The structure and training are what set them apart, and they reduce postpartum depressive symptoms (level 2).', w: ['Length is not the point.', '', 'They are psychosocial.', 'They focus on the mother’s symptoms.'], p: '444' },
  { id: 'q3', q: 'Which statement about peer support in perinatal bipolar disorder is right?', c: ['It can replace medication', 'It may be added to medication', 'It is harmful', 'It has level 1 evidence there'], a: 1, why: 'It may help prevent recurrence as an add-on (level 4). Medication stays the foundation.', w: ['Medication is the mainstay.', '', 'No harm is described.', 'Level 1 is for depressive symptoms.'], p: '443–444' }
 ],
 glossary: [
  ['Peer support', 'Emotional and practical support from a trained person with a similar experience.', '443'],
  ['Listening visits', 'About 4 to 6 home visits by a trained person who uses empathic listening and problem-solving.', '444']
 ]
});

CM.section({ g: 'per', id: 'p5',
 read: [
  { id: 'c5when', t: 'When to use psychotherapy', p: '444', b: [
    { p: 'Psychotherapy is first line for **moderate** depression, anxiety, OCD and PTSD. Use it in mild illness when lifestyle and support are not enough or not available.' },
    { note: 'That is the text (p. 444). Table 9 rates the perinatal evidence, and puts therapy for OCD second line and for PTSD third line (p. 446).' },
    { ul: ['**Severe illness** does not usually respond to therapy alone. Add medication or another somatic treatment.', '**Bipolar disorder:** therapy is only an add-on to medication.'] } ] },
  { id: 'c5dep', t: 'Depression', p: '444–446', link: ['#/map/pther', 'Open the table'], b: [
    { p: '**Prevention** in people with risk factors or early symptoms: **CBT and IPT**, first line, level 1. Guided self-help is second line (level 3).' },
    { p: '**Treatment**, all first line with level 1: **CBT, IPT, mindfulness-based therapy and [[behavioural activation]]**. Guided internet self-help is first line in **pregnancy** and second line (level 2) **after birth**.' },
    { ul: ['Usually weekly, **4 to 16 sessions**. Even 1-day CBT workshops reduce symptoms after birth (level 1).', 'Individual, group, in-person and virtual formats all work (level 1).', 'Trained nurses, midwives and peers can deliver behavioural activation, CBT and IPT (level 1).', 'Self-help works when it is **guided**. Few people finish it on their own.'] },
    { note: 'For guided self-help, the text (p. 445) gives level 1 after birth and level 2 in pregnancy. Table 9 gives the reverse. This app follows the table.' } ] },
  { id: 'c5anx', t: 'Anxiety and fear of childbirth', p: '445–446', b: [
    { ul: ['**Anxiety symptoms:** CBT or mindfulness-based therapy, first line (level 2). Guided internet self-help, second line (level 2).', '**Fear of childbirth:** therapy with CBT elements, first line (level 2). Guided internet CBT, third line (level 4).', '**Prevention** in people at risk: guided self-help, second line (level 3).'] } ] },
  { id: 'c5ptsd', t: 'OCD and PTSD', p: '445–446', b: [
    { p: '**OCD:** CBT with **exposure and response prevention**. It is well proven in other adults. Table 9 puts it second line, because perinatal data are few (level 3).' },
    { p: '**PTSD:** trauma-focused therapy that works in other adults, third line (level 4). After a **preterm birth**, if the mother has raised PTSD symptoms, therapy with trauma-focused CBT elements helps prevent PTSD (first line, level 2).' },
    { warn: 'Do **not** offer psychological [[debriefing]] after a traumatic birth. It neither prevents PTSD nor treats early symptoms (**level 1 negative**). You can still explain what happened during the birth and answer questions.' } ] },
  { id: 'c5bd', t: 'Bipolar disorder', p: '445–446', b: [
    { p: 'CBT, family-focused therapy, and interpersonal and social rhythm therapy are third line as **add-ons** (level 4), to prevent relapse and to help depression and quality of life.' } ] }
 ],
 hy: [
  ['To **prevent** depression in people at risk: **CBT or IPT**, first line, level 1.', '444, 446'],
  ['To **treat** depression: **CBT, IPT, mindfulness-based therapy or behavioural activation**, all first line, level 1.', '445–446'],
  ['Guided internet self-help for depression is **first line in pregnancy**, second line after birth.', '446'],
  ['**Debriefing** after a traumatic birth: **not recommended**, level 1 negative.', '445–446'],
  ['Perinatal OCD: **CBT with exposure and response prevention**, second line, level 3.', '445–446'],
  ['Trained **nurses, midwives and peers** can deliver behavioural activation, CBT and IPT for depressive and anxiety symptoms (level 1).', '445']
 ],
 cards: [
  ['prv', 'First-line psychotherapies to prevent perinatal depression?', 'CBT and IPT, in people with risk factors or early symptoms (level 1).', '444, 446'],
  ['trt', 'First-line psychotherapies to treat perinatal depression?', 'CBT, IPT, mindfulness-based therapy and behavioural activation (level 1), and guided internet self-help in pregnancy.', '445–446'],
  ['anx', 'First-line psychotherapy for perinatal anxiety symptoms?', 'CBT or mindfulness-based therapy (level 2).', '445–446'],
  ['foc', 'First-line therapy for fear of childbirth?', 'Psychotherapy with CBT elements (level 2).', '445–446'],
  ['deb', 'Role of debriefing after a traumatic birth?', 'None. It does not prevent or treat PTSD (level 1 negative).', '445–446'],
  ['pret', 'How can PTSD be prevented after a preterm birth?', 'Therapy with trauma-focused CBT elements, in mothers with raised PTSD symptoms (first line, level 2).', '445–446'],
  ['ocd', 'Psychotherapy for perinatal OCD?', 'CBT with exposure and response prevention: second line, level 3.', '445–446'],
  ['ses', 'Usual length of perinatal psychotherapy?', 'Weekly, 4 to 16 sessions.', '445'],
  ['gui', 'Why does self-help need a guide?', 'Few people complete it without one.', '445'],
  ['bdp', 'Psychotherapy in perinatal bipolar disorder?', 'Only added to medication: CBT, family-focused therapy, or interpersonal and social rhythm therapy (third line, level 4).', '445–446']
 ],
 quiz: [
  { id: 'q1', q: 'Two days after an emergency caesarean, a mother is shaken. The team offers one debriefing session to prevent PTSD. What does CANMAT say?', c: ['First line', 'Second line', 'Not recommended', 'Only by a psychiatrist'], a: 2, why: 'Debriefing does not prevent or treat PTSD (level 1 negative). Answering her questions about the birth is still good care.', w: ['The evidence is negative.', 'The evidence is negative.', '', 'The provider does not change the result.'], p: '445–446' },
  { id: 'q2', q: 'A woman at 16 weeks has had two past depressive episodes and is well, without medication. Which prevention is first line?', c: ['CBT or IPT', 'Psychoeducation classes', 'Debriefing', 'Fluoxetine for everyone'], a: 0, why: 'CBT and IPT prevent perinatal depression in people at risk (level 1).', w: ['', 'Not recommended for prevention.', 'It does not help even after trauma.', 'Medication to prevent depression is an individual decision.'], p: '444, 446, 455' },
  { id: 'q3', q: 'A new mother with OCD spends hours checking whether the baby breathes. Which therapy fits?', c: ['Supportive counselling only', 'CBT with exposure and response prevention', 'Debriefing', 'Listening visits'], a: 1, why: 'It is well proven in OCD, and CANMAT recommends it perinatally (second line, level 3).', w: ['Not the treatment for OCD.', '', 'For trauma, and ineffective.', 'For postpartum depressive symptoms.'], p: '445–446' },
  { id: 'q4', q: 'A postpartum patient with severe depression cannot get out of bed. Her family asks for CBT only. What is the best advice?', c: ['CBT alone is enough', 'Therapy alone is unlikely to be enough, so add medication or another somatic treatment', 'Wait 6 months', 'Peer support only'], a: 1, why: 'Severe illness does not generally respond to psychotherapy alone.', w: ['True for moderate illness.', '', 'Delay is dangerous.', 'First line for symptoms, but not enough here.'], p: '437–438, 444' }
 ],
 glossary: [
  ['Behavioural activation', 'A structured therapy for depression that works by planning rewarding and meaningful activities (app’s own definition).', '445'],
  ['Debriefing', 'A session soon after a trauma in which the person is asked to go over the event and the feelings it caused.', '445']
 ]
});
