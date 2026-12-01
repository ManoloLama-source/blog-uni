---
title: "De JSON a citas bibliográficas y CSV"
curso: javascript
orden: 3
description: "Genera referencias bibliográficas automáticamente, exporta los datos a CSV y crea tu propio JSON: el día a día de quien migra catálogos."
objetivos:
  - "Construir textos con plantillas (template literals)"
  - "Escribir funciones que formateen registros"
  - "Convertir una lista de objetos a CSV"
  - "Crear y transformar JSON con JSON.stringify"
---

Una tarea muy habitual al trabajar con datos bibliográficos es **cambiar de formato**: de JSON a una lista de referencias, de una base de datos a un CSV para una hoja de cálculo, de un formato a otro en una migración. Vamos a hacerlo con JavaScript.

## Funciones que formatean

Una función recibe un registro y devuelve un texto. Las **plantillas** (entre comillas invertidas) hacen que se lea casi como el resultado final:

<div class="consola" data-lang="js" markdown="0"><textarea>function referencia(l) {
  const [nombre, ...apellidos] = l.autor.split(" ");
  return `${apellidos.join(" ")}, ${nombre} (${l.anio}). ${l.titulo}.`;
}
const libros = await (await fetch(DATOS + "libros.json")).json();
for (const l of libros.slice(0, 4)) console.log(referencia(l));</textarea></div>

`const [nombre, ...apellidos] = …` es una **desestructuración**: guarda el primer elemento en `nombre` y el resto en `apellidos`. Es el mismo truco que en Python con `partes[0]` y `partes[1:]`, y tiene el mismo problema con los nombres compuestos.

## Exportar a CSV

Un CSV es texto: una línea por registro y los campos separados por comas. Si un campo puede contener comas, va **entre comillas**:

<div class="consola" data-lang="js" markdown="0"><textarea>const libros = await (await fetch(DATOS + "libros.json")).json();
const campos = ["titulo", "autor", "anio"];
const filas = libros.slice(0, 5).map(l => campos.map(c => `"${l[c]}"`).join(","));
console.log([campos.join(","), ...filas].join("\n"));</textarea></div>

`l[c]` accede al campo cuyo nombre está **en la variable** `c`. Es lo que permite recorrer los campos en un bucle.

## Crear tu propio JSON

`JSON.stringify` convierte objetos de JavaScript en texto JSON. El tercer argumento indica la sangría:

<div class="consola" data-lang="js" markdown="0"><textarea>const libros = await (await fetch(DATOS + "libros.json")).json();
const resumen = {
  biblioteca: "Biblioteca Municipal",
  generado: "2026-12-01",
  total: libros.length,
  generos: [...new Set(libros.map(l => l.genero))]
};
console.log(JSON.stringify(resumen, null, 2));</textarea></div>

`new Set(…)` crea un **conjunto**: una colección sin repetidos. Con `[...]` se vuelve a convertir en array.

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Muestra cada libro de <strong>teatro</strong> en el formato <code>Título — Autor (año)</code>, uno por línea.</p></div>

<div class="consola" data-lang="js" data-ejercicio markdown="0"><textarea>const libros = await (await fetch(DATOS + "libros.json")).json();
// Escribe aquí tu código</textarea><textarea data-rol="solucion">const libros = await (await fetch(DATOS + "libros.json")).json();
for (const l of libros.filter(l => l.genero === "Teatro")) {
  console.log(`${l.titulo} — ${l.autor} (${l.anio})`);
}</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Genera un CSV con la cabecera <code>titulo;ejemplares</code> (separado por <strong>punto y coma</strong>, como lo abre Excel en español) y una línea por cada libro de <strong>poesía</strong>. Sin comillas.</p></div>

<div class="consola" data-lang="js" data-ejercicio markdown="0"><textarea>const libros = await (await fetch(DATOS + "libros.json")).json();
// Escribe aquí tu código</textarea><textarea data-rol="solucion">const libros = await (await fetch(DATOS + "libros.json")).json();
console.log("titulo;ejemplares");
for (const l of libros.filter(l => l.genero === "Poesía")) {
  console.log(`${l.titulo};${l.ejemplares}`);
}</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3 (reto).</strong> Muestra con <code>console.log</code> la lista de <strong>países sin repetir</strong>, ordenada alfabéticamente. Pista: <code>new Set</code> y <code>sort</code>.</p></div>

<div class="consola" data-lang="js" data-ejercicio markdown="0"><textarea>const libros = await (await fetch(DATOS + "libros.json")).json();
// Escribe aquí tu código</textarea><textarea data-rol="solucion">const libros = await (await fetch(DATOS + "libros.json")).json();
const paises = [...new Set(libros.map(l => l.pais))].sort((a, b) => a.localeCompare(b, "es"));
console.log(paises);</textarea></div>
