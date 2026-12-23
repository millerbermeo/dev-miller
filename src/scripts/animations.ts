/**
 * Movimiento global del sitio, sin dependencias.
 * Un único IntersectionObserver añade `.is-visible` una sola vez a:
 *  · `data-reveal` → contenido que aparece (opacity + translate en CSS).
 *  · `data-inview` → piezas que se animan al verse, sin ocultarse antes
 *    (los recorridos de `Flow.astro`).
 * La animación vive en CSS (compositor, sin CLS) y respeta
 * `prefers-reduced-motion`.
 */

const items = document.querySelectorAll<HTMLElement>("[data-reveal], [data-inview]");

if (!("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-visible"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  items.forEach((el) => io.observe(el));
}

// Módulo aislado: evita colisiones de nombres con otros scripts globales.
export {};
