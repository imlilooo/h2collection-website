/* Striscia "Sfoglia i nostri bestsellers" (home).
   Scorre da sola, lenta, come un nastro senza fine; si può anche trascinare
   col dito, col mouse o col trackpad per andare veloci. Quando la si lascia,
   dopo 2 secondi riparte da sola. */
(function () {
  var root = document.querySelector('.bestsellers');
  if (!root) return;

  var ribbon = root.querySelector('.bs-ribbon');
  var track  = root.querySelector('.bs-track');
  var toggle = root.querySelector('.bs-toggle');
  var SPEED  = 40;      // pixel al secondo
  var RESUME = 2000;    // ms dopo l'ultimo tocco/trascinamento
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Seconda copia delle foto per il giro senza interruzioni,
  // nascosta ai lettori di schermo e al tasto Tab
  Array.prototype.slice.call(track.children).forEach(function (li) {
    var copy = li.cloneNode(true);
    copy.setAttribute('aria-hidden', 'true');
    copy.classList.add('bs-clone');
    copy.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; });
    track.appendChild(copy);
  });
  var clones = track.querySelectorAll('.bs-clone');

  var pos = 0, last = 0, raf = 0;
  var hovered = false, focused = false, holding = false, userPaused = false;
  var idleUntil = 0, resumeTimer;

  function half() { return track.scrollWidth / 2; }

  // Riporta la posizione dentro il primo giro: copia e originale sono identici
  function wrap() {
    var h = half(), x = ribbon.scrollLeft;
    if (x >= h) ribbon.scrollLeft = x - h;
    else if (x <= 0 && !reduce.matches) ribbon.scrollLeft = x + h;
  }

  function moving() {
    return !reduce.matches && !userPaused && !hovered && !focused && !holding &&
           !document.hidden && Date.now() >= idleUntil;
  }

  function frame(t) {
    var dt = last ? Math.min(t - last, 50) : 0;   // niente salti dopo una pausa
    last = t;
    if (moving()) {
      if (Math.abs(ribbon.scrollLeft - pos) > 2) pos = ribbon.scrollLeft;  // l'utente l'ha spostata
      pos += SPEED * dt / 1000;
      if (pos >= half()) pos -= half();
      ribbon.scrollLeft = pos;
    } else {
      pos = ribbon.scrollLeft;
    }
    raf = requestAnimationFrame(frame);
  }

  function pauseFor(ms) {
    idleUntil = Date.now() + ms;
  }

  ribbon.addEventListener('scroll', function () {
    if (!moving()) wrap();
  }, { passive: true });

  // Mouse sopra e focus da tastiera fermano il nastro
  ribbon.addEventListener('mouseenter', function () { hovered = true; });
  ribbon.addEventListener('mouseleave', function () { hovered = false; pauseFor(RESUME); });
  root.addEventListener('focusin',  function () { focused = true; });
  root.addEventListener('focusout', function (e) { if (!root.contains(e.relatedTarget)) focused = false; });

  // Dito: lo scorrimento nativo fa tutto, il nastro si ferma finché si tocca
  ribbon.addEventListener('touchstart', function () { holding = true; }, { passive: true });
  ribbon.addEventListener('touchend', function () { holding = false; pauseFor(RESUME); }, { passive: true });
  ribbon.addEventListener('touchcancel', function () { holding = false; pauseFor(RESUME); }, { passive: true });
  // Trackpad / rotellina orizzontale
  ribbon.addEventListener('wheel', function () { pauseFor(RESUME); }, { passive: true });

  // Trascinamento col mouse
  var dragX = 0, dragStart = 0, dragged = false;
  ribbon.addEventListener('pointerdown', function (e) {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    holding = true; dragged = false;
    dragX = e.clientX; dragStart = ribbon.scrollLeft;
  });
  window.addEventListener('pointermove', function (e) {
    if (!holding || e.pointerType !== 'mouse') return;
    var dx = e.clientX - dragX;
    if (!dragged && Math.abs(dx) > 5) { dragged = true; ribbon.classList.add('is-dragging'); }
    if (dragged) { ribbon.scrollLeft = dragStart - dx; e.preventDefault(); }
  });
  window.addEventListener('pointerup', function (e) {
    if (!holding || e.pointerType !== 'mouse') return;
    holding = false; pauseFor(RESUME);
    // Dopo un trascinamento il click non deve aprire la foto
    setTimeout(function () { ribbon.classList.remove('is-dragging'); }, 0);
  });
  ribbon.addEventListener('click', function (e) { if (dragged) { e.preventDefault(); dragged = false; } }, true);
  ribbon.addEventListener('dragstart', function (e) { e.preventDefault(); });

  // Tasto pausa
  toggle.addEventListener('click', function () {
    userPaused = !userPaused;
    toggle.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
    toggle.setAttribute('aria-label', userPaused ? 'Riprendi lo scorrimento' : 'Metti in pausa lo scorrimento');
    toggle.firstElementChild.innerHTML = userPaused ? '&#9654;' : '&#10073;&#10073;';
  });

  // Con "riduci movimento": niente scorrimento automatico né copie, si sfoglia a mano
  function applyReduce() {
    Array.prototype.forEach.call(clones, function (li) { li.hidden = reduce.matches; });
  }
  applyReduce();
  if (reduce.addEventListener) reduce.addEventListener('change', applyReduce);

  raf = requestAnimationFrame(frame);
})();
