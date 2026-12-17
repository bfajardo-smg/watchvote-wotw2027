# WatchVote · Watch of the Week 2027

Prototipo navegable de la nueva experiencia de votación **Watch of the Week** para [WatchVote](https://watchvote.com/), en desktop y mobile, construido con el sistema de diseño de WatchVote.

> Es un prototipo para revisar flujo y diseño. Los datos son de ejemplo: no hay back-end, los votos no se guardan y al recargar la página se reinicia.

## Cómo verlo

**Opción 1: abrir el archivo.** Descarga el repositorio y abre `index.html` en el navegador. No necesita instalación, servidor ni conexión a internet.

**Opción 2: GitHub Pages.** En el repositorio, ve a *Settings → Pages*, elige *Deploy from a branch*, la rama `main` y la carpeta `/ (root)`. En uno o dos minutos queda publicado en `https://<usuario>.github.io/<repositorio>/`.

**Opción 3: servidor local.**

```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```

## Qué incluye

| # | Pantalla | Qué muestra |
|---|----------|-------------|
| 1 | Home | Hero con los 4 relojes, contador de coleccionistas y tarjetas informativas (carrusel en mobile). |
| 2 | Log in | Modal de acceso antes de votar. |
| 3 | Votación | Las 4 tarjetas (Mainstream, Vintage, Microbrands, Independent) con YES / NO. |
| 4 | Tarjeta ampliada | Voto, razones (21), experiencia con el reloj y bloqueo del voto. La tarjeta se expande con View Transitions. |
| 5 | Un voto bloqueado | Indicador "You voted YES/NO" y acceso a resultados. |
| 6 | Los 4 votos bloqueados | Estado final de la página de votación. |
| 7 | Resultados y comentarios | Porcentajes, voto propio y "Collector signals" con respuestas. |
| 8 | Technical specs | Modal con acordeón de especificaciones. |

La barra flotante de la esquina inferior derecha sirve para cambiar entre **Desktop** y **Mobile**, saltar a cualquier pantalla y reiniciar el recorrido. No es parte del diseño.

### Parámetros de URL

| Parámetro | Valores | Ejemplo |
|-----------|---------|---------|
| `view` | `desktop`, `mobile` (por defecto: mobile si la ventana mide menos de 768 px) | `?view=mobile` |
| `screen` | `home`, `login`, `vote`, `expanded`, `one-voted`, `all-voted`, `results`, `specs` | `?screen=results` |
| `toolbar` | `0` oculta la barra de demo | `?toolbar=0` |

Ejemplo para compartir una pantalla concreta: `index.html?view=desktop&screen=expanded&toolbar=0`.

## Estructura

```
index.html                    Página única, carga todo en orden
assets/
  css/
    ds/                       Tokens del sistema de diseño WatchVote (color, tipografía, espaciado)
    fonts.css                 Jost y Cormorant Garamond alojadas en el repo
    flow-desktop.css          Estilos del flujo desktop
    flow-mobile.css           Estilos del flujo mobile
    app.css                   Contenedor de página y barra de demo
  js/
    vendor/                   React 18, ReactDOM 18 y htm (copias locales)
    ds/watchvote-ds.js        Componentes React del sistema de diseño WatchVote
    wv-runtime.js             Puente mínimo entre las plantillas y React
    flow-desktop.js           Flujo desktop: estado, contenido y marcado
    flow-mobile.js            Flujo mobile: estado, contenido y marcado
    app.js                    Arranque, pantallas predefinidas y barra de demo
  img/                        Relojes, avatares, logos e imagen del hero
  fonts/                      Archivos .woff2 y sus licencias
tools/convert.py              Script que generó flow-*.js y flow-*.css desde el canvas de diseño
```

Cada flujo es un componente de React. Dentro de `renderVals()` está el estado y el contenido (relojes, las 21 razones, comentarios). Dentro de `render()` está el marcado, escrito como plantilla HTML con [htm](https://github.com/developit/htm), así que no hace falta compilar JSX.

### Cambiar contenido

- **Relojes:** edita el arreglo `WATCHES` en `flow-desktop.js` y `flow-mobile.js` (marca, nombre, categoría e imagen). Las imágenes van en `assets/img/watches/`.
- **Razones de voto:** edita el arreglo `REASONS` en los mismos archivos.
- **Textos y estilos:** el marcado está en `render()` y los estilos en `assets/css/flow-*.css`.

Desktop y mobile son archivos separados, así que un cambio de contenido se hace en los dos.

## Notas

- **Placeholders:** los nombres de usuario (`@[username]`), los comentarios y las especificaciones técnicas entre corchetes son contenido de relleno.
- **Animación de tarjeta:** usa la View Transitions API. En navegadores que no la soportan, el cambio es instantáneo.
- **Imágenes de relojes:** son contenido de muestra para el prototipo. Antes de publicar el repositorio de forma abierta, confirma que tienen permiso de uso.

## Créditos y licencias de terceros

- [React](https://react.dev/) 18.3.1, licencia MIT (`assets/js/vendor/LICENSE-react.txt`).
- [htm](https://github.com/developit/htm) 3.1.1, licencia Apache 2.0 (`assets/js/vendor/LICENSE-htm.txt`).
- Jost y Cormorant Garamond vía [Fontsource](https://fontsource.org/), SIL Open Font License 1.1 (`assets/fonts/OFL-*.txt`).
- Sistema de diseño, logos y marca: WatchVote.
