-- ============================================================
--  Base de datos de ejemplo: Biblioteca Municipal (ficticia)
--  Se usa en todas las consolas del curso de SQL.
--  Los socios, préstamos y ejemplares son inventados.
-- ============================================================

CREATE TABLE autores (
  id         INTEGER PRIMARY KEY,
  nombre     TEXT NOT NULL,
  pais       TEXT,
  nacimiento INTEGER
);

CREATE TABLE libros (
  id         INTEGER PRIMARY KEY,
  titulo     TEXT NOT NULL,
  autor_id   INTEGER REFERENCES autores(id),
  anio       INTEGER,
  genero     TEXT,
  ejemplares INTEGER DEFAULT 1
);

CREATE TABLE socios (
  id     INTEGER PRIMARY KEY,
  nombre TEXT NOT NULL,
  ciudad TEXT,
  alta   TEXT
);

CREATE TABLE prestamos (
  id               INTEGER PRIMARY KEY,
  libro_id         INTEGER REFERENCES libros(id),
  socio_id         INTEGER REFERENCES socios(id),
  fecha_prestamo   TEXT,
  fecha_devolucion TEXT
);

INSERT INTO autores (id, nombre, pais, nacimiento) VALUES
  (1,  'Miguel de Cervantes',    'España',    1547),
  (2,  'Federico García Lorca',  'España',    1898),
  (3,  'Gabriel García Márquez', 'Colombia',  1927),
  (4,  'Jorge Luis Borges',      'Argentina', 1899),
  (5,  'Isabel Allende',         'Chile',     1942),
  (6,  'Carmen Laforet',         'España',    1921),
  (7,  'Julio Cortázar',         'Argentina', 1914),
  (8,  'Ana María Matute',       'España',    1925),
  (9,  'Mario Vargas Llosa',     'Perú',      1936),
  (10, 'Gloria Fuertes',         'España',    1917);

INSERT INTO libros (id, titulo, autor_id, anio, genero, ejemplares) VALUES
  (1,  'Don Quijote de la Mancha',          1,  1605, 'Novela',  4),
  (2,  'Novelas ejemplares',                1,  1613, 'Novela',  2),
  (3,  'Romancero gitano',                  2,  1928, 'Poesía',  3),
  (4,  'Bodas de sangre',                   2,  1933, 'Teatro',  2),
  (5,  'La casa de Bernarda Alba',          2,  1945, 'Teatro',  3),
  (6,  'Cien años de soledad',              3,  1967, 'Novela',  5),
  (7,  'Crónica de una muerte anunciada',   3,  1981, 'Novela',  2),
  (8,  'El amor en los tiempos del cólera', 3,  1985, 'Novela',  1),
  (9,  'Ficciones',                         4,  1944, 'Cuento',  2),
  (10, 'El Aleph',                          4,  1949, 'Cuento',  2),
  (11, 'La casa de los espíritus',          5,  1982, 'Novela',  3),
  (12, 'Nada',                              6,  1945, 'Novela',  2),
  (13, 'Rayuela',                           7,  1963, 'Novela',  2),
  (14, 'Bestiario',                         7,  1951, 'Cuento',  1),
  (15, 'Primera memoria',                   8,  1960, 'Novela',  1),
  (16, 'La ciudad y los perros',            9,  1963, 'Novela',  2),
  (17, 'La fiesta del Chivo',               9,  2000, 'Novela',  1),
  (18, 'Poeta de guardia',                  10, 1968, 'Poesía',  1);

INSERT INTO socios (id, nombre, ciudad, alta) VALUES
  (1, 'Lucía Romero',   'Granada',  '2023-02-14'),
  (2, 'Javier Molina',  'La Zubia', '2024-09-03'),
  (3, 'Aitana Ruiz',    'Granada',  '2025-01-20'),
  (4, 'Daniel Ortega',  'Armilla',  '2022-11-07'),
  (5, 'Marta Castillo', 'Granada',  '2026-03-01'),
  (6, 'Hugo Navarro',   'Motril',   '2025-10-12'),
  (7, 'Irene Vílchez',  'Granada',  '2026-11-25');

INSERT INTO prestamos (id, libro_id, socio_id, fecha_prestamo, fecha_devolucion) VALUES
  (1,  6,  1, '2026-09-02', '2026-09-20'),
  (2,  13, 2, '2026-09-05', '2026-09-30'),
  (3,  1,  3, '2026-09-10', '2026-10-08'),
  (4,  3,  1, '2026-09-21', '2026-10-02'),
  (5,  9,  4, '2026-10-01', '2026-10-15'),
  (6,  6,  5, '2026-10-03', '2026-10-28'),
  (7,  11, 3, '2026-10-12', NULL),
  (8,  12, 1, '2026-10-20', '2026-11-04'),
  (9,  6,  2, '2026-11-02', NULL),
  (10, 16, 6, '2026-11-05', '2026-11-19'),
  (11, 5,  5, '2026-11-10', NULL),
  (12, 10, 4, '2026-11-14', NULL),
  (13, 1,  1, '2026-11-18', NULL),
  (14, 7,  3, '2026-11-21', '2026-11-28');
