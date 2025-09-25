const carousel = document.getElementById('carousel');
const track = document.getElementById('track');
const slides = Array.from(track.querySelectorAll('.slide'));
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const dotsWrap = document.getElementById('dots');

let current = 0;
let intervalId = null;
const INTERVAL = 3000; // 3 seconds

// create dots
slides.forEach((_, i) => {
  const btn = document.createElement('button');
  btn.className = 'dot';
  btn.setAttribute('aria-label', `Go to slide ${i + 1}`);
  btn.setAttribute('role', 'tab');
  btn.setAttribute('aria-selected', 'false');
  btn.dataset.index = i;
  btn.addEventListener('click', () => goTo(i));
  dotsWrap.appendChild(btn);
});

// helper to update active slide & dot
function update() {
  slides.forEach((s, i) => s.classList.toggle('active', i === current));
  const dots = Array.from(dotsWrap.children);
  dots.forEach((d, i) => {
    if (i === current) {
      d.setAttribute('aria-current', 'true');
      d.setAttribute('aria-selected', 'true');
    } else {
      d.removeAttribute('aria-current');
      d.setAttribute('aria-selected', 'false');
    }
  });
  // move track (keeps for future smooth slide if we choose transform)
  track.style.transform = `translateX(-${current * 100}%)`;
}

// navigation functions
function goTo(idx) {
  current = (idx + slides.length) % slides.length;
  update();
  restartInterval();
}
function next() { goTo(current + 1); }
function prev() { goTo(current - 1); }

// autoplay
function startAuto() {
  stopAuto();
  intervalId = setInterval(next, INTERVAL);
}
function stopAuto() {
  if (intervalId) { clearInterval(intervalId); intervalId = null; }
}
function restartInterval() { startAuto(); }

// pause on hover/focus
carousel.addEventListener('mouseenter', stopAuto);
carousel.addEventListener('mouseleave', startAuto);
carousel.addEventListener('focusin', stopAuto);
carousel.addEventListener('focusout', startAuto);

// keyboard support
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') { next(); }
  else if (e.key === 'ArrowLeft') { prev(); }
});

// prev/next buttons
prevBtn.addEventListener('click', prev);
nextBtn.addEventListener('click', next);

// init
update();
startAuto();

// optional: touch swipe support (basic)
let touchStartX = null;
carousel.addEventListener('touchstart', (e) => {
  if (e.touches && e.touches.length === 1) touchStartX = e.touches[0].clientX;
}, {passive:true});
carousel.addEventListener('touchend', (e) => {
  if (touchStartX == null) return;
  const dx = (e.changedTouches[0].clientX - touchStartX);
  if (Math.abs(dx) > 40) {
    if (dx < 0) next(); else prev();
  }
  touchStartX = null;
});
