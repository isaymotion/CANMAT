/* Perinatal 2024 guideline, Questions 6 to 10. Paraphrased from Vigod, Frey et al., Can J Psychiatry 2025;70(6):447-470.
   The medication tables (10 to 23) are in data/per-tools.js. */
CM.section({ g: 'per', id: 'p6',
 read: [
  { id: 'c6rule', t: 'Rules before any drug', p: '447, 452–453', b: [
    { ul: ['**Give real choices**, including no treatment. Use absolute numbers, such as 1 in 1,000, and say what is uncertain.', '**Use one drug.** Raise its dose, or add psychotherapy, before you add a second drug. But do not undertreat.', '**If it works, keep it.** Do not usually change a well-controlled patient because of the tables, unless the drug is listed as **not recommended**.', '**Past response counts.** A drug that worked before may be the best choice, even from a lower line, unless it is contraindicated.', '**Do not usually switch at birth**, unless she is unwell or the drug harms her or the baby. Much less drug passes into milk than through the placenta.'] },
    { tip: 'The tables are for **starting or switching**. They are not a reason to change a drug that works.' },
    { p: 'The more severe the illness and the longer past treatment took to work, the greater the risk of stopping or switching.' } ] },
  { id: 'c6preg', t: 'What can go wrong in pregnancy', p: '447–448, 452', b: [
    { p: 'With some exceptions, most psychotropic drugs carry a **fairly low** risk. Studies cannot fully separate a drug’s effect from the illness itself, so some doubt always remains.' },
    { ul: ['**First trimester:** malformations.', '**Any time:** growth, pregnancy complications, the newborn’s health and later development.', '**Near birth:** PNAS with antidepressants, and sedation or breathing problems with regular benzodiazepines.'] } ] },
  { id: 'c6milk', t: 'Breastfeeding: the basics', p: '447, 452', b: [
    { ul: ['**[[Relative infant dose]]** under **10%** is generally of minimal risk. Most psychotropic drugs are below that. Above 10% can still be acceptable.', '**Do not time feeds or discard milk.** There is no convincing evidence that it lowers the risk.', '**Take care** with preterm babies, babies with kidney, liver, neurological or other serious illness, and drugs with a long half-life.', '**Think about her sleep too.** A sedating drug may not suit night feeds without help.'] },
    { note: 'The 2018 bipolar guideline said that a dose taken after a feed lowers exposure. This newer guideline finds no convincing evidence that timing helps.' } ] },
  { id: 'c6ad', t: 'Antidepressants in pregnancy', p: '447–448, 453', b: [
    { p: 'Once illness is taken into account, most links between antidepressants and poor outcomes shrink (mostly level 3).' },
    { table: { stack: 1, cap: 'What the data show (Box 1, shortened)', head: ['Concern', 'Finding'], rows: [ ['**Miscarriage**', 'Not raised with SSRIs. Less certain with venlafaxine, duloxetine and mirtazapine'], ['**Heart malformations**', 'Very small absolute risk, if any. Slightly more concern with **paroxetine**'], ['**Bleeding after birth**', 'About 300 mL more with SSRIs and SNRIs, without severe complications'], ['**[[PPHN]]**', 'After third-trimester exposure, perhaps from 2 to 3 in 1,000. Perhaps less with sertraline and escitalopram than with fluoxetine'], ['**[[PNAS]]**', 'Up to **30%** of exposed newborns. Mostly mild, gone in 2 to 3 days. Perhaps highest with paroxetine, venlafaxine and fluoxetine'], ['**Later development**', 'SSRIs: no consistent link to autism, ADHD, or motor or cognitive problems'] ] } },
    { warn: 'Do **not** taper antidepressants near birth to prevent PNAS (level 4). The risk of relapse matters more.' },
    { p: '**Paroxetine** works for her? Continuing is reasonable, with a detailed (Level II) ultrasound for the heart. **Tranylcypromine:** case reports describe severe malformations and fetal death.' } ] },
  { id: 'c6mddp', t: 'MDD: which drug?', p: '453–455', link: ['#/map/pgmdd', 'Open the MDD tables'], b: [
    { p: 'In pregnancy, use medication for a severe episode, high risk of relapse, no access or poor response to psychotherapy, or patient preference. The threshold is **lower after birth**.' },
    { table: { stack: 1, cap: 'MDD (Tables 10 and 11)', head: ['Line', 'Pregnancy', 'Breastfeeding'], rows: [ ['**First**', 'Citalopram, escitalopram, sertraline', 'The same three'], ['**Second**', 'Bupropion, desvenlafaxine, duloxetine, fluoxetine, fluvoxamine, mirtazapine, venlafaxine XR', 'The same'], ['**Third**', 'Paroxetine, quetiapine, trazodone, tricyclics', 'The same, without doxepin'], ['**Not recommended**', 'None listed', '**Doxepin** (infant sedation)'] ] } },
    { p: 'Stopping an antidepressant raises relapse in severe or repeated depression. In mild to moderate depression, population studies suggest little extra risk. Avoid **ketamine** in pregnancy until there are safety data.' },
    { p: '**Not breastfeeding?** Follow the general MDD guideline.' } ] },
  { id: 'c6neuro', t: 'Brexanolone and zuranolone', p: '447, 454–455', b: [
    { p: 'These act on GABA-A receptors like a natural breakdown product of progesterone. They treat postpartum depression that began in the **third trimester or the first 4 weeks** after birth (level 1).' },
    { ul: ['**[[Brexanolone]]:** IV for about 72 hours in hospital, with monitoring for sedation and loss of consciousness. Works within **hours**.', '**[[Zuranolone]]:** oral. Works within **days**.', '**Breastfeeding:** not enough safety data yet, so consider them only outside breastfeeding.'] },
    { note: 'When the article was written, neither was available in Canada.' } ] },
  { id: 'c6prev', t: 'Preventing postpartum depression with medication', p: '455', b: [
    { p: 'For people who are well but had postpartum depression before, one small trial of **sertraline** was positive (level 3). One of nortriptyline was not (level 2). Decide case by case.' } ] },
  { id: 'c6anx', t: 'Anxiety (GAD)', p: '452, 455–457', link: ['#/map/pggad', 'Open the GAD tables'], b: [
    { ul: ['**First line:** escitalopram and sertraline, in pregnancy and breastfeeding.', '**Second line:** citalopram, duloxetine, fluoxetine, venlafaxine.', '**Not recommended:** valproic acid. In pregnancy, also **daily benzodiazepines**.', '**Pregabalin** is third line, with concern about the child’s neurodevelopment.'] },
    { p: 'Benzodiazepines are not consistently linked to malformations. Regular use up to birth brings breathing problems, sleepiness and intensive care admission in the baby (level 3). Occasional use causes less concern. When breastfeeding, lorazepam is third line.' },
    { p: 'Zopiclone and zolpidem have not been linked to malformations, but may slightly raise preterm birth and low birth weight (level 3). Sedative-hypnotics are for **short-term** use.' } ] },
  { id: 'c6ocd', t: 'OCD', p: '456, 458', link: ['#/map/pgocd', 'Open the OCD tables'], b: [
    { p: 'The lines are the same in pregnancy and breastfeeding. **First:** citalopram, escitalopram, fluvoxamine, sertraline. **Second:** clomipramine, fluoxetine. **Third:** paroxetine, venlafaxine.' },
    { tip: 'OCD often needs **higher doses**, such as fluoxetine up to 80 mg, paroxetine up to 60 mg or venlafaxine up to 300 mg.' } ] },
  { id: 'c6ptsd', t: 'PTSD', p: '456–457, 459', link: ['#/map/pgptsd', 'Open the PTSD tables'], b: [
    { p: 'Try psychotherapy first. If medication is needed, there are only three: **sertraline** (first line), **venlafaxine** (second) and **paroxetine**. Paroxetine is third line in pregnancy and second line in breastfeeding, if no new pregnancy is planned and contraception is in place.' },
    { warn: '**Prazosin** is not recommended for nightmares in this period: worrying fetal data, and almost none in breastfeeding (level 4).' } ] },
  { id: 'c6vpa', t: 'Valproic acid', p: '448–450', b: [
    { warn: '**Not recommended in pregnancy, nor generally in anyone of reproductive age who could become pregnant.** Malformations are up to 3 times as common or more: neural tube, heart, hypospadias, oral cleft. Intellectual and language problems rise up to 4 to 5 times, with more risk at higher doses.' },
    { ul: ['**Arrives pregnant or planning pregnancy on it?** Seriously consider changing it, if her mood allows. Near term, or when nothing else works, weigh the risks with her.', '**Breastfeeding:** do not start it, because of a future pregnancy, unless there is a good reason, she prefers it, and she uses highly effective contraception. If she took it all through pregnancy, she may continue.', '**Fathers:** a European report linked paternal use to neurodevelopmental disorders. Two population studies did not.'] } ] },
  { id: 'c6aed', t: 'Lamotrigine, carbamazepine and folic acid', p: '448–450', b: [
    { p: '**Lamotrigine** has the best safety profile among the antiepileptics. No significant rise in malformations, and few effects through milk.' },
    { ol: ['Measure the level **before pregnancy**. It becomes the target.', 'Clearance rises from **week 5**, by more than 200% in about 80% of patients. Expect to raise the dose.', 'Levels return to baseline within **2 weeks after birth**. Taper to the old dose, above all if it was over 200 mg, to prevent side effects and toxicity.'] },
    { p: '**Carbamazepine:** slightly more malformations (pooled odds ratio 1.37), probably dose-related. Safer after the first trimester. Give **vitamin K** late in pregnancy to prevent bleeding in the newborn.' },
    { p: '**Folic acid:** at least **0.4 mg a day** with any antiepileptic. It is not clear that 4 to 5 mg protects better. Outside pregnancy, there is some concern that it weakens lamotrigine in bipolar disorder, so watch for symptoms.' },
    { note: 'The 2018 bipolar guideline advised 5 mg a day with anticonvulsants. The 2024 advice is at least 0.4 mg.' } ] },
  { id: 'c6ap', t: 'Antipsychotics', p: '450', b: [
    { ul: ['**Malformations:** no rise, except perhaps a small one in the heart with **risperidone** (relative risk about 1.3).', '**Gestational diabetes:** olanzapine (about 1.6 times) and quetiapine (about 1.3 times). Second-generation drugs also go with larger babies.', '**Newborn:** possible breathing trouble, fussiness and gut symptoms. Motor milestones may be late at first, and catch up by 1 to 2 years.', '**Little known:** cariprazine, asenapine and injectable long-acting forms.'] },
    { p: '**Breastfeeding:** most cases reported are with olanzapine and quetiapine, with a good profile. Aripiprazole may **reduce milk**. Take more care with first-generation drugs (all level 4).' } ] },
  { id: 'c6li', t: 'Lithium', p: '450–452', b: [
    { p: 'It may be the most effective drug for some patients with severe bipolar I disorder, so weigh its risks against a severe relapse.' },
    { ul: ['**First trimester:** heart malformations are about **1.7 times** as common, and more so at higher doses, but still rare in absolute terms. This includes Ebstein’s anomaly.', '**Later:** larger babies, and possibly low sugar, thyroid or kidney changes and low muscle tone in the newborn.', '**Neurodevelopment:** no long-term harm shown.'] },
    { ol: ['Level at baseline, then **every trimester** and with any symptom. Levels fall as the kidneys clear more. Raise the dose with care. Splitting it into two may reduce peak side effects.', '**[[Pre-eclampsia]]: hold lithium.** Watch closely in gestational hypertension.', '**Birth:** if the level is 0.7 mmol/L or more, you can consider holding it when labour starts or is induced, or 24 hours before a planned caesarean. This may be wrong if the risk of mania, psychosis, suicide or infanticide is very high.', '**Right after birth:** go back to the pre-pregnancy dose. If it was started in pregnancy, give 150 to 300 mg less than the pregnancy dose. Check the level after **5 to 7 days**.'] },
    { p: '**Breastfeeding** is an individual decision. Advise against it if the baby is **preterm, has a kidney malformation, or may become dehydrated** (level 4). Watch for irritability, floppiness and poor feeding, and then check the baby’s lithium, ECG, thyroid and kidneys.' } ] },
  { id: 'c6bdm', t: 'Bipolar disorder: staying well', p: '457–459', b: [
    { p: 'Medication is the foundation. Most patients who are well should **stay on what works** through pregnancy, except on valproic acid.' },
    { ul: ['**Stopping suddenly:** relapse after about **2 weeks**. Stopping gradually: about **22 weeks** (level 3).', '**After birth:** as many as 66% relapse without medication, 23% with it. Continue it, or start it right after birth.', '**Protect sleep:** pumped milk, formula or donor milk, with someone else on night feeds (level 4).', '**High risk of gestational diabetes:** quetiapine and olanzapine may move down. **Kidney disease:** lithium may move down or out.'] },
    { tip: 'If a baby is preterm or unwell and a risky or unstudied drug cannot be avoided, formula is better than stopping a drug that works.' } ] },
  { id: 'c6man', t: 'Acute mania', p: '459–461', link: ['#/map/pgman', 'Open the mania tables'], b: [
    { table: { stack: 1, cap: 'Mania (Tables 18 and 19)', head: ['Line', 'Pregnancy', 'Breastfeeding'], rows: [ ['**First**', 'Aripiprazole, quetiapine', 'Aripiprazole, quetiapine, **risperidone**'], ['**Second**', 'Haloperidol, lithium, olanzapine, risperidone', '**Carbamazepine**, haloperidol, lithium, olanzapine, **paliperidone**'], ['**Third**', 'Carbamazepine, chlorpromazine, clonazepam, paliperidone, ziprasidone', 'Chlorpromazine, clonazepam, ziprasidone'], ['**Not recommended**', 'Tamoxifen, valproic acid', 'Tamoxifen, valproic acid'] ] } },
    { p: 'Not enough safety data: asenapine, cariprazine and clozapine. **Mixed states** (full mania and depression together, DSM-IV): aripiprazole is first line in both. No drug has first-line evidence for the DSM-5 “mixed features”. After the first trimester, risperidone and carbamazepine may move up, because malformation is the main worry.' },
    { p: 'Haloperidol and olanzapine work, but plan to change later: haloperidol prevents relapse less well, and olanzapine has metabolic effects.' } ] },
  { id: 'c6b1d', t: 'Bipolar depression', p: '461–464', link: ['#/map/pgb1d', 'Open the bipolar depression tables'], b: [
    { table: { stack: 1, cap: 'Same lines in pregnancy and breastfeeding (Tables 20 to 23)', head: ['Line', 'Bipolar I', 'Bipolar II'], rows: [ ['**First**', 'Lamotrigine, quetiapine', 'Lamotrigine, quetiapine'], ['**Second**', 'Lithium, olanzapine', 'Lithium, sertraline*'], ['**Third**', 'Carbamazepine', 'Fluoxetine*, venlafaxine*, ziprasidone†'], ['**Not recommended**', 'Valproic acid', 'Paroxetine, valproic acid'] ] } },
    { note: '* Only for pure depression without mixed features. † For depression and mixed hypomania.' },
    { p: 'Not enough safety data: lurasidone and cariprazine, although both are recommended outside this period. Pregnancy speeds up the removal of lamotrigine, so it can be hard to reach a useful level.' },
    { warn: 'After birth, an antidepressant alone in bipolar disorder can bring on mania or psychosis, above all in the first **3 months**. If you use one, try the other second-line options first, warn the patient and family, and plan how to get urgent help.' } ] }
 ],
 hy: [
  ['If a drug works, **do not usually change it** because of the tables, unless it is **not recommended**.', '452–453'],
  ['Use **one drug** at an adequate dose. Do not undertreat.', '453'],
  ['MDD, GAD, OCD and PTSD: **sertraline** is first line in all four, in pregnancy **and** breastfeeding.', '454–459'],
  ['**Valproic acid** is not recommended: malformations, and up to 4 to 5 times more intellectual and language problems.', '448–449'],
  ['**Do not taper** antidepressants near birth to prevent neonatal adaptation problems.', '448'],
  ['**PNAS** affects as many as **3 in 10** babies exposed to an SSRI or SNRI. It is usually gone in **2 to 3 days**.', '448'],
  ['**Lamotrigine** levels fall in pregnancy and return within **2 weeks** after birth: lower the dose.', '449'],
  ['**Lithium:** hold it in **pre-eclampsia**. Recheck the level 5 to 7 days after birth.', '451'],
  ['**Mania in pregnancy:** aripiprazole or quetiapine. **Breastfeeding:** also risperidone.', '460–461'],
  ['**Bipolar depression:** lamotrigine or quetiapine, in pregnancy and breastfeeding.', '461–464'],
  ['Stopping a mood stabilizer suddenly: relapse in about **2 weeks**, against **22** if gradual.', '458'],
  ['**Doxepin** is the only antidepressant not recommended in breastfeeding.', '448, 454'],
  ['Relative infant dose under **10%** is generally of minimal risk.', '447'],
  ['**Folic acid:** at least **0.4 mg a day** with any antiepileptic.', '449']
 ],
 cards: [
  ['keep', 'A pregnant patient is well on a third-line drug. Change it?', 'Usually no, unless it is listed as not recommended.', '452–453'],
  ['mono', 'Partial response to one drug in pregnancy: what before a second drug?', 'A higher dose, or added psychotherapy.', '453'],
  ['rid', 'What relative infant dose is generally of minimal risk?', 'Less than 10%.', '447'],
  ['dump', 'Should a mother discard milk or time feeds around her dose?', 'No. There is no convincing evidence that it lowers the baby’s risk.', '447'],
  ['pnas', 'What is PNAS, and how long does it last?', 'Jitteriness, breathing, feeding and sleep problems in newborns exposed to antidepressants. Usually 2 to 3 days.', '448'],
  ['pphn', 'Absolute risk of PPHN with third-trimester SSRI or SNRI?', 'About 3 in 1,000, against 2 in 1,000 in all infants.', '448'],
  ['tape', 'Should an SSRI be tapered before birth?', 'No (level 4). Relapse is the bigger risk.', '448'],
  ['mdd1', 'First-line antidepressants for MDD in pregnancy and breastfeeding?', 'Citalopram, escitalopram and sertraline.', '454–455'],
  ['par', 'Why is paroxetine third line in pregnancy?', 'A possible, inconsistent link with heart malformations, and more PNAS.', '453–454'],
  ['dox', 'Which antidepressant is not recommended in breastfeeding, and why?', 'Doxepin, because of infant sedation.', '448, 455'],
  ['brex', 'Brexanolone versus zuranolone?', 'Brexanolone: IV over about 72 hours, works within hours. Zuranolone: oral, works within days.', '454'],
  ['gad', 'First-line drugs for GAD in pregnancy and breastfeeding?', 'Escitalopram and sertraline.', '456–457'],
  ['bzd', 'Risk of regular benzodiazepines up to birth?', 'Breathing problems, sleepiness and intensive care admission in the newborn.', '452'],
  ['ocd', 'First-line drugs for perinatal OCD?', 'Citalopram, escitalopram, fluvoxamine and sertraline.', '458'],
  ['ptsd', 'The three medication options for perinatal PTSD?', 'Sertraline (first line), venlafaxine and paroxetine.', '457, 459'],
  ['praz', 'Prazosin for nightmares in pregnancy?', 'Not recommended: worrying fetal data.', '457, 459'],
  ['vpa', 'Risks of valproic acid in pregnancy?', 'Neural tube, heart and other malformations, and up to 4 to 5 times more intellectual and language problems.', '448–449'],
  ['vbf', 'Valproic acid and breastfeeding?', 'Do not normally start it, because of a future pregnancy. If she took it throughout pregnancy, she may continue.', '450'],
  ['ltg', 'What happens to lamotrigine in and after pregnancy?', 'Clearance rises from week 5, so levels fall. They return within 2 weeks after birth.', '449'],
  ['cbz', 'Two special points about carbamazepine in pregnancy?', 'Safer after the first trimester, and vitamin K is given late in pregnancy.', '449'],
  ['fol', 'Folic acid dose with antiepileptics in pregnancy?', 'At least 0.4 mg a day. A higher dose is not proven better.', '449'],
  ['gdm', 'Which antipsychotics raise gestational diabetes most?', 'Olanzapine (about 1.6 times) and quetiapine (about 1.3 times).', '450'],
  ['ari', 'Aripiprazole and breastfeeding: what to watch?', 'It may reduce milk production.', '450, 461'],
  ['lir', 'Lithium in the first trimester: main risk?', 'Heart malformations, about 1.7 times as common, but rare in absolute terms.', '451'],
  ['lim', 'How do you monitor lithium in pregnancy?', 'Baseline, every trimester, and with symptoms or side effects.', '451'],
  ['lip', 'What do you do with lithium in pre-eclampsia?', 'Hold it: poor kidney function makes toxicity likely.', '451'],
  ['lib', 'Lithium dose after birth?', 'Back to the pre-pregnancy dose at once (or 150 to 300 mg below the pregnancy dose, if it was started in pregnancy). Then a level after 5 to 7 days.', '451'],
  ['lil', 'When does CANMAT advise against breastfeeding on lithium?', 'Preterm baby, kidney malformation, or illness that may cause dehydration.', '452'],
  ['man', 'First-line drugs for mania in pregnancy?', 'Aripiprazole and quetiapine.', '460'],
  ['manl', 'First-line drugs for mania while breastfeeding?', 'Aripiprazole, quetiapine and risperidone.', '461'],
  ['bdd', 'First-line drugs for bipolar depression in pregnancy and breastfeeding?', 'Lamotrigine and quetiapine, for bipolar I and II.', '462–464'],
  ['stop', 'Relapse after stopping a mood stabilizer in pregnancy: sudden versus gradual?', 'About 2 weeks versus about 22 weeks.', '458'],
  ['insu', 'Which bipolar drugs lack safety data in pregnancy?', 'Asenapine, cariprazine, clozapine and lurasidone.', '460, 462']
 ],
 quiz: [
  { id: 'q1', q: 'Grace is 8 weeks pregnant and has been well for 3 years on fluoxetine, after two severe episodes. She asks if she should change to sertraline, because it is first line. What do you advise?', c: ['Switch at once', 'Usually stay on fluoxetine', 'Stop all medication', 'Add sertraline'], a: 1, why: 'A drug that works should not usually be changed because of its line. Fluoxetine is second line, not “not recommended”.', w: ['Switching may cause relapse.', '', 'Stopping raises relapse in severe or repeated depression.', 'One drug is preferred.'], p: '452–454' },
  { id: 'q2', q: 'Which statement about breastfeeding is correct?', c: ['Discard milk for 6 hours after each dose', 'Any drug with a relative infant dose above 10% is forbidden', 'A relative infant dose under 10% is generally of minimal risk', 'More drug reaches the baby in milk than through the placenta'], a: 2, why: 'Under 10% is the usual threshold. Drugs above it may still be acceptable.', w: ['No convincing evidence supports this.', 'It may still be appropriate.', '', 'It is the other way round.'], p: '447, 453' },
  { id: 'q3', q: 'A new patient, 12 weeks pregnant, has a first severe depressive episode and prefers medication. Which is first line?', c: ['Paroxetine', 'Escitalopram', 'Quetiapine', 'Vortioxetine'], a: 1, why: 'Citalopram, escitalopram and sertraline are first line.', w: ['Third line: possible heart malformations and more PNAS.', '', 'Third line in MDD.', 'Not enough safety data.'], p: '454' },
  { id: 'q4', q: 'An SSRI works well for a woman who is 37 weeks pregnant. Her midwife asks if it should be tapered, so the baby will not be jittery. What do you say?', c: ['Yes, over 2 weeks', 'No, relapse matters more than usually mild, brief symptoms', 'Yes, but restart it at birth', 'Change to paroxetine'], a: 1, why: 'PNAS usually settles in 2 to 3 days. CANMAT does not recommend stopping or reducing near birth.', w: ['Not recommended.', '', 'Not recommended.', 'Paroxetine may carry the highest risk of PNAS.'], p: '448' },
  { id: 'q5', q: 'A patient took lamotrigine 200 mg before pregnancy and 400 mg by the third trimester. She has just given birth. What now?', c: ['Keep 400 mg for 6 months', 'Taper towards 200 mg over about 2 weeks', 'Stop it today', 'Double it for breastfeeding'], a: 1, why: 'Clearance returns to normal within 2 weeks. The pregnancy dose could become toxic.', w: ['Levels would rise.', '', 'This risks relapse.', 'There is no reason to increase.'], p: '449' },
  { id: 'q6', q: 'At 34 weeks, a woman on lithium develops pre-eclampsia. What is the first step with lithium?', c: ['Hold it', 'Double it', 'Change nothing', 'Give it IV'], a: 0, why: 'Impaired kidney function raises the risk of toxicity in mother and fetus. If the hold is long, consider another mood stabilizer.', w: ['', 'Dangerous.', 'Levels may rise fast.', 'Not an option.'], p: '451' },
  { id: 'q7', q: 'A woman is 20 weeks pregnant with acute mania and takes no medication. Which choice is first line?', c: ['Valproic acid', 'Quetiapine', 'Cariprazine', 'Olanzapine'], a: 1, why: 'Quetiapine and aripiprazole are first line in pregnancy.', w: ['Not recommended.', '', 'Not enough safety data.', 'Second line, with more gestational diabetes.'], p: '460' },
  { id: 'q8', q: 'Which drug moves up to first line for mania when the patient is breastfeeding instead of pregnant?', c: ['Risperidone', 'Lithium', 'Haloperidol', 'Clozapine'], a: 0, why: 'In pregnancy, a possible link with malformations holds it at second line. That does not apply after birth.', w: ['', 'Second line in both.', 'Second line in both.', 'Not enough safety data.'], p: '460–461' },
  { id: 'q9', q: 'A breastfeeding woman with bipolar II disorder is depressed, with no mixed features. Which is first line?', c: ['Sertraline alone', 'Lurasidone', 'Lamotrigine', 'Paroxetine'], a: 2, why: 'Lamotrigine and quetiapine are first line.', w: ['Second line, and risky as the only drug early after birth.', 'Not enough safety data in the bipolar I tables, and not listed for bipolar II.', '', 'Not recommended in bipolar II depression.'], p: '462, 464' },
  { id: 'q10', q: 'A mother on lithium wants to breastfeed. In which situation does CANMAT advise against it?', c: ['A healthy baby at term', 'A baby born preterm', 'A mother older than 35', 'A mother who has bottled milk ready'], a: 1, why: 'Preterm babies, kidney malformations and illness that may cause dehydration are the exceptions.', w: ['The decision is individual, with monitoring.', '', 'Age is not a reason.', 'This helps, but does not decide it.'], p: '452' },
  { id: 'q11', q: 'A 26-year-old with bipolar disorder takes valproic acid. She is not pregnant and uses no contraception. What fits this guideline?', c: ['Continue; there is no risk before pregnancy', 'Plan a change, because valproic acid is generally not recommended at her age', 'Add folic acid and nothing else', 'Change only once she is pregnant'], a: 1, why: 'Unplanned pregnancy is common, and harm starts early. It is generally not recommended for females of reproductive age.', w: ['Neural tube defects arise early.', '', 'Folic acid does not remove the risk.', 'This may be too late.'], p: '448–449' },
  { id: 'q12', q: 'A breastfeeding mother has PTSD. She has declined psychotherapy, and asks for a first medicine. Which is first line?', c: ['Prazosin', 'Sertraline', 'Lorazepam', 'Fluoxetine'], a: 1, why: 'Sertraline is first line for PTSD in pregnancy and breastfeeding.', w: ['Not enough data in breastfeeding, and not recommended by CANMAT here.', '', 'Not among the options.', 'Its efficacy in PTSD has been questioned.'], p: '457, 459' }
 ],
 glossary: [
  ['PNAS', 'Poor neonatal adaptation syndrome: short-lived jitteriness, irritability, and breathing, sleep and feeding problems in newborns exposed to antidepressants.', '448'],
  ['PPHN', 'Persistent pulmonary hypertension of the newborn, a rare but serious breathing condition.', '448'],
  ['Relative infant dose', 'The dose a baby gets through milk, as a share of the mother’s dose.', '447'],
  ['Brexanolone', 'An IV drug made for postpartum depression. It works on GABA-A receptors.', '447, 454'],
  ['Zuranolone', 'An oral drug made for postpartum depression, related to brexanolone.', '447, 454'],
  ['Pre-eclampsia', 'High blood pressure of pregnancy with organ involvement. It impairs the kidneys, so lithium must be held.', '451']
 ]
});

CM.section({ g: 'per', id: 'p7',
 read: [
  { id: 'c7sum', t: 'The three options', p: '462–465', link: ['#/map/pneu', 'Open the summary'], b: [
    { table: { stack: 1, cap: 'Neuromodulation at a glance', head: ['', 'Postpartum depression', 'Pregnancy'], rows: [ ['**rTMS**', 'Recommended as an **add-on**, for example after an incomplete response to medication (level 2)', 'Not routine: safety data are few'], ['**tDCS**', 'Third line, added on, for mild to moderate depression', 'Not routine'], ['**ECT**', 'As in other adults, for severe illness', '**First line** in psychotic, catatonic or life-threatening depression'] ] } },
    { p: 'No advice can be given on rTMS or tDCS for perinatal anxiety, OCD, PTSD or bipolar disorder.' },
    { note: 'In one very small trial of rTMS in pregnancy, 3 of 11 treated patients had late preterm births, against none in the sham group.' } ] },
  { id: 'c7ect', t: 'When to use ECT', p: '464', b: [
    { ul: ['**First line in pregnancy:** depression that is severely psychotic, catatonic, acutely suicidal or physically dangerous.', '**Also:** severe depression, mania, mixed states or psychosis when medication has failed.'] },
    { p: 'It appears relatively safe, even in the **first trimester**. Reported problems include fetal heart rhythm changes, contractions, bleeding, placental abruption, threatened abortion, preterm birth and fetal death. But these were high-risk pregnancies, so the part played by ECT is unclear (level 3).' } ] },
  { id: 'c7safe', t: 'Making ECT safer in pregnancy', p: '464–465', b: [
    { ul: ['Plan with **obstetrics and anaesthesia**.', 'Give an antiemetic, and oral **sodium citrate** against aspiration. Intubation may be needed later in pregnancy.', 'Do **not** hyperventilate before induction.', 'Raise the **right hip**, above all after **20 weeks**, to keep blood flowing to the placenta.', '**Monitor the fetus** before, during and after, as the stage of pregnancy allows.'] },
    { tip: 'After birth there is less concern. She can usually breastfeed right after the anaesthetic.' } ] }
 ],
 hy: [
  ['**ECT** is **first line in pregnancy** for depression with psychosis, catatonia, acute suicidality or physical decline.', '464'],
  ['**rTMS** is recommended as an **add-on for postpartum depression**, but is not routine in pregnancy.', '463–464'],
  ['**tDCS**: third line, added on, for mild to moderate **postpartum** depression.', '464'],
  ['ECT after 20 weeks: raise the **right hip**.', '464–465'],
  ['Breastfeeding can usually resume **right after** ECT anaesthesia.', '465']
 ],
 cards: [
  ['ect', 'When is ECT first line in pregnancy?', 'Depression that is psychotic, catatonic, acutely suicidal or physically dangerous.', '464'],
  ['tms', 'Place of rTMS in postpartum depression?', 'Recommended as an add-on, mostly after incomplete response to medication (level 2).', '463–464'],
  ['tmsp', 'rTMS or tDCS in pregnancy?', 'Not routine. Safety data are too few.', '464'],
  ['tdcs', 'Place of tDCS in postpartum depression?', 'Third line, as an add-on, in mild to moderate depression.', '464'],
  ['hip', 'Why raise the right hip during ECT in pregnancy?', 'To prevent compression of the large vessels and keep blood flowing to the placenta.', '464–465'],
  ['hyp', 'Why not hyperventilate a pregnant patient before ECT?', 'Pregnancy already causes mild hyperventilation.', '464'],
  ['bf', 'When can breastfeeding resume after ECT?', 'Generally right after the anaesthetic.', '465']
 ],
 quiz: [
  { id: 'q1', q: 'Mila, 26 weeks pregnant, has psychotic depression and has stopped eating and drinking. What is first line?', c: ['tDCS', 'ECT', 'CBT', 'Wait for sertraline to work'], a: 1, why: 'Psychosis and physical decline make ECT first line in pregnancy.', w: ['Not routine in pregnancy, and for milder illness.', '', 'Not enough for severe psychotic illness.', 'Too slow for a deteriorating patient.'], p: '464' },
  { id: 'q2', q: 'Which step is part of safer ECT at 28 weeks?', c: ['Hyperventilate before induction', 'Raise the right hip', 'Skip fetal monitoring', 'Give a heavy meal first'], a: 1, why: 'It prevents pressure on the great vessels.', w: ['Avoid it in pregnancy.', '', 'Monitor before, during and after.', 'Aspiration is a risk.'], p: '464–465' },
  { id: 'q3', q: 'A mother has postpartum depression with partial response to escitalopram. Which device treatment does CANMAT recommend adding?', c: ['rTMS', 'Vagus nerve stimulation', 'Deep brain stimulation', 'None can be used'], a: 0, why: 'Adjunctive rTMS is recommended for postpartum depression (level 2).', w: ['', 'Not discussed for this period.', 'Not discussed for this period.', 'rTMS and tDCS have a place after birth.'], p: '463–464' }
 ],
 glossary: []
});

CM.section({ g: 'per', id: 'p8',
 read: [
  { id: 'c8how', t: 'How to use complementary care', p: '465', b: [
    { p: 'Most studies are of low quality and in **mild** symptoms. So **nothing is first line**. Offer it as an add-on, or to patients who prefer it, when there is some proof of benefit and little of harm.' } ] },
  { id: 'c8what', t: 'What may help', p: '465–466', link: ['#/map/pcam', 'Open the table'], b: [
    { table: { stack: 1, cap: 'Depressive symptoms (Table 24, shortened)', head: ['Treatment', 'When', 'Line and level'], rows: [ ['**Yoga**', 'Pregnancy (prevents and treats symptoms; mixed results in a diagnosed episode), postpartum (treats)', 'Second, level 2'], ['**Acupuncture, added on**', 'Postpartum', 'Second, level 2'], ['**Massage**', 'Pregnancy', 'Second, level 2'], ['**Music, added on**', 'Both', 'Second, level 2'], ['**Vitamin D**', 'Postpartum: 1,000 IU daily for 6 months', 'Second, level 2'], ['**Acupuncture**', 'Pregnancy', 'Third, level 3'], ['**Saffron**', 'Postpartum: 15 mg twice daily for 8 weeks', 'Third, level 3 (high risk of bias)'] ] } },
    { ul: ['**Anxiety symptoms, second line:** massage in pregnancy, and music added on (level 2).', '**Anxiety symptoms, third line:** massage after birth, and relaxation in pregnancy (level 3).'] },
    { note: 'Table 24 lists massage in pregnancy twice for depressive symptoms, as second and as third line.' } ] },
  { id: 'c8not', t: 'What not to use', p: '465–466', b: [
    { warn: '**St. John’s wort** is not recommended in pregnancy or breastfeeding, because of possible harm (level 4).' },
    { ul: ['**Do not work for depression:** folic acid, iron, zinc, magnesium, selenium, calcium, copper and high-flavonoid foods (level 2 negative). They may still be needed for **other** reasons, such as folic acid for the neural tube.', '**Mixed or too little evidence:** omega-3, probiotics, aromatherapy and hypnosis.'] } ] }
 ],
 hy: [
  ['No complementary treatment is **first line** in the perinatal period.', '465–466'],
  ['**St. John’s wort** is **not recommended** in pregnancy or breastfeeding (safety).', '465–466'],
  ['**Yoga** can prevent and reduce depressive symptoms in pregnancy (second line, level 2).', '465–466'],
  ['**Folic acid and iron** do not treat depression. Give them for their usual reasons.', '465'],
  ['**Omega-3** has mixed results, so there is no recommendation.', '465–466']
 ],
 cards: [
  ['first', 'Which complementary treatment is first line in the perinatal period?', 'None. The evidence is of low quality.', '465–466'],
  ['sjw', 'St. John’s wort in pregnancy or breastfeeding?', 'Not recommended, because of possible harm.', '465–466'],
  ['yoga', 'Which complementary treatment can prevent depressive symptoms in pregnancy?', 'Yoga (second line, level 2).', '465–466'],
  ['vitd', 'Vitamin D for postpartum depressive symptoms?', 'Second line: 1,000 IU daily for 6 months (one trial).', '465–466'],
  ['saf', 'Why is saffron only third line?', 'One small trial with a very high risk of bias.', '465–466'],
  ['om3', 'Omega-3 for perinatal depression?', 'Mixed results, so no recommendation.', '465–466'],
  ['fol', 'Does folic acid treat perinatal depression?', 'No (level 2 negative). It is still used to prevent neural tube defects.', '465']
 ],
 quiz: [
  { id: 'q1', q: 'A pregnant patient with mild low mood wants something “natural” and has bought St. John’s wort. What do you say?', c: ['It is first line for mild depression', 'Do not take it now; yoga is a better-supported option', 'It is safe if taken at night', 'Take it with an SSRI'], a: 1, why: 'St. John’s wort is not recommended in pregnancy. Yoga is second line for depressive symptoms.', w: ['True for mild MDD in other adults, not in pregnancy.', '', 'Timing does not make it safe.', 'This adds an interaction risk.'], p: '465–466' },
  { id: 'q2', q: 'Why may a depressed pregnant patient still need folic acid?', c: ['It treats depression', 'It helps prevent neural tube defects', 'It treats anxiety', 'It replaces an SSRI'], a: 1, why: 'It does not work for depression, but has its own place in pregnancy.', w: ['Level 2 negative.', '', 'No evidence for this.', 'It does not.'], p: '465' }
 ],
 glossary: []
});

CM.section({ g: 'per', id: 'p9',
 read: [
  { id: 'c9risk', t: 'Assess risk every time', p: '465–467', b: [
    { p: 'High-risk states can come without any past psychiatric history. Ask about **the patient, the pregnancy, the baby and older children**.' },
    { ul: ['Suicidal thoughts, intent, plan and access to means. Is there a safety plan?', 'Thoughts of harming the baby. Are they **unwanted** or **intended**?', 'Delusions, hallucinations and disorganization.', 'Can she care for herself and the children? Any neglect or abuse?', 'Collateral history, and who can help.'] },
    { p: 'If anyone is in danger, send her to an emergency service and call in specialists. Follow your local laws on admission and child protection.' } ] },
  { id: 'c9ppp', t: 'Postpartum psychosis: recognize it', p: '467', b: [
    { p: '1 to 2 in 1,000 births. It carries a risk of **suicide and infanticide**, so it is an **emergency**. It is strongly linked to **bipolar disorder**.' },
    { ul: ['**Onset:** usually in the **first week**, almost always within 4 weeks.', '**Picture:** mood and psychotic symptoms together, such as delusions, hallucinations, irritability, mood swings, agitation or catatonia. It can change fast and look like **delirium**.', '**Risk factors:** bipolar disorder in the patient or family, and a past postpartum psychosis.'] },
    { p: 'Exclude other causes: full physical and neurological examination, basic blood tests and a urine drug screen. EEG or imaging if you suspect seizures, brain injury, encephalitis or a similar condition. Consider psychotic depression, schizophrenia and intoxication too.' } ] },
  { id: 'c9prev', t: 'Postpartum psychosis: prevent it', p: '467', b: [
    { ul: ['Teach the patient and family about the risk **before or during** pregnancy.', 'Offer a prevention plan: **consider preventive medication**, and **protect sleep** (level 4).', '**Lithium** has the best evidence, mostly after a past postpartum psychosis or in bipolar I disorder (level 4).', 'Bipolar disorder, well on an antimanic or antipsychotic? **Continue it** after birth (level 4).', 'Consider a longer hospital stay to watch for early signs.'] } ] },
  { id: 'c9treat', t: 'Postpartum psychosis: treat it', p: '467–468', b: [
    { warn: 'Do **not** leave her alone, above all with the baby, until the risk assessment is complete. The article says this for possible psychosis with thoughts of harming herself or the baby (level 4). Almost everyone needs admission.' },
    { ol: ['**Antipsychotic**, with or without an occasional benzodiazepine such as lorazepam for sleep or agitation (level 4).', 'Consider adding **lithium** for a better response and to prevent relapse. Discuss breastfeeding.', '**ECT** if speed is needed, drugs are not enough, or it worked before.', 'Known bipolar disorder: use what worked before, then the lines for mania.', 'Keep the antimanic drug for at least **12 months**, with follow-up for at least 6 to 12 months (level 4).'] },
    { p: 'Breastfeeding may need to pause for the sake of both. Peer support helps in recovery.' } ] },
  { id: 'c9agi', t: 'Acute agitation', p: '468', b: [
    { p: 'Move from the least to the most restrictive step (level 4).' },
    { ol: ['**Talk** her down.', 'Offer **oral** medication. **Lorazepam** is preferred to longer-acting benzodiazepines.', 'If severe or psychotic, combine an **antipsychotic** with a benzodiazepine. Options: olanzapine (dissolving or IM), quetiapine (oral, slower) and **haloperidol** (oral, IM or IV; minimal perinatal risk). Less is known about ziprasidone and loxapine.', 'If violence is imminent, use restraint for the **shortest time possible**. In the second and third trimesters, position her to avoid pressure on the **vena cava**, and monitor the fetus if you can.'] } ] },
  { id: 'c9sui', t: 'Suicide risk', p: '468', b: [
    { p: 'Up to **8%** have suicidal thoughts. Most do not attempt suicide, but it is a **leading cause of maternal death**. Asking does not raise the risk.' },
    { ul: ['Ask about frequency, plan, intent and means. **Always ask about intent to end the life of the fetus or baby.**', 'The danger is highest in severe depression, mania or mixed states, psychosis and intoxication.', '**High or imminent risk:** admit, involuntarily if needed.', '**Otherwise:** treat the illness, remove means, oversee medicines, involve the family, and write a safety plan. Review it at **every** visit.'] } ] },
  { id: 'c9harm', t: 'Thoughts of harming the baby', p: '469', b: [
    { table: { stack: 1, cap: 'Two very different situations', head: ['', 'Unwanted (ego-dystonic)', 'Dangerous (ego-syntonic)'], rows: [ ['**The thought**', 'Intrusive image or idea that horrifies her', 'Makes sense to her, or she intends it'], ['**Distress**', 'High. She may hide it from shame', 'Little, or she explains it by a delusion'], ['**Setting**', 'Common after birth; often obsessional', 'Psychosis, or severe depression with suicidality'], ['**Risk**', 'Low', '**High**'], ['**What to do**', 'Reassure, explain, treat as OCD symptoms', 'Do not leave her alone with children. Emergency care (level 4)'] ] } },
    { tip: 'Say first that such thoughts are common. Shame and fear of losing the child keep mothers silent.' },
    { p: 'Assess fully **before** a child protection referral, because most of these thoughts are not a danger. Harm can also come from extreme frustration, so stay alert for abuse and neglect.' } ] }
 ],
 hy: [
  ['**Postpartum psychosis** is an emergency: risk of **suicide and infanticide**.', '467'],
  ['Onset is usually in the **first week** after birth.', '467'],
  ['Do **not** leave a possibly psychotic mother alone with the baby.', '467'],
  ['First treatment: an **antipsychotic**, with or without **lorazepam**. Then consider lithium or ECT.', '467–468'],
  ['Continue the antimanic drug for at least **12 months**.', '468'],
  ['**Lithium** has the best evidence to **prevent** postpartum psychosis.', '467'],
  ['Unwanted, horrifying thoughts of harming the baby are **low risk**. Intent, no distress or psychosis is **high risk**.', '469'],
  ['Agitation: **talk, then oral lorazepam**, then add an antipsychotic if severe.', '468'],
  ['Restraint late in pregnancy: avoid pressure on the **vena cava**.', '468'],
  ['Suicide is a **leading cause** of maternal death. Asking about it does not raise the risk.', '468']
 ],
 cards: [
  ['on', 'When does postpartum psychosis usually begin?', 'Within the first week after birth, almost always within 4 weeks.', '467'],
  ['rf', 'Strongest risk factors for postpartum psychosis?', 'Personal or family history of bipolar disorder, and a past postpartum psychosis.', '467'],
  ['del', 'Which other picture can postpartum psychosis look like?', 'Delirium, with fluctuating consciousness.', '467'],
  ['work', 'Basic work-up for new postpartum psychosis?', 'Physical and neurological examination, basic blood tests and a urine drug screen. EEG or imaging if indicated.', '467'],
  ['pv', 'Best-supported drug to prevent postpartum psychosis?', 'Lithium (level 4).', '467'],
  ['tx', 'First treatment of postpartum psychosis?', 'Antipsychotic, with or without an occasional benzodiazepine such as lorazepam.', '467'],
  ['ect', 'When is ECT an option in postpartum psychosis?', 'Need for speed, poor response to drugs, or a past good response.', '467–468'],
  ['dur', 'How long do you continue the antimanic drug after postpartum psychosis?', 'At least 12 months.', '468'],
  ['agi', 'Order of steps in acute agitation?', 'De-escalation, oral medication, combination if severe, and restraint only for imminent violence.', '468'],
  ['lor', 'Preferred benzodiazepine for perinatal agitation?', 'Lorazepam.', '468'],
  ['hal', 'Which first-generation antipsychotic suits perinatal agitation?', 'Haloperidol: minimal perinatal risk, and oral, IM or IV forms.', '468'],
  ['sui', 'How many perinatal patients have suicidal thoughts?', 'Up to 8%.', '468'],
  ['ask', 'What must you always ask a suicidal mother?', 'Whether she also intends to end the life of the fetus or baby.', '468'],
  ['ego', 'Ego-dystonic versus ego-syntonic thoughts of harming the baby?', 'Dystonic: unwanted and distressing, low risk. Syntonic: intended or not distressing, high risk.', '469'],
  ['cps', 'Thoughts of harming the baby: refer to child protection at once?', 'Assess fully first. Most are intrusive and not dangerous.', '469']
 ],
 quiz: [
  { id: 'q1', q: 'Six days after birth, Ana has not slept for 3 days. She says the baby is a saint who must be sent back to heaven. She is calm. What is the first step?', c: ['Outpatient review next week', 'Do not leave her alone with the baby, and admit her as an emergency', 'Reassure her: such thoughts are common', 'Start CBT'], a: 1, why: 'Delusions about the baby and no distress mean postpartum psychosis with a high risk of harm.', w: ['Far too late.', '', 'Reassurance is for unwanted, distressing thoughts.', 'Psychosis needs urgent medical treatment.'], p: '467, 469' },
  { id: 'q2', q: 'A mother tearfully admits that she sees images of dropping her baby. She is horrified and has stopped carrying him on the stairs. She is not depressed or psychotic. What fits best?', c: ['High risk: remove the baby', 'Low risk: intrusive, obsessional thoughts. Explain and treat', 'Postpartum psychosis', 'Baby blues'], a: 1, why: 'Unwanted, distressing thoughts with avoidance and no intent are obsessional and low risk.', w: ['Separation is not needed, and may do harm.', '', 'There are no psychotic symptoms.', 'Blues do not explain intrusive images and avoidance.'], p: '469' },
  { id: 'q3', q: 'A woman with bipolar I disorder had postpartum psychosis after her first child. She is pregnant again and takes nothing. Which preventive drug has the best evidence?', c: ['Lithium', 'Sertraline', 'Valproic acid', 'Lorazepam'], a: 0, why: 'Lithium has the best evidence for prevention, with a plan to protect sleep.', w: ['', 'An antidepressant does not prevent it.', 'Not recommended in pregnancy.', 'It is only for short-term agitation or sleep.'], p: '467' },
  { id: 'q4', q: 'At 32 weeks, a manic patient hits staff after refusing oral medicine, and 4-point restraint cannot be avoided. What must the team do?', c: ['Lay her flat on her back', 'Position her to avoid pressure on the vena cava', 'Leave the restraints on overnight', 'Avoid all medication'], a: 1, why: 'Late in pregnancy the uterus can compress the vena cava. Use the shortest time possible, with fetal monitoring if available.', w: ['This compresses the vena cava.', '', 'Shortest time possible.', 'Medication is part of care.'], p: '468' },
  { id: 'q5', q: 'After acute treatment for postpartum psychosis, for how long should the antimanic drug continue?', c: ['2 weeks', '3 months', 'At least 12 months', 'Until breastfeeding ends'], a: 2, why: 'CANMAT advises a minimum of 12 months to prevent relapse.', w: ['Far too short.', 'Too short.', '', 'Feeding does not decide it.'], p: '468' }
 ],
 glossary: [
  ['Postpartum psychosis', 'An acute mix of psychotic and mood symptoms, usually starting within a week of birth, and strongly linked to bipolar disorder.', '467'],
  ['Ego-dystonic', 'Felt as unwanted and against the person’s own values.', '469'],
  ['Ego-syntonic', 'Felt as acceptable or right, without distress.', '469']
 ]
});

CM.section({ g: 'per', id: 'p10',
 read: [
  { id: 'c10how', t: 'Fathers and co-parents get ill too', p: '469', b: [
    { ul: ['**Depressive symptoms:** 8 to 10% of fathers.', '**Anxiety symptoms:** about 11%.', '**Risk factors:** past mental illness, conflict in the relationship, money problems and **unemployment**. Depression in the **mother** is a strong one.'] },
    { p: 'A depressed or anxious father slightly raises the child’s risk of emotional and behavioural problems, even after the mother’s health is taken into account.' },
    { p: 'Less is known about co-parents in sexual and gender minorities. Rates of depressive symptoms may be higher, and health services often overlook them.' } ] },
  { id: 'c10do', t: 'What you can do', p: '469–470', b: [
    { p: 'Whoever treats the mother or the child should also pay attention to the co-parent (level 4). Many will not speak up, because they do not know it happens, fear judgement, or feel that the mother’s needs come first.' },
    { ul: ['The **EPDS** can help detect depression in fathers, at a **lower cut-off of 7 to 10** (level 3).', '**Treatment:** there are no randomized trials in depressed co-parents. Programmes studied so far were mostly educational, for people who were not ill, with unclear results.'] } ] }
 ],
 hy: [
  ['About **8 to 10%** of fathers have significant perinatal depressive symptoms.', '469'],
  ['Depression in the **mother** is a strong risk factor for depression in the father.', '469'],
  ['EPDS cut-off in fathers: **7 to 10**, lower than in mothers (11).', '438, 469'],
  ['There are **no randomized trials** of treatment for depressed fathers or co-parents.', '469–470']
 ],
 cards: [
  ['rate', 'How common are perinatal depressive symptoms in fathers?', '8 to 10%.', '469'],
  ['rf', 'Risk factors for depression in fathers?', 'Past mental illness, relationship distress, financial problems, unemployment, and depression in the mother.', '469'],
  ['epds', 'EPDS cut-off in fathers?', '7 to 10, lower than the 11 used in mothers.', '438, 469'],
  ['who', 'Who should look after the co-parent’s mental health?', 'Anyone treating the birthing parent or the child should pay attention to it.', '469'],
  ['tx', 'What is known about treating depressed co-parents?', 'No randomized trials have tested treatment in this group.', '469–470']
 ],
 quiz: [
  { id: 'q1', q: 'A mother is being treated for postpartum depression. Her husband lost his job and looks exhausted. What is best?', c: ['Focus only on the mother', 'Ask about his mood; the EPDS can help, with a lower cut-off', 'Tell him that fathers do not get depressed', 'Prescribe her medicine to him'], a: 1, why: 'Her depression and his unemployment both raise his risk.', w: ['CANMAT asks clinicians to attend to the co-parent.', '', '8 to 10% have significant symptoms.', 'He needs his own assessment.'], p: '469' },
  { id: 'q2', q: 'A father scores 9 on the EPDS. What does this mean?', c: ['Normal, because the cut-off is 11', 'Possible depression, because the cut-off in fathers is 7 to 10', 'Severe depression', 'The EPDS cannot be used in men'], a: 1, why: 'Studies in fathers support a cut-off between 7 and 10. Assess him further.', w: ['11 is the cut-off for mothers.', '', 'A score does not diagnose, and this one is not high.', 'It has been studied in fathers.'], p: '438, 469' }
 ],
 glossary: []
});
