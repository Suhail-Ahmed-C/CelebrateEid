/* ============================================================
   DATA — CARDS & EID MESSAGES
============================================================ */
const CARDS = [
  { icon:'🌙', title:'Moonlit Wishes',   desc:'As the crescent rises, so do our prayers',   badge:'Ramadan Blessing' },
  { icon:'🌟', title:'Starlit Grace',    desc:'May your Eid shine brighter than the stars',  badge:'Divine Light' },
  { icon:'🎁', title:'Eid Gifts',        desc:'Every moment of Eid is a gift from Allah',    badge:'Joy & Gratitude' },
  { icon:'🕌', title:'Sacred Moments',   desc:'In prayer, we find peace and solace',         badge:'Spiritual Peace' },
  { icon:'🌺', title:'Blooming Joy',     desc:'May happiness bloom in your home today',      badge:'Family & Love' },
  { icon:'✨', title:'Golden Blessings', desc:'Infinite blessings wrapped in golden light',  badge:'Baraka' },
  { icon:'🤲', title:'Duas & Prayers',   desc:'Our duas rise to the heavens this Eid',       badge:'Accepted Prayers' },
  { icon:'🎉', title:'Celebrate!',       desc:'Dance, feast, and rejoice — Eid is here!',    badge:'Celebration' },
];

const MESSAGES = [
  "Eid Mubarak! 🌙 May Allah fill your life with happiness, your heart with love, and your mind with wisdom. This Eid, may every prayer you've whispered find its answer in the most beautiful way.",
  "On this blessed day of Eid, may the warmth of the sun embrace your soul, the light of the moon guide your path, and the love of family surround you always. Eid Mubarak, dear friend.",
  "Taqabbal Allahu Minna wa Minkum! 🌟 May Allah accept your fasts, your prayers, and your sacrifices. May this Eid be a new beginning filled with peace, prosperity, and boundless joy.",
  "As the crescent moon graces our skies, it brings with it a thousand blessings for you and your loved ones. May every moment of this Eid be wrapped in divine mercy and grace.",
  "Eid Mubarak! 🎁 May the magic of this holy festival bring you endless joy. May the spirit of Eid guide you in making lasting memories with those who matter most to you.",
  "Wishing you a joyful Eid surrounded by the warmth of family, the laughter of children, and the tender mercy of Allah. May your home be filled with love, light, and sweet baklava! 🌺",
  "On this Eid al-Fitr, may your sacrifices be rewarded, your supplications be answered, and your heart be forever at peace. You are remembered in every dua today. Eid Mubarak! ✨",
  "May the divine blessings of Allah bring you hope, faith, and joy on Eid and forever. May this Eid bring peace to your heart and prosperity to your path. Eid Mubarak! 🤲",
  "As you celebrate Eid, may Allah shower you with countless blessings. May this day mark the beginning of a year filled with success, good health, and immeasurable happiness. 🕌",
  "Eid Mubarak! 🎉 May this special day be filled with smiles, laughter, and the sweet company of loved ones. May Allah bless you with everything your heart desires, today and always.",
];

const ICONS_FOR_MODAL = ['🌙','✨','🌟','🕌','🎁','🌺','🤲','🎉','💫','🌙'];

/* ============================================================
   RENDER CARDS
============================================================ */
const grid = document.getElementById('card-grid');
CARDS.forEach((c, i) => {
  const el = document.createElement('div');
  el.className = 'eid-card';
  el.style.setProperty('--i', i);
  el.setAttribute('tabindex', '0');
  el.setAttribute('role', 'button');
  el.setAttribute('aria-label', `Open ${c.title} blessing`);
  el.innerHTML = `
    <span class="card-icon" style="animation-delay:${i*0.3}s">${c.icon}</span>
    <div class="card-title">${c.title}</div>
    <div class="card-desc">${c.desc}</div>
    <span class="card-badge">${c.badge}</span>
  `;
  el.addEventListener('click', () => openModal(i));
  el.addEventListener('keydown', e => { if(e.key==='Enter'||e.key===' ') openModal(i); });
  grid.appendChild(el);
});

/* ============================================================
   MODAL SYSTEM
============================================================ */
const overlay     = document.getElementById('eid-modal-overlay');
const modalIcon   = document.getElementById('modal-icon');
const modalTitle  = document.getElementById('modal-title-el');
const typingEl    = document.getElementById('typing-text');
const cursor      = document.getElementById('typing-cursor');
let currentMsgIdx = 0;
let typingTimer   = null;

function openModal(cardIdx) {
  // pick message
  currentMsgIdx = Math.floor(Math.random() * MESSAGES.length);
  const card = CARDS[cardIdx !== undefined ? cardIdx : 0];
  modalIcon.textContent = ICONS_FOR_MODAL[cardIdx !== undefined ? cardIdx % ICONS_FOR_MODAL.length : 0];
  modalTitle.textContent = card ? card.title : 'Eid Mubarak';

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  typeMessage(MESSAGES[currentMsgIdx]);
  launchConfetti();
}

function closeModal() {
  overlay.classList.remove('active');
  document.body.style.overflow = '';
  clearTimeout(typingTimer);
}

function typeMessage(msg) {
  clearTimeout(typingTimer);
  typingEl.textContent = '';
  typingEl.appendChild(cursor);
  let i = 0;
  const speed = 28;
  function step() {
    if(i < msg.length) {
      const char = document.createTextNode(msg[i++]);
      typingEl.insertBefore(char, cursor);
      typingTimer = setTimeout(step, speed);
    }
  }
  step();
}

function nextMessage() {
  currentMsgIdx = (currentMsgIdx + 1) % MESSAGES.length;
  typeMessage(MESSAGES[currentMsgIdx]);
}

// Event listeners
document.getElementById('close-modal-btn').addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if(e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });
document.getElementById('next-msg-btn').addEventListener('click', nextMessage);
document.getElementById('surprise-btn').addEventListener('click', () => openModal(Math.floor(Math.random()*CARDS.length)));

// WhatsApp share
document.getElementById('wa-share-btn').addEventListener('click', () => {
  const msg = encodeURIComponent('🌙 Eid Mubarak! ' + MESSAGES[currentMsgIdx]);
  window.open(`https://wa.me/?text=${msg}`, '_blank');
});

// Copy
document.getElementById('copy-btn').addEventListener('click', () => {
  navigator.clipboard.writeText('🌙 Eid Mubarak! ' + MESSAGES[currentMsgIdx]).then(() => {
    showToast('✅ Copied to clipboard!');
  });
});

/* ============================================================
   TOAST
============================================================ */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

/* ============================================================
   CONFETTI (canvas-based, pure JS)
============================================================ */
const confCanvas = document.getElementById('confetti-canvas');
const confCtx = confCanvas.getContext('2d');
let confParticles = [];
let confAnimId = null;

function launchConfetti() {
  confCanvas.width  = window.innerWidth;
  confCanvas.height = window.innerHeight;
  confParticles = [];
  const colors = ['#c9a84c','#f0d080','#6b3fa0','#9b6fd4','#fff8dc','#e74c3c','#25d366','#3498db'];
  for(let i=0; i<180; i++) {
    confParticles.push({
      x:  Math.random() * confCanvas.width,
      y:  -Math.random() * confCanvas.height * 0.5,
      w:  Math.random() * 10 + 4,
      h:  Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random()*colors.length)],
      speed: Math.random() * 4 + 2,
      angle: Math.random() * Math.PI * 2,
      spin:  (Math.random() - 0.5) * 0.3,
      sway:  (Math.random() - 0.5) * 2,
      alpha: 1,
    });
  }
  if(confAnimId) cancelAnimationFrame(confAnimId);
  animateConfetti();
  setTimeout(stopConfetti, 4000);
}

function animateConfetti() {
  confCtx.clearRect(0, 0, confCanvas.width, confCanvas.height);
  confParticles.forEach(p => {
    p.y     += p.speed;
    p.x     += p.sway;
    p.angle += p.spin;
    p.alpha -= 0.006;
    confCtx.save();
    confCtx.globalAlpha = Math.max(0, p.alpha);
    confCtx.translate(p.x + p.w/2, p.y + p.h/2);
    confCtx.rotate(p.angle);
    confCtx.fillStyle = p.color;
    confCtx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
    confCtx.restore();
  });
  confParticles = confParticles.filter(p => p.alpha > 0 && p.y < confCanvas.height + 20);
  if(confParticles.length) confAnimId = requestAnimationFrame(animateConfetti);
}

function stopConfetti() {
  cancelAnimationFrame(confAnimId);
  confCtx.clearRect(0, 0, confCanvas.width, confCanvas.height);
}

/* ============================================================
   STAR FIELD BACKGROUND (canvas)
============================================================ */
const bgCanvas = document.getElementById('bg-canvas');
const bgCtx    = bgCanvas.getContext('2d');
let stars = [];

function initBg() {
  bgCanvas.width  = window.innerWidth;
  bgCanvas.height = window.innerHeight;
  stars = [];
  const count = Math.floor((bgCanvas.width * bgCanvas.height) / 3800);
  for(let i=0; i<count; i++) {
    stars.push({
      x: Math.random() * bgCanvas.width,
      y: Math.random() * bgCanvas.height,
      r: Math.random() * 1.6 + 0.2,
      alpha: Math.random(),
      speed: Math.random() * 0.015 + 0.003,
      dir:   Math.random() > 0.5 ? 1 : -1,
    });
  }
}

function drawBg() {
  bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);

  // Gradient sky
  const grad = bgCtx.createLinearGradient(0, 0, 0, bgCanvas.height);
  grad.addColorStop(0,   '#03010f');
  grad.addColorStop(0.4, '#0a0520');
  grad.addColorStop(0.7, '#0d1b4b');
  grad.addColorStop(1,   '#1a2a6c');
  bgCtx.fillStyle = grad;
  bgCtx.fillRect(0, 0, bgCanvas.width, bgCanvas.height);

  // Stars
  stars.forEach(s => {
    s.alpha += s.speed * s.dir;
    if(s.alpha >= 1 || s.alpha <= 0.1) s.dir *= -1;
    bgCtx.beginPath();
    bgCtx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    bgCtx.fillStyle = `rgba(232,223,200,${s.alpha})`;
    bgCtx.fill();
  });

  // Subtle nebula blobs
  [
    { x: bgCanvas.width*0.15, y: bgCanvas.height*0.3,  r:180, c:'rgba(107,63,160,0.06)' },
    { x: bgCanvas.width*0.8,  y: bgCanvas.height*0.2,  r:220, c:'rgba(26,42,108,0.08)' },
    { x: bgCanvas.width*0.5,  y: bgCanvas.height*0.75, r:260, c:'rgba(201,168,76,0.04)' },
  ].forEach(b => {
    const g2 = bgCtx.createRadialGradient(b.x,b.y,0,b.x,b.y,b.r);
    g2.addColorStop(0, b.c);
    g2.addColorStop(1, 'transparent');
    bgCtx.fillStyle = g2;
    bgCtx.beginPath();
    bgCtx.arc(b.x, b.y, b.r, 0, Math.PI*2);
    bgCtx.fill();
  });

  requestAnimationFrame(drawBg);
}

initBg();
drawBg();
window.addEventListener('resize', initBg);

/* ============================================================
   MUSIC SYSTEM — HTML5 Audio, Both Songs, Auto-Switch
   Song 1: Mubarak Eid Mubarak (Salman Khan / Sonu Nigam)
   Song 2: Eid Tere Vaaste Lofi (Darshan Raval)
   Both embedded as Base64 — works offline, no CORS issues.
============================================================ */
const musicBtn  = document.getElementById('music-btn');
const audio1    = document.getElementById('audio1');
const audio2    = document.getElementById('audio2');
const songs     = [audio1, audio2];
const songNames = ['🎵 Mubarak Eid Mubarak', '🎵 Eid Tere Vaaste'];
let   currentSong  = 0;
let   musicPlaying = false;

/* Smooth volume fade helper */
function fadeVolume(audioEl, from, to, durationMs, callback) {
  const steps    = 40;
  const interval = durationMs / steps;
  const delta    = (to - from) / steps;
  let   step     = 0;
  audioEl.volume = from;
  const timer = setInterval(() => {
    step++;
    audioEl.volume = Math.min(1, Math.max(0, from + delta * step));
    if (step >= steps) {
      clearInterval(timer);
      if (callback) callback();
    }
  }, interval);
}

/* Update button UI based on current song */
function updateMusicBtn() {
  const icons = ['1️⃣','2️⃣'];
  musicBtn.textContent = musicPlaying ? icons[currentSong] : '🔇';
  musicBtn.title = musicPlaying
    ? `Now Playing: ${songNames[currentSong]} — Click for next song`
    : 'Play Music';
}

/* Play a specific song index with fade-in */
function playSong(idx) {
  /* Stop any currently playing song immediately */
  songs.forEach(a => { a.pause(); a.currentTime = 0; a.volume = 0; });

  currentSong = idx;
  const active = songs[currentSong];
  active.currentTime = 0;
  active.volume = 0;
  active.play().then(() => {
    fadeVolume(active, 0, 0.85, 1000);
    musicPlaying = true;
    updateMusicBtn();
    showToast(songNames[currentSong] + ' ▶ Playing');
  }).catch(() => {
    showToast('⚠️ Tap again to start music!');
  });
}

/* When a song ends → auto play next song */
audio1.addEventListener('ended', () => { playSong(1); });
audio2.addEventListener('ended', () => { playSong(0); });

/* 
  CLICK BEHAVIOUR:
  • Music OFF       → Start Song 1
  • Song 1 playing  → Switch to Song 2
  • Song 2 playing  → Switch to Song 1
  • Double-click    → Stop music (hold Shift + Click to stop)
*/
let clickTimer = null;
musicBtn.addEventListener('click', (e) => {

  /* Shift+Click = STOP music completely */
  if (e.shiftKey && musicPlaying) {
    clearTimeout(clickTimer);
    const active = songs[currentSong];
    fadeVolume(active, active.volume, 0, 700, () => {
      active.pause(); active.currentTime = 0;
    });
    musicPlaying = false;
    updateMusicBtn();
    showToast('⏹ Music stopped');
    return;
  }

  if (!musicPlaying) {
    /* Not playing → start Song 1 */
    playSong(0);
  } else {
    /* Already playing → switch to next song */
    const nextSong = (currentSong + 1) % songs.length;
    playSong(nextSong);
  }
});

/* ============================================================
   INTERSECTION OBSERVER — animate cards on scroll
============================================================ */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting) {
      e.target.style.animationPlayState = 'running';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.eid-card').forEach(c => {
  c.style.animationPlayState = 'paused';
  observer.observe(c);
});