---
title: "Diseñar tus propias tablas"
curso: sql
orden: 6
description: "CREATE TABLE, tipos de datos, claves primarias y ajenas. Diseña la hemeroteca de la biblioteca desde cero."
objetivos:
  - "Crear tablas con CREATE TABLE"
  - "Elegir el tipo de dato de cada columna"
  - "Usar claves primarias y claves ajenas para relacionar tablas"
  - "Pensar un diseño sin datos repetidos"
---

Toda base de datos empieza con un **diseño**: qué tablas hay, qué columnas tiene cada una y cómo se relacionan. Es un trabajo muy de documentalista: decidir qué **campos** describen cada cosa, igual que se decide qué datos lleva una ficha o un registro MARC.

## CREATE TABLE

<div class="consola" data-lang="sql" markdown="0"><textarea>CREATE TABLE revistas (
  id        INTEGER PRIMARY KEY,
  titulo    TEXT NOT NULL,
  issn      TEXT UNIQUE,
  editorial TEXT,
  periodicidad TEXT
);
INSERT INTO revistas (titulo, issn, periodicidad)
VALUES ('Revista Española de Documentación Científica', '0210-0614', 'Trimestral');
SELECT * FROM revistas;</textarea></div>

Cada columna lleva un **nombre** y un **tipo**, y puede llevar **restricciones**:

| Tipo | Para qué | Ejemplo |
|---|---|---|
| `INTEGER` | números enteros | año, número de ejemplares |
| `REAL` | decimales | precio |
| `TEXT` | texto | título, ISSN, fechas en formato `AAAA-MM-DD` |

| Restricción | Significa |
|---|---|
| `PRIMARY KEY` | identifica cada fila de forma única (como la signatura) |
| `NOT NULL` | el campo es obligatorio |
| `UNIQUE` | no puede repetirse (un ISSN solo puede pertenecer a una revista) |
| `DEFAULT valor` | valor si no se indica otro |
| `REFERENCES tabla(columna)` | clave ajena: apunta a una fila de otra tabla |

Prueba a ejecutar la consola otra vez: dará error, porque la tabla `revistas` **ya existe**. Pulsa **Reiniciar** para empezar de cero.

## Claves ajenas: relacionar tablas

Una revista tiene muchos **números** (fascículos). En vez de repetir el título de la revista en cada número, cada número guarda el `id` de su revista. Esa columna es una **clave ajena**:

<div class="consola" data-lang="sql" markdown="0"><textarea>DROP TABLE IF EXISTS numeros;
DROP TABLE IF EXISTS revistas;
CREATE TABLE revistas (id INTEGER PRIMARY KEY, titulo TEXT NOT NULL, issn TEXT UNIQUE);
CREATE TABLE numeros (
  id         INTEGER PRIMARY KEY,
  revista_id INTEGER NOT NULL REFERENCES revistas(id),
  volumen    INTEGER,
  numero     INTEGER,
  anio       INTEGER
);
INSERT INTO revistas VALUES (1, 'Revista Española de Documentación Científica', '0210-0614');
INSERT INTO numeros (revista_id, volumen, numero, anio) VALUES (1, 49, 1, 2026), (1, 49, 2, 2026);
SELECT r.titulo, n.volumen, n.numero, n.anio
FROM numeros n JOIN revistas r ON n.revista_id = r.id;</textarea></div>

Las dos primeras líneas, `DROP TABLE IF EXISTS`, **borran la tabla si ya existe**, para poder ejecutar el ejemplo varias veces. Úsalo con cuidado: borra la tabla con todos sus datos.

Este principio se llama **normalización**: cada dato se guarda en un solo sitio. Si la revista cambia de título, se corrige una vez y todos sus números quedan bien.

## Ejercicios

<div class="ejercicio"><p><strong>Ejercicio 1.</strong> Crea una tabla <code>editoriales</code> con <code>id</code> (clave primaria), <code>nombre</code> (texto obligatorio) y <code>ciudad</code> (texto). Añade <em>Destino</em> (Barcelona) y <em>Cátedra</em> (Madrid) y termina con el <code>SELECT</code> que ya viene escrito.</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tu CREATE TABLE y tus INSERT
SELECT nombre, ciudad FROM editoriales ORDER BY nombre;</textarea><textarea data-rol="solucion">CREATE TABLE editoriales (id INTEGER PRIMARY KEY, nombre TEXT NOT NULL, ciudad TEXT);
INSERT INTO editoriales (nombre, ciudad) VALUES ('Destino', 'Barcelona'), ('Cátedra', 'Madrid');
SELECT nombre, ciudad FROM editoriales ORDER BY nombre;</textarea></div>

<div class="ejercicio"><p><strong>Ejercicio 2.</strong> Crea una tabla <code>materias</code> (<code>id</code>, <code>termino</code>) y otra <code>libros_materias</code> que relacione libros y materias con dos claves ajenas (<code>libro_id</code>, <code>materia_id</code>). Añade la materia <em>Posguerra</em> (id 1) y asígnasela a <em>Nada</em> (libro 12) y a <em>Primera memoria</em> (libro 15).</p></div>

<div class="consola" data-lang="sql" data-ejercicio markdown="0"><textarea>-- Escribe aquí tus CREATE TABLE e INSERT
SELECT l.titulo, m.termino
FROM libros_materias lm
JOIN libros l ON lm.libro_id = l.id
JOIN materias m ON lm.materia_id = m.id
ORDER BY l.titulo;</textarea><textarea data-rol="solucion">CREATE TABLE materias (id INTEGER PRIMARY KEY, termino TEXT NOT NULL);
CREATE TABLE libros_materias (
  libro_id INTEGER REFERENCES libros(id),
  materia_id INTEGER REFERENCES materias(id)
);
INSERT INTO materias VALUES (1, 'Posguerra');
INSERT INTO libros_materias VALUES (12, 1), (15, 1);
SELECT l.titulo, m.termino
FROM libros_materias lm
JOIN libros l ON lm.libro_id = l.id
JOIN materias m ON lm.materia_id = m.id
ORDER BY l.titulo;</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Ejercicio 3.","pregunta":"La tabla libros_materias es una tabla intermedia. ¿Por qué hace falta?","opciones":["Porque SQLite no permite más de cinco columnas por tabla","Porque un libro puede tener muchas materias y una materia puede estar en muchos libros (relación de muchos a muchos)","Porque así las consultas van más rápido","Porque las materias son texto y los libros números"],"correcta":1,"explicacion":"Exacto: es una relación de muchos a muchos. Una columna materia_id en libros solo permitiría una materia por libro; con la tabla intermedia, cada fila es una pareja libro–materia y puede haber todas las que hagan falta. Es lo que hace un catálogo con los encabezamientos de materia.","pistas":{"0":"No es un límite técnico: SQLite admite muchísimas columnas.","2":"No se trata de velocidad, sino de poder representar bien la relación.","3":"El tipo de dato no tiene nada que ver. Piensa en cuántas materias puede tener un libro."}}</textarea></div>
