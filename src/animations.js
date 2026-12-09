// src/animations.js
// Attaches scroll-reveal and scroll-progress behaviour by class name, so no
// component markup or logic needs to change. Re-scans on DOM changes so
// re-rendered items (e.g. filtered project cards) animate in too.

const REVEAL_TARGETS = [
  [".section-label", "up"],
  [".section-title", "up"],
  [".skills__intro", "up"],
  [".about__text", "up"],
  [".about__highlight-card", "scale"],
  [".about__lang-box", "up"],
  [".about__links", "up"],
  [".exp__item", "left"],
  [".projects__filters", "up"],
  [".project-card", "scale"],
  [".skill-group", "up"],
  [".edu__card", "up"],
  [".cert__card", "up"],
  [".contact__left", "left"],
  [".contact__right", "right"],
  [".footer__top", "up"],
];

const STAGGER = 0.08;
const MAX_STAGGER = 0.48;

const TEXT_REVEAL_TARGETS = [
  ".section-title",
  ".hero__bio",
  ".about__text",
];

function splitTextIntoWords() {
  TEXT_REVEAL_TARGETS.forEach((selector) => {
    document.querySelectorAll(selector).forEach((element) => {
      if (element.dataset.wordsReady) return;
      element.dataset.wordsReady = "true";

      const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      const textNodes = [];
      let node;
      while ((node = walker.nextNode())) {
        if (node.nodeValue.trim()) textNodes.push(node);
      }

      textNodes.forEach((textNode) => {
        const fragment = document.createDocumentFragment();
        textNode.nodeValue.split(/(\s+)/).forEach((part) => {
          if (/\s+/.test(part)) {
            fragment.appendChild(document.createTextNode(part));
            return;
          }
          const word = document.createElement("span");
          word.className = "text-word";
          word.textContent = part;
          word.style.setProperty("--word-delay", `${Math.min(fragment.childNodes.length * 0.035, 0.7)}s`);
          fragment.appendChild(word);
        });
        textNode.replaceWith(fragment);
      });
    });
  });
}

function initRoleTyping() {
  const target = document.querySelector(".hero__title");
  if (!target || target.dataset.roleTyping) return;

  target.dataset.roleTyping = "true";
  target.setAttribute("aria-live", "polite");
  target.classList.add("is-typing");

  const roles = [
    "Application Developer",
    "Flutter Developer",
    "Mobile App Developer",
    "Cross-Platform Developer",
  ];
  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  const tick = () => {
    const role = roles[roleIndex];
    target.textContent = role.slice(0, characterIndex);

    if (!deleting && characterIndex < role.length) {
      characterIndex += 1;
      window.setTimeout(tick, 62);
    } else if (!deleting) {
      deleting = true;
      window.setTimeout(tick, 1500);
    } else if (characterIndex > 0) {
      characterIndex -= 1;
      window.setTimeout(tick, 32);
    } else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      window.setTimeout(tick, 260);
    }
  };

  window.setTimeout(tick, 900);
}

function initMagneticButtons() {
  document.querySelectorAll(".hero__actions .btn, .resume-section__button").forEach((button) => {
    if (button.dataset.magnetic) return;
    button.dataset.magnetic = "true";

    button.addEventListener("pointermove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
      button.style.setProperty("--mag-x", `${x.toFixed(2)}px`);
      button.style.setProperty("--mag-y", `${y.toFixed(2)}px`);
    });

    button.addEventListener("pointerleave", () => {
      button.style.setProperty("--mag-x", "0px");
      button.style.setProperty("--mag-y", "0px");
    });
  });
}

export function initAnimations() {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.documentElement.classList.add("js-anim");

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-revealed", "");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  const scan = () => {
    splitTextIntoWords();
    REVEAL_TARGETS.forEach(([selector, direction]) => {
      document.querySelectorAll(selector).forEach((el) => {
        if (el.hasAttribute("data-reveal")) return;
        el.setAttribute("data-reveal", direction);
        const siblings = el.parentElement
          ? Array.from(el.parentElement.children).filter((c) => c.matches(selector))
          : [el];
        const delay = Math.min(siblings.indexOf(el) * STAGGER, MAX_STAGGER);
        el.style.setProperty("--reveal-delay", `${delay}s`);
        io.observe(el);
      });
    });
  };

  let scheduled = false;
  const scheduleScan = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      scan();
    });
  };

  const bar = document.createElement("div");
  bar.className = "scroll-progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.appendChild(bar);

  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? window.scrollY / max : 0;
    bar.style.setProperty("--scroll-progress", progress.toFixed(4));
    document.documentElement.style.setProperty("--hero-parallax", Math.min(window.scrollY, 900).toFixed(2));
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);

  const start = () => {
    scan();
    initRoleTyping();
    initMagneticButtons();
    updateProgress();
    new MutationObserver(scheduleScan).observe(document.getElementById("root") || document.body, {
      childList: true,
      subtree: true,
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    requestAnimationFrame(start);
  }
}
