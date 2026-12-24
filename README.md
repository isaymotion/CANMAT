# CANMAT Study Companion

CANMAT guidelines (bipolar 2018, MDD 2023, perinatal 2024 and OCD 2025) for psychiatry residents: which treatment comes first, what comes next, and why. It runs entirely in the browser, works offline after the first visit, and can be installed on phones and computers.

**Live site:** https://isaymotion.github.io/CANMAT/ (after GitHub Pages is switched on; see below)

App created by Isabella Navarro, MD. Latest version December 2026. isaymotion@gmail.com

## Content

| Document | Section | Status |
|---|---|---|
| Bipolar 2018 (Yatham et al., *Bipolar Disorders* 2018;20:97-170) | 1. How to read the guideline | Ready (1.0.0) |
| | 2. Foundations of management | Ready (1.7.0) |
| | 3. Acute mania | Ready (1.0.0) |
| | 4. Acute bipolar I depression | Ready (1.1.0) |
| | 5. Maintenance | Ready (1.2.0) |
| | 6. Bipolar II disorder | Ready (1.3.0) |
| | 7. Specific populations | Ready (1.8.0) |
| | 8. Safety and monitoring | Ready (1.6.0) |
| MDD 2023 update (Lam et al., *Can J Psychiatry* 2024;69:641-687) | 1. Assessment and diagnosis | Ready (2.0.0) |
| | 2. Principles of care | Ready (2.0.0) |
| | 3. Choosing treatment | Ready (2.0.0) |
| | 4. Digital health | Ready (2.0.0) |
| | 5. Monitoring | Ready (2.0.0) |
| | 6. Maintenance and stopping | Ready (2.0.0) |
| | 7. When treatment fails | Ready (2.0.0) |
| | 8. Neuromodulation | Ready (2.0.0) |
| Perinatal 2024 (Vigod et al., *Can J Psychiatry* 2025;70(6):429-489) | 1. Assessment and finding cases | Ready (2.1.0) |
| | 2. Organizing care | Ready (2.1.0) |
| | 3. Lifestyle | Ready (2.1.0) |
| | 4. Psychosocial support | Ready (2.1.0) |
| | 5. Psychotherapy | Ready (2.1.0) |
| | 6. Medication in pregnancy and breastfeeding | Ready (2.1.0) |
| | 7. Neuromodulation | Ready (2.1.0) |
| | 8. Complementary treatments | Ready (2.1.0) |
| | 9. High-risk situations | Ready (2.1.0) |
| | 10. Fathers and co-parents | Ready (2.1.0) |
| OCD 2025, with ICOCS (Van Ameringen et al., *J Psychiatr Res* 2026;199:404-488) | 1. Reading the guideline | Ready (2.2.0) |
| | 2. Foundations of management | Ready (2.2.0) |
| | 3. Treatments | Ready (2.2.0) |
| | 4. Treatment-resistant OCD | Ready (2.2.0) |
| | 5. Neuromodulation | Ready (2.2.0) |
| | 6. Children and adolescents | Ready (2.2.0) |
| | 7. Other populations | Ready (2.2.0) |
| | 8. What we do not know yet | Ready (2.2.0) |

Study content comes only from the guidelines, in the app's own words, with journal page numbers. Exceptions, labelled in the app: practice cases are invented; Philippine availability (`data/ph.js`) comes from the Philippine National Formulary list of 2 Nov 2022, partly through the PsychDrugs app. All forms and strengths were checked again on 22 Dec 2026 against the same 2022 list. The DOH's live list (pnf.doh.gov.ph) has not been checked.

The perinatal and OCD content was built from the early PDFs. On 22 Dec 2026 the final articles (repository copies at UVic and Hertfordshire) were compared with them: lines of treatment and doses in the tables, recommendation boxes, and a sample of 145 phrases, most with figures. No difference was found. It was not a word-by-word comparison.

For 2.5.0 (22 Dec 2026) the evidence symbols were decoded from the early PDFs and compared with the app: every level in the perinatal and OCD tables matched, and all 232 app statements that mention a level were checked against the text. Table 7a was checked again separately. The symbols in the final, paginated articles have still not been compared.

## Features

- **Read**: short sections with a section list, tap-to-define terms, source notes where the article contradicts itself.
- **Practice**: Climb the ladder, Rank the line, Trap deck, Line and level drill, Flashcards (SM-2), Quiz with a reason for every wrong answer, Timed exam, Group quiz link with QR code, Weak topics with drills.
- **Study plan** (2.3.0): pick guidelines or sections and a finish date; sections are divided over the weeks by length, with the last 1 or 2 weeks for review (plans of 4 or 8 weeks and up). Spread what is left at any time.
- **Teaching mode** (2.3.0): quiz questions, traps, high-yield blanks or why cards on a full screen; count votes by tapping or with A to F or 1 to 6 (Space reveals, arrows move, U undoes, N shows notes); facilitator notes in a second window at `#/notes`; summary with what to go over again and a group quiz of the missed questions. It never changes personal progress.
- **While reading**: 2-minute summary, step tracker, Check yourself, bookmarks, pre-test and post-test, Report an error. Confidence ratings (Guessed, Unsure, Sure) are optional.
- **Look it up**: Next-step finder, Diagnostic helper, Look-alikes (with case drill), Same drug different answer, One-page summaries, Numbers to know (with drill), Where the article disagrees, PDF handouts, Evidence map, Patient-fit view (with side-effect features), One drug every phase, Why this line?, High yield, Glossary.
- **How to Use** (menu > How to Use): short guides to each part of the app, with a guided tour on the real screens. The words and steps are in `data/howto.js`; `js/tour.js` is the shared engine and is the same file in every app.
- Search (`/`), back and forward (`Alt+Left/Right`), Display sheet, What's new, backup export/import/undo, offline copy.

## Files

```
index.html, css/app.css          shell and styles
js/app.js                        shared shell (menu, search, theme, backup, router)
js/screens.js                    main study and tool screens
js/extras.js                     look-up tools from 1.5.0; js/pdf.js builds the handouts
js/dx.js                         diagnostic helper and look-alikes (1.7.0); ticks are never saved
js/learn.js                      learning layer: bookmarks, checks, confidence, weak topics, exam, pre/post-test, group quiz
js/teach.js                      study plan, teaching mode, facilitator notes, session summaries (2.3.0)
js/qr.js                         QR code encoder, copied from Kaplan Study; exposes window.QR
js/skins.js, js/offline.js       shared files, do not edit
data/guidelines.js               documents and sections; set ready:true when a section is added
data/bd-s1.js to -s8             reading, high yield, cards, quiz, glossary for a section
                                 (bd-s2.js also holds CM.look, CM.lookQ and CM.dx)
                                 (bd-s8.js also holds CM.safety: Table 24, monitoring, levels, drug risks and side-effect features)
data/bd-s7-tools.js              Section 7: youth and older-adult tables, cases, traps, why cards, look-ups (CM.preg and CM.comorb are in bd-s7.js)
data/bd-tables.js                ranking and agitation tables as data
data/bd-tools.js                 ladder cases, traps, patient-fit, why, drug key points
data/bd-learn.js                 wrong-answer reasons, check-yourself cards, 2-minute facts, step ids
data/bd-extras.js                next-step finder, numbers, watch-outs, disagreements, contrasts
data/mdd-1.js, mdd-2.js          MDD reading, high yield, cards, quiz, glossary (Questions 1-4 and 5-8). Section ids are m1 to m8
data/mdd-tools.js                MDD tables (mad, madj, mth, mlife, mneu), Table 3.5 (CM.compare), cases, traps, fit, why, next steps, numbers
data/per-1.js, per-2.js          Perinatal reading, high yield, cards, quiz, glossary (Questions 1-5 and 6-10). Section ids are p1 to p10
data/per-tools.js                Perinatal tables: pairs pg... (pregnancy) and la... (breastfeeding) for each condition in CM.peri, plus pther, psoc, plife, pcam, pneu; cases, traps, fit, why, next steps, numbers
data/ocd-1.js, ocd-2.js          OCD reading, high yield, cards, quiz, glossary (Sections 1-3 and 4-8). Section ids are o1 to o8
data/ocd-tools.js                OCD tables (oad, oth, otr, oneu, ocam, okid, oold, operi, oasd), cases, traps, fit, why, next steps, numbers. Line -1 here means "unable to make a recommendation"
data/ph.js                       Philippine formulary tags (not from CANMAT)
data/app-meta.js, changelog.js, strings.js, hospital.js
sw.js, offline-files.json, manifest.webmanifest, icons/
```

## Adding a section

1. Create `data/bd-sN.js` like `data/bd-s3.js`. Keep card and quiz ids stable once published.
2. Add it to `index.html` and to `CORE` in `sw.js`; set `ready: true` in `data/guidelines.js`.
3. Add its table to `data/bd-tables.js` and its cases, traps, features and why cards to `data/bd-tools.js`. A section with a ranking table also needs one entry in `PHASES` at the top of `js/screens.js`; the map, patient-fit, drill, traps and drug pages build themselves from it. Rank lists go in `RANKS`. An unranked table (bipolar II) has `flat: 1`, empty `rows`, and everything in `other`; a section with two phases (6) is one entry in `SECTS`.
4. In `data/bd-learn.js`, add the section to `CM.checks`, `CM.two` and, if it has CANMAT’s steps, `CM.steps`. Give each quiz item a `w` array with a reason for each wrong choice.
5. In `data/bd-extras.js`, add numbers, disagreements and, for a new treatment phase, `CM.next` and `CM.watch`.
6. Bump the version in `data/changelog.js`, `data/app-meta.js` and `sw.js`, then run `make_offline_list.py`.

## Adding a guideline

1. Register it in `data/guidelines.js` with an `id`, `word` ('Section' or 'Question') and sections. Section ids must be unique across guidelines: one letter and a number (`m3`). `data/bd-*` keeps plain numbers.
2. Put reading data in `data/<id>-1.js` and so on, and tables and tools in one `data/<id>-tools.js` that adds to the shared `CM` lists, as `data/mdd-tools.js` does.
3. Add its treatment tables with `flatPhase()` and a new entry in `SETS` in `js/screens.js`. 
4. Pages are journal pages. Journal page = PDF page + 96 (bipolar), + 640 (MDD), and for the online-first PDFs + 428 (perinatal) and + 403 (OCD). They overlap between guidelines, so name the guideline: wrap numbers and drug key points in `CM.from('<id>', [...])`, set `g` on each table, and in strings that mix guidelines write `bd:116|mdd:656`.

## Publish on GitHub Pages

Settings > Pages > Deploy from a branch > `main`, `/ (root)` > Save. The site is live after about a minute.

Storage keys start with `canmat:v1:` and cache names with `canmat-`. All isaymotion apps share one origin, so never reuse another app's prefix.

An independent study aid, not affiliated with or endorsed by CANMAT, ISBD, the authors or the publishers.
