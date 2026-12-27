(function () {
  // One pass over the same draft, matching Figure 2 of the paper.
  var plans = {
    sd: ['ok', 'ok', 'fix', 'off', 'off', 'off', 'off', 'off'],
    rr: ['ok', 'ok', 'sw', 'sw', 'ok', 'sw', 'no', 'off']
  };
  var text = { ok: 'accept', fix: 'stop', sw: 'similar', no: 'stop', off: '' };
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timers = [];
  function reset(el) {
    el.classList.remove('end');
    el.querySelector('.cnt b').textContent = '0';
    el.querySelectorAll('.cell').forEach(function (c, i) {
      c.firstElementChild.className = 'tk v';
      c.firstElementChild.textContent = 'abcdefgh'[i];
      c.lastElementChild.textContent = '';
    });
  }
  function mark(el, plan, i) {
    var c = el.querySelectorAll('.cell')[i], k = plan[i], t = c.firstElementChild;
    t.classList.add(k === 'fix' ? 'no' : k);
    if (k === 'fix' || k === 'sw') t.textContent = 'abcdefgh'[i] + '\'';
    c.lastElementChild.textContent = text[k];
    if (k === 'ok' || k === 'sw' || k === 'fix') el.querySelector('.cnt b').textContent = i + 1;
  }
  function play() {
    timers.forEach(clearTimeout); timers = [];
    Object.keys(plans).forEach(function (id) {
      var el = document.getElementById(id), plan = plans[id];
      reset(el);
      plan.forEach(function (k, i) {
        if (still) return mark(el, plan, i);
        timers.push(setTimeout(function () { mark(el, plan, i); }, 500 + i * 650));
      });
      if (still) el.classList.add('end');
      else timers.push(setTimeout(function () { el.classList.add('end'); }, 500 + 8 * 650));
    });
  }
  document.getElementById('replay').addEventListener('click', play);
  var demo = document.getElementById('demo');
  if ('IntersectionObserver' in window && !still) {
    var io = new IntersectionObserver(function (e) {
      if (e[0].isIntersecting) { io.disconnect(); play(); }
    }, { threshold: 0.4 });
    io.observe(demo);
  } else play();
  // Videos: play only while on screen and in the visible slide, unless the reader paused them.
  document.querySelectorAll('.vid').forEach(function (w) {
    var v = w.querySelector('video'), b = w.querySelector('button'), held = still;
    function sync() { b.textContent = v.paused ? 'Play' : 'Pause'; }
    b.addEventListener('click', function () { held = !v.paused; if (v.paused) v.play(); else v.pause(); });
    v.addEventListener('play', sync); v.addEventListener('pause', sync); sync();
    var shown = false;
    new IntersectionObserver(function (e) {
      var on = e[e.length - 1].intersectionRatio >= 0.5;
      if (on === shown) return;
      shown = on;
      if (!on) return v.pause();
      if (held) return;
      if (v.closest('.car')) v.currentTime = 0;
      var p = v.play(); if (p) p.catch(function () {});
    }, { threshold: [0, 0.5, 1] }).observe(v);
  });
  // Carousels: arrows and model names scroll the track; swiping works too.
  document.querySelectorAll('.car').forEach(function (car) {
    var track = car.querySelector('.track'), slides = [].slice.call(track.children);
    var tabs = car.querySelectorAll('.tab'), ar = car.querySelectorAll('.ar'), first = 0, last = 0, width = track.clientWidth;
    function update() {
      var x = track.scrollLeft, w = track.clientWidth, seen = [];
      slides.forEach(function (s, i) {
        var l = s.offsetLeft - x, vis = Math.min(l + s.offsetWidth, w) - Math.max(l, 0), on = vis > s.offsetWidth * 0.6;
        if (on) seen.push(i);
        tabs[i].setAttribute('aria-pressed', on);
      });
      if (seen.length) {
        first = seen[0]; last = seen[seen.length - 1];
        track.style.height = slides[first].offsetHeight + 'px';
      }
      ar[0].disabled = first === 0; ar[1].disabled = last === slides.length - 1;
    }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: slides[i].offsetLeft, behavior: still ? 'auto' : 'smooth' });
    }
    tabs.forEach(function (t, i) { t.addEventListener('click', function () { go(i); }); });
    ar.forEach(function (b) { b.addEventListener('click', function () { go(first + Number(b.dataset.d)); }); });
    track.addEventListener('scroll', update, { passive: true });
    // Keep the same slide in view when the width changes, and fit the height to it.
    new ResizeObserver(function () {
      if (track.clientWidth !== width) {
        width = track.clientWidth;
        track.scrollTo({ left: slides[first].offsetLeft, behavior: 'instant' });
      }
      update();
    }).observe(track);
    slides.forEach(function (s) { new ResizeObserver(update).observe(s); });
    update();
  });
  // Serving chart: hovering or tapping a load level shows its values.
  document.querySelectorAll('.ch').forEach(function (ch) {
    var tip = ch.querySelector('.tip');
    function hide() { tip.hidden = true; }
    ch.querySelectorAll('.hit').forEach(function (h) {
      function show() {
        tip.textContent = '';
        h.dataset.t.split('|').forEach(function (line, i) {
          var el = document.createElement(i ? 'div' : 'b');
          el.textContent = line; tip.appendChild(el);
        });
        tip.hidden = false;
        // Beside the hovered points, on the side with more room.
        var x = ch.clientWidth * h.dataset.x / 100, w = tip.offsetWidth;
        var left = x > ch.clientWidth / 2 ? x - w - 14 : x + 14;
        tip.style.left = Math.max(0, Math.min(ch.clientWidth - w, left)) + 'px';
      }
      h.addEventListener('pointerenter', show); h.addEventListener('click', show);
    });
    ch.addEventListener('pointerleave', hide);
  });
  var btn = document.getElementById('copy');
  btn.addEventListener('click', function () {
    navigator.clipboard.writeText(document.getElementById('bib').textContent).then(function () {
      btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1500);
    });
  });
})();
