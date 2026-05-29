// Canvas avatar renderer — Y2K Barbie doll style
(function() {
  window.renderAvatar = function(canvasId, opts) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    const defaults = {
      skinTone: '#ffd5b0',
      hairColor: '#ff69b4',
      hairStyle: 'long',
      eyeColor: '#9333ea',
      blush: true,
      outfit: 'pink',
      accessories: [],
    };
    const o = Object.assign({}, defaults, opts || window.avatarState || {});

    // Body
    ctx.fillStyle = o.skinTone;
    // Neck
    ctx.fillRect(W/2 - 10, 105, 20, 30);
    // Torso
    const outfitColors = {
      pink:    ['#ff69b4','#ff1493'],
      juicy:   ['#ff69b4','#c026d3'],
      bratz:   ['#e11d48','#be123c'],
      silver:  ['#c0c0c0','#a1a1aa'],
      black:   ['#1e1b4b','#312e81'],
    };
    const [c1, c2] = outfitColors[o.outfit] || outfitColors.pink;
    const bodyGrad = ctx.createLinearGradient(W/2-30, 130, W/2+30, 200);
    bodyGrad.addColorStop(0, c1); bodyGrad.addColorStop(1, c2);
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(W/2-28, 130);
    ctx.quadraticCurveTo(W/2-32, 165, W/2-22, 200);
    ctx.lineTo(W/2+22, 200);
    ctx.quadraticCurveTo(W/2+32, 165, W/2+28, 130);
    ctx.closePath();
    ctx.fill();

    // Skirt
    const skirtGrad = ctx.createLinearGradient(W/2-35, 195, W/2+35, 220);
    skirtGrad.addColorStop(0, c1); skirtGrad.addColorStop(1, '#fff0f5');
    ctx.fillStyle = skirtGrad;
    ctx.beginPath();
    ctx.moveTo(W/2-22, 200);
    ctx.quadraticCurveTo(W/2-40, 210, W/2-35, 220);
    ctx.lineTo(W/2+35, 220);
    ctx.quadraticCurveTo(W/2+40, 210, W/2+22, 200);
    ctx.closePath();
    ctx.fill();

    // Arms
    ctx.fillStyle = o.skinTone;
    // Left arm
    ctx.beginPath();
    ctx.ellipse(W/2-38, 155, 8, 22, -0.2, 0, Math.PI*2);
    ctx.fill();
    // Right arm
    ctx.beginPath();
    ctx.ellipse(W/2+38, 155, 8, 22, 0.2, 0, Math.PI*2);
    ctx.fill();

    // Head
    ctx.fillStyle = o.skinTone;
    ctx.beginPath();
    ctx.ellipse(W/2, 75, 35, 38, 0, 0, Math.PI*2);
    ctx.fill();

    // Hair back layer
    const hairColors = { pink: '#ff69b4', blonde: '#ffd700', brunette: '#5c3317', black: '#1a1a1a', silver: '#c0c0c0', red: '#dc2626' };
    const hc = hairColors[o.hairColor] || o.hairColor;
    ctx.fillStyle = hc;
    if (o.hairStyle === 'long') {
      // Long flowing hair
      ctx.beginPath();
      ctx.moveTo(W/2-34, 55);
      ctx.quadraticCurveTo(W/2-50, 120, W/2-30, 170);
      ctx.lineTo(W/2-20, 170);
      ctx.quadraticCurveTo(W/2-35, 120, W/2-25, 60);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(W/2+34, 55);
      ctx.quadraticCurveTo(W/2+50, 120, W/2+30, 170);
      ctx.lineTo(W/2+20, 170);
      ctx.quadraticCurveTo(W/2+35, 120, W/2+25, 60);
      ctx.closePath();
      ctx.fill();
    } else if (o.hairStyle === 'pigtails') {
      // Pigtail bumps
      ctx.beginPath();
      ctx.ellipse(W/2-45, 55, 14, 18, -0.4, 0, Math.PI*2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(W/2+45, 55, 14, 18, 0.4, 0, Math.PI*2);
      ctx.fill();
    } else if (o.hairStyle === 'bun') {
      ctx.beginPath();
      ctx.ellipse(W/2, 35, 22, 18, 0, 0, Math.PI*2);
      ctx.fill();
    }

    // Hair top
    ctx.fillStyle = hc;
    ctx.beginPath();
    ctx.ellipse(W/2, 52, 36, 26, 0, Math.PI, Math.PI*2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(W/2-13, 72, 9, 10, 0, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(W/2+13, 72, 9, 10, 0, 0, Math.PI*2); ctx.fill();
    const eyeClr = { purple: '#9333ea', blue: '#3b82f6', green: '#22c55e', brown: '#92400e', pink: '#ec4899' };
    ctx.fillStyle = eyeClr[o.eyeColor] || o.eyeColor;
    ctx.beginPath(); ctx.ellipse(W/2-13, 73, 6, 7, 0, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(W/2+13, 73, 6, 7, 0, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath(); ctx.ellipse(W/2-13, 73, 3, 3.5, 0, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(W/2+13, 73, 3, 3.5, 0, 0, Math.PI*2); ctx.fill();
    // Eye shine
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath(); ctx.ellipse(W/2-11, 70, 2, 2.5, 0, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(W/2+15, 70, 2, 2.5, 0, 0, Math.PI*2); ctx.fill();

    // Eyelashes
    ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(W/2-13+i*2, 63); ctx.lineTo(W/2-12+i*2.2, 60); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(W/2+13+i*2, 63); ctx.lineTo(W/2+14+i*2.2, 60); ctx.stroke();
    }

    // Eyebrows
    ctx.strokeStyle = hc; ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(W/2-20, 61); ctx.quadraticCurveTo(W/2-13, 57, W/2-6, 61); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W/2+20, 61); ctx.quadraticCurveTo(W/2+13, 57, W/2+6, 61); ctx.stroke();

    // Nose
    ctx.strokeStyle = 'rgba(180,100,80,0.5)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(W/2, 78); ctx.quadraticCurveTo(W/2+4, 82, W/2+2, 84); ctx.stroke();

    // Lips
    const lipGrad = ctx.createLinearGradient(W/2-10, 88, W/2+10, 96);
    lipGrad.addColorStop(0, '#ff69b4'); lipGrad.addColorStop(0.5, '#fff'); lipGrad.addColorStop(1, '#ff1493');
    ctx.fillStyle = lipGrad;
    ctx.beginPath();
    ctx.moveTo(W/2-10, 90);
    ctx.quadraticCurveTo(W/2, 86, W/2+10, 90);
    ctx.quadraticCurveTo(W/2+8, 96, W/2, 97);
    ctx.quadraticCurveTo(W/2-8, 96, W/2-10, 90);
    ctx.closePath();
    ctx.fill();

    // Blush
    if (o.blush) {
      ctx.fillStyle = 'rgba(255,105,180,0.22)';
      ctx.beginPath(); ctx.ellipse(W/2-22, 84, 12, 7, -0.2, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(W/2+22, 84, 12, 7, 0.2, 0, Math.PI*2); ctx.fill();
    }

    // Butterfly clip in hair
    if (o.accessories && o.accessories.includes('butterfly')) {
      ctx.font = '18px serif';
      ctx.fillText('🦋', W/2+20, 45);
    }

    // Crown
    if (o.accessories && o.accessories.includes('crown')) {
      ctx.fillStyle = '#ffd700';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(W/2-16+i*16, 36);
        ctx.lineTo(W/2-12+i*16, 28);
        ctx.lineTo(W/2-8+i*16, 36);
        ctx.fill();
      }
      ctx.fillStyle = '#ffd700';
      ctx.fillRect(W/2-18, 34, 36, 6);
    }
  };

  window.avatarState = {
    skinTone: '#ffd5b0',
    hairColor: 'pink',
    hairStyle: 'long',
    eyeColor: 'purple',
    blush: true,
    outfit: 'pink',
    accessories: ['butterfly'],
  };

  window.addEventListener('load', () => {
    window.renderAvatar('avatar-canvas', window.avatarState);
  });
})();
