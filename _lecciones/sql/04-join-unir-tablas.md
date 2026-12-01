---
title: "JOIN: unir libros, autores y préstamos"
curso: sql
orden: 4
description: "Cruza tablas para responder preguntas de verdad: quién tiene qué libro, qué obras nunca se han prestado y cuáles son las más leídas."
objetivos:
  - "Unir dos tablas con INNER JOIN"
  - "Usar alias para escribir menos"
  - "Unir tres tablas en la misma consulta"
  - "Encontrar lo que falta con LEFT JOIN"
---

Si miras la tabla `libros`, en lugar del nombre del autor hay un número (`autor_id`). Es lo que vimos en la primera lección: el autor está en su propia tabla, como en un **registro de autoridades**. Para ver el título junto al nombre del autor hay que **unir** las dos tablas. Eso es un `JOIN`.

## INNER JOIN

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT libros.titulo, autores.nombre
FROM libros
JOIN autores ON libros.autor_id = autores.id;</textarea></div>

Léelo así: "dame el título del libro y el nombre del autor, **uniendo** cada libro con el autor **cuyo** `id` coincide con el `autor_id` del libro".

- `JOIN` (o `INNER JOIN`, que es lo mismo) indica qué tabla añades.
- `ON` dice **por qué columnas** se relacionan.
- Como las dos tablas tienen una columna `id`, se escribe `tabla.columna` para no confundirlas.

## Alias: escribir menos

Puedes dar un nombre corto a cada tabla justo después de nombrarla:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT l.titulo, a.nombre, a.pais
FROM libros l
JOIN autores a ON l.autor_id = a.id
WHERE a.pais = 'Argentina';</textarea></div>

Todo lo que ya sabes (`WHERE`, `ORDER BY`, `GROUP BY`…) funciona igual después del `JOIN`.

## Tres tablas a la vez

La tabla `prestamos` solo tiene números: qué libro (`libro_id`) y qué socio (`socio_id`). Para un listado legible hay que unir tres tablas:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT p.fecha_prestamo, s.nombre AS socio, l.titulo
FROM prestamos p
JOIN socios s ON p.socio_id = s.id
JOIN libros l ON p.libro_id = l.id
ORDER BY p.fecha_prestamo;</textarea></div>

Esto es, más o menos, lo que hace un programa de gestión de bibliotecas cada vez que imprime el historial de préstamos.

## LEFT JOIN: encontrar lo que falta

`INNER JOIN` solo muestra las filas que tienen pareja en las dos tablas. ¿Y si quieres los libros que **nunca** se han prestado? Esos libros no tienen ninguna fila en `prestamos`, así que un `JOIN` normal los deja fuera.

`LEFT JOIN` conserva **todas** las filas de la tabla de la izquierda. Si no hay pareja, rellena con `NULL`:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT l.titulo, p.fecha_prestamo
FROM libros l
LEFT JOIN prestamos p ON p.libro_id = l.id
ORDER BY p.fecha_prestamo;</textarea></div>

Los que tienen `NULL` en la fecha nunca han salido de la biblioteca. Para quedarte solo con ellos:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT l.titulo
FROM libros l
LEFT JOIN prestamos p ON p.libro_id = l.id
WHERE p.id IS NULL;</textarea></div>

Es una consulta muy útil para un **expurgo** o para decidir qué títulos conviene promocionar.

## JOIN + GROUP BY = estadísticas de uso

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT l.titulo, COUNT(*) AS veces_prestado
FROM prestamos p
JOIN libros l ON p.libro_id = l.id
GROUP BY l.titulo
ORDER BY veces_prestado DESC
LIMIT 5;</textarea></div>

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Lista el título, el año y el nombre del autor de todos los libros de <strong>autores españoles</strong>, del más antiguo al más reciente (y, si coinciden en año, por título).</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT l.titulo, l.anio, a.nombre
FROM libros l
JOIN autores a ON l.autor_id = a.id
WHERE a.pais = 'España'
ORDER BY l.anio, l.titulo;</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Hay que llamar a quien tenga libros <strong>sin devolver</strong>. Saca el nombre del socio, el título y la fecha del préstamo.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT s.nombre AS socio, l.titulo, p.fecha_prestamo
FROM prestamos p
JOIN socios s ON p.socio_id = s.id
JOIN libros l ON p.libro_id = l.id
WHERE p.fecha_devolucion IS NULL;</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> ¿Cuántos préstamos ha hecho <strong>cada socio</strong>? Que salgan también los socios con cero préstamos.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT s.nombre, COUNT(p.id) AS prestamos
FROM socios s
LEFT JOIN prestamos p ON p.socio_id = s.id
GROUP BY s.id, s.nombre;
-- COUNT(p.id) no cuenta los NULL, por eso da 0 a quien no tiene préstamos</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 4 (reto).</strong> ¿Qué <strong>autor</strong> es el más prestado? Une las tres tablas que hagan falta y agrupa por autor.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT a.nombre, COUNT(*) AS prestamos
FROM prestamos p
JOIN libros l ON p.libro_id = l.id
JOIN autores a ON l.autor_id = a.id
GROUP BY a.nombre;</textarea></div>

## ¿Y ahora qué?

Ya sabes **consultar**: buscar, filtrar, ordenar, contar y cruzar tablas. Con esto se resuelven la mayoría de los informes de una biblioteca. En las próximas lecciones veremos cómo **modificar** los datos (`INSERT`, `UPDATE`, `DELETE`) y cómo **diseñar** tus propias tablas.
