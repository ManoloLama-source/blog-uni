---
title: "Regex en acción: limpiar un listado con Python"
curso: regex
orden: 3
description: "Usa las expresiones regulares desde Python con el módulo re: buscar, extraer y sustituir en cientos de registros de golpe."
objetivos:
  - "Buscar con re.findall() y re.search()"
  - "Sustituir con re.sub() usando grupos"
  - "Aplicar una regex a todos los registros de una lista"
  - "Saber dónde más se usan: OpenRefine, editores, hojas de cálculo"
---

Las consolas de las lecciones anteriores son perfectas para **probar** un patrón. Pero para aplicarlo a 5.000 registros necesitas un programa. En esta lección usamos el módulo `re` de Python (no hace falta haber hecho el curso de Python, aunque ayuda).

## re.findall(): sacar todas las coincidencias

<div class="consola" data-lang="python" markdown="0"><textarea>import re
texto = "Laforet (1945), Matute (1960), Cortázar (1963) y Fuertes (1968)."
anios = re.findall(r"\d{4}", texto)
print(anios)</textarea></div>

La `r` delante de las comillas (`r"..."`) indica una **cadena en bruto**: así las barras `\` llegan tal cual a la expresión regular. Úsala siempre con regex.

Si el patrón tiene **grupos**, `findall` devuelve solo lo que hay dentro de los paréntesis:

<div class="consola" data-lang="python" markdown="0"><textarea>import re
texto = "Laforet (1945), Matute (1960), Cortázar (1963) y Fuertes (1968)."
for autor, anio in re.findall(r"(\w+) \((\d{4})\)", texto):
    print(anio, "→", autor)</textarea></div>

Fíjate en que aquí **Cortázar sí sale**: en Python, `\w` reconoce también las letras con tilde y la ñ, porque trabaja con Unicode por defecto. En JavaScript (las consolas de las lecciones anteriores) hacía falta `\p{L}` y el modificador `u`. Cada lenguaje tiene sus pequeñas diferencias: conviene probar siempre el patrón con datos reales.

## re.sub(): buscar y reemplazar

`re.sub(patrón, reemplazo, texto)` funciona como el campo *Reemplazar por* de las consolas. En Python los grupos se escriben `\1`, `\2`… (en lugar de `$1`, `$2`):

<div class="consola" data-lang="python" markdown="0"><textarea>import re
fechas = ["02/09/2026", "12/10/2026", "20/11/2026"]
for f in fechas:
    print(re.sub(r"(\d{2})/(\d{2})/(\d{4})", r"\3-\2-\1", f))</textarea></div>

## Limpiar un listado entero

Así se limpia un campo en todos los registros a la vez:

<div class="consola" data-lang="python" markdown="0"><textarea>import re
autores = ["  Laforet,Carmen", "Matute ,  Ana María", "Fuertes,Gloria  ", "Cortázar,   Julio"]
limpios = []
for a in autores:
    a = a.strip()
    a = re.sub(r"\s*,\s*", ", ", a)     # coma con exactamente un espacio detrás
    a = re.sub(r"\s+", " ", a)          # espacios repetidos → uno
    limpios.append(a)
print(limpios)</textarea></div>

## ¿Y fuera de Python?

Lo que has aprendido funciona casi igual en:

- **OpenRefine**: en *Edit cells → Transform*, con la función `value.replace(/patrón/, "reemplazo")`, o con *Text filter* marcando *regular expression*.
- **Editores de texto** (VS Code, Notepad++…): en *Buscar y reemplazar*, activando el icono `.*`.
- **LibreOffice Calc**: en *Buscar y reemplazar*, marcando *Expresiones regulares*.
- **SQL**: muchas bases de datos tienen `REGEXP` o `REGEXP_REPLACE`.

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Con <code>re.findall</code>, saca e imprime la lista de todos los <strong>ISSN</strong> del texto.</p></div>

<div class="consola" data-lang="python" data-ejercicio markdown="0"><textarea>import re
texto = "Revistas: ISSN 1386-6710, ISSN 0210-0614 y ISSN 2341-444X. Tel. 958-123-456."
# Escribe aquí tu código</textarea><textarea data-rol="solucion">import re
texto = "Revistas: ISSN 1386-6710, ISSN 0210-0614 y ISSN 2341-444X. Tel. 958-123-456."
print(re.findall(r"\d{4}-\d{3}[\dX]", texto))</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Convierte cada nombre de "Apellido, Nombre" a "Nombre Apellido" con <code>re.sub</code> e imprímelos uno por línea.</p></div>

<div class="consola" data-lang="python" data-ejercicio markdown="0"><textarea>import re
autores = ["Laforet, Carmen", "Cortázar, Julio", "Fuertes, Gloria"]
# Escribe aquí tu código</textarea><textarea data-rol="solucion">import re
autores = ["Laforet, Carmen", "Cortázar, Julio", "Fuertes, Gloria"]
for a in autores:
    print(re.sub(r"(\w+), (\w+)", r"\2 \1", a))</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3 (reto).</strong> Cada línea del listado tiene título y año entre corchetes. Imprime solo los títulos publicados <strong>antes de 1950</strong>. Pista: captura título y año con dos grupos y compara <code>int(anio)</code>.</p></div>

<div class="consola" data-lang="python" data-ejercicio markdown="0"><textarea>import re
listado = """Nada [1945]
Rayuela [1963]
Ficciones [1944]
Primera memoria [1960]
Romancero gitano [1928]"""
# Escribe aquí tu código</textarea><textarea data-rol="solucion">import re
listado = """Nada [1945]
Rayuela [1963]
Ficciones [1944]
Primera memoria [1960]
Romancero gitano [1928]"""
for titulo, anio in re.findall(r"(.+) \[(\d{4})\]", listado):
    if int(anio) < 1950:
        print(titulo)</textarea></div>
