# Portafolio de Miller Rivera

Sitio personal en [millerbermeo.com](https://millerbermeo.com): proyectos con su caso, experiencia, stack y CV descargable.

Astro 7, Tailwind CSS 4 y TypeScript. Es estático y casi todo HTML: el JavaScript se limita al tema, el menú, las pestañas de la portada, el parallax y los botones de copiar.

## Comandos

Necesita Node 24 y [pnpm](https://pnpm.io).

| Comando | Qué hace |
| :-- | :-- |
| `pnpm install` | Instala las dependencias |
| `pnpm dev` | Servidor local en `http://localhost:4324` |
| `pnpm build` | Revisa los tipos (`astro check`) y compila en `dist/` |
| `pnpm preview` | Sirve lo compilado |

## Dónde se cambia cada cosa

| Qué | Archivo |
| :-- | :-- |
| Nombre, contacto, ficha para reclutadores, experiencia, formación, stack | `src/data/profile.ts` |
| Proyectos | `src/data/projects.ts` |
| Capturas | `src/assets/projects/` |
| Colores, tipografía y utilidades | `src/styles/global.css` |

La portada, las páginas de caso, `/cv/` y los datos estructurados leen de esos dos archivos de datos: se cambia una vez y cambia en todo el sitio.

### Proyectos

Cada proyecto de `projects.ts` genera su página en `/proyectos/<slug>/`.

- `featured: true` lo muestra con captura en la portada. El resto va en «Más proyectos».
- `hidden: true` lo quita de la portada, del CV, del mapa del sitio y borra su página.
- `flow` son los pasos del recorrido que se dibuja en la portada y en el caso.
- La primera captura de `shots` es la portada del caso y su imagen al compartirlo.

Antes de añadir una captura, comprueba que no muestre datos de clientes: nombres, teléfonos, documentos ni cifras.

## CV en PDF

`public/cv-miller-rivera.pdf` sale de la página `/cv/`. Al cambiar los datos hay que volver a generarlo, con `pnpm dev` en marcha:

```sh
google-chrome --headless --no-pdf-header-footer \
  --print-to-pdf=public/cv-miller-rivera.pdf http://localhost:4324/cv/
```

También sirve imprimir `/cv/` desde el navegador: «Guardar como PDF», A4 y sin encabezados ni pies.

## Imagen al compartir

`public/og-image.png` (1200 × 630) es la de la portada y el CV. Los casos usan su primera captura; los de app móvil y los que no tienen capturas usan la general.

## Despliegue

Vercel publica la rama `main`. `vercel.json` fija los comandos de instalación y compilación, y redirige la dirección del CV antiguo.
