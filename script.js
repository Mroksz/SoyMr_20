/* ==========================================================
   OBSERVADOR DE ANIMACIONES
========================================================== */
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

/* ==========================================================
   1) PARTÍCULAS
========================================================== */
tsParticles.load("tsparticles", {
  background: { color: "transparent" },
  fpsLimit: 60,
  particles: {
    color: { value: "#a855f7" },
    links: { color: "#7e22ce", distance: 150, enable: true, opacity: 0.1, width: 1 },
    move: { enable: true, speed: 0.5, outModes: { default: "out" } },
    number: { density: { enable: true, area: 800 }, value: 20 },
    opacity: { value: 0.2 },
    size: { value: { min: 1, max: 2 } }
  },
  detectRetina: true
});

/* ==========================================================
   2) CAMBIO DE TEMA
========================================================== */
const themes = ["theme-purple", "theme-blue", "theme-emerald", "theme-crimson"];
let themeIndex = Math.max(0, themes.indexOf(localStorage.getItem("soymr-theme")));
document.body.classList.remove(...themes);
document.body.classList.add(themes[themeIndex]);
document.getElementById("bgToggle").addEventListener("click", () => {
  document.body.classList.remove(themes[themeIndex]);
  themeIndex = (themeIndex + 1) % themes.length;
  document.body.classList.add(themes[themeIndex]);
  localStorage.setItem("soymr-theme", themes[themeIndex]);
});

/* ==========================================================
   3) PLAYLISTS
========================================================== */
const playlists = [
  { name: "BAD BUNNY OG", url: "https://open.spotify.com/playlist/0pI5dusqp6KCMjlsi1y6va" },
  { name: "FIERRO PARIENTE", url: "https://open.spotify.com/playlist/6bsq0BaJjJZ5ck2Fdmm2e0" },
  { name: "TEM: TE EXTRAÑO MUCHO", url: "https://open.spotify.com/playlist/5tGdCN2TAOFguV5BkKnG10" },
  { name: "THIS IS ELECTRO", url: "https://open.spotify.com/playlist/1mhDRj6A3q5iInYIFmlTy9" },
];

function loadPlaylists() {
  const grid = document.getElementById("playlistsGrid");
  grid.innerHTML = playlists.map(p => `
    <a href="${p.url}" target="_blank" rel="noopener"
       class="group relative aspect-square overflow-hidden rounded-2xl glass-panel reveal block hover:border-accent/50 transition-colors duration-300">
      <img data-src="${p.url}" src="" alt="Playlist ${p.name}"
           class="relative w-full h-full object-cover transition duration-700 group-hover:scale-110 z-10 opacity-90 group-hover:opacity-100" />
      <div class="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex items-end p-5 z-20">
        <div>
          <p class="text-[10px] uppercase tracking-widest text-accent font-bold mb-1 font-inter">Playlist</p>
          <h3 class="text-sm font-bold leading-tight text-white tracking-widest break-words">${p.name}</h3>
          <p class="text-[11px] text-[#1DB954] mt-1.5 flex items-center gap-1 font-medium font-inter">
            <i class="fa-brands fa-spotify"></i> Escuchar
          </p>
        </div>
      </div>
    </a>
  `).join("");

  document.querySelectorAll('#playlistsGrid .reveal').forEach(el => io.observe(el));

  const imgs = document.querySelectorAll('#playlistsGrid img[data-src]');
  imgs.forEach(async (img) => {
    try {
      const res = await fetch(`https://open.spotify.com/oembed?url=${img.getAttribute('data-src')}`);
      if (res.ok) {
        const data = await res.json();
        img.src = data.thumbnail_url;
      } else { throw new Error("No se pudo cargar"); }
    } catch (e) { img.style.display = 'none'; }
  });
}
loadPlaylists();

/* ==========================================================
   4) PROYECTOS (ACTUALIZADO CON TU CALCULADORA)
========================================================== */
const projects = [
  {
    name: "iCLOUD BOT",
    description: "Bot de Discord con juegos, economía, moderación, niveles y un asistente de IA con Gemini que responde comandos y menciones.",
    link: "https://github.com/Mroksz/icloud",
    icon: "fa-brands fa-discord",
    tags: ["Node.js", "Discord.js", "Gemini AI"],
  },
  {
    name: "CALCULADORA",
    description: "Calculadora interactiva con animaciones fluidas en CSS y lógica en JavaScript para realizar operaciones matemáticas.",
    link: "https://github.com/Mroksz/CALCULADORA",
    icon: "fa-solid fa-calculator",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    name: "PORTAFOLIO SOYMR",
    description: "Esta página: diseño glassmorphism, temas de color, partículas, playlists de Spotify y comunidad de Discord en vivo.",
    link: "https://github.com/Mroksz/SoyMr_20",
    icon: "fa-solid fa-globe",
    tags: ["Tailwind", "APIs", "Diseño web"],
  },
  {
    name: "KAIFA CODE",
    description: "Comunidad y proyectos de desarrollo. Próximamente más detalles.",
    link: "#",
    icon: "fa-solid fa-code",
    tags: ["Comunidad", "En camino"],
  },
];

const projectsGrid = document.getElementById("projectsGrid");
projectsGrid.innerHTML = projects.map(p => `
  <div class="glass-panel card-hover rounded-2xl p-8 reveal font-inter">
    <div class="w-14 h-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center mb-6">
      <i class="${p.icon} text-accent text-2xl"></i>
    </div>
    <h3 class="text-xl font-bold text-white tracking-widest break-words">${p.name}</h3>
    <p class="mt-3 text-gray-400 text-sm leading-relaxed font-light">${p.description}</p>
    <ul class="mt-5 flex flex-wrap gap-2">${(p.tags || []).map(t => `<li class="skill-chip">${t}</li>`).join("")}</ul>
    <a href="${p.link}" target="_blank" rel="noopener"
       class="mt-6 inline-flex items-center gap-2 text-accent hover:text-white font-medium text-sm transition-colors">
      Ver proyecto <i class="fa-solid fa-arrow-up-right-from-square text-xs"></i>
    </a>
  </div>
`).join("");
document.querySelectorAll('#projectsGrid .reveal').forEach(el => io.observe(el));

/* ==========================================================
   5) TWITCH
========================================================== */
const TWITCH_URL = "https://twitch.tv/TU_CANAL"; 
document.getElementById("twitchLink").href = TWITCH_URL;

/* ==========================================================
   6) DISCORD
========================================================== */
const SERVER_ID = "1530770439704674344";
const DISCORD_INVITE = "https://discord.gg/4dgwsa3D8A";

async function fetchDiscordOnline() {
  try {
    const res = await fetch(`https://discord.com/api/guilds/${SERVER_ID}/widget.json`);
    if (res.ok) {
      const data = await res.json();
      document.getElementById("discordOnline").textContent = data.presence_count ?? "0";
    } else { document.getElementById("discordOnline").textContent = "N/D"; }
  } catch (e) { document.getElementById("discordOnline").textContent = "N/D"; }
}

async function fetchDiscordTotal() {
  try {
    const inviteCode = DISCORD_INVITE.split("/").pop();
    const res = await fetch(`https://discord.com/api/invites/${inviteCode}?with_counts=true`);
    if (res.ok) {
      const data = await res.json();
      document.getElementById("discordTotal").textContent = data.approximate_member_count ?? "—";
    } else { document.getElementById("discordTotal").textContent = "—"; }
  } catch (e) { document.getElementById("discordTotal").textContent = "—"; }
}

fetchDiscordOnline();
fetchDiscordTotal();
setInterval(() => { fetchDiscordOnline(); fetchDiscordTotal(); }, 60000);

/* ==========================================================
   7) REVEAL INICIAL
========================================================== */
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ==========================================================
   8) LIGHTBOX
========================================================== */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll("[data-poster]").forEach(card => {
  card.addEventListener("click", () => {
    const src = card.getAttribute("data-poster");
    if (src) {
      lightboxImg.src = src;
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  });
});

function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}

lightbox.addEventListener("click", (e) => {
  if (e.target !== lightboxImg) closeLightbox();
});
lightboxClose.addEventListener("click", closeLightbox);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
});

/* ==========================================================
   9) FOTO INTERACTIVA
========================================================== */
const heroPhoto = document.getElementById("heroInteractiveContainer");
const heroImg = document.getElementById("heroInteractiveImg");
const tooltip = document.getElementById("heroTooltip");
const tooltipText = document.getElementById("tooltipText");

const HOVER_IMAGE_URL = "https://i.ibb.co/YrpS9fX/imagen.jpg"; 
const DEFAULT_IMAGE_URL = "https://i.ibb.co/5hwxqh84/profile.jpg";

const messages = [
  "Dame cariño, soy sexy:3",
  "Mitad yo lo hice y la otra mitad es la IA",
  "Si intentas ver mi codigo no tengo nada especial",
  "Porque crees lo que crees?",
  "Acaso las nubes son azules?"
];

const isMobile = window.matchMedia("(max-width: 768px)").matches || 'ontouchstart' in window;
let hideTimeout;

function triggerSingleBounce() {
  heroImg.classList.remove("is-bouncing");
  void heroImg.offsetWidth;
  heroImg.classList.add("is-bouncing");
}

heroImg.addEventListener("animationend", () => {
  heroImg.classList.remove("is-bouncing");
});

function showRandomMessage() {
  const randomMsg = messages[Math.floor(Math.random() * messages.length)];
  tooltipText.textContent = randomMsg;
  tooltip.classList.add("show");
  
  if (isMobile) {
    clearTimeout(hideTimeout);
    hideTimeout = setTimeout(() => {
      heroImg.src = DEFAULT_IMAGE_URL;
      tooltip.classList.remove("show");
      heroPhoto.classList.remove("active");
    }, 3000);
  }
}

function hideMessage() {
  if (!isMobile) tooltip.classList.remove("show");
}

if (isMobile) {
  heroPhoto.addEventListener("click", (e) => {
    e.stopPropagation();
    heroImg.src = HOVER_IMAGE_URL;
    heroPhoto.classList.add("active");
    triggerSingleBounce();
    showRandomMessage();
  });
} else {
  heroPhoto.addEventListener("mouseenter", () => {
    heroImg.src = HOVER_IMAGE_URL;
    triggerSingleBounce();
    showRandomMessage();
  });
  heroPhoto.addEventListener("mouseleave", () => {
    heroImg.src = DEFAULT_IMAGE_URL;
    hideMessage();
  });
}

/* ==========================================================
   10) AÑO
========================================================== */
document.getElementById("year").textContent = new Date().getFullYear();