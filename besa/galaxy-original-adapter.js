(function () {
  function create(frame) {
    let engine = null, canvas = null, observer = null, pending = null, disposed = false;
    const button = frame.querySelector(".galaxy-button");
    const label = button.textContent;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    function clean() {
      observer?.disconnect(); observer = null;
      engine?.dispose(); engine = null;
      canvas?.remove(); canvas = null;
      frame.classList.remove("galaxy-scene-active", "original-galaxy");
    }
    function fallback() {
      clean();
      const scene = window.BesaGalaxyScene?.create(frame);
      if (scene) {
        api.scatter = scene.scatter;
        api.assemble = scene.assemble;
        api.dispose = scene.dispose;
        api.handlesGestures = false;
      }
      button.disabled = false; button.textContent = label;
      if (pending) { const done = pending; pending = null; api.scatter(done); }
    }
    async function start() {
      clean();
      button.disabled = true; button.textContent = "Ο γαλαξίας ετοιμάζεται…";
      canvas = document.createElement("canvas");
      canvas.className = "galaxy-scene-canvas"; canvas.setAttribute("aria-hidden", "true");
      frame.prepend(canvas);
      frame.classList.add("galaxy-scene-active", "original-galaxy");
      try {
        const make = window.loadSavedGalaxy?.();
        if (!make) throw new Error("Saved galaxy renderer unavailable");
        const scene = await make({
          canvas, portraitUrl: frame.dataset.galaxyImage, name: "Besa",
          fontFamily: "Georgia, serif",
          palette: { core: "#ffd98a", arm: "#c3c9ef", accent: "#ff8fb4" },
          reducedMotion: reduced,
          onReady() {
            button.disabled = false; button.textContent = label;
            if (pending && engine) engine.assemble();
          },
          onFound(found) {
            if (found && pending) { const done = pending; pending = null; done(); }
          },
          onScatter() {
            pending = null;
            frame.dispatchEvent(new Event("galaxy-scattered"));
          }
        });
        if (disposed) { scene.dispose(); return; }
        engine = scene;
        observer = new ResizeObserver(() => engine?.resize());
        observer.observe(frame);
      } catch { if (!disposed) fallback(); }
    }
    const api = {
      handlesGestures: true,
      scatter(done) { pending = done; engine?.assemble(); },
      assemble() { pending = null; start(); },
      dispose() { disposed = true; pending = null; clean(); }
    };
    start();
    return api;
  }
  window.BesaOriginalGalaxy = { create };
})();
