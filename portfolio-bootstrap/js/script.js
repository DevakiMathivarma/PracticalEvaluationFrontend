/* js/script.js
   Observe each portfolio column individually. When a column scrolls into view,
   add `.visible` to that column so the card animates. Remove the class when it
   leaves the viewport so the animation can replay on re-entry.
*/

(function () {
  const section = document.getElementById('portfolio');
  if (!section) return;

  const columns = Array.from(section.querySelectorAll('[data-anim-index]'));
  if (columns.length === 0) return;

  // Optional: small per-column delay for visual variety (set to 0 for no delay)
  // If you want no per-column delay, leave DELAY_BASE = 0
  const DELAY_BASE = 0; // seconds

  // apply any per-column --d variable (optional)
  columns.forEach((col, idx) => {
    const delay = (DELAY_BASE * idx).toFixed(2) + 's';
    col.style.setProperty('--d', delay);
  });

  // IntersectionObserver options
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const col = entry.target;
      if (entry.isIntersecting) {
        // Add visible when the column enters view
        col.classList.add('visible');
      } else {
        // Remove visible when it leaves (allows replay on re-enter)
        col.classList.remove('visible');
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -20% 0px', // trigger a bit earlier; tweak as needed
    threshold: 0.18                // fraction visible needed to count as "in view"
  });

  // Observe each column individually
  columns.forEach(col => io.observe(col));
})();
