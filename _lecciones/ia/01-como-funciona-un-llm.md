---
title: "Cómo funciona un modelo de lenguaje (sin matemáticas)"
curso: ia
orden: 1
description: "Tokens, predicción de la siguiente palabra, entrenamiento y alucinaciones. Lo justo para usar la IA con criterio en un centro de documentación."
objetivos:
  - "Entender qué hace un modelo de lenguaje: predecir texto"
  - "Saber qué es un token y por qué importa"
  - "Entender por qué la IA a veces se inventa cosas"
  - "Distinguir para qué sirve y para qué no"
---

Los asistentes de IA que escriben, resumen o traducen se basan en **modelos de lenguaje** (en inglés, *LLM*, *large language models*). No hace falta saber matemáticas para entender lo esencial, y entenderlo es lo que te permite usarlos bien… y saber cuándo no fiarte.

## La idea central: predecir lo que viene después

Un modelo de lenguaje hace, en el fondo, una sola cosa: **dado un texto, calcula qué fragmento es más probable que venga a continuación**. Lo añade, y repite. Así, fragmento a fragmento, escribe respuestas enteras.

Si le das "La capital de Francia es", lo más probable que venga después es "París". No porque el modelo "consulte" un dato, sino porque en los textos con los que se entrenó esa continuación aparece muchísimas veces.

## Tokens: las piezas del texto

El modelo no trabaja con letras ni con palabras exactas, sino con **tokens**: trozos de texto que pueden ser una palabra entera, parte de una palabra o un signo. "Biblioteca" puede ser uno o varios tokens según el modelo. Esto importa porque:

- Los límites de tamaño de los modelos (cuánto texto puedes darle de una vez) se miden en tokens.
- Los servicios de pago suelen cobrar por tokens.
- Las palabras poco frecuentes, los nombres propios raros o los códigos (como una signatura o un ISBN) se dividen en muchos tokens y el modelo los maneja peor.

## Entrenamiento: aprender de enormes cantidades de texto

Para aprender esas probabilidades, el modelo se **entrena** con cantidades gigantescas de texto. Después se ajusta para que siga instrucciones y responda de forma útil y segura. De ahí salen dos consecuencias importantes:

- El modelo **sabe lo que había en sus textos de entrenamiento**, hasta una fecha de corte. Lo posterior no lo sabe, salvo que la herramienta pueda buscar en internet o en tus documentos.
- Los **sesgos** de esos textos (qué idiomas, qué países, qué autores aparecen más) pasan al modelo.

## Alucinaciones: cuando suena bien pero es falso

Como el modelo genera el texto **más plausible**, a veces produce algo que *suena* correcto pero es falso: una referencia bibliográfica que no existe, un ISBN inventado, una cita que nadie dijo. A esto se le llama **alucinación**.

<div class="ojo" markdown="1">
**Regla de oro para documentalistas:** todo dato concreto que salga de una IA (una referencia, una fecha, un identificador, una cita) **se verifica en una fuente fiable** antes de usarlo. El catálogo, la base de datos o el documento original mandan.
</div>

## Entonces, ¿para qué sirve?

Es muy bueno en tareas de **lenguaje** donde tú puedes revisar el resultado: resumir, proponer palabras clave, reformular, traducir, clasificar textos en categorías que tú defines, extraer datos de un texto que le das, o escribir un primer borrador. Es poco fiable como **fuente** de datos: ahí, mejor un catálogo o una base de datos.

## Comprueba lo que has aprendido

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 1.","pregunta":"¿Qué hace, en esencia, un modelo de lenguaje cuando responde?","opciones":["Busca la respuesta en una base de datos de hechos verificados","Predice, fragmento a fragmento, el texto más probable a continuación","Copia literalmente párrafos de los libros con los que se entrenó","Consulta a una persona experta en tiempo real"],"correcta":1,"explicacion":"Eso es: genera texto prediciendo la continuación más probable. Por eso puede ser muy fluido y, a la vez, equivocarse con datos concretos.","pistas":{"0":"No consulta una base de datos de hechos: ahí está precisamente el origen de las alucinaciones.","2":"No copia textos: genera texto nuevo a partir de probabilidades aprendidas.","3":"No hay ninguna persona detrás de cada respuesta."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 2.","pregunta":"Una IA te da una referencia bibliográfica perfecta para tu trabajo, con autor, año, revista y DOI. ¿Qué haces?","opciones":["La copio tal cual: si tiene DOI, es que existe","La busco en el catálogo, en una base de datos o en doi.org antes de usarla","La pido otra vez y, si sale igual, es que es correcta","La uso, pero solo en la bibliografía, no en el texto"],"correcta":1,"explicacion":"Correcto. Las referencias inventadas son una de las alucinaciones más comunes, y pueden incluir un DOI con aspecto real. Siempre se verifican en una fuente fiable.","pistas":{"0":"Un DOI también se puede inventar: tiene una forma fácil de imitar (como viste en el curso de expresiones regulares).","2":"Que la repita no la hace verdadera: el modelo puede insistir en el mismo error.","3":"Una referencia falsa en la bibliografía sigue siendo un error grave."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 3.","pregunta":"¿En cuál de estas tareas es más útil y segura la IA en una biblioteca?","opciones":["Saber cuántos ejemplares de un libro hay en la biblioteca ahora mismo","Proponer palabras clave para un resumen que tú le das, y que luego revisas","Confirmar la fecha exacta de nacimiento de un autor poco conocido","Decidir qué libros expurgar sin que nadie lo revise"],"correcta":1,"explicacion":"Exacto: trabaja sobre un texto que tú le das, y tú revisas el resultado. Los datos concretos (ejemplares, fechas) salen mejor de un catálogo o una base de datos, y las decisiones importantes las toma una persona.","pistas":{"0":"Ese dato está en el catálogo, no en el modelo: el modelo no sabe qué tienes en tus estanterías.","2":"Con autores poco conocidos es fácil que se invente la fecha. Mejor un registro de autoridades.","3":"Una decisión así necesita criterio profesional y revisión humana."}}</textarea></div>
