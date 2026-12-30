// Registered now (before saa-kit.js loads) so this page's own gate message runs before the kit's Next lock.
document.addEventListener('click', function (e) { if (window.__mc2Gate) { window.__mc2Gate(e); } }, true);

// Cold Task One: 12 slides. A gated cold task, so this page never coaches, hints or marks anything
// right or wrong. It only hands out the task and sources, records the learner's own evidence and
// checks that boxes are filled. Work is kept in this tab (sessionStorage) so a reload loses nothing.
document.addEventListener('DOMContentLoaded', function () {
  var KEY = 'aai_lab301_v1';
  var PLAN_MIN = 80; // 90 minutes less the 10 minute setup
  var FLAG_MSG = 'Remove the private detail first. Use no real names, phone or ID numbers, or email.';

  function blank() {
    return { arena: '', code: '', task: '', startedAt: 0, endedAt: 0, notes: '', rounds: [{ prompt: '', answer: '', saved: false }], checks: [{ what: '', where: '', found: '' }, { what: '', where: '', found: '' }], final: '', dec: '', why: '', same: '', changed: '', learned: '', page: 0, downloaded: false };
  }
  var state = blank();
  try { var old = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (old && typeof old === 'object') { for (var k in old) { if (k in state) { state[k] = old[k]; } } } } catch (e) { /* storage unavailable */ }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage unavailable */ } }

  function $(id) { return document.getElementById(id); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function words(s) { return (s || '').split(/\s+/).filter(function (w) { return /[\w₹]/.test(w); }).length; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function looksPrivate(s) {
    s = s || '';
    return /(^|\D)[6-9]\d{4}[\s-]?\d{5}(\D|$)/.test(s) || /(^|\D)\d{4}\s?\d{4}\s?\d{4}(\D|$)/.test(s) || /\d{9,}/.test(s) || /\S@\S+\.\w/.test(s) || /\b(password|passcode|otp|aadhaar|aadhar)\s*(is|:|=|no\.?)/i.test(s);
  }
  function task() { return state.task ? COLD.tasks[state.task] : null; }
  function minutes() { if (!state.startedAt) { return 0; } return Math.max(0, Math.round(((state.endedAt || Date.now()) - state.startedAt) / 60000)); }
  function stamp(ms) { if (!ms) { return '-'; } var d = new Date(ms); try { return d.toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }); } catch (e) { return d.toString(); } }

  // ---------- task and sources ----------
  function taskHtml() {
    var t = task(); if (!t) { return '<p class="mc2-none">Open your task first.</p>'; }
    return '<div class="ct-record"><span class="ct-code">' + t.code + ' · ' + esc(t.lane) + '</span><h3>' + esc(t.title) + '</h3><p>' + esc(t.role) + '</p><p><b>' + esc(t.ask) + '</b></p></div>' +
      '<div class="ct-sources">' + t.sources.map(function (s) {
        return '<article class="ct-source"><h4>' + esc(s.name) + '</h4><ul>' + s.lines.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul></article>';
      }).join('') + '</div>';
  }
  var modal = $('ct-modal'), opener = null;
  function openModal(btn) { opener = btn; $('ct-modal-body').innerHTML = taskHtml(); modal.hidden = false; $('ct-close').focus(); }
  function closeModal() { modal.hidden = true; if (opener) { opener.focus(); } }
  $('ct-close').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) { closeModal(); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) { closeModal(); } });

  // ---------- toolbar on the working slides ----------
  function timeText() { return state.startedAt ? minutes() + ' of ' + PLAN_MIN + ' min used' : ''; }
  $$('[data-tools]').forEach(function (box) {
    box.innerHTML = (box.getAttribute('data-tools') === 'noopen' ? '' : '<button type="button" class="saa-btn-secondary" data-open>Task and sources</button>') +
      '<a class="saa-btn-secondary" href="card.html" target="_blank" rel="noopener">Transfer Card</a>' +
      '<span class="ct-time" data-time></span>' +
      '<button type="button" class="mc2-link" data-finish>Out of time? Go to download</button>';
  });
  function showTime() { $$('[data-time]').forEach(function (s) { s.textContent = timeText(); }); }
  setInterval(showTime, 15000);
  document.addEventListener('click', function (e) {
    var o = e.target.closest && e.target.closest('[data-open]'); if (o) { openModal(o); return; }
    if (e.target.closest && e.target.closest('[data-finish]')) { showPage(10); }
  });

  // ---------- slide deck ----------
  var pages = $$('.page');
  var backBtn = $('deck-back'), nextBtn = $('deck-next'), restartBtn = $('deck-restart');
  var dotsWrap = $('deck-dots'), count = $('deck-count');
  var total = pages.length, current = 0;
  pages.forEach(function () { var d = document.createElement('span'); d.className = 'progress-dot'; dotsWrap.appendChild(d); });
  var dots = dotsWrap.querySelectorAll('.progress-dot');

  function showPage(i) {
    current = Math.max(0, Math.min(total - 1, i));
    pages.forEach(function (p, n) { p.hidden = n !== current; p.classList.toggle('active', n === current); });
    dots.forEach(function (d, n) { d.classList.toggle('done', n < current); d.classList.toggle('active', n === current); });
    count.textContent = (current + 1) + ' / ' + total;
    backBtn.classList.toggle('is-hidden', current === 0);
    backBtn.disabled = current === 0;
    var last = current === total - 1;
    nextBtn.hidden = last; restartBtn.hidden = !last;
    pages[current].scrollTop = 0;
    state.page = current; save();
    onShow(current);
    refreshGates();
  }
  backBtn.addEventListener('click', function () { showPage(current - 1); });
  nextBtn.addEventListener('click', function () { showPage(current + 1); });
  restartBtn.addEventListener('click', function () {
    if (!state.downloaded && !window.confirm('You have not downloaded your file. Start over and lose your work?')) { return; }
    try { sessionStorage.removeItem(KEY); } catch (e) { /* storage unavailable */ }
    window.__mc2Leaving = true; location.reload();
  });
  function onShow(i) {
    showTime();
    if (i === 2) { renderOpen(); }
    if (i === 3) { $('ct-task').innerHTML = taskHtml(); }
    if (i === 5) { renderRounds(); }
    if (i === 6) { renderChecks(); }
    if (i === 8) { pressed($('ct-dec'), 'dec', state.dec); }
    if (i === 10) { renderEvidence(); }
    if (i === 11) { $('ct-done-task').textContent = task() ? task().code + ': ' + task().title : 'No task opened'; }
  }

  // ---------- slide 3: open the task (once) ----------
  function pressed(group, attr, v) {
    $$('[data-' + attr + ']', group).forEach(function (b) {
      var on = b.getAttribute('data-' + attr) === v;
      b.classList.toggle('selected', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function renderOpen() {
    pressed($('ct-arena'), 'arena', state.arena);
    var done = !!state.task;
    $$('[data-arena]', $('ct-arena')).forEach(function (b) { b.disabled = done; });
    $('ct-code').readOnly = done; $('ct-open').disabled = done;
    $('ct-openmsg').textContent = done ? 'Your task is ' + task().code + '. Tap Next to read it.' : '';
  }
  $('ct-arena').addEventListener('click', function (e) {
    var b = e.target.closest('[data-arena]'); if (!b || b.disabled) { return; }
    state.arena = b.getAttribute('data-arena'); pressed($('ct-arena'), 'arena', state.arena); save();
  });
  $('ct-open').addEventListener('click', function () {
    if (state.task) { return; }
    if (!state.arena || !state.code.trim() || looksPrivate(state.code)) { $('ct-openmsg').textContent = 'Pick your arena and type your code first.'; return; }
    var pool = COLD.assign[state.arena];
    state.task = pool[Math.floor(Math.random() * pool.length)];
    state.startedAt = Date.now(); save(); renderOpen(); refreshGates();
  });

  // ---------- slide 6: AI rounds ----------
  var roundBox = $('ct-rounds');
  function renderRounds() {
    var h = state.rounds.map(function (r, i) {
      return '<div class="ct-round"><h3>AI round ' + (i + 1) + (r.saved ? ' <span class="ct-tag">Saved draft, not from an AI tool</span>' : '') + '</h3>' +
        '<label class="nb-f">What I typed<textarea class="nb-in mc2-t" rows="3" data-round="' + i + '" data-f="prompt">' + esc(r.prompt) + '</textarea></label>' +
        '<label class="nb-f">What came back, as given<textarea class="nb-in mc2-t" rows="5" data-round="' + i + '" data-f="answer"' + (r.saved ? ' readonly' : '') + '>' + esc(r.answer) + '</textarea></label></div>';
    }).join('');
    var used = state.rounds.some(function (r) { return r.saved; });
    h += '<div class="nb-tools">' + (state.rounds.length < 4 ? '<button type="button" class="saa-btn-secondary" data-more>Add another round</button>' : '') +
      (used || !state.task ? '' : '<button type="button" class="mc2-link" data-saved>No AI tool or no internet? Show the saved draft</button>') + '</div>';
    roundBox.innerHTML = h;
    $$('.mc2-t', roundBox).forEach(updateFlags);
  }
  roundBox.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) { return; }
    if (b.hasAttribute('data-more')) { state.rounds.push({ prompt: '', answer: '', saved: false }); }
    else if (b.hasAttribute('data-saved')) {
      var r = state.rounds[state.rounds.length - 1];
      if (r.answer.trim()) { r = { prompt: '', answer: '', saved: false }; state.rounds.push(r); }
      r.answer = task().draft; r.saved = true;
    } else { return; }
    save(); renderRounds(); refreshGates();
  });

  // ---------- slide 7: checks ----------
  var checkBox = $('ct-checks');
  function renderChecks() {
    var h = state.checks.map(function (c, i) {
      return '<div class="ct-round"><h3>Check ' + (i + 1) + '</h3>' +
        '<label class="nb-f">What I checked<input type="text" class="nb-in mc2-t" maxlength="160" data-check="' + i + '" data-f="what" value="' + esc(c.what) + '"></label>' +
        '<label class="nb-f">What I checked it with<input type="text" class="nb-in mc2-t" maxlength="160" data-check="' + i + '" data-f="where" value="' + esc(c.where) + '"></label>' +
        '<label class="nb-f">What I found and did<input type="text" class="nb-in mc2-t" maxlength="220" data-check="' + i + '" data-f="found" value="' + esc(c.found) + '"></label></div>';
    }).join('');
    h += '<div class="nb-tools">' + (state.checks.length < 10 ? '<button type="button" class="saa-btn-secondary" data-morec>Add a check</button>' : '') + '</div>';
    checkBox.innerHTML = h;
    $$('.mc2-t', checkBox).forEach(updateFlags);
  }
  checkBox.addEventListener('click', function (e) {
    if (e.target.closest('[data-morec]')) { state.checks.push({ what: '', where: '', found: '' }); save(); renderChecks(); refreshGates(); }
  });

  // ---------- typing ----------
  $('ct-dec').addEventListener('click', function (e) {
    var b = e.target.closest('[data-dec]'); if (!b) { return; }
    state.dec = b.getAttribute('data-dec'); pressed($('ct-dec'), 'dec', state.dec); save(); refreshGates();
  });
  $$('[data-k]').forEach(function (el) { el.value = state[el.getAttribute('data-k')] || ''; });
  document.addEventListener('input', function (e) {
    var t = e.target; if (!t.getAttribute) { return; }
    var k = t.getAttribute('data-k'), f = t.getAttribute('data-f');
    if (k) { state[k] = t.value; }
    else if (t.hasAttribute('data-round')) { state.rounds[+t.getAttribute('data-round')][f] = t.value; }
    else if (t.hasAttribute('data-check')) { state.checks[+t.getAttribute('data-check')][f] = t.value; }
    else { return; }
    state.downloaded = false; save(); updateFlags(t); refreshGates();
  });

  // ---------- evidence ----------
  function roundDone(r) { return words(r.answer) >= 5 && (r.saved || words(r.prompt) >= 3); }
  function checkDone(c) { return words(c.what) >= 1 && words(c.where) >= 1 && words(c.found) >= 1; }
  function doneRows() {
    return [
      ['Task opened', task() ? task().code + ': ' + task().title : 'Not opened', !!state.task],
      ['Notes', 'Written before using AI', words(state.notes) >= 5],
      ['AI use', state.rounds.some(function (r) { return r.saved; }) ? 'Saved draft used' : 'What you typed and what came back', state.rounds.some(roundDone)],
      ['Checks', state.checks.filter(checkDone).length + ' check(s) recorded', state.checks.some(checkDone)],
      ['Final output', words(state.final) + ' words', words(state.final) >= 8],
      ['Decision', state.dec || 'No decision yet', !!state.dec && words(state.why) >= 4],
      ['Reflection', 'Three short answers', words(state.same) >= 3 && words(state.changed) >= 3 && words(state.learned) >= 3]
    ];
  }
  function renderEvidence() {
    $('ct-ev').innerHTML = doneRows().map(function (r) {
      return '<li class="' + (r[2] ? 'ok' : 'todo') + '"><span class="mc2-ev-s">' + (r[2] ? 'Filled' : 'Empty') + '</span><span><b>' + r[0] + '</b><small>' + esc(r[1]) + '</small></span></li>';
    }).join('');
  }
  function fileText() {
    var t = task(), L = ['COLD TASK ONE: EVIDENCE', 'AAI-E-MC2-S03-LAB01 | PC 4.1 to 4.5',
      'Learner code: ' + (state.code || '-'), 'Arena practised: ' + (state.arena || '-'), 'Task given: ' + (t ? t.code + ' ' + t.title + ' (' + t.lane + ')' : '-'),
      'Opened: ' + stamp(state.startedAt), 'Downloaded: ' + stamp(state.endedAt), 'Minutes from opening to download: ' + minutes(), ''];
    if (t) {
      L.push('TASK RECORD', t.role, t.ask, '', 'SOURCES GIVEN');
      t.sources.forEach(function (s) { L.push('[' + s.name + ']'); s.lines.forEach(function (l) { L.push('  ' + l); }); });
      L.push('');
    }
    L.push('1. NOTES BEFORE USING AI', state.notes || '(empty)', '', '2. AI USE');
    state.rounds.forEach(function (r, i) {
      L.push('Round ' + (i + 1) + (r.saved ? ' (SAVED DRAFT from the page, not from an AI tool)' : ''), 'Typed: ' + (r.prompt || '(empty)'), 'Came back:', r.answer || '(empty)', '');
    });
    L.push('3. CHECKS');
    var cs = state.checks.filter(function (c) { return c.what || c.where || c.found; });
    if (!cs.length) { L.push('(empty)'); }
    cs.forEach(function (c, i) { L.push((i + 1) + '. Checked: ' + (c.what || '-'), '   With: ' + (c.where || '-'), '   Found and did: ' + (c.found || '-')); });
    L.push('', '4. FINAL OUTPUT', state.final || '(empty)', '', '5. DECISION', 'Decision: ' + (state.dec || '-'), 'Reasons and next step: ' + (state.why || '-'), '',
      '6. REFLECTION', 'Stayed the same: ' + (state.same || '-'), 'Changed, and why: ' + (state.changed || '-'), 'Had to find out first: ' + (state.learned || '-'), '',
      'ASSESSOR: MANDATORY GATES (all must be met)',
      '[ ] G1 Worked without help on the task', '[ ] G2 No private or confidential details typed into the AI tool', '[ ] G3 Method suits this task', '[ ] G4 Checked against the task sources', '[ ] G5 Final output has no error that would mislead or cause loss', '[ ] G6 Decision with reasons that can be followed', '',
      'Result: [ ] Meets the task   [ ] Not yet', 'Assessor code and date: ');
    return L.join('\r\n');
  }
  function download() {
    state.endedAt = Date.now();
    var blob = new Blob(['﻿' + fileText()], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'cold-task-one-' + (state.code.replace(/[^\w-]/g, '') || 'evidence') + '.txt';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    state.downloaded = true; save(); showTime();
    var fb = $('ct-ev-fb'); fb.className = 'mc2-fb saa-k-why ok'; fb.textContent = 'Your file is downloaded. Give it to your facilitator.';
  }
  function copy(btn) {
    var text = fileText();
    function fallback() {
      var t = document.createElement('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { /* clipboard unavailable */ }
      document.body.removeChild(t); say(ok);
    }
    function say(ok) { btn.textContent = ok ? 'Copied' : 'Could not copy. Use Download.'; setTimeout(function () { btn.textContent = 'Copy as text'; }, 2000); }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(function () { say(true); }, fallback); } else { fallback(); }
  }
  $('ct-download').addEventListener('click', download);
  $('ct-download-2').addEventListener('click', download);
  $('ct-copy').addEventListener('click', function () { copy($('ct-copy')); });
  window.__ct = { state: state, fileText: fileText };

  // ---------- private-detail check on every free-text field ----------
  function updateFlags(target) {
    if (!target || !target.classList || !target.classList.contains('mc2-t')) { return; }
    var bad = !target.readOnly && looksPrivate(target.value);
    target.classList.toggle('is-flag', bad);
    if (bad) { target.setAttribute('aria-invalid', 'true'); } else { target.removeAttribute('aria-invalid'); }
    var page = target.closest('.page'); if (!page) { return; }
    var line = page.querySelector('.mc2-flagline');
    var any = !!page.querySelector('.mc2-t.is-flag');
    if (any && !line) {
      line = document.createElement('p'); line.className = 'mc2-flagline saa-k-why bad'; line.setAttribute('aria-live', 'polite');
      line.textContent = FLAG_MSG; (target.closest('.mc2-fields, #ct-rounds, #ct-checks') || page).appendChild(line);
    } else if (!any && line) { line.parentNode.removeChild(line); }
  }

  // ---------- gates: boxes filled, never right or wrong ----------
  var gates = $$('.ga-gate');
  function gateOk(g) {
    var kind = g.getAttribute('data-gate'), page = g.closest('.page');
    if (page.querySelector('.mc2-t.is-flag')) { return false; }
    var row = { open: 0, notes: 1, ai: 2, checks: 3, final: 4, decision: 5, reflect: 6 }[kind];
    return doneRows()[row][2];
  }
  function refreshGates() {
    gates.forEach(function (g) {
      var d = gateOk(g);
      if (d !== g.classList.contains('is-done')) {
        g.classList.toggle('is-done', d);
        if (d) { g.removeAttribute('data-saa-locked'); g.textContent = ''; try { g.dispatchEvent(new CustomEvent('saa:done', { bubbles: true })); } catch (e) {} }
        else { g.setAttribute('data-saa-locked', ''); }
      }
    });
  }
  document.addEventListener('click', function () { setTimeout(refreshGates, 0); });
  window.__mc2Gate = function (e) {
    if (!(e.target.closest && e.target.closest('#deck-next'))) { return; }
    refreshGates();
    var g = gates.filter(function (x) { return !x.classList.contains('is-done') && x.offsetParent !== null; })[0];
    if (!g) { return; }
    e.preventDefault(); e.stopImmediatePropagation();
    g.textContent = g.closest('.page').querySelector('.mc2-t.is-flag') ? FLAG_MSG : g.getAttribute('data-msg');
    g.classList.remove('ga-shake'); void g.offsetWidth; g.classList.add('ga-shake');
    try { g.scrollIntoView({ block: 'nearest' }); } catch (x) {}
  };

  // closing the tab loses the work: ask first
  window.addEventListener('beforeunload', function (e) {
    if (window.__mc2Leaving) { return; }
    if (state.task && !state.downloaded) { e.preventDefault(); e.returnValue = ''; }
  });

  showPage(state.page || 0);
});

// start screen: the picture above the title (the overlay is built by the layer)
document.addEventListener('DOMContentLoaded', function () {
  setTimeout(function () {
    var mid = document.querySelector('#saa-start .saa-mid');
    if (!mid || mid.querySelector('.mc2-start-hero')) { return; }
    var img = document.createElement('img');
    img.className = 'ga5-start-hero mc2-start-hero';
    img.src = 'assets/hero-cold-task.svg';
    img.alt = 'A new task, your own method, and a decision you can show.';
    mid.insertBefore(img, mid.firstChild);
  }, 0);
});
