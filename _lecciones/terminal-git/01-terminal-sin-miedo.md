---
title: "La terminal sin miedo"
curso: terminal-git
orden: 1
description: "Abre la terminal, muévete entre carpetas, crea, copia y mueve archivos. Los comandos básicos que usarás toda la vida."
objetivos:
  - "Abrir una terminal en Windows, Mac o Linux"
  - "Saber dónde estás y moverte con pwd, ls y cd"
  - "Crear, copiar, mover y renombrar archivos y carpetas"
  - "Borrar con cuidado"
---

La **terminal** (o línea de comandos) es una forma de usar el ordenador escribiendo órdenes en lugar de hacer clic. Parece antigua, pero es imprescindible para procesar **miles de archivos** de golpe (digitalizaciones, exportaciones de catálogos, colecciones de PDF), para trabajar en servidores y para usar herramientas como Git.

## Abrir una terminal

- **Linux**: busca *Terminal* en las aplicaciones.
- **Mac**: *Aplicaciones → Utilidades → Terminal*.
- **Windows**: instala **Git for Windows**, que incluye **Git Bash**, una terminal con los mismos comandos que Linux y Mac (los de este curso). También puedes usar **WSL** (Linux dentro de Windows).

Verás algo así, con un cursor esperando:

```bash
manu@portatil:~$
```

## ¿Dónde estoy? pwd y ls

```bash
pwd            # muestra la carpeta actual (print working directory)
ls             # lista lo que hay en ella
ls -l          # lista con detalles: tamaño, fecha, permisos
ls *.pdf       # solo los archivos que acaban en .pdf
```

El `*` es un **comodín**: significa "cualquier cosa". Es la misma idea que el `%` de `LIKE` en SQL.

## Moverse: cd

```bash
cd Documentos          # entra en la carpeta Documentos
cd ..                  # sube a la carpeta de arriba
cd ~                   # vuelve a tu carpeta personal
cd "Fondo antiguo"     # si el nombre tiene espacios, entre comillas
```

<div class="nota" markdown="1">
**Truco:** pulsa la tecla **Tab** mientras escribes un nombre y la terminal lo completa sola. Y con las **flechas arriba y abajo** recuperas los comandos anteriores.
</div>

## Crear, copiar, mover

```bash
mkdir digitalizaciones                 # crea una carpeta
cp acta_1923.pdf copia_acta.pdf        # copia un archivo
cp -r digitalizaciones respaldo        # copia una carpeta entera (-r = recursivo)
mv acta_1923.pdf digitalizaciones/     # mueve el archivo a la carpeta
mv borrador.txt informe_final.txt      # renombrar = mover con otro nombre
```

## Borrar (con cuidado)

```bash
rm borrador.txt          # borra un archivo
rm -r carpeta_vieja      # borra una carpeta y todo su contenido
```

<div class="ojo" markdown="1">
**`rm` no manda a la papelera: borra para siempre.** Antes de borrar con comodines (`rm *.tmp`), haz primero un `ls *.tmp` para ver exactamente qué se va a borrar. Es la misma regla que con `DELETE` en SQL: primero mira, después actúa.
</div>

## Comprueba lo que has aprendido

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 1.","pregunta":"Estás en /home/manu/Documentos/archivo y escribes cd .. ¿Dónde acabas?","opciones":["En /home/manu","En /home/manu/Documentos","En la carpeta raíz /","En tu carpeta personal ~"],"correcta":1,"explicacion":"Correcto: .. es la carpeta inmediatamente superior.","pistas":{"0":"Has subido dos niveles; cd .. solo sube uno.","2":"Para ir a la raíz harías cd /","3":"Para ir a tu carpeta personal harías cd ~ (o cd sin nada)."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 2.","pregunta":"¿Cómo cambias el nombre de acta.pdf a acta_1923.pdf?","opciones":["rename acta.pdf acta_1923.pdf","mv acta.pdf acta_1923.pdf","cp acta.pdf acta_1923.pdf","cd acta.pdf acta_1923.pdf"],"correcta":1,"explicacion":"Eso es: en la terminal, renombrar es mover un archivo a un nombre nuevo con mv.","pistas":{"0":"En Bash no hay un comando rename estándar para esto: se usa mv.","2":"cp haría una copia: tendrías los dos archivos.","3":"cd sirve para cambiar de carpeta, no para renombrar."}}</textarea></div>

<div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">{"titulo":"Pregunta 3.","pregunta":"Vas a borrar todos los archivos temporales con rm *.tmp. ¿Qué haces antes?","opciones":["Nada: rm los manda a la papelera","Ejecutar ls *.tmp para ver exactamente qué se va a borrar","Apagar y encender el ordenador","Ejecutar cd *.tmp"],"correcta":1,"explicacion":"Correcto: rm borra definitivamente, así que primero compruebas con ls qué archivos coinciden con el patrón.","pistas":{"0":"rm no usa la papelera: lo que borra, desaparece.","3":"cd sirve para entrar en carpetas, no para listar archivos."}}</textarea></div>
