---
title: "Arrays a fondo: ordenar, buscar y resumir"
curso: javascript
orden: 2
description: "sort, find, some, every, map y reduce: las herramientas para trabajar con listas de registros sin escribir bucles a mano."
objetivos:
  - "Ordenar con sort() por números y por texto"
  - "Buscar con find() y comprobar con some() y every()"
  - "Transformar con map() y unir con join()"
  - "Resumir con reduce()"
---

En la lección anterior usaste `filter` y `map`. Los arrays de JavaScript traen más **métodos** que ahorran muchísimos bucles. Todas las consolas de esta lección cargan antes `libros.json`.

## Ordenar: sort()

`sort()` necesita una **función de comparación** que diga cuál va antes. Para números, se restan:

<div class="consola" data-lang="js" markdown="0"><textarea>const libros = await (await fetch(DATOS + "libros.json")).json();
const porAnio = [...libros].sort((a, b) => a.anio - b.anio);
console.log(porAnio.slice(0, 3).map(l => `${l.anio} ${l.titulo}`).join("\n"));</textarea></div>

Para texto, se usa `localeCompare`, que además ordena bien las tildes y la ñ según el idioma:

<div class="consola" data-lang="js" markdown="0"><textarea>const libros = await (await fetch(DATOS + "libros.json")).json();
const alfabetico = [...libros].sort((a, b) => a.titulo.localeCompare(b.titulo, "es"));
console.log(alfabetico.map(l => l.titulo).join("\n"));</textarea></div>

`[...libros]` hace una **copia** de la lista. Es buena costumbre, porque `sort()` modifica el array original.

## Buscar: find(), some() y every()

<div class="consola" data-lang="js" markdown="0"><textarea>const libros = await (await fetch(DATOS + "libros.json")).json();
const rayuela = libros.find(l => l.titulo === "Rayuela");
console.log(rayuela);
console.log("¿Hay algo de Perú?", libros.some(l => l.pais === "Perú"));
console.log("¿Todos tienen al menos 1 ejemplar?", libros.every(l => l.ejemplares >= 1));</textarea></div>

- `find` devuelve el **primer** elemento que cumple la condición (o `undefined`).
- `some` responde si **alguno** la cumple.
- `every` responde si **todos** la cumplen.

## Resumir: reduce()

`reduce` recorre la lista **acumulando** un resultado. Recibe una función `(acumulado, elemento) => nuevoAcumulado` y el valor inicial:

<div class="consola" data-lang="js" markdown="0"><textarea>const libros = await (await fetch(DATOS + "libros.json")).json();
const totalEjemplares = libros.reduce((suma, l) => suma + l.ejemplares, 0);
console.log("Ejemplares:", totalEjemplares);
const porGenero = libros.reduce((acc, l) => {
  acc[l.genero] = (acc[l.genero] || 0) + 1;
  return acc;
}, {});
console.log(porGenero);</textarea></div>

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Muestra los títulos ordenados <strong>de más a menos ejemplares</strong>, uno por línea (si hay empate, el orden entre ellos da igual).</p></div>

<div class="consola" data-lang="js" data-ejercicio markdown="0"><textarea>const libros = await (await fetch(DATOS + "libros.json")).json();
// Escribe aquí tu código</textarea><textarea data-rol="solucion">const libros = await (await fetch(DATOS + "libros.json")).json();
const ordenados = [...libros].sort((a, b) => b.ejemplares - a.ejemplares);
for (const l of ordenados) console.log(l.titulo);</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Usa <code>find</code> para mostrar el <strong>autor</strong> del libro titulado <em>Bestiario</em>.</p></div>

<div class="consola" data-lang="js" data-ejercicio markdown="0"><textarea>const libros = await (await fetch(DATOS + "libros.json")).json();
// Escribe aquí tu código</textarea><textarea data-rol="solucion">const libros = await (await fetch(DATOS + "libros.json")).json();
console.log(libros.find(l => l.titulo === "Bestiario").autor);</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3 (reto).</strong> Con <code>reduce</code>, calcula cuántos <strong>ejemplares</strong> hay de cada país y muéstralo con <code>console.log</code> (un objeto <code>{ España: …, Colombia: … }</code>).</p></div>

<div class="consola" data-lang="js" data-ejercicio markdown="0"><textarea>const libros = await (await fetch(DATOS + "libros.json")).json();
// Escribe aquí tu código</textarea><textarea data-rol="solucion">const libros = await (await fetch(DATOS + "libros.json")).json();
const porPais = libros.reduce((acc, l) => {
  acc[l.pais] = (acc[l.pais] || 0) + l.ejemplares;
  return acc;
}, {});
console.log(porPais);</textarea></div>
