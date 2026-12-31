(function () {
  const active = new WeakMap();
  const title = "Besa ♥ Nick";
  const lines = ["I will always love you", "and I will always be here for you"];

  function clear(frame) {
    const state = active.get(frame);
    if (!state) return;
    state.dispose();
    active.delete(frame);
    frame.classList.remove("is-constellation");
    frame.setAttribute("aria-label", state.label);
  }

  function showMarkup(frame) {
    const label = frame.getAttribute("aria-label") || "";
    const message = document.createElement("div");
    message.className = "constellation-message";
    message.innerHTML = `
      <svg class="constellation-sky" viewBox="0 0 360 560" preserveAspectRatio="none" aria-hidden="true">
        <g fill="#e3eaff">
          ${Array.from({ length: 60 }, (_, i) => {
            const x = (i * 73 + 19) % 350 + 5;
            const y = (i * 137 + 31) % 540 + 10;
            return `<circle cx="${x}" cy="${y}" r="${i % 4 === 0 ? 1.5 : .7}" opacity="${i % 3 === 0 ? .8 : .4}"/>`;
          }).join("")}
        </g>
        <g fill="#fff0db">
          <path d="M29 82l2 7 6 2-6 2-2 7-2-7-6-2 6-2Z"/>
          <path d="M315 175l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>
          <path d="M45 382l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z"/>
        </g>
      </svg>
      <div class="constellation-names">Besa <span>♥</span> Nick</div>
      <div class="constellation-promise">I will always love you<br>and I will always be here for you</div>
      <div class="constellation-date">
        <svg viewBox="0 0 72 42" aria-hidden="true">
          <path d="M9 10l7-6v30m19-29h14l7 6-11 9 11 5-6 10H35" fill="none" stroke="#c6d6ff" stroke-width="1" stroke-dasharray="2 3"/>
          ${[[9,10],[16,4],[16,20],[16,34],[35,5],[49,5],[56,11],[45,20],[56,25],[50,35],[35,35]].map(([x,y]) =>
            `<path d="M${x} ${y-3}l1 2 3 1-3 1-1 3-1-3-3-1 3-1Z" fill="#f3f5ff"/>`).join("")}
        </svg><span>FEB</span>
      </div>
      <div class="constellation-signature">Με αγάπη, ο Νίκος σου</div>`;
    frame.appendChild(message);
    frame.classList.add("is-constellation");
    frame.setAttribute("aria-label", title + ". " + lines.join(" ") + ". 13 February. Με αγάπη, ο Νίκος σου.");
    active.set(frame, { label, dispose() { message.remove(); } });
  }

  function show(frame) {
    if (!frame || active.has(frame)) return;
    // Keep the promise in the DOM on phones, where canvas memory and drawing
    // can fail without a visible error.
    if (matchMedia("(max-width: 700px), (pointer: coarse)").matches) {
      showMarkup(frame); return;
    }
    try { showCanvas(frame); }
    catch {
      clear(frame);
      frame.querySelector(".besa-constellation")?.remove();
      frame.classList.remove("is-constellation");
    }
    if (!active.has(frame)) showMarkup(frame);
  }

  function showCanvas(frame) {
    if (!frame || active.has(frame)) return;
    const canvas = document.createElement("canvas");
    canvas.className = "besa-constellation";
    canvas.setAttribute("aria-hidden", "true");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const layer = document.createElement("canvas");
    const mask = document.createElement("canvas");
    const ink = mask.getContext("2d", { willReadFrequently: true });
    const base = layer.getContext("2d");
    const label = frame.getAttribute("aria-label") || "";
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const revealedAt = performance.now();
    let glints = [], forming = [], raf = 0, timer = 0, last = 0, width = 0, height = 0, seed = 0;
    function random() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    function star(context, x, y, radius, color) {
      context.fillStyle = color;
      context.beginPath();
      context.moveTo(x, y - radius);
      context.quadraticCurveTo(x + radius * .12, y - radius * .12, x + radius * .72, y);
      context.quadraticCurveTo(x + radius * .12, y + radius * .12, x, y + radius);
      context.quadraticCurveTo(x - radius * .12, y + radius * .12, x - radius * .72, y);
      context.quadraticCurveTo(x - radius * .12, y - radius * .12, x, y - radius);
      context.fill();
    }

    function addTextStars(drawText) {
      ink.clearRect(0, 0, width, height);
      ink.fillStyle = "#fff";
      drawText(ink);
      const pixels = ink.getImageData(0, 0, width, height).data;
      const inside = (x, y) => x >= 0 && y >= 0 && x < width && y < height &&
        pixels[(Math.floor(y) * width + Math.floor(x)) * 4 + 3] > 110;

      // A faint luminous stroke keeps the handwriting readable between stars.
      ink.globalCompositeOperation = "source-in";
      ink.fillStyle = "rgba(224, 231, 255, .23)";
      ink.fillRect(0, 0, width, height);
      ink.globalCompositeOperation = "source-over";
      base.drawImage(mask, 0, 0);

      // Fine dotted outlines follow the curves of the handwritten letters.
      const step = 2;
      base.strokeStyle = "rgba(218, 228, 255, .65)";
      base.lineWidth = .7;
      base.beginPath();
      const bright = [];
      for (let y = 0; y < height - step; y += step) {
        for (let x = 0; x < width - step; x += step) {
          const corners = [[x, y], [x + step, y], [x + step, y + step], [x, y + step]];
          const hits = [];
          for (let i = 0; i < 4; i++) {
            const a = corners[i], b = corners[(i + 1) % 4];
            if (inside(a[0], a[1]) !== inside(b[0], b[1]))
              hits.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
          }
          if (hits.length >= 2 && random() < .72) {
            base.moveTo(hits[0][0], hits[0][1]);
            base.lineTo(hits[1][0], hits[1][1]);
            if (random() < .075) bright.push(hits[0]);
          }
        }
      }
      base.stroke();
      for (let y = 0; y < height; y += 4) {
        for (let x = 0; x < width; x += 4) {
          const px = x + random() * 3, py = y + random() * 3;
          if (!inside(px, py) || random() > .72) continue;
          const r = .45 + random() * .85;
          forming.push([px, py, r]);
          base.fillStyle = "rgba(235, 239, 255, " + (.45 + random() * .5) + ")";
          base.beginPath(); base.arc(px, py, r, 0, Math.PI * 2); base.fill();
        }
      }
      for (const [x, y] of bright) {
        base.shadowColor = "#bdceff"; base.shadowBlur = 7;
        star(base, x, y, 2 + random() * 2.8, "#f2f3ff");
        base.shadowBlur = 0;
        glints.push([x, y, random() * Math.PI * 2]);
      }
    }

    function rebuild() {
      const rect = frame.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      const ratio = Math.min(devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      layer.width = mask.width = width;
      layer.height = mask.height = height;
      glints = []; forming = []; seed = 1789;
      const maxWidth = Math.min(width * .90, 1040);
      function fit(text, initial) {
        let size = initial;
        ink.font = size + 'px "Besa Script", cursive';
        // Leave extra room for the script's flourishes beyond its advance width.
        while (ink.measureText(text).width > Math.min(width * .83, 960) && size > 12) {
          size--; ink.font = size + 'px "Besa Script", cursive';
        }
        return size;
      }
      let big = Math.min(155, height * .27, width * .29);
      while (big > 16) {
        ink.font = big + 'px "Besa Script", cursive';
        if (ink.measureText("Besa").width + ink.measureText("Nick").width + big * .82 <= maxWidth) break;
        big--;
      }
      const small = fit(lines[1], Math.min(48, height * .10, width * .095));
      ink.font = big + 'px "Besa Script", cursive';
      const left = ink.measureText("Besa").width;
      const right = ink.measureText("Nick").width;
      const gap = big * .82, center = width / 2;
      const bx = center - (left + gap + right) / 2;
      const hx = bx + left + gap / 2;
      const ty = height * .32;
      addTextStars(c => {
        c.textBaseline = "middle"; c.textAlign = "left";
        c.font = big + 'px "Besa Script", cursive';
        c.fillText("Besa", bx, ty);
        c.fillText("Nick", bx + left + gap, ty);
        c.textAlign = "center"; c.font = small + 'px "Besa Script", cursive';
        c.fillText(lines[0], center, height * .51);
        c.fillText(lines[1], center, height * .64);
      });

      // A heart made from connected rose-colored stars.
      const points = [];
      for (let i = 0; i < 30; i++) {
        const t = i * Math.PI * 2 / 30;
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
        points.push([hx + x * big / 58, ty - y * big / 58]);
      }
      base.strokeStyle = "rgba(255, 180, 203, .7)";
      base.lineWidth = .9; base.setLineDash([1.2, 2.5]); base.beginPath();
      points.forEach(([x, y], i) => i ? base.lineTo(x, y) : base.moveTo(x, y));
      base.closePath(); base.stroke(); base.setLineDash([]);
      points.forEach(([x, y], i) => {
        if (i % 3) return;
        base.shadowColor = "#ff94b5"; base.shadowBlur = 9;
        star(base, x, y, 2.8 + random() * 2, "#ffd2df"); base.shadowBlur = 0;
        glints.push([x, y, random() * Math.PI * 2]);
      });

      // The date is a small constellation of the digits 1 and 3.
      const unit = Math.min(7, width / 65, height / 55);
      const dateY = height * .79;
      const digits = [
        [[-4,-2],[-3,-3],[-3,0],[-3,3]],
        [[0,-3],[2,-3],[3,-2],[1,0],[3,1],[3,2],[2,3],[0,3]]
      ];
      for (const digit of digits) {
        const coords = digit.map(([x,y]) => [center + x * unit, dateY + y * unit]);
        base.strokeStyle = "rgba(190, 207, 255, .6)";
        base.lineWidth = .8; base.setLineDash([1, 2.5]); base.beginPath();
        coords.forEach(([x,y], i) => i ? base.lineTo(x,y) : base.moveTo(x,y));
        base.stroke(); base.setLineDash([]);
        coords.forEach(([x,y]) => {
          base.shadowColor = "#b9d1ff"; base.shadowBlur = 6;
          star(base, x, y, Math.max(1.7, unit * .48), "#e8efff");
          base.shadowBlur = 0;
          glints.push([x,y,random() * Math.PI * 2]);
        });
      }
      base.font = Math.max(8, unit * 1.5) + "px Georgia, serif";
      base.textAlign = "center"; base.fillStyle = "#c8d6f5";
      base.fillText("FEB", center, dateY + unit * 5);
      base.font = "italic " + Math.min(20, width * .042, height * .034) + "px Georgia, serif";
      base.textAlign = "center"; base.fillStyle = "#e3d8f4";
      base.shadowColor = "#b9a2ff"; base.shadowBlur = 7;
      base.fillText("Με αγάπη, ο Νίκος σου", center, height * .94);
      base.shadowBlur = 0;
      paint(0);
    }

    function paint(time) {
      ctx.clearRect(0, 0, width, height);
      const duration = width < 600 ? 4000 : 3400;
      const progress = reduced.matches ? 1 : Math.max(0, Math.min(1, (time - revealedAt) / duration));
      const ease = 1 - Math.pow(1 - progress, 3);
      if (progress < 1) {
        const angle = (1 - ease) * 2.2;
        const cos = Math.cos(angle), sin = Math.sin(angle), scale = 1 + (1 - ease) * .8;
        ctx.fillStyle = "#e7ebff";
        ctx.globalAlpha = .8 * (1 - Math.max(0, (progress - .78) / .22));
        ctx.beginPath();
        for (const [px, py, radius] of forming) {
          const dx = px - width / 2, dy = py - height / 2;
          const x = width / 2 + (dx * cos - dy * sin) * scale;
          const y = height / 2 + (dx * sin + dy * cos) * scale;
          const r = radius * (1 + (1 - ease) * .5);
          ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      ctx.globalAlpha = progress < 1 ? Math.max(0, Math.min(1, (progress - .45) / .55)) : 1;
      ctx.drawImage(layer, 0, 0);
      ctx.globalAlpha = 1;
      if (reduced.matches) return;
      for (const [x, y, phase] of glints) {
        const alpha = (.12 + .2 * Math.sin(time / 650 + phase)) *
          Math.max(0, Math.min(1, (progress - .65) / .35));
        if (alpha <= 0) continue;
        ctx.globalAlpha = alpha;
        star(ctx, x, y, 4.5, "#fff");
      }
      ctx.globalAlpha = 1;
      const shooting = (time - revealedAt - duration * .72) / 2000;
      if (time && shooting >= 0 && shooting < 1) {
        const x = width * (.88 - .64 * shooting);
        const y = height * (.08 + .16 * shooting);
        const tail = Math.min(width * .12, 110);
        ctx.save();
        ctx.globalAlpha = Math.sin(Math.PI * shooting);
        const trail = ctx.createLinearGradient(x, y, x + tail, y - tail * .24);
        trail.addColorStop(0, "#fff5db"); trail.addColorStop(1, "rgba(185,205,255,0)");
        ctx.strokeStyle = trail; ctx.lineWidth = 2; ctx.beginPath();
        ctx.moveTo(x, y); ctx.lineTo(x + tail, y - tail * .24); ctx.stroke();
        ctx.shadowColor = "#e3d8ff"; ctx.shadowBlur = 14;
        star(ctx, x, y, 5, "#fff3dc");
        ctx.restore();
      }
    }
    function tick(time) {
      raf = 0;
      if (document.hidden || reduced.matches) return;
      if (time - last > (time - revealedAt < 6000 ? 32 : 50)) { paint(time); last = time; }
      if (time - revealedAt < 6000) raf = requestAnimationFrame(tick);
      else timer = setTimeout(() => { timer = 0; raf = requestAnimationFrame(tick); }, width < 600 ? 120 : 80);
    }
    function sync() {
      if (raf) cancelAnimationFrame(raf);
      if (timer) clearTimeout(timer);
      timer = 0;
      raf = 0;
      if (!document.hidden && !reduced.matches) raf = requestAnimationFrame(tick);
      else paint(0);
    }
    const observer = new ResizeObserver(rebuild);
    frame.appendChild(canvas);
    frame.classList.add("is-constellation");
    frame.setAttribute("aria-label", title + ". " + lines.join(" ") + ". 13 February. Με αγάπη, ο Νίκος σου.");
    const state = { label, dispose() {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
      if (timer) clearTimeout(timer);
      document.removeEventListener("visibilitychange", sync);
      reduced.removeEventListener?.("change", sync);
      canvas.remove();
    }};
    active.set(frame, state);
    rebuild(); observer.observe(frame);
    document.addEventListener("visibilitychange", sync);
    reduced.addEventListener?.("change", sync);
    sync();
    document.fonts?.load('48px "Besa Script"').then(() => {
      if (active.get(frame) === state) rebuild();
    }).catch(() => {});
  }

  window.LunaConstellation = { show, clear };
})();
