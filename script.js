/* CLOCK */
function updateClock() {
  const now = new Date();
  document.getElementById("lock-time").textContent =
    now.toLocaleTimeString("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });

  document.getElementById("lock-date").textContent =
    now.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long"
    });
}
setInterval(updateClock, 1000);
updateClock();

/* ----------------------------- */
/*     SWIPE UNLOCK              */
/* ----------------------------- */

const handle = document.querySelector(".swipe-handle");
const track = document.querySelector(".swipe-track");

let dragging = false;
let offsetX = 0;

/* Start drag */
function startDrag(clientX) {
  dragging = true;
  offsetX = clientX - (parseInt(handle.style.left) || 4);
}

/* Drag */
function moveDrag(clientX) {
  if (!dragging) return;

  const rect = track.getBoundingClientRect();
  const max = rect.width - handle.offsetWidth - 4;

  let pos = clientX - offsetX;
  pos = Math.max(4, Math.min(pos, max));

  handle.style.left = pos + "px";
}

/* End drag */
function endDrag() {
  if (!dragging) return;
  dragging = false;

  const rect = track.getBoundingClientRect();
  const current = parseInt(handle.style.left) || 4;

  if (current > rect.width * 0.65) {
    document.body.classList.remove("locked");
    document.body.classList.add("unlocked");
    setTimeout(() => (handle.style.left = "4px"), 400);
  } else {
    handle.style.left = "4px";
  }
}

/* Desktop */
handle.addEventListener("mousedown", e => startDrag(e.clientX));
document.addEventListener("mousemove", e => moveDrag(e.clientX));
document.addEventListener("mouseup", endDrag);

/* Mobile */
handle.addEventListener(
  "touchstart",
  e => {
    startDrag(e.touches[0].clientX);
  },
  { passive: true }
);

handle.addEventListener(
  "touchmove",
  e => {
    if (!dragging) return;
    e.preventDefault(); // bloque juste pendant le drag, pas tout le site
    moveDrag(e.touches[0].clientX);
  },
  { passive: false }
);

handle.addEventListener("touchend", endDrag);

/* ----------------------------- */
/*     WAKE SCREEN ANIMATION     */
/* ----------------------------- */
window.addEventListener("load", () => {
  const wake = document.querySelector(".wake-overlay");
  setTimeout(() => {
    wake.classList.add("awake");
  }, 150);
});

/* ----------------------------- */
/*     NAV LOCK → retour lock    */
/* ----------------------------- */

const navLockBtn = document.querySelector(".nav-lock-icon");
if (navLockBtn) {
  navLockBtn.addEventListener("click", () => {
    document.body.classList.remove("unlocked");
    document.body.classList.remove("show-floating-nav");
    document.body.classList.add("locked");
    handle.style.left = "4px";
    window.scrollTo({ top: 0, behavior: "instant" });
  });
}

/* ----------------------------- */
/*     NAV FLOTTANTE – scroll    */
/* ----------------------------- */

function updateFloatingNavVisibility() {
  const body = document.body;

  if (!body.classList.contains("unlocked")) {
    body.classList.remove("show-floating-nav");
    return;
  }

  if (window.scrollY > 200) {
    body.classList.add("show-floating-nav");
  } else {
    body.classList.remove("show-floating-nav");
  }
}

window.addEventListener("scroll", updateFloatingNavVisibility);

/* ============================= */
/*     LOGIQUE PROJETS / DETAIL  */
/* ============================= */

const projects = {
  uddan: {
    tag: "INTERNSHIP · WEB & MOBILE",
    title: "UDDAN Website Redesign",
    desc: "I redesigned UDDAN'S internal platform where workers log their hours to get paid. I created a mobile-first version, then adapted it for desktop.",
    images: ["app_uddan_1.jpg", "app_uddan_2.jpg", "app_uddan_3.jpg"]
  },
  ans: {
    tag: "PERSONAL PROJECT · APP",
    title: "Ans Appointment App",
    desc: "I created an application for the city of Ans to help citizens book appointments more easily. I started by analysing user behaviour and creating personas, which helped me identify key friction points especially for older users booking appointments with the city.",
    images: ["personas.jpg", "parcours.jpg", "wireframe.jpg"]
  },
  snack: {
    tag: "GROUP PROJECT · KIOSK UI",
    title: "Snack Ordering Kiosk",
    desc: "For this group project, we created a self-service ordering kiosk for a snack in Brussels. I worked on the UI/UX by analysing user needs, defining key flows, and designing a fast, intuitive interface that helps customers place their orders quickly and without confusion.",
    images: ["borne_1.jpg", "borne_2.jpg", "borne_3.jpg"]
  },
  brochure: {
    tag: "GRAPHIC DESIGN",
    title: "TMS Brochure Design",
    desc: "I designed a clean and modern brochure available in three languages : Portuguese, French, and English, ensuring a clear structure and consistent visual identity across all versions.",
    images: ["brochure_2.jpg"]
  },
  kinepolis: {
    tag: "SCHOOL EXAM · MOBILE APP",
    title: "Kinepolis App Redesign",
    desc: "Project – modernizing the movie booking experience.",
    images: ["placeholder_kinepolis.jpg"]
  },
  a314: {
    tag: "CLIENT WORK · WEBSITE",
    title: "A314 Lab Website",
    desc: "Website redesign for A314 Lab.",
    images: ["placeholder_a314.jpg"]
  }
};

/* Sélection des éléments */
const cards = document.querySelectorAll(".project-card");
const grid = document.getElementById("projectsGrid");
const detailSection = document.getElementById("projectDetail");
const aboutSection = document.getElementById("about");
const introSection = document.querySelector(".light-intro");

const detailImg = document.getElementById("detailImage");
const detailTag = document.getElementById("detailTag");
const detailTitle = document.getElementById("detailTitle");
const detailDesc = document.getElementById("detailDesc");
const detailCount = document.getElementById("detailCount");

const backBtn = document.getElementById("detailBack");
const arrowLeft = document.getElementById("arrowLeft");
const arrowRight = document.getElementById("arrowRight");

const aboutBtn = document.querySelector(".nav-about-btn");
const projectsBtn = document.querySelector(".nav-projects-btn");

let currentProjectKey = null;
let currentIndex = 0;

/* Helpers */
function showGrid() {
  grid.style.display = "flex";
  detailSection.classList.remove("active");
  aboutSection.classList.remove("active");

  if (introSection) {
    introSection.style.display = "block"; // réaffiche le titre
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
  updateFloatingNavVisibility();
}

function showAbout() {
  grid.style.display = "none";
  detailSection.classList.remove("active");
  aboutSection.classList.add("active");

  if (introSection) {
    introSection.style.display = "none"; // cache le titre
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
  updateFloatingNavVisibility();
}

function renderDetail() {
  if (!currentProjectKey) return;
  const data = projects[currentProjectKey];
  if (!data) return;

  const imgs = data.images;

  detailImg.style.opacity = 0;
  setTimeout(() => {
    detailImg.src = imgs[currentIndex];
    detailImg.alt = data.title;
    detailImg.style.opacity = 1;
  }, 150);

  detailTag.textContent = data.tag;
  detailTitle.textContent = data.title;
  detailDesc.textContent = data.desc;
  detailCount.textContent = `${currentIndex + 1} / ${imgs.length}`;
}

function openProject(key) {
  currentProjectKey = key;
  currentIndex = 0;

  grid.style.display = "none";
  aboutSection.classList.remove("active");
  if (introSection) {
    introSection.style.display = "none";
  }

  detailSection.classList.add("active");
  renderDetail();
  window.scrollTo({ top: 0, behavior: "smooth" });
  updateFloatingNavVisibility();
}

/* Click sur une card */
cards.forEach(card => {
  card.addEventListener("click", () => {
    const key = card.dataset.project;
    if (!projects[key]) return;
    openProject(key);
  });
});

/* Flèches slider */
arrowLeft.addEventListener("click", () => {
  if (!currentProjectKey) return;
  const imgs = projects[currentProjectKey].images;
  currentIndex = (currentIndex - 1 + imgs.length) % imgs.length;
  renderDetail();
});

arrowRight.addEventListener("click", () => {
  if (!currentProjectKey) return;
  const imgs = projects[currentProjectKey].images;
  currentIndex = (currentIndex + 1) % imgs.length;
  renderDetail();
});

/* Click sur image → next */
detailImg.addEventListener("click", () => {
  if (!currentProjectKey) return;
  const imgs = projects[currentProjectKey].images;
  currentIndex = (currentIndex + 1) % imgs.length;
  renderDetail();
});

/* Bouton retour */
backBtn.addEventListener("click", () => {
  showGrid();
});

/* Nav About */
if (aboutBtn) {
  aboutBtn.addEventListener("click", () => {
    showAbout();
  });
}

/* Nav Projects */
if (projectsBtn) {
  projectsBtn.addEventListener("click", () => {
    showGrid();
  });
}

/* Par défaut => grid visible après unlock (logique déjà gérée par CSS) */
showGrid();
