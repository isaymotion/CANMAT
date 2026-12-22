/* CANMAT Study Companion: diagnostic helper and look-alikes (1.7.0). Data: CM.dx, CM.look and CM.lookQ in data/bd-s2.js.
   js/screens.js calls window.DX(S, X) once. Ticks stay in memory only and are never saved. */
window.DX = function (S, X) {
  'use strict';
  var CM = window.CM, D = CM.dx, esc = S.esc, VIEWS = S.VIEWS, AFTER = S.AFTER, TITLES = S.TITLES;
  var $ = X.$, $$ = X.$$, pg = X.pg, head = X.head, page = X.page;
  function li(a) { return '<ul>' + a.map(function (x) { return '<li>' + esc(x[0]) + (x[1] ? ' ' + pg(x[1]) : '') + '</li>'; }).join('') + '</ul>'; }
  function box(k, v, t, on) { return '<label><input type="checkbox" data-' + k + '="' + v + '"' + (on ? ' checked' : '') + '><span>' + esc(t) + '</span></label>'; }
  function radio(k, v, t, on) { return '<label><input type="radio" name="' + k + '" data-r="' + k + '" value="' + v + '"' + (on ? ' checked' : '') + '><span>' + esc(t) + '</span></label>'; }
  function radios(k, q, opts) { return '<fieldset class="fit__q"><legend>' + esc(q) + '</legend>' + opts.map(function (o) { return radio(k, o[0], o[1], st[k] === o[0]); }).join('') + '</fieldset>'; }
  var NOTE = '<p class="srcnote">For study and discussion with your senior. It is not a scored test and does not make the diagnosis. Nothing you tick is saved. Use DSM-5 for the full criteria.</p>';

  /* ---------- Diagnostic helper ---------- */
  TITLES.dx = 'Diagnostic helper';
  var st = { clue: {}, sym: {}, sev: {}, flag: {} };
  var YN = [['y', 'Yes'], ['n', 'No, and I asked'], ['u', 'Not asked yet']];
  VIEWS.dx = function (k) {
    k = k === 'high' ? k : 'low';
    var tabs = '<div class="filters" role="group" aria-label="Presentation">' + [['', 'Depressed now', 'low'], ['/high', 'A possible high', 'high']].map(function (t) { return '<a class="filter" href="#/dx' + t[0] + '"' + (t[2] === k ? ' aria-current="page"' : '') + '>' + t[1] + '</a>'; }).join('') + '</div>';
    var form = k === 'low' ?
      radios('past', 'Has there ever been a manic or hypomanic episode?', YN) +
      D.clues.map(function (g) { return '<fieldset class="fit__q"><legend>' + g[0] + '</legend>' + g[1].map(function (c) { return box('clue', c[0], c[1], st.clue[c[0]]); }).join('') + '</fieldset>'; }).join('') :
      radios('mood', 'What was the mood like?', [['e', 'Elevated or expansive, with or without irritability'], ['i', 'Irritable only']]) + radios('en', 'Was there also clearly more energy or activity?', [['y', 'Yes'], ['n', 'No']]) +
      '<fieldset class="fit__q"><legend>Which symptoms came with it?</legend>' + D.sym.map(function (t, i) { return box('sym', i, t, st.sym[i]); }).join('') + '</fieldset>' +
      radios('dur', 'How long did it last, most of the day, nearly every day?', D.dur) +
      '<fieldset class="fit__q"><legend>How severe was it?</legend>' + [['adm', 'Needed hospital admission'], ['psy', 'Psychotic features during it'], ['imp', 'Marked impairment in functioning']].map(function (t) { return box('sev', t[0], t[1], st.sev[t[0]]); }).join('') + '</fieldset>' +
      radios('mania', 'Has there ever been a full manic episode?', [['y', 'Yes'], ['n', 'No'], ['u', 'Not sure']]) +
      radios('mde', 'Has there ever been a major depressive episode?', [['y', 'Yes'], ['n', 'No'], ['u', 'Not sure']]) +
      '<fieldset class="fit__q"><legend>Look for another cause</legend>' + D.flags.map(function (f) { return box('flag', f[0], f[1], st.flag[f[0]]); }).join('') + '</fieldset>';
    return page(head('Diagnostic helper', k === 'low' ? 'For a patient who is depressed now. Is this bipolar or unipolar?' : 'For a present or past high. Which diagnosis does it point to?') + tabs +
      '<div id="dxf" class="dxf">' + form + '</div><div id="dxr" aria-live="polite"></div><p><button type="button" class="btn" id="dxc">Clear</button> <a class="btn" href="#/look">Look-alikes</a></p>' + NOTE, 'narrow');
  };
  function card(title, body, p) { return '<div class="card nx"><p class="nx__k">What this points to</p><h2>' + esc(title) + '</h2>' + body + (p ? pg(p) : '') + '</div>'; }
  function lowResult() {
    var all = []; D.clues.forEach(function (g) { all = all.concat(g[1]); });
    var on = all.filter(function (c) { return st.clue[c[0]]; }), b = on.filter(function (c) { return c[2] === 'b'; }), u = on.filter(function (c) { return c[2] === 'u'; });
    if (!on.length && !st.past) return '<p class="muted">Answer the first question and tick what fits. The result appears here.</p>';
    var lists = (b.length ? '<h3>Suggests bipolar</h3>' + li(b.map(function (c) { return [c[1], c[3]]; })) : '') + (u.length ? '<h3>Suggests unipolar</h3>' + li(u.map(function (c) { return [c[1], c[3]]; })) : '');
    if (st.past === 'y') return card('Bipolar disorder is likely: define the high next', '<p>A past manic or hypomanic episode matters more than any clue below.</p><p><a class="btn btn--solid" href="#/dx/high">Work through the high</a></p>' + lists + li([['Rule out substances, medications, other treatments and medical causes. Assess suicide risk.', '103, 115']]), '101, 103, 126');
    var t, s = [];
    if (st.past === 'n') {
      t = b.length ? 'No past high found, but keep bipolar disorder in mind' : 'No past high or bipolar clue found: unipolar depression is possible';
      if (b.length) s.push(['If the risk looks high, above all with a strong family history of bipolar disorder, watch closely for manic or mixed symptoms.', '115'], ['If the risk of bipolar disorder is very high, consider the bipolar depression recommendations instead of an antidepressant alone. This rests on clinical experience.', '115']);
      s.push(['Get collateral history if you have not. Patients often miss or forget highs, above all while depressed.', '102–103'], ['Ask again over time. Mood charting can reveal bipolarity later.', '103']);
    } else {
      t = 'Ask about past highs before you decide';
      s.push(['Exclude bipolar disorder before you call it MDD.', '115'], ['Ask about periods of more activity, irritability or changed behaviour, and ask the family too.', '103'], ['The MDQ can help you screen, but not diagnose.', '103']);
    }
    s.push(['Check for mixed symptoms now.', '102'], ['Rule out substances, medications, other treatments and medical causes. Assess suicide risk.', '103, 115']);
    return card(t, (lists ? lists + '<p class="muted">Clues only. The article gives no score or cut-off.</p>' : '') + '<h3>What to do</h3>' + li(s));
  }
  function highResult() {
    var n = Object.keys(st.sym).filter(function (i) { return st.sym[i]; }).length, need = st.mood === 'i' ? 4 : 3, sev = st.sev, fl = D.flags.filter(function (f) { return st.flag[f[0]]; });
    var missing = [!st.mood && 'mood', !st.en && 'energy or activity', !st.dur && 'duration'].filter(Boolean);
    var warn = fl.length ? '<div class="callout callout--caution"><p class="callout__title">Rule out first</p><ul>' + fl.map(function (f) { return '<li><b>' + esc(f[2]) + '.</b> ' + esc(f[3]) + ' ' + pg(f[4]) + '</li>'; }).join('') + '</ul></div>' : '';
    if (missing.length) return warn + '<p class="muted">Still needed for a result: ' + missing.join(', ') + '.</p>';
    var enough = n >= need && st.en === 'y', severe = sev.adm || sev.psy || sev.imp, week = st.dur === 'w' || sev.adm, t, b = [], p, link = '';
    var count = n + (n === 1 ? ' symptom' : ' symptoms') + ' ticked; ' + need + ' needed when the mood is ' + (st.mood === 'i' ? 'only irritable' : 'elevated or expansive') + '.';
    if (enough && severe && week) {
      t = 'Fits a manic episode: bipolar I disorder'; p = '101, 108';
      b.push([count, '108'], [sev.adm && st.dur !== 'w' ? 'Admission counts even if it lasted less than 1 week.' : 'It lasted 1 week or more, with ' + (sev.imp ? 'marked impairment' : sev.psy ? 'psychosis' : 'admission') + '.', '108'], ['The manic episode itself is what places a patient in bipolar I.', '101']);
      link = '<a class="btn btn--solid" href="#/next/mania/new">Next step in mania</a>';
    } else if (enough && !severe && st.dur !== 's') {
      b.push([count, '108, 126'], ['At least 4 days, without marked impairment, admission or psychosis: hypomania.', '126'], ['It must also be out of character and visible to others.', '126']);
      if (st.mania === 'y') { t = 'Hypomania, but past mania makes it bipolar I'; p = '101, 126'; b.push(['Bipolar II requires that there has never been a manic episode.', '126']); }
      else if (st.mde === 'y' && st.mania === 'n') { t = 'Fits bipolar II disorder'; p = '126'; b.push(['There has been a depressive episode, and no manic episode.', '126']); link = '<a class="btn btn--solid" href="#/read/bd/6">Read about bipolar II</a>'; }
      else if (st.mde === 'n') { t = 'A hypomanic episode, but not yet bipolar II'; p = '126'; b.push(['Bipolar II also needs at least one depressive episode. Check DSM-5’s other categories, and keep following the patient.', '101, 126']); }
      else { t = 'Fits a hypomanic episode'; p = '126'; b.push(['For bipolar II, establish a past depressive episode and exclude past mania.', '126']); }
    } else if (enough && severe) {
      t = 'Severe, but too short for mania'; p = '108, 126';
      b.push([count, '108'], ['Mania needs 1 week, unless the patient was admitted.', '108'], [(sev.psy ? 'Psychosis' : 'Marked impairment') + ' does not fit hypomania.', '126'], ['Recheck the dates and get collateral history. If it still does not fit, see DSM-5’s other specified and unspecified categories.', '101, 103']);
      if (st.mania === 'y') { t = 'Too short for mania now, but past mania still means bipolar I'; b.push(['The past manic episode decides the diagnosis.', '101']); }
    } else {
      t = 'Below the threshold for an episode'; p = '101, 108, 126';
      b.push([count, '108']); if (st.en === 'n') b.push(['The mood change must come with more energy or activity.', '108']); if (st.dur === 's') b.push(['Hypomania needs at least 4 days in a row.', '126']);
      if (severe) b.push(['But you marked it as severe. Take the history again, with the family, and consider other causes.', '103–104']);
      if (st.mania === 'y') { t = 'This high is below threshold, but past mania still means bipolar I'; b.push(['The past manic episode decides the diagnosis.', '101']); }
      else if (st.mde === 'y') b.push(['Ask about earlier hypomanic episodes too. Any past one, with the depressive episode, points to bipolar II.', '126'], ['If there were none, consider MDD or DSM-5’s other categories, and keep monitoring. A major depressive episode rules out cyclothymic disorder.', '101, 104']);
      else if (st.mde === 'n') b.push(['If such highs and depressive symptoms are chronic, and neither ever reaches an episode, consider cyclothymic disorder.', '101, 104']);
      else b.push(['Ask about past major depressive episodes.', '101']);
    }
    if (fl.some(function (f) { return f[0] === 'sub' || f[0] === 'med' || f[0] === 'psy'; })) t = 'Hold the diagnosis until other causes are excluded';
    if (fl.length && link) link = '';
    return warn + card(t, li(b) + (link ? '<p>' + link + '</p>' : ''), p);
  }
  AFTER.dx = function (k) {
    var hi = k === 'high', f = $('#dxf'), r = $('#dxr');
    function draw() { r.innerHTML = hi ? highResult() : lowResult(); }
    f.addEventListener('change', function (e) {
      var i = e.target, d = i.dataset;
      if (d.r) st[d.r] = i.value;
      else ['clue', 'sym', 'sev', 'flag'].forEach(function (g) { if (d[g] !== undefined) st[g][d[g]] = i.checked; });
      if (d.clue && i.checked) D.clash.forEach(function (c) { if (c.indexOf(d.clue) >= 0) { var o = c[0] === d.clue ? c[1] : c[0]; st.clue[o] = false; var el = $('[data-clue="' + o + '"]'); if (el) el.checked = false; } });
      draw();
    });
    $('#dxc').addEventListener('click', function () { (hi ? ['mood', 'en', 'dur', 'mania', 'mde'] : ['past']).forEach(function (x) { delete st[x]; }); if (hi) { st.sym = {}; st.sev = {}; st.flag = {}; } else st.clue = {}; $$('input', f).forEach(function (i) { i.checked = false; }); draw(); window.scrollTo(0, 0); });
    draw();
  };

  /* ---------- Look-alikes ---------- */
  TITLES.look = 'Look-alikes';
  VIEWS.look = function (m) {
    if (m === 'drill') return page(S.crumb('#/look', 'Look-alikes') + head('Look-alike drill', 'Which condition fits best? The cases are invented.') + '<div id="pl"></div>', 'narrow');
    return page(head('Look-alikes', 'Conditions that can pass for bipolar disorder, and what separates each one.') + '<p><a class="btn btn--solid" href="#/look/drill">Practise with ' + CM.lookQ.length + ' cases</a> <a class="btn" href="#/dx">Diagnostic helper</a></p>' +
      '<div class="lk">' + CM.look.map(function (l) { return '<details class="why" id="k-' + l.id + '"><summary>' + esc(l.t) + '</summary><div><h3>Why it looks alike</h3><p>' + esc(l.o) + '</p><h3>What separates it</h3><p>' + esc(l.d) + '</p>' + (l.co ? '<p><b>It can also occur together with bipolar disorder.</b></p>' : '') + '<h3>Questions to try</h3>' + li(l.ask.map(function (a) { return [a]; })) + pg(l.p) + '</div></details>'; }).join('') + '</div>' +
      '<p class="srcnote">Mostly from Table 7 (p. 104). The questions are the app’s own suggestions, not from the article.</p>', 'narrow');
  };
  AFTER.look = function (m) {
    if (m !== 'drill') { var d = m && document.getElementById('k-' + m); if (d) { d.open = true; window.requestAnimationFrame(function () { d.scrollIntoView({ block: 'center' }); }); } return; }
    var N = {}; CM.look.forEach(function (l) { N[l.id] = l; });
    (function go() {
      X.player($('#pl'), S.shuffle(CM.lookQ).map(function (q) { return { top: ['s2'], sub: '<p>' + esc(q[0]) + '</p>', q: 'Which condition fits best?', p: q[4], why: esc(q[3]), c: S.shuffle([{ t: esc(N[q[1]].s), ok: true }].concat(q[2].map(function (w) { return { t: esc(N[w].s), ok: false }; }))) }; }), { unit: 'Case', again: go, exit: '<a class="btn" href="#/look">Compare them</a>', done: function (a, n) { X.setBest('look', a, n); } });
    })();
  };
  CM.look.forEach(function (l) { S.search({ title: l.t, kind: 'Look-alike', href: '#/look/' + l.id, text: l.o + ' ' + l.d }); });
};
