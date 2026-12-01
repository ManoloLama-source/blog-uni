---
title: "Ética, sesgos, privacidad y derechos de autor"
curso: ia
orden: 3
description: "Lo que un profesional de la información debe tener en cuenta antes de usar IA: sesgos, datos personales, propiedad intelectual y transparencia."
objetivos:
  - "Reconocer los sesgos de los modelos y su impacto en colecciones y usuarios"
  - "Proteger los datos personales de los usuarios"
  - "Tener en cuenta los derechos de autor de lo que se introduce y se genera"
  - "Ser transparente sobre el uso de IA"
---

Las bibliotecas y los archivos tienen una larga tradición ética: **acceso libre a la información, privacidad de los usuarios, neutralidad, respeto a los derechos de autor**. Usar IA no cambia esos principios; les da situaciones nuevas.

## Sesgos

Un modelo aprende de textos que reflejan quién ha escrito más, en qué idiomas y desde qué países. Por eso puede:

- Conocer mucho mejor a autores en inglés que a autoras en catalán o en lenguas indígenas.
- Proponer encabezamientos o clasificaciones que reproducen visiones antiguas o estereotipadas.
- Tratar peor las variantes del español que menos aparecen en internet.

Es el mismo problema que en el curso de SPARQL viste con los datos de Wikidata: **lo que no está documentado, no existe para la máquina**. Un profesional de la información tiene que detectarlo y compensarlo.

## Privacidad

La confidencialidad de lo que lee cada usuario es un principio básico de las bibliotecas. Antes de usar una herramienta de IA:

- No introduzcas **datos personales** (nombres, préstamos, consultas de usuarios) salvo con herramientas aprobadas por tu institución y con base legal según el RGPD.
- Comprueba si el servicio **guarda o reutiliza** lo que escribes para entrenar sus modelos.
- Ante la duda, **anonimiza**: quita nombres y datos que identifiquen.

## Derechos de autor

Dos preguntas distintas:

1. **Lo que introduces**: subir un libro o un artículo completo con derechos a un servicio externo puede no estar permitido por la licencia. Fíjate en las condiciones de uso de tus recursos electrónicos.
2. **Lo que se genera**: la autoría y la protección de los textos e imágenes generados por IA es un tema jurídico en evolución. Lo prudente es tratar el resultado como un **borrador** que tú revisas, transformas y del que te responsabilizas.

## Transparencia

Si un resumen, una traducción o una clasificación de tu catálogo se ha hecho con ayuda de IA, **dilo**: en una nota del registro, en la política de la web o en la metodología de tu trabajo. Muchas universidades ya tienen guías sobre cómo declarar el uso de IA en trabajos académicos: consulta la de la tuya.

En la Unión Europea, además, el **Reglamento de Inteligencia Artificial** establece obligaciones según el nivel de riesgo de cada sistema, incluidas obligaciones de transparencia. Es un tema que va a estar muy presente en la profesión en los próximos años.

## Comprueba lo que has aprendido

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 1.","pregunta":"Quieres que una IA te ayude a analizar las consultas que hacen los usuarios en el mostrador de referencia. ¿Qué es lo primero?","opciones":["Pegar el registro completo con nombres y correos para que el análisis sea más preciso","Quitar los datos que identifican a las personas y usar una herramienta aprobada por la institución","Pedir a la IA que borre los datos cuando termine","Hacerlo desde tu cuenta personal para no implicar a la biblioteca"],"correcta":1,"explicacion":"Correcto: anonimizar y usar herramientas aprobadas protege la privacidad de los usuarios, un principio básico de la profesión y una obligación legal (RGPD).","pistas":{"0":"Esos datos son personales: no hacen falta para el análisis y su tratamiento tiene requisitos legales.","2":"No puedes estar seguro de qué hace el servicio con los datos una vez enviados.","3":"Usar una cuenta personal empeora el problema: los datos salen de la institución sin control."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 2.","pregunta":"Una IA propone encabezamientos de materia para un fondo sobre pueblos indígenas y algunos usan términos que hoy se consideran ofensivos. ¿Por qué puede pasar?","opciones":["Porque la IA tiene opiniones propias sobre el tema","Porque ha aprendido de textos, incluidos catálogos antiguos, que usaban esos términos","Porque los encabezamientos de materia siempre son ofensivos","Porque el prompt estaba en español"],"correcta":1,"explicacion":"Eso es: el modelo reproduce los sesgos de sus textos de entrenamiento, incluidos vocabularios históricos. Por eso la revisión profesional es imprescindible.","pistas":{"0":"El modelo no tiene opiniones: reproduce patrones de los textos con los que aprendió.","2":"Los vocabularios se revisan y actualizan precisamente para evitarlo.","3":"El idioma del prompt no es la causa."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 3.","pregunta":"Has usado IA para traducir los resúmenes de 200 registros del repositorio, y los has revisado. ¿Qué es lo más adecuado?","opciones":["No decir nada: ya están revisados","Indicar en los registros o en la política del repositorio que se tradujeron con ayuda de IA y se revisaron","Borrar los resúmenes originales para evitar duplicados","Poner como autor del resumen el nombre de la herramienta"],"correcta":1,"explicacion":"Correcto: la transparencia sobre el uso de IA genera confianza y permite a los usuarios valorar la información.","pistas":{"0":"Aunque estén revisados, los usuarios tienen derecho a saber cómo se generaron.","2":"Los originales son la fuente: se conservan siempre.","3":"La herramienta no es autora; lo adecuado es una nota de procedencia."}}</textarea></div>
