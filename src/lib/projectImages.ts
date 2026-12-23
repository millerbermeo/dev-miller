import type { ImageMetadata } from "astro";

/**
 * Capturas de proyectos (las optimiza astro:assets). Se cargan con glob para
 * poder referenciarlas por ruta desde `src/data/projects.ts`.
 */
const modules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/projects/**/*.{png,jpg,jpeg,webp}",
  { eager: true },
);

/** Devuelve la captura; si la ruta no existe, detiene la compilación con un error claro. */
export function projectImage(path: string): ImageMetadata {
  const image = modules[`../assets/projects/${path}`]?.default;
  if (!image) {
    throw new Error(`No existe la captura src/assets/projects/${path} (revisa src/data/projects.ts).`);
  }
  return image;
}

/** Anchos por debajo del original, para no ampliar capturas pequeñas. */
export function widthsFor(image: ImageMetadata, widths: number[]): number[] {
  const fit = widths.filter((w) => w <= image.width);
  return fit.length ? fit : [image.width];
}
