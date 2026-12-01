---
title: "Primeros pasos: variables, listas y bucles con un catálogo"
curso: python
orden: 1
description: "Tu primer programa en Python: guardar datos de libros, recorrer una lista y leer un catálogo en CSV."
objetivos:
  - "Mostrar resultados con print()"
  - "Guardar datos en variables, listas y diccionarios"
  - "Repetir tareas con un bucle for y decidir con if"
  - "Leer un archivo CSV de registros"
---

Un programa no es más que una lista de instrucciones que el ordenador sigue en orden. Vamos a escribir las primeras con datos de la biblioteca del curso.

<div class="nota" markdown="1">
**Ejecuta las consolas en orden.** Todas las consolas de esta página comparten memoria: lo que creas en una se puede usar en las siguientes. La primera vez Python tarda unos segundos en cargarse.
</div>

## print(): mostrar algo

<div class="consola" data-lang="python" markdown="0"><textarea>print("¡Hola, biblioteca!")
print(2026 - 1605)</textarea></div>

`print()` muestra en pantalla lo que pongas entre los paréntesis. El texto va entre comillas, y los números sin comillas, porque con ellos se puede operar.

## Variables: ponerle nombre a un dato

Una **variable** es como una etiqueta que pegas a un dato para usarlo después:

<div class="consola" data-lang="python" markdown="0"><textarea>titulo = "Rayuela"
autor = "Julio Cortázar"
anio = 1963
print(titulo, "-", autor)
print(f"{titulo} se publicó hace {2026 - anio} años")</textarea></div>

La segunda forma, con una `f` delante de las comillas, se llama **f-string**: lo que va entre llaves `{ }` se sustituye por su valor. Es la manera más cómoda de componer textos, por ejemplo una referencia bibliográfica.

Hay varios **tipos** de datos: texto (`str`), números enteros (`int`), decimales (`float`) y verdadero/falso (`bool`). Python averigua el tipo solo.

## Listas: muchos datos en orden

<div class="consola" data-lang="python" markdown="0"><textarea>titulos = ["Nada", "Rayuela", "Ficciones", "Primera memoria"]
print(len(titulos))     # cuántos hay
print(titulos[0])       # el primero (¡se empieza en 0!)
print(titulos[-1])      # el último
titulos.append("Bestiario")
print(titulos)</textarea></div>

Lo que va detrás de `#` es un **comentario**: Python lo ignora y sirve para explicar el código.

## Bucles: repetir una tarea

Aquí está la gracia de programar. Un bucle `for` hace lo mismo con cada elemento de una lista, sean 5 o 50.000:

<div class="consola" data-lang="python" markdown="0"><textarea>for t in titulos:
    print("📖", t.upper())</textarea></div>

Fíjate en los **dos puntos** al final de la línea del `for` y en la **sangría** (4 espacios) de la línea de dentro. En Python la sangría no es decorativa: indica qué está dentro del bucle.

## Diccionarios: un registro con sus campos

Un **diccionario** guarda pares *campo → valor*, como una ficha catalográfica:

<div class="consola" data-lang="python" markdown="0"><textarea>libro = {"titulo": "Nada", "autor": "Carmen Laforet", "anio": 1945, "genero": "Novela"}
print(libro["autor"])
catalogo = [
    {"titulo": "Nada", "anio": 1945, "genero": "Novela"},
    {"titulo": "Romancero gitano", "anio": 1928, "genero": "Poesía"},
    {"titulo": "Rayuela", "anio": 1963, "genero": "Novela"},
]
for libro in catalogo:
    if libro["anio"] < 1950:
        print(libro["titulo"], "es anterior a 1950")</textarea></div>

Con `if` el programa **decide**: solo ejecuta lo que hay dentro si la condición se cumple. Una lista de diccionarios es, en el fondo, una tabla como las del curso de SQL.

## Leer el catálogo desde un archivo CSV

Los catálogos se exportan muchas veces en **CSV** (valores separados por comas). Python trae un módulo para leerlos:

<div class="consola" data-lang="python" markdown="0"><textarea>import csv
with open("catalogo.csv", encoding="utf-8") as archivo:
    registros = list(csv.DictReader(archivo))
print(len(registros), "registros")
print(registros[0])</textarea></div>

Cada fila se convierte en un diccionario cuyas claves son los nombres de las columnas. Ahora podemos trabajar con todo el catálogo:

<div class="consola" data-lang="python" markdown="0"><textarea>from collections import Counter
generos = Counter(r["genero"] for r in registros)
for genero, n in generos.most_common():
    print(f"{genero:<8} {'█' * n} {n}")</textarea></div>

<div class="ojo" markdown="1">
**Ojo:** al leer un CSV **todo llega como texto**, también los números. Para sumar o comparar hay que convertirlos con `int()`: `int(r["anio"]) < 1950`.
</div>

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Recorre <code>registros</code> y muestra cada libro en formato de referencia: <code>Título (año)</code>.</p></div>

<div class="consola" data-lang="python" data-ejercicio markdown="0"><textarea># Escribe aquí tu código</textarea><textarea data-rol="solucion">for r in registros:
    print(f"{r['titulo']} ({r['anio']})")</textarea><textarea data-rol="preparacion">import csv
with open("catalogo.csv", encoding="utf-8") as archivo:
    registros = list(csv.DictReader(archivo))</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Muestra solo los libros publicados <strong>antes de 1950</strong>. Recuerda convertir el año con <code>int()</code>.</p></div>

<div class="consola" data-lang="python" data-ejercicio markdown="0"><textarea># Escribe aquí tu código</textarea><textarea data-rol="solucion">for r in registros:
    if int(r["anio"]) < 1950:
        print(r["titulo"], r["anio"])</textarea><textarea data-rol="preparacion">import csv
with open("catalogo.csv", encoding="utf-8") as archivo:
    registros = list(csv.DictReader(archivo))</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> Calcula cuántos <strong>ejemplares</strong> tiene la biblioteca en total. Pista: crea una variable <code>total = 0</code> y ve sumando dentro del bucle.</p></div>

<div class="consola" data-lang="python" data-ejercicio markdown="0"><textarea># Escribe aquí tu código</textarea><textarea data-rol="solucion">total = 0
for r in registros:
    total = total + int(r["ejemplares"])
print("Ejemplares en total:", total)
# Versión corta: sum(int(r["ejemplares"]) for r in registros)</textarea><textarea data-rol="preparacion">import csv
with open("catalogo.csv", encoding="utf-8") as archivo:
    registros = list(csv.DictReader(archivo))</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 4 (reto).</strong> ¿Cuántos títulos hay de cada <strong>país</strong>? Usa <code>Counter</code> como en el ejemplo de los géneros.</p></div>

<div class="consola" data-lang="python" data-ejercicio markdown="0"><textarea># Escribe aquí tu código</textarea><textarea data-rol="solucion">from collections import Counter
paises = Counter(r["pais"] for r in registros)
for pais, n in paises.most_common():
    print(pais, n)</textarea><textarea data-rol="preparacion">import csv
with open("catalogo.csv", encoding="utf-8") as archivo:
    registros = list(csv.DictReader(archivo))</textarea></div>
