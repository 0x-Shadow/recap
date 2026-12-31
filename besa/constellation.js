(function () {
  const active = new WeakMap();
  const ns = "http://www.w3.org/2000/svg";
  const title = "Besa ♥ Nick";
  const lines = ["I will always love you", "and I will always be here for you"];
  const lettering = [
    { text: "Besa", x: 100, y: 170, size: 51, width: 120 },
    { text: "Nick", x: 260, y: 170, size: 51, width: 120 },
    { text: lines[0], x: 180, y: 236, size: 30, width: 290 },
    { text: lines[1], x: 180, y: 274, size: 27, width: 324 }
  ];
  function star(x, y, r, color) {
    return `<path d="M${x} ${y-r} Q${x+r*.17} ${y-r*.17} ${x+r*.8} ${y} Q${x+r*.17} ${y+r*.17} ${x} ${y+r} Q${x-r*.17} ${y+r*.17} ${x-r*.8} ${y} Q${x-r*.17} ${y-r*.17} ${x} ${y-r}Z" fill="${color}"/>`;
  }
  function clear(frame) {
    const state = active.get(frame);
    if (!state) return;
    state.message.remove(); active.delete(frame);
    frame.classList.remove("is-constellation");
    frame.setAttribute("aria-label", state.label);
  }
  function show(frame) {
    if (!frame || active.has(frame)) return;
    const label = frame.getAttribute("aria-label") || "";
    const message = document.createElement("div");
    message.className = "constellation-message";
    message.setAttribute("aria-hidden", "true");
    let seed = 1349;
    function random() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    const sky = Array.from({ length: 95 }, (_, i) => {
      const x = 5 + random() * 350, y = 5 + random() * 550;
      const color = i % 5 === 0 ? "#ffd9bd" : "#cbd8ff";
      if (i % 9 === 0) return `<g class="star-twinkle-svg" style="animation-delay:-${random()*5}s">${star(x,y,2.5+random()*2,color)}</g>`;
      return `<circle cx="${x}" cy="${y}" r="${.5+random()}" fill="${color}" opacity="${.3+random()*.55}"/>`;
    }).join("");
    const heart = Array.from({ length: 30 }, (_, i) => {
      const t = i * Math.PI * 2 / 30;
      return [180 + 17 * Math.pow(Math.sin(t), 3),
        155 - (13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*1.12];
    });
    const heartPath = heart.map(([x,y],i) => `${i ? "L" : "M"}${x} ${y}`).join("") + "Z";
    const heartStars = heart.filter((_,i) => i % 3 === 0).map(([x,y]) => star(x,y,3,"#ffd0e1")).join("");
    const date = [[150,344],[157,338],[157,350],[157,363],[173,339],[184,339],[190,346],[181,352],[190,358],[184,364],[173,364]];
    const datePath = `M${date.slice(0,4).map(p=>p.join(" ")).join(" L")} M${date.slice(4).map(p=>p.join(" ")).join(" L")}`;
    message.innerHTML = `
      <svg class="constellation-sky" viewBox="0 0 360 560" preserveAspectRatio="none">${sky}</svg>
      <svg class="constellation-art" viewBox="0 0 360 440" preserveAspectRatio="xMidYMid meet">
        <g class="constellation-reveal">
          <g class="constellation-letters">${lettering.map((item,i) =>
            `<text data-letter="${i}" x="${item.x}" y="${item.y}" font-size="${item.size}" text-anchor="middle">${item.text}</text>`).join("")}</g>
          <g class="letter-stars"></g>
          <g class="heart-stars"><path d="${heartPath}" fill="none" stroke="#f6a8c8" stroke-width="1" stroke-dasharray="2 3"/>${heartStars}</g>
          <g class="date-stars"><path d="${datePath}" fill="none" stroke="#aabfff" stroke-width="1" stroke-dasharray="2 3"/>
            ${date.map(([x,y])=>star(x,y,2.8,"#e5edff")).join("")}
            <text x="171" y="381" text-anchor="middle">FEB</text>
          </g>
          <text class="star-signature" x="180" y="416" text-anchor="middle">Με αγάπη, ο Νίκος σου</text>
        </g>
      </svg>`;
    frame.appendChild(message);
    frame.classList.add("is-constellation");
    frame.setAttribute("aria-label", title + ". " + lines.join(" ") + ". 13 February. Με αγάπη, ο Νίκος σου.");
    active.set(frame, { message, label });

    function drawLetterStars() {
      if (active.get(frame)?.message !== message) return;
      try {
        const mask = document.createElement("canvas");
        mask.width = 360; mask.height = 440;
        const ctx = mask.getContext("2d", { willReadFrequently: true });
        if (!ctx) return;
        ctx.textAlign = "center"; ctx.fillStyle = "#fff";
        const texts = message.querySelectorAll("[data-letter]");
        lettering.forEach((item,i) => {
          let size = item.size;
          ctx.font = size + 'px "Besa Script", Georgia, cursive';
          while (ctx.measureText(item.text).width > item.width && size > 12) {
            size--; ctx.font = size + 'px "Besa Script", Georgia, cursive';
          }
          texts[i].setAttribute("font-size", size);
          ctx.fillText(item.text, item.x, item.y);
        });
        const pixels = ctx.getImageData(0, 0, 360, 440).data;
        const points = [];
        for (let y = 105; y < 285; y += 4) {
          for (let x = 12; x < 348; x += 4) {
            const px = x + random()*2, py = y + random()*2;
            if (pixels[(Math.floor(py)*360+Math.floor(px))*4+3] > 140 && random() < .52)
              points.push([px,py]);
          }
        }
        let links = "", sparks = "";
        points.forEach(([x,y],i) => {
          let nearest = null, distance = 10;
          for (let j = Math.max(0,i-24); j < i; j++) {
            const d = Math.hypot(x-points[j][0],y-points[j][1]);
            if (d < distance) { distance = d; nearest = points[j]; }
          }
          if (nearest) links += `M${x} ${y}L${nearest[0]} ${nearest[1]}`;
          if (i % 7 === 0) sparks += star(x,y,2+random()*1.8,"#f8f2ff");
          else sparks += `<circle cx="${x}" cy="${y}" r="${.6+random()*.8}" fill="#f2f3ff"/>`;
        });
        const group = message.querySelector(".letter-stars");
        group.innerHTML = `<path d="${links}" stroke="#c6d5ff" stroke-width=".55" opacity=".8" fill="none"/>${sparks}`;
      } catch { /* The SVG lettering remains visible if canvas is unavailable. */ }
    }
    drawLetterStars();
    document.fonts?.load('48px "Besa Script"').then(drawLetterStars).catch(() => {});
  }
  window.LunaConstellation = { show, clear };
})();
