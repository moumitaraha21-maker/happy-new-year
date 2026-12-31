/**
 * ============================================================================
 * HAPPY NEW YEAR 2027 — GREETING WEBSITE FROM MOUMITA RAHA
 * Interactive Features:
 *  1. Multi-layered Canvas Engine: Twinkling Stars, Golden Confetti & Fireworks
 *  2. Live New Year 2027 Countdown Timer (with celebratory arrival mode)
 *  3. Polyphonic Web Audio Celebration Music Synthesizer (user-initiated only)
 *  4. "Click for a Surprise 🎁" Animated Blessing Modal + Rotating Wishes
 *  5. Floating Hearts, Stars & Golden Particles
 *  6. Native Web Share API with Clipboard Copy-Link Fallback & Toast
 *  7. Gallery Lightbox Viewer & Scroll-Reveal Transitions
 * ============================================================================
 */

(() => {
  'use strict';

  /* --------------------------------------------------------------------------
   * 1. CANVAS CELEBRATION ENGINE: STARS, GOLDEN CONFETTI & FIREWORKS
   * -------------------------------------------------------------------------- */
  const canvas = document.getElementById('celebrationCanvas');
  const ctx = canvas.getContext('2d');

  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const stars = [];
  const confettiPieces = [];
  const rockets = [];
  const sparks = [];

  const FIREWORK_PALETTES = [
    ['#ffe066', '#ffd13b', '#fff3c4'], // Radiant Gold
    ['#ff5ca8', '#ff99c8', '#ffe066'], // Rose Pink & Gold
    ['#c77dff', '#9d4edd', '#ffd13b'], // Royal Purple & Gold
    ['#ff758f', '#ffb3c1', '#fff0f3'], // Warm Coral Blush
    ['#ffd700', '#ff85c0', '#b5179e']  // Midnight Magenta Gold
  ];

  const CONFETTI_COLORS = [
    '#ffd700',
    '#ffe57f',
    '#f5b041',
    '#fff2b2',
    '#ff7eb9',
    '#d08bff'
  ];

  function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initStars();
  }

  function initStars() {
    stars.length = 0;
    const count = Math.min(Math.floor((width * height) / 9500), 140);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.85,
        radius: Math.random() * 1.7 + 0.4,
        baseAlpha: Math.random() * 0.55 + 0.25,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.028 + 0.008,
        tint: Math.random() > 0.75 ? '#ffe599' : Math.random() > 0.5 ? '#ffcce6' : '#ffffff'
      });
    }
  }

  function createConfettiPiece(startFromTop = false) {
    const isGold = Math.random() < 0.72;
    return {
      x: Math.random() * width,
      y: startFromTop ? -15 - Math.random() * 120 : Math.random() * height,
      w: Math.random() * 7 + 4,
      h: Math.random() * 4 + 2.5,
      vy: Math.random() * 1.15 + 0.55,
      vx: (Math.random() - 0.5) * 0.7,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.07,
      tilt: Math.random() * Math.PI * 2,
      tiltSpeed: Math.random() * 0.06 + 0.02,
      color: isGold
        ? CONFETTI_COLORS[Math.floor(Math.random() * 4)]
        : CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      alpha: Math.random() * 0.45 + 0.4
    };
  }

  function initConfetti() {
    confettiPieces.length = 0;
    const total = width < 640 ? 34 : 58;
    for (let i = 0; i < total; i++) {
      confettiPieces.push(createConfettiPiece(false));
    }
  }

  /**
   * Burst a firework directly at (x, y) or launch a rising rocket
   */
  function launchRocket(targetX, targetY) {
    const startX = width * (0.2 + Math.random() * 0.6);
    const destX = targetX ?? width * (0.14 + Math.random() * 0.72);
    const destY = targetY ?? height * (0.12 + Math.random() * 0.38);
    const angle = Math.atan2(destY - height, destX - startX);
    const speed = 10.5 + Math.random() * 3.5;

    rockets.push({
      x: startX,
      y: height + 10,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      destY,
      trail: [],
      palette: FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)]
    });
  }

  function explodeFirework(x, y, palette, particleMultiplier = 1) {
    const colors = palette || FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
    const count = Math.floor((width < 640 ? 46 : 72) * particleMultiplier);

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
      const speed = Math.random() * 5.4 + 1.6;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        gravity: 0.055,
        friction: 0.972,
        alpha: 1,
        decay: Math.random() * 0.014 + 0.011,
        radius: Math.random() * 2.3 + 1.1,
        color: colors[Math.floor(Math.random() * colors.length)],
        twinkle: Math.random() > 0.45
      });
    }

    // Play soft festive firework sparkle sound if music is unmuted
    AudioEngine.playSparkleChime();
  }

  /**
   * Launch a celebratory volley of multiple fireworks
   */
  function triggerFireworkSalvo(burstCount = 5) {
    for (let i = 0; i < burstCount; i++) {
      setTimeout(() => {
        launchRocket();
      }, i * 240);
    }
  }

  /**
   * Extra burst of golden confetti from top
   */
  function showerConfettiBurst(extraCount = 36) {
    for (let i = 0; i < extraCount; i++) {
      if (confettiPieces.length < 150) {
        const piece = createConfettiPiece(true);
        piece.vy = Math.random() * 2.2 + 1.2;
        piece.isTemporary = true;
        confettiPieces.push(piece);
      }
    }
  }

  function renderCanvas() {
    ctx.clearRect(0, 0, width, height);

    // 1. Twinkling Starfield
    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.phase += s.speed;
      const alpha = s.baseAlpha + Math.sin(s.phase) * 0.25;
      ctx.save();
      ctx.globalAlpha = Math.max(0.08, Math.min(1, alpha));
      ctx.fillStyle = s.tint;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 2. Falling Golden & Festive Confetti
    for (let i = confettiPieces.length - 1; i >= 0; i--) {
      const c = confettiPieces[i];
      c.y += c.vy;
      c.x += c.vx + Math.sin(c.tilt) * 0.45;
      c.rotation += c.rotationSpeed;
      c.tilt += c.tiltSpeed;

      if (c.y > height + 20) {
        if (c.isTemporary) {
          confettiPieces.splice(i, 1);
          continue;
        } else {
          c.y = -16;
          c.x = Math.random() * width;
        }
      }

      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rotation);
      ctx.scale(1, Math.cos(c.tilt));
      ctx.globalAlpha = c.alpha;
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
    }

    // 3. Rising Firework Rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 8) r.trail.shift();

      r.x += r.vx;
      r.y += r.vy;
      r.vy += 0.08;

      // Draw glowing golden tail
      for (let t = 0; t < r.trail.length; t++) {
        const pt = r.trail[t];
        ctx.save();
        ctx.globalAlpha = (t / r.trail.length) * 0.65;
        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (r.y <= r.destY || r.vy >= -1.2) {
        explodeFirework(r.x, r.y, r.palette, 1);
        rockets.splice(i, 1);
      }
    }

    // 4. Exploding Firework Sparks
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.vx *= sp.friction;
      sp.vy *= sp.friction;
      sp.vy += sp.gravity;
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.alpha -= sp.decay;

      if (sp.alpha <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      const flicker = sp.twinkle ? (Math.random() > 0.25 ? 1 : 0.35) : 1;
      ctx.globalAlpha = sp.alpha * flicker;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    requestAnimationFrame(renderCanvas);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  initConfetti();
  requestAnimationFrame(renderCanvas);

  // Grand opening fireworks when the website opens!
  setTimeout(() => triggerFireworkSalvo(4), 350);

  // Gentle ambient fireworks every few seconds
  setInterval(() => {
    if (!document.hidden && sparks.length < 220) {
      launchRocket();
      if (Math.random() > 0.55) {
        setTimeout(() => launchRocket(), 320);
      }
    }
  }, 3400);

  // Tap/click on non-interactive sky areas to burst a custom firework!
  document.addEventListener('pointerdown', (e) => {
    const interactive = e.target.closest(
      'button, a, figure, .modal-card, .lightbox-content, .top-nav'
    );
    if (!interactive) {
      explodeFirework(e.clientX, e.clientY, null, 1.1);
    }
  });

  /* --------------------------------------------------------------------------
   * 2. FLOATING HEARTS, STARS & GOLDEN PARTICLES
   * -------------------------------------------------------------------------- */
  const floatingContainer = document.getElementById('floatingElements');
  const FLOATING_SYMBOLS = ['❤️', '✨', '⭐', '💖', '✦', '🌟', '💛'];

  function spawnFloatingElement() {
    if (document.hidden || !floatingContainer) return;
    if (floatingContainer.childElementCount > 24) return;

    const el = document.createElement('span');
    el.className = 'float-item';
    el.textContent = FLOATING_SYMBOLS[Math.floor(Math.random() * FLOATING_SYMBOLS.length)];

    const leftPercent = Math.random() * 96 + 2;
    const duration = Math.random() * 8 + 10; // 10s to 18s
    const sizeRem = Math.random() * 0.75 + 0.75;
    const swayMid = `${(Math.random() - 0.5) * 70}px`;
    const swayEnd = `${(Math.random() - 0.5) * 90}px`;
    const maxOp = (Math.random() * 0.35 + 0.4).toFixed(2);

    el.style.left = `${leftPercent}%`;
    el.style.fontSize = `${sizeRem}rem`;
    el.style.animationDuration = `${duration}s`;
    el.style.setProperty('--sway-mid', swayMid);
    el.style.setProperty('--sway-end', swayEnd);
    el.style.setProperty('--max-opacity', maxOp);

    floatingContainer.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, duration * 1000);
  }

  // Seed initial floating hearts & stars
  for (let i = 0; i < 8; i++) {
    setTimeout(spawnFloatingElement, i * 450);
  }
  setInterval(spawnFloatingElement, 1350);

  /* --------------------------------------------------------------------------
   * 3. NEW YEAR 2027 LIVE COUNTDOWN TIMER
   * -------------------------------------------------------------------------- */
  const daysEl = document.getElementById('daysVal');
  const hoursEl = document.getElementById('hoursVal');
  const minutesEl = document.getElementById('minutesVal');
  const secondsEl = document.getElementById('secondsVal');
  const countdownHeading = document.getElementById('countdownHeading');
  const countdownSubtext = document.getElementById('countdownSubtext');

  const NEW_YEAR_2027 = new Date('2027-01-01T00:00:00').getTime();
  let celebratedMidnight = false;

  function padTwo(num) {
    return String(Math.max(0, num)).padStart(2, '0');
  }

  function updateCountdown() {
    const now = Date.now();
    const diff = NEW_YEAR_2027 - now;

    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';

      if (!celebratedMidnight) {
        celebratedMidnight = true;
        countdownHeading.innerHTML = '🎆 Welcome 2027! Happy New Year Everyone! 🥳';
        countdownSubtext.textContent =
          '2027 is officially here — wishing you 365 days of joy, love, and bright new beginnings!';
        triggerFireworkSalvo(7);
        showerConfettiBurst(50);
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = padTwo(days);
    hoursEl.textContent = padTwo(hours);
    minutesEl.textContent = padTwo(minutes);
    secondsEl.textContent = padTwo(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* --------------------------------------------------------------------------
   * 4. WEB AUDIO CELEBRATION MUSIC SYNTHESIZER (PLAYS ONLY ON USER ACTION)
   *    Synthesizes a warm, magical celesta/music-box rendition of
   *    "Auld Lang Syne" & twinkling festive chords — zero external MP3 failures!
   * -------------------------------------------------------------------------- */
  const AudioEngine = (() => {
    let audioCtx = null;
    let masterGain = null;
    let isPlaying = false;
    let stepTimer = null;
    let noteIndex = 0;

    // Frequencies (Hz) in warm F Major tuning
    const N = {
      C4: 261.63,
      D4: 293.66,
      E4: 329.63,
      F4: 349.23,
      G4: 392.00,
      A4: 440.00,
      Bb4: 466.16,
      C5: 523.25,
      D5: 587.33,
      F5: 698.46
    };

    // Festive "Auld Lang Syne" melody + warm triad accompaniment
    // [melodyFreq, beats, [chordFreqs]]
    const SCORE = [
      [N.C4, 1, [N.C4, N.E4, N.G4]],
      [N.F4, 1.5, [N.F4, N.A4, N.C5]],
      [N.F4, 0.5, null],
      [N.F4, 1, [N.F4, N.A4]],
      [N.A4, 1, null],
      [N.G4, 1.5, [N.C4, N.E4, N.G4]],
      [N.F4, 0.5, null],
      [N.G4, 1, null],
      [N.A4, 1, [N.C4, N.G4]],
      [N.F4, 1.5, [N.F4, N.A4, N.C5]],
      [N.F4, 0.5, null],
      [N.A4, 1, null],
      [N.C5, 1, [N.F4, N.A4]],
      [N.D5, 2.5, [N.Bb4, N.D4, N.F4]],

      [N.D5, 1, null],
      [N.C5, 1.5, [N.F4, N.A4, N.C5]],
      [N.A4, 0.5, null],
      [N.A4, 1, null],
      [N.F4, 1, [N.D4, N.F4, N.A4]],
      [N.G4, 1.5, [N.C4, N.E4, N.G4]],
      [N.F4, 0.5, null],
      [N.G4, 1, null],
      [N.A4, 0.5, null],
      [N.G4, 0.5, null],
      [N.F4, 1.5, [N.Bb4, N.D4, N.F4]],
      [N.D4, 0.5, null],
      [N.D4, 1, null],
      [N.C4, 1, [N.C4, N.E4, N.G4]],
      [N.F4, 2.5, [N.F4, N.A4, N.C5]]
    ];

    const BEAT_MS = 460;

    function ensureContext() {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return false;
        audioCtx = new AudioContextClass();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.24;
        masterGain.connect(audioCtx.destination);
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      return true;
    }

    function playCelestaNote(freq, durationSec, volume = 0.26) {
      if (!audioCtx || !isPlaying) return;
      const now = audioCtx.currentTime;

      // Fundamental warm bell tone
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);

      // Gentle upper harmonic sparkle
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);

      const harmonicGain = audioCtx.createGain();
      harmonicGain.gain.setValueAtTime(0.12, now);
      harmonicGain.gain.exponentialRampToValueAtTime(0.001, now + Math.min(0.45, durationSec));

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.linearRampToValueAtTime(volume, now + 0.025);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec * 1.35);

      osc1.connect(noteGain);
      osc2.connect(harmonicGain);
      harmonicGain.connect(noteGain);
      noteGain.connect(masterGain);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + durationSec * 1.4);
      osc2.stop(now + durationSec * 1.4);
    }

    function playWarmPadChord(freqs, durationSec) {
      if (!audioCtx || !isPlaying || !freqs) return;
      const now = audioCtx.currentTime;

      freqs.forEach((f, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f * 0.5, now); // Warm lower octave pad

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.075, now + 0.09 + idx * 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + durationSec * 1.5);

        osc.connect(gain);
        gain.connect(masterGain);

        osc.start(now);
        osc.stop(now + durationSec * 1.55);
      });
    }

    function scheduleNextStep() {
      if (!isPlaying) return;
      const [freq, beats, chord] = SCORE[noteIndex];
      const durationSec = (beats * BEAT_MS) / 1000;

      playCelestaNote(freq, durationSec, 0.28);
      if (chord) {
        playWarmPadChord(chord, durationSec * 1.4);
      }

      noteIndex = (noteIndex + 1) % SCORE.length;
      stepTimer = setTimeout(scheduleNextStep, beats * BEAT_MS);
    }

    function toggle() {
      if (!ensureContext()) return false;
      isPlaying = !isPlaying;

      if (isPlaying) {
        clearTimeout(stepTimer);
        scheduleNextStep();
      } else {
        clearTimeout(stepTimer);
      }
      return isPlaying;
    }

    function playSparkleChime() {
      if (!isPlaying || !audioCtx) return;
      const sparkleNotes = [1046.5, 1174.66, 1318.51, 1396.91, 1567.98];
      const pick = sparkleNotes[Math.floor(Math.random() * sparkleNotes.length)];
      playCelestaNote(pick, 0.35, 0.06);
    }

    function playGiftArpeggio() {
      if (!isPlaying || !audioCtx) return;
      const arp = [523.25, 659.25, 783.99, 1046.5];
      arp.forEach((f, idx) => {
        setTimeout(() => playCelestaNote(f, 0.55, 0.16), idx * 90);
      });
    }

    return {
      toggle,
      playSparkleChime,
      playGiftArpeggio
    };
  })();

  const musicToggleBtn = document.getElementById('musicToggleBtn');
  const musicIcon = document.getElementById('musicIcon');
  const musicLabel = document.getElementById('musicLabel');

  musicToggleBtn.addEventListener('click', () => {
    const active = AudioEngine.toggle();
    musicToggleBtn.classList.toggle('is-playing', active);
    musicToggleBtn.setAttribute('aria-pressed', String(active));
    musicIcon.textContent = active ? '🎵' : '🔇';
    musicLabel.textContent = active ? 'Mute Music' : 'Play Music';

    showToast(
      active ? 'Celebration music playing! 🎶' : 'Celebration music muted 🔇',
      active ? '🎵' : '🔇'
    );
  });

  /* --------------------------------------------------------------------------
   * 5. "CLICK FOR A SURPRISE 🎁" MODAL & ROTATING ANIMATED WISHES
   * -------------------------------------------------------------------------- */
  const SURPRISE_WISHES = [
    'May 2027 wrap your life in golden moments, fill your home with laughter, crown your efforts with shining success, and bless you and your loved ones with radiant health and peace!',
    'You are truly special! May every sunrise of 2027 bring fresh inspiration, unstoppable confidence, sweet friendships, and magical surprises that make your heart dance with joy!',
    'Here is a sparkling wish just for you: May obstacles turn into stepping stones, dreams blossom into milestones, and every single day of 2027 give you a bright reason to smile!',
    'May peace embrace your nights, kindness surround your journey, and 2027 become the most unforgettable, blessed, and joyful chapter of your life yet!'
  ];

  let currentWishIdx = 0;
  const surpriseModal = document.getElementById('surpriseModal');
  const surpriseDynamicWish = document.getElementById('surpriseDynamicWish');
  const surpriseBtn = document.getElementById('surpriseBtn');
  const surpriseFooterBtn = document.getElementById('surpriseFooterBtn');
  const closeSurpriseBtn = document.getElementById('closeSurpriseBtn');
  const anotherWishBtn = document.getElementById('anotherWishBtn');
  const celebrateMoreBtn = document.getElementById('celebrateMoreBtn');
  const fireworksBtn = document.getElementById('fireworksBtn');

  function openSurpriseModal() {
    surpriseModal.hidden = false;
    document.body.style.overflow = 'hidden';

    // Celebratory fireworks, confetti & floating hearts!
    triggerFireworkSalvo(6);
    showerConfettiBurst(48);
    for (let i = 0; i < 6; i++) {
      setTimeout(spawnFloatingElement, i * 120);
    }
    AudioEngine.playGiftArpeggio();
    closeSurpriseBtn.focus();
  }

  function closeSurpriseModal() {
    surpriseModal.hidden = true;
    document.body.style.overflow = '';
  }

  surpriseBtn.addEventListener('click', openSurpriseModal);
  surpriseFooterBtn.addEventListener('click', openSurpriseModal);
  closeSurpriseBtn.addEventListener('click', closeSurpriseModal);

  anotherWishBtn.addEventListener('click', () => {
    currentWishIdx = (currentWishIdx + 1) % SURPRISE_WISHES.length;
    surpriseDynamicWish.style.opacity = '0';
    setTimeout(() => {
      surpriseDynamicWish.textContent = SURPRISE_WISHES[currentWishIdx];
      surpriseDynamicWish.style.opacity = '1';
    }, 200);
    triggerFireworkSalvo(3);
    showerConfettiBurst(24);
    AudioEngine.playGiftArpeggio();
  });

  celebrateMoreBtn.addEventListener('click', () => {
    triggerFireworkSalvo(8);
    showerConfettiBurst(55);
    showToast('Grand 2027 fireworks launched! 🎆', '🎆');
  });

  fireworksBtn.addEventListener('click', () => {
    triggerFireworkSalvo(6);
    showerConfettiBurst(30);
    showToast('Sparkling fireworks launched! ✨', '🎆');
  });

  surpriseModal.addEventListener('click', (e) => {
    if (e.target === surpriseModal) closeSurpriseModal();
  });

  /* --------------------------------------------------------------------------
   * 6. GALLERY LIGHTBOX PREVIEW
   * -------------------------------------------------------------------------- */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');

  document.querySelectorAll('.gallery-card').forEach((card) => {
    const activateCard = () => {
      const img = card.querySelector('img');
      const title = card.querySelector('h3');
      const desc = card.querySelector('p');
      if (!img) return;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxTitle.textContent = title ? title.textContent : '';
      lightboxDesc.textContent = desc ? desc.textContent : '';
      lightboxModal.hidden = false;
      document.body.style.overflow = 'hidden';
      closeLightboxBtn.focus();
    };

    card.addEventListener('click', activateCard);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateCard();
      }
    });
  });

  function closeLightbox() {
    lightboxModal.hidden = true;
    document.body.style.overflow = '';
  }

  closeLightboxBtn.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // Escape key closes active modal
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!surpriseModal.hidden) closeSurpriseModal();
      if (!lightboxModal.hidden) closeLightbox();
    }
  });

  /* --------------------------------------------------------------------------
   * 7. NATIVE WEB SHARE API WITH COPY-LINK FALLBACK & TOAST
   * -------------------------------------------------------------------------- */
  const toastEl = document.getElementById('toastNotification');
  const toastIconEl = document.getElementById('toastIcon');
  const toastMsgEl = document.getElementById('toastMessage');
  let toastTimer = null;

  function showToast(message, icon = '✨') {
    toastIconEl.textContent = icon;
    toastMsgEl.textContent = message;
    toastEl.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-shown');
    }, 3200);
  }

  async function copyLinkFallback(url) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        showToast('Greeting link copied! Share it with everyone 💖', '🔗');
        return;
      }
    } catch (_) {
      // Proceed to textarea fallback
    }

    const tempInput = document.createElement('textarea');
    tempInput.value = url;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.opacity = '0';
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      showToast('Greeting link copied! Share it with everyone 💖', '🔗');
    } catch (_) {
      showToast('Copy this page URL from your browser bar to share ✨', '💌');
    } finally {
      tempInput.remove();
    }
  }

  async function handleShareGreeting() {
    const shareUrl = window.location.href;
    const shareData = {
      title: 'Happy New Year 2027 ✨ | From Moumita Raha',
      text: '✨ Happy New Year 2027! Sending lots of love, joy, and warm wishes from Moumita Raha to Everyone! ❤️🎆',
      url: shareUrl
    };

    // Use native browser sharing when supported over HTTP/HTTPS
    if (
      navigator.share &&
      /^https?:\/\//i.test(shareUrl) &&
      (!navigator.canShare || navigator.canShare(shareData))
    ) {
      try {
        await navigator.share(shareData);
        showToast('Thank you for sharing warm wishes! ❤️', '🥳');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    // Fallback to copying link
    await copyLinkFallback(shareUrl);
  }

  ['shareTopBtn', 'shareMainBtn', 'shareFooterBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', handleShareGreeting);
  });

  /* --------------------------------------------------------------------------
   * 8. SMOOTH SCROLL-REVEAL OBSERVER
   * -------------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }
})();
