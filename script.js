// Scroll reveal
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Animate the ring in the mockup with a fake counter
(function() {
  const fill = document.querySelector(".ext-ring-fill");
  if (!fill) return;
  const circ = 138.2;
  let pct = 0;
  const target = 42; // 42% of 8h day
  const tick = () => {
    if (pct < target) {
      pct += 1;
      fill.style.strokeDashoffset = circ - (pct / 100) * circ;
      requestAnimationFrame(tick);
    }
  };
  setTimeout(tick, 600);
})();

// Live timer in mockup ticks
(function() {
  let secs = 42 * 60;
  const el = document.querySelector(".ext-live-timer");
  if (!el) return;
  setInterval(() => {
    secs++;
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    el.textContent = s === 0 ? `${m}m` : `${m}m ${s}s`;
  }, 1000);
})();