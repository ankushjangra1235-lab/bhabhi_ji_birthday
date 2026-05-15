/* ===== PAGE NAVIGATION ===== */
const TOTAL_PAGES = 8;
let currentPage = 0;

function buildDots() {
  const dots = document.getElementById('pageDots');
  for (let i = 0; i < TOTAL_PAGES; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goToPage(i);
    dots.appendChild(d);
  }
}

function goToPage(n) {
  if (n < 0 || n >= TOTAL_PAGES) return;
  currentPage = n;
  document.getElementById('pagesWrapper').style.transform = `translateX(-${n * 100}vw)`;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === n));
  document.getElementById('prevBtn').classList.toggle('hidden', n === 0);
  document.getElementById('nextBtn').classList.toggle('hidden', n === TOTAL_PAGES - 1);
  if (n === TOTAL_PAGES - 1) setTimeout(launchFireworks, 600);
}

function changePage(dir) { goToPage(currentPage + dir); }
function goHome() { goToPage(0); }

/* ===== PARTICLES ===== */
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function createParticle() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 0.5,
    dx: (Math.random() - 0.5) * 0.3,
    dy: (Math.random() - 0.5) * 0.3,
    alpha: Math.random() * 0.5 + 0.1,
    color: ['#ff6b9d','#ffd700','#ce93d8','#ffffff'][Math.floor(Math.random()*4)]
  };
}
for (let i = 0; i < 120; i++) particles.push(createParticle());

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color; ctx.globalAlpha = p.alpha; ctx.fill();
    p.x += p.dx; p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateParticles);
}
animateParticles();

/* ===== FLOATING HEARTS ===== */
function spawnHeart() {
  const c = document.getElementById('heartsContainer');
  if (!c) return;
  const h = document.createElement('div');
  h.className = 'floating-heart';
  h.textContent = ['💖','🌸','💕','🌹','✨','💫'][Math.floor(Math.random()*6)];
  h.style.left = Math.random() * 100 + '%';
  const dur = Math.random() * 6 + 6;
  h.style.animationDuration = dur + 's';
  h.style.fontSize = (Math.random() * 1 + 0.8) + 'rem';
  c.appendChild(h);
  setTimeout(() => h.remove(), dur * 1000);
}
setInterval(spawnHeart, 800);

/* ===== COUNTDOWN — IST (UTC+5:30) ===== */
function getIST() {
  const now = new Date();
  // IST offset: UTC + 5 hours 30 minutes = +330 minutes
  const utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
  return new Date(utcMs + (330 * 60000));
}

function updateCountdown() {
  const ist = getIST();

  // Live IST clock display
  const h = ist.getHours();
  const m = ist.getMinutes();
  const s = ist.getSeconds();
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  const clockEl = document.getElementById('istClock');
  if (clockEl) clockEl.textContent = `${String(h12).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')} ${ampm}`;

  // Birthday: May 16, 2026 00:00:00 IST
  const birthdayIST = new Date('2026-05-16T00:00:00+05:30');
  const diff = ist - birthdayIST;
  const label = document.getElementById('countdownLabel');
  const msg = document.getElementById('countdownMsg');

  if (diff < 0) {
    // Countdown TO birthday
    const absDiff = Math.abs(diff);
    const days = Math.floor(absDiff / 86400000);
    const hrs  = Math.floor((absDiff % 86400000) / 3600000);
    const mins = Math.floor((absDiff % 3600000) / 60000);
    const secs = Math.floor((absDiff % 60000) / 1000);
    document.getElementById('days').textContent    = String(days).padStart(2,'0');
    document.getElementById('hours').textContent   = String(hrs).padStart(2,'0');
    document.getElementById('minutes').textContent = String(mins).padStart(2,'0');
    document.getElementById('seconds').textContent = String(secs).padStart(2,'0');
    if (label) label.textContent = '🎉 Time until Birthday (IST)';
    if (msg) msg.textContent = 'Get ready Bhabhi Ji — your special day is almost here! 🎂';
  } else {
    // Time SINCE birthday
    const days = Math.floor(diff / 86400000);
    const hrs  = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    document.getElementById('days').textContent    = String(days).padStart(2,'0');
    document.getElementById('hours').textContent   = String(hrs).padStart(2,'0');
    document.getElementById('minutes').textContent = String(mins).padStart(2,'0');
    document.getElementById('seconds').textContent = String(secs).padStart(2,'0');
    if (label) label.textContent = '✨ Time since your Birthday began (IST)';
    if (msg) msg.textContent = 'Celebrating every second of your wonderful life! 💫';
  }
}
setInterval(updateCountdown, 1000);
updateCountdown();

/* ===== WISHES CAROUSEL ===== */
let currentWish = 0;
const wishSlides = document.querySelectorAll('.wish-slide');
const wishDots = document.querySelectorAll('.wish-dot-btn');
let wishTimer;

function goWish(n) {
  wishSlides[currentWish].classList.remove('active');
  wishSlides[currentWish].classList.add('exit');
  setTimeout(() => wishSlides[currentWish < wishSlides.length ? currentWish : 0].classList.remove('exit'), 500);
  currentWish = n;
  wishSlides.forEach(s => { s.classList.remove('active','exit'); });
  wishSlides[currentWish].classList.add('active');
  wishDots.forEach((d,i) => d.classList.toggle('active', i === currentWish));
  clearInterval(wishTimer); wishTimer = setInterval(() => goWish((currentWish + 1) % wishSlides.length), 3500);
}
wishTimer = setInterval(() => goWish((currentWish + 1) % wishSlides.length), 3500);

/* ===== GALLERY LIGHTBOX ===== */
const galleryImages = [
  'bhiaya8.jpeg',
  'IMG-20251112-WA0024.jpg',
  'IMG_20251113_000112.jpg',
  'IMG_20251113_105838.jpg',
  'IMG_20251114_123328.jpg',
  'Snapchat-1565913138.jpg'
];
function openLightbox(i) {
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  img.src = galleryImages[i] || galleryImages[0];
  lb.classList.add('active');
}
function closeLightbox() { document.getElementById('lightbox').classList.remove('active'); }
document.getElementById('lightbox').addEventListener('click', function(e) { if (e.target === this) closeLightbox(); });

/* ===== CANDLE BLOWING ===== */
let candlesBlown = false;
function blowCandles() {
  if (candlesBlown) return;
  const flames = document.querySelectorAll('.flame');
  flames.forEach((f, i) => {
    setTimeout(() => { f.classList.add('out'); }, i * 250);
  });
  setTimeout(() => {
    candlesBlown = true;
    document.getElementById('blowBtn').style.display = 'none';
    document.getElementById('wishGranted').style.display = 'block';
    launchMiniConfetti();
  }, flames.length * 250 + 400);
}

function launchMiniConfetti() {
  const colors = ['#ff6b9d','#ffd700','#ce93d8','#fff','#ff9d00'];
  for (let i = 0; i < 80; i++) {
    setTimeout(() => {
      const el = document.createElement('div');
      el.style.cssText = `position:fixed;left:${Math.random()*100}%;top:-10px;width:8px;height:8px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:${Math.random()>0.5?'50%':'2px'};z-index:999;animation:confettiFall ${Math.random()*2+1.5}s linear forwards;`;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 3500);
    }, i * 30);
  }
}

const confettiStyle = document.createElement('style');
confettiStyle.textContent = `@keyframes confettiFall { to { transform: translateY(110vh) rotate(720deg); opacity:0; } }`;
document.head.appendChild(confettiStyle);

/* ===== FIREWORKS ===== */
let fwCanvas, fwCtx, fwActive = false, fireworks = [], fwParticles = [];

function initFireworks() {
  fwCanvas = document.getElementById('fireworksCanvas');
  fwCtx = fwCanvas.getContext('2d');
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}

function launchFireworks() {
  if (!fwCanvas) initFireworks();
  fwActive = true;
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
  for (let i = 0; i < 6; i++) {
    setTimeout(() => spawnFirework(), i * 300);
  }
  animateFireworks();
  setTimeout(() => { for (let i = 0; i < 8; i++) setTimeout(() => spawnFirework(), i * 200); }, 1800);
}

function spawnFirework() {
  const x = Math.random() * fwCanvas.width * 0.8 + fwCanvas.width * 0.1;
  const y = Math.random() * fwCanvas.height * 0.5 + 60;
  const colors = ['#ff6b9d','#ffd700','#ce93d8','#fff','#ff9d00','#00e5ff'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  for (let i = 0; i < 60; i++) {
    const angle = (Math.PI * 2 / 60) * i;
    const speed = Math.random() * 4 + 2;
    fwParticles.push({ x, y, vx: Math.cos(angle)*speed, vy: Math.sin(angle)*speed, alpha:1, color, r: Math.random()*2+1 });
  }
}

function animateFireworks() {
  if (!fwActive) return;
  fwCtx.fillStyle = 'rgba(0,0,0,0.15)';
  fwCtx.fillRect(0,0,fwCanvas.width,fwCanvas.height);
  fwParticles = fwParticles.filter(p => p.alpha > 0.02);
  fwParticles.forEach(p => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.07; p.vx *= 0.98; p.alpha -= 0.014;
    fwCtx.beginPath(); fwCtx.arc(p.x, p.y, p.r, 0, Math.PI*2);
    fwCtx.fillStyle = p.color; fwCtx.globalAlpha = p.alpha; fwCtx.fill();
  });
  fwCtx.globalAlpha = 1;
  requestAnimationFrame(animateFireworks);
}

/* ===== MUSIC PLAYER ===== */
let musicPlaying = false;
function toggleMusic() {
  const audio = document.getElementById('bgMusic');
  const icon = document.getElementById('musicIcon');
  const btn = document.getElementById('musicToggle');
  if (!audio.src || audio.src === window.location.href) { alert('Add a birthday.mp3 to play music! 🎵'); return; }
  if (musicPlaying) { audio.pause(); icon.className='fas fa-music'; btn.classList.remove('playing'); }
  else { audio.play(); icon.className='fas fa-pause'; btn.classList.add('playing'); }
  musicPlaying = !musicPlaying;
}

/* ===== KEYBOARD NAV ===== */
document.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') changePage(1);
  if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') changePage(-1);
});

/* ===== TOUCH/SWIPE ===== */
let touchStartX = 0;
document.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; });
document.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) changePage(diff > 0 ? 1 : -1);
});

/* ===== INIT ===== */
buildDots();
goToPage(0);
