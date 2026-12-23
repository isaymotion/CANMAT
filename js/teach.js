/* CANMAT Study Companion: study plan and teaching mode (2.3.0).
   js/screens.js calls window.TEACH(S, X) once, after its own screens. X = its helpers. */
window.TEACH = function (S, X) {
  'use strict';
  var CM = window.CM, esc = S.esc, store = S.store, VIEWS = S.VIEWS, AFTER = S.AFTER, TITLES = S.TITLES, crumb = S.crumb, icon = S.icon;
  var $ = X.$, $$ = X.$$, plain = X.plain, pg = X.pg, head = X.head, page = X.page, READY = X.READY, H = X.hook;
  function sid(x) { return x.g + '/' + x.id; }
  function title(x) { return X.meta(x.g, x.id).title; }
  function byId(k) { var a = String(k).split('/'); return X.sec(a[0], a[1]); }
  function plural(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function md(s) { return X.md(s).replace(/<button[^>]*>|<\/button>/g, ''); }   // no tap-to-define on the big screen
  var GS = CM.guidelines.filter(function (g) { return READY.some(function (x) { return x.g === g.id; }); });

  /* ==================== Study plan ==================== */
  var DAY = 86400000, MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function now() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function date(s) { var m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; }
  function plus(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function days(a, b) { return Math.round((b - a) / DAY); }
  function dm(d) { return d.getDate() + ' ' + MON[d.getMonth()]; }
  function dmy(d) { return dm(d) + ' ' + d.getFullYear(); }
  function getPlan() { var p = store.get('plan', null); if (!p || !p.secs || !date(p.start) || !date(p.end)) return null; p.done = p.done || {}; p.before = p.before || []; p.secs = p.secs.filter(byId); return p.secs.length ? p : null; }
  function load(x) { return JSON.stringify(x.read).length + 2500; }   // length of the text, plus a fixed share for its cards and quiz

  /* Sections go to the weeks in order, by length. The last 1 or 2 weeks are for review when there are at least 4 or 8. */
  function weeksOf(p) {
    var a = date(p.start), z = date(p.end), n = Math.max(1, Math.ceil((days(a, z) + 1) / 7)), rev = n >= 8 ? 2 : n >= 4 ? 1 : 0, study = n - rev, out = [], i;
    for (i = 0; i < n; i++) { var to = plus(a, i * 7 + 6); out.push({ no: i + 1, from: plus(a, i * 7), to: to > z ? z : to, secs: [], review: i >= study }); }
    var list = p.secs.filter(function (k) { return p.before.indexOf(k) < 0; }), tot = list.reduce(function (s, k) { return s + load(byId(k)); }, 0), at = 0;
    if (list.length <= study) list.forEach(function (k, j) { out[Math.floor(j * study / list.length)].secs.push(k); });
    else list.forEach(function (k) { var w = load(byId(k)); out[Math.min(study - 1, Math.floor((at + w / 2) / tot * study))].secs.push(k); at += w; });
    return out;
  }
  function here(W) { var t = now(); for (var i = 0; i < W.length; i++) if (t <= W[i].to) return i; return W.length; }   // = W.length when the plan is over
  function status(p) {
    var W = weeksOf(p), i = here(W), late = []; W.slice(0, i).forEach(function (w) { w.secs.forEach(function (k) { if (!p.done[k]) late.push(k); }); });
    return { W: W, i: i, late: late, done: p.secs.filter(function (k) { return p.done[k]; }).length };
  }
  H.planMeta = function () { var p = getPlan(); if (!p) return 'Not set'; var s = status(p); return s.done + ' of ' + p.secs.length + ' sections done'; };
  H.planCard = function () {
    var p = getPlan(); if (!p) return ''; var s = status(p), w = s.W[s.i], t;
    if (s.done === p.secs.length) t = w ? 'All sections done. Review until ' + dm(date(p.end)) : 'Finished: all sections done';
    else if (!w) t = 'The finish date has passed. ' + plural(p.secs.length - s.done, 'section') + ' left';
    else { var left = w.secs.filter(function (k) { return !p.done[k]; }); t = 'Week ' + w.no + ' of ' + s.W.length + ': ' + (left.length ? title(byId(left[0])) + (left.length > 1 ? ' and ' + (left.length - 1) + ' more' : '') : w.review && !s.late.length ? 'review' : s.late.length ? 'catch up on ' + plural(s.late.length, 'section') : 'done for this week'); }
    return '<a class="resume resume--plain" href="#/plan"><span class="resume__ico">' + icon('cal', '') + '</span><span class="resume__body"><span class="resume__k">Study plan</span><span class="resume__t">' + esc(t) + '</span></span>' + icon('chevron', 'resume__go') + '</a>';
  };
  function planRow(k, p) {
    var x = byId(k), on = !!p.done[k];
    return '<li class="pl' + (on ? ' is-done' : '') + '"><label><input type="checkbox" data-pd="' + k + '"' + (on ? ' checked' : '') + '><span><b>' + esc(title(x)) + '</b><small>' + esc(X.G(x.g).short) + '</small></span></label><span class="pl__a"><a class="btn" href="#/read/' + k + '" aria-label="Read ' + esc(title(x)) + '">Read</a> <a class="btn" href="#/quiz/' + k + '" aria-label="Quiz on ' + esc(title(x)) + '">Quiz</a></span></li>';
  }
  function reviewLinks() { return '<p class="pl__rev"><a class="btn" href="#/cards">Flashcards due</a> <a class="btn" href="#/weak">Weak topics</a> <a class="btn" href="#/exam">Timed exam</a></p>'; }

  TITLES.plan = 'Study plan';
  VIEWS.plan = function (m) {
    var p = getPlan();
    if (!p || m === 'edit') {
      var pick = p ? p.secs : READY.map(sid), end = p && date(p.end) > now() ? p.end : iso(plus(now(), 8 * 7 - 1));
      return page((p ? crumb('#/plan', 'Study plan') : '') + head(p ? 'Change the plan' : 'Study plan', 'Choose what to cover and when to finish. The app divides the sections over the weeks by length and keeps the last part for review.') +
        '<fieldset class="fit__q"><legend>What to cover</legend>' + GS.map(function (g) {
          var l = READY.filter(function (x) { return x.g === g.id; });
          return '<label class="fit__h"><input type="checkbox" data-pg="' + g.id + '"><span>' + esc(g.short) + '</span></label><details class="pl__d"><summary>Choose sections <span data-pn="' + g.id + '"></span></summary>' + l.map(function (x) { return '<label><input type="checkbox" data-ps="' + sid(x) + '" data-g="' + g.id + '"' + (pick.indexOf(sid(x)) >= 0 ? ' checked' : '') + '><span>' + esc(title(x)) + '</span></label>'; }).join('') + '</details>'; }).join('') + '</fieldset>' +
        '<p class="exset"><label for="pe">Finish by</label> <input type="date" id="pe" value="' + end + '" min="' + iso(plus(now(), 1)) + '" max="' + iso(plus(now(), 730)) + '"></p><p id="pw" class="muted" aria-live="polite"></p><p><button type="button" class="btn btn--solid" id="pgo">' + (p ? 'Save the plan' : 'Make the plan') + '</button></p>', 'narrow');
    }
    var s = status(p), W = s.W, w = W[s.i], pc = Math.round(100 * s.done / p.secs.length), h;
    h = '<div class="pl__top"><p><b>' + s.done + ' of ' + p.secs.length + '</b> sections done. Finish by <b>' + dmy(date(p.end)) + '</b>.</p><div class="meter__bar"><span style="width:' + pc + '%"></span></div></div>';
    if (s.late.length) h += '<h2>Catch up <small>' + plural(s.late.length, 'section') + ' from earlier weeks</small></h2><ul class="pls">' + s.late.map(function (k) { return planRow(k, p); }).join('') + '</ul>' + (w ? '<p><button type="button" class="btn" id="psp">Spread what is left from today</button></p>' : '');
    if (w) h += '<h2>This week <small>Week ' + w.no + ' of ' + W.length + ', ' + dm(w.from) + ' to ' + dm(w.to) + '</small></h2>' + (w.secs.length ? '<ul class="pls">' + w.secs.map(function (k) { return planRow(k, p); }).join('') + '</ul>' : '<p>' + (w.review ? 'Review week: go back over what you miss most.' : 'No new section this week. Catch up or review.') + '</p>' + reviewLinks());
    else h += '<div class="empty"><h2>' + (s.done === p.secs.length ? 'Plan finished' : 'The finish date has passed') + '</h2><p>' + (s.done === p.secs.length ? 'Every section is ticked. Keep the flashcards going.' : 'Set a new date and the sections left will be spread again.') + '</p><p><a class="btn btn--solid" href="#/plan/edit">Set a new date</a></p></div>';
    var rest = W.filter(function (y) { return y !== w; });
    if (rest.length) h += '<h2>All weeks</h2>' + rest.map(function (y) { var d = y.secs.filter(function (k) { return p.done[k]; }).length;
      return '<details class="why"><summary>Week ' + y.no + ' <small>' + dm(y.from) + ' to ' + dm(y.to) + ', ' + (y.secs.length ? d + ' of ' + y.secs.length + ' done' : y.review ? 'review' : 'open') + '</small></summary><div>' + (y.secs.length ? '<ul class="pls">' + y.secs.map(function (k) { return planRow(k, p); }).join('') + '</ul>' : reviewLinks()) + '</div></details>'; }).join('');
    if (p.before.length) h += '<details class="why"><summary>Done before this schedule <small>' + plural(p.before.length, 'section') + '</small></summary><div><ul class="pls">' + p.before.map(function (k) { return planRow(k, p); }).join('') + '</ul></div></details>';
    return page(head('Study plan', 'Tick a section when you have read it and tried its quiz.') + h + '<p class="pl__end"><a class="btn" href="#/plan/edit">Change the plan</a> <button type="button" class="link-btn" id="pdel">Remove the plan</button></p>', 'narrow');
  };
  AFTER.plan = function (m) {
    var p = getPlan();
    if (!p || m === 'edit') {
      var go = $('#pgo'), end = $('#pe');
      function secs() { return $$('[data-ps]').filter(function (c) { return c.checked; }).map(function (c) { return c.getAttribute('data-ps'); }); }
      function made() { return { secs: secs(), start: iso(now()), end: end.value, done: p ? p.done : {}, before: p ? secs().filter(function (k) { return p.done[k]; }) : [] }; }
      function paint() {
        GS.forEach(function (g) { var l = $$('[data-g="' + g.id + '"]'), n = l.filter(function (c) { return c.checked; }).length, b = $('[data-pg="' + g.id + '"]'); b.checked = n === l.length; b.indeterminate = n > 0 && n < l.length; $('[data-pn="' + g.id + '"]').textContent = '(' + n + ' of ' + l.length + ')'; });
        var l = secs(), d = date(end.value), bad = !l.length ? 'Choose at least one section.' : !d || d <= now() ? 'Choose a date after today.' : days(now(), d) > 730 ? 'Choose a date within 2 years.' : ''; go.disabled = !!bad;
        if (bad) { $('#pw').textContent = bad; return; }
        var W = weeksOf(made()), r = W.filter(function (w) { return w.review; }).length, most = Math.max.apply(null, W.map(function (w) { return w.secs.length; }));
        $('#pw').textContent = plural(l.length, 'section') + ' over ' + plural(W.length, 'week') + (r ? ', with the last ' + (r === 1 ? 'week' : r + ' weeks') + ' for review' : '') + '. At most ' + most + ' a week.' + (most > 6 ? ' That is a lot: consider a later date or fewer sections.' : '');
      }
      $$('[data-pg]').forEach(function (b) { b.addEventListener('change', function () { $$('[data-g="' + b.getAttribute('data-pg') + '"]').forEach(function (c) { c.checked = b.checked; }); paint(); }); });
      $$('[data-ps]').forEach(function (c) { c.addEventListener('change', paint); }); end.addEventListener('input', paint); end.addEventListener('change', paint);
      go.addEventListener('click', function () { store.set('plan', made()); if (location.hash === '#/plan') { S.rerender(); window.scrollTo(0, 0); } else location.hash = '#/plan'; }); paint(); return;
    }
    $$('[data-pd]').forEach(function (c) { c.addEventListener('change', function () { var k = c.getAttribute('data-pd'), q = getPlan(); if (c.checked) q.done[k] = iso(now()); else { delete q.done[k]; } store.set('plan', q); S.rerender(); var b = $('[data-pd="' + k + '"]'); if (b) b.focus({ preventScroll: true }); }); });
    var sp = $('#psp'); if (sp) sp.addEventListener('click', function () { p.start = iso(now()); p.before = p.secs.filter(function (k) { return p.done[k]; }); store.set('plan', p); S.rerender(); window.scrollTo(0, 0); });
    $('#pdel').addEventListener('click', function () { if (window.confirm('Remove this study plan and its ticks? Flashcards and scores stay.')) { store.set('plan', null); S.rerender(); window.scrollTo(0, 0); } });
  };

  /* ==================== Teaching mode ====================
     One item at a time, full screen. Questions and traps are voted on before the reveal; high-yield blanks and why cards are rated after it.
     Nothing here touches flashcards, weak topics or best scores. */
  var KINDS = { quiz: ['Quiz questions', 'question', 'Count the votes, then reveal the answer and why the other choices are wrong.'], traps: ['Traps, true or false', 'statement', 'Count the votes for true and false, then reveal.'],
    hy: ['High-yield facts with blanks', 'fact', 'The key words are hidden. The room fills them in, then you count who knew it.'], why: ['Why this line?', 'question', 'An open question to discuss. Reveal the answer, then count who had it.'] };
  var LET = 'ABCDEF', RATE = ['Knew it', 'Partly', 'Missed it'], LOW = 60;
  function vote(k) { return k === 'quiz' || k === 'traps'; }
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function mixed(list, seed) { return list.map(function (v, i) { return [hash(seed + '#' + i), v]; }).sort(function (a, b) { return a[0] - b[0]; }).map(function (a) { return a[1]; }); }   // the same order every time for one session
  function trapSec(t) { return byId(X.gOf(t[5] || '3') + '/' + (t[5] || '3')); }
  function inScope(x, sc) { return !sc || x.g === sc || sid(x) === sc; }
  function pool(kind, sc) {
    var out = [];
    if (kind === 'traps') CM.traps.forEach(function (t) { var x = trapSec(t); if (inScope(x, sc)) out.push({ id: 't:' + t[0], x: x, q: esc(t[1]), c: [{ t: 'True', ok: t[2] }, { t: 'False', ok: !t[2] }], a: esc(t[3]), p: t[4] }); });
    else if (kind === 'why') CM.why.forEach(function (w) { var x = byId(X.gOf(w.s) + '/' + w.s); if (inScope(x, sc)) out.push({ id: 'w:' + w.id, x: x, q: esc(w.t), a: w.a.map(md).join('</p><p>'), take: esc(w.take), infer: w.infer, p: w.p }); });
    else READY.forEach(function (x) {
      if (!inScope(x, sc)) return;
      if (kind === 'quiz') { var wr = CM.wrong[sid(x)] || {}; x.quiz.forEach(function (q) { var w = q.w || wr[q.id]; out.push({ id: 'q:' + sid(x) + '/' + q.id, x: x, q: esc(q.q), c: q.c.map(function (c, i) { return { t: esc(c), ok: i === q.a, why: w && w[i] ? esc(w[i]) : '' }; }), a: esc(q.why), p: q.p }); }); }
      else x.hy.forEach(function (h, i) { if (/\*\*/.test(h[0])) out.push({ id: 'h:' + sid(x) + '/' + i, x: x, q: md(h[0]).replace(/<strong>(.+?)<\/strong>/g, function (m, t) { return '<span class="tb__blank" style="width:' + Math.max(4, Math.min(16, t.replace(/<[^>]+>/g, '').length)) + 'ch"><span class="sr-only">blank</span></span>'; }), full: md(h[0]), p: h[1] }); });
    });
    return out;
  }
  function items(T) { var m = {}; pool(T.kind, T.scope).forEach(function (i) { m[i.id] = i; }); return T.ids.map(function (id) { var i = m[id]; if (i && T.kind === 'quiz') i.c = mixed(i.c, T.id + id); return i; }).filter(Boolean); }
  function sum(v) { return (v || []).reduce(function (a, b) { return a + (b || 0); }, 0); }
  function right(it, v, kind) { if (!vote(kind)) return (v && v[0]) || 0; var n = 0; it.c.forEach(function (c, i) { if (c.ok) n = (v && v[i]) || 0; }); return n; }
  function pct(a, b) { return b ? Math.round(100 * a / b) : 0; }
  function scopeName(sc) { if (!sc) return 'All guidelines'; var g = X.G(sc); if (g) return g.short; var x = byId(sc); return x ? X.G(x.g).short + ': ' + title(x) : ''; }
  function sessions() { return store.get('teachPast', []) || []; }

  TITLES.teach = 'Teaching mode'; TITLES.notes = 'Facilitator notes';
  VIEWS.teach = function (m, id) {
    var T = store.get('teach', null);
    if (m === 'run' && T && T.ids) return '<div class="tb" id="tb" role="region" aria-label="Teaching mode"></div>';
    if (m === 'sum') return summary(id);
    var o = store.get('teachSet', {}) || {}, past = sessions(), k = KINDS[o.kind] ? o.kind : 'quiz';
    return page(head('Teaching mode', 'Show one question at a time on a shared screen. Count the room’s votes, reveal the answer, and see at the end what to go over again. It does not change your own cards or scores.') +
      (T && T.ids ? '<a class="resume resume--plain" href="#/teach/run"><span class="resume__ico">' + icon('board', '') + '</span><span class="resume__body"><span class="resume__k">Continue the session</span><span class="resume__t">' + KINDS[T.kind][0] + ', ' + (T.pos + 1) + ' of ' + T.ids.length + '</span></span>' + icon('chevron', 'resume__go') + '</a>' : '') +
      '<fieldset class="fit__q fit__q--r"><legend>What to show</legend>' + Object.keys(KINDS).map(function (y) { return '<label><input type="radio" name="tk" value="' + y + '"' + (y === k ? ' checked' : '') + '><span><b>' + KINDS[y][0] + '</b><br>' + KINDS[y][2] + '</span></label>'; }).join('') + '</fieldset>' +
      '<p class="exset"><label>From <select id="ts"><option value="">All guidelines</option>' + GS.map(function (g) { return '<optgroup label="' + esc(g.short) + '"><option value="' + g.id + '">All of ' + esc(g.short) + '</option>' + READY.filter(function (x) { return x.g === g.id; }).map(function (x) { return '<option value="' + sid(x) + '">' + esc(title(x)) + '</option>'; }).join('') + '</optgroup>'; }).join('') + '</select></label></p>' +
      '<p class="exset"><label>How many <select id="tn">' + ['5', '10', '20', 'All'].map(function (n) { return '<option' + (n === (o.n || '10') ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></label> <span class="muted" id="tc" aria-live="polite"></span></p>' +
      '<label class="sw"><input type="checkbox" id="tm"' + (o.mix === false ? '' : ' checked') + '><span>Mix the order</span></label><br><label class="sw"><input type="checkbox" id="th"' + (o.hide === false ? '' : ' checked') + '><span>Hide the vote count until the reveal</span></label>' +
      '<p><button type="button" class="btn btn--solid" id="tgo">Start</button></p>' +
      (past.length ? '<h2>Past sessions</h2><div class="lst">' + past.map(function (P) { var r = score(P); return '<a class="li" href="#/teach/sum/' + P.id + '"><span class="li__b"><strong>' + esc(scopeName(P.scope)) + '</strong><span>' + KINDS[P.kind][0] + ', ' + dmy(new Date(+P.id)) + '</span></span><span class="li__m">' + (r.all ? pct(r.ok, r.all) + '% right' : 'No votes') + '</span></a>'; }).join('') + '</div>' : ''), 'narrow');
  };
  AFTER.teach = function (m) {
    var T = store.get('teach', null);
    if (m === 'run') { if (T && T.ids) return run(T); location.replace('#/teach'); return; }
    if (m === 'sum') return afterSum(arguments[1]);
    var o = store.get('teachSet', {}) || {}, sel = $('#ts'); if (o.scope && $$('option', sel).some(function (y) { return y.value === o.scope; })) sel.value = o.scope;
    function kind() { return $('[name="tk"]:checked').value; }
    function count() { var n = pool(kind(), sel.value).length; $('#tc').textContent = n + ' to choose from'; $('#tgo').disabled = !n; }
    $$('[name="tk"]').concat([sel]).forEach(function (e) { e.addEventListener('change', count); }); count();
    $('#tgo').addEventListener('click', function () {
      if (T && T.ids && sum(Object.keys(T.log || {}).map(function (k) { return sum(T.log[k]); }))) file(T);   // keep the votes of a session that was never ended
      var k = kind(), n = $('#tn').value, l = pool(k, sel.value).map(function (i) { return i.id; }), mix = $('#tm').checked; if (mix) l = S.shuffle(l); if (n !== 'All') l = l.slice(0, +n);
      store.set('teachSet', { kind: k, scope: sel.value, n: n, mix: mix, hide: $('#th').checked });
      store.set('teach', { id: String(Date.now()), kind: k, scope: sel.value, ids: l, pos: 0, log: {}, shown: {}, hide: $('#th').checked }); location.hash = '#/teach/run';
    });
  };
  function file(T) { store.set('teachPast', [{ id: T.id, kind: T.kind, scope: T.scope, ids: T.ids, log: T.log }].concat(sessions().filter(function (P) { return P.id !== T.id; })).slice(0, 10)); }

  /* Notes for the person leading: what to ask, why the other choices are wrong, the votes so far */
  function notes(T, it) {
    var v = T.log[it.id], n = sum(v), k = T.kind, h = '<h3>Ask the room</h3><ul>' + { quiz: '<li>Before the vote: what is this question really testing?</li><li>After the vote: ask someone who chose the most common wrong answer to explain it.</li>', traps: '<li>What single word would you change to make the statement true, or false?</li>', hy: '<li>Who can fill in the blanks and give the reason?</li>', why: '<li>Take two or three answers before the reveal.</li><li>Would the answer change in pregnancy, in youth or in an older adult?</li>' }[k] + '</ul>';
    h += '<h3>Answer</h3><p>' + (vote(k) ? '<b>' + it.c.map(function (c, i) { return c.ok ? LET[i] + '. ' + c.t : ''; }).join('') + '</b> ' : '') + (k === 'hy' ? it.full : it.a) + '</p>' + (it.take ? '<p><b>' + it.take + '</b></p>' : '') + '<p>' + pg(it.p, it.x.g) + '</p>';
    if (k === 'quiz') h += '<h3>Why not the others</h3><ul>' + it.c.map(function (c, i) { return c.ok ? '' : '<li><b>' + LET[i] + '. ' + c.t + '</b> ' + c.why + (v && v[i] ? ' <i>(' + plural(v[i], 'vote') + ')</i>' : '') + '</li>'; }).join('') + '</ul>';
    if (n) h += '<h3>So far</h3><p>' + right(it, v, k) + ' of ' + n + ' right.</p>';
    return h + '<p class="tb__read">Read: ' + esc(X.G(it.x.g).short + ', ' + X.num(it.x) + ', ' + title(it.x)) + '</p>';
  }

  var stopRun = null;
  window.addEventListener('hashchange', function () { if (stopRun) { stopRun(); stopRun = null; } }, true);
  function fsOn() { return document.fullscreenElement || document.webkitFullscreenElement; }
  function run(T) {
    var box = $('#tb'), L = items(T), open = false, qr = null, undo = [], outside = ['.topbar', '.sidenav', '.site-foot', '.tabbar', '.skip'].map(function (q) { return document.querySelector(q); }).filter(Boolean);
    if (!L.length) { store.set('teach', null); location.replace('#/teach'); return; }
    T.ids = L.map(function (i) { return i.id; }); T.pos = Math.min(T.pos || 0, L.length - 1); T.log = T.log || {}; T.shown = T.shown || {};
    document.body.classList.add('is-teaching'); outside.forEach(function (e) { e.inert = true; });
    function save() { store.set('teach', T); }
    function can(it) { return vote(T.kind) ? !T.shown[it.id] : !!T.shown[it.id]; }
    function draw(focus) {
      var it = L[T.pos], v = T.log[it.id] || [], n = sum(v), on = !!T.shown[it.id], ok = right(it, v, T.kind), last = T.pos === L.length - 1, show = on || !T.hide;
      function row(txt, i, cls, why) { var y = v[i] || 0;
        return '<li class="' + cls + '"><button type="button" class="tb__c" data-v="' + i + '"' + (can(it) ? '' : ' disabled') + '>' + (show && n && vote(T.kind) || !vote(T.kind) && n ? '<span class="tb__bar" style="width:' + pct(y, n) + '%"></span>' : '') + '<span class="tb__k">' + (vote(T.kind) ? LET[i] : i + 1) + '</span><span class="tb__t">' + txt + (why ? '<small>' + why + '</small>' : '') + '</span>' + (n && (show || !vote(T.kind)) ? '<span class="tb__n">' + y + (on ? '<small>' + pct(y, n) + '%</small>' : '') + '</span>' : '') + '</button></li>'; }
      var body = '<p class="tb__sec">' + esc(X.G(it.x.g).short) + ': ' + esc(title(it.x)) + '</p><h1 class="tb__q" tabindex="-1">' + (T.kind === 'hy' && on ? it.full : it.q) + '</h1>';
      if (vote(T.kind)) body += '<ul class="tb__cs">' + it.c.map(function (c, i) { return row(c.t, i, on ? (c.ok ? 'is-right' : v[i] ? 'is-wrong' : 'is-off') : '', on ? c.why : ''); }).join('') + '</ul>';
      if (on) body += '<div class="tb__a">' + (vote(T.kind) && n ? '<p class="tb__v"><b>' + ok + ' of ' + n + ' right (' + pct(ok, n) + '%).</b></p>' : '') + (it.a ? '<p>' + it.a + '</p>' : '') + (it.take ? '<p><b>' + it.take + '</b></p>' : '') + (it.infer ? '<p class="tb__sec">The guideline gives the ranking and the data; this link between them is the app’s reading.</p>' : '') + pg(it.p, it.x.g) + '</div>';
      if (!vote(T.kind) && on) body += '<p class="tb__v">' + (n ? '<b>' + ok + ' of ' + n + ' knew it.</b>' : 'Who knew it? Count the room.') + '</p><ul class="tb__cs tb__cs--r">' + RATE.map(function (r, i) { return row(r, i, ''); }).join('') + '</ul>';
      box.innerHTML = '<div class="tb__top"><span class="tb__pos">' + (T.pos + 1) + ' of ' + L.length + '</span><span class="tb__cnt" aria-live="polite">' + (vote(T.kind) || on ? plural(n, vote(T.kind) ? 'vote' : 'answer') : '') + '</span><span class="tb__sp"></span>' + (n && can(it) ? '<button type="button" class="tb__b" data-do="undo"' + (undo.length ? '' : ' disabled') + '>Undo</button>' : '') + '<button type="button" class="tb__b" data-do="notes" aria-expanded="' + open + '">Notes</button>' + (document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen ? '<button type="button" class="tb__b" data-do="full">' + (fsOn() ? 'Exit full screen' : 'Full screen') + '</button>' : '') + '<button type="button" class="tb__b" data-do="close">Close</button></div>' +
        '<div class="tb__main"><div class="tb__in">' + body + '</div>' + (open ? '<aside class="tb__notes" aria-label="Facilitator notes"><p class="tb__warn">Everyone sees these notes while you share this screen. <a href="#/notes" target="_blank" rel="noopener">Open them in another window</a></p>' + notes(T, it) + '</aside>' : '') + '</div>' +
        '<div class="tb__nav"><button type="button" class="tb__b" data-do="prev"' + (T.pos ? '' : ' disabled') + '>Back</button><button type="button" class="tb__b tb__b--main" data-do="show">' + (on ? 'Hide the answer' : 'Reveal') + '</button><button type="button" class="tb__b" data-do="next">' + (last ? 'Finish' : 'Next') + '</button></div>';
      $$('[data-v]', box).forEach(function (b) { b.addEventListener('click', function () { add(+b.getAttribute('data-v'), 1); }); });
      $$('[data-do]', box).forEach(function (b) { b.addEventListener('click', function () { act(b.getAttribute('data-do')); }); });
      if (focus) $('.tb__q', box).focus({ preventScroll: true });
      if (typeof focus === 'string') { var f = $(focus, box); if (f && !f.disabled) f.focus({ preventScroll: true }); }
    }
    function add(i, d) { var it = L[T.pos], v = T.log[it.id] || [], y = $('.tb__in', box).scrollTop; if (!can(it) || i >= (vote(T.kind) ? it.c.length : 3)) return; if (d < 0 && !v[i]) return; v[i] = (v[i] || 0) + d; for (var k = 0; k < i; k++) v[k] = v[k] || 0; T.log[it.id] = v; if (d > 0) undo.push(i); save(); draw('[data-v="' + i + '"]'); $('.tb__in', box).scrollTop = y; }
    function act(a) {
      var it = L[T.pos];
      if (a === 'show') { if (T.shown[it.id]) delete T.shown[it.id]; else T.shown[it.id] = 1; undo = []; save(); draw('[data-do="show"]'); }
      else if (a === 'next') { if (T.pos === L.length - 1) return finish(); T.pos++; undo = []; save(); draw(true); $('.tb__in', box).scrollTop = 0; }
      else if (a === 'prev') { if (!T.pos) return; T.pos--; undo = []; save(); draw(true); }
      else if (a === 'undo') { if (undo.length) { add(undo.pop(), -1); var u = $('[data-do="undo"]', box); if (u && !u.disabled) u.focus({ preventScroll: true }); } }
      else if (a === 'notes') { open = !open; draw('[data-do="notes"]'); }
      else if (a === 'full') { var e = document.documentElement; try { var r = fsOn() ? (document.exitFullscreen || document.webkitExitFullscreen).call(document) : (e.requestFullscreen || e.webkitRequestFullscreen).call(e); if (r && r.catch) r.catch(function () {}); } catch (x) { /* not allowed here */ } }
      else if (a === 'close') location.hash = '#/teach';
    }
    function finish() { file(T); store.set('teach', null); location.hash = '#/teach/sum/' + T.id; }
    function key(e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return; var c = e.key.length === 1 ? e.key.toUpperCase() : e.key, i = vote(T.kind) ? LET.indexOf(c) : -1, btn = e.target.closest && e.target.closest('button,a,summary');
      if (e.key.length === 1 && i >= 0) { e.preventDefault(); add(i, 1); } else if (/^[1-6]$/.test(c)) { e.preventDefault(); add(+c - 1, 1); }
      else if (c === 'ArrowRight' || c === 'PageDown') { e.preventDefault(); act('next'); } else if (c === 'ArrowLeft' || c === 'PageUp') { e.preventDefault(); act('prev'); }
      else if ((c === ' ' || c === 'Enter') && !btn) { e.preventDefault(); act('show'); } else if (c === 'U') act('undo'); else if (c === 'N') act('notes'); else if (c === 'Escape' && !fsOn()) act('close');
    }
    function full() { var b = $('[data-do="full"]', box); if (b) b.textContent = fsOn() ? 'Exit full screen' : 'Full screen'; }
    document.addEventListener('keydown', key); document.addEventListener('fullscreenchange', full); document.addEventListener('webkitfullscreenchange', full);
    stopRun = function () { document.removeEventListener('keydown', key); document.removeEventListener('fullscreenchange', full); document.removeEventListener('webkitfullscreenchange', full); document.body.classList.remove('is-teaching'); outside.forEach(function (e) { e.inert = false; }); if (fsOn() && !document.documentElement.classList.contains('focus-mode')) try { (document.exitFullscreen || document.webkitExitFullscreen).call(document); } catch (x) { /* already closed */ } };
    save(); draw(true);
  }

  /* Notes in a second window of the same browser: follows the session through localStorage */
  function notesHtml() { var T = store.get('teach', null), L = T && T.ids ? items(T) : [], it = L[T ? T.pos : 0]; return it ? '<p class="prog">' + (T.pos + 1) + ' of ' + L.length + (T.shown[it.id] ? ', answer shown' : ', answer hidden') + '</p><h2>' + (T.kind === 'hy' ? it.full : it.q) + '</h2>' + notes(T, it) : '<div class="empty"><h2>No session running</h2><p>Start teaching mode in another window of this browser. The notes follow it.</p><p><a class="btn btn--solid" href="#/teach">Teaching mode</a></p></div>'; }
  VIEWS.notes = function () { return page(crumb('#/teach', 'Teaching mode') + head('Facilitator notes', 'Keep this window to yourself. It follows the session in your other window.') + '<div id="nt" class="tnotes">' + notesHtml() + '</div>', 'narrow'); };
  window.addEventListener('storage', function () { var n = document.getElementById('nt'); if (n) n.innerHTML = notesHtml(); });

  /* ---------- Session summary ---------- */
  function score(P) { var r = { ok: 0, all: 0, by: {}, low: [], n: 0 }; items(P).forEach(function (it) { var v = P.log[it.id], n = sum(v), ok = right(it, v, P.kind); if (!n) return; r.n++; r.ok += ok; r.all += n; var s = r.by[sid(it.x)] = r.by[sid(it.x)] || [0, 0]; s[0] += ok; s[1] += n; if (pct(ok, n) < LOW) r.low.push([pct(ok, n), it, v]); }); r.low.sort(function (a, b) { return a[0] - b[0]; }); return r; }
  function past(id) { return sessions().filter(function (P) { return P.id === id; })[0]; }
  function summary(id) {
    var P = past(id); if (!P) return page(crumb('#/teach', 'Teaching mode') + head('Session summary') + '<p>This session is no longer saved.</p>', 'narrow');
    var r = score(P), ks = Object.keys(r.by).sort(function (a, b) { return r.by[a][0] / r.by[a][1] - r.by[b][0] / r.by[b][1]; }), right_ = vote(P.kind) ? 'right' : 'knew it';
    return page(crumb('#/teach', 'Teaching mode') + head('Session summary', esc(KINDS[P.kind][0] + ', ' + scopeName(P.scope) + ', ' + dmy(new Date(+P.id)))) +
      (r.all ? '<div class="empty"><h2>' + pct(r.ok, r.all) + '% ' + right_ + '</h2><p>' + r.ok + ' of ' + plural(r.all, vote(P.kind) ? 'vote' : 'answer') + ', over ' + plural(r.n, KINDS[P.kind][1]) + '.</p></div>' : '<div class="empty"><h2>No votes were counted</h2></div>') +
      (r.low.length ? '<h2>Go over again <small>below ' + LOW + '% ' + right_ + '</small></h2><ol class="rev rev--t">' + r.low.map(function (l) { var it = l[1], v = l[2], top = -1; if (vote(P.kind)) it.c.forEach(function (c, i) { if (!c.ok && v[i] && (top < 0 || v[i] > v[top])) top = i; });
        return '<li class="is-b"><details><summary>' + (P.kind === 'hy' ? it.full : it.q) + ' <small>' + l[0] + '%</small></summary>' + (vote(P.kind) ? '<p><b>' + it.c.filter(function (c) { return c.ok; })[0].t + '.</b> ' + it.a + '</p>' + (top >= 0 && P.kind === 'quiz' ? '<p>Most chosen instead: ' + it.c[top].t + '. ' + it.c[top].why + '</p>' : '') : it.a ? '<p>' + it.a + '</p>' : '') + '<p>' + pg(it.p, it.x.g) + ' <a href="#/read/' + sid(it.x) + '">Read the section</a></p></details></li>'; }).join('') + '</ol>' : r.all ? '<p>Nothing fell below ' + LOW + '%.</p>' : '') +
      (P.kind === 'quiz' && r.low.length ? '<h2>Send these to the group</h2><p>The same questions as a group quiz, up to 20.</p><div id="tl"></div>' : '') +
      (ks.length > 1 ? '<h2>By section, weakest first</h2><div class="table-wrap"><table><tbody>' + ks.map(function (k) { return '<tr><th scope="row"><a href="#/read/' + k + '">' + esc(title(byId(k))) + '</a></th><td>' + r.by[k][0] + ' of ' + r.by[k][1] + '</td></tr>'; }).join('') + '</tbody></table></div>' : '') +
      '<p class="pl__end"><a class="btn btn--solid" href="#/teach">New session</a> <button type="button" class="btn" id="tp">Print</button> <button type="button" class="link-btn" id="td">Delete this summary</button></p>', 'narrow');
  }
  function afterSum(id) {
    var P = past(id); if (!P) return;
    if ($('#tl')) H.linkBox($('#tl'), H.groupHash(score(P).low.slice(0, 20).map(function (l) { return { sec: l[1].x.id, miss: l[1].id.slice(2).replace(/^([^/]+)\/([^/]+)\//, '$1$2/') }; })), 'canmat-review-quiz');
    $('#tp').addEventListener('click', function () { $$('details').forEach(function (d) { d.open = true; }); window.print(); });
    $('#td').addEventListener('click', function () { if (window.confirm('Delete this session summary?')) { store.set('teachPast', sessions().filter(function (y) { return y.id !== id; })); location.hash = '#/teach'; } });
  }
};
