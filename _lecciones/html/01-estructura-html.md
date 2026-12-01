---
title: "Etiquetas, estructura y un poco de estilo"
curso: html
orden: 1
description: "Títulos, párrafos, listas, enlaces e imágenes. Construye la ficha web de un libro y dale estilo con tus primeras reglas CSS."
objetivos:
  - "Entender qué es una etiqueta HTML y para qué sirve"
  - "Usar títulos, párrafos, listas, enlaces e imágenes"
  - "Escribir textos alternativos para las imágenes"
  - "Cambiar el aspecto de una página con CSS"
---

Toda página web es un archivo de texto con **etiquetas** que dicen qué es cada cosa: esto es un título, esto es un párrafo, esto es un enlace. El navegador lee esas etiquetas y lo dibuja. Igual que en una ficha catalográfica cada dato va en su zona, en HTML cada contenido va en su etiqueta.

## Tu primera página

Cambia el texto de la izquierda y mira cómo se actualiza la vista previa:

<div class="consola" data-lang="html" markdown="0"><textarea><h1>Biblioteca Municipal</h1>
<p>Abierta de lunes a viernes, de <strong>9:00 a 20:00</strong>.</p>
<p>Este mes recomendamos <em>Nada</em>, de Carmen Laforet.</p></textarea></div>

- `<h1>` es el **título principal** de la página. Hay seis niveles, de `<h1>` a `<h6>`.
- `<p>` es un **párrafo**.
- `<strong>` marca algo **importante** y `<em>` le da **énfasis**.

Casi todas las etiquetas se **abren** (`<p>`) y se **cierran** (`</p>`), como en XML.

## Listas, enlaces e imágenes

<div class="consola" data-lang="html" markdown="0"><textarea><h2>Novedades</h2>
<ul>
  <li>Rayuela, de Julio Cortázar</li>
  <li>Ficciones, de Jorge Luis Borges</li>
</ul>
<h2>Cómo hacerse socio</h2>
<ol>
  <li>Trae tu DNI.</li>
  <li>Rellena la solicitud.</li>
  <li>¡Ya puedes llevarte libros!</li>
</ol>
<p>Más información en <a href="https://www.wikidata.org/wiki/Q41408">la ficha de Lorca en Wikidata</a>.</p>
<img src="{{ '/assets/img/estanteria.svg' | relative_url }}" alt="Dibujo de una estantería con libros de colores" width="240"></textarea></div>

- `<ul>` es una lista **sin orden** (con viñetas) y `<ol>` una lista **ordenada** (numerada). Cada elemento va en un `<li>`.
- `<a href="…">` es un **enlace**. Lo que va en `href` es la dirección.
- `<img>` muestra una **imagen**. No tiene cierre. El atributo `alt` es el **texto alternativo**.

<div class="ojo" markdown="1">
**El texto alternativo no es opcional.** Es lo que leen los lectores de pantalla que usan las personas ciegas, y lo que se muestra si la imagen no carga. Escribirlo es, en el fondo, **describir un documento**: un trabajo de documentalista. Describe lo que aporta la imagen, no "imagen1.jpg".
</div>

## Etiquetas con significado

HTML tiene etiquetas que dicen **qué papel** cumple cada parte de la página: `<header>` (cabecera), `<nav>` (menú), `<main>` (contenido principal), `<article>` (una pieza independiente, como una noticia o una ficha) y `<footer>` (pie). No cambian el aspecto, pero ayudan a los buscadores y a los lectores de pantalla a entender la página. Es el mismo principio que los **metadatos**.

## Un poco de CSS

**CSS** decide cómo se ve cada etiqueta. Una regla CSS tiene un **selector** (a qué afecta) y unas **declaraciones** (`propiedad: valor;`):

<div class="consola" data-lang="html" markdown="0"><textarea><style>
  article {
    border: 2px solid #1d2433;
    border-radius: 8px;
    padding: 16px;
    max-width: 320px;
    background: #fffdf7;
  }
  h2 { color: #c8382f; margin-top: 0; }
  .signatura { font-family: monospace; color: #666; }
</style>
<article>
  <h2>Nada</h2>
  <p>Carmen Laforet · 1945 · Novela</p>
  <p class="signatura">N LAF nad</p>
</article></textarea></div>

`.signatura` es un selector de **clase**: afecta a todo lo que tenga `class="signatura"`. Prueba a cambiar los colores (puedes usar nombres en inglés como `navy` o `tomato`) o el `border-radius`.

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Crea la ficha de <em>Rayuela</em>: un título <code>h1</code>, un párrafo con autor y año, y una lista con tres materias (<em>Novela argentina</em>, <em>Literatura experimental</em>, <em>París</em>).</p></div>

<div class="consola" data-lang="html" data-ejercicio markdown="0"><textarea><!-- Escribe aquí tu HTML --></textarea><textarea data-rol="solucion"><h1>Rayuela</h1>
<p>Julio Cortázar · 1963</p>
<h2>Materias</h2>
<ul>
  <li>Novela argentina</li>
  <li>Literatura experimental</li>
  <li>París</li>
</ul></textarea><textarea data-rol="comprobar">[{"sel": "h1", "texto": "Rayuela", "msg": "Hay un título h1 con «Rayuela»"}, {"sel": "p", "texto": "Cortázar", "msg": "Un párrafo con el autor, Julio Cortázar"}, {"sel": "p", "texto": "1963", "msg": "El año 1963 aparece en un párrafo"}, {"sel": "ul li", "min": 3, "msg": "Una lista ul con al menos 3 elementos li"}, {"sel": "li", "texto": "París", "msg": "La materia «París» está en la lista"}]</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Añade CSS a la ficha (ya está escrita, solo falta el estilo): que el título sea de color <code>navy</code>, que la lista tenga fondo <code>#f4efe3</code> y que todo use la fuente <code>Georgia, serif</code>.</p></div>

<div class="consola" data-lang="html" data-ejercicio markdown="0"><textarea><style>
  /* Escribe aquí tus reglas CSS */
</style>
<h1>Rayuela</h1>
<p>Julio Cortázar · 1963</p>
<ul>
  <li>Novela argentina</li>
  <li>Literatura experimental</li>
  <li>París</li>
</ul></textarea><textarea data-rol="solucion"><style>
  body { font-family: Georgia, serif; }
  h1 { color: navy; }
  ul { background: #f4efe3; padding: 12px 30px; }
</style>
<h1>Rayuela</h1>
<p>Julio Cortázar · 1963</p>
<ul>
  <li>Novela argentina</li>
  <li>Literatura experimental</li>
  <li>París</li>
</ul></textarea><textarea data-rol="comprobar">[{"sel": "h1", "css": "color", "valor": "rgb(0, 0, 128)", "msg": "El título h1 es de color navy"}, {"sel": "ul", "css": "background-color", "valor": "rgb(244, 239, 227)", "msg": "La lista tiene el fondo #f4efe3"}, {"sel": "h1", "css": "font-family", "contiene": "georgia", "msg": "El texto usa la fuente Georgia"}, {"sel": "ul li", "min": 3, "msg": "Sigue estando la lista con las materias"}]</textarea></div>
