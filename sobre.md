---
layout: page
title: Sobre el blog
cdu: "00"
rotulo: "Generalidades"
clase: "pagina--sobre"
description: "Quién escribe Bits & Fichas y de qué va todo esto."
permalink: /sobre/
---

**Bits & Fichas** es un blog sobre inteligencia artificial y programación aplicadas a la **Información y la Documentación**: bibliotecas, archivos, centros de documentación, catálogos y datos.

## Quién escribe

Soy **{{ site.author }}**, estudiante de **Información y Documentación**.

Aquí cuento lo que voy aprendiendo sobre inteligencia artificial, bases de datos y programación, siempre con ejemplos de bibliotecas, archivos y catálogos. La idea es sencilla: quien sabe organizar la información y además sabe un poco de código tiene ventaja.

## Cómo está organizado

Los artículos están clasificados con la **CDU** (Clasificación Decimal Universal), como los libros de una biblioteca:

<ul class="fichas-cdu">
{%- for s in site.data.secciones -%}
<li style="--sec: {{ s.color }}"><a href="{{ '/' | relative_url }}#{{ s.id }}"><b>{{ s.cdu }}</b><strong>{{ s.nombre }}</strong><span>{{ s.descripcion }}</span></a></li>
{%- endfor -%}
</ul>

Además están los [cursillos]({{ '/cursos/' | relative_url }}), con lecciones en orden y ejercicios, y una página de [recursos]({{ '/recursos/' | relative_url }}).

## Seguir el blog

- **Avisos**: el botón *Avisarme* te manda una notificación con cada artículo o lección nueva.
- **Comentarios**: al final de cada artículo y lección, con tu cuenta de GitHub.
