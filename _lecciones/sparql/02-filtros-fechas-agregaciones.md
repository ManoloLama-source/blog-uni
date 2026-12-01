---
title: "Filtros, fechas y recuentos"
curso: sparql
orden: 2
description: "Filtra por fechas y textos, cuenta y agrupa resultados, y descubre cuántas escritoras granadinas registra Wikidata."
objetivos:
  - "Filtrar con FILTER: números, fechas y texto"
  - "Trabajar con fechas: YEAR() y comparaciones"
  - "Contar y agrupar con COUNT y GROUP BY"
  - "Ordenar y limitar resultados"
---

En la lección anterior aprendiste a escribir patrones de tripletas. Ahora vas a hacer con Wikidata lo mismo que con SQL: **filtrar, contar y agrupar**. Muchas palabras son las mismas (`ORDER BY`, `GROUP BY`, `COUNT`, `LIMIT`), así que si has hecho el curso de SQL te resultará familiar.

## FILTER con fechas

Las fechas de Wikidata son valores completos (día, mes, año). Con `YEAR()` te quedas con el año:

<div class="consola" data-lang="sparql" markdown="0"><textarea>SELECT ?obra ?obraLabel ?anio WHERE {
  ?obra wdt:P50 wd:Q41408 ;
        wdt:P577 ?fecha .
  BIND(YEAR(?fecha) AS ?anio)
  FILTER(?anio < 1930)
  SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". }
}
ORDER BY ?anio</textarea></div>

- `wdt:P577` es la **fecha de publicación**.
- `BIND(… AS ?anio)` crea una variable nueva a partir de un cálculo.
- `FILTER` se queda solo con las filas que cumplen la condición.

## FILTER con texto

Para buscar dentro de un texto se usan `CONTAINS`, `STRSTARTS` o `REGEX` (sí, las expresiones regulares del otro curso también funcionan aquí):

<div class="consola" data-lang="sparql" markdown="0"><textarea>SELECT ?obra ?titulo WHERE {
  ?obra wdt:P50 wd:Q41408 ;
        rdfs:label ?titulo .
  FILTER(LANG(?titulo) = "es")
  FILTER(CONTAINS(LCASE(?titulo), "sangre") || CONTAINS(LCASE(?titulo), "romance"))
}</textarea></div>

`LCASE()` pasa a minúsculas, y `||` significa **o** (`&&` sería **y**).

## Contar y agrupar

¿Cuántos escritores y cuántas escritoras nacidos en Granada registra Wikidata? `wdt:P21` es *sexo o género*:

<div class="consola" data-lang="sparql" markdown="0"><textarea>SELECT ?generoLabel (COUNT(?persona) AS ?total) WHERE {
  ?persona wdt:P106 wd:Q36180 ;
           wdt:P19  wd:Q8810 ;
           wdt:P21  ?genero .
  SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". }
}
GROUP BY ?generoLabel
ORDER BY DESC(?total)</textarea></div>

Este tipo de consulta se usa en estudios sobre **brechas de género** en los datos abiertos: los resultados dicen tanto de la realidad histórica como de qué se ha documentado en Wikidata y qué no.

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Lista las obras de Lorca (<code>wd:Q41408</code>) publicadas <strong>a partir de 1930</strong>, con su nombre y su año.</p></div>

<div class="consola" data-lang="sparql" data-ejercicio markdown="0"><textarea># Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT ?obra ?obraLabel ?anio WHERE {
  ?obra wdt:P50 wd:Q41408 ;
        wdt:P577 ?fecha .
  BIND(YEAR(?fecha) AS ?anio)
  FILTER(?anio >= 1930)
  SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". }
}</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> ¿Cuántas <strong>escritoras</strong> (<code>wdt:P21 wd:Q6581072</code>) nacidas en Granada registra Wikidata? Devuelve solo el número.</p></div>

<div class="consola" data-lang="sparql" data-ejercicio markdown="0"><textarea># Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT (COUNT(?persona) AS ?total) WHERE {
  ?persona wdt:P106 wd:Q36180 ;
           wdt:P19  wd:Q8810 ;
           wdt:P21  wd:Q6581072 .
}</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3 (reto).</strong> Cuenta cuántas obras tiene registradas cada uno de estos autores: Lorca (<code>wd:Q41408</code>), Laforet y Cortázar (búscalos por etiqueta). Pista: <code>VALUES ?nombre { … }</code>, <code>rdfs:label</code>, <code>GROUP BY ?nombre</code>.</p></div>

<div class="consola" data-lang="sparql" data-ejercicio markdown="0"><textarea># Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT ?nombre (COUNT(?obra) AS ?obras) WHERE {
  VALUES ?nombre { "Federico García Lorca"@es "Carmen Laforet"@es "Julio Cortázar"@es }
  ?autor rdfs:label ?nombre ;
         wdt:P31 wd:Q5 .
  ?obra wdt:P50 ?autor .
}
GROUP BY ?nombre</textarea></div>
