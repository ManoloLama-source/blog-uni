---
title: "Git y GitHub: el historial de tus documentos"
curso: terminal-git
orden: 3
description: "Guarda versiones de tus documentos, datos y webs con Git, súbelas a GitHub y publica una web con GitHub Pages, como este blog."
objetivos:
  - "Entender qué es el control de versiones"
  - "Crear un repositorio y guardar versiones con add y commit"
  - "Ver el historial y los cambios"
  - "Subir el trabajo a GitHub y publicarlo con GitHub Pages"
---

¿Alguna vez has tenido `trabajo_final.docx`, `trabajo_final_v2.docx` y `trabajo_final_DEFINITIVO_ahora_si.docx`? **Git** resuelve eso: guarda un **historial de versiones** de una carpeta, con quién cambió qué, cuándo y por qué. Es la herramienta estándar en programación, y cada vez se usa más para datos, documentación técnica y webs. Este mismo blog vive en un repositorio de Git en GitHub.

Desde el punto de vista de la archivística, Git es un sistema que garantiza la **trazabilidad** y la **integridad** de los documentos: cada versión queda registrada y no se puede alterar sin dejar rastro.

## Instalar y configurar

Instala Git desde `git-scm.com` (en Windows incluye Git Bash). Después, una sola vez, dile quién eres:

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "tu@correo.es"
```

## El ciclo básico

```bash
cd mi-proyecto
git init                      # convierte la carpeta en un repositorio

git status                    # ¿qué ha cambiado?
git add informe.md            # prepara un archivo para guardarlo
git add .                     # o todos los cambios
git commit -m "Añade el informe de la colección"   # guarda la versión
```

Un **commit** es una "foto" del proyecto en un momento, con un mensaje que explica qué cambió. Escribe mensajes claros: dentro de un año serán tu **registro de cambios**.

## Ver el historial

```bash
git log --oneline            # lista de versiones, una por línea
git diff                     # qué ha cambiado desde la última versión
git show a1b2c3d             # el detalle de una versión concreta
```

## .gitignore: lo que no se guarda

Un archivo llamado `.gitignore` lista lo que Git no debe guardar: temporales, archivos enormes o **datos personales y contraseñas**:

```text
*.tmp
datos_socios.csv
.env
```

## GitHub: tu repositorio en internet

**GitHub** guarda una copia de tu repositorio en la nube, permite colaborar y, con **GitHub Pages**, publicar una web gratis:

```bash
git remote add origin https://github.com/TUUSUARIO/mi-proyecto.git
git branch -M main
git push -u origin main       # sube tus versiones a GitHub
```

Después, cada vez que hagas cambios: `git add`, `git commit` y `git push`. Si el repositorio tiene GitHub Pages activado (*Settings → Pages*), la web se actualiza sola en uno o dos minutos. Así funciona este blog.

## Comprueba lo que has aprendido

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 1.","pregunta":"¿En qué orden se guarda una nueva versión de un archivo?","opciones":["git commit y después git add","git add y después git commit","git push y después git add","git init cada vez que cambias algo"],"correcta":1,"explicacion":"Correcto: primero preparas los cambios con git add y después los guardas como versión con git commit.","pistas":{"0":"Al revés: commit guarda lo que has preparado antes con add.","2":"push sube a GitHub versiones que ya existen; antes hay que hacer add y commit.","3":"git init solo se hace una vez, al crear el repositorio."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 2.","pregunta":"Tu proyecto tiene un archivo con datos de los socios de la biblioteca. ¿Qué haces?","opciones":["Lo subo a GitHub: el repositorio es mío","Lo añado al .gitignore para que Git no lo guarde ni lo suba","Le cambio el nombre para que no se note","Lo subo en un commit aparte"],"correcta":1,"explicacion":"Eso es: los datos personales no deben ir a un repositorio, y menos si es público. El .gitignore lo evita.","pistas":{"0":"Aunque el repositorio sea tuyo, puede ser público o compartirse después. Y el historial de Git lo guarda para siempre.","2":"Cambiar el nombre no protege los datos.","3":"Seguiría quedando en el historial y en GitHub."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 3.","pregunta":"Has cambiado un artículo de tu blog en tu ordenador. ¿Qué tienes que hacer para que se vea publicado en GitHub Pages?","opciones":["Nada: GitHub lo detecta solo","git add, git commit y git push","Solo git commit","Volver a activar GitHub Pages en Settings"],"correcta":1,"explicacion":"Correcto: preparas el cambio, lo guardas como versión y lo subes. GitHub Pages reconstruye la web en uno o dos minutos.","pistas":{"0":"GitHub no ve tu ordenador: tienes que subir los cambios.","2":"commit guarda la versión solo en tu ordenador; falta subirla con push.","3":"Pages se activa una sola vez; después se actualiza con cada push."}}</textarea></div>
