---
title: "Buscar en el catálogo con WHERE"
curso: sql
orden: 2
description: "Filtra registros como en una búsqueda avanzada: condiciones, operadores booleanos, truncamiento y campos vacíos."
objetivos:
  - "Filtrar filas con WHERE"
  - "Combinar condiciones con AND, OR y paréntesis"
  - "Buscar texto con LIKE (el truncamiento de toda la vida)"
  - "Encontrar campos vacíos con IS NULL"
---

`SELECT` decide **qué columnas** ves. `WHERE` decide **qué filas**. Es exactamente lo que hace la *búsqueda avanzada* de un catálogo cuando rellenas "Año: anterior a 1950" o "Materia: poesía".

## Una condición

`WHERE` va después de `FROM`:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT titulo, anio
FROM libros
WHERE genero = 'Poesía';</textarea></div>

Fíjate en dos cosas:

- El **texto** va entre comillas simples: `'Poesía'`. Tiene que coincidir exactamente, con tilde incluida.
- Los **números** van sin comillas.

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT titulo, anio
FROM libros
WHERE anio < 1900;</textarea></div>

## Operadores de comparación

| Operador | Significa | Ejemplo |
|---|---|---|
| `=` | igual a | `genero = 'Teatro'` |
| `<>` | distinto de | `genero <> 'Novela'` |
| `<` `>` | menor / mayor que | `anio > 1980` |
| `<=` `>=` | menor o igual / mayor o igual | `ejemplares >= 3` |
| `BETWEEN … AND …` | entre dos valores (incluidos) | `anio BETWEEN 1940 AND 1960` |
| `IN (…)` | está en una lista | `pais IN ('Chile', 'Perú')` |

## Varias condiciones: AND, OR y NOT

Son los **operadores booleanos** que ya conoces de las bases de datos documentales:

- `AND`: se tienen que cumplir **las dos** condiciones (restringe).
- `OR`: basta con que se cumpla **una** (amplía).
- `NOT`: excluye.

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT titulo, genero, anio
FROM libros
WHERE genero = 'Novela' AND anio > 1960;</textarea></div>

Cuando mezcles `AND` y `OR`, usa **paréntesis** para que quede claro qué va con qué, igual que en una ecuación de búsqueda:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT titulo, genero, anio
FROM libros
WHERE (genero = 'Cuento' OR genero = 'Poesía')
  AND anio < 1950;</textarea></div>

Prueba a quitar los paréntesis y compara el resultado.

## Buscar parte de un texto: LIKE

En los catálogos se usa el **truncamiento** (`biblioteca*`) para encontrar todas las palabras que empiezan igual. En SQL se hace con `LIKE` y dos comodines:

- `%`: cualquier cantidad de caracteres (incluso ninguno).
- `_`: exactamente un carácter.

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT titulo
FROM libros
WHERE titulo LIKE 'La %';</textarea></div>

| Patrón | Encuentra |
|---|---|
| `'La %'` | títulos que **empiezan** por "La " |
| `'%soledad'` | títulos que **terminan** en "soledad" |
| `'%casa%'` | títulos que **contienen** "casa" en cualquier parte |

<div class="ojo" markdown="1">
**Ojo con las tildes.** En SQLite, `LIKE` no distingue mayúsculas de minúsculas en letras sin tilde, pero `'%colera%'` **no** encuentra "cólera". En un catálogo real esto se resuelve normalizando el texto. Es un buen ejemplo de por qué el control de autoridades y la normalización importan.
</div>

## Campos vacíos: IS NULL

Cuando un campo no tiene valor, SQL lo marca como `NULL` ("nada"). En la tabla `prestamos`, un préstamo con `fecha_devolucion` en `NULL` es un libro **que todavía no se ha devuelto**.

`NULL` no se compara con `=`, sino con `IS NULL` o `IS NOT NULL`:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT *
FROM prestamos
WHERE fecha_devolucion IS NULL;</textarea></div>

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Saca el título y el año de las <strong>novelas</strong> publicadas <strong>antes de 1950</strong>.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT titulo, anio
FROM libros
WHERE genero = 'Novela' AND anio < 1950;</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Busca todos los libros que tengan la palabra <em>casa</em> en el título.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT titulo
FROM libros
WHERE titulo LIKE '%casa%';</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> Lista el nombre de los autores de <strong>Argentina o Chile</strong>. Intenta hacerlo de dos formas: con <code>OR</code> y con <code>IN</code>.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT nombre, pais
FROM autores
WHERE pais IN ('Argentina', 'Chile');
-- También vale: WHERE pais = 'Argentina' OR pais = 'Chile'</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 4.</strong> ¿Qué préstamos de <strong>noviembre de 2026</strong> siguen sin devolver? Pista: las fechas se guardan como texto <code>'AAAA-MM-DD'</code>, así que <code>LIKE '2026-11-%'</code> funciona.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT *
FROM prestamos
WHERE fecha_prestamo LIKE '2026-11-%'
  AND fecha_devolucion IS NULL;</textarea></div>
