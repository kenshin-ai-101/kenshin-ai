const sections = [...document.querySelectorAll("[data-section]")];
const navLinks = [...document.querySelectorAll(".nav-links a")];
const progress = document.querySelector("[data-progress]");
const teachEl = document.getElementById("teach");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGSAP = typeof window.gsap !== "undefined";

function initHeroReveal() {
  document.body.classList.add("is-ready");

  if (hasGSAP && !reduceMotion) {
    const heroItems = gsap.utils.toArray("#hero [data-reveal]");
    const portrait = document.querySelector("#hero .hero__portrait");

    if (heroItems.length) {
      document.body.classList.add("has-hero-motion");
      gsap.set(heroItems, { opacity: 0, y: 20 });
      gsap.to(heroItems, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.14,
        delay: 0.25,
        onComplete: () => document.body.classList.remove("has-hero-motion"),
      });
    }

    if (portrait) {
      gsap.set(portrait, { opacity: 0, clipPath: "inset(0 100% 0 0)" });

      const runPortraitReveal = () => {
        gsap.to(portrait, {
          opacity: 0.96,
          clipPath: "inset(0 0% 0 0)",
          duration: 1.15,
          ease: "power3.out",
          delay: 0.45,
        });
      };

      if (portrait.complete && portrait.naturalWidth) runPortraitReveal();
      else portrait.addEventListener("load", runPortraitReveal, { once: true });
    }

    const teachItems = gsap.utils.toArray("#teach [data-reveal]");
    const teachSection = document.getElementById("teach");
    if (teachSection && teachItems.length) {
      document.body.classList.add("has-teach-motion");
      gsap.set(teachItems, { opacity: 0, y: 30 });

      const revealTeach = () => {
        gsap.to(teachItems, {
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: "power3.out",
          stagger: 0.2,
          onComplete: () => document.body.classList.remove("has-teach-motion"),
        });
      };

      const teachObserver = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          revealTeach();
          teachObserver.disconnect();
        },
        { rootMargin: "-24% 0px -24% 0px" },
      );
      teachObserver.observe(teachSection);

      const maybeRevealTeach = () => {
        const rect = teachSection.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.76 && rect.bottom > window.innerHeight * 0.24) {
          revealTeach();
          teachObserver.disconnect();
        }
      };

      maybeRevealTeach();
      window.addEventListener("load", maybeRevealTeach, { once: true });
      requestAnimationFrame(maybeRevealTeach);
    }
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initHeroReveal);
} else {
  initHeroReveal();
}

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    const id = visible.target.id;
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

if (teachEl) {
  const NAV_LINE = 36;
  let teachRaf = 0;

  const syncTeachTheme = () => {
    teachRaf = 0;
    const rect = teachEl.getBoundingClientRect();
    const overDark = rect.top <= NAV_LINE && rect.bottom >= NAV_LINE;
    document.body.classList.toggle("is-teach", overDark);
  };

  const onTeachScroll = () => {
    if (!teachRaf) teachRaf = requestAnimationFrame(syncTeachTheme);
  };

  window.addEventListener("scroll", onTeachScroll, { passive: true });
  window.addEventListener("resize", onTeachScroll, { passive: true });
  syncTeachTheme();
}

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
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  });
});
