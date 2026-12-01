---
title: "Primeros pasos con R y RStudio"
curso: r
orden: 1
description: "Instala R, conoce RStudio (o úsalo en la nube) y aprende vectores, tablas de datos y las funciones básicas con el catálogo de la biblioteca."
objetivos:
  - "Instalar R y RStudio, o usar Posit Cloud sin instalar nada"
  - "Crear vectores y calcular con ellos"
  - "Leer un CSV en un data frame"
  - "Filtrar, contar y resumir datos"
---

**R** es un lenguaje pensado para la **estadística y el análisis de datos**. En Información y Documentación se usa sobre todo para **bibliometría**: medir la producción científica, las citas, la colaboración entre autores… Es lo que veremos en la lección siguiente. Primero, lo básico.

## Dónde escribir R

R no funciona dentro de esta web como Python o SQL, así que necesitas una de estas dos opciones:

- **En tu ordenador**: instala **R** (desde CRAN, `cran.r-project.org`) y después **RStudio Desktop** (de Posit), que es el programa con el que se trabaja cómodamente. Ambos son gratuitos y funcionan en Windows, Mac y Linux.
- **En la nube**: **Posit Cloud** (`posit.cloud`) te da RStudio en el navegador con una cuenta gratuita. Ideal para empezar.

En RStudio escribes el código en el panel del **script**, lo ejecutas línea a línea con **Ctrl + Enter** y ves el resultado en la **consola**.

## Vectores: la pieza básica

En R casi todo es un **vector**: una lista de valores del mismo tipo. Se crean con `c()`:

```r
anios <- c(1945, 1963, 1944, 1960)
titulos <- c("Nada", "Rayuela", "Ficciones", "Primera memoria")

length(anios)      # 4
mean(anios)        # 1953
max(anios)         # 1963
titulos[2]         # "Rayuela"  (en R se empieza a contar en 1)
anios < 1950       # TRUE FALSE TRUE FALSE
titulos[anios < 1950]   # "Nada" "Ficciones"
```

- `<-` es la **asignación** (como el `=` de Python).
- Las operaciones se aplican **a todo el vector a la vez**: `anios < 1950` compara cada año.
- Con un vector de `TRUE`/`FALSE` entre corchetes te quedas con los elementos que cumplen la condición.

## Data frames: tablas

Un **data frame** es una tabla: columnas con nombre, una fila por registro. Si descargas `catalogo.csv` de este blog (`/assets/datos/catalogo.csv`), puedes leerlo así:

```r
catalogo <- read.csv("catalogo.csv", encoding = "UTF-8")

head(catalogo)            # primeras filas
nrow(catalogo)            # número de registros: 18
names(catalogo)           # nombres de las columnas
catalogo$titulo           # una columna, con $
```

## Filtrar, contar y resumir

```r
# Filtrar filas
novelas <- subset(catalogo, genero == "Novela")
antiguos <- subset(catalogo, anio < 1950, select = c(titulo, anio))

# Contar valores
table(catalogo$genero)
#  Cuento  Novela  Poesía  Teatro
#       3      11       2       2

# Resumir una columna numérica
summary(catalogo$anio)
sum(catalogo$ejemplares)   # 39

# Ordenar
catalogo[order(catalogo$anio, decreasing = TRUE), c("titulo", "anio")]
```

`table()` es la manera más rápida de contar cuántas veces aparece cada valor: perfecta para distribuciones por género, idioma o año.

## Comprueba lo que has aprendido

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 1.","pregunta":"Si titulos <- c(\"Nada\", \"Rayuela\", \"Ficciones\"), ¿qué devuelve titulos[1]?","opciones":["\"Rayuela\"","\"Nada\"","Un error, porque los índices empiezan en 0","Los tres títulos"],"correcta":1,"explicacion":"Correcto: en R los índices empiezan en 1, no en 0 como en Python o JavaScript.","pistas":{"0":"Eso sería en Python o JavaScript, donde se empieza a contar en 0.","2":"En R sí se empieza en 1, así que no da error."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 2.","pregunta":"Quieres saber cuántos títulos hay de cada género en el data frame catalogo. ¿Qué función usas?","opciones":["mean(catalogo$genero)","table(catalogo$genero)","length(catalogo)","head(catalogo$genero)"],"correcta":1,"explicacion":"Eso es: table() cuenta cuántas veces aparece cada valor de la columna.","pistas":{"0":"mean() calcula una media, y el género es texto, no un número.","2":"length() de un data frame te da el número de columnas.","3":"head() solo enseña los primeros valores, no los cuenta."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 3.","pregunta":"¿Qué hace subset(catalogo, anio < 1950, select = c(titulo, anio))?","opciones":["Borra del archivo los libros anteriores a 1950","Devuelve una tabla con el título y el año de los libros anteriores a 1950","Cuenta cuántos libros hay anteriores a 1950","Ordena el catálogo por año"],"correcta":1,"explicacion":"Correcto: filtra las filas (anio < 1950) y se queda solo con dos columnas. Es el equivalente a SELECT titulo, anio FROM catalogo WHERE anio < 1950 en SQL.","pistas":{"0":"subset() no modifica nada: devuelve una tabla nueva.","2":"Para contar usarías nrow() sobre el resultado.","3":"Para ordenar se usa order()."}}</textarea></div>
