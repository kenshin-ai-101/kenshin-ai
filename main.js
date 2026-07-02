const sections = [...document.querySelectorAll("[data-section]")];
const navLinks = [...document.querySelectorAll(".nav-links a")];
const progress = document.querySelector("[data-progress]");

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    const id = visible.target.id;
    document.body.classList.toggle("is-teach", id === "teach");

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });

    if (id === "build") runBuildProgress();
  },
  {
    rootMargin: "-42% 0px -42% 0px",
    threshold: [0, 0.25, 0.5, 0.75, 1],
  },
);

sections.forEach((section) => observer.observe(section));

let progressStarted = false;

function runBuildProgress() {
  if (progressStarted || !progress) return;
  progressStarted = true;

  const start = performance.now();
  const duration = 1400;
  const target = 82;

  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    progress.textContent = `${Math.round(eased * target)}%`;
    if (p < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});
