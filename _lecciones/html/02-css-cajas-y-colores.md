---
title: "CSS: colores, tipografía y cajas"
curso: html
orden: 2
description: "El modelo de caja, márgenes y rellenos, colores y fuentes, y cómo colocar fichas en filas con flexbox."
objetivos:
  - "Entender el modelo de caja: contenido, padding, border y margin"
  - "Usar colores, fuentes y tamaños"
  - "Seleccionar por etiqueta, clase e id"
  - "Colocar elementos en fila con display: flex"
---

En la primera lección viste que CSS decide el aspecto de una página. Ahora vamos a ver las piezas que se usan en el 90 % de los diseños.

## El modelo de caja

Para CSS, **todo elemento es una caja** con cuatro capas, de dentro a fuera:

1. **content**: el contenido (texto, imagen).
2. **padding**: el relleno, el espacio *dentro* del borde.
3. **border**: el borde.
4. **margin**: el margen, el espacio *fuera* del borde, que separa de otras cajas.

<div class="consola" data-lang="html" markdown="0"><textarea><style>
  .ficha {
    background: #fffdf7;
    border: 3px solid #1d2433;
    padding: 20px;
    margin: 24px;
    width: 220px;
  }
</style>
<div class="ficha">Cambia el padding y el margin y fíjate en qué espacio crece.</div></textarea></div>

## Colores y tipografía

Los colores se pueden escribir con nombre (`tomato`), en hexadecimal (`#c8382f`) o en `rgb(200, 56, 47)`. Las propiedades de texto más usadas son `font-family`, `font-size`, `font-weight`, `line-height` y `text-align`:

<div class="consola" data-lang="html" markdown="0"><textarea><style>
  body { font-family: Georgia, serif; }
  h1 { color: #c8382f; font-size: 32px; margin-bottom: 4px; }
  .autor { color: #6a7182; font-style: italic; }
  p { line-height: 1.6; max-width: 40ch; }
</style>
<h1>Nada</h1>
<p class="autor">Carmen Laforet, 1945</p>
<p>Andrea llega a Barcelona para estudiar en la universidad y se instala en la casa de su familia, en la calle de Aribau.</p></textarea></div>

`max-width: 40ch` limita las líneas a unos 40 caracteres: las líneas cortas se leen mejor.

## Selectores: etiqueta, clase e id

| Selector | Afecta a | Ejemplo |
|---|---|---|
| `p` | todos los `<p>` | `p { color: gray; }` |
| `.autor` | todo lo que tenga `class="autor"` | `.autor { font-style: italic; }` |
| `#principal` | el elemento con `id="principal"` (solo uno) | `#principal { width: 600px; }` |
| `ul li` | los `li` que están dentro de un `ul` | `ul li { margin: 4px; }` |

## Flexbox: fichas en fila

`display: flex` coloca los hijos de un elemento **uno al lado del otro**. Con `gap` separas las cajas y con `flex-wrap: wrap` pasan a la línea siguiente si no caben:

<div class="consola" data-lang="html" markdown="0"><textarea><style>
  .estante { display: flex; flex-wrap: wrap; gap: 12px; }
  .libro { width: 110px; padding: 14px; border-radius: 6px; color: white; font-weight: bold; }
  .rojo { background: #c8382f; }
  .azul { background: #2f6fd3; }
  .verde { background: #1f9d6b; }
</style>
<div class="estante">
  <div class="libro rojo">Nada</div>
  <div class="libro azul">Rayuela</div>
  <div class="libro verde">Ficciones</div>
  <div class="libro rojo">Bestiario</div>
</div></textarea></div>

Un elemento puede tener **varias clases** separadas por espacios (`class="libro rojo"`).

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Dale a la caja <code>.aviso</code> un fondo <code>#fff1c7</code>, un borde de <code>2px solid</code> color <code>#d9a21b</code> y un relleno (padding) de <code>16px</code>.</p></div>

<div class="consola" data-lang="html" data-ejercicio markdown="0"><textarea><style>
  .aviso {
    /* Escribe aquí tus reglas */
  }
</style>
<div class="aviso">La biblioteca cierra el 24 de diciembre por la tarde.</div></textarea><textarea data-rol="solucion"><style>
  .aviso {
    background: #fff1c7;
    border: 2px solid #d9a21b;
    padding: 16px;
  }
</style>
<div class="aviso">La biblioteca cierra el 24 de diciembre por la tarde.</div></textarea><textarea data-rol="comprobar">[{"sel":".aviso","css":"background-color","valor":"rgb(255, 241, 199)","msg":"El fondo es #fff1c7"},{"sel":".aviso","css":"border-top-width","valor":"2px","msg":"El borde mide 2px"},{"sel":".aviso","css":"border-top-color","valor":"rgb(217, 162, 27)","msg":"El borde es de color #d9a21b"},{"sel":".aviso","css":"padding-left","valor":"16px","msg":"El relleno es de 16px"}]</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Haz que las tres fichas se coloquen <strong>en fila</strong> con flexbox y una separación (<code>gap</code>) de <code>20px</code>.</p></div>

<div class="consola" data-lang="html" data-ejercicio markdown="0"><textarea><style>
  .fila { }
  .ficha { border: 2px solid #1d2433; padding: 10px; width: 120px; }
</style>
<div class="fila">
  <div class="ficha">Nada</div>
  <div class="ficha">Rayuela</div>
  <div class="ficha">El Aleph</div>
</div></textarea><textarea data-rol="solucion"><style>
  .fila { display: flex; gap: 20px; }
  .ficha { border: 2px solid #1d2433; padding: 10px; width: 120px; }
</style>
<div class="fila">
  <div class="ficha">Nada</div>
  <div class="ficha">Rayuela</div>
  <div class="ficha">El Aleph</div>
</div></textarea><textarea data-rol="comprobar">[{"sel":".fila","css":"display","valor":"flex","msg":"El contenedor .fila usa display: flex"},{"sel":".fila","css":"column-gap","valor":"20px","msg":"La separación (gap) es de 20px"},{"sel":".ficha","min":3,"msg":"Siguen estando las tres fichas"}]</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> Usando el selector de <strong>id</strong>, pon el título <code>#portada</code> en color <code>navy</code> y centrado (<code>text-align: center</code>).</p></div>

<div class="consola" data-lang="html" data-ejercicio markdown="0"><textarea><style>
  /* Escribe aquí tu regla con el selector de id */
</style>
<h1 id="portada">Biblioteca Municipal</h1>
<p>Novedades de diciembre</p></textarea><textarea data-rol="solucion"><style>
  #portada { color: navy; text-align: center; }
</style>
<h1 id="portada">Biblioteca Municipal</h1>
<p>Novedades de diciembre</p></textarea><textarea data-rol="comprobar">[{"sel":"#portada","css":"color","valor":"rgb(0, 0, 128)","msg":"El título es de color navy"},{"sel":"#portada","css":"text-align","valor":"center","msg":"El título está centrado"},{"sel":"p","css":"text-align","valor":"start","msg":"El párrafo no se ha centrado (la regla solo afecta al título)"}]</textarea></div>
