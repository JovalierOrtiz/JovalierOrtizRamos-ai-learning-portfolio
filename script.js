const nav = document.getElementById("site-nav");
const toggle = document.querySelector(".menu-toggle");
const links = [...nav.querySelectorAll("a")];
const targets = links.map((link) => document.querySelector(link.hash));

/* Mobile menu */
function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    toggle.focus();
  }
});

/* Current section indicator */
let chosen = -1; // Link just followed; wins until the reader scrolls manually.
let queued = false;

function currentIndex() {
  if (chosen !== -1) return chosen;

  const page = document.documentElement;
  if (window.scrollY > 0 && window.scrollY + window.innerHeight >= page.scrollHeight - 2) {
    return targets.length - 1;
  }

  const line = window.innerHeight * 0.25;
  return targets.findLastIndex((target) => target.getBoundingClientRect().top <= line);
}

function updateCurrent() {
  queued = false;
  const current = currentIndex();
  links.forEach((link, index) => {
    if (index === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function queueUpdate() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(updateCurrent);
}

links.forEach((link, index) => {
  link.addEventListener("click", () => {
    chosen = index;
    setMenu(false);
    queueUpdate();
  });
});

["wheel", "touchmove", "keydown", "pointerdown"].forEach((type) => {
  window.addEventListener(type, () => { chosen = -1; }, { passive: true });
});

window.addEventListener("scroll", queueUpdate, { passive: true });
window.addEventListener("resize", queueUpdate);
updateCurrent();
