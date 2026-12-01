---
title: "Bibliometría con bibliometrix"
curso: r
orden: 2
description: "Exporta registros de Scopus o Web of Science, impórtalos en R y obtén en minutos la producción anual, los autores más productivos y las revistas principales."
objetivos:
  - "Saber qué mide la bibliometría y para qué se usa"
  - "Exportar registros desde Scopus o Web of Science"
  - "Importarlos y analizarlos con bibliometrix"
  - "Usar biblioshiny, la interfaz sin código"
---

La **bibliometría** aplica la estadística a la producción científica: cuántos artículos se publican sobre un tema, quién publica más, qué revistas concentran la investigación, quién colabora con quién y cómo se citan. Es una de las salidas profesionales más claras de Información y Documentación: la usan los servicios de apoyo a la investigación de las universidades, las agencias de evaluación y los propios grupos de investigación.

## 1. Conseguir los datos

Los datos salen de las grandes bases de datos de citas, a las que normalmente accedes con la suscripción de tu universidad:

- **Scopus**: haz la búsqueda, selecciona los resultados y usa **Exportar → CSV**, marcando todos los campos (incluidas las referencias citadas si vas a analizar citas).
- **Web of Science**: **Export → Plain text file**, con *Full Record and Cited References*.

<div class="nota" markdown="1">
**Haz una buena búsqueda primero.** La calidad del análisis depende de la estrategia de búsqueda: términos, sinónimos, operadores booleanos, campos y años. Es exactamente lo que se trabaja en las asignaturas de fuentes y recuperación de información.
</div>

## 2. Importar con bibliometrix

**bibliometrix** es un paquete de R creado específicamente para bibliometría. Se instala una vez y se carga en cada sesión:

```r
install.packages("bibliometrix")   # solo la primera vez
library(bibliometrix)

# Desde Scopus (CSV)
M <- convert2df(file = "scopus.csv", dbsource = "scopus", format = "csv")

# O desde Web of Science (texto plano)
M <- convert2df(file = "savedrecs.txt", dbsource = "wos", format = "plaintext")

nrow(M)   # número de documentos importados
```

`convert2df()` convierte la exportación en un **data frame** con un formato común (cada columna es un campo: autores, título, revista, año, citas…), da igual de qué base de datos venga.

## 3. Análisis descriptivo

```r
resultados <- biblioAnalysis(M, sep = ";")
summary(resultados, k = 10)
plot(x = resultados, k = 10)
```

Con esas tres líneas obtienes:

- **Información general**: número de documentos, fuentes, autores, periodo y media de citas.
- **Producción científica anual** y su tasa de crecimiento.
- **Autores más productivos** (los 10 primeros, por `k = 10`).
- **Fuentes (revistas) más relevantes**.
- **Países** de los autores y nivel de colaboración internacional.
- **Documentos más citados**.

`plot()` dibuja los gráficos principales: autores, países, producción anual y citas por año.

## 4. biblioshiny: sin escribir código

Si prefieres una interfaz gráfica, bibliometrix incluye **biblioshiny**, una aplicación web que se abre en tu navegador:

```r
library(bibliometrix)
biblioshiny()
```

Desde ahí cargas el archivo, y con menús generas tablas, gráficos, **mapas de palabras clave**, **redes de coautoría** y **mapas temáticos**, y los descargas para tu trabajo.

## Comprueba lo que has aprendido

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 1.","pregunta":"¿Para qué sirve la función convert2df() de bibliometrix?","opciones":["Para descargar artículos de Scopus automáticamente","Para convertir la exportación de Scopus o Web of Science en una tabla con formato común","Para calcular el índice h de un autor","Para dibujar redes de coautoría"],"correcta":1,"explicacion":"Correcto: importa el archivo exportado y lo deja como un data frame homogéneo, venga de la base de datos que venga.","pistas":{"0":"Los datos los exportas tú desde la base de datos; bibliometrix no se conecta a ella.","2":"Los indicadores se calculan después, con biblioAnalysis() y otras funciones.","3":"Las redes se hacen después, por ejemplo con biblioshiny."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 2.","pregunta":"En summary(resultados, k = 10), ¿qué indica k = 10?","opciones":["Que analice solo los 10 primeros documentos","Que muestre los 10 primeros elementos de cada ranking (autores, revistas, países…)","Que agrupe los años de 10 en 10","Que solo cuente artículos con más de 10 citas"],"correcta":1,"explicacion":"Eso es: k es el número de elementos que se muestran en cada tabla de resultados.","pistas":{"0":"El análisis se hace sobre todos los documentos; k solo afecta a lo que se muestra.","2":"La producción anual se muestra año a año.","3":"No es un filtro por citas."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 3.","pregunta":"Un grupo de investigación quiere un mapa de las palabras clave de su campo, pero nadie sabe programar. ¿Qué le recomiendas?","opciones":["Que aprenda R a fondo antes de empezar","Usar biblioshiny(), la interfaz gráfica de bibliometrix","Contar las palabras clave a mano en una hoja de cálculo","Pedírselo a un chatbot sin darle los datos"],"correcta":1,"explicacion":"Correcto: biblioshiny permite hacer los análisis y mapas con menús, sin escribir código (solo hay que ejecutar una línea para abrirla).","pistas":{"0":"No hace falta: biblioshiny cubre los análisis habituales sin programar.","2":"Es posible, pero lentísimo y propenso a errores con cientos de registros.","3":"Sin los datos reales, el resultado no tendría ninguna validez."}}</textarea></div>
