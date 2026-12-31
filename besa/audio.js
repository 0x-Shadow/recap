(function () {
  const config = window.BesaJourney || {};
  const button = document.getElementById("luna-music");
  if (!button || !config.musicUrl) { if (button) button.hidden = true; return; }
  const music = document.createElement("audio");
  music.src = config.musicUrl;
  music.preload = "auto";
  music.playsInline = true;
  music.loop = false;
  music.hidden = true;
  document.body.appendChild(music);
  const level = Math.max(0, Math.min(1, config.musicVolume ?? .5));
  let started = false, attempted = false, fade = 0;
  music.volume = 0;

  function update() {
    const playing = !music.paused && !music.ended && music.readyState >= 2;
    document.body.classList.toggle("besa-music-playing", playing);
    button.classList.toggle("playing", playing);
    button.setAttribute("aria-pressed", String(playing));
    button.title = music.error ? "Δοκίμασε ξανά τη μουσική" : playing ? "Παύση μουσικής" : "Παίξε μουσική";
    button.setAttribute("aria-label", button.title);
  }
  function stopFade() { if (fade) clearInterval(fade); fade = 0; }
  function seekToStart() {
    if (!started && config.musicStart > 0 && Number.isFinite(music.duration)) {
      music.currentTime = Math.min(config.musicStart, Math.max(0, music.duration - 1));
      started = true;
    }
  }
  function play() {
    attempted = true;
    if (music.error) music.load();
    seekToStart();
    // Keep this call inside the tap handler on iOS Safari.
    const promise = music.play();
    if (promise) promise.catch(update);
  }
  function fadeIn() {
    stopFade();
    const began = performance.now();
    music.volume = 0;
    fade = setInterval(() => {
      if (music.paused) { stopFade(); return; }
      const progress = Math.min(1, (performance.now() - began) / 1800);
      music.volume = level * progress;
      if (progress === 1) stopFade();
    }, 100);
  }
  music.addEventListener("playing", () => { fadeIn(); update(); });
  music.addEventListener("pause", () => { stopFade(); update(); });
  music.addEventListener("error", update);
  music.addEventListener("loadedmetadata", () => { seekToStart(); update(); });
  music.addEventListener("ended", () => { started = false; stopFade(); update(); });
  button.addEventListener("click", event => {
    event.stopPropagation();
    if (music.paused || music.error) play();
    else music.pause();
  });
  document.addEventListener("click", event => {
    if (!attempted && event.target.closest('[data-action="pass"]')) play();
  }, { capture: true });
  update();
})();
