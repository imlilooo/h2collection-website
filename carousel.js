/* Carousel "Sfoglia i nostri bestsellers" (home).
   Scorrimento nativo (swipe su mobile), frecce, pallini, autoplay con pausa. */
(function () {
  var root = document.querySelector('.bestsellers');
  if (!root) return;

  var track  = root.querySelector('.bs-track');
  var slides = Array.prototype.slice.call(track.querySelectorAll('.bs-slide'));
  var dotsEl = root.querySelector('.bs-dots');
  var prev   = root.querySelector('.bs-prev');
  var next   = root.querySelector('.bs-next');
  var toggle = root.querySelector('.bs-toggle');
  var INTERVAL = 5000;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  var dots = [], current = 0, timer = null;
  var hovered = false, focused = false, touchedUntil = 0, visible = true;
  var userPaused = reduce.matches;   // con "riduci movimento" niente autoplay

  function maxScroll() { return track.scrollWidth - track.clientWidth; }
  function offsetOf(i) { return slides[i].offsetLeft - slides[0].offsetLeft; }

  // Numero di posizioni raggiungibili (l'ultima mostra gli ultimi capi interi)
  function positions() {
    var max = maxScroll();
    for (var i = 0; i < slides.length; i++) if (offsetOf(i) >= max - 2) return i + 1;
    return slides.length;
  }

  // Con molti capi i pallini diventano una barra di avanzamento + contatore
  var MAX_DOTS = 12, count = 0;
  var controls = root.querySelector('.bs-controls');
  var bar = root.querySelector('.bs-progress-bar');

  function buildDots() {
    var n = positions();
    if (n === count) return;
    count = n;
    dotsEl.innerHTML = '';
    dots = [];
    controls.setAttribute('data-mode', n > MAX_DOTS ? 'bar' : 'dots');
    for (var i = 0; n <= MAX_DOTS && i < n; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'bs-dot';
      b.setAttribute('aria-label', 'Vai al capo ' + (i + 1) + ' di ' + slides.length);
      b.addEventListener('click', goTo.bind(null, i, true));
      dotsEl.appendChild(b);
      dots.push(b);
    }
    var hide = n <= 1;
    controls.hidden = hide;
    root.querySelector('.bs-arrows').style.visibility = hide ? 'hidden' : '';
    update();
  }

  function update() {
    var n = count, left = track.scrollLeft, best = 0, d = Infinity;
    if (left >= maxScroll() - 2) best = n - 1;
    else for (var i = 0; i < n; i++) {
      var di = Math.abs(offsetOf(i) - left);
      if (di < d) { d = di; best = i; }
    }
    current = best;
    dots.forEach(function (b, i) { b.setAttribute('aria-current', i === current ? 'true' : 'false'); });
    bar.style.width = (n > 1 ? (current + 1) / n * 100 : 100) + '%';
  }

  function goTo(i, fromUser) {
    var n = count;
    if (!n) return;
    i = (i + n) % n;   // dopo l'ultimo torna al primo
    track.scrollTo({ left: Math.min(offsetOf(i), maxScroll()), behavior: reduce.matches ? 'auto' : 'smooth' });
    current = i;
    if (fromUser) restart();
  }

  function paused() {
    return userPaused || hovered || focused || !visible || document.hidden || Date.now() < touchedUntil;
  }
  function tick() { if (!paused()) goTo(current + 1); }
  function restart() {
    clearInterval(timer);
    timer = userPaused ? null : setInterval(tick, INTERVAL);
  }

  function setUserPaused(p) {
    userPaused = p;
    toggle.setAttribute('aria-pressed', p ? 'true' : 'false');
    toggle.setAttribute('aria-label', p ? 'Avvia lo scorrimento automatico' : 'Metti in pausa lo scorrimento automatico');
    toggle.firstElementChild.innerHTML = p ? '&#9654;' : '&#10073;&#10073;';
    restart();
  }

  prev.addEventListener('click', function () { goTo(current - 1, true); });
  next.addEventListener('click', function () { goTo(current + 1, true); });
  toggle.addEventListener('click', function () { setUserPaused(!userPaused); });

  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1, true); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); goTo(current - 1, true); }
  });

  var raf = 0;
  track.addEventListener('scroll', function () {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(update);
  }, { passive: true });

  root.addEventListener('mouseenter', function () { hovered = true; });
  root.addEventListener('mouseleave', function () { hovered = false; });
  root.addEventListener('focusin',  function () { focused = true; });
  root.addEventListener('focusout', function (e) { if (!root.contains(e.relatedTarget)) focused = false; });
  // Al tocco: pausa, poi riparte dopo qualche secondo senza interazioni
  track.addEventListener('touchstart', function () { touchedUntil = Infinity; }, { passive: true });
  track.addEventListener('touchend',   function () { touchedUntil = Date.now() + 8000; restart(); }, { passive: true });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }, { threshold: 0.3 }).observe(root);
  }

  var onReduceChange = function () { setUserPaused(reduce.matches); };
  if (reduce.addEventListener) reduce.addEventListener('change', onReduceChange);

  var rt;
  window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(buildDots, 150); });

  buildDots();
  setUserPaused(userPaused);
})();
