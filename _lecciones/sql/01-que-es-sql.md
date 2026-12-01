---
title: "¿Qué es SQL? Tu catálogo es una base de datos"
curso: sql
orden: 1
description: "Tablas, registros y campos explicados con fichas de biblioteca. Y tu primera consulta."
objetivos:
  - "Entender qué es una base de datos relacional"
  - "Relacionar tablas, registros y campos con el catálogo de una biblioteca"
  - "Escribir tu primera consulta con SELECT y FROM"
---

Cada vez que buscas un libro en el catálogo de la biblioteca de tu facultad, detrás hay una **base de datos**. El buscador traduce lo que escribes a un lenguaje que la base de datos entiende. Ese lenguaje casi siempre es **SQL**.

## De la ficha a la tabla

Piensa en el viejo fichero de cajones de madera. Cada **ficha** describe un libro y tiene siempre los mismos apartados: título, autor, año, materia… Una base de datos guarda lo mismo, pero en **tablas**:

| En el fichero | En una base de datos | Ejemplo |
|---|---|---|
| El cajón de fichas de libros | **Tabla** | `libros` |
| Una ficha | **Fila** o registro | *Rayuela*, 1963 |
| Un apartado de la ficha | **Columna** o campo | `titulo`, `anio` |
| La signatura que identifica cada ficha | **Clave primaria** | `id` |

Una base de datos **relacional** tiene varias tablas que se conectan entre sí. En lugar de escribir el nombre de la autora en cada libro, el libro guarda el *número* de la autora (`autor_id`), y ese número apunta a su fila en la tabla `autores`. Así no se repite información y, si hay que corregir un nombre, se corrige una sola vez. Es la misma idea que un **registro de autoridades**.

## La biblioteca de este curso

Todas las lecciones usan la base de datos de una pequeña biblioteca municipal (los socios y préstamos son inventados). Tiene cuatro tablas:

| Tabla | Qué guarda | Columnas |
|---|---|---|
| `libros` | Los títulos del fondo | `id`, `titulo`, `autor_id`, `anio`, `genero`, `ejemplares` |
| `autores` | El registro de autoridades | `id`, `nombre`, `pais`, `nacimiento` |
| `socios` | Las personas con carné | `id`, `nombre`, `ciudad`, `alta` |
| `prestamos` | Quién se llevó qué y cuándo | `id`, `libro_id`, `socio_id`, `fecha_prestamo`, `fecha_devolucion` |

En cualquier consola puedes pulsar **Tablas** para volver a ver esto.

## Tu primera consulta

Pulsa **▶ Ejecutar** (o **Ctrl + Enter**):

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT * FROM libros;</textarea></div>

Acabas de pedirle a la base de datos **todas las columnas** (`*`) **de** (`FROM`) la tabla `libros`. Una consulta SQL se lee casi como una frase en inglés:

- `SELECT`: *selecciona*… ¿qué columnas quiero ver?
- `*`: el asterisco significa "todas las columnas".
- `FROM libros`: *de* qué tabla.
- `;`: el punto y coma marca el final de la consulta.

## Elegir solo algunas columnas

Casi nunca necesitas todo. Escribe los nombres de las columnas separados por comas, en el orden en que quieras verlas:

<div class="consola" data-lang="sql" markdown="0"><textarea>SELECT titulo, anio FROM libros;</textarea></div>

Prueba a cambiar el orden (`anio, titulo`) o a añadir `genero`, y vuelve a ejecutar. No vas a romper nada: el botón **Reiniciar** lo deja todo como estaba.

<div class="nota" markdown="1">
**Mayúsculas y minúsculas.** Las palabras de SQL (`SELECT`, `FROM`…) se pueden escribir en minúsculas, pero se suelen poner en mayúsculas para distinguirlas de los nombres de tablas y columnas. Los saltos de línea y los espacios dan igual: escribe como te resulte más fácil de leer.
</div>

## SQL en el mundo real

SQL es un lenguaje estándar desde los años 80, y lo entienden casi todos los sistemas de bases de datos: SQLite (el que usas aquí), MySQL, MariaDB, PostgreSQL, Oracle… Muchos sistemas integrados de gestión bibliotecaria, como **Koha**, guardan su catálogo en una base de datos SQL. Con lo que aprendas en este curso podrás sacar informes que el programa no trae de serie.

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Muestra todas las columnas de la tabla <code>autores</code>.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT * FROM autores;</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Muestra solo el nombre y el país de cada autor.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT nombre, pais FROM autores;</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 3.</strong> La biblioteca quiere saber de qué ciudades son sus socios. Muestra el nombre y la ciudad de cada socio.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu consulta</textarea><textarea data-rol="solucion">SELECT nombre, ciudad FROM socios;</textarea></div>
