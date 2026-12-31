(function () {
  const canvas = document.getElementById("luna-snow");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const phone = matchMedia("(max-width: 600px)");
  const crystal = document.createElement("canvas");
  crystal.width = crystal.height = 48;
  const pen = crystal.getContext("2d");
  pen.translate(24, 24);
  pen.strokeStyle = "rgba(255,255,255,.78)";
  pen.lineWidth = 2;
  pen.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    pen.beginPath();
    pen.moveTo(0, 0); pen.lineTo(0, -21);
    pen.moveTo(-6, -17); pen.lineTo(0, -11); pen.lineTo(6, -17);
    pen.stroke(); pen.rotate(Math.PI / 3);
  }
  let w, h, flakes = [], frame = 0, last = 0;
  function resize() {
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    flakes = Array.from({ length: phone.matches ? 24 : 38 }, (_, i) => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 1 + Math.random() * 2, speed: .18 + Math.random() * .42,
      phase: Math.random() * Math.PI * 2, crystal: i % 4 === 0
    }));
  }
  function draw(now) {
    frame = 0;
    if (document.hidden || motion.matches || document.body.classList.contains("besa-journey-active")) return;
    if (!last || now - last >= (phone.matches ? 50 : 34)) {
      const dt = last ? Math.min((now - last) / 16.67, 4) : 1;
      last = now;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,255,255,.72)";
      ctx.beginPath();
      for (const f of flakes) {
        f.y += f.speed * dt;
        f.phase += .012 * dt;
        f.x += Math.sin(f.phase) * .3 * dt;
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
        if (f.x > w + 5) f.x = -5;
        if (f.x < -5) f.x = w + 5;
        if (!f.crystal) {
          ctx.moveTo(f.x + f.r, f.y);
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        }
      }
      ctx.fill();
      for (const f of flakes) {
        if (!f.crystal) continue;
        const size = 8 + f.r * 3;
        ctx.drawImage(crystal, f.x - size / 2, f.y - size / 2, size, size);
      }
    }
    frame = requestAnimationFrame(draw);
  }
  function sync() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0; last = 0;
    ctx.clearRect(0, 0, w, h);
    if (!document.hidden && !motion.matches && !document.body.classList.contains("besa-journey-active"))
      frame = requestAnimationFrame(draw);
  }
  resize(); sync();
  addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", sync);
  document.addEventListener("besa-journey-finished", sync);
  motion.addEventListener?.("change", sync);
})();
