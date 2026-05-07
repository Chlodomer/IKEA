const pages = [
  {
    nav: "Cover",
    kicker: "Manual page 01",
    title: "MARIUS Stool Assembly",
    copy: "A clearer, web-friendly version of the original instruction booklet. Move through it like a printed manual.",
    notes: ["Finished target: one round stool, four legs, stable seat.", "Use the arrows, dots, or keyboard keys to leaf through."],
    visual: `<img class="manual-image" src="./manual-pages/page-1.png" alt="Line drawing of the assembled MARIUS stool" />`,
  },
  {
    nav: "Safety",
    kicker: "Before you start",
    title: "Read this before building",
    copy: "The manual gives two main warnings: do not use a powered screwdriver, and do not stand on the stool.",
    notes: ["Missing or unclear part? Contact IKEA instead of forcing it.", "Maximum load: 110 kg / 242.5 lb."],
    visual: `<div class="warning-strip">
      <div class="warning-card"><span>✕</span>No drill</div>
      <div class="warning-card"><span>110</span>kg max</div>
    </div>`,
  },
  {
    nav: "Parts",
    kicker: "Parts check",
    title: "Lay out every piece",
    copy: "Before assembling, place all pieces where you can see them. The original manual shows the exact quantities.",
    notes: ["4 screws and 4 round spacer pieces.", "1 nut, 1 large bolt, and 1 supplied wrench."],
    visual: `<div class="parts-grid">
      <div class="part"><img src="./public/assets/clean-screw.png" alt="Screw" /><span>4x screws</span></div>
      <div class="part"><img src="./public/assets/clean-spacer.png" alt="Round spacer" /><span>4x spacers</span></div>
      <div class="part"><img src="./public/assets/clean-nut.png" alt="Nut" /><span>1x nut</span></div>
      <div class="part"><img src="./public/assets/clean-bolt.png" alt="Large bolt" /><span>1x bolt</span></div>
      <div class="part"><img src="./public/assets/clean-wrench.png" alt="Wrench" /><span>1x wrench</span></div>
    </div>`,
  },
  {
    nav: "Build",
    kicker: "Step 01",
    title: "Join the leg frame",
    copy: "Insert the large bolt through the frame connection, then add the nut from below.",
    notes: ["The flat head of the bolt stays on top.", "Use the supplied wrench to tighten the nut."],
    visual: `<div class="step-visual"><img src="./manual-pages/page-3.png" alt="Manual page showing step 1 and step 2" /></div>`,
  },
  {
    nav: "Build",
    kicker: "Step 02",
    title: "Attach the seat",
    copy: "Turn the leg frame upside down over the seat plate. Line up the four screw holes before tightening anything.",
    notes: ["Use the 4 screws through the round spacer pieces.", "Start each screw first, then tighten evenly."],
    visual: `<div class="step-visual"><img src="./manual-pages/page-3.png" alt="Manual detail showing screws attaching the seat" /></div>`,
  },
  {
    nav: "Build",
    kicker: "Step 03",
    title: "Tighten and test",
    copy: "Tighten the center nut firmly with the wrench, then set the stool down and check that all legs sit evenly.",
    notes: ["If it wobbles, re-check the screws and center nut.", "The stool is for sitting only, not standing."],
    visual: `<div class="step-visual"><img src="./manual-pages/page-4.png" alt="Manual page showing final tightening and stability check" /></div>`,
  },
];

const book = document.querySelector(".book");
const kicker = document.querySelector("#page-kicker");
const title = document.querySelector("#page-title");
const copy = document.querySelector("#page-copy");
const actions = document.querySelector("#page-actions");
const visual = document.querySelector("#visual-card");
const number = document.querySelector("#page-number");
const dots = document.querySelector(".page-dots");
const chapterButtons = [...document.querySelectorAll(".chapter-button")];
const prev = document.querySelector(".page-tab--prev");
const next = document.querySelector(".page-tab--next");

let currentPage = 0;

const renderDots = () => {
  dots.innerHTML = pages
    .map((_, index) => `<button class="dot${index === currentPage ? " is-active" : ""}" data-page="${index}" aria-label="Go to page ${index + 1}"></button>`)
    .join("");
};

const renderNotes = (notes) => {
  actions.innerHTML = notes
    .map((note, index) => `<div class="manual-note"><strong>${index + 1}</strong><span>${note}</span></div>`)
    .join("");
};

const syncChapters = () => {
  chapterButtons.forEach((button) => {
    const target = Number(button.dataset.page);
    button.classList.toggle("is-active", target === currentPage || (button.textContent === "Build" && currentPage >= 3));
  });
};

const showPage = (index) => {
  currentPage = (index + pages.length) % pages.length;
  const page = pages[currentPage];

  book.classList.remove("is-turning");
  window.requestAnimationFrame(() => book.classList.add("is-turning"));

  kicker.textContent = page.kicker;
  title.textContent = page.title;
  copy.textContent = page.copy;
  visual.innerHTML = page.visual;
  number.textContent = `${String(currentPage + 1).padStart(2, "0")} / ${String(pages.length).padStart(2, "0")}`;
  renderNotes(page.notes);
  renderDots();
  syncChapters();
};

prev.addEventListener("click", () => showPage(currentPage - 1));
next.addEventListener("click", () => showPage(currentPage + 1));

dots.addEventListener("click", (event) => {
  const dot = event.target.closest("[data-page]");
  if (dot) showPage(Number(dot.dataset.page));
});

chapterButtons.forEach((button) => {
  button.addEventListener("click", () => showPage(Number(button.dataset.page)));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showPage(currentPage - 1);
  if (event.key === "ArrowRight") showPage(currentPage + 1);
});

showPage(0);
