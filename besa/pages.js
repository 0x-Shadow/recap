(function () {
  const letter = document.querySelector(".letter-paper");
  const galaxy = document.querySelector(".galaxy-section");
  const frame = document.querySelector(".galaxy-frame");
  const reveal = frame.querySelector(".galaxy-button");
  let startX = null;
  document.querySelector(".env-arrive").addEventListener("click", () => {
    letter.hidden = false;
    window.scrollTo(0, 0);
  });
  document.querySelector(".letter-next").addEventListener("click", () => {
    letter.hidden = true;
    galaxy.hidden = false;
    window.scrollTo(0, 0);
    reveal.focus({ preventScroll: true });
  });
  reveal.addEventListener("click", () => window.LunaConstellation?.show(frame));
  function reset() {
    window.LunaConstellation?.clear(frame);
    reveal.hidden = false;
  }
  frame.addEventListener("pointerdown", event => { startX = event.clientX; });
  frame.addEventListener("pointerup", event => {
    if (startX !== null && Math.abs(event.clientX - startX) > 40) reset();
    startX = null;
  });
  frame.addEventListener("pointercancel", () => { startX = null; });
  frame.addEventListener("click", event => {
    if (event.target !== reveal && frame.classList.contains("is-constellation")) reset();
  });
})();
