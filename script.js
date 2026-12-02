const longGrid = document.getElementById("long-grid");
const shortGrid = document.getElementById("short-grid");
const longSection = document.getElementById("long-section");
const shortSection = document.getElementById("short-section");
const modalOverlay = document.getElementById("modal-overlay");
const modalContent = document.getElementById("modal-content");
const modalPlayer = document.getElementById("modal-player");
const modalClose = document.getElementById("modal-close");
const modalVideo = document.getElementById("modal-video");
const filterBtns = document.querySelectorAll(".filter-btn");

function thumbUrl(video) {
  if (video.poster) return video.poster;
  if (!video.platform || video.platform === "youtube") {
    return `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
  }
  return null; // non-YouTube: use placeholder
}

const PLATFORM_LABELS = { instagram: "Instagram Reel", tiktok: "TikTok" };

function createCard(video) {
  const card = document.createElement("div");
  card.className = "card";
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Play: ${video.description || video.title}`);
  const platform = video.platform || "youtube";
  const thumb = thumbUrl(video);

  let thumbHtml;
  if (video.file) {
    // Self-hosted video: poster image + muted preview on hover
    thumbHtml = `<video class="thumb-video" src="${video.file}" poster="${video.poster || ""}"
                   muted loop playsinline preload="none" aria-label="${video.title}"></video>`;
  } else if (thumb) {
    thumbHtml = `<img src="${thumb}" alt="${video.title}" loading="lazy">`;
  } else {
    thumbHtml = `<div class="platform-placeholder">
         <span class="platform-label">${PLATFORM_LABELS[platform] || platform}</span>
       </div>`;
  }

  card.innerHTML = `
    <div class="thumb-wrap">
      ${thumbHtml}
      <span class="play-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg>Play</span>
    </div>
    <div class="card-body">
      <h3>${video.title}</h3>
      <p>${video.description || ""}</p>
    </div>
  `;

  const preview = card.querySelector(".thumb-video");
  if (preview && window.matchMedia("(hover: hover)").matches) {
    card.addEventListener("mouseenter", () => { preview.play().catch(() => {}); });
    card.addEventListener("mouseleave", () => { preview.pause(); preview.currentTime = 0; });
  }

  card.addEventListener("click", () => openModal(video));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(video); }
  });
  return card;
}

function render() {
  longGrid.innerHTML = "";
  shortGrid.innerHTML = "";

  const longs = VIDEOS.filter(v => v.type === "long");
  const shorts = VIDEOS.filter(v => v.type === "short");

  if (longs.length === 0) {
    longGrid.innerHTML = '<p class="empty">No long videos added yet.</p>';
  } else {
    longs.forEach(v => longGrid.appendChild(createCard(v)));
  }

  if (shorts.length === 0) {
    shortGrid.innerHTML = '<p class="empty">No shorts added yet.</p>';
  } else {
    shorts.forEach(v => shortGrid.appendChild(createCard(v)));
  }
}

function embedUrl(video) {
  const platform = video.platform || "youtube";
  if (platform === "instagram") return `https://www.instagram.com/p/${video.videoId}/embed/`;
  if (platform === "tiktok")    return `https://www.tiktok.com/player/v1/${video.videoId}?autoplay=1&description=0&music_info=0`;
  return `https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`;
}

function openModal(video) {
  if (video.file) {
    modalPlayer.style.display = "none";
    modalVideo.style.display = "";
    modalVideo.src = video.file;
    modalVideo.poster = video.poster || "";
    modalContent.classList.toggle("short", video.type === "short");
    modalOverlay.classList.remove("hidden");
    modalVideo.play().catch(() => {});
    return;
  }
  modalVideo.style.display = "none";
  modalPlayer.style.display = "";
  if (video.embed === false) {
    window.open(`https://www.youtube.com/watch?v=${video.youtubeId}`, "_blank", "noopener");
    return;
  }
  modalPlayer.src = embedUrl(video);
  modalContent.classList.toggle("short", video.type === "short");
  modalOverlay.classList.remove("hidden");
}

function closeModal() {
  modalOverlay.classList.add("hidden");
  modalPlayer.src = "";
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => { b.classList.remove("active"); b.setAttribute("aria-pressed", "false"); });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");
    const filter = btn.dataset.filter;
    longSection.style.display = (filter === "all" || filter === "long") ? "" : "none";
    shortSection.style.display = (filter === "all" || filter === "short") ? "" : "none";
  });
});

render();

// Sound Effects player
const sfxAudio = {};

function playSFX(type) {
  const btn = [...document.querySelectorAll('.sfx-btn')].find(b => b.onclick?.toString().includes(`'${type}'`));

  // If already playing, stop it
  if (sfxAudio[type] && !sfxAudio[type].paused) {
    sfxAudio[type].pause();
    sfxAudio[type].currentTime = 0;
    if (btn) btn.classList.remove('playing');
    return;
  }

  if (btn) btn.classList.add('playing');

  const fileMap = {
    whoosh: 'Sons/typing-sound.mp3',
    pop:    'Sons/POP.mp3',
    amongus:'Sons/among-us.mp3',
    camera: 'Sons/camera-flash.m4a',
    riser:  'Sons/riser.mp3',
  };

  if (fileMap[type]) {
    if (!sfxAudio[type]) sfxAudio[type] = new Audio(fileMap[type]);
    sfxAudio[type].currentTime = 0;
    sfxAudio[type].play();
    sfxAudio[type].onended = () => { if (btn) btn.classList.remove('playing'); };
  }
}

// Force GIFs to loop (re-trigger when scrolled into view)
function setupGifLooping(img, interval) {
  const src = img.src;
  const restart = () => { img.src = ''; img.src = src; };

  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) restart();
  }, { threshold: 0.3 }).observe(img);

  setInterval(() => {
    const rect = img.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) restart();
  }, interval);
}

const editsGif       = document.querySelector('.card-gif[src*="edits"]');
const hooksGif       = document.querySelector('.card-gif[src*="hooks"]');
const colorGif       = document.querySelector('.card-gif[src*="color-comparison"]');
const zoomInGif      = document.querySelector('.card-gif[src*="zoom-in"]');
const stwGif         = document.querySelector('.quote-gif');

if (editsGif)  setupGifLooping(editsGif, 11000);
if (hooksGif)  setupGifLooping(hooksGif, 11000);
if (colorGif)  setupGifLooping(colorGif, 8000);
if (zoomInGif) setupGifLooping(zoomInGif, 6000);
if (stwGif)    setupGifLooping(stwGif, 9000);
