/* CANMAT Study Companion: all study and tool screens. Plain ES5. Data comes from window.CM (data/*.js).
   js/app.js (the shared shell) calls window.SCREENS(api) once, before the first route. */
window.SCREENS = function (S) {
  'use strict';
  var CM = window.CM, esc = S.esc, store = S.store, VIEWS = S.VIEWS, AFTER = S.AFTER, TITLES = S.TITLES, crumb = S.crumb, icon = S.icon;
  var main = document.getElementById('main');
  var HOOK = {};   // filled by js/learn.js (window.LEARN): bookmarks, checks, confidence, topic log
  function $(q, r) { return (r || main).querySelector(q); }
  function $$(q, r) { return Array.prototype.slice.call((r || main).querySelectorAll(q)); }

  /* ---------- Data helpers ---------- */
  function G(id) { return CM.guidelines.filter(function (g) { return g.id === id; })[0]; }
  function meta(g, s) { var x = G(g); return x && x.sections.filter(function (y) { return y.id === s; })[0]; }
  function sec(g, s) { return CM.sections[g + '/' + s]; }
  var READY = [], GNAMES = '';
  CM.guidelines.forEach(function (g) { g.sections.forEach(function (s) { if (s.ready && sec(g.id, s.id)) READY.push(sec(g.id, s.id)); }); });
  GNAMES = CM.guidelines.filter(function (g) { return READY.some(function (x) { return x.g === g.id; }); }).map(function (g) { return lcf(g.short); }).join(', ').replace(/, ([^,]*)$/, ' and $1');
  function num(x) { return G(x.g).word + ' ' + x.id.replace(/^[a-z]/, ''); }   // 'Section 7' or 'Question 3'
  function secName(x) { return num(x) + ': ' + meta(x.g, x.id).title; }
  var GLOSS = {}; READY.forEach(function (x) { x.glossary.forEach(function (t) { GLOSS[t[0].toLowerCase()] = { t: t[0], d: t[1], p: t[2], s: x }; }); });

  /* **bold**, [[term]] or [[term|shown]] */
  function md(s) {
    return esc(s).replace(/\*\*\[\[(.+?)\]\]\*\*/g, '<strong>[[$1]]</strong>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[\[(.+?)\]\]/g, function (m, x) {
      var a = x.split('|'); return GLOSS[a[0].toLowerCase()] ? '<button type="button" class="term" data-term="' + a[0].toLowerCase() + '">' + (a[1] || a[0]) + '</button>' : (a[1] || a[0]);
    });
  }
  function plain(s) { return String(s).replace(/\*\*/g, '').replace(/\[\[(?:[^\]|]*\|)?(.+?)\]\]/g, '$1'); }
  /* A page label. Give the guideline id (g) wherever a screen mixes guidelines: their page numbers overlap. 'bd:116|mdd:656' names its own. */
  function pgParts(p, g) { return String(p).split('|').map(function (x) { var m = /^([a-z]+):(.*)$/.exec(x), y = G(m ? m[1] : g); return [y ? y.tag : '', m ? m[2] : x]; }); }
  function pg(p, g) { return pgParts(p, g).map(function (x) { return '<span class="pg">' + (x[0] ? x[0] + ' ' : '') + 'p. ' + esc(x[1]) + '</span>'; }).join(' '); }
  function pgPlain(p, g) { return pgParts(p, g).map(function (x) { return (x[0] ? x[0] + ' ' : '') + x[1]; }).join('; '); }   // for PDF handouts
  function lcf(t) { return /^[A-Z][a-z]/.test(t) && !/^(Table|Bipolar I)/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t; }
  function head(t, d) { return '<header class="page__head"><h1>' + t + '</h1>' + (d ? '<p>' + d + '</p>' : '') + '</header>'; }
  function page(inner, cls) { return '<div class="wrap page ' + (cls || '') + '">' + inner + '</div>'; }
  var LINE = { '1': 'First line', '2': 'Second line', '3': 'Third line', '0': 'Not recommended', '-1': 'No specific recommendation', '9': 'Option, no line given', '8': 'Investigational', '7': 'Insufficient data' };
  function lineTag(l) { return '<span class="ln ln--' + (l === -1 || l > 3 ? 'u' : l) + '">' + LINE[l] + '</span>'; }
  function lvCell(v) { return v == null ? '<span class="muted">Not rated</span>' : ev(v); }
  function lvText(v) { return v == null ? 'No data' : v < 0 ? 'Level ' + (-v) + ' negative' : 'Level ' + v; }
  function ev(v) {   // evidence symbol: shape, number and colour all carry the meaning
    return v == null ? '<span class="ev ev--n" title="No data">n.d.</span>' : '<span class="ev ev--' + (v < 0 ? 'neg' : v) + '" title="' + lvText(v) + '">' + (v < 0 ? '−' + (-v) : v) + '<span class="sr-only"> ' + lvText(v) + '</span></span>';
  }
  var CON = ['Limited', 'Minor', 'Moderate', 'Significant'];
  function con(v, shown) { return v == null ? '<span class="con con--nk" title="Not known">nk<span class="sr-only"> Not known</span></span>' : '<span class="con con--' + v + '" title="' + CON[v] + ' impact on treatment selection">' + (shown || ['−', '+', '++', '+++'][v]) + '<span class="sr-only"> ' + CON[v] + '</span></span>'; }

  /* ---------- Phases: one entry per treatment table. A table with flat:1 is unranked (line and level only). ---------- */
  var FLAT = [['l1', 'First line'], ['l2', 'Second line'], ['l3', 'Third line'], ['l9', 'Option, no line given'], ['l8', 'Investigational']], FLAT2 = FLAT.concat([['l0', 'Not recommended'], ['l7', 'Insufficient data on safety'], ['l-1', 'No specific recommendation']]);
  function flatPhase(k, s, set, tab, short, low, pt, fit, pg) { return { k: k, path: '/' + k, s: s, set: set, tab: tab, short: short, low: low, pt: pt, tb: CM.tables[k], pg: pg, fit: fit, groups: (CM.tables[k].full ? FLAT2 : FLAT).filter(function (g) { return CM.tables[k].other.some(function (r) { return 'l' + r.line === g[0]; }); }) }; }
  var PHASES = {
    mania: { k: 'mania', path: '', s: '3', tab: 'Acute mania', short: 'Mania', low: 'acute mania', pt: 'a manic patient', tb: CM.tables.mania, pg: '111', fit: CM.fit,
      groups: [['mono', 'First line, alone'], ['combo', 'First line, in combination', 'Ranked as its own list. CANMAT doesn’t require trying monotherapy first.'], ['second', 'Second line']], intro: 'Monotherapies and combinations are ranked as separate lists.' },
    dep: { k: 'dep', path: '/dep', s: '4', tab: 'Bipolar I depression', short: 'BD I depression', low: 'acute bipolar I depression', pt: 'a patient with acute bipolar I depression', tb: CM.tables.dep, pg: '116', fit: CM.fitDep,
      groups: [['dfirst', 'First line', 'One ranked list: monotherapies and add-ons together.'], ['dsecond', 'Second line']], intro: 'Monotherapies and add-ons share one ranked list.' },
    maint: { k: 'maint', path: '/maint', s: '5', tab: 'Bipolar I maintenance', short: 'BD I maintenance', low: 'maintenance treatment', pt: 'a patient who needs maintenance treatment', tb: CM.tables.maint, pg: '123', fit: CM.fitMaint,
      groups: [['mfirst', 'First line', 'One ranked list: monotherapies and combinations together. A first-line drug that worked in the acute phase is kept, whatever its rank.'], ['msecond', 'Second line']], intro: 'Monotherapies and combinations share one ranked list.' },
    b2d: { k: 'b2d', path: '/b2d', s: '6', tab: 'Bipolar II depression', short: 'BD II depression', low: 'acute bipolar II depression', pt: 'a patient with acute bipolar II depression', tb: CM.tables.b2d, pg: '126', fit: CM.fitB2d, groups: FLAT },
    b2m: { k: 'b2m', path: '/b2m', s: '6', tab: 'Bipolar II maintenance', short: 'BD II maintenance', low: 'bipolar II maintenance', pt: 'a patient with bipolar II who needs maintenance treatment', tb: CM.tables.b2m, pg: '128', fit: CM.fitB2m, groups: FLAT },
    ym: flatPhase('ym', '7', 'age', 'Youth mania', 'Youth mania', 'acute mania in youth', 'a young patient with mania', CM.fitYm, '134–135'),
    yd: flatPhase('yd', '7', 'age', 'Youth depression', 'Youth depression', 'bipolar depression in youth', 'a young patient with bipolar depression', CM.fitYd, '135'),
    yt: flatPhase('yt', '7', 'age', 'Youth maintenance', 'Youth maintenance', 'maintenance in youth', 'a young patient who needs maintenance treatment', CM.fitYt, '135'),
    om: flatPhase('om', '7', 'age', 'Older adults, mania', 'Older adults, mania', 'acute mania in older adults', 'an older patient with mania', CM.fitOm, '137'),
    od: flatPhase('od', '7', 'age', 'Older adults, depression', 'Older adults, depression', 'bipolar depression in older adults', 'an older patient with bipolar depression', CM.fitOd, '137'),
    mad: flatPhase('mad', 'm3', 'mdd', 'Antidepressants', 'MDD', 'MDD', 'a patient who needs an antidepressant for MDD', CM.fitMad, '656'),
    madj: flatPhase('madj', 'm7', 'mdd', 'Add-on medications', 'MDD, add-on', 'MDD as an add-on', 'a patient with MDD who needs an add-on', CM.fitMadj, '676'),
    mth: flatPhase('mth', 'm3', 'mdd', 'Psychotherapy', 'MDD', 'MDD', 'a patient who could have psychotherapy for MDD', CM.fitMth, '655'),
    mlife: flatPhase('mlife', 'm2', 'mdd', 'Lifestyle, CAM, digital', 'MDD', 'MDD', 'a patient with MDD who asks about other options', CM.fitMlife, '652, 663, 667'),
    mneu: flatPhase('mneu', 'm8', 'mdd', 'Neuromodulation', 'MDD', 'MDD', 'a patient with MDD who may need neuromodulation', CM.fitMneu, '681'),
    pther: flatPhase('pther', 'p5', 'peri', 'Psychotherapy', 'Perinatal', 'perinatal care', 'a pregnant or postpartum patient', CM.fitPther, '446'),
    psoc: flatPhase('psoc', 'p4', 'peri', 'Support', 'Perinatal', 'perinatal care', 'a pregnant or postpartum patient', CM.fitPsoc, '444'),
    plife: flatPhase('plife', 'p3', 'peri', 'Exercise, sleep, light', 'Perinatal', 'perinatal care', 'a pregnant or postpartum patient', CM.fitPlife, '443'),
    pcam: flatPhase('pcam', 'p8', 'peri', 'Complementary', 'Perinatal', 'perinatal care', 'a pregnant or postpartum patient', CM.fitPcam, '466'),
    pneu: flatPhase('pneu', 'p7', 'peri', 'Neuromodulation', 'Perinatal', 'perinatal care', 'a pregnant or postpartum patient who may need neuromodulation', CM.fitPneu, '462–465'),
    oad: flatPhase('oad', 'o3', 'ocd', 'Medications', 'OCD', 'OCD', 'an adult with OCD', CM.fitOad, '418'),
    oth: flatPhase('oth', 'o3', 'ocd', 'Psychotherapy', 'OCD', 'OCD', 'an adult with OCD', CM.fitOth, '419'),
    otr: flatPhase('otr', 'o4', 'ocd', 'Resistant OCD', 'Resistant OCD', 'treatment-resistant OCD', 'an adult with treatment-resistant OCD', CM.fitOtr, '422–423'),
    oneu: flatPhase('oneu', 'o5', 'ocd', 'Neuromodulation', 'OCD', 'OCD', 'an adult with OCD who may need neuromodulation', CM.fitOneu, '424, 444–445'),
    ocam: flatPhase('ocam', 'o3', 'ocd', 'Complementary', 'OCD', 'OCD', 'an adult with OCD', CM.fitOcam, '420'),
    okid: flatPhase('okid', 'o6', 'ocd', 'Children', 'OCD, children', 'OCD in children and adolescents', 'a child or adolescent with OCD', CM.fitOkid, '450, 454, 458'),
    oold: flatPhase('oold', 'o7', 'ocd', 'Older adults', 'OCD, older adults', 'OCD in older adults', 'an older adult with OCD', CM.fitOold, '457–460'),
    operi: flatPhase('operi', 'o7', 'ocd', 'Perinatal', 'OCD, perinatal', 'OCD in pregnancy and after birth', 'a pregnant or postpartum patient with OCD', CM.fitOperi, '451'),
    oasd: flatPhase('oasd', 'o7', 'ocd', 'With autism', 'OCD with autism', 'OCD with autism', 'a patient with OCD and autism', CM.fitOasd, '452')
  };
  /* Perinatal medication tables come in pairs, pregnancy (pg...) and breastfeeding (la...), one pair for each condition in CM.peri. */
  CM.peri.forEach(function (c) { [['pg', 'preg', 'in pregnancy', 'a pregnant patient'], ['la', 'lact', 'while breastfeeding', 'a breastfeeding patient']].forEach(function (w) { var k = w[0] + c.id; PHASES[k] = flatPhase(k, 'p6', w[1], c.tab, 'Perinatal', c.name + ' ' + w[2], w[3] + ' with ' + c.name, CM.fitPeri(k), c[w[0]]); }); });
  var PKEYS = Object.keys(PHASES);
  PKEYS.forEach(function (k) { var t = PHASES[k].tb; PHASES[k].g = t.g || 'bd'; if (t.flat) t.other.forEach(function (r) { r.grp = 'l' + r.line; }); });
  /* Traps, ladder cases and why cards are filed by section, and one section can hold two phases. */
  var SECTS = []; PKEYS.forEach(function (k) { var P = PHASES[k]; if (P.g === 'bd' && !SECTS.some(function (x) { return x.s === P.s; })) SECTS.push({ s: P.s, tab: P.s === '6' ? 'Bipolar II' : P.s === '7' ? 'Specific populations' : P.tab }); });
  SECTS.unshift({ s: '2', tab: 'Foundations' }); SECTS.push({ s: '8', tab: 'Safety and monitoring' });
  SECTS.forEach(function (x) { x.g = 'bd'; }); READY.forEach(function (x) { if (x.g !== 'bd') SECTS.push({ s: x.id, g: x.g, tab: meta(x.g, x.id).title }); });   // traps and why cards, but no treatment table or ladder
  function sectOf(s) { return SECTS.filter(function (x) { return x.s === s; })[0]; }
  /* Section 8's patient features, turned into tags for each phase from the drug ids in every row. */
  PKEYS.forEach(function (k) {
    var P = PHASES[k]; if (P.g !== 'bd') return;   // Table 24 belongs to the bipolar guideline
    var rs = P.tb.flat ? P.tb.other.filter(function (r) { return r.line > 0; }) : P.tb.rows;
    P.fit = P.fit.concat(CM.safety.fit.map(function (f) {
      function ids(l, own) { return rs.filter(function (r) { return (!own || r.d.length === 1) && r.d.some(function (d) { return l.indexOf(d) >= 0; }); }).map(function (r) { return r.id; }); }
      return { id: f.id, t: f.t, s: f.s, sf: f.sf, say: f.say, p: f.p, caut: ids(f.caut), fav: ids(f.fav, true), safe: 1 };
    }).filter(function (f) { return f.caut.length + f.fav.length; }));
  });
  function gOf(s) { return READY.filter(function (x) { return x.id === s; }).map(function (x) { return x.g; })[0] || 'bd'; }   // section ids are unique across guidelines (7 = bipolar, m3 = MDD)
  function phaseOf(k) { return PHASES[k] || PHASES.mania; }
  /* Phases come in sets, so the tabs stay short: pick the set, then the phase. */
  var SETS = [['bd', 'Bipolar'], ['age', 'Bipolar by age'], ['mdd', 'MDD'], ['preg', 'Pregnancy'], ['lact', 'Breastfeeding'], ['peri', 'Perinatal care'], ['ocd', 'OCD']];
  PKEYS.forEach(function (k) { PHASES[k].set = PHASES[k].set || 'bd'; });
  function setTabs(base, cur, at) {   // from pregnancy to breastfeeding, stay on the same condition
    return '<div class="filters filters--set" role="group" aria-label="Group of patients">' + SETS.map(function (s) { var k = PKEYS.filter(function (y) { return PHASES[y].set === s[0]; })[0], tw = at && at.replace(/^(pg|la)/, s[0] === 'preg' ? 'pg' : 'la'); if (/^(pg|la)/.test(at || '') && (s[0] === 'preg' || s[0] === 'lact') && PHASES[tw]) k = tw; return '<a class="filter" href="#/' + base + '/' + k + '"' + (s[0] === cur ? ' aria-current="page"' : '') + '>' + s[1] + '</a>'; }).join('') + '</div>'; }
  /* All / one guideline chips for lists that mix guidelines */
  function gChips(base, cur) { return '<div class="filters" role="group" aria-label="Guideline">' + [['', 'All']].concat(CM.guidelines.filter(function (g) { return READY.some(function (x) { return x.g === g.id; }); }).map(function (g) { return [g.id, g.short]; })).map(function (g) { return '<a class="filter" href="#/' + base + (g[0] ? '/' + g[0] : '') + '"' + ((cur || '') === g[0] ? ' aria-current="page"' : '') + '>' + esc(g[1]) + '</a>'; }).join('') + '</div>'; }
  function phaseTabs(base, cur, more) { var set = PHASES[cur] ? PHASES[cur].set : cur === 'compare' ? 'mdd' : 'bd'; if (set !== 'bd') more = set === 'mdd' && base === 'map' ? [['/compare', 'Compare antidepressants', 'compare']] : null; return setTabs(base, set, cur) + '<div class="filters" role="group" aria-label="Phase of illness">' + PKEYS.filter(function (k) { return PHASES[k].set === set; }).map(function (k) { return [PHASES[k].path, PHASES[k].tab, k]; }).concat(more || []).map(function (t) { return '<a class="filter" href="#/' + base + t[0] + '"' + (t[2] === cur ? ' aria-current="page"' : '') + '>' + t[1] + '</a>'; }).join('') + '</div>'; }

  /* ---------- Philippine availability (not from CANMAT) ---------- */
  function phOn() { return store.get('ph', true); }
  function phState(row) {   // y listed, p partly, n not found
    if (row.ph !== undefined) return row.ph;
    var ds = row.d || []; if (ds[0] === 'antidepressants') ds = ['antidepressants']; if (!ds.length || ds[0] === 'ect' || ds[0] === 'rtms' || ds[0] === 'light' || CM.ph.unchecked.indexOf(ds[0]) >= 0) return '';
    if (/^(SNRI|Tricyclic)/.test(row.name)) return 'n';
    var im = / IM/.test(row.name);
    for (var i = 0; i < ds.length; i++) { var x = CM.ph.drugs[ds[i]]; if (!x || x.no) return 'n'; if (im && (ds[i] === 'aripiprazole' || ds[i] === 'olanzapine')) return 'n'; }
    return 'y';
  }
  function phTag(row) { var s = phOn() ? phState(row) : ''; return s ? '<span class="ph ph--' + s + '">' + (s === 'y' ? 'PNF' : 'Not in PNF list') + '</span>' : ''; }
  function phNote() {
    return '<div class="phbar"><label class="sw"><input type="checkbox" data-ph ' + (phOn() ? 'checked' : '') + '><span>Show what’s in the Philippine National Formulary</span></label>' +
      (phOn() ? '<p>Not from CANMAT. ' + esc(CM.ph.asOf) + '. “Not in PNF list” means the form was not found there. The DOH’s live list (pnf.doh.gov.ph) may have newer additions. Check your hospital’s own formulary too.</p>' : '') + '</div>';
  }

  /* ---------- Spaced repetition (SM-2, as in Stahl and DSM) ---------- */
  function today() { var d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  var SRS = store.get('srs', {}) || {}, NEW_PER_DAY = store.get('newPerDay', 20);
  function srsNext(s, g) {
    s = s || { i: 0, e: 2.5, r: 0, l: 0 }; var e = s.e, i, r = s.r, l = s.l || 0;
    if (g === 1) { e = Math.max(1.3, e - 0.2); i = 0; r = 0; l++; }
    else if (g === 2) { e = Math.max(1.3, e - 0.15); i = r === 0 ? 1 : Math.max(s.i + 1, Math.round(s.i * 1.2)); r++; }
    else if (g === 3) { i = r === 0 ? 2 : r === 1 ? 5 : Math.max(s.i + 1, Math.round(s.i * e)); r++; }
    else { e += 0.15; i = r === 0 ? 4 : Math.max(s.i + 2, Math.round(s.i * e * 1.3)); r++; }
    return { i: i, e: Math.round(e * 100) / 100, r: r, l: l, d: today() + i };
  }
  function iv(i) { return i === 0 ? 'Soon' : i === 1 ? '1 day' : i < 30 ? i + ' days' : Math.round(i / 30) + ' mo'; }
  var CARDS = []; READY.forEach(function (x) { x.cards.forEach(function (c) { CARDS.push({ k: x.g + x.id + '/' + c[0], q: c[1], a: c[2], p: c[3], s: x }); }); });
  function newLeft() { var n = store.get('newToday', null); return Math.max(0, NEW_PER_DAY - (n && n.day === today() ? n.n : 0)); }
  function due(list) { return list.filter(function (c) { return SRS[c.k] && SRS[c.k].d <= today(); }); }
  function fresh(list) { return list.filter(function (c) { return !SRS[c.k]; }); }
  function inSec(x) { return CARDS.filter(function (c) { return !x || c.s === x; }); }
  function dueCount(x) { return due(inSec(x)).length; }

  /* ---------- Menu, tabs, home ---------- */
  function best(k) { var b = store.get('best', {}) || {}; return b[k]; }
  function setBest(k, v, n) { var b = store.get('best', {}) || {}; if (!b[k] || v / n >= b[k][0] / b[k][1]) { b[k] = [v, n]; store.set('best', b); } }
  function bestText(k, none) { var b = best(k); return b ? 'Best ' + b[0] + '/' + b[1] : none; }
  var PRACTICE = [
    { label: 'Climb the ladder', href: '#/ladder', icon: 'steps', d: 'Pick the next step when a patient isn’t responding', meta: function () { var d = store.get('ladder', {}) || {}; return Object.keys(d).length + ' of ' + CM.ladder.length + ' cases done'; } },
    { label: 'Rank the line', href: '#/rank', icon: 'list', d: 'Put treatments in CANMAT’s order from memory', meta: function () { return bestText('rank-mono', 'Not tried yet'); } },
    { label: 'Trap deck', href: '#/traps', icon: 'alert', d: 'True or false: the statements people get wrong', meta: function () { return bestText('traps', CM.traps.length + ' statements'); } },
    { label: 'Line and level drill', href: '#/levels', icon: 'target', d: 'Name the line, then the level of evidence', meta: function () { return bestText('levels', 'Not tried yet'); } },
    { label: 'Flashcards', href: '#/cards', icon: 'cards', d: 'Spaced repetition across every section', meta: function () { return dueCount() + ' due, ' + Math.min(newLeft(), fresh(CARDS).length) + ' new today'; } },
    { label: 'Quiz', href: '#/quiz', icon: 'check', d: 'Board-style questions with explanations', meta: function () { return bestText('quiz-all', 'Mixed, all sections'); } },
    { label: 'Timed exam', href: '#/exam', icon: 'clock', d: 'Mixed questions, answers only at the end', meta: function () { return bestText('exam', 'Not tried yet'); } },
    { label: 'Weak topics', href: '#/weak', icon: 'flag', d: 'What you miss most, with a drill for each', meta: 'From your answers' },
    { label: 'Study plan', href: '#/plan', icon: 'cal', d: 'Pick the guidelines and a finish date, then follow it week by week', meta: function () { return HOOK.planMeta ? HOOK.planMeta() : ''; } },
    { label: 'Teaching mode', href: '#/teach', icon: 'board', d: 'One question at a time on the big screen, with the room’s votes', meta: 'For groups' }
  ];
  var TOOLS = [
    { label: 'Next-step finder', href: '#/next', icon: 'compass', d: 'Phase and what has been tried, to the step CANMAT gives', meta: Object.keys(CM.next).length + ' phases' },
    { label: 'Diagnostic helper', href: '#/dx', icon: 'search2', d: 'Sort out a depression or a possible high, step by step', meta: 'Depressed, or high' },
    { label: 'Look-alikes', href: '#/look', icon: 'users2', d: 'What separates bipolar disorder from its mimics, with a drill', meta: CM.look.length + ' conditions' },
    { label: 'Same drug, different answer', href: '#/same', icon: 'split', d: 'The same treatment by diagnosis, by age, and in pregnancy or breastfeeding', meta: 'Diagnosis, age, pregnancy' },
    { label: 'One-page summaries', href: '#/one', icon: 'page', d: 'The line-up and watch-outs, for duty', meta: PKEYS.length + ' phases' },
    { label: 'Numbers to know', href: '#/numbers', icon: 'hash', d: 'Targets, time limits and rates, with a drill', meta: CM.numbers.length + ' numbers' },
    { label: 'Evidence map', href: '#/map', icon: 'grid', d: 'The ranking table as a grid you can sort and filter', meta: 'Every phase, safety, comorbidity' },
    { label: 'Patient-fit view', href: '#/fit', icon: 'user', d: 'Tick features to see what CANMAT favours or cautions against', meta: PKEYS.reduce(function (n, k) { return n + PHASES[k].fit.length; }, 0) + ' features' },
    { label: 'One drug, every phase', href: '#/drug', icon: 'pill', d: 'One page per treatment: line, evidence, cautions', meta: Object.keys(CM.drugNames).length + ' treatments' },
    { label: 'Why this line?', href: '#/why', icon: 'help', d: 'The surprising rankings, explained', meta: CM.why.length + ' questions' },
    { label: 'High yield', href: '#/hy', icon: 'star', d: 'Must-know facts, with a hide-and-recall switch', meta: 'All sections' },
    { label: 'Glossary', href: '#/glossary', icon: 'book', d: 'Terms as these guidelines use them', meta: Object.keys(GLOSS).length + ' terms' },
    { label: 'Bookmarks', href: '#/bookmarks', icon: 'ribbon', d: 'Parts of the guideline you saved', meta: function () { return Object.keys(store.get('marks', {}) || {}).length + ' saved'; } },
    { label: 'Where the article disagrees', href: '#/clash', icon: 'alert', d: 'Lines and levels that differ within the article', meta: CM.clash.length + ' notes' },
    { label: 'PDF handouts', href: '#/handouts', icon: 'print', d: 'Tables as an answer key or a blank worksheet', meta: 'A4 or Letter' }
  ];
  var nav = [{ label: 'Read the guideline', href: '#/read', icon: 'book', group: 'Study', tile: false, meta: READY.length + ' sections ready' }];
  PRACTICE.forEach(function (x) { nav.push({ label: x.label, href: x.href, icon: x.icon, group: 'Practice', tile: false }); });
  TOOLS.forEach(function (x) { nav.push({ label: x.label, href: x.href, icon: x.icon, group: 'Reference', tile: false }); });
  S.addNav(nav);
  S.icons({
    search2: '<path d="M5 4v5a5 5 0 0 0 10 0V4M10 14v2a4 4 0 0 0 8 0v-2"/><circle cx="18" cy="12" r="2"/>', users2: '<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M2.5 19a5.5 5.5 0 0 1 11 0M13 14.5A5.5 5.5 0 0 1 21.5 19"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>', split: '<path d="M12 4v16M4 8h5M4 12h5M4 16h5M15 8h5M15 12h5M15 16h5"/>', page: '<path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7M9 8h3"/>', hash: '<path d="M9 4L7 20M17 4l-2 16M4 9h16M4 15h16"/>', print: '<path d="M7 9V3h10v6M7 17H4V9h16v8h-3M7 14h10v7H7z"/>',
    cal: '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10.5h16M8.5 3v4M15.5 3v4M9 15.5l2 2 4-4"/>', board: '<rect x="3.5" y="4" width="17" height="12" rx="1.5"/><path d="M12 16v2.5M8 21l4-2.5 4 2.5M8 11.5V9M12 11.5V7.5M16 11.5V10"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>', flag: '<path d="M5 21V4h12l-2.5 4L17 12H5"/>', ribbon: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
    steps: '<path d="M4 20h4v-5h4v-5h4V5h4"/>', alert: '<path d="M12 4l9 16H3zM12 10v4M12 17v.5"/>', target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><path d="M12 12h.01"/>',
    cards: '<rect x="4" y="7" width="12" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-3"/>', check: '<path d="M9 12l2.5 2.5L16 9.5"/><circle cx="12" cy="12" r="9"/>',
    grid: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.5h16M4 14.8h16M9.5 4v16M14.8 4v16"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
    pill: '<rect x="2.8" y="8" width="18.4" height="8" rx="4" transform="rotate(-45 12 12)"/><path d="M9.2 9.2l5.6 5.6"/>', help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1.9-1.1 1.8M12 16.8v.2"/>'
  });
  function hub(x) { var m = typeof x.meta === 'function' ? x.meta() : x.meta; return '<a class="hub" href="' + x.href + '">' + icon(x.icon, 'hub__ico') + '<span class="hub__t">' + esc(x.label) + '</span>' + (m ? '<span class="hub__m">' + esc(m) + '</span>' : '') + '</a>'; }
  function rows(list) { return '<div class="lst">' + list.map(function (x) { var m = typeof x.meta === 'function' ? x.meta() : x.meta; return '<a class="li" href="' + x.href + '">' + icon(x.icon, 'hub__ico') + '<span class="li__b"><strong>' + esc(x.label) + '</strong><span>' + esc(x.d) + '</span></span><span class="li__m">' + esc(m) + '</span></a>'; }).join('') + '</div>'; }

  window.RESUME = function () {
    var r = store.get('last', null), x = r && sec(r.g, r.s);
    if (!x) return { href: '#/read/bd/1', title: 'How to read the guideline', meta: 'Start here: Bipolar 2018, Section 1' };
    var part = x.read.filter(function (b) { return b.id === r.b; })[0] || x.read[0];
    return { href: '#/read/' + x.g + '/' + x.id + '/' + part.id, title: meta(x.g, x.id).title, meta: part.t };
  };
  S.homeExtra = function () {
    var d = dueCount(), n = Math.min(newLeft(), fresh(CARDS).length);
    return '<a class="resume resume--plain" href="#/cards"><span class="resume__ico">' + icon('cards', '') + '</span><span class="resume__body"><span class="resume__k">Today’s review</span><span class="resume__t">' + (d + n ? d + ' due, ' + n + ' new' : 'All done for today') + '</span></span>' + icon('chevron', 'resume__go') + '</a>' + (HOOK.planCard ? HOOK.planCard() : '') +
      '<h2 class="home2__sub">Practice</h2><div class="hubs hubs--3">' + PRACTICE.slice(0, 4).concat(PRACTICE.slice(6)).map(hub).join('') + '</div>' +
      '<h2 class="home2__sub">Look it up</h2><div class="hubs hubs--3">' + TOOLS.slice(0, 10).map(hub).join('') + '</div>' +
      '<h2 class="home2__sub">Guidelines</h2>' + CM.guidelines.map(function (g) { var n = g.sections.filter(function (s) { return s.ready; }).length;
        return g.soon ? '<div class="hub hub--soon hub--row"><span class="hub__t">' + esc(g.short) + '</span><span class="hub__m">Coming next</span></div>' : '<a class="hub hub--row" href="#/read"><span class="hub__t">' + esc(g.short) + '</span><span class="hub__m">' + n + ' of ' + g.sections.length + ' sections ready</span></a>'; }).join('');
  };
  TITLES.practice = 'Practice'; VIEWS.practice = function () { return page(head('Practice', 'From the ' + GNAMES + ' guidelines. Choose one or mix them.') + rows(PRACTICE), 'narrow'); };
  TITLES.tools = 'Look it up'; VIEWS.tools = function () { return page(head('Look it up', 'Reference views of the same data.') + rows(TOOLS), 'narrow'); };

  /* ---------- Read ---------- */
  function modes(x, cur) {
    return '<div class="toolbar"><div class="toolbar__in" role="group" aria-label="Section tools">' + [['read', 'Read'], ['hy', 'High yield'], ['cards', 'Flashcards'], ['quiz', 'Quiz']].map(function (m) {
      return '<a class="filter" href="#/' + m[0] + '/' + x.g + '/' + x.id + '"' + (m[0] === cur ? ' aria-current="page"' : '') + '>' + m[1] + '</a>'; }).join('') + '</div></div>';
  }
  function block(b) {
    if (b.p) return '<p>' + md(b.p) + '</p>';
    if (b.ul) return '<ul>' + b.ul.map(function (i) { return '<li>' + md(i) + '</li>'; }).join('') + '</ul>';
    if (b.ol) return '<ol>' + b.ol.map(function (i) { return '<li>' + md(i) + '</li>'; }).join('') + '</ol>';
    if (b.tip) return '<div class="callout callout--good"><p class="callout__title">Remember</p>' + md(b.tip) + '</div>';
    if (b.warn) return '<div class="callout callout--caution"><p class="callout__title">Watch out</p>' + md(b.warn) + '</div>';
    if (b.note) return '<p class="srcnote">' + md(b.note) + '</p>';
    if (b.table) return '<div class="table-wrap" tabindex="0" role="region" aria-label="' + esc(b.table.cap) + '"><table class="rt' + (b.table.stack ? ' rt--st' : '') + '"><caption>' + esc(b.table.cap) + '</caption><thead><tr>' + b.table.head.map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' + b.table.rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (b.table.stack && i ? ' data-l="' + esc(b.table.head[i]) + '"' : '') + '>' + md(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    return '';
  }
  var TOOL_LINKS = { rank: ['#/map', 'Open the evidence map'], step2: ['#/rank/mono', 'Rank them from memory'], step3: ['#/ladder', 'Practise with a case'], features: ['#/fit', 'Open the patient-fit view'], notrec: ['#/traps', 'Try the trap deck'], agitation: ['#/map/agitation', 'See the agitation table with study doses'], lines: ['#/why', 'Why this line?'] };
  TITLES.read = 'Read the guideline';
  VIEWS.read = function (g, s) {
    var x = g && sec(g, s);
    if (!x) return page(head('Read the guideline', 'Rewritten in short sections, each with its page in the original article.') + CM.guidelines.map(function (y) {
      return '<section class="gl"><h2>' + esc(y.name) + '</h2><p class="gl__c">' + esc(y.cite) + ' <a href="' + y.url + '" target="_blank" rel="noopener">Open the original</a></p>' + (y.soon ? '<p class="muted">Coming next.</p>' : '<div class="lst">' + y.sections.map(function (z) {
        var b = '<span class="li__n">' + z.id.replace(/^[a-z]/, '') + '</span><span class="li__b"><strong>' + esc(z.title) + '</strong><span>' + esc(z.blurb) + '</span></span><span class="li__m">' + (z.ready ? 'pp. ' + z.pages : 'Coming') + '</span>';
        return z.ready ? '<a class="li" href="#/read/' + y.id + '/' + z.id + '">' + b + '</a>' : '<div class="li li--soon">' + b + '</div>'; }).join('') + '</div>') + '</section>'; }).join(''), 'narrow');
    var m = meta(g, s), links = x.read.map(function (b, i) { return '<a href="#/read/' + g + '/' + s + '/' + b.id + '" data-jump="' + b.id + '">' + esc(b.t) + '</a>'; }).join('');
    return modes(x, 'read') + '<details class="jump"><summary><span>Jump to a section</span><span class="jump__n">1 of ' + x.read.length + '</span></summary><div class="jump__l">' + links + '</div></details>' +
      '<div class="wrap page readgrid"><nav class="jumpnav" aria-label="In this section"><p>In this section</p>' + links + '</nav><article class="reading">' + crumb('#/read', G(g).short) + head(esc(m.title), num(x) + ', pp. ' + m.pages) + HOOK.secTop(x) +
      x.read.map(function (b) { var tl = b.link || TOOL_LINKS[b.id]; return '<section class="rs" id="s-' + b.id + '" data-sec="' + b.id + '"><div class="rsh"><h2>' + esc(b.t) + ' ' + pg(b.p) + '</h2>' + HOOK.blockHead(x, b) + '</div>' + HOOK.blockTop(x, b) + b.b.map(block).join('') + (tl ? '<p><a class="btn" href="' + tl[0] + '">' + tl[1] + '</a></p>' : '') + HOOK.blockEnd(x, b) + '</section>'; }).join('') +
      '<p class="endnav"><a class="btn btn--solid" href="#/quiz/' + g + '/' + s + '">Quiz this section</a> <a class="btn" href="#/cards/' + g + '/' + s + '">Flashcards</a></p><p class="cite">Paraphrased from ' + esc(G(g).cite) + ' <a href="' + G(g).url + '" target="_blank" rel="noopener">Open the original</a></p></article></div>';
  };
  var spy = null;
  function stopSpy() { if (spy) { window.removeEventListener('scroll', spy); spy = null; } }
  window.addEventListener('hashchange', stopSpy);
  AFTER.read = function (g, s, at) {
    stopSpy(); var x = g && sec(g, s); if (!x) return;
    var secs = $$('.rs'), jump = $('.jump'), cur = '', t = 0;
    function go(id) { var el = document.getElementById('s-' + id); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - S.headerH() - ($('.jump').offsetParent ? 112 : 64) }); }
    function paint() {
      t = 0; var line = S.headerH() + 150, on = secs[0];
      secs.forEach(function (e) { if (e.getBoundingClientRect().top < line) on = e; });
      var id = on.getAttribute('data-sec'); if (id === cur) return; cur = id;
      $$('[data-jump]:not([data-fixed])').forEach(function (a) { var y = a.getAttribute('data-jump') === id; a.classList.toggle('is-current', y); if (y) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      var i = secs.indexOf(on); $('.jump__n').textContent = (i + 1) + ' of ' + secs.length; $('.jump summary span').textContent = i ? x.read[i].t : 'Jump to a section';
      if (window.scrollY > 40) store.set('last', { g: g, s: s, b: id });
    }
    spy = function () { if (!t) t = window.requestAnimationFrame(paint); };
    window.addEventListener('scroll', spy, { passive: true });
    $$('[data-jump]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); jump.open = false; var id = a.getAttribute('data-jump'); window.requestAnimationFrame(function () { go(id); paint(); }); }); });
    HOOK.readAfter();
    store.set('last', { g: g, s: s, b: at || x.read[0].id });
    if (at) window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { go(at); paint(); }); }); else paint();
  };

  /* ---------- High yield ---------- */
  TITLES.hy = 'High yield';
  VIEWS.hy = function (g, s) {
    var x = g && sec(g, s), list = x ? [x] : READY.filter(function (y) { return !G(g) || y.g === g; });
    return (x ? modes(x, 'hy') : '') + page(head('High yield', x ? esc(secName(x)) : 'Must-know facts from each section.') + (x ? '' : gChips('hy', g)) + '<label class="sw"><input type="checkbox" id="hide"><span>Hide key facts, then tap to check</span></label>' +
      list.map(function (y) { return (x ? '' : '<h2>' + esc(meta(y.g, y.id).title) + ' <small>' + esc(G(y.g).short) + '</small></h2>') + '<ol class="hy">' + y.hy.map(function (h) { return '<li>' + md(h[0]) + ' ' + pg(h[1], x ? '' : y.g) + '</li>'; }).join('') + '</ol>'; }).join(''), 'narrow hyp');
  };
  AFTER.hy = function () {
    $('#hide').addEventListener('change', function () { var on = this.checked; main.querySelector('.hyp').classList.toggle('is-hidden', on);
      $$('.hy strong').forEach(function (b) { b.classList.remove('is-shown'); if (on) { b.tabIndex = 0; b.setAttribute('role', 'button'); b.setAttribute('aria-label', 'Hidden fact, tap to show'); } else { b.removeAttribute('tabindex'); b.removeAttribute('role'); b.removeAttribute('aria-label'); } }); });
    function show(e) { var b = e.target.closest('.is-hidden .hy strong'); if (b) { b.classList.add('is-shown'); b.removeAttribute('aria-label'); } }
    $('.hyp').addEventListener('click', show); $('.hyp').addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { if (e.target.closest('.hy strong')) { e.preventDefault(); show(e); } } });
  };

  /* ---------- Flashcards ---------- */
  TITLES.cards = 'Flashcards';
  VIEWS.cards = function (g, s) { var x = g && sec(g, s); return (x ? modes(x, 'cards') : '') + page(head('Flashcards', x ? esc(secName(x)) : '') + (x ? '' : gChips('cards', g)) + '<div id="deck"></div><p class="exset"><label>New cards a day <select id="npd">' + [10, 20, 40, 80].map(function (n) { return '<option' + (n === NEW_PER_DAY ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label></p>', 'narrow'); };
  AFTER.cards = function (g, s) {
    $('#npd').addEventListener('change', function () { NEW_PER_DAY = +this.value; store.set('newPerDay', NEW_PER_DAY); S.rerender(); });
    var x = g && sec(g, s), all = x || !G(g) ? inSec(x) : CARDS.filter(function (c) { return c.s.g === g; }), box = $('#deck'), q = S.shuffle(due(all)).concat(fresh(all).slice(0, newLeft())), done = 0, total = q.length, extra = false, flipped = false;
    function draw(focus) {
      flipped = false;
      if (!q.length) {
        box.innerHTML = '<div class="empty"><h2>' + (done ? 'Done: ' + done + ' reviewed' : 'Nothing due right now') + '</h2><p>Cards come back just before you’re likely to forget them.</p><p><button type="button" class="btn btn--solid" id="again">Go through all ' + all.length + ' cards</button></p></div>';
        $('#again').addEventListener('click', function () { extra = true; q = S.shuffle(all); total = q.length; done = 0; draw(true); }); return;
      }
      var c = q[0], st = SRS[c.k];
      box.innerHTML = '<p class="prog">' + q.length + ' left' + (extra ? '. Extra practice: the schedule won’t change.' : '') + '</p><div class="fc"><p class="fc__k">' + (st ? 'Review' : 'New') + '</p><p class="fc__q">' + esc(c.q) + '</p><div class="fc__a" hidden><p>' + esc(c.a) + '</p>' + pg(c.p, x ? '' : c.s.g) + '</div></div>' +
        '<div class="fc__b"><button type="button" class="btn btn--solid wide" id="flip">Show answer</button></div>';
      $('#flip').addEventListener('click', flip); if (focus) $('#flip').focus({ preventScroll: true });
    }
    function flip() {
      if (flipped) return; flipped = true; $('.fc__a').hidden = false; var st = SRS[q[0].k];
      $('.fc__b').innerHTML = extra ? '<button type="button" class="btn btn--solid wide" data-r="0">Next card</button>' : '<div class="rate">' + ['Again', 'Hard', 'Good', 'Easy'].map(function (n, i) { return '<button type="button" class="btn" data-r="' + (i + 1) + '">' + n + '<small>' + iv(srsNext(st, i + 1).i) + '</small></button>'; }).join('') + '</div>';
      $$('[data-r]').forEach(function (b) { b.addEventListener('click', function () { rate(+b.getAttribute('data-r')); }); }); ($('[data-r="3"]') || $('[data-r]')).focus({ preventScroll: true });
    }
    function rate(n) {
      var c = q.shift(); done++;
      if (n) { if (!SRS[c.k]) { var t = store.get('newToday', null); store.set('newToday', { day: today(), n: (t && t.day === today() ? t.n : 0) + 1 }); } SRS[c.k] = srsNext(SRS[c.k], n); store.set('srs', SRS); HOOK.card(c, n); if (n === 1) { q.splice(Math.min(3, q.length), 0, c); done--; } }
      draw(true);
    }
    keys = function (e) { if (!flipped && (e.key === ' ' || e.key === 'Enter') && q.length && e.target.tagName !== 'A' && e.target.tagName !== 'BUTTON') { e.preventDefault(); flip(); } else if (flipped && !extra && /^[1-4]$/.test(e.key)) rate(+e.key); };
    draw();
  };
  var keys = null;
  window.addEventListener('hashchange', function () { keys = null; }, true);
  document.addEventListener('keydown', function (e) { if (keys && !e.metaKey && !e.ctrlKey && !e.altKey && !(e.target.matches && e.target.matches('input,textarea,select'))) keys(e); });

  /* ---------- Shared question player: items = [{q, sub, c:[{t, ok, why}], why, p}] ---------- */
  function player(box, items, o) {
    var i = 0, score = 0, max = 0, wrong = [], sure = [];
    function draw(focus) {
      if (i >= items.length) return finish();
      var it = items[i];
      box.innerHTML = '<p class="prog">' + (it.tag ? '<b>' + esc(it.tag) + '</b>. ' : '') + (o.unit || 'Question') + ' ' + (i + 1) + ' of ' + items.length + '</p><div class="meter__bar"><span style="width:' + Math.round(100 * i / items.length) + '%"></span></div>' + (it.sub ? '<div class="stem">' + it.sub + '</div>' : '') + '<h2 class="qq" tabindex="-1">' + it.q + '</h2><div class="opts' + (it.grid ? ' opts--grid' : '') + '">' + it.c.map(function (c, n) { return '<button type="button" class="opt" data-n="' + n + '"><span class="opt__t">' + c.t + '</span></button>'; }).join('') + '</div><div class="fb" aria-live="polite"></div>';
      $$('.opt', box).forEach(function (b) { b.addEventListener('click', function () { pick(+b.getAttribute('data-n')); }); });
      if (focus) { $('.qq', box).focus({ preventScroll: true }); var y = box.getBoundingClientRect().top; if (y < S.headerH()) window.scrollTo(0, window.scrollY + y - S.headerH() - 20); }
      keys = function (e) { if (/^[1-9]$/.test(e.key) && !box.querySelector('.opt[disabled]') && it.c[+e.key - 1]) pick(+e.key - 1); };
    }
    function pick(n) {
      if ($('.opt[disabled]', box)) return;
      if (!(o.conf && HOOK.confOn())) return reveal(n, null);
      $$('.opt', box).forEach(function (b, k) { b.disabled = true; if (k === n) b.classList.add('is-picked'); });
      $('.fb', box).innerHTML = '<div class="sure" role="group" aria-label="How sure are you?"><span>How sure?</span>' + HOOK.SURE.map(function (t, v) { return '<button type="button" class="filter" data-conf="' + v + '">' + t + '</button>'; }).join('') + '</div>';
      $$('[data-conf]', box).forEach(function (b) { b.addEventListener('click', function () { reveal(n, +b.getAttribute('data-conf')); }); });
      keys = function (e) { if (/^[1-3]$/.test(e.key)) reveal(n, +e.key - 1); }; $('[data-conf]', box).focus({ preventScroll: true });
      var y = $('.sure', box).getBoundingClientRect(); if (y.bottom > window.innerHeight - 80) window.scrollBy({ top: y.bottom - window.innerHeight + 100, behavior: 'auto' });
    }
    function reveal(n, cf) {
      keys = null; var it = items[i], c = it.c[n], hit = c.ok === true || c.ok === 2; if (cf != null) sure.push([cf, hit]); HOOK.pick(it, hit, cf);
      score += c.ok === true || c.ok === 2 ? 1 : c.ok === 1 ? 0.5 : 0; max++;
      if (!(c.ok === true || c.ok === 2)) { wrong.push(it); if (it.miss) miss(it.miss, true); } else if (it.miss) miss(it.miss, false);
      $$('.opt', box).forEach(function (b, k) { var y = it.c[k]; b.disabled = true; b.classList.remove('is-picked'); var good = y.ok === true || y.ok === 2; if (good) b.classList.add('is-right'); else if (k === n) b.classList.add(y.ok === 1 ? 'is-ok' : 'is-wrong'); if (y.why && (k === n || good || o.explainAll)) b.insertAdjacentHTML('beforeend', '<span class="opt__w">' + esc(y.why) + '</span>'); });
      var good = c.ok === true || c.ok === 2;
      $('.fb', box).innerHTML = '<p class="fb__h fb__h--' + (good ? 'g' : c.ok === 1 ? 'o' : 'b') + '">' + (good ? 'Correct' : c.ok === 1 ? 'Defensible, but not the best fit' : 'Not quite') + '</p>' + (it.why ? '<p>' + it.why + '</p>' : '') + (it.p ? pg(it.p, it.g) : '') + '<p><button type="button" class="btn btn--solid" id="nx">' + (i + 1 < items.length ? 'Next' : 'See result') + '</button></p>';
      $('#nx', box).addEventListener('click', function () { i++; draw(true); }); $('#nx', box).focus({ preventScroll: true });
      var r = $('#nx', box).getBoundingClientRect(); if (r.bottom > window.innerHeight - 80) window.scrollBy({ top: r.bottom - window.innerHeight + 100, behavior: 'auto' });
    }
    function finish() {
      keys = null; if (o.done) o.done(score, max);
      box.innerHTML = '<div class="empty"><h2 tabindex="-1">' + (Math.round(score * 10) / 10) + ' of ' + max + '</h2><p>' + (score === max ? 'All correct.' : wrong.length + ' to look at again.') + '</p><p><button type="button" class="btn btn--solid" id="re">Try again</button> ' + (wrong.length && wrong.length < items.length ? '<button type="button" class="btn" id="rw">Retry the misses</button> ' : '') + (o.exit || '') + '</p></div>' + HOOK.confTable(sure) + (o.after || '');
      $('#re', box).addEventListener('click', function () { o.again(); }); if ($('#rw', box)) $('#rw', box).addEventListener('click', function () { player(box, wrong.slice(), { unit: o.unit, conf: o.conf, explainAll: o.explainAll, again: o.again, exit: o.exit }); });
      $('.empty h2', box).focus({ preventScroll: true }); window.scrollTo(0, 0);
    }
    draw();
  }
  function miss(k, add) { var m = store.get('missed', {}) || {}; if (add) m[k] = 1; else delete m[k]; store.set('missed', m); }

  /* ---------- Quiz ---------- */
  TITLES.quiz = 'Quiz';
  function quizItems(list) {
    var out = []; list.forEach(function (x) { var wr = CM.wrong[x.g + '/' + x.id] || {}; x.quiz.forEach(function (q) { var w = q.w || wr[q.id]; out.push({ sec: x.id, g: x.g, top: HOOK.topics(x.id, q.q + ' ' + q.c[q.a]), q: esc(q.q), c: S.shuffle(q.c.map(function (c, i) { return { t: esc(c), ok: i === q.a, why: w && w[i] }; })), why: esc(q.why), p: q.p, miss: x.g + x.id + '/' + q.id }); }); }); return out;
  }
  VIEWS.quiz = function (g, s) { var x = g && sec(g, s), m = Object.keys(store.get('missed', {}) || {}).length; return (x ? modes(x, 'quiz') : '') + page(head('Quiz', x ? esc(secName(x)) : g === 'missed' ? 'Questions you missed' : 'Mixed questions') + (x ? '' : gChips('quiz', g === 'missed' ? '-' : g)) + (!g && m ? '<p><a class="btn" href="#/quiz/missed">Only the ' + m + ' I missed</a></p>' : '') + HOOK.quizTop() + '<div id="pl"></div>', 'narrow'); };
  AFTER.quiz = function (g, s) {
    HOOK.quizAfter(); var x = g && sec(g, s); (function go() {
      var it = S.shuffle(quizItems(x ? [x] : READY.filter(function (y) { return !G(g) || y.g === g; }))), m = store.get('missed', {}) || {}; if (g === 'missed') it = it.filter(function (q) { return m[q.miss]; });
      if (!it.length) { $('#pl').innerHTML = '<div class="empty"><h2>No missed questions</h2><p><a class="btn btn--solid" href="#/quiz">Take the mixed quiz</a></p></div>'; return; }
      player($('#pl'), it, { conf: true, explainAll: true, again: go, done: function (a, n) { if (g !== 'missed') setBest('quiz-' + (x ? x.g + x.id : G(g) ? g : 'all'), a, n); } }); })();
  };

  /* ---------- Climb the ladder ---------- */
  TITLES.ladder = 'Climb the ladder';
  VIEWS.ladder = function (id) {
    var c = CM.ladder.filter(function (y) { return y.id === id; })[0], d = store.get('ladder', {}) || {};
    if (!c) return page(head('Climb the ladder', 'Each case moves through CANMAT’s five steps, which are the same for mania, bipolar I depression and maintenance. The other topics and guidelines have no such list, so those cases follow their own advice. Some choices are defensible without being the best fit.') + '<ol class="ladder">' + [['1', 'Review and assess'], ['2', 'Start first line'], ['3', 'Another first-line option'], ['4', 'Second line'], ['5', 'Third line']].reverse().map(function (x) { return '<li><b>Step ' + x[0] + '</b> ' + x[1] + '</li>'; }).join('') + '</ol>' + SECTS.filter(function (k) { return CM.ladder.some(function (y) { return y.s === k.s; }); }).map(function (k) { return '<h2>' + (k.g === 'bd' ? k.tab : G(k.g).tag + ': ' + lcf(k.tab)) + '</h2><div class="lst">' + CM.ladder.map(function (y, i) {
      return y.s !== k.s ? '' : '<a class="li" href="#/ladder/' + y.id + '"><span class="li__n">' + (i + 1) + '</span><span class="li__b"><strong>' + esc(y.title) + '</strong><span>' + esc(y.stem.split('. ')[0]) + '.</span></span><span class="li__m">' + (d[y.id] != null ? d[y.id] + '/' + y.steps.length : y.steps.length + ' steps') + '</span></a>'; }).join('') + '</div>'; }).join('') + '<p class="srcnote">All cases are invented for practice.</p>', 'narrow');
    return page(crumb('#/ladder', 'All cases') + head(esc(c.title)) + '<div id="pl"></div>', 'narrow');
  };
  AFTER.ladder = function (id) {
    var n = -1; CM.ladder.forEach(function (y, i) { if (y.id === id) n = i; }); if (n < 0) return; var c = CM.ladder[n], nx = CM.ladder[n + 1];
    (function go() {
      player($('#pl'), c.steps.map(function (s) { return { g: gOf(c.s), top: ['s' + c.s], sub: esc(c.stem), q: esc(s.q), c: S.shuffle(s.o.map(function (o) { return { t: esc(o[0]), ok: o[1], why: o[2] }; })), p: s.p }; }),
        { unit: 'Decision', explainAll: true, again: go, exit: nx ? '<a class="btn" href="#/ladder/' + nx.id + '">Next case</a>' : '<a class="btn" href="#/ladder">All cases</a>', done: function (a) { var d = store.get('ladder', {}) || {}; if (d[id] == null || a > d[id]) { d[id] = a; store.set('ladder', d); } } }); })();
  };

  /* ---------- Trap deck, line and level drill ---------- */
  TITLES.traps = 'Trap deck';
  function trapS(t) { return t[5] || '3'; }
  function trapItem(t) { return { sec: trapS(t), g: sectOf(trapS(t)).g, top: HOOK.topics(trapS(t), t[1]), tag: (sectOf(trapS(t)).g === 'bd' ? '' : G(sectOf(trapS(t)).g).tag + ', ') + sectOf(trapS(t)).tab, q: esc(t[1]), grid: true, c: [{ t: 'True', ok: t[2] }, { t: 'False', ok: !t[2] }], why: esc(t[3]), p: t[4] }; }
  VIEWS.traps = function (s) { if (s && !G(s) && !sectOf(s)) s = ''; return page(head('Trap deck', 'Is the statement true? Each one targets a common mix-up.') + gChips('traps', G(s) ? s : sectOf(s) ? sectOf(s).g : '') + (!s ? '' : '<div class="filters" role="group" aria-label="Section">' + SECTS.filter(function (k) { return k.g === (G(s) ? s : sectOf(s).g) && CM.traps.some(function (t) { return trapS(t) === k.s; }); }).map(function (k) { return ['/' + k.s, k.tab, k.s]; }).map(function (t) { return '<a class="filter" href="#/traps' + t[0] + '"' + ((s || undefined) === t[2] ? ' aria-current="page"' : '') + '>' + t[1] + '</a>'; }).join('') + '</div>') + '<div id="pl"></div>', 'narrow'); };
  AFTER.traps = function (s) { var list = CM.traps.filter(function (t) { return !s || trapS(t) === s || sectOf(trapS(t)).g === s; }); (function go() { player($('#pl'), S.shuffle(list).map(trapItem), { unit: 'Statement', again: go, done: function (a, n) { setBest('traps' + (s ? '-' + s : ''), a, n); } }); })(); };
  TITLES.levels = 'Line and level drill';
  VIEWS.levels = function (k) { var P = phaseOf(k); return page(head('Line and level drill', 'For ' + P.low + '. Up to ten treatments, two questions each.') + phaseTabs('levels', P.k) + '<div id="pl"></div>', 'narrow'); };
  function allRows(P) { return P.tb.rows.map(function (r) { return { id: r.id, name: r.name, line: r.line, lv: r.v[0], tx: r.tx, p: P.pg, d: r.d }; }).concat(P.tb.other); }
  AFTER.levels = function (k) { var P = phaseOf(k); (function go() {
    var pool = allRows(P).filter(function (r) { return !r.nd; }), pick = S.shuffle(pool.filter(function (r) { return r.line === 1; })).slice(0, 3).concat(S.shuffle(pool.filter(function (r) { return r.line === 2; })).slice(0, 3), S.shuffle(pool.filter(function (r) { return r.line === 3; })).slice(0, 2), S.shuffle(pool.filter(function (r) { return r.line < 1; })).slice(0, 2)), items = [];
    if (pick.length < 10) pick = pick.concat(S.shuffle(pool.filter(function (r) { return pick.indexOf(r) < 0; })).slice(0, 10 - pick.length));
    S.shuffle(pick).forEach(function (r) {
      var top = ['s' + P.s].concat(r.d.slice(0, 1));
      items.push({ top: top, q: '<b>' + esc(r.name) + '</b> for ' + P.low + ': which line?', grid: true, g: P.g, c: [1, 2, 3, 0, P.tb.other.some(function (r) { return r.line === 7; }) ? 7 : -1].map(function (l) { return { t: LINE[l], ok: l === r.line || l === r.tl }; }), why: esc(r.name) + ': ' + LINE[r.line].toLowerCase() + (r.lv == null ? (r.line === 0 && r.nt ? '. ' + esc(r.nt) + '.' : '. The data were too thin for a recommendation.') : ', ' + lvText(r.lv).toLowerCase() + '.') + (r.tl ? ' The article’s text says ' + LINE[r.tl].toLowerCase() + ', so either is accepted.' : ''), p: r.p });
      if (r.lv == null) return;
      var ls = r.lv < 0 ? [-1, -2, -3, -4] : [1, 2, 3, 4];
      items.push({ top: top, q: '<b>' + esc(r.name) + '</b>: what level of ' + (r.lv < 0 ? 'negative ' : '') + 'evidence ' + (P.tb.two ? 'outside the perinatal period, for ' + P.tb.cond : 'in ' + P.low) + '?', grid: true, g: P.g, c: ls.map(function (l) { return { t: lvText(l), ok: l === r.lv || l === r.tx }; }), why: r.tx ? 'The article gives two ratings: level ' + r.lv + ' in its table and level ' + r.tx + ' in its text. Either is accepted here.' : '', p: r.p });
    });
    player($('#pl'), items, { again: go, done: function (a, n) { setBest('levels' + (P.k === 'mania' ? '' : '-' + P.k), a, n); } });
  })(); };

  /* ---------- Rank the line ---------- */
  TITLES.rank = 'Rank the line';
  var RANKS = { mono: ['First-line monotherapies', 'Acute mania', 'mania'], combo: ['First-line combinations', 'Acute mania', 'mania'], second: ['Second-line treatments', 'Acute mania', 'mania'], dfirst: ['First-line treatments', 'Bipolar I depression', 'dep'], dsecond: ['Second-line treatments', 'Bipolar I depression', 'dep'], mfirst: ['First-line treatments', 'Maintenance', 'maint'], msecond: ['Second-line treatments', 'Maintenance', 'maint'] };
  function rankRows(k) { return PHASES[RANKS[k][2]].tb.rows.filter(function (x) { return x.grp === k; }); }
  VIEWS.rank = function (k) {
    if (!RANKS[k]) return page(head('Rank the line', 'Tap treatments in the order CANMAT says to try them. Only the bipolar I tables are ranked, so the other topics and guidelines are not here.') + '<div class="lst">' + Object.keys(RANKS).map(function (r) { var n = rankRows(r).length; return '<a class="li" href="#/rank/' + r + '">' + icon('list', 'hub__ico') + '<span class="li__b"><strong>' + RANKS[r][0] + '</strong><span>' + RANKS[r][1] + ', ' + n + ' to rank</span></span><span class="li__m">' + bestText('rank-' + r, 'Not tried') + '</span></a>'; }).join('') + '</div>', 'narrow');
    return page(crumb('#/rank', 'Rank the line') + head(RANKS[k][0], RANKS[k][1] + '. Tap in order, first choice first.') + '<div id="rk"></div>', 'narrow');
  };
  AFTER.rank = function (k) {
    if (!RANKS[k]) return; var rowsK = rankRows(k), P = PHASES[RANKS[k][2]], box = $('#rk');
    (function go() {
      var pool = S.shuffle(rowsK), out = [];
      function draw(f) {
        box.innerHTML = '<ol class="rk">' + rowsK.map(function (r, i) { return out[i] ? '<li><button type="button" class="rk__s" data-out="' + i + '" aria-label="Remove ' + esc(out[i].name) + ' from place ' + (i + 1) + '">' + esc(out[i].name) + '<span aria-hidden="true">×</span></button></li>' : '<li class="is-empty"></li>'; }).join('') + '</ol>' +
          (out.length < rowsK.length ? '<div class="rk__p">' + pool.filter(function (r) { return out.indexOf(r) < 0; }).map(function (r) { return '<button type="button" class="btn" data-in="' + r.id + '">' + esc(r.name) + '</button>'; }).join('') + '</div>' : '<p><button type="button" class="btn btn--solid" id="ck">Check my order</button></p>');
        $$('[data-in]', box).forEach(function (b) { b.addEventListener('click', function () { out.push(pool.filter(function (r) { return r.id === b.getAttribute('data-in'); })[0]); draw(true); }); });
        $$('[data-out]', box).forEach(function (b) { b.addEventListener('click', function () { out.splice(+b.getAttribute('data-out'), 1); draw(true); }); });
        if ($('#ck', box)) $('#ck', box).addEventListener('click', check);
        if (f) { var t = $('[data-in]', box) || $('#ck', box); if (t) t.focus({ preventScroll: true }); }
      }
      function check() {
        var ok = 0; rowsK.forEach(function (r, i) { if (out[i] === r) ok++; }); setBest('rank-' + k, ok, rowsK.length);
        box.innerHTML = '<p class="fb__h fb__h--' + (ok === rowsK.length ? 'g' : 'o') + '" role="status">' + ok + ' of ' + rowsK.length + ' in the right place</p><div class="table-wrap"><table><thead><tr><th scope="col">Rank</th><th scope="col">CANMAT</th><th scope="col">You put</th></tr></thead><tbody>' + rowsK.map(function (r, i) { var y = out[i] === r; return '<tr class="' + (y ? 'is-g' : 'is-b') + '"><td>' + (i + 1) + '</td><td><b>' + esc(r.name) + '</b></td><td>' + (y ? 'Correct' : esc(out[i].name)) + '</td></tr>'; }).join('') + '</tbody></table></div><p>The order weighs all phases of illness, safety, tolerability and switch risk, not just how well each works in ' + P.low + '. ' + pg('99–100, ' + P.pg) + '</p><p><button type="button" class="btn btn--solid" id="re">Try again</button> <a class="btn" href="#/map' + P.path + '">See the evidence map</a></p>';
        $('#re', box).addEventListener('click', go);
      }
      draw();
    })();
  };

  /* ---------- Table 24 (Section 8) ---------- */
  function safeTable(rs, linked) {
    var g = '';
    return '<div class="table-wrap emw" tabindex="0" role="region" aria-label="Safety and tolerability, scroll sideways for more columns"><table class="em em--s"><thead><tr><th scope="col">Drug</th>' + CM.safety.cols.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr></thead><tbody>' + rs.map(function (r) {
      var h = linked && r[1] !== g && r[1] !== r[0] ? '<tr class="em__g"><th scope="colgroup" colspan="7"><span>' + esc(r[1]) + '</span></th></tr>' : ''; g = r[1];
      return h + '<tr><th scope="row">' + (linked && r[2].length ? '<a href="#/drug/' + r[2][0] + '">' + esc(r[0]) + '</a>' : esc(r[0])) + '</th>' + r[3].map(function (v, i) { return '<td>' + con(v) + (r[4] === 'a' && i === 1 ? '<sup>a</sup>' : linked && r[4] === 'b' && i === 0 ? '<sup>b</sup>' : '') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
  }

  /* ---------- Table 3.5 of the MDD guideline ---------- */
  var RATE = { '1': ['+', 'More favourable'], '0': ['·', 'Neutral'], '-1': ['−', 'Less favourable'] };
  function rate(v) { return '<span class="rt3 rt3--' + (v === -1 ? 'n' : v) + '" title="' + RATE[v][1] + '">' + RATE[v][0] + '<span class="sr-only"> ' + RATE[v][1] + '</span></span>'; }
  function cmpTable() {
    var C = CM.compare, g = '';
    return '<div class="table-wrap emw" tabindex="0" role="region" aria-label="Antidepressants compared, scroll sideways for more columns"><table class="em em--s"><thead><tr><th scope="col">Drug</th>' + C.cols.map(function (c) { return '<th scope="col">' + c + '</th>'; }).join('') + '</tr></thead><tbody>' + C.rows.map(function (r) {
      var h = r[1] !== g ? '<tr class="em__g"><th scope="colgroup" colspan="9"><span>' + (r[1] === 'Other' ? 'Others' : r[1] + 's') + '</span></th></tr>' : ''; g = r[1];
      return h + '<tr><th scope="row"><a href="#/drug/' + r[0] + '">' + esc(CM.drugNames[r[0]]) + '</a>' + (r[3] ? '*' : '') + '</th>' + r[2].map(function (v) { return '<td>' + rate(v) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div><div class="key"><p>' + rate(1) + ' more favourable, ' + rate(0) + ' neutral, ' + rate(-1) + ' less favourable</p>' + C.rows.filter(function (r) { return r[3]; }).map(function (r) { return '<p>* ' + esc(CM.drugNames[r[0]]) + ': ' + esc(r[3].charAt(0).toLowerCase() + r[3].slice(1)) + '.</p>'; }).join('') + '</div>';
  }
  function cmpDrug(id) {
    var r = CM.compare.rows.filter(function (x) { return x[0] === id; })[0]; if (!r) return '';
    return '<h2>Compared with other first-line antidepressants in MDD ' + pg('658', 'mdd') + '</h2><dl class="ph5">' + r[2].map(function (v, i) { return '<div><dt>' + CM.compare.full[i] + '</dt><dd>' + rate(v) + ' ' + RATE[v][1] + '</dd></div>'; }).join('') + '</dl>' + (r[3] ? '<p>' + esc(r[3]) + '.</p>' : '') + '<p><a class="btn" href="#/map/compare">Compare all 17</a></p>';
  }

  /* ---------- Evidence map ---------- */
  TITLES.map = 'Evidence map';
  var sortK = '', lineF = 0;
  VIEWS.map = function (which) {
    var P = phaseOf(which), tabs = phaseTabs('map', which === 'agitation' || which === 'safety' || which === 'comorbid' || which === 'compare' ? which : P.k, [['/agitation', 'Agitation', 'agitation'], ['/safety', 'Safety', 'safety'], ['/comorbid', 'Comorbidity', 'comorbid']]);
    if (which === 'compare') return page(head('Compare antidepressants', 'The 17 first-line antidepressants for MDD, rated by CANMAT. Table 3.5.') + tabs + cmpTable() + '<p class="srcnote">Neutral means neutral. It does not mean halfway between the other two. The differences are small, and a drug can still be the right choice despite a less favourable mark. ' + pg('657–658') + '</p><p><a class="btn" href="#/fit/mad">Match to the patient</a> <a class="btn" href="#/map/mad">Doses and lines</a></p>');
    if (which === 'comorbid') return page(head('Evidence map', 'Treatments for bipolar disorder with another condition. The article gives a level but no line for most of these.') + tabs + CM.comorb.map(function (c) { return '<h2>' + esc(c.t) + '</h2><div class="table-wrap"><table class="ag"><thead><tr><th scope="col">Treatment</th><th scope="col">Level</th></tr></thead><tbody>' + c.rows.map(function (r) { return '<tr><th scope="row">' + (r[4].length === 1 ? '<a href="#/drug/' + r[4][0] + '">' + esc(r[0]) + '</a>' : esc(r[0])) + (r[2] ? '<br><small>' + esc(r[2]) + '</small>' : '') + '</th><td>' + lvCell(r[1]) + ' ' + pg(r[3]) + '</td></tr>'; }).join('') + '</tbody></table></div>'; }).join('') + '<p class="srcnote">Levels are low because trials are few and measure different outcomes. A negative level means the treatment did not beat its comparison.</p><p><a class="btn" href="#/read/bd/7/cprin">What to treat first</a></p>');
    if (which === 'safety') return page(head('Evidence map', 'How much safety, tolerability and switch risk should weigh on the choice of each drug. Table 24.') + tabs + safeTable(CM.safety.rows, true) + '<div class="key"><p>' + con(0) + ' limited, ' + con(1) + ' minor, ' + con(2) + ' moderate, ' + con(3) + ' significant impact on treatment selection, ' + con(null) + ' not known</p><p><sup>a</sup> ' + esc(CM.safety.notes.a) + '</p><p><sup>b</sup> ' + esc(CM.safety.notes.b) + '</p></div><p class="srcnote">These ratings cover harm, not whether the drug works. ' + pg('143') + '</p><p><a class="btn" href="#/read/bd/8/smon">What to check, and when</a></p>');
    if (which === 'agitation') { var a = CM.tables.agitation;
      return page(head('Evidence map', a.title + '. ' + a.src) + tabs + '<div class="callout callout--caution"><p class="callout__title">Study doses, not dosing advice</p>These are the doses used in the trials. A safe dose depends on the full assessment.</div><div class="table-wrap" tabindex="0" role="region" aria-label="Agitation table"><table class="ag"><thead><tr><th scope="col">Option</th><th scope="col">Line</th><th scope="col">Level</th><th scope="col">Single dose</th><th scope="col">Max in 24 h</th></tr></thead><tbody>' + a.rows.map(function (r) { return '<tr><th scope="row">' + esc(r.name) + (r.nb ? '*' : '') + ' ' + phTag(r) + '</th><td>' + lineTag(r.line) + '</td><td>' + ev(r.lv) + '</td><td>' + esc(r.one) + '</td><td>' + esc(r.max) + '</td></tr>'; }).join('') + '</tbody></table></div><p class="srcnote">* Studies were not specific to bipolar disorder; they included schizophrenia or other diagnoses.</p>' + phNote()); }
    if (P.tb.flat) return page(head('Evidence map', P.tb.title + '. ' + P.tb.src + '. ' + (P.tb.two ? 'Two levels: how well the drug works outside the perinatal period, then in ' + (P.set === 'preg' ? 'pregnancy' : 'the postpartum') + '. Neither level rates safety. Within a line, order is alphabetical.' : 'CANMAT gives only a line and a level here, and does not rank treatments within a line.')) + tabs + [1, 2, 3, 9, 8, 0, 7, -1].map(function (l) {
      var rs = P.tb.other.filter(function (r) { return r.line === l; }); return !rs.length ? '' : '<h2>' + LINE[l] + '</h2><div class="table-wrap"><table class="ag"><thead><tr><th scope="col">Treatment</th><th scope="col">' + (P.tb.two ? 'Levels' : 'Level') + '</th><th scope="col">Note</th></tr></thead><tbody>' + rs.map(function (r) { return '<tr><th scope="row">' + (r.d.length ? '<a href="#/drug/' + r.d[0] + '">' + esc(r.name) + '</a>' : esc(r.name)) + ' ' + phTag(r) + '</th><td>' + (P.tb.two && r.lv ? ev(r.lv) + ' <span class="muted">then</span> ' + ev(r.l2) : lvCell(r.lv)) + '</td><td>' + (r.nt ? esc(r.nt) + '. ' : '').replace('.. ', '. ') + pg(r.p) + '</td></tr>'; }).join('') + '</tbody></table></div>'; }).join('') + phNote());
    var t = P.tb, rs = t.rows.map(function (r, i) { return { r: r, i: i }; }).filter(function (x) { return !lineF || x.r.line === lineF; }), ci = -1; t.cols.forEach(function (c, i) { if (c.k === sortK) ci = i; });
    function val(v, c) { return c.kind === 'con' ? v : v == null ? 5 : v < 0 ? 10 + v : v; }   // sort: levels 1-4, no data, then negative (level 1 negative last)
    if (ci >= 0) rs.sort(function (a, b) { return val(a.r.v[ci], t.cols[ci]) - val(b.r.v[ci], t.cols[ci]) || a.i - b.i; });
    var marks = {};
    var body = rs.map(function (x) { var r = x.r; return '<tr><th scope="row"><a href="#/drug/' + r.d[0] + '">' + esc(r.name) + '</a><span class="em__m">' + (r.line === 1 ? '1st' : '2nd') + ' line ' + phTag(r) + '</span></th>' + r.v.map(function (v, i) { var n = r.n && r.n[i]; if (n) marks[n] = 1; return '<td>' + (t.cols[i].kind === 'ev' ? ev(v) : con(v, r.x && r.x[i])) + (n ? '<sup>' + n + '</sup>' : '') + '</td>'; }).join('') + '</tr>'; }).join('');
    return page(head('Evidence map', t.title + '. ' + t.src + '. ' + P.intro + ' Tap a column heading to sort by it.') + tabs +
      '<div class="filters" role="group" aria-label="Line">' + [[0, 'Both lines'], [1, 'First line'], [2, 'Second line']].map(function (l) { return '<button type="button" class="filter" data-line="' + l[0] + '" aria-pressed="' + (lineF === l[0]) + '">' + l[1] + '</button>'; }).join('') + (ci >= 0 ? '<button type="button" class="filter" data-sort="">Back to CANMAT’s order</button>' : '') + '</div>' +
      '<div class="table-wrap emw" tabindex="0" role="region" aria-label="Evidence map, scroll sideways for more columns"><table class="em"><thead><tr><th scope="col">Treatment</th>' + t.cols.map(function (c) { return '<th scope="col" aria-sort="' + (sortK === c.k ? 'ascending' : 'none') + '"><button type="button" data-sort="' + c.k + '">' + c.t + (sortK === c.k ? ' ▲' : '') + '</button></th>'; }).join('') + '</tr></thead><tbody>' + body + '</tbody></table></div>' +
      '<div class="key"><p><b>Evidence</b> ' + ev(1) + ' strongest to ' + ev(4) + ' weakest, ' + ev(-1) + ' negative (does not work), ' + ev(null) + ' no data</p><p><b>Concern</b> ' + con(0) + ' limited, ' + con(1) + ' minor, ' + con(2) + ' moderate, ' + con(3) + ' significant</p>' + Object.keys(marks).sort().map(function (m) { return '<p><sup>' + m + '</sup> ' + esc(t.notes[m]) + '</p>'; }).join('') + (P.k === 'mania' && marks.a ? '<p class="srcnote">Source note: the article marks aripiprazole and paliperidone with its footnote “a”, which is about combination therapy. Its footnote “b” has the wording that fits, so this app uses that.</p>' : '') + '</div>' + phNote());
  };
  AFTER.map = function () { $$('[data-sort]').forEach(function (b) { b.addEventListener('click', function () { var k = b.getAttribute('data-sort'), w = $('.emw').scrollLeft; sortK = k === sortK ? '' : k; S.rerender(); $('.emw').scrollLeft = w; }); }); $$('[data-line]').forEach(function (b) { b.addEventListener('click', function () { lineF = +b.getAttribute('data-line'); S.rerender(); }); }); wirePh(); };
  function wirePh() { var c = $('[data-ph]'); if (c) c.addEventListener('change', function () { store.set('ph', c.checked); S.rerender(); }); }

  /* ---------- Patient-fit ---------- */
  TITLES.fit = 'Patient-fit view';
  var picked = {};
  VIEWS.fit = function (k) {
    var P = phaseOf(k), t = P.tb, on = P.fit.filter(function (f) { return picked[P.k + f.id]; });
    var res = (t.flat ? t.other : t.rows).map(function (r) { return { r: r, f: on.filter(function (f) { return (f.fav || []).indexOf(r.id) >= 0; }), c: on.filter(function (f) { return (f.caut || []).indexOf(r.id) >= 0; }) }; });
    function row(x) { return '<li class="ft' + (x.f.length ? ' ft--f' : '') + (x.c.length ? ' ft--c' : '') + '"><span class="ft__n">' + (x.r.d.length ? '<a href="#/drug/' + x.r.d[0] + '">' + esc(x.r.name) + '</a>' : esc(x.r.name)) + ' ' + phTag(x.r) + '</span>' + x.f.map(function (f) { return '<span class="ft__t ft__t--f">Favoured: ' + esc(f.sf || f.s || f.t.toLowerCase()) + '</span>'; }).join('') + x.c.map(function (f) { return '<span class="ft__t ft__t--c">Caution: ' + esc(f.s || f.t.toLowerCase()) + '</span>'; }).join('') + '</li>'; }
    return page(head('Patient-fit view', 'Tick what applies to ' + P.pt + '. ' + (t.flat ? 'CANMAT does not rank treatments within a line here; the tags' : 'Treatments stay in CANMAT’s order; the tags') + ' show what each feature favours or cautions against.') + phaseTabs('fit', P.k) +
      '<div class="fit"><fieldset class="fit__q"><legend>Patient features</legend>' + P.fit.map(function (f, i) { return (f.safe && !P.fit[i - 1].safe ? '<p class="fit__h">Side effects and monitoring</p>' : '') + '<label><input type="checkbox" data-fit="' + P.k + f.id + '"' + (picked[P.k + f.id] ? ' checked' : '') + '><span>' + esc(f.t) + '</span></label>'; }).join('') + (on.length ? '<button type="button" class="link-btn" id="clr">Clear all</button>' : '') + '</fieldset><div class="fit__r">' +
      (on.length ? '<div class="card"><h2>What CANMAT says</h2><ul class="says">' + on.map(function (f) { return '<li><b>' + esc(f.t) + '.</b> ' + esc(f.say) + ' ' + pg(f.p) + '</li>'; }).join('') + '</ul></div>' : '<p class="muted">Nothing ticked yet, so this is the standard list.</p>') +
      P.groups.map(function (h) { return '<h2>' + h[1] + '</h2>' + (h[2] ? '<p class="muted">' + h[2] + '</p>' : '') + '<ol class="fts">' + res.filter(function (x) { return x.r.grp === h[0]; }).map(row).join('') + '</ol>'; }).join('') +
      '<p class="srcnote">For study only. No tag means the guideline does not link that feature to that treatment. It does not check doses, interactions or medical conditions.</p>' + phNote() + '</div></div>');
  };
  AFTER.fit = function () {
    $$('[data-fit]').forEach(function (c) { c.addEventListener('change', function () { var id = c.getAttribute('data-fit'); if (c.checked) picked[id] = 1; else delete picked[id]; S.rerender(); var n = $('[data-fit="' + id + '"]'); if (n) n.focus({ preventScroll: true }); }); });
    if ($('#clr')) $('#clr').addEventListener('click', function () { picked = {}; S.rerender(); }); wirePh();
  };

  /* ---------- One drug, every phase ---------- */
  TITLES.drug = 'One drug, every phase';
  function has(id) { return function (r) { return r.d.indexOf(id) >= 0; }; }
  function drugRows(id) {   // rows per phase, plus agitation
    var o = { ag: CM.tables.agitation.rows.filter(has(id)) };
    PKEYS.forEach(function (k) { o[k] = allRows(PHASES[k]).filter(has(id)); }); return o;
  }
  /* The row that stands for the drug itself: used alone if there is one, otherwise as an add-on. Dose-form rows (LAI) come last. */
  function solo(rows, id) { var own = rows.filter(function (r) { return r.d.length === 1 || r.d[0] === 'antidepressants'; }), o = own.filter(function (r) { return !r.form; }); if (!o.length) o = own; return o.filter(function (r) { return !r.adj; })[0] || o[0]; }
  /* One cell per column, merged from every ranking table that lists the drug. The table made for that phase wins; other tables are named when they differ. */
  var CELL = [['am', 'mania'], ['ad', 'dep'], ['pa', 'maint'], ['pm', 'maint'], ['pd', 'maint'], ['as', 'mania'], ['at', 'mania'], ['ms', 'maint'], ['mt', 'maint'], ['sw', 'mania'], ['sm', 'dep']];
  function evidence(id) {
    var src = PKEYS.map(function (k) { var P = PHASES[k]; return { P: P, r: solo(P.tb.rows.filter(has(id)), id) }; }).filter(function (x) { return x.r && !x.r.form && (x.r.d[0] !== 'antidepressants' || id === 'antidepressants'); });
    var alone = src.filter(function (x) { return !x.r.adj; }), use = alone.length ? alone : src; if (!use.length) return null;
    var t24 = CM.safety.rows.filter(function (r) { return r[2].indexOf(id) >= 0; }), differ = [];   // Table 24 replaces the concern cells where it lists the drug
    var html = CELL.map(function (c) {
      var hits = use.map(function (x) { for (var i = 0; i < x.P.tb.cols.length; i++) if (x.P.tb.cols[i].k === c[0]) return { P: x.P, c: x.P.tb.cols[i], v: x.r.v[i], n: x.r.n && x.r.n[i], x: x.r.x && x.r.x[i] }; return null; }).filter(Boolean); if (!hits.length) return '';
      var h = hits.filter(function (y) { return y.P.k === c[1]; })[0] || hits[0], ev1 = h.c.kind === 'ev', nt = h.n && !h.P.tb.own[h.n] ? h.P.tb.notes[h.n] : '';
      var diff = hits.filter(function (y) { return y.v !== h.v; }).map(function (y) { return y.P.tb.src + ' says ' + (ev1 ? lvText(y.v).toLowerCase() : CON[y.v].toLowerCase()) + '.'; });
      if (!ev1 && t24.length) { var n = ['as', 'ms', 'at', 'mt', 'sm', 'sw'].indexOf(c[0]); if (t24.length === 1) hits.forEach(function (y) { if (y.v !== t24[0][3][n]) differ.push(y.P.tb.src + ' rates ' + CM.safety.cols[n].toLowerCase() + ' as ' + CON[y.v].toLowerCase() + '.'); }); return ''; }
      return '<div><dt>' + h.c.t + '</dt><dd>' + (ev1 ? ev(h.v) + ' ' + lvText(h.v) : con(h.v, h.x) + ' ' + CON[h.v] + ' concern') + (nt ? '<small>' + esc(nt) + '</small>' : '') + (diff.length ? '<small>' + esc(diff.join(' ')) + '</small>' : '') + '</dd></div>'; }).join('');
    return { html: html, differ: differ, adj: !alone.length, pg: use.map(function (x) { return x.P.pg; }).join(', ') };
  }
  /* Section 8 on a drug page: Table 24, what to check, what to watch for */
  function safety(id, E) {
    var Z = CM.safety, hit = function (l) { return function (r) { return r[l].indexOf(id) >= 0; }; }, rs = Z.rows.filter(hit(2)), mon = Z.mon.filter(hit(1)); if (mon.length) mon = [Z.mon[0]].concat(mon); var lv = Z.levels.filter(function (l) { return l[0] === CM.drugNames[id]; })[0], risk = (Z.risk[id] || []).concat(Z.antipsychotics.indexOf(id) >= 0 ? [Z.classRisk] : []);
    if (!rs.length && !mon.length && !risk.length) return '';
    return '<h2>Safety and monitoring in bipolar disorder</h2>' + (rs.length === 1 ? '<dl class="ph5">' + rs[0][3].map(function (v, i) { return '<div><dt>' + Z.cols[i] + '</dt><dd>' + con(v) + ' ' + (v == null ? 'Not known' : CON[v] + ' concern') + '</dd></div>'; }).join('') + '</dl>' : rs.length ? safeTable(rs) : '') +
      (rs.length ? '<p class="srcnote">' + (rs.length === 1 && rs[0][0] !== CM.drugNames[id] ? 'Table 24 rates ' + esc(rs[0][0]) + '. ' : 'From Table 24. ') + (rs[0][4] && rs.length === 1 && id !== 'ketamine' ? esc(Z.notes[rs[0][4]]) + ' ' : '') + (E && E.differ.length ? esc(E.differ.join(' ')) + ' ' : '') + pg('143', 'bd') + '</p>' : '') +
      (mon.length ? '<h3>Check</h3><ul class="says">' + mon.map(function (m) { return '<li>' + (mon.length > 1 ? '<b>' + esc(m[0]) + '.</b> ' : '') + 'Start: ' + esc(m[2].charAt(0).toLowerCase() + m[2].slice(1)).replace(/^hLA/, 'HLA') + '. Follow-up: ' + esc(m[3].charAt(0).toLowerCase() + m[3].slice(1)).replace(/ Serum level.*/, '') + (/\.$/.test(m[3].replace(/ Serum level.*/, '')) ? '' : '.') + ' ' + pg(m[4], 'bd') + '</li>'; }).join('') + (lv ? '<li><b>Serum level.</b> ' + md(lv[1]) + '. ' + (/^Trough/.test(lv[2]) ? 'Draw at the trough, 12 hours after a dose' : 'Draw at the trough, ' + esc(lv[2].charAt(0).toLowerCase() + lv[2].slice(1))) + '. ' + esc(lv[3]) + '. ' + pg('142–143', 'bd') + '</li>' : '') + '</ul>' : '') +
      (risk.length ? '<h3>Watch for</h3><ul class="says">' + risk.map(function (r) { return '<li>' + esc(r[0]) + ' ' + pg(r[1], 'bd') + '</li>'; }).join('') + '</ul>' : '') + '<p><a class="btn" href="#/read/bd/8">Read Section 8</a> <a class="btn" href="#/map/safety">Compare drugs</a></p>';
  }
  function comorbid(id) {
    var l = []; CM.comorb.forEach(function (c) { c.rows.forEach(function (r) { if (r[4].indexOf(id) >= 0) l.push([c.t, r]); }); });
    return l.length ? '<h2>Bipolar disorder with another condition <small>' + esc(G('bd').short) + '</small></h2><div class="table-wrap"><table><thead><tr><th scope="col">Condition</th><th scope="col">Used as</th><th scope="col">Level</th></tr></thead><tbody>' + l.map(function (x) { return '<tr><td>' + esc(x[0]) + '</td><td>' + esc(x[1][0]) + '</td><td>' + lvCell(x[1][1]) + ' ' + pg(x[1][3]) + (x[1][2] ? '<br><small>' + esc(x[1][2]) + '</small>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div><p><a class="btn" href="#/map/comorbid">All comorbid conditions</a></p>' : '';
  }
  /* The perinatal guideline on a drug page: one row per condition, pregnancy beside breastfeeding */
  function periDrug(id) {
    var x = drugRows(id); function c(r) { return r ? lineTag(r.line) + (r.nt ? '<br><small>' + esc(r.nt) + '</small>' : '') : '<span class="muted">Not listed</span>'; }
    var l = CM.peri.map(function (c0) { return [c0, x['pg' + c0.id].filter(function (r) { return !r.nd; })[0] || x['pg' + c0.id][0], x['la' + c0.id][0]]; }).filter(function (y) { return y[1] || y[2]; });
    return l.length ? '<h2>In pregnancy and while breastfeeding <small>' + esc(G('per').short) + '</small></h2><div class="table-wrap"><table><thead><tr><th scope="col">For</th><th scope="col">Pregnancy</th><th scope="col">Breastfeeding</th></tr></thead><tbody>' + l.map(function (y) { return '<tr><td><a href="#/map/pg' + y[0].id + '">' + esc(y[0].tab) + '</a><br>' + pg(y[0].pg === y[0].la ? y[0].pg : y[0].pg + ', ' + y[0].la) + '</td><td>' + c(y[1]) + '</td><td>' + c(y[2]) + '</td></tr>'; }).join('') + '</tbody></table></div><p class="srcnote">These lines are for starting or switching. If a drug is working, do not usually change it because of its place here, unless it is listed as not recommended. ' + pg('452–453', 'per') + '</p>' : '';
  }
  function preg(id) {
    var c = CM.preg[id]; if (!c) return '';
    var P1 = { B: 'no evidence of risk in humans', C: 'risk cannot be ruled out', D: 'evidence of risk, though the benefit may outweigh it' }, L1 = { L2: 'safer', L3: 'moderately safe', L4: 'possibly hazardous' };
    return '<h2>The old pregnancy letters (2018 guideline)</h2><p>Old FDA category <b>' + c[0] + '</b> (' + P1[c[0]] + '). Breastfeeding <b>' + c[1] + '</b> (' + L1[c[1]] + '). ' + pg('130', 'bd') + '</p><p class="srcnote">The FDA replaced these categories in 2015, so use the perinatal guideline’s lines instead. <a href="#/read/per/p6">Medication in pregnancy and breastfeeding</a></p>';
  }
  VIEWS.drug = function (id) {
    var nm = CM.drugNames[id];
    if (!nm) return page(head('One drug, every phase', 'Each treatment’s line by diagnosis. Open one for the evidence, its place in pregnancy and breastfeeding, cautions and key points.') + '<div class="lst">' + Object.keys(CM.drugNames).map(function (d) {
      var x = drugRows(d), tags = PKEYS.filter(function (k) { return ['age', 'preg', 'lact'].indexOf(PHASES[k].set) < 0; }).map(function (k) { var r = solo(x[k], d), ad = r && r.line === 0 && r.d[0] === 'antidepressants' && x[k].filter(function (y) { return y.adj; })[0];
        return (r ? [r].concat(ad || []) : []).map(function (r) { return '<span class="dl"><span>' + PHASES[k].short + (r.form ? ', injection' : r.adj && !/add-on$/.test(PHASES[k].short) ? ', add-on' : ad ? ', alone' : '') + '</span> ' + lineTag(r.line) + '</span>'; }).join(''); }).join('');
      return '<a class="li" href="#/drug/' + d + '"><span class="li__b"><strong>' + CM.drugNames[d] + '</strong></span><span class="li__m">' + (tags || (x.ag.length && !PKEYS.some(function (k) { return x[k].length; }) ? 'Agitation only' : PKEYS.some(function (k) { return PHASES[k].tb.two && x[k].length; }) ? 'Pregnancy and breastfeeding tables' : 'In combination only')) + '</span></a>'; }).join('') + '</div>', 'narrow');
    var x = drugRows(id), ph = CM.ph.drugs[id], E = evidence(id);
    return page(crumb('#/drug', 'All treatments') + head(nm, 'What each CANMAT guideline says: ' + GNAMES + '.') +
      PKEYS.map(function (k) { var P = PHASES[k]; return x[k].length && !P.tb.two ? '<h2>' + P.tb.title + ' <small>' + esc(G(P.g).short) + '</small></h2><div class="table-wrap"><table><thead><tr><th scope="col">Used as</th><th scope="col">Line</th><th scope="col">Level</th></tr></thead><tbody>' + x[k].map(function (r) { return '<tr><td>' + esc(r.name) + '</td><td>' + lineTag(r.line) + '</td><td>' + lvCell(r.lv) + ' ' + pg(r.p) + (r.nt ? '<br><small>' + esc(r.nt) + '</small>' : r.tx ? '<br><small>Text says level ' + r.tx + '</small>' : '') + '</td></tr>'; }).join('') + '</tbody></table></div>' : ''; }).join('') +
      (x.ag.length ? '<h2>Agitation <small>' + esc(G('bd').short) + '</small></h2><div class="table-wrap"><table><tbody>' + x.ag.map(function (r) { return '<tr><td>' + esc(r.name) + '</td><td>' + lineTag(r.line) + '</td><td>' + ev(r.lv) + ' ' + pg('110') + '</td></tr>'; }).join('') + '</tbody></table></div>' : '') +
      (E ? '<h2>Evidence in every phase, ' + (E.adj ? 'as an add-on' : 'used alone') + ', bipolar disorder ' + pg(E.pg, 'bd') + '</h2><dl class="ph5">' + E.html + '</dl><p class="srcnote">These are evidence levels from the ranking tables. Where the tables disagree, the one made for that phase is shown first.</p>' : '') + cmpDrug(id) + periDrug(id) + comorbid(id) + preg(id) + safety(id, E) +
      (CM.drugPearls[id] ? '<h2>Key points</h2><ul class="says">' + CM.drugPearls[id].map(function (k) { return '<li>' + esc(k[0]) + ' ' + pg(k[1], k.g) + '</li>'; }).join('') + '</ul>' : '') +
      (['ect', 'rtms', 'light', 'tdcs', 'vns'].indexOf(id) >= 0 ? '' : '<h2>In the Philippines</h2><div class="phbar"><p>' + (ph ? '<b>In the PNF:</b> ' + esc(ph.f) + '.' + (ph.map ? ' Also on the DOH Medicine Access Program for Mental Health list.' : '') + (ph.part ? ' <b>' + esc(ph.part) + '</b>' : '') : '<b>Not found</b> in the PNF list.') + '</p><p>Not from CANMAT. ' + esc(CM.ph.asOf) + '. The DOH’s live list may have newer additions.</p></div>'), 'narrow');
  };

  /* ---------- Why this line? ---------- */
  TITLES.why = 'Why this line?';
  VIEWS.why = function (id) { var gf = G(id) ? id : ''; return page(head('Why this line?', 'Think of your own answer first, then open the card.') + gChips('why', gf) + SECTS.filter(function (k) { return (!gf || k.g === gf) && CM.why.some(function (w) { return w.s === k.s; }); }).map(function (k) { return '<h2>' + (k.g === 'bd' ? k.tab : G(k.g).tag + ': ' + lcf(k.tab)) + '</h2>' + CM.why.filter(function (w) { return w.s === k.s; }).map(function (w) { return '<details class="why" id="w-' + w.id + '"><summary>' + esc(w.t) + '</summary><div>' + w.a.map(function (a) { return '<p>' + md(a) + '</p>'; }).join('') + '<p class="why__t">' + esc(w.take) + '</p>' + (w.infer ? '<p class="srcnote">The guideline gives the ranking and the data; this link between them is the app’s reading.</p>' : '') + pg(w.p, k.g) + '</div></details>'; }).join(''); }).join(''), 'narrow'); };
  AFTER.why = function (id) { var d = id && document.getElementById('w-' + id); if (d) { d.open = true; window.requestAnimationFrame(function () { d.scrollIntoView({ block: 'center' }); }); } };

  /* ---------- Glossary + tap-to-define ---------- */
  TITLES.glossary = 'Glossary';
  VIEWS.glossary = function () { return page(head('Glossary', 'Terms as these guidelines use them.') + '<dl class="gloss">' + Object.keys(GLOSS).sort().map(function (k) { var g = GLOSS[k]; return '<div id="g-' + k.replace(/[^a-z0-9]+/g, '-') + '"><dt>' + esc(g.t) + '</dt><dd>' + esc(g.d) + ' ' + pg(g.p, g.s.g) + '</dd></div>'; }).join('') + '</dl>', 'narrow'); };
  AFTER.glossary = function (k) { var e = k && document.getElementById('g-' + k); if (e) { e.classList.add('is-hit'); window.requestAnimationFrame(function () { e.scrollIntoView({ block: 'center' }); }); } };
  var pop = document.createElement('div'); pop.className = 'pop'; pop.hidden = true; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Definition'); document.body.appendChild(pop); var popBtn = null;
  function closePop(f) { if (pop.hidden) return; pop.hidden = true; if (f && popBtn) popBtn.focus(); }
  document.addEventListener('click', function (e) { var b = e.target.closest('.term'); if (!b) { if (!pop.contains(e.target) || e.target.closest('.pop button')) closePop(!!e.target.closest('.pop button')); return; } var g = GLOSS[b.getAttribute('data-term')]; popBtn = b; pop.innerHTML = '<p><strong>' + esc(g.t) + '</strong></p><p>' + esc(g.d) + '</p>' + pg(g.p, g.s.g) + '<button type="button" class="btn">Close</button>'; pop.hidden = false; pop.querySelector('button').focus({ preventScroll: true }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePop(true); });
  window.addEventListener('hashchange', function () { closePop(); });

  /* ---------- Search ---------- */
  READY.forEach(function (x) {
    var b = x.g + '/' + x.id;
    x.read.forEach(function (r) { S.search({ title: r.t, kind: 'Guideline', href: '#/read/' + b + '/' + r.id, text: r.b.map(function (k) { return plain(k.p || k.tip || k.warn || k.note || (k.ul || k.ol || []).join(' ') || (k.table ? k.table.cap + ' ' + k.table.rows.map(function (q) { return q.join(' '); }).join(' ') : '')); }).join(' ') }); });
    x.glossary.forEach(function (t) { S.search({ title: t[0], kind: 'Glossary', href: '#/glossary/' + t[0].toLowerCase().replace(/[^a-z0-9]+/g, '-'), text: t[1] }); });
    x.cards.forEach(function (c) { S.search({ title: c[1], kind: 'Flashcard', href: '#/cards/' + b, text: c[2] }); });
  });
  Object.keys(CM.drugNames).forEach(function (d) { var x = drugRows(d); S.search({ title: CM.drugNames[d], kind: 'Treatment', href: '#/drug/' + d, text: PKEYS.map(function (k) { return x[k].map(function (r) { return r.name + ', ' + PHASES[k].low + ': ' + LINE[r.line]; }).join('. '); }).filter(Boolean).join('. ') + '. ' + (CM.drugPearls[d] || []).concat(CM.safety.risk[d] || []).map(function (k) { return k[0]; }).join(' ') }); });
  CM.why.forEach(function (w) { S.search({ title: w.t, kind: 'Why this line?', href: '#/why/' + w.id, text: plain(w.a.join(' ')) }); });
  var API = { pgPlain: pgPlain, lcf: lcf, $: $, $$: $$, md: md, plain: plain, pg: pg, head: head, page: page, READY: READY, meta: meta, sec: sec, player: player, quizItems: quizItems, trapItem: trapItem, miss: miss, setBest: setBest, hook: HOOK, PHASES: PHASES, PKEYS: PKEYS, LINE: LINE, lineTag: lineTag, lvText: lvText, lvCell: lvCell, solo: solo, drugRows: drugRows, setTabs: setTabs, gOf: gOf, G: G, num: num, gChips: gChips };
  if (window.LEARN) window.LEARN(S, API);
  if (window.EXTRAS) window.EXTRAS(S, API);
  if (window.DX) window.DX(S, API);
  if (window.TEACH) window.TEACH(S, API);
  PRACTICE.concat(TOOLS).forEach(function (p) { S.search({ title: p.label, kind: 'Tool', href: p.href, text: p.d }); });
};
