/**
 * Eureka Fine-Art Ancient Greek Valley Backdrop Engine
 * - `#valley-canvas` (behind theme veil):
 *     * 3 pixel-aligned classical Romantic oil paintings (Day / Golden Sunset / Starlit Night)
 *     * Viewport-safe Setting Sun & Rising Crescent Moon + sunset horizon wash + subtle stars
 * - `#valley-life-canvas` (above theme veil, still z-index: -1 behind all content):
 *     * Daytime: randomly spawning solo birds & loose flocks with organic wingbeat/glide cycles
 *     * Nighttime: serene multi-depth foreground fireflies pulsing softly across the meadow & flanks
 */

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function initValleyBackdrop() {
  const canvas = document.getElementById("valley-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return;

  const lifeCanvas = document.getElementById("valley-life-canvas");
  const lctx = lifeCanvas ? lifeCanvas.getContext("2d", { alpha: true }) : null;

  const reducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const rand = mulberry32(2502026);

  // Subtle ambient stars in normalized painting coordinates (upper sky y: 0.03..0.44)
  const stars = Array.from({ length: 58 }, () => ({
    nx: 0.03 + rand() * 0.94,
    ny: 0.03 + rand() * 0.39,
    r: 0.7 + rand() * 1.45,
    phase: rand() * Math.PI * 2,
    speed: 0.8 + rand() * 1.6,
    warm: rand() > 0.68
  }));

  /* ---- STOCHASTIC DAYTIME BIRDS (Spawn randomly across open sky) ---- */
  const activeBirds = [];
  let nextSpawnAtSec = 0;

  function spawnBirdGroup(nowSec, prewarm = false) {
    const dir = Math.random() < 0.56 ? 1 : -1;
    const count = Math.random() < 0.45 ? 1 : 2 + Math.floor(Math.random() * 3); // 1 to 4 birds
    const baseY = 0.13 + Math.random() * 0.25; // Upper open sky, safely below topbar
    const baseDepth = 0.65 + Math.random() * 0.7; // 0.65 (far) .. 1.35 (closer)
    const baseSpeed = (0.017 + Math.random() * 0.014) * baseDepth; // normalized viewport width / sec
    const startX = prewarm
      ? 0.12 + Math.random() * 0.72
      : dir > 0
        ? -0.05 - Math.random() * 0.04
        : 1.05 + Math.random() * 0.04;

    for (let i = 0; i < count; i++) {
      const depth = clamp(baseDepth * (0.88 + Math.random() * 0.24), 0.55, 1.45);
      activeBirds.push({
        x: startX - dir * (i * (0.022 + Math.random() * 0.02)),
        y: clamp(baseY + (i === 0 ? 0 : (Math.random() - 0.42) * 0.055), 0.11, 0.44),
        dir,
        vx: dir * baseSpeed * (0.93 + Math.random() * 0.14),
        vyDrift: (Math.random() - 0.5) * 0.0022,
        span: (7.5 + Math.random() * 5.5) * depth,
        alpha: clamp(0.24 + depth * 0.16, 0.22, 0.46),
        flapRate: 4.8 + Math.random() * 2.1,
        flapPhase: Math.random() * Math.PI * 2,
        glideCycle: 3.4 + Math.random() * 3.0,
        glidePhase: Math.random() * Math.PI * 2,
        bobPhase: Math.random() * Math.PI * 2,
        bobAmp: 0.005 + Math.random() * 0.008,
        bornSec: nowSec
      });
    }
    // Keep bird count gentle and airy
    while (activeBirds.length > 10) activeBirds.shift();
  }

  // Seed 2 gentle initial flocks/solo birds so daytime sky feels immediately alive
  spawnBirdGroup(0, true);
  spawnBirdGroup(0, true);
  nextSpawnAtSec = 2.8 + Math.random() * 3.5;

  /* ---- MULTI-DEPTH FOREGROUND NIGHT FIREFLIES (Lower meadow + calm margins) ---- */
  const fireflies = Array.from({ length: 30 }, (_, idx) => {
    const isNear = idx < 11; // 11 larger soft foreground bokeh fireflies + 19 mid-meadow sparks
    const isFlank = idx >= 22; // 8 fireflies gently rising along left/right framing edges
    let nx;
    let ny;
    if (isFlank) {
      nx = idx % 2 === 0 ? 0.03 + rand() * 0.19 : 0.78 + rand() * 0.19;
      ny = 0.46 + rand() * 0.46;
    } else if (isNear) {
      nx = 0.04 + rand() * 0.92;
      ny = 0.72 + rand() * 0.25;
    } else {
      nx = 0.05 + rand() * 0.9;
      ny = 0.60 + rand() * 0.34;
    }
    return {
      nx,
      ny,
      isNear,
      r: isNear ? 2.4 + rand() * 2.2 : 1.3 + rand() * 1.4,
      glowMul: isNear ? 6.8 + rand() * 2.5 : 5.0 + rand() * 2.0,
      phaseX: rand() * Math.PI * 2,
      phaseY: rand() * Math.PI * 2,
      speedX: 0.22 + rand() * 0.36,
      speedY: 0.18 + rand() * 0.32,
      driftX: (isNear ? 26 : 16) + rand() * 22,
      driftY: (isNear ? 16 : 10) + rand() * 14,
      pulsePhase: rand() * Math.PI * 2,
      pulseSpeed: 0.75 + rand() * 1.15,
      warmHue: rand() // blends between warm gold & soft chartreuse firefly light
    };
  });

  // Pre-rendered mathematically smooth crescent moon sprite (zero arc seam artifacts)
  const moonSprite = document.createElement("canvas");
  moonSprite.width = 96;
  moonSprite.height = 96;
  const mctx = moonSprite.getContext("2d");
  if (mctx) {
    mctx.translate(48, 48);
    mctx.rotate(-0.38);
    const mg = mctx.createRadialGradient(-4, -3, 2, 0, 0, 23);
    mg.addColorStop(0, "#fffdf5");
    mg.addColorStop(0.7, "#eef3ff");
    mg.addColorStop(1, "#cfdcf5");
    mctx.fillStyle = mg;
    mctx.beginPath();
    mctx.arc(0, 0, 21, 0, Math.PI * 2);
    mctx.fill();
    mctx.globalCompositeOperation = "destination-out";
    mctx.beginPath();
    mctx.arc(9.5, -3.5, 18.6, 0, Math.PI * 2);
    mctx.fill();
    mctx.globalCompositeOperation = "source-over";
  }

  let dayImg = null;
  let duskImg = null;
  let nightImg = null;

  let W = 1440;
  let H = 900;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = Math.max(320, Math.round(window.innerWidth * dpr));
    H = Math.max(240, Math.round(window.innerHeight * dpr));
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    if (lifeCanvas && (lifeCanvas.width !== W || lifeCanvas.height !== H)) {
      lifeCanvas.width = W;
      lifeCanvas.height = H;
    }
  }
  resize();
  window.addEventListener("resize", () => {
    resize();
    renderFrame(performance.now());
  });

  // Compute CSS-style object-fit: cover rectangle so paintings stay framed across normal & ultrawide screens
  function getCoverRect(img) {
    const iw = img ? img.naturalWidth || 16 : 16;
    const ih = img ? img.naturalHeight || 9 : 9;
    const scale = Math.max(W / iw, H / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (W - dw) * 0.5;
    // Slight downward shift on ultrawide screens so the Doric temple & valley stay prominently framed
    const dy = (H - dh) * 0.54;
    return { dx, dy, dw, dh };
  }

  const TRANSITION_MS = 2400;
  let progress = document.documentElement.getAttribute("data-theme") === "dark" ? 1 : 0;
  let targetProgress = progress;
  let fromProgress = progress;
  let animStart = 0;
  let lastTimeSec = performance.now() * 0.001;
  let rafId = 0;

  function drawBirdSilhouette(c, x, y, span, flapY, dir, alpha, lineWidth) {
    c.save();
    c.translate(x, y);
    // Subtle banking tilt in flight direction
    c.rotate(dir * 0.06);
    c.strokeStyle = `rgba(54, 52, 48, ${alpha})`;
    c.lineWidth = lineWidth;
    c.lineCap = "round";
    c.lineJoin = "round";
    c.beginPath();
    // Graceful curved gull/swallow wings
    c.moveTo(-span, flapY);
    c.quadraticCurveTo(-span * 0.52, -span * 0.34 + flapY * 0.25, 0, 0);
    c.quadraticCurveTo(span * 0.52, -span * 0.34 + flapY * 0.25, span, flapY);
    c.stroke();
    c.restore();
  }

  function renderAmbientLife(t, duskPeak, timeSec, dt, dpr, topbarSafeY) {
    if (!lctx) return;
    lctx.clearRect(0, 0, W, H);

    /* ---- DAYTIME: RANDOMLY SPAWNING GRACEFUL BIRDS ---- */
    const birdVis = 1 - smoothstep(0.32, 0.58, t);
    if (birdVis > 0.01) {
      if (!reducedMotion && timeSec >= nextSpawnAtSec && activeBirds.length < 7) {
        spawnBirdGroup(timeSec, false);
        nextSpawnAtSec = timeSec + 3.2 + Math.random() * 4.8;
      }

      for (let i = activeBirds.length - 1; i >= 0; i--) {
        const b = activeBirds[i];
        if (!reducedMotion) {
          b.x += b.vx * dt;
          b.y += b.vyDrift * dt;
        }
        // Cull birds once safely offscreen
        if (b.x < -0.14 || b.x > 1.14) {
          activeBirds.splice(i, 1);
          continue;
        }

        const px = b.x * W;
        const bob = reducedMotion ? 0 : Math.sin(timeSec * 1.15 + b.bobPhase) * b.bobAmp * H;
        const py = Math.max(topbarSafeY + 26 * dpr, b.y * H + bob);

        // Organic wingbeat alternating with brief calm glide
        const glideEnvelope = reducedMotion
          ? 0.35
          : smoothstep(-0.2, 0.45, Math.sin((timeSec / b.glideCycle) * Math.PI * 2 + b.glidePhase));
        const wing = reducedMotion
          ? 1.5 * dpr
          : Math.sin(timeSec * b.flapRate + b.flapPhase) * (b.span * 0.42 * dpr) * (0.28 + 0.72 * glideEnvelope) +
            b.span * 0.08 * dpr;

        // Soft fade near left/right screen edges
        const edgeFade = smoothstep(-0.04, 0.06, b.x) * (1 - smoothstep(0.94, 1.04, b.x));
        const a = b.alpha * birdVis * edgeFade;
        if (a > 0.01) {
          drawBirdSilhouette(
            lctx,
            px,
            py,
            b.span * dpr,
            wing,
            b.dir,
            a,
            Math.max(1.15, (b.span / 8.5) * 1.45 * dpr)
          );
        }
      }
    }

    /* ---- NIGHTTIME: SERENE FOREGROUND MEADOW FIREFLIES ---- */
    const flyVis = smoothstep(0.58, 0.94, t);
    if (flyVis > 0.01) {
      lctx.save();
      lctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < fireflies.length; i++) {
        const fl = fireflies[i];
        const fx =
          fl.nx * W +
          (reducedMotion ? 0 : Math.sin(timeSec * fl.speedX + fl.phaseX) * fl.driftX * dpr) +
          (reducedMotion ? 0 : Math.cos(timeSec * fl.speedX * 0.43 + fl.phaseY) * (fl.driftX * 0.4) * dpr);
        const fy =
          fl.ny * H +
          (reducedMotion ? 0 : Math.cos(timeSec * fl.speedY + fl.phaseY) * fl.driftY * dpr);

        // Authentic slow bioluminescent pulse (peaceful glow -> dim rest -> gentle glow)
        const wave = reducedMotion
          ? 0.72
          : Math.pow(0.5 + 0.5 * Math.sin(timeSec * fl.pulseSpeed + fl.pulsePhase), 2.4);
        const pulse = 0.16 + 0.84 * wave;
        const alpha = flyVis * pulse * (fl.isNear ? 0.88 : 0.68);

        const gCol = Math.round(lerp(228, 246, fl.warmHue));
        const bCol = Math.round(lerp(116, 158, fl.warmHue));
        const outerR = fl.r * fl.glowMul * dpr * (0.85 + 0.25 * wave);

        // Soft diffused warm aura
        const aura = lctx.createRadialGradient(fx, fy, 0.5, fx, fy, outerR);
        aura.addColorStop(0, `rgba(255, 250, 210, ${alpha * 0.95})`);
        aura.addColorStop(0.24, `rgba(255, ${gCol}, ${bCol}, ${alpha * 0.52})`);
        aura.addColorStop(0.58, `rgba(232, ${gCol - 12}, ${bCol - 28}, ${alpha * 0.14})`);
        aura.addColorStop(1, "rgba(220, 210, 90, 0)");
        lctx.fillStyle = aura;
        lctx.beginPath();
        lctx.arc(fx, fy, outerR, 0, Math.PI * 2);
        lctx.fill();

        // Tiny bright lantern core for crispness
        lctx.fillStyle = `rgba(255, 253, 232, ${alpha * 0.92})`;
        lctx.beginPath();
        lctx.arc(fx, fy, fl.r * 0.55 * dpr, 0, Math.PI * 2);
        lctx.fill();
      }
      lctx.restore();
    }
  }

  function renderFrame(nowMs) {
    const timeSec = nowMs * 0.001;
    const dt = clamp(timeSec - lastTimeSec, 0, 0.08);
    lastTimeSec = timeSec;

    if (progress !== targetProgress) {
      const elapsed = nowMs - animStart;
      const u = clamp(elapsed / TRANSITION_MS, 0, 1);
      progress = lerp(fromProgress, targetProgress, easeInOutCubic(u));
      if (u >= 1) progress = targetProgress;
    }

    const t = progress;
    const duskPeak = Math.sin(clamp(t, 0, 1) * Math.PI); // Smooth bell peaking at t = 0.5

    // Clean base fallback while images load
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "source-over";
    const bgR = Math.round(lerp(245, 19, t));
    const bgG = Math.round(lerp(241, 22, t));
    const bgB = Math.round(lerp(232, 30, t));
    ctx.fillStyle = `rgb(${bgR},${bgG},${bgB})`;
    ctx.fillRect(0, 0, W, H);

    const refImg = dayImg || duskImg || nightImg;
    const rect = getCoverRect(refImg);
    const toX = (nx) => rect.dx + nx * rect.dw;
    const toY = (ny) => rect.dy + ny * rect.dh;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const unit = Math.min(rect.dw / 1440, 1.35 * dpr);

    // Viewport-safe sky anchor: ALWAYS visible cleanly below the 78px topbar on every screen (1280px to 4K ultrawide)
    const topbarSafeY = 78 * dpr;
    const horizonY = clamp(toY(0.54), topbarSafeY + 180 * dpr, H * 0.84);
    const skyPocketX = clamp(W * 0.5 - 88 * dpr, 90 * dpr, W - 90 * dpr);
    const skyPocketY = clamp(H * 0.19, topbarSafeY + 54 * dpr, horizonY - 95 * dpr);

    /* ---- 1. PIXEL-ALIGNED 3-STAGE OIL PAINTING COMPOSITE ---- */
    const duskAlpha = smoothstep(0.03, 0.48, t);
    const nightAlpha = smoothstep(0.45, 0.96, t);

    if (dayImg && nightAlpha < 0.999) {
      ctx.globalAlpha = 1;
      ctx.drawImage(dayImg, rect.dx, rect.dy, rect.dw, rect.dh);
    }
    if (duskImg && duskAlpha > 0.001 && nightAlpha < 0.999) {
      ctx.globalAlpha = duskAlpha;
      ctx.drawImage(duskImg, rect.dx, rect.dy, rect.dw, rect.dh);
    }
    if (nightImg && nightAlpha > 0.001) {
      ctx.globalAlpha = nightAlpha;
      ctx.drawImage(nightImg, rect.dx, rect.dy, rect.dw, rect.dh);
    }
    ctx.globalAlpha = 1;

    /* ---- 2. SETTING / RISING SUN & WARM MEDITERRANEAN LIGHT ---- */
    const sunU = clamp(t / 0.62, 0, 1);
    const sunVis = 1 - smoothstep(0.44, 0.64, t);
    const sunSetX = clamp(toX(0.345), W * 0.18, W * 0.44);
    const sunX = lerp(skyPocketX, sunSetX, sunU);
    const sunY = lerp(skyPocketY, horizonY + 14 * dpr, sunU * sunU * 0.72 + sunU * 0.28);

    if (sunVis > 0.01) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, horizonY + 22 * dpr);
      ctx.clip();

      ctx.globalCompositeOperation = "screen";
      const warmMix = clamp(sunU * 1.25, 0, 1);
      const rCore = 255;
      const gCore = Math.round(lerp(244, 174, warmMix));
      const bCore = Math.round(lerp(202, 92, warmMix));

      const haloR = lerp(195, 290, duskPeak) * unit;
      const breathe = reducedMotion ? 1 : 0.96 + 0.04 * Math.sin(timeSec * 0.55);
      const sunHalo = ctx.createRadialGradient(sunX, sunY, 5 * unit, sunX, sunY, haloR * breathe);
      sunHalo.addColorStop(0, `rgba(${rCore}, ${gCore}, ${bCore}, ${0.72 * sunVis})`);
      sunHalo.addColorStop(0.24, `rgba(255, ${Math.round(lerp(222, 148, warmMix))}, ${Math.round(lerp(144, 78, warmMix))}, ${0.34 * sunVis})`);
      sunHalo.addColorStop(0.6, `rgba(248, 148, 92, ${0.12 * sunVis})`);
      sunHalo.addColorStop(1, "rgba(248, 148, 92, 0)");
      ctx.fillStyle = sunHalo;
      ctx.beginPath();
      ctx.arc(sunX, sunY, haloR * breathe, 0, Math.PI * 2);
      ctx.fill();

      // Warm golden-amber solar disc (gently visible even through the heavier daytime veil)
      ctx.globalCompositeOperation = "source-over";
      const discAlpha = lerp(0.72, 0.94, duskPeak) * sunVis;
      const discR = lerp(21, 27, duskPeak) * dpr;
      const discGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, discR);
      discGrad.addColorStop(0, `rgba(255, ${Math.round(lerp(222, 186, warmMix))}, ${Math.round(lerp(122, 92, warmMix))}, ${discAlpha})`);
      discGrad.addColorStop(0.62, `rgba(255, ${Math.round(lerp(194, 146, warmMix))}, ${Math.round(lerp(88, 64, warmMix))}, ${discAlpha * 0.76})`);
      discGrad.addColorStop(1, "rgba(255, 180, 84, 0)");
      ctx.fillStyle = discGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, discR, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    /* ---- 3. GOLDEN DUSK / DAWN ATMOSPHERIC WASH ---- */
    if (duskPeak > 0.02) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      const gx = sunSetX;
      const gy = horizonY;
      const wash = ctx.createRadialGradient(gx, gy, 15 * unit, gx, gy, 620 * unit);
      wash.addColorStop(0, `rgba(255, 174, 96, ${0.28 * duskPeak})`);
      wash.addColorStop(0.42, `rgba(232, 122, 114, ${0.13 * duskPeak})`);
      wash.addColorStop(1, "rgba(130, 82, 136, 0)");
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    /* ---- 4. RISING CRESCENT MOON (Arcs smoothly into the viewport-safe open sky pocket) ---- */
    const moonVis = smoothstep(0.42, 0.78, t);
    const moonU = clamp((t - 0.38) / 0.62, 0, 1);
    const moonRiseX = clamp(W * 0.5 + 32 * dpr, W * 0.45, W * 0.65);
    const moonX = lerp(moonRiseX, skyPocketX, moonU);
    const moonY = lerp(horizonY + 8 * dpr, skyPocketY, 1 - Math.pow(1 - moonU, 1.85));

    if (moonVis > 0.01) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, horizonY + 12 * dpr);
      ctx.clip();

      const breathe = reducedMotion ? 1 : 0.94 + 0.06 * Math.sin(timeSec * 0.7);
      ctx.globalCompositeOperation = "screen";
      const mHalo = ctx.createRadialGradient(moonX, moonY, 6 * dpr, moonX, moonY, 185 * dpr * breathe);
      mHalo.addColorStop(0, `rgba(224, 238, 255, ${0.42 * moonVis})`);
      mHalo.addColorStop(0.32, `rgba(142, 178, 232, ${0.18 * moonVis})`);
      mHalo.addColorStop(1, "rgba(120, 160, 224, 0)");
      ctx.fillStyle = mHalo;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 185 * dpr * breathe, 0, Math.PI * 2);
      ctx.fill();

      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 0.95 * moonVis;
      const ms = 92 * dpr;
      ctx.drawImage(moonSprite, moonX - ms * 0.5, moonY - ms * 0.5, ms, ms);
      ctx.restore();
    }

    /* ---- 5. SUBTLE TWINKLING NIGHT STARS ---- */
    const starVis = smoothstep(0.56, 0.94, t);
    if (starVis > 0.01) {
      ctx.save();
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        const tw = reducedMotion ? 0.8 : 0.45 + 0.55 * Math.sin(timeSec * st.speed + st.phase);
        const a = starVis * tw * 0.72;
        ctx.fillStyle = st.warm ? `rgba(255, 244, 220, ${a})` : `rgba(222, 238, 255, ${a})`;
        ctx.beginPath();
        ctx.arc(toX(st.nx), toY(st.ny), st.r * unit, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    /* ---- 6. AMBIENT LIFE OVERLAY (Stochastic Daytime Birds + Foreground Night Fireflies) ---- */
    renderAmbientLife(t, duskPeak, timeSec, dt, dpr, topbarSafeY);

    if (!reducedMotion && !document.hidden) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function startLoop() {
    cancelAnimationFrame(rafId);
    lastTimeSec = performance.now() * 0.001;
    rafId = requestAnimationFrame(renderFrame);
  }

  function transitionToTheme(theme) {
    fromProgress = progress;
    targetProgress = theme === "dark" ? 1 : 0;
    animStart = performance.now();
    if (reducedMotion) {
      progress = targetProgress;
      renderFrame(animStart);
    } else {
      startLoop();
    }
  }

  const observer = new MutationObserver(() => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const want = isDark ? 1 : 0;
    if (want !== targetProgress) {
      transitionToTheme(isDark ? "dark" : "light");
    }
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      cancelAnimationFrame(rafId);
    } else if (!reducedMotion) {
      startLoop();
    }
  });

  Promise.all([
    loadImage("./assets/bg-valley-day.jpg").then((img) => {
      dayImg = img;
      renderFrame(performance.now());
    }),
    loadImage("./assets/bg-valley-dusk.jpg").then((img) => {
      duskImg = img;
      renderFrame(performance.now());
    }),
    loadImage("./assets/bg-valley-night.jpg").then((img) => {
      nightImg = img;
      renderFrame(performance.now());
    })
  ]);

  renderFrame(performance.now());
  if (!reducedMotion) startLoop();
}
