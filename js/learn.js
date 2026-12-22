/* CANMAT Study Companion: learning layer (1.4.0). Bookmarks, check yourself, confidence, weak topics, pre/post-test, exam, group quiz.
   js/screens.js calls window.LEARN(S, X) once, after its own screens. X = its helpers. Hooks are the functions put on X.hook. */
window.LEARN = function (S, X) {
  'use strict';
  var CM = window.CM, esc = S.esc, store = S.store, VIEWS = S.VIEWS, AFTER = S.AFTER, TITLES = S.TITLES, crumb = S.crumb, icon = S.icon;
  var $ = X.$, $$ = X.$$, md = X.md, plain = X.plain, pg = X.pg, head = X.head, page = X.page, READY = X.READY, H = X.hook;
  var MAIL = 'isaymotion@gmail.com';
  function sid(x) { return x.g + '/' + x.id; }
  function title(x) { return X.meta(x.g, x.id).title; }

  /* ---------- Topics: a section ('s3') or a treatment ('lithium') ---------- */
  var WORDS = Object.keys(CM.drugNames).map(function (id) {
    var n = CM.drugNames[id].split(',')[0], src = id === 'antidepressants' ? 'antidepressants?|SSRIs?|SNRIs?' : id === 'levothyroxine' ? 'thyroid hormones?|levothyroxine' : id === 'fluoxetine' ? '(?:^|[^-])fluoxetine' : n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return [id, new RegExp((id === 'fluoxetine' ? '' : '\\b') + '(?:' + src + ')\\b', 'i')];
  });
  function topicsOf(sec, text) { return ['s' + sec].concat(WORDS.filter(function (w) { return w[1].test(text); }).map(function (w) { return w[0]; })); }
  var SECT = /^s([a-z]?\d+)$/;
  function topicName(t) { var m = SECT.exec(t); if (!m) return CM.drugNames[t]; var x = X.sec(X.gOf(m[1]), m[1]); return x ? title(x) : t; }
  /* Last 20 outcomes per topic: r right, w wrong, c wrong but sure, g right but guessed (counts as a miss) */
  function log(topics, ch) { var L = store.get('topics', {}) || {}; topics.forEach(function (t) { L[t] = ((L[t] || '') + ch).slice(-20); }); store.set('topics', L); }
  function missN(s) { return s.replace(/r/g, '').length; }
  H.pick = function (it, good, sure) { if (it.top) log(it.top, good ? (sure === 0 ? 'g' : 'r') : (sure === 2 ? 'c' : 'w')); };
  H.card = function (c, n) { log(topicsOf(c.s.id, c.q + ' ' + c.a), n === 1 ? 'w' : 'r'); };
  H.topics = topicsOf;

  /* ---------- Confidence ---------- */
  H.confOn = function () { return store.get('conf', true); };
  H.confSwitch = function () { return '<label class="sw"><input type="checkbox" data-conf-sw ' + (H.confOn() ? 'checked' : '') + '><span>Ask how sure I am before showing the answer</span></label>'; };
  function wireConf() { var c = $('[data-conf-sw]'); if (c) c.addEventListener('change', function () { store.set('conf', c.checked); }); }
  H.confTable = function (list) {   // list = [[sure, good], ...]
    var r = [2, 1, 0].map(function (v) { var l = list.filter(function (x) { return x[0] === v; }); return l.length ? '<tr><th scope="row">' + H.SURE[v] + '</th><td>' + l.filter(function (x) { return x[1]; }).length + ' of ' + l.length + ' right</td></tr>' : ''; }).join('');
    var ce = list.filter(function (x) { return x[0] === 2 && !x[1]; }).length;
    return r ? '<h2>How well did you judge yourself?</h2><div class="table-wrap"><table><tbody>' + r + '</tbody></table></div>' + (ce ? '<p>' + ce + (ce === 1 ? ' answer was' : ' answers were') + ' sure but wrong. Look at those first.</p>' : '') : '';
  };
  H.SURE = ['Guessed', 'Unsure', 'Sure'];
  H.quizTop = H.confSwitch; H.quizAfter = wireConf;

  /* ---------- Reading page: 2-minute box, step tracker, check yourself, bookmarks, report ---------- */
  function marks() { return store.get('marks', {}) || {}; }
  function pp(x) { return (store.get('prepost', {}) || {})[sid(x)] || {}; }
  H.secTop = function (x) {
    var t = CM.two[sid(x)], r = pp(x), pre = r.pre ? r.pre[0] + '/' + r.pre[1] : '', post = r.post ? r.post[0] + '/' + r.post[1] : '';
    return (t ? '<div class="two"><h2>If you only have 2 minutes</h2><ul>' + t.map(function (i) { return '<li>' + md(x.hy[i][0]) + ' ' + pg(x.hy[i][1]) + '</li>'; }).join('') + '</ul></div>' : '') +
      '<div class="prepost"><p>' + (post && pre ? 'Pre-test <b>' + pre + '</b>, post-test <b>' + post + '</b>.' : pre ? 'Pre-test <b>' + pre + '</b>. Read the section, then take the same questions again.' : 'See what you already know before you read.') + '</p><a class="btn" href="#/test/' + sid(x) + '/pre">' + (pre ? 'Redo pre-test' : 'Pre-test') + '</a> <a class="btn" href="#/test/' + sid(x) + '/post">Post-test</a></div>';
  };
  H.blockHead = function (x, b) {
    var k = sid(x) + '/' + b.id, on = !!marks()[k];
    return '<button type="button" class="bm" data-bm="' + k + '" aria-pressed="' + on + '" aria-label="Bookmark ' + esc(b.t) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg></button>';
  };
  H.blockTop = function (x, b) {
    var st = CM.steps[sid(x)], n = st ? st.indexOf(b.id) : -1; if (n < 0) return '';
    return '<nav class="track" aria-label="Treatment steps">' + st.map(function (id, i) { return '<a href="#/read/' + sid(x) + '/' + id + '" data-jump="' + id + '" data-fixed' + (i === n ? ' aria-current="step"' : '') + '><span class="sr-only">Step </span>' + (i + 1) + '</a>'; }).join('') + '<span>Step ' + (n + 1) + ' of ' + st.length + '</span></nav>';
  };
  H.blockEnd = function (x, b) {
    var c = ((CM.checks[sid(x)] || {})[b.id] || []).map(function (id) { return x.cards.filter(function (y) { return y[0] === id; })[0]; }).filter(Boolean);
    var sub = 'CANMAT app error: ' + X.G(x.g).short + ', ' + X.num(x) + ', ' + b.t, body = 'What is wrong:\n\n\nWhere: ' + title(x) + ' > ' + b.t + ' (p. ' + b.p + ')\nApp version: ' + window.APP_META.version;
    return (c.length ? '<div class="chk"><h3>Check yourself</h3>' + c.map(function (y) { return '<details><summary>' + esc(y[1]) + '</summary><p>' + esc(y[2]) + ' ' + pg(y[3]) + '</p></details>'; }).join('') + '</div>' : '') +
      '<p class="rep"><a href="mailto:' + MAIL + '?subject=' + encodeURIComponent(sub) + '&body=' + encodeURIComponent(body) + '">Report an error</a></p>';
  };
  H.readAfter = function () {
    $$('[data-bm]').forEach(function (b) { b.addEventListener('click', function () { var m = marks(), k = b.getAttribute('data-bm'), on = !m[k]; if (on) m[k] = Date.now(); else delete m[k]; store.set('marks', m); b.setAttribute('aria-pressed', on); }); });
  };
  TITLES.bookmarks = 'Bookmarks';
  VIEWS.bookmarks = function () {
    var m = marks(), html = READY.map(function (x) {
      var l = x.read.filter(function (b) { return m[sid(x) + '/' + b.id]; }); if (!l.length) return '';
      return '<h2>' + esc(title(x)) + ' <small>' + esc(X.G(x.g).short) + '</small></h2><div class="lst">' + l.map(function (b) { var f = b.b.filter(function (k) { return k.p; })[0], t = f ? plain(f.p) : ''; return '<a class="li" href="#/read/' + sid(x) + '/' + b.id + '"><span class="li__b"><strong>' + esc(b.t) + '</strong><span>' + esc(t.length > 110 ? t.slice(0, 107).replace(/\s\S*$/, '') + '…' : t) + '</span></span><span class="li__m">p. ' + b.p + '</span></a>'; }).join('') + '</div>'; }).join('');
    return page(head('Bookmarks', 'Parts of the guideline you saved.') + (html || '<div class="empty"><h2>No bookmarks yet</h2><p>Tap the ribbon beside any heading while you read.</p><p><a class="btn btn--solid" href="#/read">Read the guideline</a></p></div>'), 'narrow');
  };

  /* ---------- Weak topics and drills ---------- */
  function quizPool() { return X.quizItems(READY); }
  function trapPool() { return CM.traps.map(X.trapItem); }
  function drillItems(t) { return S.shuffle(quizPool().concat(trapPool()).filter(function (i) { return i.top.indexOf(t) >= 0; })).slice(0, 20); }
  TITLES.weak = 'Weak topics';
  VIEWS.weak = function () {
    var L = store.get('topics', {}) || {}, list = Object.keys(L).filter(function (t) { return topicName(t) && L[t].length >= 3 && missN(L[t]); }).map(function (t) { return { t: t, n: L[t].length, m: missN(L[t]), c: L[t].split('c').length - 1 }; }).sort(function (a, b) { return b.m / b.n - a.m / a.n || b.n - a.n; });
    function row(r) { var sec = SECT.exec(r.t), pc = Math.round(100 * r.m / r.n), n = drillItems(r.t).length;
      return '<li class="wk"><div class="wk__h"><strong>' + esc(topicName(r.t)) + '</strong><span>' + r.m + ' of the last ' + r.n + ' missed</span></div><div class="meter__bar"><span style="width:' + pc + '%"></span></div>' + (r.c ? '<p class="wk__c">Sure but wrong: ' + r.c + '</p>' : '') + '<p>' + (n ? '<a class="btn" href="#/drill/' + r.t + '">Drill ' + n + ' questions</a> ' : '') + '<a class="btn" href="' + (sec ? '#/read/' + X.gOf(sec[1]) + '/' + sec[1] : '#/drug/' + r.t) + '">' + (sec ? 'Read it again' : 'Drug page') + '</a></p></li>'; }
    var a = list.filter(function (r) { return SECT.test(r.t); }), b = list.filter(function (r) { return !SECT.test(r.t); }).slice(0, 12);
    return page(head('Weak topics', 'Your weakest first, from the last 20 answers on each topic in the quiz, exam, traps, drills, ladder and flashcards. A lucky guess counts as a miss.') + (list.length ? (a.length ? '<h2>By section</h2><ol class="wks">' + a.map(row).join('') + '</ol>' : '') + (b.length ? '<h2>By treatment</h2><ol class="wks">' + b.map(row).join('') + '</ol>' : '') + '<p><button type="button" class="link-btn" id="wreset">Clear this record</button></p>' : '<div class="empty"><h2>Nothing to show yet</h2><p>A topic appears once you have answered it three times and missed at least one.</p><p><a class="btn btn--solid" href="#/quiz">Take a quiz</a></p></div>'), 'narrow');
  };
  AFTER.weak = function () { var b = $('#wreset'); if (b) b.addEventListener('click', function () { if (window.confirm('Clear your weak-topic record? Flashcards and best scores stay.')) { store.set('topics', {}); S.rerender(); } }); };
  TITLES.drill = 'Drill';
  VIEWS.drill = function (t) { return page(crumb('#/weak', 'Weak topics') + head('Drill: ' + esc(topicName(t) || 'topic'), 'Quiz questions and traps on this topic, up to 20.') + H.confSwitch() + '<div id="pl"></div>', 'narrow'); };
  AFTER.drill = function (t) { wireConf(); (function go() { var it = drillItems(t); if (!it.length) { $('#pl').innerHTML = '<div class="empty"><h2>No questions on this topic yet</h2></div>'; return; } X.player($('#pl'), it, { conf: true, explainAll: true, again: go, exit: '<a class="btn" href="#/weak">Weak topics</a>' }); })(); };

  /* ---------- Exam engine: answers are shown only at the end ---------- */
  var EX = null, tick = null;   // one exam at a time, kept in memory while you look elsewhere in the app
  function stopTick() { if (tick) { clearInterval(tick); tick = null; } }
  window.addEventListener('hashchange', stopTick);
  function clock(ms) { var s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function startExam(items, o) { EX = { key: o.key, items: items, ans: items.map(function () { return null; }), sure: items.map(function () { return null; }), flag: {}, i: 0, end: o.timed ? Date.now() + items.length * 90000 : 0, o: o }; }
  function drawExam(box, focus) {
    var E = EX, it = E.items[E.i], conf = H.confOn() && !E.o.quiet;
    box.innerHTML = '<div class="exh"><span class="prog">Question ' + (E.i + 1) + ' of ' + E.items.length + '</span>' + (E.end ? '<span class="exh__t" id="ck" role="timer">' + clock(E.end - Date.now()) + '</span>' : '') + '</div><h2 class="qq" tabindex="-1">' + it.q + '</h2><div class="opts">' + it.c.map(function (c, n) { return '<button type="button" class="opt' + (E.ans[E.i] === n ? ' is-picked' : '') + '" aria-pressed="' + (E.ans[E.i] === n) + '" data-n="' + n + '"><span class="opt__t">' + c.t + '</span></button>'; }).join('') + '</div>' +
      (conf && E.ans[E.i] != null ? '<div class="sure" role="group" aria-label="How sure are you?"><span>How sure?</span>' + H.SURE.map(function (t, v) { return '<button type="button" class="filter" data-conf="' + v + '" aria-pressed="' + (E.sure[E.i] === v) + '">' + t + '</button>'; }).join('') + '</div>' : '') +
      '<p class="exn"><button type="button" class="btn" id="pv"' + (E.i ? '' : ' disabled') + '>Back</button> <button type="button" class="btn" id="fl" aria-pressed="' + !!E.flag[E.i] + '">' + (E.flag[E.i] ? 'Flagged' : 'Flag') + '</button> ' + (E.i + 1 < E.items.length ? '<button type="button" class="btn btn--solid" id="nx">Next</button>' : '<button type="button" class="btn btn--solid" id="fin">Finish</button>') + '</p>' +
      '<div class="exg" role="group" aria-label="Go to question">' + E.items.map(function (_, n) { return '<button type="button" data-go="' + n + '" class="' + (E.ans[n] != null ? 'is-done' : '') + (E.flag[n] ? ' is-flag' : '') + '"' + (n === E.i ? ' aria-current="true"' : '') + ' aria-label="Question ' + (n + 1) + (E.ans[n] != null ? ', answered' : '') + (E.flag[n] ? ', flagged' : '') + '">' + (n + 1) + '</button>'; }).join('') + '</div>' + (E.i + 1 < E.items.length ? '<p><button type="button" class="link-btn" id="fin">Finish now</button></p>' : '');
    $$('.opt', box).forEach(function (b) { b.addEventListener('click', function () { var n = +b.getAttribute('data-n'); if (E.ans[E.i] !== n) E.sure[E.i] = null; E.ans[E.i] = n; drawExam(box); }); });
    $$('[data-conf]', box).forEach(function (b) { b.addEventListener('click', function () { E.sure[E.i] = +b.getAttribute('data-conf'); drawExam(box); }); });
    $$('[data-go]', box).forEach(function (b) { b.addEventListener('click', function () { E.i = +b.getAttribute('data-go'); drawExam(box, true); }); });
    $('#pv', box).addEventListener('click', function () { E.i--; drawExam(box, true); }); $('#fl', box).addEventListener('click', function () { if (E.flag[E.i]) delete E.flag[E.i]; else E.flag[E.i] = 1; drawExam(box); });
    if ($('#nx', box)) $('#nx', box).addEventListener('click', function () { E.i++; drawExam(box, true); });
    $('#fin', box).addEventListener('click', function () { var left = E.ans.filter(function (a) { return a == null; }).length; if (!left || window.confirm(left + (left === 1 ? ' question is' : ' questions are') + ' not answered. Finish anyway?')) endExam(box); });
    if (focus) { $('.qq', box).focus({ preventScroll: true }); window.scrollTo(0, 0); }
    stopTick(); if (E.end) tick = setInterval(function () { var t = $('#ck', box), left = E.end - Date.now(); if (!t) return stopTick(); t.textContent = clock(left); t.classList.toggle('is-low', left < 60000); if (left <= 0) endExam(box, true); }, 500);
  }
  function endExam(box, late) {
    stopTick(); var E = EX; EX = null; var by = {}, ok = 0, conf = [], bad = [];
    E.items.forEach(function (it, i) {
      var good = E.ans[i] != null && it.c[E.ans[i]].ok === true; if (good) ok++; else bad.push(it);
      var s = by[it.sec] = by[it.sec] || [0, 0]; s[1]++; if (good) s[0]++; if (E.sure[i] != null) conf.push([E.sure[i], good]);
      if (!E.o.quiet) { H.pick(it, good, E.sure[i]); if (it.miss) X.miss(it.miss, !good); }
    });
    if (E.o.done) E.o.done(ok, E.items.length, by);
    var keys = Object.keys(by).sort(function (a, b) { return by[a][0] / by[a][1] - by[b][0] / by[b][1]; });
    box.innerHTML = '<div class="empty"><h2 tabindex="-1">' + ok + ' of ' + E.items.length + '</h2>' + (late ? '<p>Time is up.</p>' : '') + (E.o.msg ? '<p>' + E.o.msg(ok, E.items.length) + '</p>' : '') + '<p>' + E.o.exit + (bad.length && !E.o.quiet ? ' <button type="button" class="btn" id="rm">Practise the misses</button>' : '') + (E.key === 'exam' ? ' <button type="button" class="btn" id="xag">New exam</button>' : '') + '</p></div>' +
      (keys.length > 1 ? '<h2>By section, weakest first</h2><div class="table-wrap"><table><tbody>' + keys.map(function (k) { return '<tr><th scope="row"><a href="#/read/' + X.gOf(k) + '/' + k + '">' + esc(topicName('s' + k)) + '</a></th><td>' + by[k][0] + ' of ' + by[k][1] + '</td></tr>'; }).join('') + '</tbody></table></div>' : '') + H.confTable(conf) +
      (E.o.quiet ? '' : '<h2>Review</h2><ol class="rev">' + E.items.map(function (it, i) { var a = E.ans[i], good = a != null && it.c[a].ok === true, r = it.c.filter(function (c) { return c.ok === true; })[0];
        return '<li class="' + (good ? 'is-g' : 'is-b') + '"><details' + (good ? '' : ' open') + '><summary>' + it.q + '</summary>' + (good ? '' : '<p>You chose: ' + (a == null ? 'no answer' : it.c[a].t) + '.' + (a != null && it.c[a].why ? ' ' + esc(it.c[a].why) : '') + '</p>') + '<p><b>' + r.t + '.</b> ' + it.why + ' ' + pg(it.p, it.g) + '</p></details></li>'; }).join('') + '</ol>');
    if ($('#xag', box)) $('#xag', box).addEventListener('click', function () { S.rerender(); window.scrollTo(0, 0); });
    var rm = $('#rm', box); if (rm) rm.addEventListener('click', function () { (function go() { X.player(box, S.shuffle(bad), { conf: true, explainAll: true, again: go, exit: E.o.exit }); window.scrollTo(0, 0); })(); });
    $('.empty h2', box).focus({ preventScroll: true }); window.scrollTo(0, 0);
  }

  TITLES.exam = 'Timed exam';
  var pickSec = null;
  VIEWS.exam = function () {
    if (EX && EX.key === 'exam') return page(head('Timed exam') + '<div id="ex"></div>', 'narrow');
    var h = store.get('exams', []) || [], tot = quizPool().length; pickSec = pickSec || READY.map(function (x) { return x.id; });
    return page(head('Timed exam', 'Quiz questions from the sections you pick, mixed. Answers are shown at the end.') + '<div id="ex"><fieldset class="fit__q"><legend>Sections</legend>' + READY.map(function (x, i) { return (!i || READY[i - 1].g !== x.g ? '<p class="fit__h">' + esc(X.G(x.g).short) + '</p>' : '') + '<label><input type="checkbox" data-xs="' + x.id + '"' + (pickSec.indexOf(x.id) >= 0 ? ' checked' : '') + '><span>' + esc(title(x)) + ' (' + x.quiz.length + ')</span></label>'; }).join('') + '</fieldset>' +
      '<p class="exset"><label>Questions <select id="xn">' + [10, 20, 40, tot].map(function (n) { return '<option value="' + n + '"' + (n === 20 ? ' selected' : '') + '>' + (n === tot ? 'All (' + tot + ')' : n) + '</option>'; }).join('') + '</select></label></p><label class="sw"><input type="checkbox" id="xt" checked><span>Timed, 90 seconds per question</span></label>' + H.confSwitch() + '<p><button type="button" class="btn btn--solid" id="xgo">Start</button> <a class="btn" href="#/group">Group quiz link and QR code</a></p>' +
      (h.length ? '<h2>Past exams</h2><div class="table-wrap"><table><thead><tr><th scope="col">Date</th><th scope="col">Score</th><th scope="col">Weakest section</th></tr></thead><tbody>' + h.map(function (e) { return '<tr><td>' + esc(e.d) + '</td><td>' + e.a + ' of ' + e.n + '</td><td>' + (e.w ? esc(topicName('s' + e.w)) : 'None') + '</td></tr>'; }).join('') + '</tbody></table></div>' : '') + '</div>', 'narrow');
  };
  AFTER.exam = function () {
    var box = $('#ex'); if (EX && EX.key === 'exam') return drawExam(box); wireConf();
    $$('[data-xs]').forEach(function (c) { c.addEventListener('change', function () { pickSec = $$('[data-xs]').filter(function (y) { return y.checked; }).map(function (y) { return y.getAttribute('data-xs'); }); $('#xgo').disabled = !pickSec.length; }); });
    $('#xgo').disabled = !pickSec.length;
    $('#xgo').addEventListener('click', function () {
      var items = S.shuffle(X.quizItems(READY.filter(function (x) { return pickSec.indexOf(x.id) >= 0; }))).slice(0, +$('#xn').value);
      startExam(items, { key: 'exam', timed: $('#xt').checked, exit: '<a class="btn btn--solid" href="#/weak">Weak topics</a>', done: function (a, n, by) {
        var w = Object.keys(by).filter(function (k) { return by[k][0] < by[k][1]; }).sort(function (p, q) { return by[p][0] / by[p][1] - by[q][0] / by[q][1]; })[0] || '', d = new Date(), h = store.get('exams', []) || [];
        h.unshift({ d: d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2), a: a, n: n, w: w }); store.set('exams', h.slice(0, 20)); X.setBest('exam', a, n); } }); drawExam(box, true);
    });
  };

  /* ---------- Pre-test and post-test: the same questions before and after reading ---------- */
  function testSet(x) { var all = X.quizItems([x]); return all.length <= 8 ? all : all.filter(function (_, i) { return i % 2 === 0; }).slice(0, 8); }
  TITLES.test = 'Pre-test and post-test';
  VIEWS.test = function (g, s, k) { var x = X.sec(g, s); if (!x) return VIEWS.read(); return page(crumb('#/read/' + sid(x), title(x)) + head(k === 'post' ? 'Post-test' : 'Pre-test', esc(title(x)) + (k === 'post' ? '. The same questions as the pre-test, now with explanations.' : '. You’ll see your score only, so the post-test stays fair.')) + '<div id="ex"></div>', 'narrow'); };
  AFTER.test = function (g, s, k) {
    var x = X.sec(g, s); if (!x) return; k = k === 'post' ? 'post' : 'pre'; var key = 'test/' + sid(x) + '/' + k;
    if (!EX || EX.key !== key) startExam(testSet(x), { key: key, quiet: k === 'pre', exit: k === 'pre' ? '<a class="btn btn--solid" href="#/read/' + sid(x) + '">Read the section</a>' : '<a class="btn btn--solid" href="#/cards/' + sid(x) + '">Flashcards</a>',
      done: function (a, n) { var p = store.get('prepost', {}) || {}; p[sid(x)] = p[sid(x)] || {}; p[sid(x)][k] = [a, n]; store.set('prepost', p); },
      msg: function (a) { var p = pp(x).pre; if (k === 'pre') return 'Now read the section and take the post-test.'; if (!p) return 'Take the pre-test next time to see your gain.'; var d = a - p[0]; return d > 0 ? 'Up ' + d + ' from your pre-test.' : d < 0 ? 'Down ' + (-d) + ' from your pre-test.' : 'Same as your pre-test.'; } });
    drawExam($('#ex'));
  };

  /* ---------- Group quiz: everyone who opens the link gets the same questions ---------- */
  H.groupHash = function (items) { return '#/group/' + items.map(function (i) { return i.sec + '.' + i.miss.split('/')[1]; }).join('-'); };
  H.linkBox = function (box, hash, name) {   // the link as text, a share or copy button, and a QR code drawn on the device
    var url = location.href.split('#')[0] + hash;
    box.innerHTML = '<p class="glink">' + esc(url) + '</p><p><button type="button" class="btn btn--solid" data-share>' + (navigator.share ? 'Share' : 'Copy link') + '</button> <a class="btn" href="' + hash + '">Open it</a></p>' +
      (window.QR ? '<figure class="qr">' + window.QR.svg(url, { label: 'QR code for the group quiz link' }) + '<figcaption>Point a phone camera at the code to open the quiz.</figcaption></figure><p><button type="button" class="btn" data-qrsave>Save the QR code as a picture</button></p>' : '');
    $('[data-share]', box).addEventListener('click', function () { var b = this; if (navigator.share) navigator.share({ title: 'CANMAT group quiz', url: url }).catch(function () {}); else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { b.textContent = 'Copied'; }, function () { b.textContent = 'Select and copy the link above'; }); else b.textContent = 'Select and copy the link above'; });
    var sv = $('[data-qrsave]', box); if (sv) sv.addEventListener('click', function () {
      var q = window.QR.encode(url), k = 12, n = q.size + 8, c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = n * k;
      x.fillStyle = '#fff'; x.fillRect(0, 0, n * k, n * k); x.fillStyle = '#000'; for (var i = 0; i < q.size; i++) for (var j = 0; j < q.size; j++) if (q.get(i, j)) x.fillRect((i + 4) * k, (j + 4) * k, k, k);
      c.toBlob(function (b) {
        var f = null; try { f = new File([b], name + '.png', { type: 'image/png' }); } catch (e) { /* older browser */ }
        if (f && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f] }).catch(function () {}); return; }
        var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name + '.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      });
    });
  };
  TITLES.group = 'Group quiz';
  function groupItems(code) { var all = quizPool(); return String(code || '').split('-').map(function (k) { return all.filter(function (i) { return i.miss === X.gOf(k.split('.')[0]) + k.replace('.', '/'); })[0]; }).filter(Boolean); }
  VIEWS.group = function (code) { return page(crumb('#/exam', 'Timed exam') + head('Group quiz', code ? 'Everyone with this link gets the same questions. Compare scores at the end.' : 'Make a link and a QR code for 10 questions. Send the link, or let the room scan the code.') + '<div id="ex"></div>', 'narrow'); };
  AFTER.group = function (code) {
    var box = $('#ex'), items = groupItems(code);
    if (!items.length) {
      box.innerHTML = (code ? '<p>This link has no questions this version recognizes.</p>' : '') + '<p class="exset"><label>From <select id="gs"><option value="">All sections</option>' + READY.map(function (x) { return '<option value="' + x.id + '">' + esc(X.G(x.g).short + ': ' + title(x)) + '</option>'; }).join('') + '</select></label></p><p><button type="button" class="btn btn--solid" id="gm">Make a link and QR code</button></p><div id="gl" aria-live="polite"></div>';
      $('#gm').addEventListener('click', function () {
        var v = $('#gs').value, l = S.shuffle(X.quizItems(READY.filter(function (x) { return !v || x.id === v; }))).slice(0, 10); H.linkBox($('#gl'), H.groupHash(l), 'canmat-group-quiz');
      }); return;
    }
    var key = 'group/' + code; if (!EX || EX.key !== key) startExam(items, { key: key, exit: '<a class="btn btn--solid" href="#/group">New group quiz</a>' }); drawExam(box);
  };
};
