---
title: "Espacios de nombres: Dublin Core y MARCXML"
curso: xml
orden: 2
description: "Qué son los prefijos como dc: o marc:, cómo es por dentro un registro de repositorio y un registro MARC 21 en XML, y cómo consultarlos."
objetivos:
  - "Entender para qué sirven los espacios de nombres (namespaces)"
  - "Leer un registro Dublin Core de un repositorio"
  - "Reconocer los campos y subcampos de un registro MARCXML"
  - "Consultar ambos formatos con XPath usando prefijos"
---

En la lección anterior las etiquetas eran nuestras: `<titulo>`, `<autor>`… Pero cuando bibliotecas y repositorios **intercambian** registros, todos tienen que entender lo mismo por `title`. Para eso existen los **esquemas de metadatos** y los **espacios de nombres**.

## Espacios de nombres

Un **espacio de nombres** (*namespace*) es un identificador, con forma de URL, que dice a qué estándar pertenece una etiqueta. Se declara con `xmlns` y se asocia a un **prefijo**:

```xml
<oai_dc:dc xmlns:oai_dc="http://www.openarchives.org/OAI/2.0/oai_dc/"
           xmlns:dc="http://purl.org/dc/elements/1.1/">
  <dc:title>…</dc:title>
```

Así, `dc:title` significa "el elemento `title` **de Dublin Core**", y no el `title` de cualquier otro formato. El prefijo es solo una abreviatura: lo que cuenta es la URL.

## Dublin Core: el registro de un repositorio

**Dublin Core** tiene 15 elementos básicos (`title`, `creator`, `subject`, `description`, `publisher`, `date`, `type`, `format`, `identifier`, `language`, `rights`…). Es el formato mínimo que los repositorios institucionales intercambian por **OAI-PMH**, y el que recogen recolectores como RECOLECTA o OpenAIRE.

<div class="consola" data-lang="xpath" data-xml="dublin-core.xml" markdown="0"><textarea data-rol="consulta">//dc:creator</textarea></div>

Despliega el documento para verlo entero. Los elementos **se pueden repetir**: aquí hay dos `dc:creator` y tres `dc:subject`. Fíjate también en los valores de `dc:type` y `dc:rights`: son vocabularios controlados (*info:eu-repo*) que usan los repositorios europeos.

## MARCXML: MARC 21 en XML

El formato **MARC 21** organiza un registro bibliográfico en **campos** numerados de tres cifras, y cada campo en **subcampos** identificados con una letra. **MARCXML** es exactamente lo mismo, escrito en XML:

```xml
<datafield tag="245" ind1="1" ind2="0">
  <subfield code="a">Nada /</subfield>
  <subfield code="c">Carmen Laforet.</subfield>
</datafield>
```

Es el campo **245** (título), con el subcampo **$a** (título propiamente dicho) y el **$c** (mención de responsabilidad). Algunos campos frecuentes:

| Campo | Contenido |
|---|---|
| `020` | ISBN |
| `100` | Autor principal (persona) |
| `245` | Título y mención de responsabilidad |
| `264` | Publicación: $a lugar, $b editorial, $c fecha |
| `650` | Materia (término temático) |
| `651` | Materia (nombre geográfico) |
| `655` | Género o forma |

## Consultar MARCXML

Hay un detalle importante: el registro declara su espacio de nombres **sin prefijo** (`xmlns="http://www.loc.gov/MARC21/slim"`). Aun así, en XPath **hay que usar un prefijo** para referirse a sus elementos. En estas consolas el prefijo `marc:` ya está asociado a MARC 21:

<div class="consola" data-lang="xpath" data-xml="marc.xml" markdown="0"><textarea data-rol="consulta">//marc:datafield[@tag='264']/marc:subfield</textarea></div>

Prueba a quitar los `marc:` y verás que no encuentra nada. Es el error más típico al empezar con XML y espacios de nombres.

Para un subcampo concreto, se combinan dos predicados:

<div class="consola" data-lang="xpath" data-xml="marc.xml" markdown="0"><textarea data-rol="consulta">//marc:datafield[@tag='100']/marc:subfield[@code='d']</textarea></div>

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Saca el <strong>título propiamente dicho</strong> del registro MARC (campo 245, subcampo a).</p></div>

<div class="consola" data-lang="xpath" data-xml="marc.xml" data-ejercicio markdown="0"><textarea data-rol="consulta"></textarea><textarea data-rol="solucion">//marc:datafield[@tag='245']/marc:subfield[@code='a']</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Saca todas las <strong>materias temáticas</strong> (campo 650, subcampo a).</p></div>

<div class="consola" data-lang="xpath" data-xml="marc.xml" data-ejercicio markdown="0"><textarea data-rol="consulta"></textarea><textarea data-rol="solucion">//marc:datafield[@tag='650']/marc:subfield[@code='a']</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> ¿Cuántos campos de datos (<code>datafield</code>) tiene el registro MARC?</p></div>

<div class="consola" data-lang="xpath" data-xml="marc.xml" data-ejercicio markdown="0"><textarea data-rol="consulta"></textarea><textarea data-rol="solucion">count(//marc:datafield)</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 4.</strong> En el registro Dublin Core, saca todas las <strong>materias</strong>.</p></div>

<div class="consola" data-lang="xpath" data-xml="dublin-core.xml" data-ejercicio markdown="0"><textarea data-rol="consulta"></textarea><textarea data-rol="solucion">//dc:subject</textarea></div>
