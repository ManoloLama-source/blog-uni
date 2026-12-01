---
# ============================================================
#  PLANTILLA DE ARTÍCULO
#  1. Copia este archivo a la carpeta _posts
#  2. Ponle de nombre:  AAAA-MM-DD-titulo-corto.md
#     ejemplo: 2026-12-10-ia-para-catalogar.md
#     (la fecha no puede ser futura o no se publica)
#  3. Rellena los campos y escribe el artículo.
# ============================================================

title: "Título del artículo"
description: "Una o dos frases que resumen el artículo (sale en la ficha de la portada y en Google)."

# Sección: ia | programacion | datos | documentacion | recursos
seccion: ia

# Etiquetas (opcional)
tags: [ia, catalogación]

# Nivel (opcional): Básico | Intermedio | Avanzado
nivel: Básico

# Imagen de portada (opcional): súbela a assets/img/
# image: /assets/img/nombre.jpg
# image_alt: "Descripción de la imagen"
# image_credit: "Imagen: autor / fuente"

# Pon consola: true si quieres usar la consola SQL en este artículo
# consola: true

# Fuentes (recomendado)
fuentes:
  - nombre: "Título del artículo o web"
    url: "https://..."
---

Primer párrafo: de qué va el artículo y por qué le interesa a alguien de Información y Documentación.

## Primer apartado

Texto normal. **Negrita**, *cursiva*, [un enlace](https://...).

Código con colores (cambia `python` por `sql`, `javascript`, `bash`…):

```python
for libro in catalogo:
    print(libro["titulo"])
```

<div class="nota" markdown="1">
**Nota.** Un recuadro azul para aclaraciones.
</div>

<div class="ojo" markdown="1">
**Ojo.** Un recuadro amarillo para advertencias.
</div>

Consola ejecutable (sql, python, js, sparql, html, regex o xpath) (solo si pusiste `consola: true` arriba):

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT titulo FROM libros LIMIT 5;</textarea></div>

## Conclusión

Cierra con una idea clara o con una pregunta para los comentarios.
