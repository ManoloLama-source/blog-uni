---
title: "XML bien formado y tus primeras rutas XPath"
curso: xml
orden: 1
description: "Elementos, atributos y jerarquía. Qué significa que un XML esté bien formado. Y cómo sacar datos de un catálogo con XPath."
objetivos:
  - "Reconocer elementos, atributos y la estructura en árbol de un XML"
  - "Distinguir un XML bien formado de uno válido"
  - "Escribir rutas XPath con / y //"
  - "Filtrar con predicados [ ] y usar funciones como count() y contains()"
---

**XML** (*eXtensible Markup Language*) es un formato para guardar datos con etiquetas que tú mismo defines. Se parece a HTML, pero no dice cómo se ve algo, sino **qué es** cada dato. Por eso es el formato de muchos estándares documentales: **MARCXML**, **Dublin Core**, **EAD** (descripción archivística), **TEI** (textos), **METS**, **MODS**…

## Anatomía de un registro

```xml
<registro id="12" tipo="libro">
  <titulo>Nada</titulo>
  <autor pais="España">Carmen Laforet</autor>
  <fecha>1945</fecha>
</registro>
```

- `<titulo>Nada</titulo>` es un **elemento**: etiqueta de apertura, contenido y etiqueta de cierre.
- `id="12"` y `pais="España"` son **atributos**: datos extra dentro de la etiqueta de apertura.
- Los elementos se **anidan** unos dentro de otros y forman un **árbol**: `registro` es el *padre* de `titulo`, `autor` y `fecha`.

## Bien formado y válido

Un XML está **bien formado** si cumple las reglas básicas de la sintaxis:

1. Hay **un único elemento raíz** que lo contiene todo.
2. Toda etiqueta que se abre **se cierra** (`<fecha>…</fecha>` o `<vacio/>`).
3. Las etiquetas se cierran **en orden inverso** al que se abren (no se cruzan).
4. Los atributos van **entre comillas**.
5. Se distinguen **mayúsculas y minúsculas**: `<Titulo>` no cierra con `</titulo>`.

Además, un XML es **válido** si sigue un esquema (DTD o XSD) que dice qué elementos se permiten y en qué orden. Lo veremos más adelante.

**Pruébalo:** abre el documento de la consola, borra el `</fecha>` y pulsa *Ejecutar*.

<div class="consola" data-lang="xpath" data-abierto="si" markdown="0"><textarea data-rol="consulta">/registro/titulo</textarea><textarea data-rol="xml"><registro id="12" tipo="libro">
  <titulo>Nada</titulo>
  <autor pais="España">Carmen Laforet</autor>
  <fecha>1945</fecha>
</registro></textarea></div>

## XPath: rutas por el árbol

**XPath** es un lenguaje para señalar partes de un XML, como si fueran carpetas y archivos de tu ordenador. Las consolas siguientes usan un pequeño catálogo de 8 registros (despliega *Documento XML* para verlo).

| Expresión | Selecciona |
|---|---|
| `/catalogo/registro` | los `registro` hijos directos de `catalogo` |
| `//titulo` | todos los `titulo`, estén donde estén |
| `//autor/@pais` | el atributo `pais` de todos los `autor` |
| `//titulo/text()` | solo el texto de los títulos |
| `//registro[1]` | el primer `registro` (en XPath se cuenta desde 1) |

<div class="consola" data-lang="xpath" data-xml="registros.xml" markdown="0"><textarea data-rol="consulta">//titulo</textarea></div>

Prueba a cambiar la expresión por `//autor/@pais` o `//registro[3]`.

## Predicados: filtrar con [ ]

Entre corchetes pones una **condición**, como el `WHERE` de SQL:

<div class="consola" data-lang="xpath" data-xml="registros.xml" markdown="0"><textarea data-rol="consulta">//registro[fecha &lt; 1950]/titulo</textarea></div>

Algunos predicados útiles:

- `//registro[@id='6']`: por el valor de un atributo
- `//registro[genero='Poesía']/titulo`: por el valor de un elemento hijo
- `//autor[@pais='Argentina']`: autores de un país
- `//registro[contains(titulo, 'casa')]`: el título contiene un texto

## Funciones

XPath también **calcula**:

<div class="consola" data-lang="xpath" data-xml="registros.xml" markdown="0"><textarea data-rol="consulta">count(//registro)</textarea></div>

Prueba también `sum(//ejemplares)` o `count(//autor[@pais='España'])`.

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Saca los títulos de todas las <strong>novelas</strong> del catálogo.</p></div>

<div class="consola" data-lang="xpath" data-xml="registros.xml" data-ejercicio markdown="0"><textarea data-rol="consulta"></textarea><textarea data-rol="solucion">//registro[genero='Novela']/titulo</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> ¿Quién es el autor del registro con <code>id</code> 13?</p></div>

<div class="consola" data-lang="xpath" data-xml="registros.xml" data-ejercicio markdown="0"><textarea data-rol="consulta"></textarea><textarea data-rol="solucion">//registro[@id='13']/autor</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> ¿Cuántos registros son de autores <strong>argentinos</strong>?</p></div>

<div class="consola" data-lang="xpath" data-xml="registros.xml" data-ejercicio markdown="0"><textarea data-rol="consulta"></textarea><textarea data-rol="solucion">count(//autor[@pais='Argentina'])</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 4 (Dublin Core).</strong> Este es un registro en <strong>Dublin Core</strong>, el formato que usan los repositorios para intercambiar metadatos por OAI-PMH. Las etiquetas llevan el prefijo <code>dc:</code> (un <em>espacio de nombres</em>). Saca todas las <strong>materias</strong> (<code>dc:subject</code>).</p></div>

<div class="consola" data-lang="xpath" data-abierto="si" data-ejercicio markdown="0"><textarea data-rol="consulta"></textarea><textarea data-rol="xml"><oai_dc:dc xmlns:oai_dc="http://www.openarchives.org/OAI/2.0/oai_dc/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <dc:title>Romancero gitano</dc:title>
  <dc:creator>García Lorca, Federico (1898-1936)</dc:creator>
  <dc:subject>Poesía española</dc:subject>
  <dc:subject>Romances</dc:subject>
  <dc:subject>Andalucía</dc:subject>
  <dc:publisher>Revista de Occidente</dc:publisher>
  <dc:date>1928</dc:date>
  <dc:type>Text</dc:type>
  <dc:language>spa</dc:language>
</oai_dc:dc></textarea><textarea data-rol="solucion">//dc:subject</textarea></div>
