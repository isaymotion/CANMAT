/* CANMAT Study Companion: look-up tools added in 1.5.0. Same drug, different answer; next-step finder; numbers; one-page summaries; disagreements; PDF handouts.
   Data: data/bd-extras.js and the treatment tables. js/screens.js calls window.EXTRAS(S, X) once. */
window.EXTRAS = function (S, X) {
  'use strict';
  var CM = window.CM, esc = S.esc, store = S.store, VIEWS = S.VIEWS, AFTER = S.AFTER, TITLES = S.TITLES;
  var $ = X.$, $$ = X.$$, pg = X.pg, head = X.head, page = X.page, PH = X.PHASES, PK = X.PKEYS, H = X.hook;
  function rowsOf(k, line) { var t = PH[k].tb; return (t.flat ? t.other : t.rows.concat(t.other)).filter(function (r) { return r.line === line; }); }
  function tabs(base, list, cur) { return '<div class="filters" role="group" aria-label="Choose">' + list.map(function (t) { return '<a class="filter" href="#/' + base + (t[0] ? '/' + t[0] : '') + '"' + (t[0] === cur ? ' aria-current="page"' : '') + '>' + esc(t[1]) + '</a>'; }).join('') + '</div>'; }

  /* ---------- Same drug, different answer ---------- */
  TITLES.same = 'Same drug, different answer';
  /* t = tab, c = phases side by side with their column heads. Contrast rows: [treatment, one cell per column..., page, why card] */
  var PAIR = {
    dep: { t: 'Depression', c: [['dep', 'Bipolar I'], ['b2d', 'Bipolar II'], [['mad', 'madj', 'mlife', 'mneu'], 'MDD']] }, maint: { t: 'Maintenance', c: [['maint', 'Bipolar I'], ['b2m', 'Bipolar II']] },
    agem: { t: 'Mania by age', c: [['mania', 'Adults'], ['ym', 'Youth'], ['om', 'Older adults']] }, aged: { t: 'Depression by age', c: [['dep', 'Adults'], ['yd', 'Youth'], ['od', 'Older adults']] }, aget: { t: 'Maintenance by age', c: [['maint', 'Adults'], ['yt', 'Youth']] },
    pmdd: { t: 'MDD, perinatal', c: [['mad', 'Adults'], ['pgmdd', 'Pregnancy'], ['lamdd', 'Breastfeeding']] }, pman: { t: 'Mania, perinatal', c: [['mania', 'Adults'], ['pgman', 'Pregnancy'], ['laman', 'Breastfeeding']] },
    pb1d: { t: 'Bipolar I depression, perinatal', c: [['dep', 'Adults'], ['pgb1d', 'Pregnancy'], ['lab1d', 'Breastfeeding']] }, pb2d: { t: 'Bipolar II depression, perinatal', c: [['b2d', 'Adults'], ['pgb2d', 'Pregnancy'], ['lab2d', 'Breastfeeding']] },
    mocd: { t: 'MDD beside OCD', c: [[['mad', 'madj'], 'MDD'], [['oad', 'otr'], 'OCD']] }, aocd: { t: 'OCD by age', c: [[['oad', 'otr'], 'Adults'], ['okid', 'Children and teens'], ['oold', 'Older adults']] }, pocd: { t: 'OCD, perinatal', c: [['oad', 'Adults'], ['pgocd', 'Pregnancy'], ['laocd', 'Breastfeeding']] }
  };
  function rowsIn(k, id) { var r = X.drugRows(id); return [].concat(k).reduce(function (a, y) { return a.concat(r[y]); }, []); }
  function cell(k, id) {
    var all = rowsIn(k, id), many = Array.isArray(k);
    if (many) return all.length ? all.filter(function (y) { return y.line; }).map(function (y) { return '<small>' + (y.adj ? 'Added on' : y.d[0] === 'light' || y.d[0] === 'ect' || y.d[0] === 'rtms' || y.d[0] === 'tdcs' || y.d[0] === 'vns' ? esc(y.name.replace(/^(Light therapy|ECT|rTMS|tDCS|Vagus nerve stimulation),? ?/, '').replace(/^./, function (m) { return m.toUpperCase(); })) : 'Alone') + '</small><br>' + X.lineTag(y.line); }).join('<br>') : '<span class="muted">Not listed</span>';
    if (all[0] && PH[k].tb.two) return X.lineTag(all[0].line);
    var r = X.solo(all, id), out = r ? [r] : []; if (r && r.line === 0) out = out.concat(all.filter(function (y) { return y.adj && y !== r; }).slice(0, 1));
    if (!r) { var c = all.filter(function (y) { return y.line > 0; })[0]; return c ? '<small>Only as ' + esc(c.name) + '</small><br>' + X.lineTag(c.line) : '<span class="muted">Not listed</span>'; }
    return out.map(function (y) { return (y.adj ? '<small>Added on</small><br>' : y.form ? '<small>Injection</small><br>' : out.length > 1 ? '<small>Alone</small><br>' : '') + X.lineTag(y.line); }).join('<br>');
  }
  VIEWS.same = function (k) {
    k = PAIR[k] ? k : 'dep'; var P = PAIR[k], C = P.c, n = C.length;
    var ids = Object.keys(CM.drugNames).filter(function (id) { return C.some(function (c) { return rowsIn(c[0], id).some(function (y) { return y.line > 0; }); }); });
    return page(head('Same drug, different answer', 'The same treatment can change line with the diagnosis, the patient’s age, or pregnancy and breastfeeding.') + tabs('same', Object.keys(PAIR).map(function (y) { return [y, PAIR[y].t]; }), k) +
      '<h2>Learn these first</h2><ul class="cmp">' + CM.contrast[k].map(function (c) { return '<li><h3>' + esc(c[0]) + '</h3><dl' + (n > 2 ? ' class="cmp--3"' : '') + '>' + C.map(function (y, i) { return '<div><dt>' + y[1] + '</dt><dd>' + esc(c[i + 1]) + '</dd></div>'; }).join('') + '</dl><p>' + pg(c[n + 1], k === 'aocd' ? 'ocd' : 'bd') + (c[n + 2] ? ' <a href="#/why/' + c[n + 2] + '">Why?</a>' : '') + '</p></li>'; }).join('') + '</ul>' +
      '<h2>Every recommended treatment</h2><div class="table-wrap" tabindex="0" role="region" aria-label="Every recommended treatment, side by side"><table class="ag"><thead><tr><th scope="col">Treatment</th>' + C.map(function (y) { return '<th scope="col">' + y[1] + '</th>'; }).join('') + '</tr></thead><tbody>' + ids.map(function (id) { return '<tr><th scope="row"><a href="#/drug/' + id + '">' + esc(CM.drugNames[id]) + '</a></th>' + C.map(function (y) { return '<td>' + cell(y[0], id) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div><p class="srcnote">“Not listed” means the article does not give the treatment a line for that phase. ' + pg(C.map(function (y) { return [].concat(y[0]).map(function (z) { return PH[z].g + ':' + PH[z].pg; }).join('|'); }).join('|')) + '</p>', 'narrow');
  };

  /* ---------- Next-step finder ---------- */
  TITLES.next = 'Next-step finder';
  var tried = {};
  function setOf(k) { return PH[k] ? PH[k].set : 'bd'; }
  function inSet(k) { return PK.filter(function (y) { return PH[y].set === setOf(k); }).map(function (y) { return [y, PH[y].tab]; }); }
  function nextTabs(k) { var l = inSet(k).filter(function (y) { return CM.next[y[0]]; }).map(function (y) { return [y[0], CM.next[y[0]].tab || y[1]]; }); if (setOf(k) === 'bd') l.splice(3, 0, ['hypo', 'Hypomania']); return X.setTabs('next', setOf(k), k) + tabs('next', l, k); }
  VIEWS.next = function (k, o) {
    k = CM.next[k] ? k : 'mania'; var N = CM.next[k], x = N.opts.filter(function (y) { return y.id === o; })[0], T = tried[k] = tried[k] || {}, out = '';
    if (x) {
      var rs = x.l ? rowsOf(k, x.l) : [], flat = k !== 'hypo' && (PH[k].tb.flat || x.l === 3), grp = {};
      if (rs.length && !flat && k === 'mania' && x.l === 1) rs.forEach(function (r) { (grp[r.grp] = grp[r.grp] || []).push(r); }); else if (rs.length) grp.all = rs;
      out = '<div class="card nx" id="nxr" tabindex="-1"><p class="nx__k">Where CANMAT points</p><h2>' + esc(x.step) + '</h2>' + (x.first ? '<p><b>First:</b> ' + esc(x.first) + '</p>' : '') + '<ul>' + x.say.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>' + (x.ol ? '<ol>' + x.ol.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' : '') + pg(x.p) + '</div>' +
        Object.keys(grp).map(function (g) { return '<h2>' + (g === 'mono' ? 'First line, alone' : g === 'combo' ? 'First line, in combination' : { 1: 'First line', 2: 'Second line', 3: 'Third line' }[x.l]) + '</h2>' + (g === 'combo' ? '' : '<p class="muted">Tick what the patient has already tried.' + (flat ? ' These are not ranked.' : ' These are in CANMAT’s order.') + '</p>') + '<ol class="tr' + (flat ? ' tr--flat' : '') + '">' + grp[g].map(function (r) { return '<li' + (T[r.id] ? ' class="is-tried"' : '') + '><label><input type="checkbox" data-tr="' + r.id + '"' + (T[r.id] ? ' checked' : '') + '><span>' + esc(r.name) + '</span></label>' + (r.d.length ? '<a href="#/drug/' + r.d[0] + '" aria-label="Open ' + esc(CM.drugNames[r.d[0]]) + '">Open</a>' : '') + '</li>'; }).join('') + '</ol>'; }).join('') +
        '<p class="srcnote">For study and discussion with your senior, not a treatment order. It does not check doses, interactions, pregnancy or medical conditions.</p>' + (k === 'hypo' ? '' : '<p>' + (setOf(k) === 'mdd' ? '<a class="btn" href="#/map/mth">Psychotherapies</a> ' : '') + '<a class="btn" href="#/fit' + PH[k].path + '">Match to the patient</a> <a class="btn" href="#/map' + PH[k].path + '">Evidence map</a></p>');
    }
    return page(head('Next-step finder', 'Pick the phase and what has happened so far. You get the step the guideline points to, with its page.') + nextTabs(k) + '<h2>What has happened so far?</h2><div class="lst nxq">' + N.opts.map(function (y) { return '<a class="li" href="#/next/' + k + '/' + y.id + '"' + (x === y ? ' aria-current="true"' : '') + '><span class="li__b"><strong>' + esc(y.t) + '</strong></span></a>'; }).join('') + '</div>' + out, 'narrow');
  };
  AFTER.next = function (k, o) {
    k = CM.next[k] ? k : 'mania';
    $$('[data-tr]').forEach(function (c) { c.addEventListener('change', function () { if (c.checked) tried[k][c.getAttribute('data-tr')] = 1; else delete tried[k][c.getAttribute('data-tr')]; c.closest('li').classList.toggle('is-tried', c.checked); }); });
    var r = $('#nxr'); if (r && o) window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { window.scrollTo({ top: r.getBoundingClientRect().top + window.scrollY - S.headerH() - 16 }); }); });
  };

  /* ---------- Numbers ---------- */
  TITLES.numbers = 'Numbers to know';
  function gt(n) { return X.G(n.g).tag; }   // every number names its guideline (CM.from in data/guidelines.js)
  VIEWS.numbers = function (m) {
    if (m === 'drill') return page(S.crumb('#/numbers', 'Numbers to know') + head('Numbers drill', CM.numbers.length + ' numbers, mixed.') + '<div id="pl"></div>', 'narrow');
    var gf = X.G(m) ? m : '', L = CM.numbers.filter(function (n) { return !gf || n.g === gf; }), g = []; L.forEach(function (n) { if (g.indexOf(n[0]) < 0) g.push(n[0]); });
    return page(head('Numbers to know', 'Targets, time limits and rates.') + X.gChips('numbers', gf) + '<p><a class="btn btn--solid" href="#/numbers/drill">Drill them</a></p><label class="sw"><input type="checkbox" id="nh"><span>Hide the numbers, then tap to check</span></label><div id="nl">' + g.map(function (k) { return '<h2>' + esc(k) + '</h2><dl class="nums">' + L.filter(function (n) { return n[0] === k; }).map(function (n) { return '<div><dt>' + esc(n[1]) + ' ' + pg(n[3], gf ? '' : n.g) + '</dt><dd><button type="button" class="num" tabindex="-1">' + esc(n[2]) + '</button></dd></div>'; }).join('') + '</dl>'; }).join('') + '</div>', 'narrow');
  };
  AFTER.numbers = function (m) {
    if (m === 'drill') { (function go() { X.player($('#pl'), S.shuffle(CM.numbers).map(function (n) { return { tag: gt(n), g: n.g, q: esc(n[1]), p: n[3], c: S.shuffle([{ t: esc(n[2]), ok: true }].concat(n[4].map(function (w) { return { t: esc(w), ok: false }; }))) }; }), { again: go, exit: '<a class="btn" href="#/numbers">See the list</a>', done: function (a, n) { X.setBest('numbers', a, n); } }); })(); return; }
    $('#nh').addEventListener('change', function () { var on = this.checked; $('#nl').classList.toggle('is-hidden', on); $$('.num').forEach(function (b) { b.classList.remove('is-shown'); b.tabIndex = on ? 0 : -1; if (on) b.setAttribute('aria-label', 'Hidden number, tap to show'); else b.removeAttribute('aria-label'); }); });
    $('#nl').addEventListener('click', function (e) { var b = e.target.closest('.num'); if (b) { b.classList.add('is-shown'); b.removeAttribute('aria-label'); } });
  };

  /* ---------- One-page summaries ---------- */
  TITLES.one = 'One-page summaries';
  VIEWS.one = function (k) {
    k = PH[k] ? k : 'mania'; var t = PH[k].tb;
    function list(rs, ranked) { return '<' + (ranked ? 'ol' : 'ul') + '>' + rs.map(function (r) { return '<li>' + esc(r.name) + '</li>'; }).join('') + '</' + (ranked ? 'ol' : 'ul') + '>'; }
    var one = rowsOf(k, 1), no = rowsOf(k, 0);
    return page(head('One-page summaries', 'The line-up and the watch-outs, for a quick look on duty.') + X.setTabs('one', setOf(k), k) + tabs('one', inSet(k), k) + '<div class="one card"><h2>' + esc(t.title) + '</h2>' +
      (k === 'mania' ? '<div class="one__c"><div><h3>First line, alone</h3>' + list(one.filter(function (r) { return r.grp === 'mono'; }), 1) + '</div><div><h3>First line, combined</h3>' + list(one.filter(function (r) { return r.grp === 'combo'; }), 1) + '</div></div>' : '<h3>First line</h3>' + (one.length ? list(one, !t.flat) : '<p>None listed.</p>')) +
      '<h3>Second line</h3>' + (rowsOf(k, 2).length ? list(rowsOf(k, 2), !t.flat) : '<p>None listed.</p>') + (setOf(k) === 'bd' ? '' : '<h3>Third line</h3>' + (rowsOf(k, 3).length ? list(rowsOf(k, 3)) : '<p>None listed.</p>') + (rowsOf(k, 9).length ? '<h3>Other options, no line given</h3>' + list(rowsOf(k, 9)) : '') + (rowsOf(k, 8).length ? '<h3>Investigational</h3>' + list(rowsOf(k, 8)) : '')) + (no.length ? '<h3>Not recommended</h3><p>' + no.map(function (r) { return esc(r.name); }).join(', ') + '.</p>' : '') + (t.full && rowsOf(k, -1).length ? '<h3>No specific recommendation</h3><p>' + rowsOf(k, -1).map(function (r) { return esc(r.name); }).join(', ') + '.</p>' : '') + (rowsOf(k, 7).length ? '<h3>Insufficient data</h3><p>' + rowsOf(k, 7).map(function (r) { return esc(r.name); }).join(', ') + '.</p>' : '') +
      '<h3>Watch out</h3><ul class="one__w">' + CM.watch[k].map(function (w) { return '<li>' + esc(w[0]) + ' ' + pg(w[1]) + '</li>'; }).join('') + '</ul>' +
      (k === 'mania' ? '<h3>Agitation, first line</h3><p>' + CM.tables.agitation.rows.filter(function (r) { return r.line === 1; }).map(function (r) { return esc(r.name); }).join(', ') + '. ' + pg('109–110') + '</p>' : '') + '<p class="srcnote">' + (t.flat ? 'Not ranked within a line.' : 'Numbered lists are in CANMAT’s order.') + ' ' + esc(t.src) + '.' + (PH[k].g === 'bd' ? ' Li/DVP: lithium or divalproex.' : '') + '</p></div><p>' + (CM.next[k] ? '<a class="btn" href="#/next/' + k + '">Next-step finder</a>' : '') + ' <a class="btn" href="#/handouts">PDF handouts</a></p>', 'narrow');
  };

  /* ---------- Where the article disagrees with itself ---------- */
  TITLES.clash = 'Where the article disagrees';
  VIEWS.clash = function (g) {
    var gf = X.G(g) ? g : '', ss = []; CM.clash.forEach(function (c) { if (ss.indexOf(c[0]) < 0) ss.push(c[0]); });
    return page(head('Where the article disagrees with itself', 'If an exam or a consultant quotes a different line or level, check here first.') + X.gChips('clash', gf) + ss.filter(function (s) { return !gf || X.gOf(s) === gf; }).map(function (s) { return '<h2>' + esc(X.meta(X.gOf(s), s).title) + ' <small>' + esc(X.G(X.gOf(s)).short) + '</small></h2>' + CM.clash.filter(function (c) { return c[0] === s; }).map(function (c) { return '<div class="cl"><h3>' + esc(c[1]) + '</h3><ul><li>' + esc(c[2]) + '</li><li>' + esc(c[3]) + '</li></ul><p><b>This app:</b> ' + esc(c[4]) + '</p></div>'; }).join(''); }).join(''), 'narrow');
  };

  /* ---------- PDF handouts ---------- */
  var CONW = ['-', '+', '++', '+++'];
  function lv(v) { return v == null ? 'n.d.' : v < 0 ? 'Level ' + (-v) + ' neg.' : 'Level ' + v; }
  function mapSheet(k) {
    var t = PH[k].tb, base = { title: t.title + (t.flat ? '' : ': ranked treatments'), summary: t.src + '. ' + X.G(PH[k].g).ref + '.', first: 'Treatment', keys: CM.watch[k].map(function (w) { return w[0] + ' (p. ' + w[1] + ')'; }) };
    if (t.flat) { base.items = ['Line', 'Level of evidence', 'Note']; base.rows = t.other.filter(function (r) { return r.line >= 0 || PH[k].g !== 'bd'; }).map(function (r) { return [r.name, X.LINE[r.line], lv(r.lv), r.nt || '']; }); base.readMore = 'Treatments are not ranked within a line.'; }
    else { base.items = ['Line'].concat(t.cols.map(function (c) { return c.t.replace('maintenance', 'long term'); })); var n = {}; base.rows = t.rows.map(function (r) { n[r.grp] = (n[r.grp] || 0) + 1; return [n[r.grp] + '. ' + r.name, (r.line === 1 ? '1st' : '2nd') + (r.grp === 'mono' ? ', alone' : r.grp === 'combo' ? ', combined' : '')].concat(r.v.map(function (v, i) { return t.cols[i].kind === 'ev' ? lv(v) : CONW[v]; })); });
      base.readMore = 'n.d. = no data; neg. = negative evidence. Safety, tolerability and switch: - limited, + minor, ++ moderate, +++ significant impact. Li/DVP = lithium or divalproex. The numbers restart for each list.'; }
    return base;
  }
  /* Pregnancy and breastfeeding share one sheet per condition */
  function periSheet(c) {
    var A = PH['pg' + c.id].tb.other, B = PH['la' + c.id].tb.other, names = []; A.concat(B).forEach(function (r) { if (names.indexOf(r.name) < 0) names.push(r.name); });
    function f(L, n) { return L.filter(function (r) { return r.name === n; })[0]; } function o(r) { return r ? X.LINE[r.line] : 'Not listed'; }
    var W = CM.watch['pg' + c.id].concat(CM.watch['la' + c.id]), seen = {};
    return { title: c.tab + ' in pregnancy and breastfeeding', summary: PH['pg' + c.id].tb.src + '; ' + PH['la' + c.id].tb.src + '. ' + X.G('per').ref + '.', first: 'Medication', items: ['Pregnancy', 'Breastfeeding', 'Why, in pregnancy', 'Why, breastfeeding'], rows: names.map(function (n) { var a = f(A, n), b = f(B, n); return [n, o(a), o(b), a && a.nt || '', b && b.nt || '']; }), keys: W.filter(function (w) { if (seen[w[0]]) return false; seen[w[0]] = 1; return true; }).map(function (w) { return w[0] + ' (p. ' + w[1] + ')'; }), readMore: 'These lines are for starting or switching. Do not usually change a drug that works.' };
  }
  var SHEETS = PK.filter(function (k) { return !PH[k].tb.two; }).map(function (k) { return { id: k, g: PH[k].g, t: PH[k].tb.title, make: function () { return mapSheet(k); } }; }).concat(CM.peri.map(function (c) { return { id: 'pg' + c.id, g: 'per', t: 'Perinatal: ' + X.lcf(c.tab) + ', pregnancy and breastfeeding', make: function () { return periSheet(c); } }; }), [
    { id: 'ocdsame', t: 'OCD beside MDD, and OCD by age', make: function () { return { title: 'OCD beside MDD, and OCD by age', summary: 'How doses, lines and timing differ.', first: 'Topic', items: ['Compare', 'First', 'Second', 'Third', 'Pages'], rows: CM.contrast.mocd.map(function (c) { return [c[0], 'MDD, OCD', c[1], c[2], '', X.pgPlain(c[3])]; }).concat(CM.contrast.aocd.map(function (c) { return [c[0], 'Adults, children, older adults', c[1], c[2], c[3], X.pgPlain(c[4], 'ocd')]; })) }; } },
    { id: 'perisame', t: 'Adults beside pregnancy and breastfeeding', make: function () { return { title: 'Same drug, pregnant or breastfeeding', summary: 'How the line changes from the general guidelines to the perinatal guideline.', first: 'Treatment', items: ['Phase', 'Adults', 'Pregnancy', 'Breastfeeding', 'Pages'], rows: ['pmdd', 'pman', 'pb1d', 'pb2d', 'pocd'].reduce(function (a, k) { return a.concat(CM.contrast[k].map(function (c) { return [c[0], PAIR[k].t.replace(', perinatal', '')].concat(c.slice(1, 4), [X.pgPlain(c[4])]); })); }, []) }; } },
    { id: 'same', t: 'Bipolar I, bipolar II and MDD side by side', make: function () { return { title: 'Same drug, different answer', summary: 'Bipolar I, bipolar II and MDD.', first: 'Treatment', items: ['Phase', 'Bipolar I', 'Bipolar II', 'MDD', 'Pages'], rows: ['dep', 'maint'].reduce(function (a, k) { return a.concat(CM.contrast[k].map(function (c) { return [c[0], PAIR[k].t].concat(k === 'dep' ? c.slice(1, 4).concat(X.pgPlain(c[4])) : [c[1], c[2], '', X.pgPlain(c[3], 'bd')]); })); }, []) }; } },
    { id: 'ages', t: 'Adults beside youth and older adults', make: function () { return { title: 'Same drug, different age', summary: 'How the line changes with age. Section 7, pp. 134-137.', first: 'Treatment', items: ['Phase', 'Adults', 'Youth', 'Older adults', 'Pages'], rows: ['agem', 'aged', 'aget'].reduce(function (a, k) { return a.concat(CM.contrast[k].map(function (c) { return [c[0], PAIR[k].t.replace(' by age', '')].concat(k === 'aget' ? [c[1], c[2], '', c[3]] : c.slice(1, 5)); })); }, []) }; } },
    { id: 'comorbid', t: 'Bipolar disorder with another condition', make: function () { return { title: 'Bipolar disorder with another condition', summary: 'Section 7, pp. 137-140. Most have a level of evidence but no line.', first: 'Treatment', items: ['Condition', 'Level', 'Note', 'Page'], rows: CM.comorb.reduce(function (a, c) { return a.concat(c.rows.map(function (r) { return [r[0], c.t, r[1] == null ? 'Not rated' : lv(r[1]), r[2], r[3]]; })); }, []), keys: ['Treat the most dangerous problem first (p. 137)', 'Treat substance use and bipolar disorder at the same time (p. 138)', 'Never a stimulant without a mood stabilizer (p. 140)'] }; } },
    { id: 'youthdx', t: 'Mania, ADHD or ODD? (Table 22)', make: function () { var t = X.sec('bd', '7').read.filter(function (b) { return b.id === 'ytab'; })[0].b[0].table; return { title: 'Mania, ADHD or ODD?', summary: 'Children and adolescents. Table 22, p. 133.', first: 'Symptom', items: t.head.slice(1), rows: t.rows.map(function (r) { return r.map(X.plain); }), keys: ['Chronic irritability alone is not enough for bipolar disorder (p. 134)', 'With comorbid ADHD, count shared symptoms only if they intensify with the mood change (p. 133)'] }; } },
    { id: 'clues', t: 'Bipolar or unipolar depression?', make: function () { var t = X.sec('bd', '2').read.filter(function (b) { return b.id === 'fclue'; })[0].b[1].table; return { title: 'Bipolar or unipolar depression?', summary: 'Clues in a depressed patient. Table 6, p. 103.', first: 'Feature', items: ['Suggests bipolar', 'Suggests unipolar'], rows: t.rows.map(function (r) { return r.map(X.plain); }), keys: ['Also ask about postpartum onset, past suicide attempts, and manic symptoms or rapid cycling on an antidepressant (p. 102)', 'These are clues, not a score. Ask about past highs and get collateral history (p. 103)'] }; } },
    { id: 'lookalikes', t: 'Look-alikes of bipolar disorder', make: function () { return { title: 'Look-alikes of bipolar disorder', summary: 'Mostly from Table 7, p. 104.', first: 'Condition', items: ['Why it looks like bipolar disorder', 'What separates it', 'Pages'], rows: CM.look.map(function (l) { return [l.s + (l.co ? ' (can co-occur)' : ''), l.o, l.d, l.p]; }) }; } },
    { id: 'psychosocial', t: 'Psychosocial treatments (Table 10)', make: function () { var t = X.sec('bd', '2').read.filter(function (b) { return b.id === 'fpsy'; })[0].b[1].table; return { title: 'Psychosocial treatments', summary: 'Added to medication. Table 10, p. 107. Line (level of evidence).', first: 'Treatment', items: ['Maintenance', 'Acute depression'], rows: t.rows.map(function (r) { return r.map(X.plain); }), keys: ['Acute mania: no evidence, so no recommendation (p. 105)', 'Offer psychoeducation to every patient and family for relapse prevention (p. 105)'] }; } },
    { id: 'monitoring', t: 'What to check, and when', make: function () { return { title: 'What to check, and when', summary: 'Baseline tests and follow-up by drug. Section 8, pp. 141-144.', first: 'Drug', items: ['At the start', 'Follow-up', 'Pages'], rows: CM.safety.mon.map(function (m) { return [m[0], m[2], m[3].replace('see the levels table', 'see the serum levels sheet'), m[4]]; }), keys: ['Check more often in children under 10, older adults, medically ill patients and anyone on combination treatment (p. 142)', 'Report any rash or mucosal ulcer on lamotrigine or carbamazepine at once (p. 142)'] }; } },
    { id: 'levels', t: 'Serum levels', make: function () { return { title: 'Serum levels', summary: 'Trough: about 12 hours after the last dose. Section 8, pp. 142-143.', first: 'Drug', items: ['Target', 'When to draw', 'How often'], rows: CM.safety.levels.map(function (l) { return l.map(X.plain); }) }; } },
    { id: 'safety', t: 'Safety and tolerability (Table 24)', make: function () { return { title: 'Safety, tolerability and switch risk', summary: 'Table 24, p. 143.', first: 'Drug', items: CM.safety.cols, rows: CM.safety.rows.map(function (r) { return [r[0]].concat(r[3].map(function (v) { return v == null ? 'nk' : CONW[v]; })); }), readMore: '- limited, + minor, ++ moderate, +++ significant impact on treatment selection; nk = not known.' }; } },
    { id: 'compare', g: 'mdd', t: 'First-line antidepressants compared (Table 3.5)', make: function () { var C = CM.compare; return { title: 'First-line antidepressants compared', summary: 'Table 3.5, p. 658. ' + X.G('mdd').ref + '.', first: 'Drug', items: C.full, rows: C.rows.map(function (r) { return [CM.drugNames[r[0]]].concat(r[2].map(function (v) { return v > 0 ? '+' : v < 0 ? '-' : '0'; })); }), readMore: '+ more favourable, 0 neutral, - less favourable. Neutral does not mean halfway.', keys: ['Citalopram: monitoring for QTc prolongation is recommended (p. 658)', 'Agomelatine: monitoring of liver function is recommended (p. 658)'] }; } },
    { id: 'numbers', t: 'Numbers to know', make: function () { return { title: 'Numbers to know', summary: 'Targets, time limits and rates.', first: 'Question', items: ['Topic', 'Answer', 'Page'], rows: CM.numbers.map(function (n) { return [n[1], n[0], n[2], X.pgPlain(n[3], n.g)]; }) }; } }
  ]);
  TITLES.handouts = 'PDF handouts';
  VIEWS.handouts = function () {
    return page(head('PDF handouts', 'For teaching and review. The worksheet keeps the first column and headings and leaves the rest blank.') + '<p class="exset"><label>Paper <select id="hp"><option value="a4"' + (store.get('paper', 'a4') === 'a4' ? ' selected' : '') + '>A4</option><option value="letter"' + (store.get('paper', 'a4') === 'letter' ? ' selected' : '') + '>Letter</option></select></label></p><div class="lst">' + SHEETS.concat([{ id: 'all', t: 'All of them in one file' }]).map(function (s) { return '<div class="li hd"><span class="li__b"><strong>' + esc(s.t) + '</strong></span><span class="hd__b"><button type="button" class="btn" data-pdf="' + s.id + '">Answer key</button> <button type="button" class="btn" data-pdf="' + s.id + '" data-blank>Worksheet</button></span></div>'; }).join('') + '</div><p id="hs" role="status"></p><p class="srcnote">Paraphrased from the guidelines for study. The bipolar article’s licence (CC BY-NC-ND) restricts sharing adapted versions, so check with the publisher before you distribute these.</p>', 'narrow');
  };
  AFTER.handouts = function () {
    $('#hp').addEventListener('change', function () { store.set('paper', this.value); });
    $$('[data-pdf]').forEach(function (b) { b.addEventListener('click', function () {
      var id = b.getAttribute('data-pdf'), blank = b.hasAttribute('data-blank'), list = SHEETS.filter(function (s) { return id === 'all' || s.id === id; }), name = 'CANMAT_' + id + (blank ? '_worksheet' : '_answer_key') + '.pdf';
      var blob = window.KS.lookalikePdf({ paper: $('#hp').value, blank: blank, kicker: ['all', 'same', 'perisame', 'ocdsame', 'numbers'].indexOf(id) >= 0 ? 'CANMAT' : X.G(list[0].g || 'bd').kicker, keysTitle: 'Watch out', moreLabel: 'Key: ', intro: blank ? 'Worksheet: fill in each table from memory, then check against the answer key.' : 'Answer key: treatment tables, diagnosis, contrasts and numbers from the CANMAT guidelines.', title: id === 'all' ? 'CANMAT handouts' : 'CANMAT: ' + list[0].t, items: list.map(function (s) { return s.make(); }), attribution: window.APP_META.attribution });
      if (!blob) return; H.lastPdf = blob; var f = null; try { f = new File([blob], name, { type: 'application/pdf' }); } catch (e) {}
      if (f && navigator.canShare && navigator.canShare({ files: [f] }) && window.matchMedia('(pointer:coarse)').matches) navigator.share({ files: [f] }).catch(function () {});
      else { var u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); URL.revokeObjectURL(u); }, 4000); }
      $('#hs').textContent = name + ' is ready.'; }); });
  };

  /* ---------- Search ---------- */
  CM.numbers.forEach(function (n) { S.search({ title: n[1], kind: 'Number', href: '#/numbers', text: n[2] }); });
  CM.clash.forEach(function (c) { S.search({ title: c[1], kind: 'Source note', href: '#/clash', text: c[2] + ' ' + c[3] }); });
};
