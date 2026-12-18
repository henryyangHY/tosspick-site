/* Tosspick support page: interactive swipe demo.
   Shared by the English and Chinese support pages. Self-contained, no external requests.
   Preview states for screenshots: ?pd=drag-left | drag-right | drag-up | drag-upright | compare | picked | finish
   Multi-keep preview state: ?pd=picked&keep=0,2&star=2 (indices are 0-based photo positions). */

(function () {
  'use strict';

  var root = document.querySelector('[data-pd-demo]');
  if (!root) return;

  var LANG = root.getAttribute('data-lang') === 'zh' ? 'zh' : 'en';

  var COPY = {
    en: {
      demoLabel: 'Tosspick interactive demo',
      practiceTag: 'Practice card · No real photos',
      maybe: 'Undecided',
      steps: [
        { dir: 'left', art: 4, title: 'Swipe left to delete', sub: 'Drag the card left, or use the Delete button.', wrong: 'This card wants a swipe left. Try again.', guide: '← Delete', toast: 'Delete', toastSub: 'Deleted in one batch at the end, after you confirm.' },
        { dir: 'right', art: 6, title: 'Swipe right to keep', sub: 'Drag the card right, or use the Keep button.', wrong: 'This card wants a swipe right. Try again.', guide: 'Keep →', toast: 'Keep', toastSub: 'Stays in your library.' },
        { dir: 'up', art: 5, title: 'Swipe up for Undecided', sub: 'Drag the card up, or use the Undecided button.', wrong: 'This card wants a swipe up. Try again.', guide: '↑ Undecided', toast: 'Undecided', toastSub: 'Set aside. Compare it side by side later.' },
        { dir: 'upright', art: 7, title: 'Swipe up-right to favorite', sub: 'Drag the card up and right, or use Favorite.', wrong: 'This card wants a swipe up-right. Try again.', guide: '↗ Favorite', toast: 'Keep and Favorite', toastSub: 'Also marked as a Favorite in the Photos app.' }
      ],
      actions: { left: '← Delete', right: 'Keep →', up: '↑ Undecided', upright: '↗ Favorite' },
      btnLabels: { left: 'Swipe left to delete', right: 'Swipe right to keep', up: 'Swipe up for Undecided', upright: 'Swipe up-right to keep and favorite' },
      compareTitle: 'Compare · 4 photos',
      compareSub: 'Mark the photos you want to keep. You can keep more than one.',
      compareSubPicked: function (k, d) {
        return 'Keeping ' + k + ', ' + d + (d === 1 ? ' goes' : ' go') + ' to Pending Delete.';
      },
      keep: 'Keep',
      favorite: 'Favorite',
      pendingDelete: 'Pending Delete',
      keepPhoto: function (letter) { return 'Keep photo ' + letter; },
      starPhoto: function (letter) { return 'Favorite photo ' + letter; },
      doneIdle: 'Pick at least 1 to keep',
      done: function (k, d) { return 'Done: Keep ' + k + ', Delete ' + d; },
      finishTitle: "That's it.",
      finishBody: 'Open Tosspick and start sorting.',
      finishNote: 'Unmarked photos go to Pending Delete. iOS asks again before deleting.',
      restart: 'Try again',
      hintPractice: 'Drag the card, or use the buttons.',
      hintKeys: 'Keyboard: ← → ↑, and Shift+↑ for Favorite.',
      hintCompare: 'Tap a photo to keep it, or ★ to keep and Favorite it. You can keep more than one.',
      hintCompareKeys: 'Keyboard: Tab to a photo or its ★, then Space or Enter.',
      hintFinish: 'Tap “Try again” in the phone to replay.',
      buttonsLabel: 'Swipe buttons'
    },
    zh: {
      demoLabel: 'Tosspick 挑剔互動示範',
      practiceTag: '練習卡 · 不會動到相簿',
      maybe: '待挑選',
      steps: [
        { dir: 'left', art: 4, title: '往左滑：刪除', sub: '把卡片往左拖，或按下面的「刪除」按鈕。', wrong: '這次要往左滑喔，再試一次。', guide: '← 刪除', toast: '刪除', toastSub: '最後一起確認，確認前都還不會刪。' },
        { dir: 'right', art: 6, title: '往右滑：留下', sub: '把卡片往右拖，或按下面的「留下」按鈕。', wrong: '這次要往右滑喔，再試一次。', guide: '留下 →', toast: '留下', toastSub: '留在圖庫裡。' },
        { dir: 'up', art: 5, title: '往上滑：放進待挑選', sub: '把卡片往上拖，或按下面的「待挑選」按鈕。', wrong: '這次要往上滑喔，再試一次。', guide: '↑ 待挑選', toast: '待挑選', toastSub: '先放著，之後再並排比較。' },
        { dir: 'upright', art: 7, title: '往右上滑：加星號', sub: '把卡片往右上斜著拖，或按下面的「加星號」按鈕。', wrong: '這次要往右上滑喔，再試一次。', guide: '↗ 加星號', toast: '留下並加入喜好', toastSub: '在「照片」App 裡也會標成「喜好項目」。' }
      ],
      actions: { left: '← 刪除', right: '留下 →', up: '↑ 待挑選', upright: '↗ 加星號' },
      btnLabels: { left: '左滑：刪除', right: '右滑：留下', up: '上滑：放進待挑選', upright: '右上滑：加星號' },
      compareTitle: '比較 · 4 張',
      compareSub: '標出想留下的照片，可以留好幾張。',
      compareSubPicked: function (k, d) { return '留下 ' + k + ' 張，' + d + ' 張進待刪除。'; },
      keep: '留下',
      favorite: '加星號',
      pendingDelete: '待刪除',
      keepPhoto: function (letter) { return '留下照片 ' + letter; },
      starPhoto: function (letter) { return '加星號照片 ' + letter; },
      doneIdle: '先標一張要留下的',
      done: function (k, d) { return '完成：留 ' + k + ' 張、刪 ' + d + ' 張'; },
      finishTitle: '就這樣。',
      finishBody: '打開 Tosspick 挑剔開始整理吧。',
      finishNote: '沒標的照片進待刪除，刪除前 iOS 會再問你一次。',
      restart: '再試一次',
      hintPractice: '直接拖曳卡片，或用下面的按鈕。',
      hintKeys: '鍵盤：← → ↑，Shift+↑ 是加星號。',
      hintCompare: '點照片標成留下，點 ★ 加星號。可以留好幾張。',
      hintCompareKeys: '鍵盤：Tab 選到照片或 ★，按 Space 或 Enter 切換。',
      hintFinish: '點手機裡的「再試一次」就能重來。',
      buttonsLabel: '滑動按鈕'
    }
  };

  var C = COPY[LANG];

  // ---------------------------------------------------------------- art
  // SVG seascapes adapted from the stack-p1 prototype. Inline SVG keeps the site request-free.

  var PALETTES = [
    // Burst: four near-identical sunset coves, used for Compare.
    ['#e79379', '#ffe3b2', '#986869', '#ffd580', 195, 205, 190],
    ['#e58f75', '#ffe0ae', '#946567', '#ffd37a', 202, 208, 212],
    ['#ea977d', '#ffe5b8', '#9b6b6c', '#ffd886', 188, 202, 168],
    ['#e08a72', '#fedeaa', '#8f6265', '#ffcf74', 209, 211, 228],
    // Varied seascapes, used for the practice cards.
    ['#7199be', '#fee5c0', '#376882', '#f7dbb1', 142, 195, 130],
    ['#406879', '#e2dfa4', '#497e76', '#fff1ab', 290, 215, 275],
    ['#9d9dcc', '#fbbda0', '#656699', '#ffca81', 160, 185, 240],
    ['#84b7cb', '#fff1cc', '#387e97', '#fff2d2', 310, 200, 118],
    ['#2d385e', '#dd826a', '#3c4265', '#f8bd84', 230, 240, 205]
  ];

  var artCache = {};

  function art(n) {
    if (artCache[n]) return artCache[n];
    var p = PALETTES[n % PALETTES.length];
    var sky = p[0], low = p[1], sea = p[2], sun = p[3], sx = p[4], sy = p[5], boat = p[6];
    var r = 37 + (n < 4 ? 1 : n);
    function rand() {
      r = (r * 16807) % 2147483647;
      return r / 2147483647;
    }
    var lines = '';
    var i;
    for (i = 0; i < 140; i++) {
      var a = rand() * 480;
      var b = 364 + rand() * 290;
      lines += '<path d="M' + a.toFixed(1) + ' ' + b.toFixed(1) + 'h' + (rand() * 36 + 2).toFixed(1) +
        '" stroke="' + (Math.abs(a - sx) < rand() * 90 ? sun : '#fffbda') +
        '" stroke-width="' + (1 + rand() * 2.8).toFixed(1) +
        '" opacity="' + (0.1 + rand() * 0.42).toFixed(2) + '"/>';
    }
    var hills = '';
    var hillSeed = n < 4 ? 1 : n;
    for (i = 0; i < 4; i++) {
      var pts = '0,360 ';
      for (var k = 0; k <= 50; k++) {
        pts += (k * 10) + ',' + (332 + i * 10 - (48 - i * 7) * (1.3 + Math.sin(k * 0.11 + hillSeed + i * 2)) + rand() * 4).toFixed(1) + ' ';
      }
      hills += '<polygon points="' + pts + '500,370 0,370" fill="' + sea + '" opacity="' + (0.18 + 0.2 * i).toFixed(2) + '"/>';
    }
    var boatY = 430 + (n < 4 ? (n % 2) * 8 : (n % 3) * 26);
    var birdsX = n < 4 ? 76 + n * 14 : (n % 2 ? 305 : 64);
    var gid = 'pddemo-sky-' + n;
    var svg = '<svg viewBox="0 0 480 650" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="' + gid + '" x2="0" y2="1"><stop stop-color="' + sky + '"/><stop offset=".56" stop-color="' + low + '"/><stop offset="1" stop-color="' + sea + '"/></linearGradient></defs>' +
      '<rect width="480" height="650" fill="url(#' + gid + ')"/>' +
      '<circle cx="' + sx + '" cy="' + sy + '" r="54" fill="' + sun + '"/>' +
      hills +
      '<rect y="362" width="480" height="290" fill="' + sea + '" opacity=".72"/>' +
      lines +
      '<g transform="translate(' + boat + ' ' + boatY + ')"><path d="M-41 0H38L24 10H-30Z" fill="#232d35"/><path d="M0 -94V-5H-32Z" fill="#fff3d9"/><path d="M4 -77L29 -6H4Z" fill="#ed8258"/><path d="M-34 13h72m-56 6h29" stroke="#fff" opacity=".6"/></g>' +
      '<path d="M0 651V567L42 559L88 572L125 570L176 590L245 605L296 635L345 651" fill="#152e37"/>' +
      '<path d="M0 612L117 611L203 643L256 651H0Z" fill="#0a1f2a"/>' +
      '<g transform="translate(' + birdsX + ' 126)" stroke="#253641" fill="none" stroke-width="2.5"><path d="M0 0q12 -4 19 5q5 -10 20 -12M33 17q7 -2 12 3q4 -7 11 -7M64 -15q7 -3 12 2q4 -6 10 -7"/></g>' +
      '</svg>';
    artCache[n] = svg;
    return svg;
  }

  // ---------------------------------------------------------------- helpers

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  var PHONE_OUTER_W = 316;
  var PHONE_OUTER_H = 576;
  var COMMIT = 54;
  var GESTURES = ['left', 'right', 'up', 'upright'];
  var LETTERS = ['A', 'B', 'C', 'D'];
  var STATUS_ICONS = '<svg width="46" height="11" viewBox="0 0 64 15" fill="#111" aria-hidden="true" focusable="false"><path d="M1 12V9h3v3zm5 0V7h3v5zm5 0V5h3v7zm5 0V3h3v9zM23 5q7-7 15 0l-7.5 8Z"/><rect x="42" y="3" width="19" height="10" rx="3" fill="none" stroke="#111"/><rect x="43.5" y="4.5" width="16" height="7" rx="2"/><path d="M62 6h2v4h-2z"/></svg>';
  var EXIT_TARGETS = {
    left: 'translate(-330px, 26px) rotate(-14deg)',
    right: 'translate(330px, 26px) rotate(14deg)',
    up: 'translate(0px, -370px) scale(0.25)',
    upright: 'translate(270px, -340px) scale(0.3) rotate(12deg)'
  };

  var state = { step: 0, marks: [null, null, null, null], maybe: 0, busy: false };
  var runToken = 0;
  var viewScale = 1;

  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function reducedMotion() {
    return !!(motionQuery && motionQuery.matches);
  }

  // ---------------------------------------------------------------- build DOM

  root.classList.add('pd-demo');
  root.setAttribute('role', 'group');
  root.setAttribute('aria-label', C.demoLabel);
  root.innerHTML =
    '<div class="pd-holder">' +
      '<div class="pd-phone">' +
        '<div class="pd-screen">' +
          '<div class="pd-status" aria-hidden="true"><span>9:41</span><span class="pd-island"></span>' + STATUS_ICONS + '</div>' +
          '<div class="pd-viewport"></div>' +
          '<div class="pd-home" aria-hidden="true"></div>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div class="pd-side">' +
      '<p class="pd-hint"></p>' +
      '<div class="pd-controls" role="group"></div>' +
      '<p class="pd-keys"></p>' +
    '</div>' +
    '<p class="pd-sr" role="status" aria-live="polite"></p>';

  var holder = root.querySelector('.pd-holder');
  var phone = root.querySelector('.pd-phone');
  var viewport = root.querySelector('.pd-viewport');
  var hintEl = root.querySelector('.pd-hint');
  var controlsEl = root.querySelector('.pd-controls');
  var keysEl = root.querySelector('.pd-keys');
  var liveEl = root.querySelector('.pd-sr');

  controlsEl.setAttribute('aria-label', C.buttonsLabel);
  controlsEl.innerHTML = GESTURES.map(function (g) {
    return '<button type="button" class="pd-btn" data-gesture="' + g + '" aria-label="' + esc(C.btnLabels[g]) + '">' + esc(C.actions[g]) + '</button>';
  }).join('');
  var btnEls = Array.prototype.slice.call(controlsEl.querySelectorAll('.pd-btn'));

  // ---------------------------------------------------------------- scale to fit

  function fit() {
    var wide = window.matchMedia ? window.matchMedia('(min-width: 680px)').matches : true;
    var avail = wide ? PHONE_OUTER_W : root.clientWidth;
    var s = avail > 0 ? Math.min(1, avail / PHONE_OUTER_W) : 1;
    viewScale = Math.max(0.5, s);
    holder.style.width = (PHONE_OUTER_W * viewScale) + 'px';
    holder.style.height = (PHONE_OUTER_H * viewScale) + 'px';
    phone.style.transform = 'scale(' + viewScale + ')';
  }

  // ---------------------------------------------------------------- feedback

  function announce(text) {
    if (liveEl) liveEl.textContent = text;
  }

  function announceStep() {
    if (state.step < 4) {
      var st = C.steps[state.step];
      announce(st.title + '. ' + st.sub);
    } else if (state.step === 4) {
      announce(C.compareTitle + '. ' + C.compareSub);
    } else {
      announce(C.finishTitle + ' ' + C.finishBody);
    }
  }

  function focusEl(sel) {
    var el = root.querySelector(sel);
    if (!el || typeof el.focus !== 'function') return;
    try { el.focus({ preventScroll: true }); } catch (err) { el.focus(); }
  }

  function gestureFor(dx, dy) {
    if (dx === 0 && dy === 0) return null;
    var deg = Math.atan2(-dy, dx) * 180 / Math.PI;
    if (deg >= -32 && deg <= 32) return 'right';
    if (deg > 32 && deg < 75) return 'upright';
    if (deg >= 75 && deg <= 105) return 'up';
    if (deg > 105 || deg < -105) return 'left';
    return null;
  }

  function syncMotion() {
    root.setAttribute('data-motion', reducedMotion() ? 'reduced' : 'full');
  }

  // ---------------------------------------------------------------- practice

  function dotsHtml(active) {
    var out = '';
    for (var i = 0; i < 4; i++) {
      out += '<i class="' + (i < active ? 'done' : i === active ? 'active' : '') + '"></i>';
    }
    return out;
  }

  function renderPractice() {
    var s = state.step;
    var st = C.steps[s];
    var nextArt = s < 3 ? C.steps[s + 1].art : 0;
    viewport.innerHTML =
      '<div class="pd-view pd-view-practice" data-dir="' + st.dir + '">' +
        '<div class="pd-top">' +
          '<span class="pd-tag">' + esc(C.practiceTag) + '</span>' +
          '<span class="pd-maybe" data-maybe><span class="pd-maybe-ic" aria-hidden="true">▱</span>' + esc(C.maybe) +
            '<span class="pd-maybe-n">' + (state.maybe ? ' ' + state.maybe : '') + '</span></span>' +
        '</div>' +
        '<div class="pd-prompt">' +
          '<div class="pd-dots" aria-hidden="true">' + dotsHtml(s) + '</div>' +
          '<h3 class="pd-title">' + esc(st.title) + '</h3>' +
          '<p class="pd-sub">' + esc(st.sub) + '</p>' +
        '</div>' +
        '<div class="pd-stage">' +
          '<div class="pd-card pd-card-under" aria-hidden="true">' + art(nextArt) + '</div>' +
          '<div class="pd-card pd-card-top">' +
            art(st.art) +
            '<span class="pd-ribbon" data-ribbon aria-hidden="true"></span>' +
            '<span class="pd-guide" aria-hidden="true">' + esc(st.guide) + '</span>' +
          '</div>' +
          '<div class="pd-toast" data-toast hidden><strong></strong><span></span></div>' +
        '</div>' +
      '</div>';
    bindPracticeDrag(viewport.querySelector('.pd-card-top'));
  }

  function snapBack(card) {
    if (reducedMotion()) {
      card.style.transform = '';
      return;
    }
    card.classList.add('is-snapping');
    card.style.transform = '';
    setTimeout(function () { card.classList.remove('is-snapping'); }, 260);
  }

  function shake(card) {
    if (reducedMotion() || typeof card.animate !== 'function') return;
    card.animate([
      { transform: 'translateX(0px)' },
      { transform: 'translateX(-7px)' },
      { transform: 'translateX(7px)' },
      { transform: 'translateX(-4px)' },
      { transform: 'translateX(0px)' }
    ], { duration: 280, easing: 'ease-in-out' });
  }

  function bindPracticeDrag(card) {
    var ribbon = card.querySelector('[data-ribbon]');
    var subEl = viewport.querySelector('.pd-sub');
    var st = C.steps[state.step];
    var drag = null;

    function setRibbon(dir, progress) {
      if (!dir || progress <= 0) {
        ribbon.style.opacity = '0';
        return;
      }
      if (ribbon.getAttribute('data-dir') !== dir) {
        ribbon.setAttribute('data-dir', dir);
        ribbon.textContent = C.actions[dir];
      }
      ribbon.style.opacity = String(Math.max(0, Math.min(1, progress)));
    }

    function restoreSub() {
      if (subEl.textContent !== st.sub) {
        subEl.textContent = st.sub;
        subEl.classList.remove('is-wrong');
      }
    }

    card.addEventListener('pointerdown', function (e) {
      if (state.busy) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      restoreSub();
      try { card.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, dy: 0 };
      card.classList.remove('is-snapping');
      card.classList.add('is-dragging');
    });

    card.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      drag.dx = (e.clientX - drag.x) / viewScale;
      drag.dy = (e.clientY - drag.y) / viewScale;
      var rot = Math.max(-16, Math.min(16, drag.dx * 0.05));
      card.style.transform = 'translate(' + drag.dx.toFixed(1) + 'px,' + drag.dy.toFixed(1) + 'px) rotate(' + rot.toFixed(2) + 'deg)';
      var dir = gestureFor(drag.dx, drag.dy);
      var mag = Math.sqrt(drag.dx * drag.dx + drag.dy * drag.dy);
      setRibbon(dir, (mag - 14) / 42);
    });

    function finishDrag(e, cancelled) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = drag.dx;
      var dy = drag.dy;
      drag = null;
      card.classList.remove('is-dragging');
      setRibbon(null, 0);
      if (!cancelled && Math.sqrt(dx * dx + dy * dy) >= COMMIT) {
        var dir = gestureFor(dx, dy);
        if (dir) {
          attemptGesture(dir, card, false);
          return;
        }
      }
      snapBack(card);
    }

    card.addEventListener('pointerup', function (e) { finishDrag(e, false); });
    card.addEventListener('pointercancel', function (e) { finishDrag(e, true); });
    card.addEventListener('lostpointercapture', function (e) {
      if (drag && e.pointerId === drag.id) finishDrag(e, true);
    });
  }

  function bumpMaybe() {
    var pill = viewport.querySelector('[data-maybe]');
    if (!pill) return;
    var n = pill.querySelector('.pd-maybe-n');
    if (n) n.textContent = state.maybe ? ' ' + state.maybe : '';
    if (reducedMotion()) return;
    pill.classList.add('is-bump');
    setTimeout(function () { pill.classList.remove('is-bump'); }, 220);
  }

  function showToast(st) {
    var toast = viewport.querySelector('[data-toast]');
    if (!toast) return;
    toast.setAttribute('data-kind', st.dir);
    toast.querySelector('strong').textContent = '✓ ' + st.toast;
    toast.querySelector('span').textContent = st.toastSub;
    toast.hidden = false;
    if (!reducedMotion() && typeof toast.animate === 'function') {
      toast.animate([
        { opacity: 0, transform: 'translate(-50%, 6px) scale(0.96)' },
        { opacity: 1, transform: 'translate(-50%, 0) scale(1)' }
      ], { duration: 180, easing: 'ease-out' });
    }
  }

  function attemptGesture(dir, card, fromControl) {
    if (state.busy || state.step > 3) return;
    var s = state.step;
    var st = C.steps[s];
    var subEl = viewport.querySelector('.pd-sub');

    if (dir !== st.dir) {
      if (subEl) {
        subEl.textContent = st.wrong;
        subEl.classList.add('is-wrong');
      }
      if (card) {
        card.classList.remove('is-dragging', 'is-snapping');
        card.style.transform = '';
        shake(card);
      }
      announce(st.wrong);
      return;
    }

    state.busy = true;
    updateSide();
    var token = ++runToken;
    var settled = false;

    function settle() {
      if (settled || token !== runToken) return;
      settled = true;
      if (dir === 'up') {
        state.maybe += 1;
        bumpMaybe();
      }
      showToast(st);
      announce(st.toast + '. ' + st.toastSub);
      setTimeout(function () {
        if (token !== runToken) return;
        state.busy = false;
        state.step = s + 1;
        render();
        if (fromControl) {
          if (state.step < 4) focusEl('.pd-btn[data-gesture="' + C.steps[state.step].dir + '"]');
          else if (state.step === 4) focusEl('.pd-cmp-main');
        }
      }, reducedMotion() ? 850 : 1050);
    }

    if (!card) {
      settle();
      return;
    }

    var under = viewport.querySelector('.pd-card-under');
    if (reducedMotion() || typeof card.animate !== 'function') {
      card.style.transform = EXIT_TARGETS[dir];
      card.style.opacity = '0';
      if (under) under.style.transform = 'translateY(0) scale(1)';
      settle();
      return;
    }

    if (under) {
      under.animate([
        { transform: 'translateY(10px) scale(0.955)', filter: 'brightness(0.9)' },
        { transform: 'translateY(0px) scale(1)', filter: 'brightness(1)' }
      ], { duration: 280, easing: 'cubic-bezier(0.22, 0.82, 0.25, 1)', fill: 'forwards' });
    }
    var from = card.style.transform || 'translate(0px, 0px) rotate(0deg)';
    card.animate([
      { transform: from, opacity: 1 },
      { transform: EXIT_TARGETS[dir], opacity: 0.85 }
    ], { duration: 280, easing: 'cubic-bezier(0.22, 0.82, 0.25, 1)', fill: 'forwards' });
    setTimeout(settle, 300);
  }

  // ---------------------------------------------------------------- compare

  // marks[i] is null (unmarked), 'keep' (✓ Keep) or 'star' (★ Favorite).
  // Mirrors the app: tapping ✓ on a marked photo clears it, tapping ★ again drops
  // the star back to ✓ Keep, and any ✓ or ★ counts as kept.

  function keptCount() {
    var n = 0;
    for (var i = 0; i < state.marks.length; i++) {
      if (state.marks[i]) n++;
    }
    return n;
  }

  function renderCompare() {
    state.marks = [null, null, null, null];
    viewport.innerHTML =
      '<div class="pd-view pd-view-compare">' +
        '<div class="pd-cmp-head">' +
          '<h3 class="pd-cmp-title">' + esc(C.compareTitle) + '</h3>' +
          '<p class="pd-cmp-sub" data-cmp-sub>' + esc(C.compareSub) + '</p>' +
        '</div>' +
        '<div class="pd-cmp-grid" role="group" aria-label="' + esc(C.compareTitle) + '">' +
          [0, 1, 2, 3].map(function (i) {
            var letter = LETTERS[i];
            return '<div class="pd-cmp-cell" data-i="' + i + '">' +
              '<button type="button" class="pd-cmp-main" data-keep="' + i + '" aria-pressed="false" aria-label="' + esc(C.keepPhoto(letter)) + '">' +
                art(i) +
                '<span class="pd-cmp-label" aria-hidden="true">' + letter + '</span>' +
                '<span class="pd-cmp-mark" aria-hidden="true"></span>' +
              '</button>' +
              '<button type="button" class="pd-cmp-star" data-star="' + i + '" aria-pressed="false" aria-label="' + esc(C.starPhoto(letter)) + '"><span aria-hidden="true">★</span></button>' +
            '</div>';
          }).join('') +
        '</div>' +
        '<div class="pd-cmp-foot">' +
          '<button type="button" class="pd-done" data-done disabled>' + esc(C.doneIdle) + '</button>' +
        '</div>' +
      '</div>';

    var grid = viewport.querySelector('.pd-cmp-grid');
    var done = viewport.querySelector('[data-done]');

    grid.addEventListener('click', function (e) {
      var target = e.target;
      if (!target || !target.closest) return;
      var starBtn = target.closest('.pd-cmp-star');
      if (starBtn) {
        var si = parseInt(starBtn.getAttribute('data-star'), 10);
        if (si >= 0 && si <= 3) {
          state.marks[si] = state.marks[si] === 'star' ? 'keep' : 'star';
          updateCompare(true);
        }
        return;
      }
      var mainBtn = target.closest('.pd-cmp-main');
      if (mainBtn) {
        var ki = parseInt(mainBtn.getAttribute('data-keep'), 10);
        if (ki >= 0 && ki <= 3) {
          state.marks[ki] = state.marks[ki] ? null : 'keep';
          updateCompare(true);
        }
      }
    });

    done.addEventListener('click', function () {
      if (keptCount() < 1) return;
      ++runToken;
      state.busy = false;
      state.step = 5;
      render();
      focusEl('.pd-restart');
    });

    updateCompare(false);
  }

  function updateCompare(fromUser) {
    var cells = viewport.querySelectorAll('.pd-cmp-cell');
    var sub = viewport.querySelector('[data-cmp-sub]');
    var done = viewport.querySelector('[data-done]');
    if (!sub || !done) return;
    var kept = keptCount();
    var pending = 4 - kept;
    var picked = kept > 0;
    Array.prototype.forEach.call(cells, function (cell, i) {
      var mark = state.marks[i];
      cell.classList.toggle('is-kept', mark === 'keep');
      cell.classList.toggle('is-starred', mark === 'star');
      cell.classList.toggle('is-pending', picked && !mark);
      var mainBtn = cell.querySelector('.pd-cmp-main');
      var starBtn = cell.querySelector('.pd-cmp-star');
      var label = cell.querySelector('.pd-cmp-mark');
      if (mainBtn) mainBtn.setAttribute('aria-pressed', mark ? 'true' : 'false');
      if (starBtn) starBtn.setAttribute('aria-pressed', mark === 'star' ? 'true' : 'false');
      if (label) {
        if (mark === 'keep') label.textContent = '✓ ' + C.keep;
        else if (mark === 'star') label.textContent = '★ ' + C.favorite;
        else label.textContent = picked ? C.pendingDelete : '';
      }
    });
    if (picked) {
      var text = C.compareSubPicked(kept, pending);
      sub.textContent = text;
      sub.classList.add('is-picked');
      done.disabled = false;
      done.textContent = C.done(kept, pending);
      if (fromUser) announce(text + ' ' + C.done(kept, pending));
    } else {
      sub.textContent = C.compareSub;
      sub.classList.remove('is-picked');
      done.disabled = true;
      done.textContent = C.doneIdle;
    }
  }

  // ---------------------------------------------------------------- finish

  function renderFinish() {
    viewport.innerHTML =
      '<div class="pd-view pd-view-finish">' +
        '<div class="pd-finish">' +
          '<span class="pd-check" aria-hidden="true">✓</span>' +
          '<h3 class="pd-finish-title">' + esc(C.finishTitle) + '</h3>' +
          '<p class="pd-finish-body">' + esc(C.finishBody) + '</p>' +
          '<p class="pd-finish-note">' + esc(C.finishNote) + '</p>' +
          '<button type="button" class="pd-restart">' + esc(C.restart) + '</button>' +
        '</div>' +
      '</div>';
    viewport.querySelector('.pd-restart').addEventListener('click', function () {
      ++runToken;
      state.step = 0;
      state.marks = [null, null, null, null];
      state.maybe = 0;
      state.busy = false;
      render();
      focusEl('.pd-btn[data-gesture="left"]');
    });
  }

  // ---------------------------------------------------------------- side controls and render

  function updateSide() {
    var practice = state.step < 4;
    var compare = state.step === 4;
    hintEl.textContent = practice ? C.hintPractice : compare ? C.hintCompare : C.hintFinish;
    keysEl.textContent = practice ? C.hintKeys : compare ? C.hintCompareKeys : '';
    keysEl.hidden = !practice && !compare;
    controlsEl.hidden = !practice;
    var expected = practice ? C.steps[state.step].dir : null;
    for (var i = 0; i < btnEls.length; i++) {
      var b = btnEls[i];
      var g = b.getAttribute('data-gesture');
      b.disabled = !practice || state.busy;
      b.classList.toggle('is-suggested', practice && !state.busy && g === expected);
    }
  }

  function render() {
    if (state.step < 4) renderPractice();
    else if (state.step === 4) renderCompare();
    else renderFinish();
    updateSide();
    announceStep();
    root.setAttribute('data-step', String(state.step));
  }

  controlsEl.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.pd-btn') : null;
    if (!btn || state.busy || state.step > 3) return;
    attemptGesture(btn.getAttribute('data-gesture'), viewport.querySelector('.pd-card-top'), true);
  });

  root.addEventListener('keydown', function (e) {
    if (state.step > 3 || state.busy) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var dir = null;
    if (e.key === 'ArrowLeft') dir = 'left';
    else if (e.key === 'ArrowRight') dir = 'right';
    else if (e.key === 'ArrowUp') dir = e.shiftKey ? 'upright' : 'up';
    if (!dir) return;
    e.preventDefault();
    attemptGesture(dir, viewport.querySelector('.pd-card-top'), true);
  });

  // ---------------------------------------------------------------- preview states

  function applyPreviewState() {
    var params;
    try { params = new URLSearchParams(window.location.search); } catch (err) { return; }
    var pd = params.get('pd');
    if (!pd) return;

    var dragDirs = { 'drag-left': 'left', 'drag-right': 'right', 'drag-up': 'up', 'drag-upright': 'upright' };
    function parseIndexList(value) {
      var out = [];
      if (!value) return out;
      value.split(',').forEach(function (part) {
        var n = parseInt(part, 10);
        if (n >= 0 && n <= 3 && out.indexOf(n) < 0) out.push(n);
      });
      return out;
    }
    if (pd === 'compare' || pd === 'picked') {
      state.step = 4;
      render();
      if (pd === 'picked') {
        var keepRaw = params.get('keep');
        var starRaw = params.get('star');
        var keepList = parseIndexList(keepRaw);
        var starList = parseIndexList(starRaw);
        if (keepRaw === null && starRaw === null) {
          // Legacy ?pd=picked (and ?pd=picked&pick=N) still works.
          var pick = params.has('pick') ? parseInt(params.get('pick'), 10) : 1;
          keepList = [pick >= 0 && pick <= 3 ? pick : 1];
        }
        keepList.forEach(function (n) { state.marks[n] = 'keep'; });
        starList.forEach(function (n) { state.marks[n] = 'star'; });
        updateCompare(false);
      }
      return;
    }
    if (pd === 'finish') {
      state.step = 5;
      render();
      return;
    }
    if (dragDirs[pd]) {
      var dir = dragDirs[pd];
      var idx = 0;
      for (var i = 0; i < C.steps.length; i++) {
        if (C.steps[i].dir === dir) idx = i;
      }
      state.step = idx;
      render();
      var card = viewport.querySelector('.pd-card-top');
      var ribbon = card && card.querySelector('[data-ribbon]');
      if (!card || !ribbon) return;
      var vec = { left: [-40, 2], right: [40, 2], up: [0, -40], upright: [34, -34] }[dir];
      var dx = vec[0], dy = vec[1];
      card.classList.add('is-dragging');
      card.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + Math.max(-16, Math.min(16, dx * 0.05)).toFixed(2) + 'deg)';
      ribbon.setAttribute('data-dir', dir);
      ribbon.textContent = C.actions[dir];
      ribbon.style.opacity = '0.92';
    }
  }

  // ---------------------------------------------------------------- init

  fit();
  if (window.ResizeObserver) new ResizeObserver(function () { fit(); }).observe(root);
  window.addEventListener('resize', fit);
  syncMotion();
  if (motionQuery) {
    if (motionQuery.addEventListener) motionQuery.addEventListener('change', syncMotion);
    else if (motionQuery.addListener) motionQuery.addListener(syncMotion);
  }
  render();
  applyPreviewState();
})();
