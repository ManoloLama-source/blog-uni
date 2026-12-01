---
title: "XPath avanzado: posiciones, ejes y funciones de texto"
curso: xml
orden: 3
description: "Muévete por el árbol en todas las direcciones, quédate con el primero o el último y filtra por cómo empieza o cuánto mide un texto."
objetivos:
  - "Seleccionar por posición con [1], last() y position()"
  - "Subir al padre con .. y moverte entre hermanos"
  - "Usar funciones de texto: contains, starts-with, string-length, normalize-space"
  - "Negar condiciones con not()"
---

Con `/`, `//` y los predicados ya puedes sacar casi todo. En esta lección vemos las herramientas que hacen falta para los casos difíciles, los que aparecen al transformar registros reales con XSLT o al depurar una exportación.

## Posiciones

<div class="consola" data-lang="xpath" data-xml="registros.xml" markdown="0"><textarea data-rol="consulta">//registro[last()]/titulo</textarea></div>

| Expresión | Selecciona |
|---|---|
| `//registro[1]` | el primero |
| `//registro[last()]` | el último |
| `//registro[position() <= 3]` | los tres primeros |
| `//registro[position() > last() - 2]` | los dos últimos |

## Ejes: moverse por el árbol

Hasta ahora siempre has ido **hacia abajo** (de padre a hijo). Los **ejes** te permiten ir en otras direcciones:

- `..` sube al **padre**.
- `following-sibling::x` son los hermanos que vienen **después**.
- `preceding-sibling::x`, los que vienen **antes**.
- `ancestor::x`, cualquier **antepasado**.

Por ejemplo, "el título del registro cuyo autor es chileno": primero buscas el autor y luego subes a su registro para bajar al título:

<div class="consola" data-lang="xpath" data-xml="registros.xml" markdown="0"><textarea data-rol="consulta">//autor[@pais='Chile']/../titulo</textarea></div>

O "la fecha que va justo después del título *Nada*":

<div class="consola" data-lang="xpath" data-xml="registros.xml" markdown="0"><textarea data-rol="consulta">//titulo[.='Nada']/following-sibling::fecha</textarea></div>

El punto `.` significa "el nodo actual": aquí, el propio título.

## Funciones de texto

| Función | Devuelve verdadero si… |
|---|---|
| `contains(., 'casa')` | el texto contiene "casa" |
| `starts-with(., 'La')` | el texto empieza por "La" |
| `string-length(.) > 20` | el texto tiene más de 20 caracteres |
| `normalize-space(.) = 'Nada'` | el texto, sin espacios sobrantes, es "Nada" |

<div class="consola" data-lang="xpath" data-xml="registros.xml" markdown="0"><textarea data-rol="consulta">//titulo[string-length(.) > 20]</textarea></div>

`normalize-space()` es la versión XPath de lo que hicimos en Python con `split()` y `join()`: muy útil cuando los registros vienen con espacios o saltos de línea de más.

## not(): negar

<div class="consola" data-lang="xpath" data-xml="registros.xml" markdown="0"><textarea data-rol="consulta">//registro[not(@id='1')]/titulo</textarea></div>

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Saca los títulos de los <strong>dos últimos</strong> registros del catálogo.</p></div>

<div class="consola" data-lang="xpath" data-xml="registros.xml" data-ejercicio markdown="0"><textarea data-rol="consulta"></textarea><textarea data-rol="solucion">//registro[position() > last() - 2]/titulo</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> ¿Cuál es el <strong>género</strong> del libro escrito por el autor colombiano? Busca el autor y sube a su registro.</p></div>

<div class="consola" data-lang="xpath" data-xml="registros.xml" data-ejercicio markdown="0"><textarea data-rol="consulta"></textarea><textarea data-rol="solucion">//autor[@pais='Colombia']/../genero</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> Saca los títulos de todos los registros que <strong>no</strong> son novelas.</p></div>

<div class="consola" data-lang="xpath" data-xml="registros.xml" data-ejercicio markdown="0"><textarea data-rol="consulta"></textarea><textarea data-rol="solucion">//registro[not(genero='Novela')]/titulo</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 4 (reto).</strong> ¿Cuántos títulos <strong>contienen la letra «ñ» o la palabra «de»</strong>? Pista: dos <code>contains()</code> unidos con <code>or</code>, y <code>count()</code> alrededor.</p></div>

<div class="consola" data-lang="xpath" data-xml="registros.xml" data-ejercicio markdown="0"><textarea data-rol="consulta"></textarea><textarea data-rol="solucion">count(//titulo[contains(., 'ñ') or contains(., ' de ')])</textarea></div>
