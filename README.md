# Patio Brasa · Landing page

HTML, CSS y JavaScript sin framework.

## Estructura
    src/
      index.html          Contenido, SEO e ilustraciones SVG animadas
      css/                fuentes, base, una hoja por sección, decoración y animaciones
      js/                 pestanas, menu-movil, animaciones, scroll
      assets/fonts/       tipografías recortadas (woff2)
      assets/img/         favicon, patrones de fondo y adornos (SVG)
    scripts/build.mjs     genera la versión de producción
    dist/                 resultado listo para subir al hosting

## Uso
- Editar: abre `src/index.html` en el navegador, o `npm install` y `npm run dev`.
- Publicar: `npm run build` y sube el contenido de `dist/`.

El orden de las hojas de estilo en `index.html` importa: no lo cambies.

## Notas
- Las tipografías solo incluyen caracteres del español básico. Para símbolos como € o °, hay que regenerarlas.
- El nombre, menú, horarios y dirección son datos de ejemplo.
