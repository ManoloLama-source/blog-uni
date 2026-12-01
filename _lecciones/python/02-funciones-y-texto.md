---
title: "Funciones y texto: normalizar nombres y validar ISBN"
curso: python
orden: 2
description: "Crea tus propias herramientas con def y aprende a limpiar texto: espacios, mayúsculas, encabezamientos de autor y dígitos de control."
objetivos:
  - "Definir funciones con def y return"
  - "Usar los métodos de texto más útiles: strip, lower, title, split, replace, join"
  - "Normalizar encabezamientos de autor"
  - "Validar un ISBN-13 con su dígito de control"
---

Cuando repites la misma operación muchas veces (limpiar un título, invertir un nombre, comprobar un código) lo mejor es convertirla en una **función**: un trozo de código con nombre que recibe datos, hace algo y devuelve un resultado.

## Tu primera función

<div class="consola" data-lang="python" markdown="0"><textarea>def referencia(titulo, autor, anio):
    return f"{autor}. {titulo} ({anio})."
print(referencia("Nada", "Laforet, Carmen", 1945))
print(referencia("Rayuela", "Cortázar, Julio", 1963))</textarea></div>

- `def` define la función, con su nombre y sus **parámetros** entre paréntesis.
- El cuerpo va con sangría.
- `return` devuelve el resultado. Quien llama a la función lo recibe y hace con él lo que quiera.

## Métodos de texto

Los datos que llegan a una biblioteca (de un proveedor, de un formulario, de un OCR) vienen sucios: espacios de más, mayúsculas inconsistentes… Python trae métodos para arreglarlo:

<div class="consola" data-lang="python" markdown="0"><textarea>sucio = "   la CASA de bernarda   alba  "
print(repr(sucio.strip()))          # quita espacios al principio y al final
print(sucio.strip().lower())        # todo en minúsculas
print(sucio.strip().title())        # Mayúscula Inicial En Cada Palabra
palabras = sucio.split()            # parte por los espacios (y se come los repetidos)
print(palabras)
print(" ".join(palabras))           # vuelve a unir con un solo espacio
print("Garcia Marquez".replace("Garcia", "García"))</textarea></div>

`split()` sin argumentos y `" ".join(...)` juntos son el truco clásico para **normalizar espacios**.

## Normalizar encabezamientos

En un catálogo los autores se escriben como **encabezamiento**: `Apellido, Nombre`. Vamos a escribir una función que convierta "Nombre Apellido" a ese formato:

<div class="consola" data-lang="python" markdown="0"><textarea>def encabezamiento(nombre_completo):
    partes = nombre_completo.split()
    nombre = partes[0]
    apellidos = " ".join(partes[1:])
    return f"{apellidos}, {nombre}"
for a in ["Carmen Laforet", "Federico García Lorca", "Gloria Fuertes"]:
    print(encabezamiento(a))</textarea></div>

`partes[1:]` significa "desde el segundo elemento hasta el final". Es una **porción** (*slice*) de la lista.

<div class="ojo" markdown="1">
**Ojo:** "Ana María Matute" daría `María Matute, Ana`, que no es correcto. Los nombres compuestos son un problema real: por eso existen los **registros de autoridades** (como los de la BNE o VIAF), que fijan una forma correcta de cada nombre para no tener que adivinarla.
</div>

## Validar un ISBN-13

El último dígito de un ISBN-13 es un **dígito de control**: sirve para detectar errores al teclear. Se calcula así: se multiplican los 12 primeros dígitos alternativamente por 1 y por 3, se suman, y el total más el dígito de control tiene que ser múltiplo de 10.

<div class="consola" data-lang="python" markdown="0"><textarea>def isbn13_valido(isbn):
    digitos = isbn.replace("-", "").replace(" ", "")
    if len(digitos) != 13 or not digitos.isdigit():
        return False
    suma = 0
    for i, d in enumerate(digitos):
        peso = 1 if i % 2 == 0 else 3
        suma += int(d) * peso
    return suma % 10 == 0
print(isbn13_valido("978-84-0000-001-1"))   # inventado y bien formado
print(isbn13_valido("978-84-0000-001-7"))   # un dígito mal tecleado</textarea></div>

`enumerate()` da a la vez la **posición** (`i`) y el **valor** (`d`) de cada elemento. `i % 2` es el resto de dividir entre 2: vale 0 en las posiciones pares.

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Escribe una función <code>limpiar(titulo)</code> que quite los espacios sobrantes (al principio, al final y repetidos) y use la función para imprimir los tres títulos limpios.</p></div>

<div class="consola" data-lang="python" data-ejercicio markdown="0"><textarea>titulos = ["  Nada ", "Cien   años de  soledad", "   El Aleph"]
# Escribe aquí tu función y el bucle</textarea><textarea data-rol="solucion">titulos = ["  Nada ", "Cien   años de  soledad", "   El Aleph"]
def limpiar(titulo):
    return " ".join(titulo.split())
for t in titulos:
    print(limpiar(t))</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Usa la función <code>encabezamiento</code> (escríbela otra vez aquí) para imprimir el encabezamiento de cada autor de la lista.</p></div>

<div class="consola" data-lang="python" data-ejercicio markdown="0"><textarea>autores = ["Julio Cortázar", "Isabel Allende", "Mario Vargas Llosa"]
# Escribe aquí tu código</textarea><textarea data-rol="solucion">autores = ["Julio Cortázar", "Isabel Allende", "Mario Vargas Llosa"]
def encabezamiento(nombre_completo):
    partes = nombre_completo.split()
    return " ".join(partes[1:]) + ", " + partes[0]
for a in autores:
    print(encabezamiento(a))</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> Recorre la lista de ISBN e imprime cada uno seguido de <code>OK</code> o <code>ERROR</code> según sea válido o no (por ejemplo, <code>978-84-0000-001-1 OK</code>). Puedes copiar la función <code>isbn13_valido</code> de arriba.</p></div>

<div class="consola" data-lang="python" data-ejercicio markdown="0"><textarea>isbns = ["978-84-0000-001-1", "978-84-0000-002-3", "978-84-0000-003-5", "978-84-0000-004-0"]
# Escribe aquí tu código</textarea><textarea data-rol="solucion">isbns = ["978-84-0000-001-1", "978-84-0000-002-3", "978-84-0000-003-5", "978-84-0000-004-0"]
def isbn13_valido(isbn):
    digitos = isbn.replace("-", "")
    if len(digitos) != 13 or not digitos.isdigit():
        return False
    suma = sum(int(d) * (1 if i % 2 == 0 else 3) for i, d in enumerate(digitos))
    return suma % 10 == 0
for isbn in isbns:
    print(isbn, "OK" if isbn13_valido(isbn) else "ERROR")</textarea></div>
