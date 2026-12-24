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
    screens: ["images/diary-fi-01.jpeg", "images/diary-fi-02.jpeg", "images/diary-fi-03.jpeg"],
    color: "#ffffff",
    brand: "#2a8fd6",
    tagline: "Production-ready journaling app",
    description:
      "A cross-platform diary and journaling app with secure authentication, cloud data storage and a responsive UI. Backed by scalable REST APIs, and published on both Google Play and the Apple App Store.",
    tags: ["Flutter", "Dart", "Node.js", "Express.js", "MongoDB"],
    links: {
      "Get it on Google Play": "https://play.google.com/store/apps/details?id=com.griffonwebstudios.diaryfi_flutter&hl=en_IN",
      "Download on App Store": "https://apps.apple.com/us/app/diaryfi-journal/id1533664839",
    },
  },
  {
    name: "Tripamor",
    icon: "images/tripamor-app-icon.webp",
    screens: ["images/trip-amor-01.jpg", "images/trip-amor-02.jpeg", "images/trip-amor-03.jpeg"],
    color: "#b85a3a",
    brand: "#c4673f",
    tagline: "Travel & trip planning",
    description:
      "A travel companion for discovering new destinations, saving the places you love and planning trips in one place. Built with a smooth, map-friendly interface, secure sign-in and cloud-synced data, so your trips stay with you on any device.",
    tags: ["Flutter", "Dart", "REST APIs", "Maps"],
    links: {
      "Get it on Google Play": "https://play.google.com/store/apps/details?id=com.griffonwebstudios.tripamor_app&hl=en_IN",
      "Download on App Store": "https://apps.apple.com/us/app/trip-amor/id6762349226",
    },
  },
  {
    name: "CGT Home's",
    icon: "images/cgthomes-app-icon.webp",
    screens: ["images/cgt-homes-01.webp", "images/cgt-homes-02.webp", "images/cgt-homes-03.webp"],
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
   Builds: stacking cards
   ================================================ */
const builds = document.getElementById("builds");

const PLAY_ICON = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M4 2.5v19a1 1 0 0 0 1.5.86l16-9.5a1 1 0 0 0 0-1.72l-16-9.5A1 1 0 0 0 4 2.5z"/></svg>`;
const APPLE_ICON = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M16.37 12.5c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.3-.9-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.2-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.8-4.2zM14.1 4.9c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z"/></svg>`;

PROJECTS.forEach((p, i) => {
  const card = document.createElement("article");
  card.className = "build";
  card.style.setProperty("--brand", p.brand);
  card.style.setProperty("--i", i);

  const links = Object.entries(p.links)
    .map(([label, url]) => `<a class="store-btn" href="${url}" target="_blank" rel="noopener">${label.includes("App Store") ? APPLE_ICON : PLAY_ICON}<span>${label}</span></a>`)
    .join("");

  // screenshot 01 sits in the middle, 02 and 03 fan out behind it
  const [s1, s2, s3] = p.screens;

  card.innerHTML = `
    <div class="build-info">
      <div class="build-top">
        <div class="build-icon" style="background:${p.color}">
          <img src="${p.icon}" alt="${p.name} icon" style="transform:scale(${p.zoom || 1})" />
        </div>
        <span class="build-num">0${i + 1}</span>
      </div>
      <h3>${p.name}</h3>
      <p class="build-tagline">${p.tagline}</p>
      <p class="build-desc">${p.description}</p>
      <div class="tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      <div class="build-links">${links}</div>
    </div>
    <div class="build-visual">
      <div class="card-shots">
        <img class="cshot cshot-left" src="${s2}" alt="${p.name} screenshot 2" />
        <img class="cshot cshot-right" src="${s3}" alt="${p.name} screenshot 3" />
        <img class="cshot cshot-center" src="${s1}" alt="${p.name} screenshot 1" />
      </div>
    </div>`;
  builds.appendChild(card);
});

/* ================================================
   Technologies: orbit + legend
   ================================================ */
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/";
const orbit = document.getElementById("orbit");
const legend = document.getElementById("legend");

// inner ring = first group, outer ring = last group
const RINGS = [
  { f: 0.2, dur: 34 },
  { f: 0.33, dur: 48 },
  { f: 0.47, dur: 64 },
];

TECH.forEach((group, g) => {
  const { f, dur } = RINGS[g];
  const ring = document.createElement("div");
  ring.className = "orbit-ring";
  ring.dataset.group = g;
  ring.style.setProperty("--f", f);
  ring.style.setProperty("--dur", `${dur}s`);
  // alternate the spin direction per ring
  ring.style.setProperty("--dir", g % 2 ? "reverse" : "normal");
  ring.style.setProperty("--rdir", g % 2 ? "normal" : "reverse");

  ring.innerHTML = group.items
    .map((t, k) => {
      const angle = (360 / group.items.length) * k + g * 20;
      return `
      <div class="orbit-item" style="--a:${angle}deg">
        <span class="orbit-logo" data-name="${t.name}">
          <img src="${DEVICON}${t.icon}.svg" alt="${t.name}" loading="lazy" />
        </span>
      </div>`;
    })
    .join("");
  orbit.appendChild(ring);

  const row = document.createElement("div");
  row.className = "legend-group";
  row.dataset.group = g;
  row.innerHTML = `
    <div class="legend-head">
      <span class="legend-ring">${["Inner", "Middle", "Outer"][g]} ring</span>
      <h3>${group.title} <sup>${group.items.length}</sup></h3>
    </div>
    <p class="legend-note">${group.note}</p>
    <p class="legend-items">${group.items.map((t) => `<span>${t.name}</span>`).join(' <i>·</i> ')}</p>`;
  legend.appendChild(row);

  // hovering a legend group highlights its ring
  row.addEventListener("mouseenter", () => orbit.setAttribute("data-focus", g));
  row.addEventListener("mouseleave", () => orbit.removeAttribute("data-focus"));
});

/* ================================================
   Journey: timeline fills as you scroll
   ================================================ */
const timeline = document.getElementById("timeline");
const timelineProgress = document.getElementById("timelineProgress");
const tlItems = [...timeline.querySelectorAll(".tl-item")];

function updateTimeline() {
  const r = timeline.getBoundingClientRect();
  const trigger = window.innerHeight * 0.6;
  const p = Math.min(1, Math.max(0, (trigger - r.top) / r.height));
  timelineProgress.style.height = p * 100 + "%";
  tlItems.forEach((item) => {
    item.classList.toggle("active", item.querySelector(".tl-dot").getBoundingClientRect().top < trigger);
  });
}
window.addEventListener("scroll", updateTimeline, { passive: true });
window.addEventListener("resize", updateTimeline);
updateTimeline();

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
   Word-by-word text reveal
   ================================================ */
// Wraps every word in <span class="w"><span>word</span></span> so it can slide up.
function splitWords(el) {
  let i = 0;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.appendChild(document.createTextNode(" "));
          const w = document.createElement("span");
          w.className = "w";
          w.innerHTML = `<span style="--i:${i++}">${part}</span>`;
          frag.appendChild(w);
        });
        child.replaceWith(frag);
      } else if (child.classList && child.classList.contains("flip")) {
        // the flipping word has its own slide-in animation, so leave it alone
      } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== "BR") {
        walk(child);
      }
    });
  };
  walk(el);
  el.classList.add("split");
}

const heroTitle = document.querySelector(".hero h1");
splitWords(heroTitle);
requestAnimationFrame(() => setTimeout(() => heroTitle.classList.add("in"), 150));

document.querySelectorAll(".section-head h2").forEach(splitWords);

/* ================================================
   Hero: floating elements follow the mouse a little
   ================================================ */
const floats = [...document.querySelectorAll(".hero .float")];
const hero = document.getElementById("hero");

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  hero.addEventListener("mousemove", (e) => {
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    floats.forEach((el) => {
      const d = Number(el.dataset.depth);
      el.style.transform = `translate(${x * d}px, ${y * d}px)`;
    });
  });
  hero.addEventListener("mouseleave", () => floats.forEach((el) => (el.style.transform = "")));
}

/* ================================================
   Custom cursor (mouse/trackpad only)
   ================================================ */
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  let mx = -100, my = -100, rx = -100, ry = -100;

  document.body.classList.add("has-cursor");

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px)`;
  });

  // ring follows with a smooth delay
  (function follow() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(follow);
  })();

  // grow the ring over anything clickable
  document.addEventListener("mouseover", (e) => {
    document.body.classList.toggle("cursor-hover", !!e.target.closest("a, button, .slider-knob, .orbit-logo"));
  });
  document.addEventListener("mousedown", () => document.body.classList.add("cursor-down"));
  document.addEventListener("mouseup", () => document.body.classList.remove("cursor-down"));
  document.addEventListener("mouseleave", () => document.body.classList.add("cursor-hidden"));
  document.addEventListener("mouseenter", () => document.body.classList.remove("cursor-hidden"));
}

/* ================================================
   Reveal sections on scroll
   ================================================ */
const revealTargets = document.querySelectorAll(".section-head, .build-info, .build-visual, .orbit-wrap, .tl-item, .contact-box");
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
