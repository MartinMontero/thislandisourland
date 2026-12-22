/* "Every winner": the full index of 2026 winners (governor, U.S. Senate, U.S. House, delegates).
   The data file is large, so it loads only when the section opens. Vanilla JS, no network calls
   beyond the site's own /js/data-results.js. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  var DATA_URL = '/js/data-results.js?v=20261221a';
  var loading = false, ready = false;
  var R = null;
  var F = { q: '', office: 'all', st: '', party: '', flip: false, isNew: false, speech: false };

  var OFFICE = { governor: 'Governor', senate: 'U.S. Senate', house: 'U.S. House', delegate: 'Delegate (non-voting)' };
  var PARTY = { D: 'Democrat', R: 'Republican', I: 'Independent' };
  var SPEECH = { video: 'Video of the speech', transcript: 'Transcript', 'written statement': 'Written statement', 'reported remarks': 'Remarks as reported in the news' };
  var VERIFY = {
    confirmed: ['verdict-confirmed', 'Official count read', 'The result was read on the state’s own results page.'],
    reported: ['verdict-unverified', 'Reported count', 'The result comes from news reports, AP figures, The Green Papers or Wikipedia, which cite the state count. The state’s own page could not be read.'],
    not_confirmed: ['verdict-false', 'Not confirmed', 'A key fact could not be established.']
  };
  var THEME = {};

  function seat(r) {
    if (r.o === 'house') return r.d === 'AL' ? 'At-large' : 'District ' + r.d;
    if (r.o === 'delegate') return 'Delegate';
    return OFFICE[r.o];
  }
  function pct(x) { return x == null ? '?' : (Math.round(x * 10) / 10).toFixed(1) + '%'; }
  function votes(x) { return x == null ? '' : x.toLocaleString('en-US'); }
  function prevParty(r) { var m = /\(([A-Z])\)\s*$/.exec(r.prev || ''); return m ? m[1] : null; }
  function changeTag(r) {
    if (r.ch === 'flip-to-D') return '<span class="tag border-paper-300 bg-paper-50 text-ink-700">Flipped to D</span>';
    if (r.ch === 'flip-to-R') return '<span class="tag border-paper-300 bg-paper-50 text-ink-700">Flipped to R</span>';
    if (r.ch === 'other') return '<span class="tag border-paper-300 bg-paper-50 text-ink-700">Changed hands (see note)</span>';
    return '';
  }
  function partyTag(p) { return '<span class="tag border-paper-300 bg-paper-50 text-ink-700" title="' + esc(PARTY[p] || p) + '">' + esc(p) + '</span>'; }
  function link(u, label) { return '<a href="' + esc(u) + '" target="_blank" rel="noopener">' + esc(label) + '</a>'; }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return u; } }
  function nameOf(r) { return r.n; }

  function matches(r) {
    if (F.office !== 'all' && r.o !== F.office) return false;
    if (F.st && r.st !== F.st) return false;
    if (F.party) { if (F.party === 'other' ? (r.p === 'D' || r.p === 'R') : r.p !== F.party) return false; }
    if (F.flip && r.ch === 'hold') return false;
    if (F.isNew && !r.nm) return false;
    if (F.speech && !r.sp) return false;
    if (F.q) {
      var hay = [r.n, r.prev, r.ru, R.states[r.st], r.st, seat(r), r.fit, r.sc,
        (r.pr || []).map(function (x) { return x.t; }).join(' '), (r.fi || []).map(function (x) { return x.t; }).join(' '),
        (r.th || []).map(function (t) { return THEME[t] ? THEME[t].short : t; }).join(' ')].join(' ').toLowerCase();
      return F.q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
    }
    return true;
  }

  function detail(r) {
    var v = VERIFY[r.v] || VERIFY.not_confirmed;
    var res = r.r || {};
    var out = [];
    out.push('<p class="text-sm text-ink-700"><span class="font-semibold text-ink">Result:</span> ' +
      '<span translate="no">' + esc(nameOf(r)) + '</span> ' + pct(res.w) + (res.wv ? ' (' + votes(res.wv) + ' votes)' : '') +
      (r.ru ? ', <span translate="no">' + esc(r.ru) + '</span> ' + pct(res.ru) + (res.rv ? ' (' + votes(res.rv) + ')' : '') : '') + '. ' +
      (res.s === 'certified' ? 'Certified count' : res.s === 'official' ? 'Official count (certification date not shown)' : 'Unofficial count') + (res.a ? ' as of ' + esc(res.a) : '') +
      (res.src ? ' · ' + link(res.src, host(res.src)) : '') + '</p>');
    if (r.prev) out.push('<p class="text-xs text-stone-700">Previously held by <span translate="no">' + esc(r.prev) + '</span>.' + (r.inc ? ' Re-elected.' : '') + '</p>');
    if (r.sc) out.push('<p class="text-xs text-stone-700"><span class="font-semibold">Special circumstances:</span> ' + esc(r.sc) + '</p>');
    if (r.prof) out.push('<p class="text-sm"><a href="#mosaic">Full profile in The cast →</a></p>');
    if (r.sp) {
      out.push('<div><p class="eyebrow mb-1">Victory speech or statement</p><p class="text-sm text-ink-700">' +
        esc(SPEECH[r.sp.k] || r.sp.k) + (r.sp.dt ? ', ' + esc(r.sp.dt) : '') + (r.sp.u ? ' · ' + link(r.sp.u, host(r.sp.u)) : '') + '</p>' +
        (r.sp.q ? '<blockquote class="text-sm text-ink-700 mt-1"><span class="italic">“<span translate="no">' + esc(r.sp.q) + '</span>”</span>' +
          (r.sp.qs ? ' <span class="text-xs text-stone-700">(' + link(r.sp.qs, host(r.sp.qs)) + ')</span>' : '') + '</blockquote>' : '') + '</div>');
    } else if (!r.prof) {
      out.push('<p class="text-xs text-stone-700">' + (r.sx ? 'We looked for a victory speech or statement and found none we could read.' : 'Not yet searched for a victory speech or statement.') + '</p>');
    }
    if (r.pr && r.pr.length) {
      out.push('<div><p class="eyebrow mb-1">What they propose</p><ul class="text-sm text-ink-700 space-y-1">' + r.pr.map(function (x) {
        return '<li class="flex gap-2"><span aria-hidden="true" class="text-verd">—</span><span>' + esc(x.t) + ' <span class="text-xs text-stone-700">(' + link(x.s, host(x.s)) + ')</span></span></li>';
      }).join('') + '</ul></div>');
    } else if (!r.prof) {
      out.push('<p class="text-xs text-stone-700">' + (r.sx ? 'We looked for specific proposals and found none we could source.' : 'Not yet searched for specific proposals.') + '</p>');
    }
    if (r.fit) out.push('<div><p class="eyebrow mb-1">How it fits the 2026 picture</p><p class="text-sm text-ink-700 leading-relaxed">' + esc(r.fit) + '</p></div>');
    if (r.fi && r.fi.length) out.push('<div><p class="eyebrow mb-1">Firsts, as reported</p><ul class="text-sm text-ink-700 space-y-1">' + r.fi.map(function (x) {
      return '<li>' + esc(x.t) + (x.s ? ' <span class="text-xs text-stone-700">(' + link(x.s, host(x.s)) + ')</span>' : '') + '</li>';
    }).join('') + '</ul></div>');
    if (r.th && r.th.length) out.push('<div class="flex flex-wrap gap-1">' + r.th.map(function (t) {
      return THEME[t] ? '<span class="tag border-paper-300 text-stone-700 bg-paper">' + esc(THEME[t].short) + '</span>' : '';
    }).join(' ') + '</div>');
    out.push('<p class="text-xs text-stone-700"><span class="' + v[0] + '">' + v[1] + '</span> ' + esc(v[2]) + '</p>');
    if (r.nt) out.push('<details class="text-xs text-stone-700"><summary class="cursor-pointer text-lapis">Research notes</summary><p class="mt-1 leading-relaxed">' + esc(r.nt) + '</p></details>');
    if (r.src && r.src.length) out.push('<details class="text-xs"><summary class="cursor-pointer text-lapis">Sources (' + r.src.length + ')</summary><ul class="mt-1 space-y-1">' +
      r.src.map(function (u) { return '<li>' + link(u, host(u)) + '</li>'; }).join('') + '</ul></details>');
    return out.join('');
  }

  function row(r) {
    var res = r.r || {};
    return '<details class="plate p-3" id="w-' + esc(r.id) + '"><summary class="cursor-pointer flex flex-wrap items-center gap-2">' +
      '<span class="eyebrow">' + esc(seat(r)) + '</span>' +
      '<span class="font-semibold text-ink" translate="no">' + esc(nameOf(r)) + '</span>' + partyTag(r.p) + changeTag(r) +
      (r.nm && !r.inc ? '<span class="tag border-paper-300 text-stone-700 bg-paper">New</span>' : '') +
      '<span class="ms-auto text-xs text-stone-700">' + pct(res.w) + (res.ru != null ? ' – ' + pct(res.ru) : '') + '</span></summary>' +
      '<div class="mt-3 space-y-3">' + detail(r) + '</div></details>';
  }

  function delegationLine(list) {
    var house = list.filter(function (r) { return r.o === 'house'; });
    if (!house.length) return '';
    var now = {}, before = {}, unknown = 0;
    house.forEach(function (r) {
      now[r.p] = (now[r.p] || 0) + 1;
      var pp = prevParty(r);
      if (pp) before[pp] = (before[pp] || 0) + 1; else unknown++;
    });
    var fmt = function (t) { return Object.keys(t).sort().map(function (k) { return t[k] + ' ' + k; }).join(', '); };
    var same = fmt(now) === fmt(before);
    return '<p class="text-xs text-stone-700">House delegation: <strong>' + esc(fmt(now)) + '</strong>' +
      (!same && !unknown ? ' (seats held by ' + esc(fmt(before)) + ' before the election; district lines may have changed)' : '') + '</p>';
  }

  function render() {
    var list = R.records.filter(matches);
    var box = $('#winners-list');
    $('#winners-count').textContent = list.length + ' of ' + R.records.length + ' races';
    if (!list.length) { box.innerHTML = '<div class="plate p-10 text-center"><p class="font-serif text-2xl mb-2">No races match.</p><p class="text-sm text-stone-700">Try a broader search or clear the filters.</p></div>'; return; }
    var byState = {};
    list.forEach(function (r) { (byState[r.st] = byState[r.st] || []).push(r); });
    var html = [];
    Object.keys(byState).sort(function (a, b) { return R.states[a].localeCompare(R.states[b]); }).forEach(function (st) {
      var rows = byState[st];
      var all = R.records.filter(function (r) { return r.st === st; });
      html.push('<section class="space-y-2" aria-labelledby="ws-' + esc(st) + '"><h2 id="ws-' + esc(st) + '" class="text-2xl mt-6">' + esc(R.states[st]) + '</h2>' +
        delegationLine(all) + rows.map(row).join('') + '</section>');
    });
    box.innerHTML = html.join('');
  }

  function summary() {
    var s = R.summary;
    var cell = function (big, label) { return '<div class="plate p-4"><p class="font-serif text-4xl leading-none mb-1">' + big + '</p><p class="text-xs text-stone-700">' + label + '</p></div>'; };
    $('#winners-summary').innerHTML =
      cell(esc((s.house.won.D || 0) + '–' + (s.house.won.R || 0)), 'House seats won, Democrats to Republicans. ' + s.house.flips.toD + ' seats flipped to Democrats, ' + s.house.flips.toR + ' to Republicans, and 2 more changed hands in unusual ways (see California 6 and 38).') +
      cell(esc((s.senate.won.D || 0) + '–' + (s.senate.won.R || 0)), 'Senate races won in 2026. ' + s.senate.flips.toD + ' seats flipped to Democrats and none to Republicans; the new Senate is 56 to 44.') +
      cell(esc((s.governor.won.D || 0) + '–' + (s.governor.won.R || 0)), 'Governor’s races won in 2026. ' + s.governor.flips.toD + ' flipped to Democrats and none to Republicans; Democrats will hold 30 governorships to 20.') +
      cell(esc(s.newMembers), 'Winners new to the House or Senate seat they won.');
    $('#winners-coverage').textContent = 'Coverage today: ' + s.certified + ' of ' + R.records.length + ' results are certified counts and ' + s.confirmed +
      ' were read on the state’s own results page; ' + s.withSpeech + ' winners have a victory speech or statement linked and ' + s.withProposals + ' have sourced proposals. Every winner was searched; an empty field means we found nothing we could read and source, not that none exists. Most re-elected House members post victory messages only on social media.';
  }

  function controls() {
    var sel = $('#winners-state');
    sel.innerHTML = '<option value="">All states and territories</option>' + Object.keys(R.states).filter(function (k) {
      return R.records.some(function (r) { return r.st === k; });
    }).sort(function (a, b) { return R.states[a].localeCompare(R.states[b]); }).map(function (k) {
      return '<option value="' + esc(k) + '">' + esc(R.states[k]) + '</option>';
    }).join('');
    sel.addEventListener('change', function () { F.st = sel.value; render(); });
    $('#winners-party').addEventListener('change', function (e) { F.party = e.target.value; render(); });
    var q = $('#winners-q'), t;
    q.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { F.q = q.value.trim(); render(); }, 150); });
    Array.prototype.forEach.call(document.querySelectorAll('[data-woffice]'), function (b) {
      b.addEventListener('click', function () {
        F.office = b.getAttribute('data-woffice');
        Array.prototype.forEach.call(document.querySelectorAll('[data-woffice]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        render();
      });
    });
    [['winners-flip', 'flip'], ['winners-new', 'isNew'], ['winners-speech', 'speech']].forEach(function (p) {
      var b = $('#' + p[0]);
      b.addEventListener('click', function () { F[p[1]] = !F[p[1]]; b.setAttribute('aria-pressed', String(F[p[1]])); render(); });
    });
    $('#winners-reset').addEventListener('click', function () {
      F = { q: '', office: 'all', st: '', party: '', flip: false, isNew: false, speech: false };
      q.value = ''; sel.value = ''; $('#winners-party').value = '';
      Array.prototype.forEach.call(document.querySelectorAll('[data-woffice]'), function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-woffice') === 'all')); });
      ['winners-flip', 'winners-new', 'winners-speech'].forEach(function (id) { $('#' + id).setAttribute('aria-pressed', 'false'); });
      render();
    });
  }

  function openFromHash() {
    var parts = location.hash.slice(1).split('/');
    if (parts[0] !== 'winners' || !parts[1]) return;
    var el = document.getElementById('w-' + parts[1]);
    if (el) { el.open = true; el.scrollIntoView({ block: 'start' }); var s = el.querySelector('summary'); if (s) s.focus({ preventScroll: true }); }
  }

  function start() {
    if (ready) { openFromHash(); return; }
    if (loading) return;
    loading = true;
    $('#winners-count').textContent = 'Loading every race…';
    var s = document.createElement('script');
    s.src = DATA_URL;
    s.onload = function () {
      R = window.MOSAIC && window.MOSAIC.results;
      if (!R) { $('#winners-count').textContent = 'The list could not be loaded. Reload the page to try again.'; return; }
      (window.MOSAIC.themes || []).forEach(function (t) { THEME[t.id] = t; });
      ready = true; summary(); controls(); render(); openFromHash();
    };
    s.onerror = function () { loading = false; $('#winners-count').textContent = 'The list could not be loaded. Reload the page to try again.'; };
    document.body.appendChild(s);
  }

  function check() { if ((location.hash || '').indexOf('#winners') === 0) start(); }
  window.addEventListener('hashchange', check);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check); else check();
})();
