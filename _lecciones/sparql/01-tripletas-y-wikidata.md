---
title: "Tripletas: tu primera consulta a Wikidata"
curso: sparql
orden: 1
description: "Sujeto, predicado y objeto. Las obras de Lorca, sus identificadores VIAF y BNE, y los escritores nacidos en Granada."
objetivos:
  - "Entender qué es una tripleta y cómo se identifican las cosas en Wikidata"
  - "Escribir consultas con SELECT, WHERE y variables"
  - "Obtener etiquetas legibles con el servicio de etiquetas"
  - "Usar OPTIONAL, ORDER BY y FILTER"
---

En una base de datos relacional los datos viven en **tablas**. En la web de datos enlazados viven en **tripletas**: frases de tres partes, siempre con la misma forma.

| Sujeto | Predicado | Objeto |
|---|---|---|
| *Romancero gitano* | tiene por autor | Federico García Lorca |
| Federico García Lorca | nació en | Fuente Vaqueros |
| Federico García Lorca | tiene el identificador VIAF | 34456883 |

Millones de tripletas enlazadas forman un gran **grafo** de conocimiento. Es la idea de las *autoridades* de toda la vida, pero a escala mundial: un mismo autor tiene un identificador único que comparten bibliotecas, archivos y enciclopedias.

## Cómo nombra las cosas Wikidata

En Wikidata, cada cosa tiene un código:

- Los **elementos** (personas, obras, lugares…) empiezan por **Q**: Federico García Lorca es `wd:Q41408` y Granada es `wd:Q8810`.
- Las **propiedades** empiezan por **P**: `wdt:P50` es *autor*, `wdt:P19` *lugar de nacimiento*, `wdt:P569` *fecha de nacimiento*, `wdt:P214` *identificador VIAF* y `wdt:P950` *identificador de la Biblioteca Nacional de España*.

Para saber el código de algo, búscalo en [wikidata.org](https://www.wikidata.org/): aparece junto al nombre.

## Tu primera consulta

SPARQL se parece a SQL: `SELECT` dice qué quieres ver y `WHERE` describe el patrón de tripletas que buscas. Las palabras que empiezan por `?` son **variables**: huecos que Wikidata rellena con todo lo que encaje.

<div class="consola" data-lang="sparql" markdown="0"><textarea>SELECT ?obra ?obraLabel WHERE {
  ?obra wdt:P50 wd:Q41408 .
  SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". }
}
LIMIT 50</textarea></div>

Léelo así: "busca todas las `?obra` cuyo autor (`wdt:P50`) es Lorca (`wd:Q41408`)". La línea `SERVICE wikibase:label` es un truco de Wikidata: por cada variable te da otra acabada en `Label` con el nombre legible, en español si existe y si no en inglés.

<div class="nota" markdown="1">
**Datos vivos.** Estas consultas van en directo a Wikidata, así que necesitas internet y los resultados pueden cambiar de un día para otro, porque la comunidad edita constantemente. Si algo tarda mucho, añade o reduce el `LIMIT`.
</div>

## Varias tripletas sobre el mismo sujeto

El punto y coma `;` permite seguir hablando del mismo sujeto sin repetirlo:

<div class="consola" data-lang="sparql" markdown="0"><textarea>SELECT ?nacimiento ?lugarLabel ?viaf ?bne WHERE {
  wd:Q41408 wdt:P569 ?nacimiento ;
            wdt:P19  ?lugar ;
            wdt:P214 ?viaf .
  OPTIONAL { wd:Q41408 wdt:P950 ?bne . }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "es". }
}</textarea></div>

`OPTIONAL` sirve para lo mismo que `LEFT JOIN` en SQL: si el dato no existe, la fila sale igualmente, con el hueco vacío.

Fíjate en el **identificador VIAF** y en el **de la BNE**: con ellos puedes saltar al registro de autoridad de cada biblioteca. Esto es el **control de autoridades** en la web de datos.

## Buscar por nombre en vez de por código

Si no sabes el código, puedes buscar por la **etiqueta** exacta (con su idioma, `@es`):

<div class="consola" data-lang="sparql" markdown="0"><textarea>SELECT ?persona ?descripcion WHERE {
  ?persona rdfs:label "Carmen Laforet"@es .
  OPTIONAL {
    ?persona schema:description ?descripcion .
    FILTER(LANG(?descripcion) = "es")
  }
}</textarea></div>

`FILTER` pone una condición, igual que el `WHERE` de SQL. Aquí se queda solo con la descripción en español.

## Ordenar y filtrar

Escritores (`wdt:P106 wd:Q36180`) nacidos en Granada, del más antiguo al más reciente:

<div class="consola" data-lang="sparql" markdown="0"><textarea>SELECT ?escritor ?escritorLabel ?nacimiento WHERE {
  ?escritor wdt:P106 wd:Q36180 ;
            wdt:P19  wd:Q8810 ;
            wdt:P569 ?nacimiento .
  SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". }
}
ORDER BY ?nacimiento
LIMIT 100</textarea></div>

¿Echas en falta a Lorca? Nació en **Fuente Vaqueros**, no en la ciudad de Granada. Los datos enlazados son muy precisos, y una consulta solo encuentra lo que encaja exactamente con el patrón.

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Saca las obras de <strong>Miguel de Cervantes</strong> sin saber su código: búscalo por su etiqueta y úsalo como autor.</p></div>

<div class="consola" data-lang="sparql" data-ejercicio markdown="0"><textarea># Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT ?obra ?obraLabel WHERE {
  ?autor rdfs:label "Miguel de Cervantes"@es .
  ?obra wdt:P50 ?autor .
  SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". }
}
LIMIT 100</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> ¿Cuántas obras de Lorca tiene registradas Wikidata? Pista: <code>SELECT (COUNT(?obra) AS ?total)</code>.</p></div>

<div class="consola" data-lang="sparql" data-ejercicio markdown="0"><textarea># Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT (COUNT(?obra) AS ?total) WHERE {
  ?obra wdt:P50 wd:Q41408 .
}</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3 (control de autoridades).</strong> Saca a la vez los identificadores <strong>VIAF</strong> y <strong>BNE</strong> de Carmen Laforet, Ana María Matute y Gloria Fuertes. Pista: <code>VALUES ?nombre { "Carmen Laforet"@es … }</code> recorre una lista de valores.</p></div>

<div class="consola" data-lang="sparql" data-ejercicio markdown="0"><textarea># Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT ?nombre ?autor ?viaf ?bne WHERE {
  VALUES ?nombre { "Carmen Laforet"@es "Ana María Matute"@es "Gloria Fuertes"@es }
  ?autor rdfs:label ?nombre ;
         wdt:P31 wd:Q5 .
  OPTIONAL { ?autor wdt:P214 ?viaf . }
  OPTIONAL { ?autor wdt:P950 ?bne . }
}</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 4.</strong> Modifica la consulta de los escritores nacidos en Granada para quedarte solo con los nacidos <strong>a partir de 1900</strong>. Pista: <code>FILTER(YEAR(?nacimiento) >= 1900)</code>.</p></div>

<div class="consola" data-lang="sparql" data-ejercicio markdown="0"><textarea># Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT ?escritor ?escritorLabel ?nacimiento WHERE {
  ?escritor wdt:P106 wd:Q36180 ;
            wdt:P19  wd:Q8810 ;
            wdt:P569 ?nacimiento .
  FILTER(YEAR(?nacimiento) >= 1900)
  SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". }
}
ORDER BY ?nacimiento</textarea></div>
