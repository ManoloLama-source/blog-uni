---
title: "Alternativas y validación: ISBN, ISSN y DOI"
curso: regex
orden: 2
description: "Patrones con alternativas, grupos opcionales y anclas para reconocer los identificadores que más se usan en documentación."
objetivos:
  - "Usar alternativas con |"
  - "Hacer partes opcionales con ( )?"
  - "Validar un código completo con ^ y $"
  - "Reconocer ISBN, ISSN y DOI en un texto"
---

Los identificadores normalizados (ISBN para libros, ISSN para publicaciones seriadas, DOI para artículos y datos) tienen **formas fijas**. Eso los hace perfectos para las expresiones regulares: se pueden encontrar en un texto o comprobar si están bien escritos.

## Alternativas: | (o)

La barra vertical `|` significa **o**. Con paréntesis delimitas dónde empieza y acaba la alternativa:

<div class="consola" data-lang="regex" data-flags="gi" markdown="0"><textarea data-rol="patron">(novela|cuento|poesía)</textarea><textarea data-rol="texto">Géneros del fondo: Novela, teatro, Poesía, ensayo y cuento.</textarea></div>

Con la `i` da igual que estén en mayúsculas o en minúsculas.

## Partes opcionales

El `?` detrás de un carácter o de un grupo lo hace **opcional**. Muy útil cuando un mismo dato aparece con y sin guiones:

<div class="consola" data-lang="regex" data-flags="g" markdown="0"><textarea data-rol="patron">ISSN:? ?\d{4}-?\d{3}[\dX]</textarea><textarea data-rol="texto">Revista A — ISSN 0210-0614
Revista B — ISSN: 1575-9709
Revista C — ISSN 2341444X
Revista D — ISSN 123-456 (mal escrito)</textarea></div>

El último carácter de un ISSN es un **dígito de control** que puede ser una `X` (que vale 10), por eso es `[\dX]`.

## DOI: un patrón más largo

Un DOI siempre empieza por `10.`, seguido de un número de registrante de 4 a 9 cifras, una barra y un sufijo:

<div class="consola" data-lang="regex" data-flags="gi" markdown="0"><textarea data-rol="patron">10\.\d{4,9}/[-._;()/:A-Z0-9]+</textarea><textarea data-rol="texto">Disponible en https://doi.org/10.3989/redc.2026.1.1234 y en el repositorio.
Otro artículo: doi:10.1000/xyz-123.
Esto no es un DOI: 10.5/abc</textarea></div>

El punto lleva barra delante (`\.`) porque un `.` solo significa "cualquier carácter".

## Validar: todo el texto, de principio a fin

Para **validar** (no buscar dentro de un texto, sino comprobar que una línea entera tiene la forma correcta) se anclan los dos extremos con `^` y `$` y el modificador `m`:

<div class="consola" data-lang="regex" data-flags="gm" markdown="0"><textarea data-rol="patron">^97[89]-\d{1,5}-\d{1,7}-\d{1,7}-\d$</textarea><textarea data-rol="texto">978-84-376-0494-7
978-84-0000-001-1
979-12-345-678-9
978-84-376-0494
ISBN 978-84-376-0494-7</textarea></div>

Las dos últimas líneas no pasan: a una le falta el dígito de control y la otra tiene texto delante. Ojo: la regex comprueba la **forma**, no que el dígito de control sea correcto. Eso se hace con un cálculo, como en el curso de Python.

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Encuentra todos los <strong>ISSN</strong> del texto (formato <code>1234-567X</code>: cuatro cifras, guion, tres cifras y una cifra o X).</p></div>

<div class="consola" data-lang="regex" data-flags="g" data-ejercicio markdown="0"><textarea data-rol="patron"></textarea><textarea data-rol="texto">El profesional de la información (ISSN 1386-6710) y Revista Española de Documentación Científica (ISSN 0210-0614).
Otra revista: ISSN 1697-7904. Teléfono de contacto: 958-123-456.</textarea><textarea data-rol="solucion">\d{4}-\d{3}[\dX]</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Encuentra todos los <strong>DOI</strong> del texto. Pista: empiezan por <code>10.</code> y no tienen espacios (<code>\S</code> = cualquier carácter que no sea un espacio).</p></div>

<div class="consola" data-lang="regex" data-flags="g" data-ejercicio markdown="0"><textarea data-rol="patron"></textarea><textarea data-rol="texto">Referencias: https://doi.org/10.3145/epi.2026.ene.01 ; doi:10.3989/redc.2026.2.55
Versión 10.2 del software (no es un DOI).</textarea><textarea data-rol="solucion">10\.\d{4,9}/\S+</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> Encuentra las palabras <em>libro</em>, <em>revista</em> o <em>tesis</em>, en singular o en plural, sin distinguir mayúsculas. Pista: <code>(libro|revista|tesis)</code> y una <code>s</code> opcional.</p></div>

<div class="consola" data-lang="regex" data-flags="gi" data-ejercicio markdown="0"><textarea data-rol="patron"></textarea><textarea data-rol="texto">Préstamo de Libros y revistas. Las Tesis doctorales solo en sala.
Cada libro lleva su tejuelo; cada revista, su ISSN; cada tesis, su resumen.</textarea><textarea data-rol="solucion">(libro|revista|tesis)s?</textarea></div>
