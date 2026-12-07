// Homepage interactions: situations (tabs on desktop, accordion on phone), hero board shortcuts,
// phone menu closing on anchor tap, phone bottom bar. Content stays usable without this script.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const sits = document.querySelector<HTMLElement>("[data-sits]");
const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>(".sit__btn"));
const desktop = window.matchMedia("(min-width: 1024px)");

function openSituation(id: string, toggle = false): void {
  const target = document.getElementById(`sit-btn-${id}`) as HTMLButtonElement | null;
  if (!target) return;
  const wasOpen = target.getAttribute("aria-expanded") === "true";
  if (wasOpen && toggle && !desktop.matches) {
    target.setAttribute("aria-expanded", "false");
    return;
  }
  if (wasOpen) return;
  sits?.classList.add("is-switching");
  for (const b of buttons) b.setAttribute("aria-expanded", b === target ? "true" : "false");
}

for (const b of buttons) {
  b.addEventListener("click", () => openSituation(b.id.replace("sit-btn-", ""), true));
}
// Desktop: exactly one situation open at any time.
desktop.addEventListener("change", () => {
  if (desktop.matches && !buttons.some((b) => b.getAttribute("aria-expanded") === "true") && buttons[0]) {
    buttons[0].setAttribute("aria-expanded", "true");
  }
});

for (const link of document.querySelectorAll<HTMLAnchorElement>("[data-open]")) {
  link.addEventListener("click", (e) => {
    const id = link.dataset.open;
    if (!id) return;
    e.preventDefault();
    openSituation(id);
    const scrollTo = desktop.matches ? document.getElementById("situations") : document.getElementById(`sit-btn-${id}`);
    scrollTo?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    document.getElementById(`sit-btn-${id}`)?.focus({ preventScroll: true });
  });
}

const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.addEventListener("click", (e) => {
    if ((e.target as Element).closest("a[href^='#']")) menu.open = false;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
}

const bar = document.querySelector<HTMLElement>("[data-bar]");
const heroActions = document.querySelector<HTMLElement>("[data-hero-actions]");
const contactsEl = document.getElementById("contacts");
if (bar && heroActions && "IntersectionObserver" in window) {
  let heroVisible = true;
  let contactsVisible = false;
  const update = () => bar.classList.toggle("is-shown", !heroVisible && !contactsVisible);
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (en.target === heroActions) heroVisible = en.isIntersecting || en.boundingClientRect.top > 0;
      if (en.target === contactsEl) contactsVisible = en.isIntersecting;
    }
    update();
  });
  io.observe(heroActions);
  if (contactsEl) io.observe(contactsEl);
} else if (bar) {
  bar.classList.add("is-shown");
}
