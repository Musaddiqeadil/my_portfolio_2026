/* ================================================
   EDIT YOUR CONTENT HERE
   ================================================ */

const EMAIL = "musaddiqeadil@gmail.com";

// Each project becomes a card in the Builds section.
// "icon" is an image path, "color" is the background behind it,
// "brand" tints the card, and "zoom" enlarges a small logo inside its icon.
const PROJECTS = [
  {
    name: "DiaryFi",
    icon: "images/Diaryfi-app-icon.webp",
    color: "#ffffff",
    brand: "#2a8fd6",
    tagline: "Production-ready journaling app",
    description:
      "A cross-platform diary and journaling app with secure authentication, cloud data storage and a responsive UI. Backed by scalable REST APIs, and published on both Google Play and the Apple App Store.",
    tags: ["Flutter", "Dart", "Node.js", "Express.js", "MongoDB"],
    links: { "Get it on Google Play": "https://play.google.com/store/apps/details?id=com.griffonwebstudios.diaryfi_flutter&hl=en_IN" },
  },
  {
    name: "Tripamor",
    icon: "images/tripamor-app-icon.webp",
    color: "#b85a3a",
    brand: "#c4673f",
    tagline: "Travel & trip planning",
    description:
      "A travel companion for discovering new destinations, saving the places you love and planning trips in one place. Built with a smooth, map-friendly interface, secure sign-in and cloud-synced data, so your trips stay with you on any device.",
    tags: ["Flutter", "Dart", "REST APIs", "Maps"],
    links: { "Get it on Google Play": "https://play.google.com/store/apps/details?id=com.griffonwebstudios.tripamor_app&hl=en_IN" },
  },
  {
    name: "CGT Home's",
    icon: "images/cgthomes-app-icon.webp",
    color: "#142a37",
    brand: "#2bb3e6",
    zoom: 1.3,
    tagline: "Delivering happiness to your home",
    description:
      "A shopping app to order thousands of products at great prices, with free delivery over ₹300 and cash on delivery. I built and maintained its mobile interfaces in Flutter and integrated REST APIs and backend services for smooth data management.",
    tags: ["Flutter", "Dart", "REST APIs"],
    links: { "Get it on Google Play": "https://play.google.com/store/apps/details?id=com.cgthomes.app&hl=en_IN" },
  },
];

// Technologies, grouped. "icon" is the Devicon name: folder/file (without .svg)
const TECH = [
  {
    title: "Mobile",
    note: "Cross-platform apps for Android & iOS",
    items: [
      { name: "Flutter", icon: "flutter/flutter-original" },
      { name: "Dart", icon: "dart/dart-original" },
      { name: "React Native", icon: "react/react-original" },
      { name: "Android", icon: "android/android-original" },
      { name: "iOS", icon: "apple/apple-original" },
    ],
  },
  {
    title: "Backend",
    note: "APIs, auth and data that scale",
    items: [
      { name: "Node.js", icon: "nodejs/nodejs-original" },
      { name: "Express.js", icon: "express/express-original" },
      { name: "MongoDB", icon: "mongodb/mongodb-original" },
      { name: "Firebase", icon: "firebase/firebase-original" },
    ],
  },
  {
    title: "Tools & Design",
    note: "Shipping, testing and making it look good",
    items: [
      { name: "Git", icon: "git/git-original" },
      { name: "GitHub", icon: "github/github-original" },
      { name: "VS Code", icon: "vscode/vscode-original" },
      { name: "Android Studio", icon: "androidstudio/androidstudio-original" },
      { name: "Xcode", icon: "xcode/xcode-original" },
      { name: "Postman", icon: "postman/postman-original" },
      { name: "Figma", icon: "figma/figma-original" },
      { name: "Canva", icon: "canva/canva-original" },
    ],
  },
];

// Words that flip in the hero headline: "I build apps for ___"
const FLIP_WORDS = ["iOS.", "Android.", "startups.", "people.", "you."];

document.getElementById("year").textContent = new Date().getFullYear();

/* ================================================
   Mobile menu
   ================================================ */
const statusbar = document.getElementById("statusbar");
const menuBtn = document.getElementById("menuBtn");

function setMenu(open) {
  statusbar.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuBtn.addEventListener("click", () => setMenu(!statusbar.classList.contains("open")));
document.querySelectorAll("#nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("click", (e) => !statusbar.contains(e.target) && setMenu(false));
window.addEventListener("scroll", () => setMenu(false), { passive: true });

/* ================================================
   Flipping word in the hero
   ================================================ */
const flipWord = document.querySelector("#flip .flip-word");
let flipIndex = 0;

setInterval(() => {
  flipWord.classList.add("out");
  setTimeout(() => {
    flipIndex = (flipIndex + 1) % FLIP_WORDS.length;
    flipWord.textContent = FLIP_WORDS[flipIndex];
    flipWord.classList.remove("out");
    // restart the slide-in animation
    flipWord.style.animation = "none";
    void flipWord.offsetWidth;
    flipWord.style.animation = "";
  }, 350);
}, 2200);

/* ================================================
   Builds: one card per project
   ================================================ */
const builds = document.getElementById("builds");

const PLAY_ICON = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M4 2.5v19a1 1 0 0 0 1.5.86l16-9.5a1 1 0 0 0 0-1.72l-16-9.5A1 1 0 0 0 4 2.5z"/></svg>`;

PROJECTS.forEach((p, i) => {
  const card = document.createElement("article");
  card.className = "build";
  card.style.setProperty("--brand", p.brand);

  const links = Object.entries(p.links)
    .map(([label, url]) => `<a class="store-btn" href="${url}" target="_blank" rel="noopener">${PLAY_ICON}<span>${label}</span></a>`)
    .join("");

  card.innerHTML = `
    <div class="build-head">
      <div class="build-icon" style="background:${p.color}">
        <img src="${p.icon}" alt="${p.name} icon" style="transform:scale(${p.zoom || 1})" />
      </div>
      <div>
        <h3>${p.name}</h3>
        <p class="build-tagline">${p.tagline}</p>
      </div>
      <span class="build-num">0${i + 1}</span>
    </div>
    <div class="build-body">
      <p class="build-desc">${p.description}</p>
      <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      ${links}
    </div>`;
  builds.appendChild(card);
});

/* ================================================
   Technologies: grouped cards with real logos
   ================================================ */
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
const techGroups = document.getElementById("techGroups");

TECH.forEach((group) => {
  const card = document.createElement("div");
  card.className = "tech-group";
  card.innerHTML = `
    <div class="tech-group-info">
    <div class="tech-group-head">
      <h3>${group.title}</h3>
      <span class="tech-count">${group.items.length}</span>
    </div>
    <p class="tech-note">${group.note}</p>
    </div>
    <ul class="tech-list">
      ${group.items
        .map(
          (t) => `
        <li class="tech">
          <img src="${DEVICON}${t.icon}.svg" alt="" loading="lazy" />
          <span>${t.name}</span>
        </li>`
        )
        .join("")}
    </ul>`;
  techGroups.appendChild(card);
});

/* ================================================
   Slide to say hi
   ================================================ */
const slider = document.getElementById("slider");
const knob = document.getElementById("sliderKnob");
let dragging = false;
let startX = 0;
let offset = 0;

const maxOffset = () => slider.clientWidth - knob.offsetWidth - 12;

knob.addEventListener("pointerdown", (e) => {
  dragging = true;
  startX = e.clientX - offset;
  knob.classList.remove("snap");
  knob.setPointerCapture(e.pointerId);
});

knob.addEventListener("pointermove", (e) => {
  if (!dragging) return;
  offset = Math.min(maxOffset(), Math.max(0, e.clientX - startX));
  knob.style.transform = `translateX(${offset}px)`;
});

knob.addEventListener("pointerup", () => {
  dragging = false;
  knob.classList.add("snap");

  if (offset > maxOffset() * 0.85) {
    // unlocked
    knob.style.transform = `translateX(${maxOffset()}px)`;
    knob.textContent = "✉️";
    slider.classList.add("done");
    window.location.href = `mailto:${EMAIL}?subject=Hi! Let's build an app`;
    setTimeout(resetSlider, 2000);
  } else {
    resetSlider();
  }
});

function resetSlider() {
  offset = 0;
  knob.classList.add("snap");
  knob.style.transform = "translateX(0)";
  knob.textContent = "👋";
  slider.classList.remove("done");
}

/* ================================================
   Reveal sections on scroll
   ================================================ */
const revealTargets = document.querySelectorAll(".section-head, .build, .tech-group, .changelog li, .slider, .contact-card");
revealTargets.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealTargets.forEach((el) => observer.observe(el));
