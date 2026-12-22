/* Data for js/extras.js (1.5.0): next-step finder, numbers, one-page summaries, disagreements in the article, same drug in bipolar I and II.
   Everything comes from Yatham et al. 2018; p = journal page. */
/* Next-step finder. l = line whose treatments are listed; ol = the guideline's own order; first = do this first; say = points; stop = no treatment list. */
CM.next = {
  mania: { opts: [
    { id: 'new', t: 'Not treated yet', step: 'Step 1, then Step 2', first: 'Stop any antidepressant. Rule out substance, medication and medical causes. Assess suicide risk, safety and where to treat.', say: ['First manic symptoms ever, while on an antidepressant? Stop it, watch for a period, get collateral history and confirm the diagnosis before you decide on antimanic treatment. If bipolar disorder is already diagnosed, start antimanic treatment at once.', 'Choose the route: one drug, or a combination if the patient needs a fast response, is severely ill or psychotic, or responded only partly before. Weigh tolerability and what the patient will accept.', 'Then start at the top of that list. Reasons not to start with lithium include mixed features, substance use and past non-response.'], l: 1, p: '109–113' },
    { id: 'early', t: 'On treatment, but the trial is not adequate yet', step: 'Stay on Step 2', first: 'Optimize the dose, check adherence and look for substance use.', say: ['Expect some response within 1 to 2 weeks at a therapeutic dose.'], p: '112' },
    { id: 'one', t: 'No response after 2 weeks at a therapeutic dose', step: 'Step 3', first: 'Exclude poor adherence and substance use.', say: ['Switch to or add another first-line treatment.', 'Do not add paliperidone or ziprasidone to lithium or divalproex.'], l: 1, p: '112' },
    { id: 'many', t: 'Several first-line strategies have failed', step: 'Step 4', say: ['Add on or switch to second line. The order applies here too, so olanzapine comes first.', 'Do not add ziprasidone to lithium or divalproex.'], l: 2, p: '112' },
    { id: 'all', t: 'All first- and second-line treatments have failed, alone and combined', step: 'Step 5', say: ['Third-line treatments are listed alphabetically, not ranked.'], l: 3, p: '112–113' } ] },
  dep: { opts: [
    { id: 'new', t: 'Not treated yet', step: 'Step 1, then Step 2', first: 'Rule out substance, medication and medical causes. Assess suicide risk.', say: ['Quetiapine is the guideline’s named choice for an untreated episode, unless it has failed or was not tolerated before.', 'If stopping a drug seems to have triggered the episode, consider restarting it.'], l: 1, p: '115–117' },
    { id: 'li', t: 'Depressed while taking lithium', step: 'Step 2, then Step 3', first: 'Bring the lithium level to 0.8 to 1.2 mEq/L and check adherence.', say: ['Still depressed? The guideline gives its own order for this situation:'], ol: ['Add lurasidone', 'Add lamotrigine', 'Add quetiapine', 'Switch to quetiapine', 'Switch to lurasidone'], p: '117–118' },
    { id: 'early', t: 'On first-line treatment, but the trial is not adequate yet', step: 'Stay on Step 2', first: 'Reach the target dose and check adherence.', say: ['Targets: quetiapine 300 mg/day, lithium 0.8 to 1.2 mEq/L, lamotrigine at least 200 mg/day.', 'No early improvement at 2 weeks predicts non-response, except with lamotrigine.'], p: '118' },
    { id: 'one', t: 'An adequate first-line trial has failed', step: 'Step 3', say: ['Try another first-line treatment.', 'All else equal, switch rather than add. Add instead if the current drug still does another job, such as preventing mania.'], l: 1, p: '118' },
    { id: 'many', t: 'All first-line options have had adequate trials', step: 'Step 4', say: ['Antidepressants (an SSRI or bupropion) are only ever added to lithium, divalproex or an atypical antipsychotic. Ideally avoid them, or use them with great care, with mixed features, recent rapid cycling or a past antidepressant-induced switch.'], l: 2, p: '118–119' },
    { id: 'all', t: 'Several first- and second-line treatments have failed', step: 'Step 5', say: ['Third-line treatments are listed alphabetically, not ranked.', 'SNRIs and MAOIs switch patients to mania more often, so make sure antimanic cover is adequate.'], l: 3, p: '119' },
    { id: 'fast', t: 'A fast response is essential', step: 'Out of the usual order', first: 'Settle safety and medical needs.', say: ['Quetiapine and lurasidone separated from placebo as early as week 1.', 'ECT is second line, but may come earlier when a rapid response is imperative, for example with imminent suicide risk, catatonia or psychosis.', 'Lamotrigine is too slow here.'], p: '118–120' } ] },
  maint: { opts: [
    { id: 'rec', t: 'Recovered on a drug that is first line for maintenance', step: 'Step 2', say: ['Continue that drug, even if others rank higher. The dose may need to come down a little.', 'If an atypical antipsychotic was combined with lithium or divalproex for mania, weigh its risks and benefits again after 6 months of sustained response.'], p: '122' },
    { id: 'new', t: 'Needs maintenance, with no acute response to guide you', step: 'Step 1, then Step 2', first: 'Review past response, family history, comorbidity, predominant polarity and the latest episode.', say: ['Follow the order unless the patient gives you a reason not to.', 'Offer psychoeducation to everyone.'], l: 1, p: '121–124' },
    { id: 'early', t: 'Symptoms return on a first-line drug', step: 'Stay on Step 2', first: 'Optimize the dose and address adherence.', say: ['Up to half of patients do not take medication as prescribed.'], p: '121, 124' },
    { id: 'one', t: 'First-line treatment at an optimal dose is not enough, or not tolerated', step: 'Step 3', say: ['Switch to or add another first-line treatment.'], l: 1, p: '124' },
    { id: 'many', t: 'Several first-line strategies have failed', step: 'Step 4', say: ['Olanzapine leads the second line. Its long-term safety concern is significant.'], l: 2, p: '123–125' },
    { id: 'all', t: 'First- and second-line treatments have not been enough', step: 'Step 5', first: 'Look again at adherence, adequacy of each trial and comorbidity.', say: ['Third-line treatments are listed alphabetically, not ranked.'], l: 3, p: '124–126' },
    { id: 'non', t: 'Does not take oral medication', step: 'Adherence first', first: 'Ask without judging, and use psychoeducation.', say: ['If that fails, offer a long-acting injectable: risperidone every 2 weeks or aripiprazole once monthly.'], p: '121, 126' } ] },
  hypo: { tab: 'Hypomania', opts: [
    { id: 'mild', t: 'Hypomania without impairment', step: 'No step list in the article', first: 'Stop agents that can worsen or prolong it, including antidepressants and stimulants.', say: ['Some patients have no or minimal impairment.', 'Prolonged, relatively severe, mixed or irritable hypomania may impair, so keep reviewing.'], p: '128' },
    { id: 'bad', t: 'Frequent, severe or impairing hypomania', step: 'No step list in the article', first: 'Stop agents that can worsen or prolong it, including antidepressants and stimulants.', say: ['Consider lithium or divalproex, an atypical antipsychotic, or both. This rests on clinical experience.', 'With marked impairment, psychosis or need for admission, the episode is mania.'], p: '108, 126, 128–129' } ] },
  b2d: { opts: [
    { id: 'new', t: 'Not treated yet', step: 'First line', first: 'Rule out substance, medication and medical causes. Assess suicide risk, which is as high as in bipolar I.', say: ['Quetiapine is the only first-line treatment.'], l: 1, p: '115, 127–129' },
    { id: 'one', t: 'Quetiapine failed, or does not suit the patient', step: 'Second line, not ranked', say: ['Choose by patient. Lithium: aim for 0.8 to 1.2 mEq/L. Lamotrigine: only if a slow start is acceptable.', 'Sertraline, venlafaxine and bupropion: for pure depression only. Avoid them with mixed symptoms or past antidepressant-induced hypomania. Teach the early signs of hypomania and monitor closely.', 'ECT: for refractory illness or when a fast response is needed.'], l: 2, p: '126–129' },
    { id: 'many', t: 'First- and second-line treatments have failed', step: 'Third line, not ranked', say: ['Ziprasidone is only for depression with mixed hypomania.', 'Fluoxetine, tranylcypromine and other antidepressants: pure depression only. Avoid them with mixed symptoms or past antidepressant-induced hypomania.', 'IV ketamine may be considered in refractory illness.'], l: 3, p: '126–127, 129' },
    { id: 'fast', t: 'A fast response is essential', step: 'Out of the usual order', first: 'Settle safety and medical needs.', say: ['ECT is a good option (second line, level 3).', 'IV ketamine has a rapid onset (third line, level 3).'], p: '129' } ] },
  b2m: { opts: [
    { id: 'rec', t: 'Recovered on a drug', step: 'Let the acute response guide you', say: ['Quetiapine, lithium and lamotrigine are first line, so continuing one that worked fits the guideline.', 'Venlafaxine is second line, with data from patients who had already responded to it.'], p: '128–130' },
    { id: 'new', t: 'Needs maintenance, with no acute response to guide you', step: 'First line, not ranked', say: ['All three are used as monotherapy.'], l: 1, p: '128–130' },
    { id: 'one', t: 'First-line treatments have not worked', step: 'Second line', say: ['The article gives no step list for bipolar II. Venlafaxine is an antidepressant, so weigh mixed symptoms and past switching.', 'The text also calls fluoxetine second line, although Table 20 puts it third.'], l: 2, p: '127–128, 130' },
    { id: 'many', t: 'First- and second-line treatments have failed', step: 'Third line, not ranked', say: ['Risperidone is mainly for preventing hypomania.'], l: 3, p: '128, 130' } ] }
};
/* Numbers: [group, question, answer, page, wrong choices] */
CM.numbers = CM.from('bd', [
  ['Time to act', 'Mania: how long at a therapeutic dose before you switch or add?', '2 weeks', '112', ['5 days', '6 weeks', '3 months']],
  ['Time to act', 'Bipolar I depression: when does lack of early improvement predict non-response?', '2 weeks', '118', ['3 days', '6 weeks', '12 weeks']],
  ['Time to act', 'Maintenance: how long is the added antipsychotic clearly useful after mania?', 'First 6 months', '122', ['First 2 weeks', 'First 5 years', 'Lifelong']],
  ['Targets', 'Suggested serum lithium in bipolar depression, types I and II', '0.8 to 1.2 mEq/L', '117–118, 127', ['0.4 to 0.6 mEq/L', '0.6 to 0.8 mEq/L', '1.2 to 1.6 mEq/L']],
  ['Targets', 'Suggested quetiapine target in bipolar I depression', '300 mg/day', '118', ['100 mg/day', '600 mg/day', '800 mg/day']],
  ['Targets', 'Suggested lamotrigine target in bipolar I depression', 'At least 200 mg/day', '118', ['At least 25 mg/day', 'At least 100 mg/day', 'At least 400 mg/day']],
  ['Targets', 'Paliperidone dose behind its level 1 rating in acute mania', 'Above 6 mg', '112', ['Above 1 mg', 'Above 3 mg', 'Above 12 mg']],
  ['Diagnosis', 'Shortest duration of mania, if not admitted', '1 week', '108', ['4 days', '2 weeks', '1 month']],
  ['Diagnosis', 'Shortest duration of hypomania', '4 days', '126', ['2 days', '7 days', '14 days']],
  ['Diagnosis', 'Shortest duration of a major depressive episode', '2 weeks', '114', ['4 days', '1 week', '1 month']],
  ['Diagnosis', 'Episodes a year that define rapid cycling', '4 or more', '114', ['2 or more', '3 or more', '6 or more']],
  ['Diagnosis', 'Age of first depression below which bipolarity is more likely', 'Before 25', '115', ['Before 12', 'Before 40', 'Before 50']],
  ['Diagnosis', 'How long a correct bipolar diagnosis can take', 'Up to 10 years', '102', ['Up to 1 year', 'Up to 3 years', 'Up to 25 years']],
  ['Diagnosis', 'Patients first given a psychotic disorder diagnosis', 'Up to 30%', '102–103', ['Up to 5%', 'Up to 60%', 'Up to 90%']],
  ['Diagnosis', 'Past depressive episodes that suggest bipolarity', '5 or more', '103', ['2 or more', '3 or more', '10 or more']],
  ['Diagnosis', 'Age after which a first mania calls for an organic work-up', 'After 50', '101', ['After 18', 'After 25', 'After 35']],
  ['How common', 'Lifetime prevalence of the whole bipolar spectrum', '2.4%', '100', ['0.1%', '10%', '25%']],
  ['How common', 'Average age at onset', 'About 25', '100', ['About 12', 'About 40', 'About 55']],
  ['How common', 'Share of life patients spend with symptoms', 'About half', '101', ['About 5%', 'About 15%', 'About 90%']],
  ['Response', 'Patients who respond to one antimanic drug in 3 to 4 weeks', 'About 50%', '110', ['About 10%', 'About 25%', 'About 80%']],
  ['Response', 'Extra patients who respond to combination therapy in mania', 'About 20%', '112', ['About 5%', 'About 40%', 'About 60%']],
  ['Response', 'Patients with mania who improve markedly with ECT', 'Up to 80%', '112', ['Up to 20%', 'Up to 40%', 'Up to 60%']],
  ['Response', 'Response to lithium with a lithium-responsive relative', '67%', '125', ['15%', '35%', '95%']],
  ['Response', 'Response to lithium without one', '35%', '125', ['5%', '67%', '90%']],
  ['Recurrence', 'Yearly recurrence on treatment', '19 to 25%', '121', ['1 to 5%', '50 to 60%', '80 to 90%']],
  ['Recurrence', 'Yearly recurrence on placebo', '23 to 40%', '121', ['5 to 10%', '60 to 75%', '90 to 95%']],
  ['Recurrence', 'Recurrence within 3 to 5 months of stopping lithium', '50 to 90%', '121', ['5 to 10%', '19 to 25%', '30 to 40%']],
  ['Recurrence', 'Average drop in recurrence with psychosocial treatment', 'About 15%', '121', ['About 1%', 'About 50%', 'About 75%']],
  ['Recurrence', 'Bipolar II: lower risk of any relapse on quetiapine than placebo', '67%', '129', ['10%', '35%', '95%']],
  ['Recurrence', 'Bipolar II: lower risk of depressive relapse on quetiapine than placebo', '72%', '129', ['10%', '35%', '95%']],
  ['Suicide', 'Share of bipolar suicide deaths and attempts that fall in the depressive phase', 'More than 70%', '115', ['About 20%', 'About 35%', 'About 50%']],
  ['Suicide', 'Identified patients with bipolar disorder who die by suicide', 'About 6 to 7%', '103', ['About 0.1%', 'About 20%', 'About 40%']],
  ['Suicide', 'Patients who report an attempt in the past year', '16%', '103', ['1%', '43%', '70%']],
  ['Suicide', 'Share of suicides within 6 weeks of discharge', '26%', '103', ['1%', '5%', '75%']],
  ['Suicide', 'Share of suicides during a hospital stay', '14%', '103', ['0.5%', '45%', '70%']],
  ['Suicide', 'Bipolar II patients who attempt suicide in their lifetime', 'About 1 in 3', '128', ['About 1 in 25', 'About 1 in 100', 'About 9 in 10']],
  ['Suicide', 'Bipolar II patients who die by suicide', '1 in 25', '128', ['1 in 3', '1 in 200', '1 in 1000']],
  ['Therapy dose', 'Barcelona group psychoeducation', '21 sessions over 6 months', '106', ['3 sessions over 1 month', '6 sessions over 6 weeks', '50 sessions over 2 years']],
  ['Therapy dose', 'Life Goals group psychoeducation, phase I', '6 weekly sessions', '106', ['2 weekly sessions', '21 weekly sessions', '30 weekly sessions']],
  ['Therapy dose', 'Individual psychoeducation, to count as first line', 'At least 5 sessions', '106', ['At least 1 session', 'At least 12 sessions', 'At least 20 sessions']],
  ['Therapy dose', 'Typical course of CBT', '20 sessions over 6 months', '106', ['5 sessions over 5 weeks', '24 sessions over 9 months', '40 sessions over 1 year']],
  ['Therapy dose', 'Family-focused therapy', '21 sessions over 9 months', '107', ['6 sessions over 6 weeks', '10 sessions over 3 months', '40 sessions over 2 years']],
  ['Therapy dose', 'IPSRT', '24 sessions over 9 months', '107', ['6 sessions over 6 weeks', '12 sessions over 3 months', '50 sessions over 2 years']],
  ['Serum levels', 'When to draw a serum level after the last dose', 'About 12 hours', '142', ['About 2 hours', 'About 6 hours', 'About 24 hours']],
  ['Serum levels', 'Acute lithium target in older adults', '0.4 to 0.8 mEq/L', '142', ['0.1 to 0.3 mEq/L', '0.8 to 1.2 mEq/L', '1.2 to 1.5 mEq/L']],
  ['Serum levels', 'Lithium level that may be enough in maintenance', '0.6 to 1 mEq/L', '142', ['0.1 to 0.3 mEq/L', '1.2 to 1.5 mEq/L', '1.5 to 2 mEq/L']],
  ['Serum levels', 'Wait after a lithium dose change before a level', 'About 5 days', '142', ['About 12 hours', 'About 2 days', 'About 14 days']],
  ['Serum levels', 'Acute divalproex target', '50 to 100 µg/mL', '142', ['5 to 10 µg/mL', '20 to 40 µg/mL', '150 to 200 µg/mL']],
  ['Monitoring', 'Age above which a baseline ECG is advised for everyone', 'Over 40', '141', ['Over 18', 'Over 30', 'Over 65']],
  ['Monitoring', 'Weighing on an atypical antipsychotic', 'Monthly for 3 months, then every 3 months', '142', ['Once a year', 'Every 6 months', 'Weekly for a year']],
  ['Monitoring', 'Glucose, lipids and blood pressure on an atypical antipsychotic', 'At 3 and 6 months, then yearly', '142', ['Weekly for 3 months', 'Every 2 years', 'Only at the start']],
  ['Monitoring', 'Blood count and liver tests in the first year of divalproex', 'Every 3 to 6 months', '142', ['Every week', 'Only once', 'Every 9 to 12 months']],
  ['Monitoring', 'Carbamazepine levels', 'Every 6 to 12 months', '142', ['Every week', 'Every month', 'Every 5 years']],
  ['Side effects', 'Long-term lithium users with polyuria', 'More than 70%', '144', ['About 1%', 'About 10%', 'About 30%']],
  ['Side effects', 'Nephrogenic diabetes insipidus on lithium', '20 to 40%', '144', ['Less than 1%', '3 to 5%', '60 to 80%']],
  ['Side effects', 'eGFR threshold, on two readings in a row, for a nephrology consult', 'Below 45', '144', ['Below 90', 'Below 75', 'Below 15']],
  ['Side effects', 'Serious rash on lamotrigine', '0.3 to 1%', '145', ['0.001%', '10 to 15%', '20 to 30%']],
  ['Side effects', 'Serious rash on lamotrigine with a 25 mg start and slow titration', 'As low as 1 in 5,000', '145', ['As low as 1 in 10', 'As low as 1 in 100', 'As low as 1 in 500,000']],
  ['Side effects', 'When carbamazepine rash is most likely', 'First 8 weeks', '145', ['First 24 hours', 'After 1 year', 'After 5 years']],
  ['Side effects', 'White cell changes on clozapine, probably or definitely drug-induced', 'About 0.18%', '144', ['About 5%', 'About 18%', 'About 40%']],
  ['Side effects', 'Sedation on atypical antipsychotics (placebo 8 to 13%)', '30 to 50%', '145', ['1 to 3%', '8 to 13%', '80 to 90%']]
]);
/* One-page summaries: watch-outs per phase (lines come from the tables). */
CM.watch = {
  mania: [['Stop antidepressants.', '110'], ['Send baseline tests as soon as the patient can cooperate.', '110, 141–142'], ['Exclude akathisia before you treat agitation.', '109'], ['Do not add paliperidone or ziprasidone to lithium or divalproex.', '112'], ['No response at 2 weeks: optimize, then change.', '112'], ['Mixed features: prefer an atypical antipsychotic or divalproex.', '114'], ['Caution with divalproex and carbamazepine in women of childbearing age.', '111, 113']],
  dep: [['Never an antidepressant alone.', '118–119'], ['Mixed features, recent rapid cycling or a past switch: ideally avoid antidepressants.', '118'], ['Lithium needs 0.8 to 1.2 mEq/L.', '117–118'], ['Do not judge lamotrigine at 2 weeks.', '118'], ['Need speed? Quetiapine or lurasidone, and consider ECT early.', '120']],
  maint: [['Keep a first-line drug that worked in the acute phase.', '122'], ['Added antipsychotic: review at 6 months.', '122'], ['Long-term antidepressants are not recommended, but withdrawing one may destabilize a patient who is stable on a combination.', '122'], ['Caution with divalproex and carbamazepine in women of childbearing age.', '123'], ['Lamotrigine alone does not suit frequent mania. Aripiprazole is not shown to prevent depression.', '124–125'], ['If lithium has to stop, taper it. Rapid withdrawal is riskier.', '121'], ['Lithium: check its level, thyroid, kidney function and calcium.', '142'], ['Atypicals: check weight, blood pressure, glucose and lipids.', '142'], ['Psychoeducation for everyone.', '121']],
  b2d: [['Antidepressants only for pure depression.', '127'], ['Avoid them with mixed symptoms or past antidepressant-induced hypomania.', '127'], ['Lithium needs 0.8 to 1.2 mEq/L.', '127, 129'], ['Ziprasidone only for depression with mixed hypomania.', '129'], ['Suicide risk is similar to bipolar I.', '127–128']],
  b2m: [['Let the acute response guide you.', '129'], ['Positive lithium trials used 0.8 to 1.2 mEq/L.', '129'], ['Quetiapine did not significantly delay hypomania.', '129'], ['Risperidone is mainly for preventing hypomania.', '128, 130']]
};
/* Where the article disagrees with itself: [section, topic, one place, the other place, what this app does] */
CM.clash = [
  ['2', 'Factors linked to suicide deaths', 'Text p. 103: only male sex and a first-degree family history of suicide are significant', 'Table 8 (p. 105): also lists older age, hopelessness, agitation, anxiety disorder, past attempts and others', 'Shows the table, and names the two factors from the text.'],
  ['2', 'Rapid cycling and seasonal pattern', 'Table 5 (p. 102): they describe the course, not an episode', 'Text pp. 109 and 114: listed among specifiers that can accompany an episode', 'Follows the table.'],
  ['2', 'Activity level in a depressed patient', 'Table 6 (p. 103): increased activity suggests unipolar', 'Same table: psychomotor agitation suggests bipolar', 'Shows both. Agitation is the clue the text repeats (p. 102).'],
  ['2', 'Where psychiatric comorbidity is described', 'Text p. 103: “Section 6”', 'It is in Section 7 (p. 137)', 'Cites the pages directly.'],
  ['4', 'Table of suicide risk factors', 'Text p. 115: “Table 9”', 'Table 9 is the chronic disease model. The risk factors are in Table 8 (p. 105)', 'Points to Table 8.'],
  ['3', 'Best evidence for injected or inhaled agents in agitation', 'Text p. 109: level 2', 'Table 11 and the same page: inhaled loxapine is level 1', 'Follows the table.'],
  ['3', 'Lithium + divalproex in mania', 'Text p. 112: uncontrolled trials, level 3', 'Table 1: uncontrolled trials are level 4', 'Keeps the published level 3.'],
  ['3', 'Footnotes for aripiprazole and paliperidone in Table 12', 'The rows carry footnote a, which is about combination therapy', 'Footnote b has the wording that fits', 'Uses the wording of footnote b.'],
  ['4', 'ECT in bipolar I depression', 'Table 14: level 4', 'Text p. 118: level 3', 'Shows the table. The drill accepts both.'],
  ['4', 'Cariprazine in bipolar I depression', 'Table 14: level 1', 'Text p. 119: level 2', 'Shows the table. The drill accepts both.'],
  ['4', 'rTMS in bipolar I depression', 'Table 15: level 2', 'Text p. 119: level 3', 'Shows the table. The drill accepts both.'],
  ['4', 'Light therapy with total sleep deprivation', 'Table 15: level 3, with or without it', 'Text p. 119: level 2 with it', 'Follows the table.'],
  ['4', 'Ziprasidone in bipolar I depression', 'Text p. 119: not recommended', 'Table 15: left out', 'Lists it as not recommended.'],
  ['4', 'IPSRT in acute bipolar depression', 'Table 10 (p. 107): level 2', 'Text p. 115: level 3', 'Third line either way.'],
  ['4', 'Carbamazepine in acute depression', 'Table 15 and text p. 119: level 2', 'Tables 12 and 17: level 3', 'Uses level 2 for depression. The mania and maintenance maps show their own tables.'],
  ['4', 'Ziprasidone + Li/DVP in acute depression', 'Text p. 119: level 1 negative, alone or added', 'Table 17: level 3 negative', 'Uses the text for depression.'],
  ['4', 'Seasonal pattern', 'Section 4 is about depression', 'Its seasonal paragraph (p. 121) says “manic episodes”', 'Notes it as a probable carry-over.'],
  ['5', 'Psychoeducation in maintenance', 'Table 10 (p. 107): level 2', 'Text p. 121: level 1', 'First line either way. Uses the maintenance section.'],
  ['5', 'Lamotrigine in acute depression', 'Table 14: level 2', 'Table 17: level 1', 'Shows Table 14 for depression and names the difference.'],
  ['5', 'Lurasidone + Li/DVP in acute depression', 'Table 14: level 1', 'Table 17: level 2', 'Shows Table 14 for depression and names the difference.'],
  ['5', 'Carbamazepine, acute tolerability', 'Tables 12 and 24: +', 'Table 17: ++', 'Shows Table 24 and names the difference on the drug page.'],
  ['5', 'Carbamazepine, maintenance safety', 'Tables 12 and 24: ++', 'Table 17: +', 'Shows Table 24 and names the difference on the drug page.'],
  ['6', 'Bupropion in bipolar II depression', 'Table 19: second line (level 2) and also third line (level 4), both adjunctive', 'Text p. 129: third line, adjunctive. Figure 6: second line, as monotherapy', 'Shows both table rows. Left out of the drill.'],
  ['6', 'Fluoxetine in bipolar II maintenance', 'Table 20: third line', 'Text p. 130: second line', 'Shows the table. The drill accepts both.'],
  ['6', 'Divalproex in bipolar II maintenance', 'Table 20: level 3', 'Text p. 130: level 4', 'Shows the table. The drill accepts both.'],
  ['6', 'Ketamine in bipolar II depression', 'Table 19: IV or sublingual, with a footnote mark that has no footnote', 'Text p. 129: IV only', 'Names both routes.'],
  ['6', 'Length of the lithium and lamotrigine trial', 'Figure 5 (p. 127): 6 weeks', 'Figure 7 (p. 128): 16 weeks', 'Uses 16 weeks and says so.'],
  ['8', 'Kidney checks on lithium', 'Text p. 142: at 6 months, then at least yearly', 'Text p. 144: creatinine, ideally with eGFR, at least every 3 to 6 months', 'Shows both, and suggests the shorter interval.'],
  ['8', 'Unit of the divalproex target', 'Text p. 142: 350–700 “mM/L”', 'Same line: 50–100 µg/mL, which matches 350–700 µmol/L, not mM/L', 'Uses 50 to 100 µg/mL.'],
  ['8', 'Bupropion, safety and tolerability', 'Table 14, in one row with SSRIs: acute safety −, long-term tolerability +', 'Table 24, on its own: acute safety +, long-term tolerability −', 'Shows Table 24 on the bupropion page.'],
  ['8', 'Where metabolic risk is described earlier', 'Text pp. 144 and 146: “Section 6”', 'It is in Section 7 (pp. 140–141)', 'Cites the pages directly.']
];
/* Same drug, different answer: the contrasts worth learning, and the card that explains each */
CM.contrast = {
  dep: [
    ['Antidepressant alone', 'Not recommended', 'Sertraline and venlafaxine are second line, for pure depression', '118–119, 126–127', 'b-ad'],
    ['Lithium', 'First line', 'Second line', '116–117, 126–127', 'b-li'],
    ['Lamotrigine', 'First line', 'Second line', '116–117, 126, 128', 'b-ltg'],
    ['Lurasidone', 'First line', 'Not listed', '116, 126', ''],
    ['Olanzapine', 'Third line', 'No specific recommendation', '119, 129', ''],
    ['Ziprasidone', 'Not recommended', 'Third line, only with mixed hypomania', '119, 126, 129', '']
  ],
  maint: [
    ['Divalproex', 'First line', 'Third line', '123, 128', 'b-dvp'],
    ['Antidepressants', 'Long-term use not recommended', 'Venlafaxine is second line; others are third line', '122, 128, 130', 'b-ven'],
    ['Aripiprazole', 'First line', 'Not listed', '123, 128', ''],
    ['Olanzapine', 'Second line', 'No specific recommendation', '123, 130', ''],
    ['Lamotrigine in rapid cycling', 'Did not beat placebo', 'More patients stayed stable (post hoc)', '120, 130', 'b-ltgm']
  ]
};
