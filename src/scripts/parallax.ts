/**
 * Parallax ligero, sin dependencias.
 *
 * Uso en el marcado:
 *  · `data-parallax="0.3"`  → velocidad relativa al scroll.
 *      > 0  capa de fondo: se mueve más lento que la página (más lejos).
 *      < 0  capa frontal: se mueve más rápido (más cerca).
 *    `data-parallax-max="24"` (opcional) limita el desplazamiento en px con
 *    saturación suave (tanh): frena progresivamente, nunca se detiene en seco.
 *    Posición de reposo (desplazamiento 0): cuando el centro del elemento pasa
 *    por el centro del viewport; si ya está visible al cargar (hero), en scroll 0.
 *    El desplazamiento se publica en `--parallax-y` y el CSS lo aplica con
 *    `transform` (compositor, sin reflow). No choca con el revelado, que usa
 *    la propiedad independiente `translate`.
 *  · `data-parallax-exit` → publica `--exit` (0 → 1) mientras el elemento sale
 *    por arriba del viewport; sirve para desvanecer el hero al bajar.
 *
 * Rendimiento:
 *  · Las posiciones se miden una vez (con offsetTop, que ignora transforms) y
 *    se vuelven a medir solo al cambiar el tamaño del documento.
 *  · En cada frame solo se escriben variables CSS: cero lecturas de layout.
 *  · Solo se actualizan los elementos cerca del viewport (IntersectionObserver)
 *    y como mucho una vez por frame (requestAnimationFrame).
 *  · Con `prefers-reduced-motion: reduce` no se mueve nada.
 */

interface Layer {
  el: HTMLElement;
  speed: number;
  max: number;
  rest: number; // scroll en el que el desplazamiento vale 0
  last: number;
}

interface ExitTarget {
  el: HTMLElement;
  top: number;
  height: number;
  last: number;
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
// En pantallas estrechas el recorrido es corto: se suaviza la intensidad.
const narrow = window.matchMedia("(max-width: 47.99rem)");

const layers: Layer[] = [];
const exits: ExitTarget[] = [];
const active = new Set<Layer>();

let ticking = false;
let running = false;

/** Distancia desde el inicio del documento, sin contar transforms. */
function documentTop(el: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

function measure() {
  for (const layer of layers) {
    const center = documentTop(layer.el) + layer.el.offsetHeight / 2;
    layer.rest = Math.max(0, center - window.innerHeight / 2);
  }
  for (const exit of exits) {
    exit.top = documentTop(exit.el);
    exit.height = exit.el.offsetHeight || 1;
  }
}

function update() {
  ticking = false;
  const scrollY = window.scrollY;
  const intensity = narrow.matches ? 0.5 : 1;

  for (const layer of active) {
    let y = (scrollY - layer.rest) * layer.speed * intensity;
    if (layer.max) y = layer.max * Math.tanh(y / layer.max);
    y = Math.round(y * 10) / 10;
    if (y !== layer.last) {
      layer.last = y;
      layer.el.style.setProperty("--parallax-y", `${y}px`);
    }
  }

  for (const exit of exits) {
    const p = Math.max(0, Math.min(1, (scrollY - exit.top) / exit.height));
    const rounded = Math.round(p * 1000) / 1000;
    if (rounded !== exit.last) {
      exit.last = rounded;
      exit.el.style.setProperty("--exit", String(rounded));
    }
  }
}

function requestUpdate() {
  if (ticking || !running) return;
  ticking = true;
  requestAnimationFrame(update);
}

function remeasure() {
  if (!running) return;
  measure();
  requestUpdate();
}

const visibility = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      const layer = layers.find((l) => l.el === entry.target);
      if (!layer) continue;
      if (entry.isIntersecting) active.add(layer);
      else active.delete(layer);
    }
    requestUpdate();
  },
  // Margen amplio: la capa ya está colocada antes de entrar en pantalla.
  { rootMargin: "25% 0px 25% 0px" },
);

const resizeObserver = new ResizeObserver(remeasure);

function start() {
  if (running) return;
  running = true;
  measure();
  layers.forEach((l) => visibility.observe(l.el));
  resizeObserver.observe(document.body);
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", remeasure, { passive: true });
  narrow.addEventListener("change", requestUpdate);
  requestUpdate();
}

function stop() {
  running = false;
  visibility.disconnect();
  resizeObserver.disconnect();
  active.clear();
  window.removeEventListener("scroll", requestUpdate);
  window.removeEventListener("resize", remeasure);
  narrow.removeEventListener("change", requestUpdate);
  for (const layer of layers) {
    layer.last = 0;
    layer.el.style.removeProperty("--parallax-y");
  }
  for (const exit of exits) {
    exit.last = 0;
    exit.el.style.removeProperty("--exit");
  }
}

function init() {
  document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const speed = Number(el.dataset.parallax);
    if (!Number.isFinite(speed) || speed === 0) return;
    layers.push({
      el,
      speed,
      max: Number(el.dataset.parallaxMax) || 0,
      rest: 0,
      last: 0,
    });
  });
  document.querySelectorAll<HTMLElement>("[data-parallax-exit]").forEach((el) => {
    exits.push({ el, top: 0, height: 1, last: 0 });
  });
  if (!layers.length && !exits.length) return;

  if (!reduceMotion.matches) start();
  reduceMotion.addEventListener("change", (e) => (e.matches ? stop() : start()));

  // Las fuentes e imágenes pueden mover el layout después de la carga.
  document.fonts?.ready.then(remeasure);
  window.addEventListener("load", remeasure, { once: true });
}

init();

// Módulo aislado: evita colisiones de nombres con otros scripts globales.
export {};
