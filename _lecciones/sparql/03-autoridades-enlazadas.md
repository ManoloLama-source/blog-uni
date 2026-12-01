---
title: "Control de autoridades enlazado: VIAF, BNE, ISNI y LC"
curso: sparql
orden: 3
description: "Wikidata como gran «registro de autoridades» que conecta los de muchas bibliotecas. Saca identificadores, construye enlaces y detecta huecos."
objetivos:
  - "Obtener varios identificadores de autoridad de una persona"
  - "Construir enlaces a los catálogos con CONCAT e IRI"
  - "Detectar datos que faltan con FILTER NOT EXISTS"
  - "Entender el papel de Wikidata en los datos enlazados de bibliotecas"
---

Una de las cosas más útiles de Wikidata para una biblioteca es que **conecta los registros de autoridad** de muchas instituciones. Para una misma persona puedes encontrar su identificador en VIAF, en la Biblioteca Nacional de España, en la Biblioteca del Congreso de EE. UU., en la Bibliothèque nationale de France o en ISNI.

| Propiedad | Identificador |
|---|---|
| `wdt:P214` | VIAF (fichero virtual de autoridades internacional) |
| `wdt:P950` | Biblioteca Nacional de España |
| `wdt:P244` | Library of Congress |
| `wdt:P268` | Bibliothèque nationale de France |
| `wdt:P213` | ISNI |

## Todos los identificadores de una persona

<div class="consola" data-lang="sparql" markdown="0"><textarea>SELECT ?viaf ?bne ?lc ?bnf ?isni WHERE {
  OPTIONAL { wd:Q41408 wdt:P214 ?viaf . }
  OPTIONAL { wd:Q41408 wdt:P950 ?bne . }
  OPTIONAL { wd:Q41408 wdt:P244 ?lc . }
  OPTIONAL { wd:Q41408 wdt:P268 ?bnf . }
  OPTIONAL { wd:Q41408 wdt:P213 ?isni . }
}</textarea></div>

Cada `OPTIONAL` va por separado: si falta uno, los demás siguen saliendo.

## De identificador a enlace

Un identificador solo es útil si te lleva al registro. Con `CONCAT` construyes la dirección y con `IRI` la conviertes en un enlace:

<div class="consola" data-lang="sparql" markdown="0"><textarea>SELECT ?nombre ?enlaceVIAF WHERE {
  VALUES ?nombre { "Carmen Laforet"@es "Gloria Fuertes"@es "Ana María Matute"@es }
  ?autor rdfs:label ?nombre ;
         wdt:P31 wd:Q5 ;
         wdt:P214 ?viaf .
  BIND(IRI(CONCAT("https://viaf.org/viaf/", ?viaf)) AS ?enlaceVIAF)
}</textarea></div>

Pulsa los enlaces del resultado: te llevan al registro de cada autora en VIAF, donde a su vez se ven las formas de su nombre en decenas de bibliotecas.

## Detectar huecos: FILTER NOT EXISTS

¿Qué escritores nacidos en Granada **no tienen** identificador de la BNE en Wikidata? Son candidatos a revisar (o a añadir, si se encuentran):

<div class="consola" data-lang="sparql" markdown="0"><textarea>SELECT ?persona ?personaLabel WHERE {
  ?persona wdt:P106 wd:Q36180 ;
           wdt:P19  wd:Q8810 .
  FILTER NOT EXISTS { ?persona wdt:P950 ?bne . }
  SERVICE wikibase:label { bd:serviceParam wikibase:language "es,en". }
}
LIMIT 50</textarea></div>

Este es un uso real: muchas bibliotecas organizan **editatones** para completar Wikidata con los datos de sus catálogos y mejorar la visibilidad de sus autores.

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Saca el identificador <strong>ISNI</strong> y el de la <strong>Library of Congress</strong> de Julio Cortázar (búscalo por su etiqueta).</p></div>

<div class="consola" data-lang="sparql" data-ejercicio markdown="0"><textarea># Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT ?isni ?lc WHERE {
  ?autor rdfs:label "Julio Cortázar"@es ;
         wdt:P31 wd:Q5 .
  OPTIONAL { ?autor wdt:P213 ?isni . }
  OPTIONAL { ?autor wdt:P244 ?lc . }
}</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Construye el <strong>enlace a la BNE</strong> de Lorca. Los registros de autoridad de la BNE están en <code>https://datos.bne.es/resource/</code> seguido del identificador.</p></div>

<div class="consola" data-lang="sparql" data-ejercicio markdown="0"><textarea># Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT ?enlace WHERE {
  wd:Q41408 wdt:P950 ?bne .
  BIND(IRI(CONCAT("https://datos.bne.es/resource/", ?bne)) AS ?enlace)
}</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3 (reto).</strong> ¿Cuántos escritores nacidos en Granada <strong>no</strong> tienen identificador VIAF en Wikidata? Devuelve solo el número.</p></div>

<div class="consola" data-lang="sparql" data-ejercicio markdown="0"><textarea># Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT (COUNT(?persona) AS ?sinVIAF) WHERE {
  ?persona wdt:P106 wd:Q36180 ;
           wdt:P19  wd:Q8810 .
  FILTER NOT EXISTS { ?persona wdt:P214 ?viaf . }
}</textarea></div>
