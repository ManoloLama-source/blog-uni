---
title: "Expresiones regulares para limpiar datos"
codigo: regex
lenguaje: Regex
orden: 3
color: "#c98a12"
nivel: "Desde cero"
duracion: "≈ 1 hora"
practica: true
description: "El «buscar y reemplazar» con superpoderes: encuentra fechas, ISBN o signaturas y normaliza miles de registros de golpe."
ejemplo: "(\\p{L}+) (\\p{L}+)  →  $2, $1"
proximas:
  - "Validar ISBN, ISSN y DOI"
  - "Regex en OpenRefine, en Python y en tu editor de texto"
  - "Proyecto: normalizar un listado de autores"
---

## ¿Para qué sirve?

Las expresiones regulares (*regex*) describen **patrones de texto**: "cuatro cifras seguidas", "algo que parece un correo", "un apellido seguido de una coma". Con ellas puedes buscar y corregir datos en masa.

Funcionan casi igual en todas partes: OpenRefine, Python, JavaScript, bases de datos, LibreOffice, Notepad++, VS Code… Lo que aprendas aquí te sirve en todos ellos.

## Cómo funciona

Las consolas de este curso **se actualizan mientras escribes**: cambias el patrón y las coincidencias se resaltan al momento. Algunas tienen además un campo **Reemplazar por** para ver cómo quedaría el texto corregido.
