---
layout: page
title: Sobre el blog
kicker: "00 · Generalidades"
description: "Quién escribe Bits & Fichas y de qué va todo esto."
permalink: /sobre/
---

**Bits & Fichas** es un blog sobre inteligencia artificial y programación aplicadas a la **Información y la Documentación**: bibliotecas, archivos, centros de documentación, catálogos y datos.

## Quién escribe

Escribe aquí quién eres: qué estudias, a qué te dedicas y por qué te interesa este cruce entre tecnología y documentación.

## Cómo está organizado

Los artículos están clasificados con la **CDU** (Clasificación Decimal Universal), como los libros de una biblioteca:

{% for s in site.data.secciones %}
- <strong style="color: {{ s.color }}">{{ s.cdu }} · {{ s.nombre }}</strong>: {{ s.descripcion }}
{%- endfor %}

Además están los [cursillos]({{ '/cursos/' | relative_url }}), con lecciones en orden y ejercicios, y una página de [recursos]({{ '/recursos/' | relative_url }}).

## Seguir el blog

- **Avisos**: el botón *Avisarme* te manda una notificación con cada artículo o lección nueva.
- **RSS**: añade [`feed.xml`]({{ '/feed.xml' | relative_url }}) a tu lector de noticias.
- **Comentarios**: al final de cada artículo y lección, con tu cuenta de GitHub.

## Contacto

Pon aquí tu correo o tus redes.
