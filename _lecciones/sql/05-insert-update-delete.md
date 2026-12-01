---
title: "Añadir, cambiar y borrar registros"
curso: sql
orden: 5
description: "INSERT, UPDATE y DELETE: catalogar un libro nuevo, corregir un registro y dar de baja un ejemplar, sin romper nada."
objetivos:
  - "Añadir filas con INSERT INTO"
  - "Corregir datos con UPDATE … SET … WHERE"
  - "Borrar filas con DELETE … WHERE"
  - "Entender por qué el WHERE es imprescindible"
---

Hasta ahora solo has **consultado** la base de datos. En el día a día de una biblioteca también hay que **catalogar** libros nuevos, **corregir** errores y **dar de baja** ejemplares. Para eso hay tres instrucciones.

<div class="nota" markdown="1">
**Aquí no rompes nada.** Los cambios se hacen en una copia de la base de datos que vive en tu navegador. El botón **Reiniciar** la deja como al principio.
</div>

## INSERT: catalogar un libro nuevo

`INSERT INTO` añade una fila. Indicas la tabla, las columnas que vas a rellenar y sus valores en el mismo orden:

<div class="consola" data-lang="sql" markdown="0"><textarea>INSERT INTO libros (titulo, autor_id, anio, genero, ejemplares)
VALUES ('Luciérnagas', 8, 1993, 'Novela', 1);
SELECT * FROM libros WHERE autor_id = 8;</textarea></div>

No hemos dado `id`: como es la **clave primaria** de tipo entero, SQLite le asigna el siguiente número libre. Fíjate en que la consola ejecuta las dos instrucciones seguidas y enseña el resultado de la última, el `SELECT`, que sirve para comprobar el cambio.

Puedes añadir varias filas de golpe separándolas con comas: `VALUES (...), (...), (...);`

## UPDATE: corregir un registro

`UPDATE` cambia valores de filas que ya existen. Imagina que han llegado dos ejemplares más de *Rayuela*:

<div class="consola" data-lang="sql" markdown="0"><textarea>UPDATE libros
SET ejemplares = ejemplares + 2
WHERE titulo = 'Rayuela';
SELECT titulo, ejemplares FROM libros WHERE titulo = 'Rayuela';</textarea></div>

<div class="ojo" markdown="1">
**El WHERE es lo más importante.** Un `UPDATE` o un `DELETE` **sin WHERE** afecta a **todas las filas** de la tabla. Antes de modificar, haz un `SELECT` con el mismo `WHERE` para ver exactamente qué filas vas a tocar. Es la versión SQL de "mide dos veces, corta una".
</div>

## DELETE: dar de baja

`DELETE FROM` borra las filas que cumplen la condición. Vamos a dar de baja los préstamos ya devueltos de septiembre:

<div class="consola" data-lang="sql" markdown="0"><textarea>DELETE FROM prestamos
WHERE fecha_prestamo LIKE '2026-09-%'
  AND fecha_devolucion IS NOT NULL;
SELECT COUNT(*) AS prestamos_que_quedan FROM prestamos;</textarea></div>

En una base de datos real, antes de borrar se suele **archivar**: o se copian las filas a otra tabla, o se marca el registro como "baja" con un `UPDATE` en lugar de borrarlo. Así queda constancia, como en un **libro de registro**.

## Ejercicios

En estos ejercicios, termina siempre con el `SELECT` que ya viene escrito: es lo que se usa para comprobar si el cambio está bien.

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Cataloga <em>Marianela</em> de Benito Pérez Galdós (1878, Novela, 2 ejemplares). Galdós aún no está en <code>autores</code>: primero añádelo (con id 11, España, nacido en 1843) y luego el libro.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tus INSERT
SELECT a.nombre, l.titulo, l.anio FROM libros l JOIN autores a ON l.autor_id = a.id WHERE a.id = 11;</textarea><textarea data-rol="solucion">INSERT INTO autores (id, nombre, pais, nacimiento) VALUES (11, 'Benito Pérez Galdós', 'España', 1843);
INSERT INTO libros (titulo, autor_id, anio, genero, ejemplares) VALUES ('Marianela', 11, 1878, 'Novela', 2);
SELECT a.nombre, l.titulo, l.anio FROM libros l JOIN autores a ON l.autor_id = a.id WHERE a.id = 11;</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Se ha perdido un ejemplar de <em>Cien años de soledad</em>. Resta 1 a sus ejemplares.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu UPDATE
SELECT titulo, ejemplares FROM libros ORDER BY id;</textarea><textarea data-rol="solucion">UPDATE libros SET ejemplares = ejemplares - 1 WHERE titulo = 'Cien años de soledad';
SELECT titulo, ejemplares FROM libros ORDER BY id;</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> Irene Vílchez (socia 7) se ha dado de baja. Bórrala de <code>socios</code>.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu DELETE
SELECT id, nombre FROM socios ORDER BY id;</textarea><textarea data-rol="solucion">DELETE FROM socios WHERE id = 7;
SELECT id, nombre FROM socios ORDER BY id;</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 4 (reto).</strong> Hoy, 1 de diciembre de 2026, se han devuelto todos los préstamos pendientes. Pon <code>'2026-12-01'</code> como fecha de devolución en los que no la tienen, sin tocar los demás.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu UPDATE
SELECT id, fecha_devolucion FROM prestamos ORDER BY id;</textarea><textarea data-rol="solucion">UPDATE prestamos SET fecha_devolucion = '2026-12-01' WHERE fecha_devolucion IS NULL;
SELECT id, fecha_devolucion FROM prestamos ORDER BY id;</textarea></div>
