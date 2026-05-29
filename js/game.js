// BarbieLand.com — game logic, state, interactions
(function() {

  // ===== STATE =====
  const STATE = {
    xp: 340,
    xpMax: 1000,
    level: 1,
    coins: 580,
    tamaHunger: 60,
    tamaHappiness: 80,
    playing: true,
    songs: [
      'Toxic - Britney Spears',
      'Stupid Girls - Pink',
      'Hollaback Girl - Gwen Stefani',
      'Since U Been Gone - Kelly Clarkson',
      'Crazy in Love - Beyoncé',
      'Milkshake - Kelis',
    ],
    songIdx: 0,
    charms: [true, true, true, false, false, false],
    stickers: [true,true,true,true,true,true,true,true,false,false,false,false],
  };

  // ===== LOADING SCREEN =====
  const TIPS = [
    'applying lip gloss...',
    'bedazzling ur accessories...',
    'choosing the perfect fit...',
    'straightening ur butterfly clips...',
    'charging ur flip phone...',
    'writing in ur fuzzy diary...',
    'spritzing perfume...',
    'picking ur mood for today...',
  ];

  let tipIdx = 0;
  const tipEl = document.getElementById('loading-tip');
  setInterval(() => {
    if (tipEl && document.getElementById('screen-loading').classList.contains('active')) {
      tipIdx = (tipIdx + 1) % TIPS.length;
      tipEl.textContent = TIPS[tipIdx];
    }
  }, 700);

  // Finish loading after 3.2s
  setTimeout(() => {
    const loadScreen = document.getElementById('screen-loading');
    loadScreen.style.transition = 'opacity 0.6s';
    loadScreen.style.opacity = '0';
    setTimeout(() => {
      showScreen('profile');
      loadScreen.style.opacity = '';
      loadScreen.classList.remove('active');
    }, 600);
  }, 3200);

  // ===== SCREEN NAVIGATION =====
  window.showScreen = function(name) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById('screen-' + name);
    if (target) {
      target.classList.add('active');
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.nav-btn').forEach(b => {
        if (b.textContent.toLowerCase().includes(name.substring(0,3))) b.classList.add('active');
      });
    }
    // Re-render avatar on profile
    if (name === 'profile') window.renderAvatar && window.renderAvatar('avatar-canvas');
  };

  // ===== XP SYSTEM =====
  function addXP(amount) {
    STATE.xp = Math.min(STATE.xp + amount, STATE.xpMax);
    updateXPBar();
    showXPToast('+' + amount + ' XP ✨');
    if (STATE.xp >= STATE.xpMax) levelUp();
  }

  function updateXPBar() {
    const fill = document.getElementById('xp-bar-fill');
    const num  = document.getElementById('xp-display');
    if (fill) fill.style.width = (STATE.xp / STATE.xpMax * 100) + '%';
    if (num)  num.textContent = STATE.xp + ' / ' + STATE.xpMax;
  }

  function levelUp() {
    STATE.level++;
    STATE.xp = 0;
    STATE.xpMax = Math.floor(STATE.xpMax * 1.3);
    updateXPBar();
    showXPToast('LEVEL UP! ⭐ Lv.' + STATE.level);
    spawnFloatingHearts();
  }

  function showXPToast(msg) {
    const t = document.createElement('div');
    t.style.cssText = `
      position:fixed; bottom:80px; left:50%; transform:translateX(-50%);
      background:linear-gradient(135deg,#ff1493,#e879f9);
      color:#fff; padding:8px 20px; border-radius:999px;
      font-family:'Fredoka One',sans-serif; font-size:0.95rem;
      box-shadow:0 4px 20px rgba(255,20,147,0.5);
      z-index:9000; animation:modalIn 0.3s ease, fadeToast 0.4s 1.5s ease forwards;
    `;
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2000);
  }

  // ===== CLICK INTERACTIONS =====
  // Charm clicks
  document.querySelectorAll('.charm.unlocked').forEach(c => {
    c.addEventListener('click', (e) => {
      window.glitterBurst && window.glitterBurst(e.clientX, e.clientY);
      addXP(5);
    });
  });

  // Sticker clicks
  document.querySelectorAll('.sticker:not(.locked-sticker)').forEach(s => {
    s.addEventListener('click', (e) => {
      s.style.animation = 'none';
      setTimeout(() => s.style.animation = '', 10);
      window.glitterBurst && window.glitterBurst(e.clientX, e.clientY);
      addXP(3);
    });
  });

  // Top 8 clicks
  document.querySelectorAll('.top8-item').forEach(item => {
    item.addEventListener('click', () => addXP(2));
  });

  // ===== PROFILE EDIT =====
  window.openEditProfile = function() {
    document.getElementById('modal-edit-profile').classList.add('open');
  };
  window.saveProfile = function() {
    const name   = document.getElementById('edit-name').value.trim();
    const handle = document.getElementById('edit-handle').value.trim();
    const mood   = document.getElementById('edit-mood').value.trim();
    if (name)   document.getElementById('profile-name').textContent = '✨ ' + name + ' ✨';
    if (handle) document.getElementById('profile-handle').textContent = handle;
    if (mood)   document.getElementById('profile-mood').textContent = mood;
    closeModal('modal-edit-profile');
    addXP(10);
    addFeedItem('✏️', 'updated their profile — glowing up! 💅');
  };
  window.closeModal = function(id) {
    document.getElementById(id).classList.remove('open');
  };

  // ===== COMMENTS =====
  window.postComment = function() {
    const input = document.getElementById('comment-input');
    const text = input.value.trim();
    if (!text) return;
    const div = document.createElement('div');
    div.className = 'comment';
    div.innerHTML = `<span class="comment-author">@glitterqueen2004</span><span class="comment-text">${escapeHTML(text)} ✨</span>`;
    const list = document.getElementById('comment-list');
    list.insertBefore(div, list.firstChild);
    input.value = '';
    addXP(5);
    playSound('type');
  };

  // ===== TEXTS / FLIP PHONE =====
  window.openTexts = function() {
    document.getElementById('modal-texts').classList.add('open');
    document.getElementById('phone-notif').style.display = 'none';
  };
  window.sendText = function() {
    const input = document.getElementById('text-reply');
    const text = input.value.trim();
    if (!text) return;
    const thread = document.querySelector('.text-thread');
    const div = document.createElement('div');
    div.className = 'text-msg sent';
    div.textContent = text;
    thread.appendChild(div);
    thread.scrollTop = thread.scrollHeight;
    input.value = '';
    addXP(3);
    setTimeout(() => {
      const replies = [
        'omg yasss queen 👑', 'lol ur so funny haha', 'we r literally bffs 💖',
        'ok wait that is SO iconic', 'i cannot with u rn 😂✨', 'slayyy babes',
      ];
      const r = document.createElement('div');
      r.className = 'text-msg received';
      r.textContent = replies[Math.floor(Math.random() * replies.length)];
      thread.appendChild(r);
      thread.scrollTop = thread.scrollHeight;
    }, 800 + Math.random() * 600);
  };

  // ===== TAMAGOTCHI =====
  window.feedTama = function() {
    STATE.tamaHunger = Math.min(100, STATE.tamaHunger + 20);
    document.getElementById('tama-hunger').style.width = STATE.tamaHunger + '%';
    const pet = document.getElementById('tama-pet');
    pet.textContent = '🐥';
    setTimeout(() => pet.textContent = '🐣', 1000);
    addXP(5);
    playSound('click');
  };
  window.playTama = function() {
    STATE.tamaHappiness = Math.min(100, STATE.tamaHappiness + 15);
    const pet = document.getElementById('tama-pet');
    pet.textContent = '🎉';
    setTimeout(() => pet.textContent = '🐣', 1000);
    addXP(8);
    window.glitterBurst && window.glitterBurst(
      document.querySelector('.tama-card').getBoundingClientRect().left + 100,
      document.querySelector('.tama-card').getBoundingClientRect().top + 80
    );
  };

  // ===== NOW PLAYING =====
  window.togglePlay = function() {
    STATE.playing = !STATE.playing;
    const btn = document.getElementById('play-btn');
    btn.textContent = STATE.playing ? '⏸' : '▶️';
    const art = document.querySelector('.np-art');
    art.style.animationPlayState = STATE.playing ? 'running' : 'paused';
  };

  // Next/prev song via nav buttons
  document.querySelectorAll('.np-btn').forEach((btn, i) => {
    btn.addEventListener('click', () => {
      if (i === 0) STATE.songIdx = (STATE.songIdx - 1 + STATE.songs.length) % STATE.songs.length;
      if (i === 2) STATE.songIdx = (STATE.songIdx + 1) % STATE.songs.length;
      document.getElementById('np-title').textContent = STATE.songs[STATE.songIdx];
      addFeedItem('🎵', 'is now listening to: ' + STATE.songs[STATE.songIdx]);
    });
  });

  // ===== CLOCK =====
  function updateClock() {
    const now = new Date();
    let h = now.getHours(), m = now.getMinutes();
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    const el = document.getElementById('phone-time');
    if (el) el.textContent = h + ':' + String(m).padStart(2,'0') + ' ' + ampm;
  }
  updateClock();
  setInterval(updateClock, 30000);

  // ===== FEED =====
  function addFeedItem(icon, text) {
    const list = document.getElementById('feed-list');
    if (!list) return;
    const div = document.createElement('div');
    div.className = 'feed-item';
    div.innerHTML = `<span class="feed-icon">${icon}</span><span class="feed-text">${escapeHTML(text)}</span><span class="feed-time">just now</span>`;
    list.insertBefore(div, list.firstChild);
    if (list.children.length > 8) list.removeChild(list.lastChild);
  }

  // ===== FLOATING HEARTS =====
  window.spawnFloatingHearts = function() {
    const glyphs = ['💖','💗','💓','💞','🌸','✨','⭐'];
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const h = document.createElement('div');
        h.className = 'float-heart';
        h.style.left = (10 + Math.random() * 80) + 'vw';
        h.style.bottom = '0';
        h.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
        h.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
        document.body.appendChild(h);
        h.addEventListener('animationend', () => h.remove());
      }, i * 150);
    }
  };

  // Periodic floating hearts for ambience
  setInterval(() => {
    if (document.getElementById('screen-profile').classList.contains('active')) {
      const h = document.createElement('div');
      h.className = 'float-heart';
      h.style.left = (Math.random() * 100) + 'vw';
      h.style.bottom = '0';
      h.style.fontSize = '0.9rem';
      h.style.opacity = '0.4';
      h.textContent = ['💖','✨','🌸','💗','⭐'][Math.floor(Math.random()*5)];
      document.body.appendChild(h);
      h.addEventListener('animationend', () => h.remove());
    }
  }, 2500);

  // ===== SOUND (Web Audio API) =====
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
  }
  window.playSound = function(type) {
    try {
      const ctx = getAudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain); gain.connect(ctx.destination);
      const now = ctx.currentTime;
      if (type === 'click') {
        osc.frequency.setValueAtTime(880, now);
        osc.frequency.exponentialRampToValueAtTime(440, now + 0.08);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now); osc.stop(now + 0.1);
      } else if (type === 'glitter') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(1200, now);
        osc.frequency.exponentialRampToValueAtTime(600, now + 0.15);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now); osc.stop(now + 0.2);
      } else if (type === 'type') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(400 + Math.random()*200, now);
        gain.gain.setValueAtTime(0.06, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now); osc.stop(now + 0.05);
      }
    } catch(e) {}
  };

  // Play a sound on most clicks
  document.addEventListener('click', (e) => {
    if (!e.target.matches('input, textarea')) playSound('glitter');
  });

  // ===== UTILITY =====
  function escapeHTML(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  // Add fadeToast keyframe dynamically
  const style = document.createElement('style');
  style.textContent = `@keyframes fadeToast { to { opacity:0; transform:translateX(-50%) translateY(-10px); } }`;
  document.head.appendChild(style);

  // Init XP bar
  updateXPBar();

})();
