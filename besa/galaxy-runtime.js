// Minimal loader for the two saved galaxy renderer modules.
(function () {
  const factories = new Map(), modules = new Map();
  function load(id) {
    if (modules.has(id)) return modules.get(id);
    const exports = {};
    modules.set(id, exports);
    const factory = factories.get(id);
    if (!factory) throw new Error("Missing galaxy module " + id);
    factory({
      i: load,
      s(values) {
        for (let i = 0; i < values.length;) {
          const name = values[i++], kind = values[i++];
          if (kind === 0) Object.defineProperty(exports, name, { value: values[i++], enumerable: true });
          else Object.defineProperty(exports, name, { get: kind, enumerable: true });
        }
      }
    });
    return exports;
  }
  window.TURBOPACK = {
    push(entry) {
      for (let i = 1; i < entry.length; i += 2) factories.set(entry[i], entry[i + 1]);
    }
  };
  window.loadSavedGalaxy = () => load(29953).createGalaxyScene;
})();
