---
# ============================================================
#  PLANTILLA DE LECCIÓN
#  1. Copia este archivo a  _lecciones/<curso>/
#     ej.: _lecciones/sql/05-insert-update-delete.md
#  2. "curso" tiene que coincidir con el "codigo" del curso
#     (los cursos están en la carpeta _cursos).
#  3. "orden" decide la posición en el temario.
#  Para crear un curso nuevo, copia uno de _cursos/ y cambia
#  title, codigo, color, etc.
# ============================================================

title: "Título de la lección"
curso: sql
orden: 5
description: "Qué se aprende en esta lección, en una frase."
objetivos:
  - "Primer objetivo"
  - "Segundo objetivo"
---

Introducción: qué problema resuelve lo que vamos a ver.

## Explicación

Texto, tablas y ejemplos.

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT * FROM libros;</textarea></div>

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Enunciado del ejercicio.</p></div>

<div class="consola" data-lang="sql" markdown="0"><textarea>-- Escribe aquí tu consulta</textarea></div>

<div class="solucion" markdown="0"><details><summary>Ver solución</summary><div class="consola" data-lang="sql"><textarea>SELECT ...;</textarea></div></details></div>

<!--
Otros lenguajes: cambia data-lang por python, js, sparql, html, regex o xpath.
Mira el README para ver el formato de cada uno.
IMPORTANTE para las consolas:
- No dejes líneas en blanco dentro de <textarea>…</textarea>.
- La consulta va tal cual, sin comillas raras.
-->
