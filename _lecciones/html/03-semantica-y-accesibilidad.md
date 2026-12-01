---
title: "Estructura semántica, tablas y accesibilidad"
curso: html
orden: 3
description: "Organiza una página con header, nav, main y footer, haz tablas que se entiendan con un lector de pantalla y formularios con etiquetas."
objetivos:
  - "Estructurar una página con etiquetas semánticas"
  - "Indicar el idioma y una jerarquía de títulos correcta"
  - "Crear tablas accesibles con caption y th"
  - "Asociar etiquetas a los campos de un formulario"
---

Una web **accesible** es la que pueden usar todas las personas: también quien navega con lector de pantalla, solo con teclado o con la letra muy grande. En España y en la UE las webs públicas (las de bibliotecas y universidades incluidas) están obligadas por ley a cumplir requisitos de accesibilidad. Y la buena noticia es que la mitad del trabajo es usar bien el HTML.

## La estructura de una página

<div class="consola" data-lang="html" markdown="0"><textarea><header>
  <h1>Biblioteca Municipal</h1>
  <nav>
    <a href="#catalogo">Catálogo</a> ·
    <a href="#horario">Horario</a> ·
    <a href="#socios">Hazte socio</a>
  </nav>
</header>
<main>
  <article>
    <h2>Club de lectura de diciembre</h2>
    <p>Este mes leemos <em>Nada</em>, de Carmen Laforet.</p>
  </article>
</main>
<footer>
  <p>Calle Mayor, 1 · Abierto de lunes a viernes</p>
</footer></textarea></div>

| Etiqueta | Uso |
|---|---|
| `<header>` | cabecera de la página o de una sección |
| `<nav>` | bloque de enlaces de navegación |
| `<main>` | el contenido principal (solo uno por página) |
| `<article>` | una pieza que tiene sentido por sí sola (una noticia, una ficha) |
| `<aside>` | contenido complementario |
| `<footer>` | pie |

Un lector de pantalla puede saltar directamente al `<main>` o listar los enlaces del `<nav>`. Con `<div>` genéricos no podría.

<div class="nota" markdown="1">
**Los títulos son un índice.** Usa un solo `<h1>` y no te saltes niveles (de `<h2>` a `<h4>`). Muchas personas ciegas navegan saltando de título en título, igual que tú usas el índice de un libro.
</div>

## Tablas accesibles

Las tablas son para **datos**, no para maquetar. Una tabla accesible tiene un **título** (`<caption>`) y **celdas de cabecera** (`<th>`) que dicen qué es cada columna:

<div class="consola" data-lang="html" markdown="0"><textarea><style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #999; padding: 6px 10px; text-align: left; }
  caption { font-weight: bold; margin-bottom: 6px; }
</style>
<table>
  <caption>Préstamos de noviembre por género</caption>
  <tr><th scope="col">Género</th><th scope="col">Préstamos</th></tr>
  <tr><td>Novela</td><td>4</td></tr>
  <tr><td>Teatro</td><td>1</td></tr>
  <tr><td>Cuento</td><td>1</td></tr>
</table></textarea></div>

## Formularios con etiquetas

Cada campo de un formulario necesita un `<label>` asociado con `for` (que apunta al `id` del campo). Así, el lector de pantalla dice qué hay que escribir, y al pulsar en el texto se activa el campo:

<div class="consola" data-lang="html" markdown="0"><textarea><form>
  <p><label for="titulo">Título</label><br><input id="titulo" type="text"></p>
  <p><label for="tipo">Tipo de documento</label><br>
    <select id="tipo"><option>Libro</option><option>Revista</option><option>DVD</option></select></p>
  <p><button type="submit">Buscar en el catálogo</button></p>
</form></textarea></div>

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Estructura esta página con <code>header</code> (que contenga el <code>h1</code>), <code>main</code> (con el párrafo) y <code>footer</code> (con el pie).</p></div>

<div class="consola" data-lang="html" data-ejercicio markdown="0"><textarea><h1>Archivo Histórico</h1>
<p>Fondos documentales desde el siglo XV.</p>
<p>Contacto: archivo@ejemplo.es</p></textarea><textarea data-rol="solucion"><header>
  <h1>Archivo Histórico</h1>
</header>
<main>
  <p>Fondos documentales desde el siglo XV.</p>
</main>
<footer>
  <p>Contacto: archivo@ejemplo.es</p>
</footer></textarea><textarea data-rol="comprobar">[{"sel":"header h1","texto":"Archivo","msg":"El h1 está dentro de un header"},{"sel":"main p","texto":"siglo XV","msg":"El párrafo de los fondos está dentro de main"},{"sel":"footer","texto":"Contacto","msg":"El contacto está dentro de un footer"}]</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Haz accesible esta tabla: añade un <code>caption</code> que diga <em>Horario de apertura</em> y convierte las celdas de la primera fila en <code>th</code>.</p></div>

<div class="consola" data-lang="html" data-ejercicio markdown="0"><textarea><table>
  <tr><td>Día</td><td>Horario</td></tr>
  <tr><td>Lunes a viernes</td><td>9:00 a 20:00</td></tr>
  <tr><td>Sábados</td><td>10:00 a 14:00</td></tr>
</table></textarea><textarea data-rol="solucion"><table>
  <caption>Horario de apertura</caption>
  <tr><th scope="col">Día</th><th scope="col">Horario</th></tr>
  <tr><td>Lunes a viernes</td><td>9:00 a 20:00</td></tr>
  <tr><td>Sábados</td><td>10:00 a 14:00</td></tr>
</table></textarea><textarea data-rol="comprobar">[{"sel":"table caption","texto":"Horario de apertura","msg":"La tabla tiene un caption «Horario de apertura»"},{"sel":"th","min":2,"msg":"La primera fila tiene dos celdas th"},{"sel":"th","texto":"Día","msg":"«Día» es una celda de cabecera"},{"sel":"td","min":4,"msg":"Los datos siguen en celdas td"}]</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> Este formulario no es accesible. Añade un <code>label</code> con el texto <em>Número de socio</em> asociado al campo con <code>for</code> e <code>id</code> (usa <code>id="socio"</code>).</p></div>

<div class="consola" data-lang="html" data-ejercicio markdown="0"><textarea><form>
  <p>Número de socio</p>
  <input type="text">
  <button type="submit">Renovar préstamos</button>
</form></textarea><textarea data-rol="solucion"><form>
  <label for="socio">Número de socio</label>
  <input id="socio" type="text">
  <button type="submit">Renovar préstamos</button>
</form></textarea><textarea data-rol="comprobar">[{"sel":"label[for='socio']","texto":"socio","msg":"Hay un label con for=\"socio\" que dice «Número de socio»"},{"sel":"input#socio","msg":"El campo tiene id=\"socio\""}]</textarea></div>
