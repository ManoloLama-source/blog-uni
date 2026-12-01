---
title: "JSON: leer, filtrar y pedir datos a una API"
curso: javascript
orden: 1
description: "Qué es JSON, cómo se recorre una lista de registros con JavaScript y cómo preguntar en directo a la API de Wikidata."
objetivos:
  - "Leer la estructura de un JSON: objetos, listas y valores"
  - "Recorrer y filtrar una lista de registros"
  - "Cargar datos con fetch()"
  - "Consultar una API pública desde el navegador"
---

Cuando una web, un catálogo o un portal de datos abiertos te ofrece una **API**, casi siempre te responde en **JSON** (*JavaScript Object Notation*). Es un formato de texto muy sencillo, y saber leerlo te abre las puertas de miles de fuentes de datos.

## Cómo es un JSON

```json
{
  "titulo": "Nada",
  "autor": "Carmen Laforet",
  "anio": 1945,
  "disponible": true,
  "materias": ["Novela española", "Posguerra", "Barcelona"]
}
```

- Entre llaves `{ }` va un **objeto**: pares `"campo": valor`, como una ficha (en Python lo llamamos *diccionario*).
- Entre corchetes `[ ]` va una **lista** de valores.
- Los valores pueden ser texto (entre comillas dobles), números, `true`/`false`, `null`, otros objetos u otras listas.

Lo más habitual es una **lista de objetos**: una tabla de registros.

## Tu primer código

Para ver algo usa `console.log()`:

<div class="consola" data-lang="js" markdown="0"><textarea>const libro = {
  titulo: "Nada",
  autor: "Carmen Laforet",
  anio: 1945,
  materias: ["Novela española", "Posguerra", "Barcelona"]
};
console.log(libro.titulo, "-", libro.autor);
console.log("Primera materia:", libro.materias[0]);
console.log(`Publicado hace ${2026 - libro.anio} años`);</textarea></div>

- `const` crea una variable que no va a cambiar (`let`, una que sí).
- Con el punto (`libro.titulo`) accedes a un campo.
- Las comillas invertidas `` ` `` permiten meter valores con `${ }`, como las f-strings de Python.

## Cargar un archivo JSON con fetch()

`fetch()` pide un archivo o una dirección web. Como la respuesta tarda, se escribe `await` delante para esperarla. La variable `DATOS` apunta a la carpeta de datos del blog:

<div class="consola" data-lang="js" markdown="0"><textarea>const respuesta = await fetch(DATOS + "libros.json");
const libros = await respuesta.json();
console.log("Registros:", libros.length);
console.log(libros[0]);</textarea></div>

## Recorrer y filtrar

<div class="consola" data-lang="js" markdown="0"><textarea>const libros = await (await fetch(DATOS + "libros.json")).json();
// 1. Recorrer con un bucle
for (const l of libros.slice(0, 3)) {
  console.log(`${l.titulo} (${l.anio})`);
}
// 2. Filtrar: quedarse con los que cumplen una condición
const antiguos = libros.filter(l => l.anio < 1950);
console.log(antiguos.length, "libros anteriores a 1950");
// 3. Mostrar como tabla
console.table(antiguos.map(l => ({ titulo: l.titulo, autor: l.autor, anio: l.anio })));</textarea></div>

`l => l.anio < 1950` es una **función flecha**: "para cada libro `l`, ¿su año es menor que 1950?". `filter` se queda con los que responden que sí, y `map` transforma cada elemento (aquí, para quedarse solo con tres campos).

## Pedir datos en directo a una API

La API de Wikidata permite buscar entidades por su nombre. Mira cómo se construye la dirección con **parámetros** (lo que va detrás de `?`, separado por `&`):

<div class="consola" data-lang="js" markdown="0"><textarea>const busqueda = "Laforet";
const url = "https://www.wikidata.org/w/api.php" +
  "?action=wbsearchentities&format=json&language=es&uselang=es&origin=*" +
  "&search=" + encodeURIComponent(busqueda);
const datos = await (await fetch(url)).json();
console.table(datos.search.map(r => ({ id: r.id, nombre: r.label, descripcion: r.description })));</textarea></div>

El parámetro `origin=*` le dice a Wikidata que la petición viene de un navegador, y sin él la respuesta se bloquea. Cambia `"Laforet"` por otro autor y vuelve a ejecutar. Los `id` que empiezan por **Q** son los mismos que usamos en el curso de SPARQL.

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Carga <code>libros.json</code> y muestra en una tabla solo las <strong>novelas</strong>, con título y año.</p></div>

<div class="consola" data-lang="js" data-ejercicio markdown="0"><textarea>// Escribe aquí tu código</textarea><textarea data-rol="solucion">const libros = await (await fetch(DATOS + "libros.json")).json();
const novelas = libros.filter(l => l.genero === "Novela");
console.table(novelas.map(l => ({ titulo: l.titulo, anio: l.anio })));</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Cuenta cuántos títulos hay de cada <strong>género</strong>. Pista: crea un objeto vacío <code>const cuenta = {}</code> y ve sumando: <code>cuenta[g] = (cuenta[g] || 0) + 1</code>.</p></div>

<div class="consola" data-lang="js" data-ejercicio markdown="0"><textarea>// Escribe aquí tu código</textarea><textarea data-rol="solucion">const libros = await (await fetch(DATOS + "libros.json")).json();
const cuenta = {};
for (const l of libros) {
  cuenta[l.genero] = (cuenta[l.genero] || 0) + 1;
}
console.log(cuenta);</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> Usa la API de Wikidata para buscar <strong>"Biblioteca Nacional"</strong> y muestra solo los resultados cuya descripción contenga la palabra <em>biblioteca</em>. Pista: <code>(r.description || "").toLowerCase().includes("biblioteca")</code>.</p></div>

<div class="consola" data-lang="js" data-ejercicio markdown="0"><textarea>// Escribe aquí tu código</textarea><textarea data-rol="solucion">const url = "https://www.wikidata.org/w/api.php" +
  "?action=wbsearchentities&format=json&language=es&uselang=es&origin=*&limit=20" +
  "&search=" + encodeURIComponent("Biblioteca Nacional");
const datos = await (await fetch(url)).json();
const bibliotecas = datos.search.filter(r => (r.description || "").toLowerCase().includes("biblioteca"));
console.table(bibliotecas.map(r => ({ id: r.id, nombre: r.label, descripcion: r.description })));</textarea></div>
