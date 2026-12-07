/* ---------- Textes FR / EN ---------- */
const TEXT = {
  fr: {
    stamp: "pour toi ✿", years: "ans", eyebrow: "Un bouquet de mots pour",
    flowersTitle: "Le langage des fleurs",
    flowers1: "On dit que chaque fleur a son propre langage. La rose parle d'affection, la pivoine de bonheur, le jasmin de douceur et le tournesol de lumière.",
    flowers2: "S'il fallait choisir une seule fleur pour toi, ce serait impossible. Il faudrait un bouquet entier, un peu de chaque couleur, parce qu'une seule ne suffirait pas à dire tout ce que tu apportes autour de toi.",
    f1n: "Rose", f1m: "l'affection", f2n: "Pivoine", f2m: "le bonheur",
    f3n: "Jasmin", f3m: "la douceur", f4n: "Tournesol", f4m: "la lumière",
    letterTitle: "Chère Najlae,",
    l1: "25 ans, c’est le début d’une nouvelle et magnifique aventure. Je te souhaite une vie remplie de bonheur, de belles surprises et de rêves qui deviennent réalité. Que chaque jour t’apporte une nouvelle raison de sourire, que tes ambitions te mènent toujours plus loin et que tu sois entourée de personnes qui t’aiment sincèrement.",
    l2: "Tu es une personne précieuse, avec cette belle énergie qui rend les moments plus agréables et les souvenirs plus beaux. Ne change jamais cette belle personnalité qui te rend unique. Profite pleinement de cette nouvelle année, elle mérite d’être aussi belle que toi.",
    l3: "Joyeux 25ᵉ anniversaire ! Que le meilleur reste à venir. ❤️",
    photosTitle: "Nos souvenirs", addPhotos: "Ajouter des photos",
    emptyPhoto: "Ajoute une photo ici", caption: "Souvenir",
    deletePhoto: "Supprimer cette photo",
    hint: "Les photos ajoutées ici restent sur cet appareil seulement.",
    footer: "Fait avec soin, rien que pour toi.",
    music: "Musique d’anniversaire", musicPlaying: "En lecture — appuie pour arrêter",
    musicError: "Impossible de lire la musique sur cet appareil.",
    prev: "Précédent", next: "Suivant"
  },
  en: {
    stamp: "for you ✿", years: "years", eyebrow: "A bouquet of words for",
    flowersTitle: "The language of flowers",
    flowers1: "They say every flower speaks its own language. The rose speaks of affection, the peony of happiness, jasmine of gentleness and the sunflower of light.",
    flowers2: "Choosing just one flower for you would be impossible. It would take a whole bouquet, a little of every colour, because a single one could never say everything you bring to the people around you.",
    f1n: "Rose", f1m: "affection", f2n: "Peony", f2m: "happiness",
    f3n: "Jasmine", f3m: "gentleness", f4n: "Sunflower", f4m: "light",
    letterTitle: "Dear Najlae,",
    l1: "Twenty-five is the beginning of a new and wonderful adventure. I wish you a life filled with happiness, lovely surprises and dreams coming true. May every day bring you a new reason to smile, may your ambitions take you further, and may you always be surrounded by people who truly love you.",
    l2: "You are a precious person, with a beautiful energy that makes every moment brighter and every memory more special. Never change the wonderful personality that makes you unique. Enjoy this new year to the fullest; it deserves to be as beautiful as you are.",
    l3: "Happy 25th birthday! May the best be yet to come. ❤️",
    photosTitle: "Our memories", addPhotos: "Add photos",
    emptyPhoto: "Add a photo here", caption: "Memory",
    deletePhoto: "Delete this photo",
    hint: "Photos added here stay on this device only.",
    footer: "Made with care, just for you.",
    music: "Birthday music", musicPlaying: "Playing — press to stop",
    musicError: "Unable to play music on this device.",
    prev: "Previous", next: "Next"
  }
};

/* ---------- Photos ----------
   Dans ton projet local, mets tes images dans un dossier "photos/"
   et ajoute leurs chemins ici, par ex. { src: "photos/1.jpg", caption: "Marrakech 2024" } */
const PHOTOS = [
  { src: "photos/1.jpg", caption: "" },
  { src: "photos/2.jpg", caption: "" },
  { src: "photos/3.jpg", caption: "" },
  { src: "photos/4.jpg", caption: "" },
  { src: "photos/5.jpg", caption: "" }
];

let lang = "fr";
try { lang = localStorage.getItem("najlae-lang") || "fr"; } catch (e) {}

function applyLang(next, animate) {
  const run = () => {
    lang = next;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const v = TEXT[lang][el.dataset.i18n];
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll(".lang button").forEach(b =>
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.getElementById("prev").setAttribute("aria-label", TEXT[lang].prev);
    document.getElementById("next").setAttribute("aria-label", TEXT[lang].next);
    updateMusicStatus();
    renderGallery();
    try { localStorage.setItem("najlae-lang", lang); } catch (e) {}
  };
  const fades = document.querySelectorAll(".fade");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!animate || reduce) return run();
  fades.forEach(f => f.classList.add("out"));
  setTimeout(() => { run(); fades.forEach(f => f.classList.remove("out")); }, 300);
}
document.querySelectorAll(".lang button").forEach(b =>
  b.addEventListener("click", () => { if (b.dataset.lang !== lang) applyLang(b.dataset.lang, true); }));

/* ---------- Musique d'anniversaire ---------- */
const musicButton = document.getElementById("music-btn");
const musicStatus = document.getElementById("music-status");
let musicContext = null;
let musicError = false;

function updateMusicStatus() {
  musicButton.setAttribute("aria-pressed", String(musicContext !== null));
  musicStatus.textContent = musicError ? TEXT[lang].musicError : musicContext ? TEXT[lang].musicPlaying : "";
}

musicButton.addEventListener("click", async () => {
  if (musicContext) {
    const context = musicContext;
    musicContext = null;
    updateMusicStatus();
    try { await context.close(); } catch (error) { console.error("Music could not be stopped:", error); }
    return;
  }

  musicButton.disabled = true;
  musicError = false;
  let context;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) throw new Error("Web Audio is not supported");
    context = new AudioContext();
    if (context.state === "suspended") await context.resume();
    const notes = [
      [392, .25], [392, .25], [440, .5], [392, .5], [523.25, .5], [493.88, 1],
      [392, .25], [392, .25], [440, .5], [392, .5], [587.33, .5], [523.25, 1],
      [392, .25], [392, .25], [783.99, .5], [659.25, .5], [523.25, .5], [493.88, .5], [440, 1],
      [698.46, .25], [698.46, .25], [659.25, .5], [523.25, .5], [587.33, .5], [523.25, 1]
    ];
    let start = context.currentTime + 0.05;
    notes.forEach(([frequency, duration], index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.15, start + 0.02);
      gain.gain.setValueAtTime(0.15, start + duration - 0.04);
      gain.gain.linearRampToValueAtTime(0, start + duration);
      oscillator.connect(gain);
      gain.connect(context.destination);
      if (index === notes.length - 1) oscillator.onended = () => {
        if (musicContext !== context) return;
        musicContext = null;
        updateMusicStatus();
        context.close().catch(error => console.error("Music could not be stopped:", error));
      };
      oscillator.start(start);
      oscillator.stop(start + duration);
      start += duration;
    });
    musicContext = context;
  } catch (error) {
    console.error("Music could not be played:", error);
    musicError = true;
    if (context && context.state !== "closed") {
      try { await context.close(); } catch (closeError) { console.error("Music could not be stopped:", closeError); }
    }
  } finally {
    musicButton.disabled = false;
    updateMusicStatus();
  }
});

/* ---------- Galerie ---------- */
const gallery = document.getElementById("gallery");
const flowerIcon = '<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">' +
  [0,72,144,216,288].map(a => `<ellipse cx="20" cy="11" rx="5.5" ry="9" fill="var(--petal-a)" transform="rotate(${a} 20 20)"/>`).join("") +
  '<circle cx="20" cy="20" r="4.5" fill="var(--rose)"/></svg>';

function renderGallery() {
  const t = TEXT[lang];
  const items = PHOTOS.length ? PHOTOS : [null, null, null];
  gallery.innerHTML = "";
  items.forEach((p, i) => {
    const fig = document.createElement("figure");
    fig.className = "photo";
    const frame = document.createElement("div");
    frame.className = "frame";
    if (p) {
      const img = document.createElement("img");
      img.src = p.src; img.alt = p.caption || `${t.caption} ${i + 1}`;
      frame.appendChild(img);
    } else {
      frame.innerHTML = `<div class="empty">${flowerIcon}<span>${t.emptyPhoto}</span></div>`;
    }
    const cap = document.createElement("figcaption");
    cap.textContent = (p && p.caption) || `${t.caption} n°${i + 1}`;
    fig.append(frame, cap);
    if (p && p.userAdded) {
      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "photo-delete";
      deleteButton.setAttribute("aria-label", t.deletePhoto);
      deleteButton.title = t.deletePhoto;
      deleteButton.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3"/></svg>';
      deleteButton.addEventListener("click", () => {
        URL.revokeObjectURL(p.src);
        PHOTOS.splice(i, 1);
        renderGallery();
      });
      fig.appendChild(deleteButton);
    }
    gallery.appendChild(fig);
  });
}

document.getElementById("photo-input").addEventListener("change", e => {
  const files = [...e.target.files].filter(f => f.type.startsWith("image/"));
  files.forEach(f => PHOTOS.push({ src: URL.createObjectURL(f), caption: "", userAdded: true }));
  renderGallery();
  e.target.value = "";
});

function step(dir) {
  const card = gallery.querySelector(".photo");
  if (!card) return;
  gallery.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: "smooth" });
}
document.getElementById("prev").addEventListener("click", () => step(-1));
document.getElementById("next").addEventListener("click", () => step(1));
gallery.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
  if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
});

/* ---------- Couronne de pétales autour de 25 ---------- */
(function ring() {
  const svg = document.getElementById("ring-svg");
  let s = "";
  const n = 18;
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i;
    const fill = i % 2 ? "var(--petal-b)" : "var(--petal-a)";
    s += `<ellipse cx="100" cy="22" rx="11" ry="20" fill="${fill}" opacity="0.9" transform="rotate(${a} 100 100)"/>`;
  }
  for (let i = 0; i < n; i++) {
    const a = (360 / n) * i + 10;
    s += `<ellipse cx="100" cy="40" rx="3" ry="8" fill="var(--sage)" transform="rotate(${a} 100 100)"/>`;
  }
  s += `<circle cx="100" cy="100" r="52" fill="var(--paper)"/>`;
  svg.innerHTML = s;
})();

/* ---------- Pétales qui tombent ---------- */
(function petals() {
  const c = document.getElementById("petals");
  const ctx = c.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, list = [];
  function size() {
    const r = devicePixelRatio || 1;
    w = innerWidth; h = innerHeight;
    c.width = w * r; c.height = h * r; ctx.setTransform(r, 0, 0, r, 0, 0);
  }
  size(); addEventListener("resize", size);
  const color = () => getComputedStyle(document.documentElement).getPropertyValue("--petal-a").trim();
  const count = Math.min(26, Math.round(innerWidth / 40));
  for (let i = 0; i < count; i++) list.push({
    x: Math.random() * w, y: Math.random() * h, r: 4 + Math.random() * 5,
    vy: 0.3 + Math.random() * 0.6, vx: Math.random() * 0.6 - 0.3,
    rot: Math.random() * 6, vr: Math.random() * 0.02 - 0.01, sway: Math.random() * 6
  });
  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = color();
    ctx.globalAlpha = 0.45;
    list.forEach(p => {
      if (!reduce) {
        p.y += p.vy; p.x += p.vx + Math.sin(t / 1200 + p.sway) * 0.3; p.rot += p.vr;
        if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
      }
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
    if (!reduce) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

const revealItems = document.querySelectorAll(".reveal");
if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
  revealItems.forEach(el => el.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealItems.forEach(el => revealObserver.observe(el));
}

applyLang(lang, false);
