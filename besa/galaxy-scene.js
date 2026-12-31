(function () {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  function create(frame) {
    const canvas = document.createElement("canvas");
    canvas.className = "galaxy-scene-canvas";
    canvas.setAttribute("aria-hidden", "true");
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    const image = new Image();
    let width = 0, height = 0, points = [], dust = [], phase = 0, target = 0;
    let frameId = 0, last = 0, ready = false, callback = null, pending = null, disposed = false;
    let seed = 314159;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const smooth = t => t * t * (3 - 2 * t);

    function spiral(radius, angle, time) {
      const a = angle + time;
      const x = Math.cos(a) * radius * width * .45;
      const y = Math.sin(a) * radius * height * .32;
      const tilt = -.32;
      return [width / 2 + x * Math.cos(tilt) - y * Math.sin(tilt),
        height / 2 + x * Math.sin(tilt) + y * Math.cos(tilt)];
    }

    function rebuild() {
      if (!ready || disposed) return;
      const rect = frame.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      const scale = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(650000 / (width * height)));
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const sample = document.createElement("canvas");
      const sw = 150, sh = Math.max(1, Math.round(sw * image.height / image.width));
      sample.width = sw; sample.height = sh;
      const brush = sample.getContext("2d", { willReadFrequently: true });
      if (!brush) return;
      brush.drawImage(image, 0, 0, sw, sh);
      const pixels = brush.getImageData(0, 0, sw, sh).data;
      const fit = Math.min(width * .93 / image.width, height * .64 / image.height);
      const pw = image.width * fit, ph = image.height * fit;
      const ox = (width - pw) / 2, oy = (height - ph) / 2;
      seed = 314159; points = []; dust = [];
      for (let y = 0; y < sh; y += 2) {
        for (let x = 0; x < sw; x += 2) {
          const i = (y * sw + x) * 4;
          const radius = Math.pow(random(), .7);
          const arm = Math.floor(random() * 3);
          points.push({
            px: ox + (x + .5) / sw * pw, py: oy + (y + .5) / sh * ph,
            radius, angle: arm * Math.PI * 2 / 3 + radius * 7 + (random() - .5) * .8,
            color: `rgb(${pixels[i]},${pixels[i+1]},${pixels[i+2]})`,
            size: .7 + random() * 1.3, delay: random() * .22
          });
        }
      }
      for (let i = 0; i < 220; i++) {
        const radius = Math.pow(random(), .8);
        dust.push({ radius, angle: Math.floor(random() * 3) * Math.PI * 2 / 3 +
          radius * 7 + (random() - .5) * 1.3, size: .5 + random() * 1.5 });
      }
      draw(0);
    }

    function draw(time) {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#10152d"; ctx.fillRect(0, 0, width, height);
      const glow = ctx.createRadialGradient(width / 2, height / 2, 1,
        width / 2, height / 2, Math.max(width, height) * .48);
      glow.addColorStop(0, "rgba(255,215,181,.48)");
      glow.addColorStop(.24, "rgba(135,126,207,.23)");
      glow.addColorStop(1, "rgba(20,25,53,0)");
      ctx.globalAlpha = 1 - phase * .75;
      ctx.fillStyle = glow; ctx.fillRect(0, 0, width, height);
      ctx.globalAlpha = 1;
      const rotation = reduced.matches ? 0 : time * .000035;
      ctx.fillStyle = "#d5dfff";
      ctx.globalAlpha = (1 - phase) * .7;
      for (const p of dust) {
        const [x, y] = spiral(p.radius, p.angle, rotation);
        ctx.fillRect(x, y, p.size, p.size);
      }
      for (const p of points) {
        const t = smooth(Math.max(0, Math.min(1, (phase - p.delay) / (1 - p.delay))));
        const [sx, sy] = spiral(p.radius, p.angle, rotation);
        const x = sx + (p.px - sx) * t, y = sy + (p.py - sy) * t;
        ctx.globalAlpha = .8 + .2 * t;
        ctx.fillStyle = t > .55 ? p.color : (p.radius < .28 ? "#ffe0bd" : "#c5d2ff");
        const size = p.size + t * Math.max(1, width / 140);
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    }

    function tick(time) {
      frameId = 0;
      if (disposed || document.hidden) { last = 0; return; }
      if (!last || time - last >= 32) {
        const dt = last ? Math.min(80, time - last) : 32;
        last = time;
        const step = reduced.matches ? 1 : dt / 1800;
        phase = target > phase ? Math.min(target, phase + step) : Math.max(target, phase - step);
        draw(time);
        if (phase === target && callback) { const done = callback; callback = null; done(); }
      }
      if (phase !== target || (target === 0 && !reduced.matches))
        frameId = requestAnimationFrame(tick);
      else last = 0;
    }
    function animate(to, done) {
      target = to; callback = done || null;
      if (frameId) cancelAnimationFrame(frameId);
      last = 0; frameId = requestAnimationFrame(tick);
    }
    function visibility() {
      if (document.hidden) { cancelAnimationFrame(frameId); frameId = last = 0; }
      else if (ready) animate(target, callback);
    }
    const observer = new ResizeObserver(() => rebuild());
    image.onload = () => {
      if (disposed) return;
      ready = true; frame.prepend(canvas); frame.classList.add("galaxy-scene-active");
      try { rebuild(); observer.observe(frame); }
      catch {
        ready = false; canvas.remove(); frame.classList.remove("galaxy-scene-active");
        if (pending) { pending(); pending = null; }
        return;
      }
      animate(1);
      if (pending) { const done = pending; pending = null; animate(0, done); }
    };
    image.onerror = () => { ready = false; if (pending) { pending(); pending = null; } };
    image.src = frame.dataset.galaxyImage;
    document.addEventListener("visibilitychange", visibility);
    return {
      scatter(done) {
        if (ready) animate(0, done);
        else if (image.complete) done();
        else pending = done;
      },
      assemble() { if (ready) animate(1); },
      dispose() {
        disposed = true; cancelAnimationFrame(frameId); observer.disconnect();
        document.removeEventListener("visibilitychange", visibility);
        canvas.remove(); frame.classList.remove("galaxy-scene-active");
      }
    };
  }
  window.BesaGalaxyScene = { create };
})();
