// Mobile menu toggle
const burger = document.getElementById('navBurger');
const links = document.querySelector('.nav__links');

if (burger && links) {
  burger.addEventListener('click', () => {
    const isOpen = links.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });
}

// Fuse spark: travels down the spine wire as the visitor scrolls,
// mirroring how far through the "flow" of the page they are.
const spark = document.querySelector('.fuse-spine__spark');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function positionSpark() {
  if (!spark) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
  // The spine is a fixed element spanning 0–100vh, so the spark travels that same range.
  spark.style.top = `${progress * window.innerHeight}px`;
}

if (spark) {
  positionSpark();
  window.addEventListener('scroll', positionSpark, { passive: true });
  window.addEventListener('resize', positionSpark);
}

// Fade sections in as they enter the viewport
if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const revealTargets = document.querySelectorAll('.card, .processo__item, .contato__card');
  revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(el => observer.observe(el));
}
