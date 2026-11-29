'use strict';

// Non-blocking post-attack screen damage & 1-click hull repair HUD.
// Triggered after a friend's spaceship attack lands (attack.js), leaving light edge cracks
// with a floating Repair button (zero emojis, pure SVG). Never blocks clicks or steals focus,
// and auto-repairs after 45 seconds if the user is busy coding.
window.AttackRepair = (() => {
  const AUTO_REPAIR_MS = 45_000;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const ICON_SHIELD =
    '<svg class="atk-repair-ic" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M8 1.5L13.5 3.5V7.5C13.5 10.9 11.1 13.6 8 14.5C4.9 13.6 2.5 10.9 2.5 7.5V3.5L8 1.5Z"/>' +
    '<path d="M8 5V8.5M8 11H8.01"/></svg>';

  const ICON_WRENCH =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M10.8 2.2a3.2 3.2 0 0 0-3.9 4.3L2.5 10.9a1.4 1.4 0 0 0 2 2l4.4-4.4a3.2 3.2 0 0 0 4.3-3.9l-1.9 1.9-1.6-.4-.4-1.6 1.5-2.3Z"/></svg>';

  const ICON_CHECK =
    '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M3 8.5L6.5 12L13 4.5"/></svg>';

  const ICON_CLOSE =
    '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">' +
    '<path d="M2.5 2.5L9.5 9.5M9.5 2.5L2.5 9.5"/></svg>';

  const CRACK_SVG =
    '<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">' +
    '<g fill="none" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M100 100 L68 64 L44 52 L22 30 M68 64 L58 84 L38 92" stroke="rgba(255,255,255,0.62)" stroke-width="1.4"/>' +
    '<path d="M100 100 L132 58 L158 46 L182 24 M132 58 L148 76 L172 80" stroke="rgba(255,255,255,0.58)" stroke-width="1.3"/>' +
    '<path d="M100 100 L142 126 L168 152 L184 176 M142 126 L128 154 L136 180" stroke="rgba(255,255,255,0.55)" stroke-width="1.4"/>' +
    '<path d="M100 100 L62 134 L42 162 L24 182 M62 134 L82 158 L76 184" stroke="rgba(255,255,255,0.52)" stroke-width="1.2"/>' +
    '<polygon points="100,82 116,92 114,112 96,118 84,104" stroke="var(--accent, #ff3b38)" stroke-opacity="0.55" stroke-width="1.2"/>' +
    '<circle cx="100" cy="100" r="32" stroke="rgba(255,255,255,0.24)" stroke-width="0.9" stroke-dasharray="10 7 4 9"/>' +
    '</g></svg>';

  let audioCtx = null;
  const soundEnabled = () => {
    if (window.Sfx && typeof Sfx.muted === 'function' && Sfx.muted()) return false;
    const btn = document.getElementById('sound');
    if (btn && btn.getAttribute('aria-label') === 'Sound off') return false;
    return true;
  };

  function playRepairChime() {
    if (!soundEnabled()) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      const now = audioCtx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        gain.gain.setValueAtTime(0.001, now + i * 0.06);
        gain.gain.linearRampToValueAtTime(0.08, now + i * 0.06 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.22);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.24);
      });
    } catch {}
  }

  let overlay = null;
  let hud = null;
  let autoTimer = 0;

  function ensureOverlay() {
    if (overlay && document.body.contains(overlay)) return overlay;
    overlay = document.createElement('div');
    overlay.className = 'atk-repair-overlay';
    document.body.appendChild(overlay);
    return overlay;
  }

  function clearTimers() {
    if (autoTimer) {
      clearTimeout(autoTimer);
      autoTimer = 0;
    }
  }

  function clear() {
    clearTimers();
    if (overlay) {
      overlay.remove();
      overlay = null;
    }
    if (hud) {
      hud.remove();
      hud = null;
    }
  }

  function repair(auto = false) {
    clearTimers();
    if (!overlay && !hud) return;

    if (!auto) playRepairChime();

    const ov = ensureOverlay();
    ov.classList.add('repairing');

    const sweep = document.createElement('div');
    sweep.className = 'atk-repair-sweep';
    ov.appendChild(sweep);

    if (hud) {
      hud.classList.add('done');
      const btn = hud.querySelector('.atk-repair-btn');
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = `${ICON_CHECK} Repaired`;
      }
      const hull = hud.querySelector('.atk-hull');
      if (hull) hull.innerHTML = '<span class="atk-hull-bar"><i></i></span>100%';
    }

    setTimeout(clear, 950);
  }

  function damage(attackerName = 'A friend') {
    clearTimers();
    if (hud) {
      hud.remove();
      hud = null;
    }

    const ov = ensureOverlay();
    ov.innerHTML = '';
    ov.classList.remove('repairing');
    ov.classList.add('damaged');

    // Place 3 light cracks near edges/corners so center workspace remains clear
    [
      { x: 14, y: 18, rot: -15 },
      { x: 86, y: 22, rot: 25 },
      { x: 82, y: 78, rot: -35 },
    ].forEach((p) => {
      const c = document.createElement('div');
      c.className = 'atk-repair-crack';
      c.style.left = `${p.x}vw`;
      c.style.top = `${p.y}vh`;
      c.style.transform = `translate(-50%, -50%) rotate(${p.rot}deg)`;
      c.innerHTML = CRACK_SVG;
      ov.appendChild(c);
    });

    hud = document.createElement('div');
    hud.className = 'atk-repair-hud';
    hud.setAttribute('role', 'status');
    hud.innerHTML =
      `<span class="atk-repair-info">${ICON_SHIELD} <b>${esc(attackerName)}</b> cracked your hull</span>` +
      `<span class="atk-hull"><span class="atk-hull-bar"><i></i></span>45%</span>` +
      `<button type="button" class="atk-repair-btn" title="Repair hull (auto-repairs in 45s)">${ICON_WRENCH} Repair</button>` +
      `<button type="button" class="atk-repair-close" aria-label="Dismiss" title="Dismiss">${ICON_CLOSE}</button>`;

    hud.querySelector('.atk-repair-btn').onclick = () => repair(false);
    hud.querySelector('.atk-repair-close').onclick = () => clear();
    document.body.appendChild(hud);

    autoTimer = setTimeout(() => repair(true), AUTO_REPAIR_MS);
  }

  return {
    damage,
    repair,
    clear,
  };
})();
