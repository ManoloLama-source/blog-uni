---
title: "Procesar archivos en lote"
curso: terminal-git
orden: 2
description: "Cuenta, busca, ordena y renombra cientos de archivos con unas pocas órdenes encadenadas. El superpoder de la terminal."
objetivos:
  - "Ver y contar el contenido de archivos de texto con head, wc y cat"
  - "Buscar dentro de archivos con grep"
  - "Encadenar comandos con tuberías ( | )"
  - "Repetir una tarea sobre muchos archivos con un bucle for"
---

Imagina que te entregan una carpeta con **3.000 archivos** de una digitalización, o una exportación del catálogo de 50.000 líneas. Abrirlos uno a uno es imposible. Con la terminal, unas pocas órdenes bastan.

## Mirar sin abrir: head, tail, cat, wc

```bash
head catalogo.csv         # las 10 primeras líneas
head -n 3 catalogo.csv    # las 3 primeras
tail -n 5 catalogo.csv    # las 5 últimas
cat notas.txt             # todo el contenido
wc -l catalogo.csv        # cuántas líneas tiene (≈ registros + cabecera)
```

## Buscar dentro de archivos: grep

`grep` busca líneas que contienen un texto (¡o una expresión regular!):

```bash
grep "Lorca" catalogo.csv            # líneas que contienen Lorca
grep -i "lorca" catalogo.csv         # sin distinguir mayúsculas
grep -c "Novela" catalogo.csv        # cuántas líneas lo contienen
grep -r "confidencial" informes/     # busca en todos los archivos de una carpeta
grep -E "[0-9]{4}-[0-9]{3}[0-9X]" revistas.txt   # una regex: ISSN
```

## Tuberías: encadenar órdenes

El símbolo `|` (tubería) pasa el resultado de un comando al siguiente. Así se construyen pequeñas cadenas de montaje:

```bash
# ¿Cuántas novelas hay?
grep "Novela" catalogo.csv | wc -l

# Lista de géneros sin repetir y cuántos hay de cada uno
cut -d, -f6 catalogo.csv | sort | uniq -c | sort -nr
```

La segunda línea hace: `cut` saca la columna 6 (separada por comas), `sort` ordena, `uniq -c` cuenta los repetidos seguidos y el último `sort -nr` ordena de mayor a menor. Es un `GROUP BY` de SQL hecho con piezas.

Y con `>` guardas el resultado en un archivo:

```bash
grep "Poesía" catalogo.csv > poesia.csv
```

## Bucles: lo mismo con muchos archivos

```bash
# Renombrar todos los .jpg añadiendo un prefijo
for f in *.jpg; do
  mv "$f" "fondo-antiguo_$f"
done

# Contar las páginas de texto de cada transcripción
for f in transcripciones/*.txt; do
  echo "$f: $(wc -l < "$f") líneas"
done
```

`$f` es la variable que va tomando el nombre de cada archivo. Las comillas en `"$f"` evitan problemas con los nombres que tienen espacios.

## Comprueba lo que has aprendido

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 1.","pregunta":"¿Qué hace grep -c \"Teatro\" catalogo.csv?","opciones":["Borra las líneas que contienen Teatro","Cuenta cuántas líneas contienen Teatro","Copia las líneas de Teatro a otro archivo","Muestra las 10 primeras líneas"],"correcta":1,"explicacion":"Correcto: la opción -c (count) cuenta las líneas que coinciden en lugar de mostrarlas.","pistas":{"0":"grep nunca modifica el archivo: solo lee y busca.","2":"Para guardar el resultado en otro archivo se usa > al final.","3":"Eso lo hace head."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 2.","pregunta":"¿Para qué sirve el símbolo | en grep \"Novela\" catalogo.csv | wc -l?","opciones":["Separa dos comandos que se ejecutan a la vez sin relación","Pasa la salida de grep como entrada a wc, que cuenta sus líneas","Significa «o», como en las expresiones regulares","Guarda el resultado en un archivo llamado wc"],"correcta":1,"explicacion":"Eso es: la tubería conecta la salida de un comando con la entrada del siguiente.","pistas":{"0":"Sí hay relación: el segundo trabaja con lo que produce el primero.","2":"En una regex | significa «o», pero en la terminal, entre comandos, es una tubería.","3":"Para guardar en un archivo se usa >."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 3.","pregunta":"En un bucle for f in *.jpg; do mv \"$f\" \"nuevo_$f\"; done, ¿por qué se ponen comillas en \"$f\"?","opciones":["Por estética","Para que funcione con nombres de archivo que tienen espacios","Porque si no, borra los archivos","Para que solo se aplique al primer archivo"],"correcta":1,"explicacion":"Correcto: sin comillas, un nombre como «acta 1923.jpg» se partiría en dos palabras y el comando fallaría.","pistas":{"2":"No borraría nada, pero fallaría con nombres con espacios.","3":"El bucle recorre todos los .jpg igualmente."}}</textarea></div>
