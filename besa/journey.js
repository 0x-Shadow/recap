(function () {
  const config = window.BesaJourney, art = window.BesaJourneyArt;
  if (!config?.stops.length || !art) return;
  const stops = config.stops;
  const year = config.year || 2026;
  const features = [
    { kind: "top", short: "Κορυφή", title: "Ο αγαπημένος μας μήνας" },
    { kind: "five", short: "Top 5", title: "Πέντε στιγμές μας" },
    { kind: "day", short: "Μέρα", title: "Η αγαπημένη μου μέρα" },
    { kind: "letter", short: "Γράμμα", title: "Ένα γράμμα για σένα" },
    { kind: "future", short: String(year + 1), title: String(year + 1) }
  ];
  const route = [...stops, ...features];
  const skies = [
    ["#e6aeb9", "#f7ddd1"], ["#94bad7", "#d9e5e3"], ["#b6a8da", "#e7d5e4"],
    ["#a9c5b5", "#e4e6d0"], ["#e9b18f", "#f6d8ad"], ["#d99b88", "#f5cfb0"],
    ["#a7b5d3", "#e2d4d7"], ["#e9a1ad", "#f5d2cd"], ["#bb927f", "#ecd1b7"],
    ["#ad93ac", "#e2cbd5"], ["#98b7d2", "#e5d4ce"], ["#42466e", "#b58fae"]
  ];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const journey = document.createElement("section");
  journey.className = "besa-journey is-cover";
  journey.setAttribute("role", "dialog");
  journey.setAttribute("aria-modal", "true");
  journey.setAttribute("aria-label", "Το ταξίδι μας");
  journey.innerHTML = `
    <div class="journey-sky" aria-hidden="true">
      <i class="sky-cloud cloud-one"></i><i class="sky-cloud cloud-two"></i>
      <i class="sky-cloud cloud-three"></i><i class="sky-cloud cloud-four"></i>
      <i class="sky-cloud cloud-five"></i><i class="sky-cloud cloud-six"></i>
      <div class="cloud-bank"></div>
    </div>
    <header class="journey-header"><button type="button" class="journey-skip" data-action="finish">Στο γράμμα</button></header>
    <div class="journey-content"></div>
    <footer class="journey-footer"></footer>`;
  const content = journey.querySelector(".journey-content");
  const footer = journey.querySelector(".journey-footer");
  let index = 0, stage = "cover", stamped = false, unsealed = false;
  let flightElement = null, flightFrame = 0, flightTimer = 0, liftTicket = null;
  const clouds = `<div class="transition-clouds" aria-hidden="true"><i class="sky-cloud cloud-one"></i><i class="sky-cloud cloud-two"></i><i class="sky-cloud cloud-three"></i><i class="sky-cloud cloud-four"></i><div class="cloud-bank"></div></div>`;

  function setStage(name) {
    stage = name;
    journey.className = "besa-journey is-" + name;
  }
  function focusHeading() {
    const heading = content.querySelector("h1");
    if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    content.scrollTop = 0;
  }
  function cover() {
    setStage("cover");
    content.innerHTML = `
      <div class="cover-copy"><div class="journey-kicker">Το χρονικό μας · ${year}</div>
        <h1>Γεια σου, Μπέσα ♡</h1><p>Σου ετοίμασα ένα ταξίδι στη χρονιά μας.</p></div>
      <div class="cover-balloon" aria-hidden="true">${art.balloon}</div>`;
    footer.innerHTML = '<button type="button" class="journey-primary" data-action="pass">🎫 Πάρε την κάρτα επιβίβασης</button><div class="journey-music-hint"></div>';
    const hint = footer.querySelector(".journey-music-hint");
    if (config.musicUrl) hint.textContent = "♪ Άγγιξε την οθόνη για μουσική";
    else if (config.musicLink) {
      const link = document.createElement("a");
      link.href = config.musicLink; link.target = "_blank"; link.rel = "noopener noreferrer";
      link.textContent = "♪ Άκου το τραγούδι στο YouTube"; hint.appendChild(link);
    }
  }
  function pass() {
    setStage("pass");
    content.innerHTML = `
      <div class="pass-background-balloon" aria-hidden="true">${art.balloon}</div>
      <div class="journey-pass">
        <div class="pass-brand">BESA AIR <span>BOARDING PASS</span></div>
        <div class="pass-route">
          <div><small>ΑΠΟ</small><strong>ΦΕΒ</strong><small>${year}</small></div>
          <div class="pass-balloon" aria-hidden="true">${art.balloon}</div>
          <div><small>ΠΡΟΣ</small><strong>ΔΕΚ</strong><small>${year}</small></div>
        </div>
        <div class="pass-details"><div><small>ΕΠΙΒΑΤΕΣ</small><b>Μπέσα & Νίκος</b></div>
          <div><small>ΘΕΣΗ</small><b>Δίπλα σου</b></div></div>
        <div class="pass-stub"><div class="pass-barcode" aria-hidden="true"></div>
          <button type="button" class="pass-stamp" data-action="stamp">Πάτησε για σφραγίδα</button></div>
      </div>`;
    footer.innerHTML = '<button type="button" class="journey-primary" data-action="route" disabled>Απογείωση 🎈</button>';
  }
  function stamp(button) {
    stamped = true;
    button.textContent = "ΕΠΙΒΙΒΑΣΗ ✓"; button.classList.add("stamped"); button.disabled = true;
    const lift = footer.querySelector("button");
    lift.disabled = false; lift.focus();
  }
  function makeRoute() {
    liftTicket = content.querySelector(".journey-pass")?.cloneNode(true);
    if (liftTicket) {
      liftTicket.classList.add("intro-ticket"); liftTicket.setAttribute("aria-hidden", "true");
      liftTicket.querySelectorAll("button").forEach(button => { button.disabled = true; button.tabIndex = -1; });
    }
    setStage("route");
    footer.innerHTML = '<nav class="journey-route" aria-label="Στάσεις του ταξιδιού"></nav>';
    const nav = footer.querySelector("nav");
    route.forEach((stop, i) => {
      const button = document.createElement("button");
      button.type = "button"; button.dataset.index = String(i);
      const icon = document.createElement("span");
      icon.textContent = ({ top: "♡", five: "✧", day: "13", letter: "✉", future: "✦" })[stop.kind] || stop.short[0];
      button.append(icon, document.createTextNode(stop.short)); nav.appendChild(button);
    });
    showStop();
    if (reduced.matches) revealScene();
    else showIntro();
  }
  function closeIntro() {
    journey.querySelector(".journey-intro")?.remove();
  }
  function showIntro() {
    const intro = document.createElement("div");
    intro.className = "journey-intro";
    intro.innerHTML = `${clouds}<div class="intro-balloon" aria-hidden="true">${art.balloon}</div>
      <div class="intro-welcome"><h1>Καλώς ήρθες στο ταξίδι μας,<br> Μπέσα μου! ♡</h1><p>Δέσε τη ζώνη σου</p>
      <button type="button" class="journey-primary" data-action="intro-map">Δες τη διαδρομή →</button></div>
      <div class="intro-route" hidden><h2>Η διαδρομή μας</h2><div class="intro-map"></div>
      <button type="button" class="journey-primary" data-action="intro-go">Πάμε! ✨</button></div>`;
    if (liftTicket) { intro.appendChild(liftTicket); liftTicket = null; }
    const map = intro.querySelector(".intro-map");
    route.forEach((stop, i) => {
      const item = document.createElement("div");
      item.className = "intro-stop";
      item.style.setProperty("--stop-delay", `${i * 110}ms`);
      const row = Math.floor(i / 4), col = row % 2 ? 4 - i % 4 : i % 4 + 1;
      item.style.gridRow = String(row + 1); item.style.gridColumn = String(col);
      item.classList.add(row % 2 ? "reverse" : "forward");
      if (i % 4 === 3 || i === route.length - 1) item.classList.add("row-end");
      const icon = document.createElement("span");
      icon.textContent = ({ top: "♡", five: "✧", day: "13", letter: "✉", future: "✦" })[stop.kind] || stop.short[0];
      item.append(icon, document.createTextNode(stop.short)); map.appendChild(item);
    });
    journey.appendChild(intro);
  }
  function showMap() {
    const intro = journey.querySelector(".journey-intro");
    if (!intro) return;
    intro.querySelector(".intro-welcome").hidden = true;
    intro.querySelector(".intro-route").hidden = false;
    intro.classList.add("map-showing");
    intro.querySelector('[data-action="intro-go"]').focus({ preventScroll: true });
  }
  function startJourney() { closeIntro(); fly(true); }
  function photoCard(kind, photo, position) {
    const card = document.createElement("div");
    card.className = "photo-card " + position;
    const picture = document.createElement("div");
    picture.className = "photo-picture";
    picture.innerHTML = art.scene(kind).replace("<svg ", '<svg preserveAspectRatio="xMidYMid slice" ');
    if (photo) {
      const img = document.createElement("img");
      img.src = photo; img.alt = "Ανάμνησή μας";
      img.addEventListener("error", () => img.remove(), { once: true });
      picture.appendChild(img);
    }
    card.appendChild(picture);
    return card;
  }
  function showStop() {
    const stop = route[index];
    const sky = skies[index % skies.length];
    journey.style.setProperty("--sky-top", sky[0]); journey.style.setProperty("--sky-bottom", sky[1]);
    content.innerHTML = `<article class="scene-page">
      <div class="scene-heading"><h1></h1><div class="scene-year">${year}</div></div>
      <div class="scene-visual"></div><div class="scene-copy"></div>
      <button type="button" class="journey-primary scene-next" data-action="next"></button>
    </article>`;
    const page = content.querySelector("article"), visual = page.querySelector(".scene-visual");
    const copy = page.querySelector(".scene-copy");
    page.querySelector("h1").textContent = stop.month || stop.title;
    if (!stop.kind) {
      page.classList.add("has-photos");
      visual.classList.add("photo-stack");
      const alternate = ({ cake: "hug", lake: "route", school: "flower", sunset: "hug", hug: "flower", travel: "route" })[stop.art] || "flower";
      visual.append(photoCard(alternate, stop.photo2, "photo-back"), photoCard(stop.art, stop.photo, "photo-front"));
      const heading = document.createElement("h2"); heading.textContent = stop.title;
      const text = document.createElement("p"); text.textContent = stop.text;
      copy.append(heading, text);
    } else if (stop.kind === "top") {
      page.classList.add("has-photos");
      visual.classList.add("photo-stack");
      visual.append(photoCard("hug", null, "photo-back"), photoCard("cake", stops[0].photo, "photo-front"));
      copy.innerHTML = "<h2>Φεβρουάριος ♡</h2><p>Ο μήνας που έδωσε στη χρονιά μου το πιο όμορφο «μαζί».</p>";
    } else if (stop.kind === "five") {
      visual.classList.add("feature-visual");
      const list = document.createElement("ol"); list.className = "feature-list";
      const moments = [[0,"13 Φεβρουαρίου · Γίναμε εμείς"],[1,"Τέσσερις μέρες στα Γιάννενα"],[7,"Σε είδα ξανά τον Σεπτέμβρη"],[10,"Ολλανδία και Βέλγιο"],[0,"Η έκπληξη των γενεθλίων μου"]];
      for (const [target, label] of moments) {
        const li = document.createElement("li"), button = document.createElement("button");
        button.type = "button"; button.dataset.jump = String(target); button.textContent = label;
        li.appendChild(button); list.appendChild(li);
      }
      visual.appendChild(list);
    } else if (stop.kind === "day") {
      visual.classList.add("feature-visual");
      visual.innerHTML = '<div class="favorite-date">13 <small>ΦΕΒΡΟΥΑΡΙΟΥ</small></div>';
      copy.innerHTML = "<p>Η μέρα που ήρθες στο σπίτι μου και ξεκίνησε η ιστορία μας. Κάθε φορά που τη θυμάμαι, χαμογελώ.</p>";
    } else if (stop.kind === "letter") {
      visual.classList.add("feature-visual");
      visual.innerHTML = unsealed
        ? '<div class="feature-letter"><p>Μπέσα μου,</p><p>Σε ευχαριστώ για όλες τις στιγμές μας. Όπου κι αν μας πάει η επόμενη χρονιά, θέλω να είμαι δίπλα σου.</p><p>Πάντα δικός σου, Νίκος ♡</p></div>'
        : '<button type="button" class="feature-envelope" data-action="unseal" aria-label="Άνοιξε τον φάκελο"><span>♡</span></button>';
      if (!unsealed) copy.innerHTML = "<p>Άγγιξε τον φάκελο για να ανοίξει.</p>";
    } else {
      visual.classList.add("feature-visual");
      visual.innerHTML = '<div class="future-heart">✧ ♡ ✧</div>';
      copy.innerHTML = "<p>Άλλη μια χρονιά μπροστά μας. Ανυπομονώ να τη γεμίσουμε με καινούργιες αναμνήσεις, μαζί.</p>";
    }
    const next = page.querySelector(".scene-next");
    next.textContent = index === route.length - 1 ? "Το γράμμα μας ♡" : "Επόμενη στάση →";
    for (const button of footer.querySelectorAll("button"))
      button.setAttribute("aria-current", String(Number(button.dataset.index) === index));
    const nav = footer.querySelector("nav"), selected = nav.children[index];
    nav.scrollLeft += selected.getBoundingClientRect().left - nav.getBoundingClientRect().left -
      (nav.clientWidth - selected.clientWidth) / 2;
    focusHeading();
  }
  function stopFlight() {
    if (flightFrame) cancelAnimationFrame(flightFrame);
    if (flightTimer) clearTimeout(flightTimer);
    flightFrame = flightTimer = 0;
    flightElement?.remove(); flightElement = null;
  }
  function revealScene() {
    content.querySelector(".scene-page")?.classList.add("scene-ready");
  }
  function fly(first = false) {
    stopFlight();
    if (reduced.matches) { revealScene(); return; }
    const overlay = document.createElement("div");
    overlay.className = "flight-overlay " + (first ? "flight-heart" : "flight-hop");
    overlay.innerHTML = `
      ${clouds}<div class="flight-map"><svg class="flight-map-svg" viewBox="0 0 360 420" preserveAspectRatio="none">
        <path class="flight-line" d="${first
          ? "M180 333 C151 302 40 226 40 139 C40 54 141 44 180 121 C219 44 320 54 320 139 C320 226 209 302 180 333"
          : "M18 275 C85 145 135 270 186 172 S285 112 342 140"}"/>
      </svg><div class="flight-craft">${art.balloon}</div></div>
      <p class="flight-label"></p><button type="button" class="flight-skip" data-action="skip-flight">Συνέχεια →</button>`;
    overlay.querySelector(".flight-label").textContent = first ? "Η πρώτη μας στάση είναι…" : "Επόμενη στάση…";
    journey.appendChild(overlay); flightElement = overlay;
    const line = overlay.querySelector(".flight-line"), craft = overlay.querySelector(".flight-craft");
    const length = line.getTotalLength(), duration = first ? 3400 : 900;
    line.style.strokeDasharray = length; line.style.strokeDashoffset = length;
    let start = 0;
    function tick(now) {
      if (!start) start = now;
      const p = Math.min(1, (now - start) / duration);
      const eased = p * p * (3 - 2 * p);
      const point = line.getPointAtLength(length * eased);
      const ahead = line.getPointAtLength(Math.min(length, length * eased + 2));
      const tilt = Math.max(-9, Math.min(9, (ahead.x - point.x) * 5));
      craft.style.left = point.x / 360 * 100 + "%";
      craft.style.top = point.y / 420 * 100 + "%";
      craft.style.transform = `translate(-50%, -86%) rotate(${tilt}deg)`;
      line.style.strokeDashoffset = length * (1 - eased);
      if (p < 1) flightFrame = requestAnimationFrame(tick);
      else {
        flightFrame = 0; overlay.classList.add("flight-complete");
        flightTimer = setTimeout(() => {
          overlay.classList.add("flight-out");
          flightTimer = setTimeout(() => { stopFlight(); revealScene(); }, 300);
        }, first ? 850 : 100);
      }
    }
    flightFrame = requestAnimationFrame(tick);
    overlay.querySelector("button").focus({ preventScroll: true });
  }
  function finish() {
    closeIntro(); stopFlight();
    document.removeEventListener("keydown", keydown);
    document.body.classList.remove("besa-journey-active");
    journey.remove();
    document.dispatchEvent(new Event("besa-journey-finished"));
    document.querySelector("button.env-arrive")?.click();
    window.scrollTo(0, 0);
  }
  function go(target) {
    if (target >= route.length) { finish(); return; }
    if (target < 0 || target === index) return;
    closeIntro(); stopFlight();
    index = target; showStop(); revealScene();
  }
  journey.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    if (button.dataset.index !== undefined) { go(Number(button.dataset.index)); return; }
    if (button.dataset.jump !== undefined) { go(Number(button.dataset.jump)); return; }
    switch (button.dataset.action) {
      case "finish": finish(); break;
      case "pass": pass(); content.querySelector(".pass-stamp").focus(); break;
      case "stamp": stamp(button); break;
      case "route": if (stamped) makeRoute(); break;
      case "intro-map": showMap(); break;
      case "intro-go": startJourney(); break;
      case "skip-flight": stopFlight(); revealScene(); focusHeading(); break;
      case "unseal": unsealed = true; showStop(); revealScene(); break;
      case "next":
        if (route[index].kind === "letter" && !unsealed) { unsealed = true; showStop(); revealScene(); }
        else go(index + 1);
        break;
    }
  });
  function keydown(event) {
    if (journey.querySelector(".journey-intro") && event.key === "Escape") { closeIntro(); revealScene(); return; }
    if (flightElement && event.key === "Escape") { stopFlight(); revealScene(); focusHeading(); return; }
    if (stage !== "route" || flightElement || journey.querySelector(".journey-intro")) return;
    if (event.key === "ArrowRight") { event.preventDefault(); go(index + 1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); go(index - 1); }
  }
  document.addEventListener("keydown", keydown);
  document.body.classList.add("besa-journey-active");
  document.body.appendChild(journey);
  cover();
})();
