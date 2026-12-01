---
title: "Patrones básicos: buscar fechas, códigos y nombres"
curso: regex
orden: 1
description: "Clases de caracteres, cuantificadores, anclas y grupos. Y el gran truco: invertir nombres y normalizar fechas de golpe."
objetivos:
  - "Escribir patrones con clases de caracteres y cuantificadores"
  - "Anclar un patrón al principio o al final de una línea"
  - "Capturar partes con grupos y reorganizarlas al reemplazar"
  - "Lidiar con tildes y eñes"
---

Imagina que te pasan un listado con 3.000 registros y te piden **pasar todas las fechas de `12/03/2024` a `2024-03-12`**, o **invertir los nombres a "Apellido, Nombre"**. A mano son días de trabajo. Con una expresión regular, un segundo.

## Lo más simple: texto literal

Un patrón formado solo por letras busca exactamente esas letras. Edita el patrón (la línea de arriba, entre las barras `/ /`) y verás cómo cambian las coincidencias:

<div class="consola" data-lang="regex" data-flags="g" markdown="0"><textarea data-rol="patron">Lorca</textarea><textarea data-rol="texto">García Lorca, Federico. Romancero gitano. 1928.
García Lorca, Federico. Bodas de sangre. 1933.
Laforet, Carmen. Nada. 1945.</textarea></div>

Las letras de la derecha son los **modificadores**: `g` busca **todas** las coincidencias (sin ella, solo la primera) e `i` no distingue mayúsculas de minúsculas. Prueba a escribir `lorca` con y sin la `i`.

## Clases de caracteres

Casi nunca buscas un texto exacto, sino un **tipo** de carácter:

| Patrón | Significa |
|---|---|
| `\d` | una cifra (0-9) |
| `\w` | una letra *sin tilde*, cifra o guion bajo |
| `\s` | un espacio, tabulador o salto de línea |
| `.` | cualquier carácter |
| `[aeiou]` | uno de los caracteres de la lista |
| `[A-Z]` | uno del rango (de la A a la Z) |
| `[^0-9]` | cualquiera **menos** los de la lista |

## Cuantificadores: cuántas veces

| Patrón | Significa |
|---|---|
| `+` | una o más veces |
| `*` | cero o más veces |
| `?` | opcional (cero o una vez) |
| `{4}` | exactamente 4 veces |
| `{2,3}` | entre 2 y 3 veces |

Así, `\d{4}` significa "cuatro cifras seguidas", que es justo lo que es un año:

<div class="consola" data-lang="regex" data-flags="g" markdown="0"><textarea data-rol="patron">\d{4}</textarea><textarea data-rol="texto">Cervantes, M. de (1605). Don Quijote. Madrid: Juan de la Cuesta.
Borges, J. L. (1944). Ficciones. Buenos Aires: Sur.
Signatura: N CER don · Registro n.º 00127 · Ejemplares: 4</textarea></div>

Ha encontrado los años… y también un trozo del número de registro. Para afinar, usa `\b`, que marca el **límite de una palabra**: prueba con `\b\d{4}\b`. O, si los años siempre van entre paréntesis, búscalos así: `\(\d{4}\)`. Los paréntesis llevan una barra `\` delante porque en regex tienen un significado especial (ahora lo vemos).

## Anclas: principio y final de línea

`^` es el principio de la línea y `$` el final (con el modificador `m`, de cada línea). Este patrón busca las líneas que **empiezan** por una cifra:

<div class="consola" data-lang="regex" data-flags="gm" markdown="0"><textarea data-rol="patron">^\d.*</textarea><textarea data-rol="texto">821.134.2 Poesía española
Novelas recomendadas
860 Literatura española
Catálogo 2026
004.8 Inteligencia artificial</textarea></div>

Fíjate en que ha encontrado los códigos CDU con su descripción.

## Grupos y reemplazos: el superpoder

Los **paréntesis** crean **grupos**: partes de la coincidencia que se guardan con número (`$1`, `$2`…). Al reemplazar puedes recolocarlas en otro orden. Así se normalizan fechas de `DD/MM/AAAA` a `AAAA-MM-DD` (el formato ISO 8601):

<div class="consola" data-lang="regex" data-flags="g" markdown="0"><textarea data-rol="patron">(\d{2})/(\d{2})/(\d{4})</textarea><textarea data-rol="texto">Préstamo: 02/09/2026 · Devolución: 20/09/2026
Préstamo: 12/10/2026 · Devolución: pendiente</textarea><textarea data-rol="reemplazo">$3-$2-$1</textarea></div>

## El problema de las tildes

Vamos a invertir nombres a la forma de encabezamiento "Apellido, Nombre":

<div class="consola" data-lang="regex" data-flags="gm" markdown="0"><textarea data-rol="patron">^(\w+) (\w+)$</textarea><textarea data-rol="texto">Carmen Laforet
Gloria Fuertes
Julio Cortázar
Ana Matute</textarea><textarea data-rol="reemplazo">$2, $1</textarea></div>

¡Cortázar no ha cambiado! `\w` solo reconoce letras **sin tilde**, así que la `á` rompe el patrón. Hay dos soluciones:

- Escribir tú las letras: `[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+`
- Usar `\p{L}` ("cualquier letra de cualquier idioma") y añadir el modificador `u`: `^(\p{L}+) (\p{L}+)$` con `gmu`.

Prueba la segunda en la consola de arriba. Es un problema clásico en catálogos en español: cualquier herramienta que trabaje con texto tiene que contar con tildes y eñes.

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Encuentra todos los <strong>correos electrónicos</strong> del texto. Pista: letras, cifras o puntos, una <code>@</code>, y más letras o puntos.</p></div>

<div class="consola" data-lang="regex" data-flags="g" data-ejercicio markdown="0"><textarea data-rol="patron"></textarea><textarea data-rol="texto">Contacto: biblioteca.municipal@ejemplo.es (préstamo) o info@ejemplo.org.
Responsable del fondo antiguo: l.romero@ejemplo.es · Tel. 958 000 000</textarea><textarea data-rol="solucion">[\w.]+@[\w.]+\w</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Las fechas de este listado usan guiones (<code>DD-MM-AAAA</code>). Pásalas a <code>AAAA-MM-DD</code>.</p></div>

<div class="consola" data-lang="regex" data-flags="g" data-ejercicio markdown="0"><textarea data-rol="patron"></textarea><textarea data-rol="texto">Alta del socio: 14-02-2023
Última visita: 01-12-2026</textarea><textarea data-rol="reemplazo"></textarea><textarea data-rol="solucion">(\d{2})-(\d{2})-(\d{4})</textarea><textarea data-rol="solucion-reemplazo">$3-$2-$1</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> Encuentra los <strong>códigos CDU</strong> del texto: cifras, que pueden llevar un punto y más cifras (como <code>004.8</code> o <code>821.134.2</code>).</p></div>

<div class="consola" data-lang="regex" data-flags="g" data-ejercicio markdown="0"><textarea data-rol="patron"></textarea><textarea data-rol="texto">Los libros de IA van en el 004.8, la poesía española en el 821.134.2 y la biblioteconomía en el 02.</textarea><textarea data-rol="solucion">\b\d+(\.\d+)*\b</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 4 (reto).</strong> Invierte estos nombres compuestos a "Apellidos, Nombre". Ojo: aquí hay <strong>un nombre y dos apellidos</strong>, y hay tildes.</p></div>

<div class="consola" data-lang="regex" data-flags="gmu" data-ejercicio markdown="0"><textarea data-rol="patron"></textarea><textarea data-rol="texto">Federico García Lorca
Gabriel García Márquez
Mario Vargas Llosa</textarea><textarea data-rol="reemplazo"></textarea><textarea data-rol="solucion">^(\p{L}+) (\p{L}+ \p{L}+)$</textarea><textarea data-rol="solucion-reemplazo">$2, $1</textarea></div>
