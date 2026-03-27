/* =============================================
   BIRTHDAY — script.js  (enhanced)
   ============================================= */

/* ── 1. Star field ── */
const starsLayer = document.getElementById('starsLayer');
for (let i = 0; i < 160; i++) {
  const s = document.createElement('div');
  s.classList.add('star-dot');
  const size = Math.random() * 2.5 + 0.5;
  s.style.cssText = `
    left:${Math.random()*100}%;
    top:${Math.random()*100}%;
    width:${size}px; height:${size}px;
    --dur:${(Math.random()*3+2).toFixed(1)}s;
    --delay:${(Math.random()*4).toFixed(1)}s;
  `;
  starsLayer.appendChild(s);
}

/* ── 2. Canvas aurora ── */
const canvas = document.getElementById('particles');
const ctx    = canvas.getContext('2d');
let W, H;

function resize() { W = canvas.width = innerWidth; H = canvas.height = innerHeight; }
window.addEventListener('resize', resize); resize();

const orbs = Array.from({length: 6}, (_, i) => ({
  x: Math.random() * W, y: Math.random() * H,
  vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
  r: Math.random() * 180 + 100,
  color: ['rgba(255,107,205,.07)','rgba(77,150,255,.07)','rgba(255,217,61,.05)',
          'rgba(192,132,252,.07)','rgba(107,203,119,.05)','rgba(255,107,107,.06)'][i],
}));

function drawAurora() {
  ctx.clearRect(0, 0, W, H);
  orbs.forEach(o => {
    o.x += o.vx; o.y += o.vy;
    if (o.x < -o.r) o.x = W + o.r;
    if (o.x > W + o.r) o.x = -o.r;
    if (o.y < -o.r) o.y = H + o.r;
    if (o.y > H + o.r) o.y = -o.r;
    const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r);
    g.addColorStop(0, o.color);
    g.addColorStop(1, 'transparent');
    ctx.beginPath();
    ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
    ctx.fillStyle = g;
    ctx.fill();
  });
  requestAnimationFrame(drawAurora);
}
requestAnimationFrame(drawAurora);

/* ── 3. Confetti ── */
const COLORS = ['#ffd93d','#ff6bcd','#6bcb77','#4d96ff','#ff6b6b','#fff','#c084fc'];
const confContainer = document.getElementById('confetti');

function launchConfetti(n = 100) {
  for (let i = 0; i < n; i++) {
    const el = document.createElement('div');
    el.classList.add('cp');
    const size   = Math.random() * 10 + 6;
    const shape  = Math.random() > .5 ? '50%' : '2px';
    const dur    = (Math.random() * 2 + 2).toFixed(2);
    const delay  = (Math.random() * .8).toFixed(2);
    el.style.cssText = `
      left:${Math.random()*100}%;
      width:${size}px; height:${size}px;
      background:${COLORS[Math.floor(Math.random()*COLORS.length)]};
      border-radius:${shape};
      animation-duration:${dur}s;
      animation-delay:${delay}s;
    `;
    confContainer.appendChild(el);
    setTimeout(() => el.remove(), (+dur + +delay + .5) * 1000);
  }
}

/* ── 4. Emoji shower ── */
const EMOJIS = ['🎉','🎊','🥳','🎈','✨','🎁','💖','⭐','🌟','🎀'];
function emojiShower() {
  EMOJIS.forEach((e, i) => {
    setTimeout(() => {
      const el = document.createElement('div');
      el.textContent = e;
      const dur = (Math.random() * 2 + 2.5).toFixed(2);
      el.style.cssText = `
        position:fixed;
        font-size:${Math.random()*22+20}px;
        left:${Math.random()*90+5}%;
        top:-50px;
        pointer-events:none;
        z-index:100;
        animation:cfFall ${dur}s linear forwards;
      `;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), +dur * 1000 + 200);
    }, i * 100);
  });
}

/* ── 5. Musical notes ── */
const NOTES = ['♩','♪','♫','♬'];
function spawnNote() {
  const el = document.createElement('div');
  el.textContent = NOTES[Math.floor(Math.random() * NOTES.length)];
  const dur = (Math.random() * 4 + 5).toFixed(2);
  el.style.cssText = `
    position:fixed;
    left:${Math.random()*95}%;
    bottom:-30px;
    font-size:${Math.random()*14+14}px;
    color:rgba(255,217,61,.45);
    pointer-events:none;
    z-index:2;
    animation:cfFall ${dur}s linear forwards;
    transform:rotate(${Math.random()*60-30}deg);
  `;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), +dur * 1000 + 200);
}
setInterval(spawnNote, 1400);

/* ── 6. 3D Tilt on photo cards ── */
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    const baseRot = card.classList.contains('card-left')  ? -5 :
                    card.classList.contains('card-right') ?  5 : 0;
    card.style.transform = `rotate(${baseRot}deg) perspective(600px) rotateY(${dx*12}deg) rotateX(${-dy*12}deg) translateY(-10px) scale(1.04)`;
  });
  card.addEventListener('mouseleave', () => {
    const baseRot = card.classList.contains('card-left')  ? -5 :
                    card.classList.contains('card-right') ?  5 : 0;
    card.style.transform = `rotate(${baseRot}deg)`;
    card.style.transition = 'transform .4s cubic-bezier(.34,1.56,.64,1)';
  });
});

/* ── 7. Lightbox ── */
const lb    = document.createElement('div');
lb.classList.add('lightbox');
const lbImg  = document.createElement('img');
const lbClose = document.createElement('div');
lbClose.classList.add('lightbox-close');
lbClose.textContent = '×';
lb.append(lbClose, lbImg);
document.body.appendChild(lb);

document.querySelectorAll('.photo-frame img').forEach(img => {
  img.addEventListener('click', () => {
    lbImg.src = img.src;
    lb.classList.add('open');
  });
});
lbClose.addEventListener('click', () => lb.classList.remove('open'));
lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('open'); });

/* ── 8. Button ── */
document.getElementById('partyBtn').addEventListener('click', () => {
  launchConfetti(130);
  emojiShower();
  const card = document.querySelector('.msg-card');
  card.style.transition = 'transform .15s';
  card.style.transform  = 'scale(1.04)';
  setTimeout(() => { card.style.transform = ''; card.style.transition = 'transform .4s'; }, 180);
});

/* ── 9. Scroll-reveal for gallery ── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.animationPlayState = 'running';
      observer.unobserve(e.target);
    }
  });
}, { threshold: .15 });

document.querySelectorAll('.photo-card, .msg-card').forEach(el => {
  el.style.animationPlayState = 'paused';
  observer.observe(el);
});

/* ── 10. Auto confetti on load ── */
window.addEventListener('load', () => {
  setTimeout(() => { launchConfetti(120); emojiShower(); }, 1000);
});
