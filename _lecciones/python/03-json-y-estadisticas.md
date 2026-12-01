---
title: "JSON, ordenar y sacar estadísticas"
curso: python
orden: 3
description: "Lee el catálogo en JSON, ordénalo por cualquier campo, agrupa y genera un informe para la memoria anual."
objetivos:
  - "Leer un archivo JSON con el módulo json"
  - "Ordenar listas con sorted() y key"
  - "Crear listas y diccionarios por comprensión"
  - "Agrupar datos y generar un pequeño informe"
---

El formato **JSON** es el que usan casi todas las APIs y portales de datos abiertos. En Python, un JSON se convierte directamente en **listas y diccionarios**, así que todo lo que aprendiste en la primera lección te sirve.

## Leer un JSON

<div class="consola" data-lang="python" markdown="0"><textarea>import json
with open("libros.json", encoding="utf-8") as archivo:
    libros = json.load(archivo)
print(type(libros), len(libros))
print(libros[0])
print(libros[0]["titulo"], "-", libros[0]["anio"])</textarea></div>

A diferencia del CSV, aquí los números **ya llegan como números**: no hace falta `int()`.

## Ordenar: sorted() y key

`sorted()` devuelve una lista ordenada. Con `key` le dices **por qué campo** ordenar, y con `reverse=True` invierte el orden:

<div class="consola" data-lang="python" markdown="0"><textarea>por_anio = sorted(libros, key=lambda l: l["anio"])
for l in por_anio[:3]:
    print(l["anio"], l["titulo"])
print("---")
mas_ejemplares = sorted(libros, key=lambda l: l["ejemplares"], reverse=True)
for l in mas_ejemplares[:3]:
    print(l["ejemplares"], l["titulo"])</textarea></div>

`lambda l: l["anio"]` es una **función mínima** sin nombre: "dado un libro `l`, devuelve su año". Es la misma idea que las funciones flecha de JavaScript.

## Comprensiones: listas en una línea

Una **lista por comprensión** crea una lista nueva a partir de otra, con un filtro opcional:

<div class="consola" data-lang="python" markdown="0"><textarea>titulos_poesia = [l["titulo"] for l in libros if l["genero"] == "Poesía"]
print(titulos_poesia)
siglo = {l["titulo"]: l["anio"] // 100 + 1 for l in libros[:4]}
print(siglo)</textarea></div>

La segunda es un **diccionario por comprensión**: `titulo → siglo`. El operador `//` es la división entera.

## Agrupar: el informe de la memoria anual

<div class="consola" data-lang="python" markdown="0"><textarea>from collections import defaultdict
por_pais = defaultdict(list)
for l in libros:
    por_pais[l["pais"]].append(l["titulo"])
for pais in sorted(por_pais):
    titulos = por_pais[pais]
    print(f"{pais} ({len(titulos)}): {', '.join(sorted(titulos))}")</textarea></div>

`defaultdict(list)` es un diccionario que, si pides una clave que no existe, la crea con una lista vacía. Muy cómodo para agrupar.

## Ejercicios

En estos ejercicios la variable `libros` ya está cargada.

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Imprime los títulos de los <strong>5 libros más recientes</strong>, del más nuevo al más antiguo, uno por línea.</p></div>

<div class="consola" data-lang="python" data-ejercicio markdown="0"><textarea># libros ya está cargado
</textarea><textarea data-rol="solucion">for l in sorted(libros, key=lambda l: l["anio"], reverse=True)[:5]:
    print(l["titulo"])</textarea><textarea data-rol="preparacion">import json
with open("libros.json", encoding="utf-8") as archivo:
    libros = json.load(archivo)</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Con una lista por comprensión, crea la lista de títulos de los libros con <strong>más de 2 ejemplares</strong> e imprímela.</p></div>

<div class="consola" data-lang="python" data-ejercicio markdown="0"><textarea># libros ya está cargado
</textarea><textarea data-rol="solucion">print([l["titulo"] for l in libros if l["ejemplares"] > 2])</textarea><textarea data-rol="preparacion">import json
with open("libros.json", encoding="utf-8") as archivo:
    libros = json.load(archivo)</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3 (reto).</strong> Imprime, para cada <strong>autor</strong>, cuántos títulos tiene en la biblioteca, con el formato <code>Federico García Lorca: 3</code>. El orden da igual.</p></div>

<div class="consola" data-lang="python" data-ejercicio markdown="0"><textarea># libros ya está cargado
</textarea><textarea data-rol="solucion">from collections import Counter
for autor, n in Counter(l["autor"] for l in libros).items():
    print(f"{autor}: {n}")</textarea><textarea data-rol="preparacion">import json
with open("libros.json", encoding="utf-8") as archivo:
    libros = json.load(archivo)</textarea></div>
