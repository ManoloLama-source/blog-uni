---
title: "Ordenar, contar y agrupar"
curso: sql
orden: 3
description: "Saca estadísticas de la colección: los más recientes, cuántos ejemplares hay y cuántos libros tiene cada género."
objetivos:
  - "Ordenar resultados con ORDER BY y limitarlos con LIMIT"
  - "Quitar repetidos con DISTINCT"
  - "Contar y sumar con COUNT, SUM, MIN, MAX y AVG"
  - "Agrupar con GROUP BY y filtrar grupos con HAVING"
---

Hasta ahora has *buscado* registros. En esta lección vas a sacar **datos sobre la colección**, los que se piden en una memoria anual: cuántos ejemplares hay, qué género tiene más títulos, qué es lo más reciente…

## Ordenar: ORDER BY

`ORDER BY` va al final de la consulta. Por defecto ordena de menor a mayor (`ASC`). Con `DESC` ordena al revés:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT titulo, anio
FROM libros
ORDER BY anio DESC;</textarea></div>

Puedes ordenar por varias columnas. Primero se ordena por la primera y, cuando empatan, por la segunda:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT genero, titulo
FROM libros
ORDER BY genero, titulo;</textarea></div>

## Quedarte con los primeros: LIMIT

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT titulo, anio
FROM libros
ORDER BY anio
LIMIT 3;</textarea></div>

Ahí tienes los tres títulos más antiguos del fondo.

## Valores sin repetir: DISTINCT

¿Qué géneros hay en la colección? Sin `DISTINCT` saldría "Novela" once veces:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT DISTINCT genero
FROM libros;</textarea></div>

## Funciones de agregación

Resumen muchas filas en un solo valor:

| Función | Qué hace |
|---|---|
| `COUNT(*)` | cuenta filas |
| `SUM(columna)` | suma |
| `AVG(columna)` | media |
| `MIN(columna)` / `MAX(columna)` | el valor más pequeño / más grande |

Con `AS` le das un nombre legible a la columna del resultado:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT COUNT(*) AS titulos,
       SUM(ejemplares) AS ejemplares,
       MIN(anio) AS mas_antiguo,
       MAX(anio) AS mas_reciente
FROM libros;</textarea></div>

Fíjate en la diferencia entre **título** y **ejemplar**: la biblioteca tiene 18 obras distintas, pero de algunas tiene varias copias.

## Agrupar: GROUP BY

Aquí está la parte potente. `GROUP BY` junta las filas que tienen el mismo valor y aplica la función a cada grupo:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT genero, COUNT(*) AS titulos
FROM libros
GROUP BY genero
ORDER BY titulos DESC;</textarea></div>

En una sola línea tienes la distribución de la colección por géneros. Con otra columna sería la distribución por materias, por idioma o por año de adquisición.

## Filtrar grupos: HAVING

`WHERE` filtra **filas antes** de agrupar. `HAVING` filtra **grupos después** de agrupar:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT genero, SUM(ejemplares) AS ejemplares
FROM libros
GROUP BY genero
HAVING SUM(ejemplares) >= 5;</textarea></div>

<div class="nota" markdown="1">
**El orden importa.** Las partes de una consulta van siempre en este orden:
`SELECT` → `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `ORDER BY` → `LIMIT`.
</div>

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Muestra los <strong>5 libros más recientes</strong> del fondo, con su año.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT titulo, anio
FROM libros
ORDER BY anio DESC
LIMIT 5;</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> ¿Cuántos <strong>ejemplares</strong> de novela tiene la biblioteca en total?</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT SUM(ejemplares) AS ejemplares_novela
FROM libros
WHERE genero = 'Novela';</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> Cuenta cuántos autores hay de cada país y quédate solo con los países que tengan <strong>más de uno</strong>.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT pais, COUNT(*) AS autores
FROM autores
GROUP BY pais
HAVING COUNT(*) > 1;</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 4.</strong> Para la memoria anual: cuántos préstamos se hicieron <strong>cada mes</strong>. Pista: <code>substr(fecha_prestamo, 1, 7)</code> se queda con los 7 primeros caracteres de la fecha (<code>2026-09</code>).</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT substr(fecha_prestamo, 1, 7) AS mes,
       COUNT(*) AS prestamos
FROM prestamos
GROUP BY mes;</textarea></div>
