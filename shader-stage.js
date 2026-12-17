(() => {
  /* Native WebGL GLSL obsidian / Xuan paper silk terrain stage:
     Dual-layer "Zero-Latency Blade Tip (u_mouse_raw) + High-Elasticity Ink Tail (u_trail[6])",
     full-viewport 100% responsiveness without UI throttling, gradient-normalized razor contours,
     scroll-velocity kinetic shear, dual-ring refractive ripples, and matching 2D Canvas fallback. */
  const canvas = document.getElementById("shader-stage");
  if (!canvas) return;

  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const TRAIL_LEN = 6;
  const trail = Array.from({ length: TRAIL_LEN }, () => ({
    x: 0.56,
    y: 0.62,
    vx: 0,
    vy: 0
  }));
  const trailData = new Float32Array(TRAIL_LEN * 4);

  const state = {
    rawMx: 0.56,
    rawMy: 0.62,
    hasPointer: false,
    vel: 0,
    focusTarget: 1.0,
    sFocus: 1.0,
    scroll: 0,
    prevScroll: 0,
    sscroll: 0,
    sScrollVel: 0,
    light: root.dataset.theme === "light" ? 1 : 0,
    slight: root.dataset.theme === "light" ? 1 : 0,
    pulseX: 0.5,
    pulseY: 0.5,
    pulseAge: 9.0,
    pulseMode: 0.0, /* 0 = jade evolution wave, 1 = amber/crimson intercept wave */
    paused: false
  };

  let renderOnce = () => {};

  window.YIMING_SHADER = {
    pulse(nx = 0.5, ny = 0.5, mode = 0) {
      state.pulseX = Math.max(0, Math.min(1, nx));
      state.pulseY = Math.max(0, Math.min(1, ny));
      state.pulseAge = 0.0;
      state.pulseMode = mode ? 1.0 : 0.0;
      if (reduceMotion) renderOnce();
    },
    syncTheme() {
      state.light = root.dataset.theme === "light" ? 1 : 0;
      if (reduceMotion) {
        state.slight = state.light;
        renderOnce();
      }
    }
  };

  /* Zero-lag 1:1 pointer capture across 100% of viewport (no card/UI hover throttling) */
  if (finePointer) {
    window.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      const nx = e.clientX / Math.max(1, window.innerWidth);
      const ny = 1.0 - e.clientY / Math.max(1, window.innerHeight);

      if (!state.hasPointer) {
        state.hasPointer = true;
        for (let k = 0; k < TRAIL_LEN; k++) {
          trail[k].x = nx;
          trail[k].y = ny;
          trail[k].vx = 0;
          trail[k].vy = 0;
        }
      } else {
        const dist = Math.hypot(nx - state.rawMx, ny - state.rawMy);
        state.vel = Math.min(1.25, state.vel + dist * 5.4);
      }

      state.rawMx = nx;
      state.rawMy = ny;
      state.focusTarget = 1.0;
      state.sFocus = 1.0;
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      state.focusTarget = 0.58;
    });

    window.addEventListener("blur", () => {
      state.focusTarget = 0.58;
    });
  }

  const readScrollNorm = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    return window.scrollY / max;
  };
  state.scroll = readScrollNorm();
  state.prevScroll = state.scroll;
  state.sscroll = state.scroll;

  window.addEventListener("scroll", () => {
    state.scroll = readScrollNorm();
  }, { passive: true });

  document.addEventListener("click", (e) => {
    if (reduceMotion) return;
    if (e.target.closest("a, button, input, dialog, #palette, .search-panel, .search-backdrop, .menu-panel")) return;
    window.YIMING_SHADER.pulse(
      e.clientX / Math.max(1, window.innerWidth),
      1.0 - e.clientY / Math.max(1, window.innerHeight),
      0
    );
  });

  /* Frame-rate invariant dual-layer physics (60Hz-240Hz):
     trail[0] anchors 1:1 to raw cursor; trail[1..5] snap cleanly in ~0.45s */
  const stepPhysics = (dt) => {
    state.light = root.dataset.theme === "light" ? 1 : 0;

    state.vel *= Math.exp(-dt * 7.8);
    if (state.vel < 0.0005) state.vel = 0;

    state.sFocus += (state.focusTarget - state.sFocus) * (1 - Math.exp(-dt * 12.0));

    const safeDt = Math.max(dt, 0.006);
    const rawScrollVel = (state.scroll - state.prevScroll) / safeDt;
    state.prevScroll = state.scroll;
    const clampedScrollVel = Math.max(-1.25, Math.min(1.25, rawScrollVel * 0.65));
    state.sScrollVel += (clampedScrollVel - state.sScrollVel) * (1 - Math.exp(-dt * 10.5));
    if (Math.abs(state.sScrollVel) < 0.0005) state.sScrollVel = 0;

    state.sscroll += (state.scroll - state.sscroll) * (1 - Math.exp(-dt * 10.0));
    state.slight += (state.light - state.slight) * (1 - Math.exp(-dt * 10.0));
    state.pulseAge = Math.min(9.0, state.pulseAge + dt * 1.48);

    /* trail[0]: exact 1:1 anchor to raw cursor on current frame (0ms lag) */
    const p0x = trail[0].x;
    const p0y = trail[0].y;
    trail[0].x = state.rawMx;
    trail[0].y = state.rawMy;
    const instVx0 = Math.max(-1.5, Math.min(1.5, ((trail[0].x - p0x) / safeDt) * 0.34));
    const instVy0 = Math.max(-1.5, Math.min(1.5, ((trail[0].y - p0y) / safeDt) * 0.34));
    const kVel0 = 1 - Math.exp(-dt * 18.0);
    trail[0].vx += (instVx0 - trail[0].vx) * kVel0;
    trail[0].vy += (instVy0 - trail[0].vy) * kVel0;
    if (Math.abs(trail[0].vx) < 0.0005) trail[0].vx = 0;
    if (Math.abs(trail[0].vy) < 0.0005) trail[0].vy = 0;

    trailData[0] = trail[0].x;
    trailData[1] = trail[0].y;
    trailData[2] = trail[0].vx;
    trailData[3] = trail[0].vy;

    /* trail[1..5]: brisk high-elasticity ink wake settling cleanly within ~0.45s */
    for (let k = 1; k < TRAIL_LEN; k++) {
      const followRate = 23.0 - k * 2.35;
      const velRate = 16.5 - k * 1.2;
      const kk = 1 - Math.exp(-dt * followRate);
      const kv = 1 - Math.exp(-dt * velRate);
      const px = trail[k].x;
      const py = trail[k].y;
      trail[k].x += (trail[k - 1].x - trail[k].x) * kk;
      trail[k].y += (trail[k - 1].y - trail[k].y) * kk;
      const tvx = Math.max(-1.5, Math.min(1.5, ((trail[k].x - px) / safeDt) * 0.32));
      const tvy = Math.max(-1.5, Math.min(1.5, ((trail[k].y - py) / safeDt) * 0.32));
      trail[k].vx += (tvx - trail[k].vx) * kv;
      trail[k].vy += (tvy - trail[k].vy) * kv;
      if (Math.abs(trail[k].vx) < 0.0005) trail[k].vx = 0;
      if (Math.abs(trail[k].vy) < 0.0005) trail[k].vy = 0;

      const base = k * 4;
      trailData[base] = trail[k].x;
      trailData[base + 1] = trail[k].y;
      trailData[base + 2] = trail[k].vx;
      trailData[base + 3] = trail[k].vy;
    }
  };

  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance"
  });

  /* Full 2D Canvas topographic fallback with zero-lag blade tip, elastic ink wake, magnetic crosshairs, and dual-ring ripples */
  const runFallback2D = () => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let W = 0;
    let H = 0;
    let raf = 0;
    let last2d = performance.now();

    const resize2d = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduceMotion) draw2d(performance.now());
    };

    const draw2d = (now) => {
      if (state.paused) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last2d) * 0.001));
      last2d = now;
      stepPhysics(dt);

      const t = now * 0.00028;
      const isLight = root.dataset.theme === "light";
      const interact = finePointer ? state.sFocus : 0;
      /* Zero-latency 1:1 cursor coordinates */
      const mpx = state.rawMx * W;
      const mpy = (1 - state.rawMy) * H;

      ctx.fillStyle = isLight ? "#E8E6E0" : "#06070A";
      ctx.fillRect(0, 0, W, H);

      /* Top studio soft light dome */
      const dome = ctx.createRadialGradient(
        W * 0.5,
        -H * 0.05,
        12,
        W * 0.5,
        H * 0.12,
        Math.max(W, H) * 0.68
      );
      if (isLight) {
        dome.addColorStop(0, "rgba(11, 107, 99, 0.08)");
        dome.addColorStop(0.5, "rgba(154, 69, 6, 0.03)");
        dome.addColorStop(1, "rgba(232, 230, 224, 0)");
      } else {
        dome.addColorStop(0, "rgba(45, 212, 191, 0.11)");
        dome.addColorStop(0.45, "rgba(56, 189, 248, 0.045)");
        dome.addColorStop(1, "rgba(6, 7, 10, 0)");
      }
      ctx.fillStyle = dome;
      ctx.fillRect(0, 0, W, H);

      /* Zero-lag cursor focus halo + elastic ink tail wake */
      if (interact > 0.01) {
        const halo = ctx.createRadialGradient(mpx, mpy, 6, mpx, mpy, 280);
        if (isLight) {
          halo.addColorStop(0, `rgba(11, 107, 99, ${(0.09 * interact).toFixed(3)})`);
          halo.addColorStop(1, "rgba(232, 230, 224, 0)");
        } else {
          halo.addColorStop(0, `rgba(45, 212, 191, ${(0.12 * interact).toFixed(3)})`);
          halo.addColorStop(1, "rgba(6, 7, 10, 0)");
        }
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, W, H);

        for (let k = 1; k < TRAIL_LEN; k++) {
          const tx = trail[k].x * W;
          const ty = (1 - trail[k].y) * H;
          const spd = Math.hypot(trail[k].vx, trail[k].vy);
          if (spd < 0.02) continue;
          const r = 90 - k * 10;
          const wHalo = ctx.createRadialGradient(tx, ty, 2, tx, ty, r);
          const a = Math.min(0.08, spd * 0.06 * (1 - k * 0.14)) * interact;
          wHalo.addColorStop(0, isLight ? `rgba(11, 107, 99, ${a.toFixed(3)})` : `rgba(45, 212, 191, ${a.toFixed(3)})`);
          wHalo.addColorStop(1, isLight ? "rgba(232, 230, 224, 0)" : "rgba(6, 7, 10, 0)");
          ctx.fillStyle = wHalo;
          ctx.fillRect(tx - r, ty - r, r * 2, r * 2);
        }
      }

      /* Dual-density silk contours with scroll shear & instant cursor tension */
      ctx.lineWidth = 1;
      const rows = 14;
      for (let i = 0; i < rows; i++) {
        ctx.beginPath();
        const alpha = i % 2 === 0 ? 0.055 : 0.028;
        ctx.strokeStyle = isLight
          ? `rgba(11, 107, 99, ${alpha + 0.02})`
          : `rgba(196, 216, 224, ${alpha})`;
        const baseY = (H / rows) * (i + 0.5) - state.sscroll * 32;
        for (let x = 0; x <= W; x += 24) {
          const dx = x - mpx;
          const dy = baseY - mpy;
          const dist = Math.hypot(dx, dy);
          const bend = interact * Math.exp(-dist / 165) * (dy >= 0 ? 18 : -18);
          const shear = state.sScrollVel * 14 * ((x / Math.max(1, W)) - 0.5);
          const y = baseY + bend + shear
            + Math.sin(x * 0.0036 + t + i * 0.58) * 24
            + Math.cos(x * 0.0021 - t * 0.72 + i * 0.9) * 13;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      /* Zero-lag magnetic architectural crosshair calibration ticks */
      const step = 120;
      for (let gx = step * 0.5; gx < W; gx += step) {
        for (let gy = step * 0.5; gy < H; gy += step) {
          const toX = mpx - gx;
          const toY = mpy - gy;
          const d = Math.hypot(toX, toY);
          const pull = interact * Math.exp(-d / 180);
          const sx = gx + toX * pull * 0.06;
          const sy = gy + toY * pull * 0.06;
          const a = isLight ? 0.08 + pull * 0.24 : 0.068 + pull * 0.30;
          ctx.strokeStyle = isLight
            ? `rgba(11, 107, 99, ${a.toFixed(3)})`
            : `rgba(45, 212, 191, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(sx - 3.5, sy);
          ctx.lineTo(sx + 3.5, sy);
          ctx.moveTo(sx, sy - 3.5);
          ctx.lineTo(sx, sy + 3.5);
          ctx.stroke();
        }
      }

      /* Dual-ring semantic expanding ripple */
      if (state.pulseAge < 3.6) {
        const px = state.pulseX * W;
        const py = (1 - state.pulseY) * H;
        const scale = Math.max(W, H);
        const rMain = state.pulseAge * scale * 0.46;
        const rEcho = Math.max(0, (state.pulseAge - 0.13) * scale * 0.46);
        const fade = Math.exp(-state.pulseAge * 1.42);
        const strokeRing = (radius, weight, width) => {
          if (radius <= 1) return;
          ctx.beginPath();
          ctx.arc(px, py, radius, 0, Math.PI * 2);
          ctx.lineWidth = width;
          if (state.pulseMode > 0.5) {
            ctx.strokeStyle = isLight
              ? `rgba(180, 18, 58, ${(0.34 * fade * weight).toFixed(3)})`
              : `rgba(251, 113, 133, ${(0.42 * fade * weight).toFixed(3)})`;
          } else {
            ctx.strokeStyle = isLight
              ? `rgba(11, 107, 99, ${(0.32 * fade * weight).toFixed(3)})`
              : `rgba(45, 212, 191, ${(0.42 * fade * weight).toFixed(3)})`;
          }
          ctx.stroke();
        };
        strokeRing(rMain, 1.0, 2);
        strokeRing(rEcho, 0.55, 1.25);
      }

      if (!reduceMotion) raf = requestAnimationFrame(draw2d);
    };

    renderOnce = () => draw2d(performance.now());
    resize2d();
    window.addEventListener("resize", resize2d, { passive: true });
    raf = requestAnimationFrame(draw2d);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        state.paused = true;
        cancelAnimationFrame(raf);
      } else if (!reduceMotion) {
        state.paused = false;
        last2d = performance.now();
        raf = requestAnimationFrame(draw2d);
      }
    });
  };

  if (!gl) {
    runFallback2D();
    return;
  }

  const hasDeriv = Boolean(gl.getExtension("OES_standard_derivatives"));

  const VS = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const FS_PREFIX = hasDeriv
    ? "#extension GL_OES_standard_derivatives : enable\n#define HAS_DERIV 1\n"
    : "";

  const FS = `${FS_PREFIX}
    precision highp float;
    varying vec2 v_uv;
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec2 u_mouse_raw;
    uniform float u_vel;
    uniform float u_scroll;
    uniform float u_scroll_vel;
    uniform float u_light;
    uniform vec2 u_pulse_pos;
    uniform float u_pulse_age;
    uniform float u_pulse_mode;
    uniform float u_fine;
    uniform float u_focus;
    uniform vec4 u_trail[6];

    float hash(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float amp = 0.5;
      mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
      for (int i = 0; i < 4; i++) {
        v += amp * noise(p);
        p = rot * p * 2.02 + vec2(9.7, 6.3);
        amp *= 0.5;
      }
      return v;
    }

    void main() {
      float aspect = u_res.x / max(1.0, u_res.y);
      vec2 p = (v_uv - 0.5) * vec2(aspect, 1.0);
      vec2 mRaw = (u_mouse_raw - 0.5) * vec2(aspect, 1.0);
      vec2 pp = (u_pulse_pos - 0.5) * vec2(aspect, 1.0);

      float interact = u_fine * u_focus;
      float mdRaw = length(p - mRaw);

      /* Layer 1: Zero-Latency Blade Tip — instant primary micro-tension & spotlight at u_mouse_raw */
      vec2 rawDir = normalize(p - mRaw + vec2(0.0001));
      float rawFall = exp(-mdRaw * 3.4);
      vec2 rawTension = rawDir * rawFall * (0.044 + u_vel * 0.082) * interact;
      float rawFocus = exp(-mdRaw * 2.45) * (0.78 + u_vel * 0.22);

      /* Layer 2: High-Elasticity Ink Tail (u_trail[0] = raw cursor, u_trail[1..5] = brisk fluid tail) */
      float wakeHalo = 0.0;
      vec2 wakePush = vec2(0.0);
      float swirl = 0.0;

      for (int i = 0; i < 6; i++) {
        float fi = float(i);
        vec4 tn = u_trail[i];
        vec2 tp = (tn.xy - 0.5) * vec2(aspect, 1.0);
        vec2 tv = tn.zw * vec2(aspect, 1.0);
        float td = length(p - tp);
        float w = 1.0 - fi * 0.155;
        float falloff = 2.45 - fi * 0.14;
        float inf = exp(-td * falloff) * w;
        float speed = length(tv);

        wakeHalo += inf * (0.14 + speed * 0.46);

        vec2 radial = normalize(p - tp + vec2(0.0001));
        vec2 dirDrag = tv * 0.46;
        vec2 radPart = radial * (0.024 + speed * 0.14);
        wakePush += (dirDrag * 0.68 + radPart * 0.32) * inf;

        float crossV = (p.x - tp.x) * tv.y - (p.y - tp.y) * tv.x;
        swirl += crossV * inf * 0.26;
      }

      /* Smooth saturation keeping silk fluid snappy (~0.19 peak) and cleanly bounded */
      wakePush = (wakePush / (1.0 + length(wakePush) * 3.8)) * 0.76 * interact;
      vec2 totalPush = rawTension + wakePush;
      swirl = clamp(swirl * interact, -0.16, 0.16);
      float mHalo = clamp((rawFocus + wakeHalo * 0.48) * interact, 0.0, 1.35);

      /* Silk terrain field coupled with scroll-velocity kinetic shear */
      vec2 field = p * 1.52 + vec2(
        u_scroll * 0.24 + p.y * u_scroll_vel * 0.16,
        -u_scroll * 0.58 - u_scroll_vel * 0.14
      );

      /* Dual-ring semantic refractive ripple (primary wavefront + trailing echo ring) */
      float pd = length(p - pp);
      float pRadius = u_pulse_age * 0.86;
      float pMain = exp(-pow((pd - pRadius) * 14.5, 2.0));
      float pEcho = exp(-pow((pd - max(0.0, pRadius - 0.11)) * 18.0, 2.0)) * 0.52 * step(0.11, pRadius);
      float pBand = (pMain + pEcho) * exp(-u_pulse_age * 1.42);
      vec2 pRefract = normalize(p - pp + vec2(0.0001)) * pBand * 0.065;

      float t = u_time * 0.082;
      vec2 q = vec2(
        fbm(field + vec2(t, -t * 0.44) - totalPush + vec2(-swirl, swirl) * 0.42),
        fbm(field + vec2(4.6 - t * 0.34, 1.8 + t * 0.52) - totalPush * 0.62)
      );

      float h = fbm(field + 1.42 * q + totalPush * 1.05 + pRefract + vec2(pBand * 0.15));

      /* Gradient-normalized razor-crisp architectural contour lines (zero flat-summit blotches) */
      float lv = h * 8.5;
      float lvFine = h * 25.5;
      #ifdef HAS_DERIV
        float fwMain = max(fwidth(lv), 0.0006);
        float dMain = abs(fract(lv + 0.5) - 0.5) / fwMain;
        float mainLine = (1.0 - smoothstep(0.62, 1.38, dMain)) * smoothstep(0.0018, 0.011, fwMain);

        float fwFine = max(fwidth(lvFine), 0.0006);
        float dFine = abs(fract(lvFine + 0.5) - 0.5) / fwFine;
        float fineLine = (1.0 - smoothstep(0.62, 1.38, dFine)) * smoothstep(0.0045, 0.026, fwFine) * 0.24;
      #else
        float peakGuard = smoothstep(0.05, 0.18, abs(h - 0.5));
        float dMain = abs(fract(lv) - 0.5);
        float mainLine = smoothstep(0.019, 0.0035, dMain) * peakGuard;
        float dFine = abs(fract(lvFine) - 0.5);
        float fineLine = smoothstep(0.018, 0.0035, dFine) * peakGuard * 0.24;
      #endif

      /* Top studio soft light dome */
      float topCone = exp(-pow(p.x * 0.92, 2.0) - pow((v_uv.y - 1.06) * 1.62, 2.0));
      float scrollFade = 1.0 - clamp(u_scroll * 1.32, 0.0, 0.56);
      float dome = topCone * scrollFade;

      /* Zero-latency magnetic precision architectural crosshair calibration ticks */
      vec2 magShift = (mRaw - p) * exp(-mdRaw * 2.65) * 0.145 * interact;
      vec2 gridCoord = p - magShift + vec2(p.y * u_scroll_vel * 0.03, u_scroll * 0.20 + u_scroll_vel * 0.045);
      vec2 gridUv = fract(gridCoord * 5.2) - 0.5;
      float crossMark =
        (smoothstep(0.0044, 0.001, abs(gridUv.x)) * smoothstep(0.033, 0.007, abs(gridUv.y))) +
        (smoothstep(0.0044, 0.001, abs(gridUv.y)) * smoothstep(0.033, 0.007, abs(gridUv.x)));
      crossMark = clamp(crossMark, 0.0, 1.0) * 0.075;

      /* Dark theme: Obsidian silk #06070A + jade-cyan studio dome + amber blade glint */
      vec3 darkBase = vec3(0.0235, 0.0275, 0.0392);
      vec3 darkSilk = vec3(0.044, 0.062, 0.078);
      vec3 jadeMist = vec3(0.18, 0.80, 0.73);
      vec3 skyMist = vec3(0.22, 0.64, 0.92);
      vec3 amberMist = vec3(0.92, 0.62, 0.14);
      vec3 silverLine = vec3(0.76, 0.84, 0.90);

      float silkMask = smoothstep(0.28, 0.82, h);
      vec3 darkCol = mix(darkBase, darkSilk, silkMask * 0.56);
      darkCol += jadeMist * dome * (0.125 + silkMask * 0.055);
      darkCol += skyMist * dome * smoothstep(0.42, 0.86, q.x) * 0.052;
      darkCol += mix(jadeMist, amberMist, smoothstep(0.35, 0.85, q.y) * 0.28) * mHalo * 0.11;

      float contourAlpha = clamp(0.052 + mHalo * 0.30, 0.0, 0.42);
      vec3 darkLineTint = mix(silverLine, jadeMist, smoothstep(0.36, 0.84, h) * 0.58 + clamp(mHalo * 0.35, 0.0, 0.42));
      darkCol += darkLineTint * (mainLine * contourAlpha + fineLine * contourAlpha * 0.48);
      darkCol += mix(silverLine, jadeMist, clamp(mHalo * 0.78, 0.0, 1.0)) * crossMark * (0.50 + mHalo * 2.0);

      vec3 passDark = vec3(0.18, 0.84, 0.75);
      vec3 blockDark = mix(vec3(0.96, 0.62, 0.07), vec3(0.98, 0.42, 0.52), 0.58);
      vec3 pulseDark = mix(passDark, blockDark, u_pulse_mode);
      darkCol += pulseDark * pBand * (0.30 + mainLine * 0.50);

      /* Light theme: Matte Xuan paper #E8E6E0 + mineral ink contours & cursor reveal */
      vec3 lightBase = vec3(0.910, 0.902, 0.878);
      vec3 lightSilk = vec3(0.864, 0.854, 0.828);
      vec3 lightCol = mix(lightBase, lightSilk, silkMask * 0.72);
      lightCol = mix(lightCol, vec3(0.842, 0.876, 0.868), dome * 0.42);
      lightCol = mix(lightCol, vec3(0.820, 0.872, 0.860), clamp(mHalo * 0.23, 0.0, 0.28));

      vec3 lightLineCol = mix(vec3(0.22, 0.28, 0.34), vec3(0.04, 0.42, 0.39), smoothstep(0.40, 0.86, h) * 0.62 + clamp(mHalo * 0.28, 0.0, 0.38));
      float lightLineAlpha = 0.095 + mHalo * 0.20;
      lightCol = mix(lightCol, lightLineCol, clamp(mainLine * lightLineAlpha + fineLine * lightLineAlpha * 0.46, 0.0, 0.34));

      vec3 lightCrossCol = mix(vec3(0.20, 0.24, 0.30), vec3(0.04, 0.42, 0.39), clamp(mHalo * 0.88, 0.0, 1.0));
      lightCol = mix(lightCol, lightCrossCol, clamp(crossMark * (0.74 + mHalo * 1.55), 0.0, 0.50));

      vec3 passLight = vec3(0.04, 0.42, 0.39);
      vec3 blockLight = mix(vec3(0.68, 0.30, 0.04), vec3(0.71, 0.07, 0.23), 0.55);
      vec3 pulseLight = mix(passLight, blockLight, u_pulse_mode);
      lightCol = mix(lightCol, pulseLight, clamp(pBand * (0.34 + mainLine * 0.22), 0.0, 0.52));

      vec3 col = mix(darkCol, lightCol, u_light);

      /* Subtle edge vignette and fine dither grain */
      float vig = smoothstep(1.48, 0.24, length(p * vec2(0.82, 1.02)));
      col *= mix(0.76 + 0.24 * vig, 0.94 + 0.06 * vig, u_light);
      float grain = (hash(gl_FragCoord.xy + fract(u_time) * 100.0) - 0.5) * 0.013;
      col += grain;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, VS);
  const fs = compile(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) {
    runFallback2D();
    return;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    runFallback2D();
    return;
  }

  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const posLoc = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uni = {
    res: gl.getUniformLocation(prog, "u_res"),
    time: gl.getUniformLocation(prog, "u_time"),
    mouseRaw: gl.getUniformLocation(prog, "u_mouse_raw"),
    vel: gl.getUniformLocation(prog, "u_vel"),
    scroll: gl.getUniformLocation(prog, "u_scroll"),
    scrollVel: gl.getUniformLocation(prog, "u_scroll_vel"),
    light: gl.getUniformLocation(prog, "u_light"),
    pulsePos: gl.getUniformLocation(prog, "u_pulse_pos"),
    pulseAge: gl.getUniformLocation(prog, "u_pulse_age"),
    pulseMode: gl.getUniformLocation(prog, "u_pulse_mode"),
    fine: gl.getUniformLocation(prog, "u_fine"),
    focus: gl.getUniformLocation(prog, "u_focus"),
    trail: gl.getUniformLocation(prog, "u_trail") || gl.getUniformLocation(prog, "u_trail[0]")
  };

  let last = performance.now();
  let rafId = 0;

  const drawFrame = (now) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) * 0.001));
    last = now;
    stepPhysics(dt);

    gl.uniform1f(uni.time, now * 0.001);
    gl.uniform2f(uni.mouseRaw, state.rawMx, state.rawMy);
    gl.uniform1f(uni.vel, state.vel);
    gl.uniform1f(uni.scroll, state.sscroll);
    gl.uniform1f(uni.scrollVel, state.sScrollVel);
    gl.uniform1f(uni.light, state.slight);
    gl.uniform2f(uni.pulsePos, state.pulseX, state.pulseY);
    gl.uniform1f(uni.pulseAge, state.pulseAge);
    gl.uniform1f(uni.pulseMode, state.pulseMode);
    gl.uniform1f(uni.fine, finePointer ? 1.0 : 0.0);
    gl.uniform1f(uni.focus, state.sFocus);
    if (uni.trail) gl.uniform4fv(uni.trail, trailData);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const resize = () => {
    const cap = window.innerWidth < 860 ? 1.35 : 1.75;
    const dpr = Math.min(window.devicePixelRatio || 1, cap);
    const w = Math.floor(window.innerWidth * dpr);
    const h = Math.floor(window.innerHeight * dpr);
    canvas.width = w;
    canvas.height = h;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    gl.viewport(0, 0, w, h);
    gl.uniform2f(uni.res, w, h);
    if (reduceMotion) drawFrame(performance.now());
  };

  renderOnce = () => drawFrame(performance.now());
  resize();
  window.addEventListener("resize", resize, { passive: true });

  const tick = (now) => {
    if (state.paused) return;
    drawFrame(now);
    if (!reduceMotion) rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      state.paused = true;
      cancelAnimationFrame(rafId);
    } else if (!reduceMotion) {
      state.paused = false;
      last = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  });
})();
