# Bits & Fichas — IA y programación para la Información y la Documentación

Blog + cursillos hechos con **Jekyll** y alojados gratis en **GitHub Pages**.

- Artículos clasificados por **secciones CDU** (004.8 IA, 004.43 Programación, 004.65 Bases de datos, 02 Documentación, 03 Herramientas) con una cajonera de catálogo para filtrar
- **Cursos** con temario, lecciones en orden, progreso guardado en el navegador y botón "Marcar como completada"
- **10 cursos y 32 lecciones**: SQL (6), Python, Expresiones regulares, XML y XPath, SPARQL, HTML y CSS, JavaScript, IA y Terminal/Git (3 cada uno) y R (2)
- **Consolas interactivas** en el navegador para SQL (sql.js), Python (Pyodide), regex, XPath, SPARQL (Wikidata en directo), HTML/CSS (vista previa) y JavaScript
- Comentarios con **giscus**, botón **Avisarme** con **OneSignal**, feed RSS en `/feed.xml`
- **Ejercicios autocorregidos**: botón *✓ Comprobar* que dice si la respuesta está bien o qué falla, con confeti, progreso y lección superada al resolverlos todos
- Página **Ejercicios** (`/ejercicios/`) con 20 retos de todos los lenguajes, filtrables por lenguaje y nivel
- Página de **Recursos** editable desde `_data/recursos.yml`

---

## 1. Subirlo a GitHub

1. Crea un repositorio **público** (por ejemplo `bits-y-fichas`).
2. **Add file → Upload files** y arrastra **todo el contenido** de esta carpeta (incluidas `_posts`, `_cursos`, `_lecciones`, `assets`…). **Commit changes**.
3. **Settings → Pages** → *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
4. En 1-2 minutos estará en `https://TUUSUARIO.github.io/bits-y-fichas/`.

### Dirección de la web

- **Con tu dominio de IONOS (recomendado):** *Settings → Pages → Custom domain* → `blog.tudominio.es`. En IONOS crea un registro **CNAME** `blog` → `TUUSUARIO.github.io`. Marca **Enforce HTTPS**. Deja `baseurl: ""`.
- **Sin dominio:** en `_config.yml` pon `baseurl: "/bits-y-fichas"` (el nombre del repo).

## 2. Comentarios (giscus)

1. Repo → **Settings → General → Features** → marca **Discussions**.
2. Instala la app: <https://github.com/apps/giscus>.
3. En <https://giscus.app> escribe `TUUSUARIO/bits-y-fichas`, categoría **Announcements**, mapeo **pathname**.
4. Copia `data-repo`, `data-repo-id`, `data-category` y `data-category-id` en la sección `giscus:` de `_config.yml`.

## 3. Botón "Avisarme" (OneSignal)

1. Cuenta gratis en <https://onesignal.com> → nueva app **Web** → **Typical Site**.
2. *Site URL*: la dirección **exacta** del blog con `https://`.
3. `OneSignalSDKWorker.js` **ya está** en la raíz del repo.
   - Si usas `baseurl`, en las opciones del service worker pon ruta `/bits-y-fichas/` y path `/bits-y-fichas/OneSignalSDKWorker.js`.
4. Pega el **App ID** en `onesignal_app_id:` de `_config.yml`.

**Avisar de algo nuevo:** OneSignal → **Messages → Push → New Push**, con el enlace en *Launch URL*.
Mientras no haya App ID, el botón lleva al RSS.

## 4. Escribir un artículo

1. Copia `plantillas/articulo.md`.
2. En GitHub: carpeta `_posts` → **Add file → Create new file** → nombre `AAAA-MM-DD-titulo.md` (fecha no futura).
3. Pega, rellena `title`, `description`, `seccion` (`ia`, `programacion`, `datos`, `documentacion`, `recursos`) y escribe en Markdown.
4. **Commit**. En 1-2 minutos está publicado.

## 5. Añadir lecciones y cursos

- **Lección nueva:** copia `plantillas/leccion.md` a `_lecciones/sql/` (o la carpeta del curso), con `curso:` igual al `codigo` del curso y `orden:` para su posición.
- **Curso nuevo:** copia un archivo de `_cursos/` y cambia `title`, `codigo`, `lenguaje`, `color`, `orden`… Las lecciones van en `_lecciones/<codigo>/`.
- Los cursos sin lecciones salen como **Próximamente** (Python e IA ya están creados así).
- La lista `proximas:` del curso muestra las lecciones que vendrán.

### Consolas interactivas

En cualquier lección (o en un artículo con `consola: true`). Pon siempre `markdown="0"` y **no dejes líneas en blanco** dentro de los `<textarea>`.

| Lenguaje | Código |
|---|---|
| SQL | `<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT * FROM libros;</textarea></div>` |
| Python | `<div class="consola" data-lang="python" markdown="0"><textarea>print("hola")</textarea></div>` |
| JavaScript | `<div class="consola" data-lang="js" markdown="0"><textarea>console.log("hola")</textarea></div>` |
| SPARQL | `<div class="consola" data-lang="sparql" markdown="0"><textarea>SELECT ...</textarea></div>` |
| HTML/CSS | `<div class="consola" data-lang="html" markdown="0"><textarea><h1>Hola</h1></textarea></div>` |
| Regex | `<div class="consola" data-lang="regex" data-flags="g" markdown="0"><textarea data-rol="patron">\d{4}</textarea><textarea data-rol="texto">Texto</textarea><textarea data-rol="reemplazo">$1</textarea></div>` (el reemplazo es opcional) |
| XPath | `<div class="consola" data-lang="xpath" data-xml="registros.xml" markdown="0"><textarea data-rol="consulta">//titulo</textarea></div>` (o un `<textarea data-rol="xml">` con el XML dentro) |

- `data-ejecutar="auto"` en el `div` la ejecuta al abrir la página.
- **Datos de ejemplo** en `assets/datos/` (`catalogo.csv`, `libros.json`, `registros.xml`) y `assets/sql/biblioteca.sql`. Python puede abrir `catalogo.csv` y `libros.json` directamente; JavaScript los carga con `fetch(DATOS + "libros.json")`.
- **Python** usa Pyodide desde un CDN (`pyodide_cdn` en `_config.yml`). Solo se descarga cuando alguien pulsa *Ejecutar*.
- **SPARQL** consulta Wikidata en directo (necesita internet).
### Ejercicios que se corrigen solos

Añade `data-ejercicio` a la consola y pon la solución en un `<textarea data-rol="solucion">` (no se ve: se usa para comprobar). Justo antes, el enunciado en un `<div class="ejercicio">`:

```html
<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Muestra todos los autores.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT * FROM autores;</textarea></div>
```

Cómo se corrige cada lenguaje:

| Lenguaje | Qué compara |
|---|---|
| SQL | Ejecuta las dos consultas y compara filas y columnas (el orden solo importa si la solución lleva `ORDER BY`) |
| Python / JavaScript | Lo que imprime cada código (`print` / `console.log`) |
| Regex | Las coincidencias, y el texto final si hay `data-rol="solucion-reemplazo"` |
| XPath | Los nodos o el valor que devuelve |
| SPARQL | Los resultados de Wikidata |
| HTML | Una lista de comprobaciones en `<textarea data-rol="comprobar">` (JSON) |
| Test | Opción múltiple: `<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"pregunta":"…","opciones":["A","B"],"correcta":1,"explicacion":"…"}</textarea></div>` |

Extras: `<textarea data-rol="preparacion">` (código que se ejecuta antes, por ejemplo para cargar datos) y `data-solucion-flags="gmu"` (regex).

Comprobaciones HTML, por ejemplo:

```json
[{"sel":"h1","texto":"Rayuela","msg":"Hay un h1 con «Rayuela»"},
 {"sel":"ul li","min":3,"msg":"Una lista con 3 elementos"},
 {"sel":"img","attr":"alt","msg":"La imagen tiene texto alternativo"},
 {"sel":"h1","css":"color","valor":"rgb(0, 0, 128)","msg":"El título es navy"}]
```

La página `ejercicios.html` usa el mismo formato: copia un `<article class="reto">` y cambia `data-lang` y `data-nivel` (1, 2 o 3).

## 6. Personalizar

- Nombre, lema, autor, ciudad, redes: `_config.yml`
- Secciones (nombres, códigos CDU, colores): `_data/secciones.yml`
- Recursos: `_data/recursos.yml`
- "Sobre el blog": `sobre.md`
- Estilos: `assets/css/style.css` (colores al principio)

## Créditos

- Consola SQL: [sql.js](https://github.com/sql-js/sql.js) (licencia MIT, en `assets/vendor/sql.js/`)
- Consola Python: [Pyodide](https://pyodide.org/) (licencia MPL 2.0, cargado desde jsDelivr)
- Los socios y préstamos de la base de datos de ejemplo son inventados.

## Probar en tu ordenador (opcional)

Con Ruby instalado, en la carpeta del blog:

```
bundle install
bundle exec jekyll serve
```

y abre <http://localhost:4000>.
