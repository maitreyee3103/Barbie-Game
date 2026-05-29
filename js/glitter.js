// Glitter particle system + cursor trail
(function() {
  const canvas = document.getElementById('glitter-canvas');
  const ctx = canvas.getContext('2d');
  let W, H;
  const particles = [];
  const COLORS = ['#ff69b4','#ff1493','#e879f9','#ffd700','#fff','#c0c0c0','#ffb6c1'];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function randBetween(a, b) { return a + Math.random() * (b - a); }

  function spawnParticle(x, y, burst) {
    const count = burst ? 6 : 1;
    for (let i = 0; i < count; i++) {
      particles.push({
        x: x + randBetween(-10, 10),
        y: y + randBetween(-10, 10),
        vx: randBetween(-1.5, 1.5),
        vy: randBetween(-3, -0.5),
        size: randBetween(2, burst ? 6 : 4),
        alpha: 1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        shape: Math.random() > 0.5 ? 'star' : 'circle',
        rot: Math.random() * Math.PI * 2,
        rotSpeed: randBetween(-0.1, 0.1),
        life: 1,
        decay: randBetween(0.012, 0.025),
      });
    }
  }

  // Ambient glitter — random spawns
  function ambientSpawn() {
    if (particles.length < 120) {
      spawnParticle(Math.random() * W, Math.random() * H, false);
    }
  }
  setInterval(ambientSpawn, 80);

  function drawStar(ctx, x, y, size) {
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
      const r = i === 0 ? size : size * 0.4;
      if (i === 0) ctx.moveTo(x + size * Math.cos(-Math.PI/2), y + size * Math.sin(-Math.PI/2));
      const a1 = (i * 4 * Math.PI / 5) - Math.PI/2;
      const a2 = ((i * 4 + 2) * Math.PI / 5) - Math.PI/2;
      ctx.lineTo(x + size * Math.cos(a1), y + size * Math.sin(a1));
      ctx.lineTo(x + size * 0.4 * Math.cos(a2), y + size * 0.4 * Math.sin(a2));
    }
    ctx.closePath();
    ctx.fill();
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04;
      p.rot += p.rotSpeed;
      p.life -= p.decay;
      p.alpha = Math.max(0, p.life);
      if (p.life <= 0) { particles.splice(i, 1); continue; }

      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 6;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (p.shape === 'star') {
        drawStar(ctx, 0, 0, p.size);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    requestAnimationFrame(tick);
  }
  tick();

  // Cursor trail
  const cursorEl = document.getElementById('cursor-star');
  const CURSOR_GLYPHS = ['✦', '✧', '★', '✨', '💖', '🌸'];
  let cursorX = 0, cursorY = 0;
  window.addEventListener('mousemove', (e) => {
    cursorX = e.clientX; cursorY = e.clientY;
    cursorEl.style.left = cursorX + 'px';
    cursorEl.style.top  = cursorY + 'px';
    if (Math.random() > 0.7) spawnParticle(cursorX, cursorY, false);
  });

  window.addEventListener('click', (e) => {
    spawnParticle(e.clientX, e.clientY, true);
    // Sparkle pop emoji
    const s = document.createElement('div');
    s.className = 'sparkle-pop';
    s.style.left = e.clientX + 'px';
    s.style.top  = e.clientY + 'px';
    s.textContent = CURSOR_GLYPHS[Math.floor(Math.random() * CURSOR_GLYPHS.length)];
    document.body.appendChild(s);
    s.addEventListener('animationend', () => s.remove());
  });

  // Expose burst function globally
  window.glitterBurst = (x, y) => spawnParticle(x, y, true);
})();
