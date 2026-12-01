---
title: "Prompts para catalogar, resumir e indizar"
curso: ia
orden: 2
description: "Cómo pedirle las cosas a una IA para que el resultado sirva: contexto, tarea, formato y ejemplos. Con plantillas para tareas documentales."
objetivos:
  - "Escribir prompts con contexto, tarea, formato y restricciones"
  - "Usar ejemplos para fijar el formato de la respuesta"
  - "Aplicarlo a resúmenes, palabras clave y clasificación"
  - "Revisar siempre el resultado"
---

Un **prompt** es la instrucción que le das a una IA. La diferencia entre un resultado inútil y uno que te ahorra una hora suele estar en cómo se pide. La buena noticia: un buen prompt se parece mucho a un buen **encargo** a una persona.

## Las cuatro piezas de un buen prompt

1. **Contexto**: quién eres y para qué es. *"Trabajo en la biblioteca de una facultad de Comunicación."*
2. **Tarea**: qué tiene que hacer, concreto. *"Propón 5 palabras clave para este resumen."*
3. **Formato**: cómo quieres la respuesta. *"Una por línea, en minúsculas, sin explicación."*
4. **Restricciones**: qué no debe hacer. *"Usa solo términos que aparezcan en el texto o sean sinónimos directos. No inventes datos."*

Compara:

```text
Dame palabras clave.
```

```text
Trabajo en el repositorio de una universidad. Propón 5 palabras clave
en español para el resumen que pego abajo. Formato: una por línea,
en minúsculas. Usa términos que describan el tema principal, no la
metodología. No añadas explicaciones.

Resumen: «…»
```

## Dar ejemplos (few-shot)

Si necesitas un formato muy concreto, lo más eficaz es **enseñar un ejemplo** de entrada y salida. La IA imita el patrón:

```text
Convierte cada nombre al formato de encabezamiento «Apellidos, Nombre».

Ejemplo:
Entrada: Federico García Lorca
Salida: García Lorca, Federico

Ahora estos:
Ana María Matute
Benito Pérez Galdós
```

Fíjate en que aquí la IA puede resolver el problema de los nombres compuestos que nos dio guerra en Python y en las expresiones regulares… **pero puede equivocarse**, así que se revisa.

## Plantillas para tareas documentales

**Resumen:**

```text
Resume el siguiente texto en un máximo de 100 palabras, en español,
en tercera persona, para el campo «resumen» de un registro bibliográfico.
No añadas información que no esté en el texto.
```

**Clasificación con categorías cerradas:**

```text
Clasifica cada título en UNA de estas categorías: Novela, Poesía,
Teatro, Ensayo. Si no estás seguro, responde «Revisar».
Formato: título | categoría
```

**Extracción de datos de un texto:**

```text
Del siguiente texto, extrae autor, título, año y editorial.
Devuélvelo en JSON con las claves autor, titulo, anio, editorial.
Si un dato no aparece en el texto, pon null. No lo deduzcas.
```

La instrucción "si no aparece, pon null" es clave: reduce mucho las invenciones.

<div class="nota" markdown="1">
**Datos personales y confidenciales:** no pegues en una IA datos de usuarios (nombres de socios, préstamos, direcciones) ni documentos con restricciones de acceso, salvo que tu institución lo permita expresamente con una herramienta aprobada.
</div>

## Comprueba lo que has aprendido

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 1.","pregunta":"¿Cuál de estos prompts dará un resultado más útil para un registro de repositorio?","opciones":["Resume esto.","Hazme un resumen bueno y profesional.","Resume el texto en 100 palabras como máximo, en tercera persona, para el campo resumen de un repositorio. No añadas datos que no estén en el texto.","Resume esto como lo haría un experto en todo."],"correcta":2,"explicacion":"Exacto: tiene contexto (repositorio), tarea concreta, formato (100 palabras, tercera persona) y una restricción clave (no inventar).","pistas":{"0":"Le falta todo: para qué es, qué extensión, qué formato…","1":"«Bueno y profesional» es vago: la IA no sabe qué significa para ti.","3":"Pedirle que actúe como «experto en todo» no aporta contexto concreto."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 2.","pregunta":"Quieres que la IA devuelva siempre el mismo formato exacto, «Apellidos, Nombre». ¿Qué técnica es la más eficaz?","opciones":["Escribir la instrucción en mayúsculas","Darle uno o varios ejemplos de entrada y salida (few-shot)","Pedírselo varias veces seguidas en la misma frase","Decirle que es muy importante para tu trabajo"],"correcta":1,"explicacion":"Correcto: los ejemplos fijan el patrón mucho mejor que cualquier descripción. Es la técnica más útil cuando el formato importa.","pistas":{"0":"Las mayúsculas no explican el formato que quieres.","2":"Repetir no aclara nada; un ejemplo sí.","3":"No hace daño, pero no le enseña el formato."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 3.","pregunta":"Pides a una IA que extraiga la editorial de una reseña, pero la reseña no la menciona. ¿Qué instrucción evita que se la invente?","opciones":["«Responde rápido»","«Si un dato no aparece en el texto, pon null y no lo deduzcas»","«Usa tu conocimiento para completar lo que falte»","«Sé creativo»"],"correcta":1,"explicacion":"Eso es: le das una salida legítima (null) para cuando el dato no está, en vez de empujarla a rellenar el hueco con algo plausible.","pistas":{"2":"Eso es justo lo contrario: le estás pidiendo que complete con lo que «suene» bien.","3":"La creatividad es lo último que quieres en una extracción de datos."}}</textarea></div>
