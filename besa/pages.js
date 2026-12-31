(function () {
  const letter = document.querySelector(".letter-paper");
  const galaxy = document.querySelector(".galaxy-section");
  const frame = document.querySelector(".galaxy-frame");
  const reveal = frame.querySelector(".galaxy-button");
  const back = galaxy.querySelector(".galaxy-reset");
  let scene = null, startX = null, revealing = false;

  document.querySelector(".env-arrive").addEventListener("click", () => {
    letter.hidden = false;
    window.scrollTo(0, 0);
  });
  document.querySelector(".letter-next").addEventListener("click", () => {
    letter.hidden = true;
    galaxy.hidden = false;
    window.scrollTo(0, 0);
    if (!scene) scene = window.BesaOriginalGalaxy?.create(frame) || window.BesaGalaxyScene?.create(frame) || null;
    reveal.focus({ preventScroll: true });
  });
  reveal.addEventListener("click", () => {
    if (revealing) return;
    revealing = true;
    const showMessage = () => {
      window.LunaConstellation?.show(frame);
      back.hidden = false;
      revealing = false;
    };
    if (scene) scene.scatter(showMessage);
    else showMessage();
  });
  function reset() {
    if (revealing) return;
    window.LunaConstellation?.clear(frame);
    reveal.hidden = false;
    back.hidden = true;
    scene?.assemble();
  }
  frame.addEventListener("pointerdown", event => { startX = event.clientX; });
  frame.addEventListener("pointerup", event => {
    if (!scene?.handlesGestures && startX !== null && Math.abs(event.clientX - startX) > 40) reset();
    startX = null;
  });
  frame.addEventListener("pointercancel", () => { startX = null; });
  frame.addEventListener("galaxy-scattered", () => {
    revealing = false;
    window.LunaConstellation?.clear(frame);
    back.hidden = true;
  });
  back.addEventListener("click", reset);
})();
