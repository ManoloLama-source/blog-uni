/* =====================================================================
   Bits & Fichas — consolas interactivas y ejercicios autocorregidos
   Lenguajes: sql · python · js · sparql · regex · xpath · html

   CONSOLA DE EJEMPLO (Markdown, siempre con markdown="0"):
     <div class="consola" data-lang="sql" markdown="0"><textarea>SELECT * FROM libros;</textarea></div>

   EJERCICIO AUTOCORREGIDO: añade data-ejercicio y la solución en un
   textarea con data-rol="solucion" (no se ve; se usa para comprobar):
     <div class="consola" data-lang="sql" data-ejercicio markdown="0">
       <textarea>-- Escribe aquí tu consulta</textarea>
       <textarea data-rol="solucion">SELECT * FROM autores;</textarea>
     </div>

   Extras opcionales dentro de un ejercicio:
     data-rol="preparacion"  código que se ejecuta antes (Python, JS, SQL)
     data-rol="solucion-reemplazo"  (regex) reemplazo correcto
     data-rol="comprobar"   (html) lista JSON de comprobaciones
     data-solucion-flags="gmu"  (regex) modificadores de la solución

   Regex:  <textarea data-rol="patron">, <textarea data-rol="texto">, <textarea data-rol="reemplazo">
   XPath:  <textarea data-rol="consulta">, <textarea data-rol="xml"> o data-xml="archivo.xml"
   ===================================================================== */
(function () {
  "use strict";
  var cfg = window.BYF || {};
  var BASE = cfg.base || "/assets/";
  var DATOS = BASE + "datos/";
  var PYODIDE = cfg.pyodide || "https://cdn.jsdelivr.net/npm/pyodide@0.29.5/";
  var MAX_FILAS = 200;
  var FX = function () { return window.BYF_FX || { confeti: function () {}, toast: function () {} }; };

  /* ---------- utilidades ---------- */
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }
  function boton(txt, cls, title) {
    var b = el("button", cls || "consola__btn", txt);
    b.type = "button";
    if (title) b.title = title;
    return b;
  }
  var scripts = {};
  function cargarScript(src) {
    if (!scripts[src]) {
      scripts[src] = new Promise(function (ok, ko) {
        var s = document.createElement("script");
        s.src = src; s.async = true;
        s.onload = ok;
        s.onerror = function () { ko(new Error("No se pudo descargar " + src)); };
        document.head.appendChild(s);
      });
    }
    return scripts[src];
  }
  function info(t) { return el("p", "res__info", t); }
  function ok(t) { return el("p", "res__ok", "✓ " + t); }
  function error(t) { return el("p", "res__error", "✗ " + t); }
  function tabla(columnas, filas, celda) {
    var wrap = el("div", "res__tabla");
    var t = el("table"), thead = el("thead"), tr = el("tr");
    columnas.forEach(function (c) { tr.appendChild(el("th", null, c)); });
    thead.appendChild(tr); t.appendChild(thead);
    var tbody = el("tbody");
    filas.slice(0, MAX_FILAS).forEach(function (f, i) {
      var r = el("tr");
      r.style.setProperty("--i", Math.min(i, 20));
      f.forEach(function (v, j) {
        var td = el("td");
        if (celda) celda(td, v, j);
        else if (v === null || v === undefined) { td.textContent = "NULL"; td.className = "is-null"; }
        else { td.textContent = v; if (typeof v === "number") td.className = "is-num"; }
        r.appendChild(td);
      });
      tbody.appendChild(r);
    });
    t.appendChild(tbody); wrap.appendChild(t);
    return wrap;
  }
  function autoalto(ta, min) {
    function ajustar() { ta.style.height = "auto"; ta.style.height = Math.max(ta.scrollHeight, min || 48) + "px"; }
    ta.addEventListener("input", ajustar);
    requestAnimationFrame(ajustar);
    return ajustar;
  }
  function limpiar(txt) { return (txt || "").replace(/^\n+|\s+$/g, ""); }
  function prepararTextarea(ta, etiqueta) {
    ta.value = limpiar(ta.value);
    ta.spellcheck = false;
    ta.setAttribute("autocapitalize", "off");
    ta.setAttribute("autocomplete", "off");
    if (etiqueta) ta.setAttribute("aria-label", etiqueta);
    ta.addEventListener("keydown", function (e) {
      if (e.key === "Tab" && !e.shiftKey) {
        e.preventDefault();
        var s = ta.selectionStart, f = ta.selectionEnd;
        var sangria = ta.closest("[data-lang='python']") ? "    " : "  ";
        ta.value = ta.value.slice(0, s) + sangria + ta.value.slice(f);
        ta.selectionStart = ta.selectionEnd = s + sangria.length;
        ta.dispatchEvent(new Event("input"));
      }
    });
    return ta.value;
  }
  /* Saca (y quita del DOM) un textarea "oculto" por su rol */
  function extraer(caja, rol) {
    var t = caja.querySelector("textarea[data-rol='" + rol + "']");
    if (!t) return null;
    var v = (t.value || "").replace(/^\n+|\n+$/g, "");
    t.parentNode.removeChild(t);
    return v;
  }
  function lineasDe(txt) {
    return String(txt || "").split("\n").map(function (l) { return l.replace(/\s+$/, ""); }).filter(function (l) { return l !== ""; });
  }
  function lista(items, max) {
    max = max || 3;
    var t = items.slice(0, max).map(function (x) { return "«" + x + "»"; }).join(", ");
    return items.length > max ? t + " y " + (items.length - max) + " más" : t;
  }
  function diferencia(a, b) { /* elementos de a que no están en b (multiconjunto) */
    var resto = b.slice(), fuera = [];
    a.forEach(function (x) { var i = resto.indexOf(x); if (i === -1) fuera.push(x); else resto.splice(i, 1); });
    return fuera;
  }
  /* Compara dos salidas de texto línea a línea */
  function compararSalidas(usuario, esperado) {
    var u = lineasDe(usuario), s = lineasDe(esperado);
    if (u.join("\n") === s.join("\n")) return { ok: true };
    if (u.length === s.length && u.slice().sort().join("\n") === s.slice().sort().join("\n"))
      return { ok: true, msg: "Las líneas salen en otro orden, pero los datos son los correctos." };
    if (!u.length) return { ok: false, msg: "Tu código no muestra nada. ¿Te falta un print() / console.log()?" };
    if (u.length !== s.length)
      return { ok: false, msg: "Tu código muestra " + u.length + (u.length === 1 ? " línea" : " líneas") + " y se esperaban " + s.length + "." + (u.length > s.length ? " ¿Falta alguna condición para filtrar?" : " ¿Falta algún dato o sobra alguna condición?") };
    for (var i = 0; i < s.length; i++) {
      if (u[i] !== s[i]) return { ok: false, msg: "La línea " + (i + 1) + " no coincide.\nTu código muestra:  " + u[i] + "\nSe esperaba:        " + s[i] };
    }
    return { ok: false, msg: "La salida no coincide con la esperada." };
  }

  /* =================== Ejercicios: estado y UI comunes =================== */
  var CLAVE = "byf-ejercicios";
  function leerHechos() { try { return JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (e) { return {}; } }
  function guardarHecho(id) {
    var h = leerHechos(); h[id] = Date.now();
    try { localStorage.setItem(CLAVE, JSON.stringify(h)); } catch (e) {}
    document.dispatchEvent(new CustomEvent("byf:ejercicio", { detail: { id: id } }));
  }
  var ejerciciosPagina = [];
  function pintarContador() {
    var hechos = leerHechos();
    var n = ejerciciosPagina.filter(function (id) { return hechos[id]; }).length;
    var total = ejerciciosPagina.length;
    var h1 = document.getElementById("retos-hechos"), h2 = document.getElementById("retos-total");
    if (h1) { if (h1.textContent !== String(n)) { h1.textContent = n; h1.classList.remove("bump"); void h1.offsetWidth; h1.classList.add("bump"); } }
    if (h2) h2.textContent = total;
    var cont = document.querySelector(".ejercicios-contador");
    if (cont && total) {
      cont.hidden = false;
      cont.querySelector(".ejercicios-contador__txt").textContent = n + " de " + total + (total === 1 ? " ejercicio resuelto" : " ejercicios resueltos");
      var puntos = cont.querySelector(".ejercicios-contador__puntos");
      puntos.innerHTML = "";
      ejerciciosPagina.forEach(function (id, i) {
        var p = el("a", "punto" + (hechos[id] ? " is-hecho" : ""));
        p.href = "#ejercicio-" + (i + 1);
        p.title = "Ejercicio " + (i + 1) + (hechos[id] ? " (resuelto)" : "");
        puntos.appendChild(p);
      });
    }
    return { n: n, total: total };
  }
  var FRASES_OK = ["¡Correcto!", "¡Perfecto!", "¡Bien hecho!", "¡Exacto!", "¡Eso es!", "¡Clavado!"];

  function montarEjercicio(caja, api) {
    var idx = ejerciciosPagina.length;
    var id = location.pathname + "#" + idx;
    ejerciciosPagina.push(id);
    caja.id = "ejercicio-" + (idx + 1);
    caja.classList.add("consola--ejercicio");

    /* El enunciado (el párrafo .ejercicio de antes) pasa a formar parte de la tarjeta */
    var prev = caja.previousElementSibling;
    var cab = el("div", "ejercicio__cab");
    if (prev && prev.classList.contains("ejercicio")) { cab.appendChild(prev); prev.classList.add("ejercicio--dentro"); }
    var estado = el("span", "ejercicio__estado", "Sin resolver");
    cab.insertBefore(estado, cab.firstChild);
    caja.insertBefore(cab, caja.firstChild);

    var barra = caja.querySelector(".consola__barra");
    var bComprobar = boton("✓ Comprobar", "consola__check", "Comprueba si tu respuesta es correcta");
    var bSol = boton("Solución", null, "Ver la solución");
    barra.appendChild(bSol);
    barra.appendChild(bComprobar);

    var fb = el("div", "ejercicio__fb");
    fb.hidden = true;
    fb.setAttribute("aria-live", "polite");
    var salida = caja.querySelector(".consola__salida");
    caja.insertBefore(fb, salida || null);

    var panelSol = el("div", "ejercicio__sol");
    panelSol.hidden = true;
    var preSol = el("pre", null, api.solucionTexto);
    var bUsar = boton("Copiar en el editor", "consola__btn consola__btn--claro");
    panelSol.appendChild(el("p", "consola__etq", "Una solución posible"));
    panelSol.appendChild(preSol);
    panelSol.appendChild(bUsar);
    caja.insertBefore(panelSol, fb);

    function marcarResuelto(animar) {
      caja.classList.add("is-resuelto");
      estado.textContent = "✓ Resuelto";
      if (animar) { estado.classList.remove("pop"); void estado.offsetWidth; estado.classList.add("pop"); }
    }
    if (leerHechos()[id]) marcarResuelto(false);

    bSol.addEventListener("click", function () {
      panelSol.hidden = !panelSol.hidden;
      bSol.textContent = panelSol.hidden ? "Solución" : "Ocultar solución";
    });
    bUsar.addEventListener("click", function () { api.ponerSolucion(); panelSol.hidden = true; bSol.textContent = "Solución"; });

    bComprobar.addEventListener("click", function () {
      bComprobar.disabled = true;
      bComprobar.classList.add("is-cargando");
      fb.hidden = false;
      fb.className = "ejercicio__fb is-pensando";
      fb.innerHTML = "";
      fb.appendChild(el("p", "ejercicio__fb-t", "Comprobando…"));
      Promise.resolve().then(api.comprobar).then(function (r) { return r; }, function (e) {
        return { ok: false, msg: String(e && e.message || e) };
      }).then(function (r) {
        bComprobar.disabled = false;
        bComprobar.classList.remove("is-cargando");
        fb.innerHTML = "";
        fb.className = "ejercicio__fb " + (r.ok ? "is-ok" : "is-ko");
        var icono = el("span", "ejercicio__fb-icono", r.ok ? "✓" : "✗");
        var cuerpo = el("div");
        cuerpo.appendChild(el("p", "ejercicio__fb-t", r.ok ? FRASES_OK[Math.floor(Math.random() * FRASES_OK.length)] : "Todavía no…"));
        if (r.msg) cuerpo.appendChild(el("p", "ejercicio__fb-m", r.msg));
        (r.detalles || []).forEach(function (n) { cuerpo.appendChild(n); });
        fb.appendChild(icono); fb.appendChild(cuerpo);
        if (r.ok) {
          var nuevo = !leerHechos()[id];
          marcarResuelto(true);
          caja.classList.remove("celebra"); void caja.offsetWidth; caja.classList.add("celebra");
          var rect = bComprobar.getBoundingClientRect();
          FX().confeti(rect.left + rect.width / 2, rect.top);
          if (nuevo) {
            guardarHecho(id);
            var c = pintarContador();
            if (c.total && c.n === c.total) {
              setTimeout(function () { document.dispatchEvent(new CustomEvent("byf:leccion-superada")); }, 700);
            }
          }
        } else {
          caja.classList.remove("sacude"); void caja.offsetWidth; caja.classList.add("sacude");
        }
      });
    });
  }

  /* ---------- consola genérica (un textarea + Ejecutar) ---------- */
  function consolaCodigo(caja, motor) {
    var esEjercicio = caja.hasAttribute("data-ejercicio");
    var solucion = extraer(caja, "solucion");
    var prep = extraer(caja, "preparacion");
    var ta = caja.querySelector("textarea");
    var original = prepararTextarea(ta, "Código " + motor.nombre);
    var barra = el("div", "consola__barra");
    barra.appendChild(el("span", "consola__tag", motor.nombre));
    (motor.extras || []).forEach(function (x) {
      var b = boton(x.texto, null, x.titulo);
      b.addEventListener("click", function () { x.accion(ta.value, mostrar, caja); });
      barra.appendChild(b);
    });
    var bReset = boton("Reiniciar", null, motor.tituloReset || "Vuelve al código original");
    var bRun = boton("▶ Ejecutar", "consola__run", "Ejecutar (Ctrl + Enter)");
    barra.appendChild(bReset); barra.appendChild(bRun);
    var salida = el("div", "consola__salida");
    salida.setAttribute("aria-live", "polite");
    caja.insertBefore(barra, ta);
    caja.appendChild(salida);
    var ajustar = autoalto(ta, 56);

    function mostrar(nodos) {
      salida.innerHTML = "";
      nodos.forEach(function (n) { salida.appendChild(n); });
    }
    function ejecutar() {
      var codigo = ta.value.trim();
      if (!codigo) { mostrar([info("Escribe algo primero.")]); return; }
      mostrar([info(motor.cargando ? motor.cargando() : "Ejecutando…")]);
      bRun.disabled = true;
      Promise.resolve().then(function () { return motor.ejecutar(codigo, caja, prep); })
        .then(function (nodos) { mostrar(nodos); })
        .catch(function (e) { mostrar([error(motor.traducir ? motor.traducir(e) : String(e.message || e))]); })
        .then(function () { bRun.disabled = false; });
    }
    bRun.addEventListener("click", ejecutar);
    bReset.addEventListener("click", function () {
      ta.value = original; ajustar();
      Promise.resolve(motor.reiniciar && motor.reiniciar()).then(function (msg) {
        mostrar([info(msg || "Código reiniciado.")]);
      });
    });
    ta.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ejecutar(); }
    });
    if (motor.precargar) motor.precargar();
    if (esEjercicio && solucion && motor.comprobar) {
      montarEjercicio(caja, {
        solucionTexto: solucion,
        ponerSolucion: function () { ta.value = solucion; ajustar(); ta.focus(); },
        comprobar: function () {
          var codigo = ta.value.trim();
          if (!codigo || /^(--|#|\/\/)[^\n]*$/.test(codigo)) return { ok: false, msg: "Primero escribe tu respuesta en el editor." };
          return motor.comprobar(codigo, solucion, prep, caja);
        }
      });
    }
    if (caja.dataset.ejecutar === "auto") ejecutar();
  }

  /* =================== SQL (sql.js / SQLite) =================== */
  var sqlEstado = { promesa: null, SQL: null, semilla: null, db: null };
  function sqlCargar() {
    if (!sqlEstado.promesa) {
      sqlEstado.promesa = cargarScript(BASE + "vendor/sql.js/sql-wasm.js").then(function () {
        return Promise.all([
          window.initSqlJs({ locateFile: function (f) { return BASE + "vendor/sql.js/" + f; } }),
          fetch(BASE + "sql/biblioteca.sql").then(function (r) {
            if (!r.ok) throw new Error("No se pudo cargar biblioteca.sql");
            return r.text();
          })
        ]);
      }).then(function (res) {
        sqlEstado.SQL = res[0]; sqlEstado.semilla = res[1];
        sqlEstado.db = sqlBDNueva();
      });
    }
    return sqlEstado.promesa;
  }
  function sqlBDNueva() { var db = new sqlEstado.SQL.Database(); db.run(sqlEstado.semilla); return db; }
  function sqlTraducir(e) {
    var msg = String(e.message || e);
    var pistas = [
      [/no such table: (\w+)/i, function (m) { return "No existe la tabla «" + m[1] + "». Pulsa «Tablas» para ver las que hay."; }],
      [/no such column: ([\w.]+)/i, function (m) { return "No existe la columna «" + m[1] + "». Revisa cómo se escribe o pulsa «Tablas»."; }],
      [/syntax error/i, function () { return "Error de sintaxis. Revisa comas, comillas y el orden: SELECT … FROM … WHERE … ORDER BY …"; }],
      [/incomplete input/i, function () { return "La consulta está incompleta. ¿Falta cerrar una comilla o un paréntesis?"; }],
      [/table (\w+) already exists/i, function (m) { return "La tabla «" + m[1] + "» ya existe. Pulsa «Reiniciar» para empezar de cero (o bórrala antes con DROP TABLE " + m[1] + ";)."; }],
      [/UNIQUE constraint failed: ([\w.]+)/i, function (m) { return "Ese valor de «" + m[1] + "» ya existe y la columna no admite repetidos (UNIQUE)."; }],
      [/NOT NULL constraint failed: ([\w.]+)/i, function (m) { return "Falta un valor obligatorio en «" + m[1] + "» (NOT NULL)."; }],
      [/ambiguous column name: ([\w.]+)/i, function (m) { return "La columna «" + m[1] + "» está en varias tablas. Indica de cuál (por ejemplo libros." + m[1] + ")."; }]
    ];
    for (var i = 0; i < pistas.length; i++) { var m = msg.match(pistas[i][0]); if (m) return pistas[i][1](m); }
    return msg;
  }
  function sqlUltimo(db, codigo) {
    var res = db.exec(codigo);
    var u = res[res.length - 1];
    return u ? { columns: u.columns, values: u.values } : { columns: [], values: [] };
  }
  function normValor(v) {
    if (v === null || v === undefined) return "∅";
    if (typeof v === "number") return String(Math.round(v * 1e6) / 1e6);
    return String(v).trim();
  }
  /* Firma de fila: valores ordenados (así da igual el orden de las columnas) */
  function firma(fila) { return fila.map(normValor).sort().join(" ‖ "); }
  function compararTablas(u, s, importaOrden) {
    var nu = u.values.length, ns = s.values.length;
    var cu = u.columns.length, cs = s.columns.length;
    if (cu !== cs) {
      if (cu > cs && nu === ns) {
        /* ¿Están todas las columnas esperadas dentro de las del usuario? */
        var colsU = u.columns.map(function (_, j) { return u.values.map(function (f) { return normValor(f[j]); }).join("|"); });
        var todas = s.columns.every(function (_, j) {
          var v = s.values.map(function (f) { return normValor(f[j]); }).join("|");
          return colsU.indexOf(v) !== -1;
        });
        if (todas) return { ok: false, msg: "¡Casi! Los datos están, pero sobran columnas. Se esperaban solo " + cs + ": " + s.columns.join(", ") + "." };
      }
      return { ok: false, msg: "Tu consulta devuelve " + cu + (cu === 1 ? " columna" : " columnas") + " y se esperaban " + cs + " (" + s.columns.join(", ") + ")." };
    }
    if (nu !== ns) {
      return { ok: false, msg: "Tu consulta devuelve " + nu + (nu === 1 ? " fila" : " filas") + " y se esperaban " + ns + "." +
        (nu > ns ? " ¿Falta alguna condición en el WHERE (o un LIMIT)?" : " ¿Sobra alguna condición o falta un LEFT JOIN?") };
    }
    var fu = u.values.map(firma), fs = s.values.map(firma);
    if (fu.join("\n") === fs.join("\n")) return { ok: true };
    if (fu.slice().sort().join("\n") === fs.slice().sort().join("\n")) {
      return importaOrden
        ? { ok: false, msg: "¡Casi! Las filas son las correctas, pero el orden no. Revisa el ORDER BY (¿ASC o DESC?)." }
        : { ok: true };
    }
    var malas = diferencia(fu, fs).length;
    return { ok: false, msg: "Devuelve el número correcto de filas, pero " + malas + (malas === 1 ? " no coincide" : " no coinciden") + " con lo esperado. Revisa las condiciones y las columnas." };
  }
  var motorSQL = {
    nombre: "SQL",
    precargar: function () { sqlCargar().catch(function () {}); },
    ejecutar: function (codigo) {
      return sqlCargar().then(function () {
        if (!codigo.replace(/--.*$/gm, "").trim()) return [info("Escribe una consulta. (Las líneas que empiezan por -- son comentarios y no se ejecutan.)")];
        var db = sqlEstado.db;
        var total = function () { return db.exec("SELECT total_changes()")[0].values[0][0]; };
        var antes = total();
        var t0 = performance.now();
        var res = db.exec(codigo);
        var ms = Math.round(performance.now() - t0);
        if (!res.length) {
          var n = total() - antes;
          return [el("p", "res__ok", n ? "✓ Hecho. Filas afectadas: " + n + "." : "✓ La consulta no ha devuelto ninguna fila.")];
        }
        var u = res[res.length - 1], filas = u.values.length;
        var txt = filas + (filas === 1 ? " fila" : " filas") + " · " + ms + " ms";
        if (filas > MAX_FILAS) txt += " · se muestran las " + MAX_FILAS + " primeras";
        return [ok(txt), tabla(u.columns, u.values)];
      });
    },
    comprobar: function (codigo, solucion, prep) {
      return sqlCargar().then(function () {
        if (!codigo.replace(/--.*$/gm, "").trim()) return { ok: false, msg: "Primero escribe tu consulta (las líneas con -- son comentarios)." };
        var dbU = sqlBDNueva(), dbS = sqlBDNueva();
        try {
          if (prep) { dbU.run(prep); dbS.run(prep); }
          var s = sqlUltimo(dbS, solucion);
          var u;
          try { u = sqlUltimo(dbU, codigo); }
          catch (e) { return { ok: false, msg: sqlTraducir(e) }; }
          if (!u.columns.length) return { ok: false, msg: "Tu consulta no devuelve ninguna tabla. ¿Empieza por SELECT?" };
          return compararTablas(u, s, /order\s+by/i.test(solucion));
        } finally { dbU.close(); dbS.close(); }
      });
    },
    traducir: sqlTraducir,
    tituloReset: "Vuelve a la consulta original y deja la base de datos como al principio",
    reiniciar: function () { return sqlCargar().then(function () { sqlEstado.db.close(); sqlEstado.db = sqlBDNueva(); return "Consulta y base de datos reiniciadas."; }); },
    extras: [{
      texto: "Tablas", titulo: "Ver las tablas y columnas",
      accion: function (_, mostrar) {
        sqlCargar().then(function () {
          var db = sqlEstado.db;
          var nombres = db.exec("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name");
          var lst = el("div", "res__esquema");
          (nombres[0] ? nombres[0].values : []).forEach(function (f) {
            var nombre = f[0];
            var cols = db.exec("PRAGMA table_info(" + nombre + ")")[0].values;
            var cnt = db.exec("SELECT COUNT(*) FROM " + nombre)[0].values[0][0];
            var bloque = el("div", "esquema__t"), h = el("p", "esquema__nombre");
            h.appendChild(el("b", null, nombre)); h.appendChild(el("span", null, " · " + cnt + " filas"));
            bloque.appendChild(h);
            var ul = el("ul");
            cols.forEach(function (c) {
              var li = el("li");
              li.appendChild(el("code", null, c[1]));
              li.appendChild(el("small", null, " " + (c[2] || "") + (c[5] ? " · clave" : "")));
              ul.appendChild(li);
            });
            bloque.appendChild(ul); lst.appendChild(bloque);
          });
          mostrar([info("Tablas de la base de datos de la biblioteca:"), lst]);
        });
      }
    }]
  };

  /* =================== Python (Pyodide) =================== */
  var py = { promesa: null, pyodide: null };
  function pyCargar() {
    if (!py.promesa) {
      py.promesa = cargarScript(PYODIDE + "pyodide.js")
        .then(function () { return window.loadPyodide({ indexURL: PYODIDE }); })
        .then(function (p) {
          py.pyodide = p;
          return Promise.all(["catalogo.csv", "libros.json"].map(function (a) {
            return fetch(DATOS + a).then(function (r) { return r.ok ? r.text() : null; })
              .then(function (txt) { if (txt !== null) p.FS.writeFile(a, txt); })
              .catch(function () {});
          }));
        });
    }
    return py.promesa;
  }
  function pyTraducir(e) {
    var msg = String(e.message || e).trim();
    var lineas = msg.split("\n");
    var ultima = lineas[lineas.length - 1];
    var linea = (msg.match(/File "<exec>", line (\d+)/g) || []).pop();
    var donde = linea ? " (línea " + linea.replace(/\D+/g, "") + ")" : "";
    var pistas = [
      [/^NameError: name '(\w+)' is not defined/, function (m) { return "«" + m[1] + "» no está definido. ¿Está bien escrito? ¿Has ejecutado antes la consola donde se crea?"; }],
      [/^SyntaxError/, function () { return "Error de sintaxis. Revisa paréntesis, comillas y los dos puntos (:) al final de for, if y def."; }],
      [/^IndentationError/, function () { return "Error de sangría. Las líneas dentro de un for, if o def van 4 espacios a la derecha."; }],
      [/^TypeError: can only concatenate str \(not "(\w+)"\) to str/, function (m) { return "No se puede unir texto con un " + m[1] + ". Convierte el número a texto con str()."; }],
      [/^TypeError: '<' not supported between instances of 'str' and 'int'/, function () { return "Estás comparando un texto con un número. Convierte el texto con int()."; }],
      [/^KeyError: (.+)/, function (m) { return "No existe la clave " + m[1] + " en el diccionario."; }],
      [/^IndexError/, function () { return "Te has salido de la lista: ese índice no existe (recuerda que se empieza a contar en 0)."; }],
      [/^FileNotFoundError/, function () { return "No se encuentra el archivo. Los archivos disponibles son catalogo.csv y libros.json."; }]
    ];
    for (var i = 0; i < pistas.length; i++) { var m = ultima.match(pistas[i][0]); if (m) return pistas[i][1](m) + donde + "\n" + ultima; }
    return ultima + donde;
  }
  /* Ejecuta código capturando la salida. aislado = en un espacio de nombres nuevo */
  function pyEjecutar(codigo, prep, aislado) {
    return pyCargar().then(function () {
      var p = py.pyodide, salida = [];
      var ns = aislado ? p.globals.get("dict")() : null;
      var opts = ns ? { globals: ns } : undefined;
      p.setStdout({ batched: function () {} });
      p.setStderr({ batched: function () {} });
      return Promise.resolve(prep ? p.runPythonAsync(prep, opts) : null).then(function () {
        p.setStdout({ batched: function (s) { salida.push(s); } });
        p.setStderr({ batched: function (s) { salida.push(s); } });
        return p.runPythonAsync(codigo, opts);
      }).then(function (valor) {
        var texto = salida.join("\n");
        if (valor !== undefined && valor !== null) {
          var repr = valor && valor.toString ? valor.toString() : String(valor);
          if (valor && valor.destroy) valor.destroy();
          texto += (texto ? "\n" : "") + repr;
        }
        if (ns) ns.destroy();
        return { texto: texto };
      }, function (e) {
        if (ns) ns.destroy();
        return { texto: salida.join("\n"), error: e };
      });
    });
  }
  var motorPython = {
    nombre: "Python",
    cargando: function () { return py.pyodide ? "Ejecutando…" : "Cargando Python en tu navegador (la primera vez tarda unos segundos)…"; },
    ejecutar: function (codigo, caja, prep) {
      return pyEjecutar(codigo, prep, false).then(function (r) {
        var nodos = [];
        if (r.error) {
          if (r.texto) nodos.push(el("pre", "res__pre", r.texto));
          nodos.push(error(pyTraducir(r.error)));
          return nodos;
        }
        nodos.push(ok("Ejecutado"));
        nodos.push(r.texto ? el("pre", "res__pre", r.texto) : info("(El programa no ha imprimido nada. Usa print() para ver resultados.)"));
        return nodos;
      });
    },
    comprobar: function (codigo, solucion, prep) {
      return pyEjecutar(solucion, prep, true).then(function (s) {
        return pyEjecutar(codigo, prep, true).then(function (u) {
          if (u.error) return { ok: false, msg: pyTraducir(u.error) };
          if (s.error) return { ok: false, msg: "No se pudo ejecutar la solución de referencia: " + pyTraducir(s.error) };
          return compararSalidas(u.texto, s.texto);
        });
      });
    },
    reiniciar: function () { return "Código reiniciado. (Las variables de otras consolas de esta página se mantienen.)"; }
  };

  /* =================== JavaScript =================== */
  function jsFormato(v) {
    if (typeof v === "string") return v;
    if (v === undefined) return "undefined";
    try { return JSON.stringify(v, null, 2); } catch (e) { return String(v); }
  }
  var AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
  function jsEjecutar(codigo, prep) {
    var nodos = [], lineas = [], texto = [];
    function volcar() { if (lineas.length) { nodos.push(el("pre", "res__pre", lineas.join("\n"))); lineas = []; } }
    function log() {
      var l = Array.prototype.map.call(arguments, jsFormato).join(" ");
      lineas.push(l); texto.push(l);
    }
    var consola = {
      log: log, info: log, warn: log,
      error: function () { var l = "⚠ " + Array.prototype.map.call(arguments, jsFormato).join(" "); lineas.push(l); texto.push(l); },
      table: function (datos) {
        volcar();
        var filas = Array.isArray(datos) ? datos : Object.keys(datos).map(function (k) { return datos[k]; });
        if (!filas.length) return;
        var cols = [];
        filas.forEach(function (f) {
          if (f && typeof f === "object") Object.keys(f).forEach(function (k) { if (cols.indexOf(k) === -1) cols.push(k); });
        });
        var valores = filas.map(function (f) {
          return cols.map(function (c) { var v = f[c]; return v && typeof v === "object" ? JSON.stringify(v) : v; });
        });
        valores.forEach(function (v) { texto.push(v.map(normValor).join(" | ")); });
        nodos.push(tabla(cols, valores));
      }
    };
    var fn = new AsyncFunction("console", "DATOS", (prep ? prep + "\n" : "") + codigo);
    return fn(consola, DATOS).then(function () {
      volcar();
      return { nodos: nodos, texto: texto.join("\n") };
    }, function (e) {
      volcar();
      var msg = String(e && e.message || e);
      var m = msg.match(/^(\w+) is not defined/);
      if (m) msg = "«" + m[1] + "» no está definido. ¿Está bien escrito? (JavaScript distingue mayúsculas y minúsculas).";
      if (/Failed to fetch|NetworkError/i.test(msg)) msg = "No se pudo conectar. Comprueba tu conexión a internet.";
      if (/Unexpected token|Unexpected end|missing \)/i.test(msg)) msg = "Error de sintaxis: " + msg + ". Revisa paréntesis, llaves y comillas.";
      return { nodos: nodos, texto: texto.join("\n"), error: msg };
    });
  }
  var motorJS = {
    nombre: "JavaScript",
    ejecutar: function (codigo, caja, prep) {
      return jsEjecutar(codigo, prep).then(function (r) {
        if (r.error) return r.nodos.concat([error(r.error)]);
        return [ok("Ejecutado")].concat(r.nodos.length ? r.nodos : [info("(No se ha mostrado nada. Usa console.log() para ver resultados.)")]);
      });
    },
    comprobar: function (codigo, solucion, prep) {
      return jsEjecutar(solucion, prep).then(function (s) {
        return jsEjecutar(codigo, prep).then(function (u) {
          if (u.error) return { ok: false, msg: u.error };
          if (s.error) return { ok: false, msg: "No se pudo ejecutar la solución de referencia (" + s.error + ")." };
          return compararSalidas(u.texto, s.texto);
        });
      });
    }
  };

  /* =================== SPARQL (Wikidata) =================== */
  function sparqlPedir(codigo, caja) {
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 60000);
    var endpoint = caja.dataset.endpoint || "https://query.wikidata.org/sparql";
    var url = endpoint + "?format=json&query=" + encodeURIComponent(codigo);
    return fetch(url, { headers: { Accept: "application/sparql-results+json" }, signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) {
        clearTimeout(timer);
        if (!r.ok) return r.text().then(function (t) {
          var linea = (t.match(/(Encountered[^\n]*|Lexical error[^\n]*|MalformedQueryException[^\n]*)/) || [])[0];
          throw new Error("Wikidata ha devuelto un error " + r.status + (linea ? ": " + linea : ". Revisa la sintaxis de la consulta."));
        });
        return r.json();
      }, function (e) {
        clearTimeout(timer);
        if (e.name === "AbortError") throw new Error("La consulta ha tardado demasiado. Añade un LIMIT o hazla más concreta.");
        if (/Failed to fetch|NetworkError/i.test(String(e.message))) throw new Error("No se pudo conectar con Wikidata. Comprueba tu conexión.");
        throw e;
      });
  }
  function sparqlFilas(json) {
    var vars = json.head.vars;
    return json.results.bindings.map(function (b) { return vars.map(function (v) { return b[v] ? b[v].value : null; }); });
  }
  var motorSPARQL = {
    nombre: "SPARQL",
    cargando: function () { return "Consultando Wikidata… (puede tardar unos segundos)"; },
    ejecutar: function (codigo, caja) {
      var t0 = performance.now();
      return sparqlPedir(codigo, caja).then(function (json) {
        var vars = json.head.vars, filas = json.results.bindings;
        var ms = Math.round(performance.now() - t0);
        var txt = filas.length + (filas.length === 1 ? " resultado" : " resultados") + " · " + (ms / 1000).toFixed(1) + " s";
        if (filas.length > MAX_FILAS) txt += " · se muestran los " + MAX_FILAS + " primeros";
        return [ok(txt), tabla(vars, filas.map(function (b) { return vars.map(function (v) { return b[v] || null; }); }), function (td, v) {
          if (!v) { td.textContent = ""; return; }
          if (v.type === "uri") {
            var a = el("a", null, v.value.replace(/^http:\/\/www\.wikidata\.org\/entity\//, "wd:"));
            a.href = v.value; a.target = "_blank"; a.rel = "noopener";
            td.appendChild(a);
          } else {
            td.textContent = v.value;
            if (v.datatype && /integer|decimal|double/.test(v.datatype)) td.className = "is-num";
          }
        })];
      });
    },
    comprobar: function (codigo, solucion, prep, caja) {
      return sparqlPedir(solucion, caja).then(function (sj) {
        return sparqlPedir(codigo, caja).then(function (uj) {
          var s = sparqlFilas(sj), u = sparqlFilas(uj);
          if (u.length !== s.length) return { ok: false, msg: "Tu consulta devuelve " + u.length + (u.length === 1 ? " resultado" : " resultados") + " y se esperaban " + s.length + "." };
          var valoresU = [].concat.apply([], u).filter(function (v) { return v !== null; });
          var faltan = 0;
          s.forEach(function (fila) {
            fila.forEach(function (v) { if (v !== null && valoresU.indexOf(v) === -1) faltan++; });
          });
          if (!faltan) return { ok: true };
          return { ok: false, msg: "El número de resultados es el correcto, pero faltan datos que se esperaban (" + faltan + " valores). Revisa qué variables pones en el SELECT." };
        });
      });
    },
    extras: [{
      texto: "Abrir en Wikidata", titulo: "Abre la consulta en el Wikidata Query Service",
      accion: function (codigo) { window.open("https://query.wikidata.org/#" + encodeURIComponent(codigo), "_blank", "noopener"); }
    }]
  };

  /* =================== Expresiones regulares =================== */
  function regexCoincidencias(patron, flags, texto) {
    var f = flags.replace(/[^gimsuy]/g, "");
    var re = new RegExp(patron, f.indexOf("g") === -1 ? f + "g" : f);
    var global = f.indexOf("g") !== -1;
    var res = [], m, guard = 0;
    while ((m = re.exec(texto)) && guard++ < 5000) {
      if (m[0] === "") { re.lastIndex++; continue; }
      res.push(m);
      if (!global) break;
    }
    return res;
  }
  function consolaRegex(caja) {
    var esEjercicio = caja.hasAttribute("data-ejercicio");
    var solP = extraer(caja, "solucion");
    var solR = extraer(caja, "solucion-reemplazo");
    var taP = caja.querySelector("[data-rol='patron']");
    var taT = caja.querySelector("[data-rol='texto']");
    var taR = caja.querySelector("[data-rol='reemplazo']");
    var orig = { p: prepararTextarea(taP, "Patrón"), t: prepararTextarea(taT, "Texto de prueba"), r: taR ? prepararTextarea(taR, "Reemplazo") : null };
    var flagsOrig = caja.dataset.flags || "g";
    var flagsSol = caja.dataset.solucionFlags || flagsOrig;

    var barra = el("div", "consola__barra");
    barra.appendChild(el("span", "consola__tag", "Regex"));
    barra.appendChild(el("span", "consola__nota", "Se actualiza mientras escribes"));
    var bReset = boton("Reiniciar"); barra.appendChild(bReset);
    caja.insertBefore(barra, caja.firstChild);

    var filaP = el("div", "regex__fila");
    filaP.appendChild(el("span", "regex__barra", "/"));
    filaP.appendChild(taP);
    filaP.appendChild(el("span", "regex__barra", "/"));
    var flags = el("input", "regex__flags");
    flags.value = flagsOrig; flags.setAttribute("aria-label", "Modificadores (g, i, m, u)"); flags.title = "g = todas · i = sin distinguir mayúsculas · m = multilínea · u = unicode";
    filaP.appendChild(flags);
    caja.insertBefore(filaP, taT);
    caja.insertBefore(el("p", "consola__etq", "Texto de prueba"), taT);
    if (taR) caja.insertBefore(el("p", "consola__etq", "Reemplazar por"), taR);
    taP.rows = 1;
    autoalto(taP, 24); autoalto(taT, 60); if (taR) autoalto(taR, 24);
    if (!taP.value) taP.placeholder = "escribe aquí el patrón";

    var salida = el("div", "consola__salida");
    salida.setAttribute("aria-live", "polite");
    caja.appendChild(salida);

    function actualizar() {
      salida.innerHTML = "";
      var patron = taP.value, texto = taT.value;
      if (!patron) { salida.appendChild(info("Escribe un patrón entre las barras / /.")); return; }
      var coincidencias;
      try { coincidencias = regexCoincidencias(patron, flags.value, texto); }
      catch (e) { salida.appendChild(error("El patrón no es válido: " + e.message.replace(/^Invalid regular expression: /, ""))); return; }
      var global = flags.value.indexOf("g") !== -1;
      salida.appendChild(coincidencias.length
        ? ok(coincidencias.length + (coincidencias.length === 1 ? " coincidencia" : " coincidencias") + (global ? "" : " (sin g solo se busca la primera)"))
        : el("p", "res__info", "Ninguna coincidencia."));
      var pre = el("pre", "regex__texto"), pos = 0;
      coincidencias.forEach(function (c, i) {
        pre.appendChild(document.createTextNode(texto.slice(pos, c.index)));
        var mk = el("mark", null, c[0]);
        mk.style.setProperty("--i", Math.min(i, 15));
        pre.appendChild(mk);
        pos = c.index + c[0].length;
      });
      pre.appendChild(document.createTextNode(texto.slice(pos)));
      salida.appendChild(pre);
      var nGrupos = coincidencias.length ? coincidencias[0].length - 1 : 0;
      if (nGrupos > 0) {
        var cols = ["coincidencia"];
        for (var g = 1; g <= nGrupos; g++) cols.push("grupo " + g + " ($" + g + ")");
        salida.appendChild(tabla(cols, coincidencias.map(function (c) { return Array.prototype.slice.call(c); })));
      }
      if (taR && taR.value) {
        var fl = flags.value.replace(/[^gimsuy]/g, "");
        salida.appendChild(el("p", "consola__etq", "Resultado del reemplazo"));
        salida.appendChild(el("pre", "res__pre", texto.replace(new RegExp(patron, fl), taR.value)));
      }
    }
    var t;
    function programar() { clearTimeout(t); t = setTimeout(actualizar, 150); }
    [taP, taT, flags].concat(taR ? [taR] : []).forEach(function (x) { x.addEventListener("input", programar); });
    bReset.addEventListener("click", function () {
      taP.value = orig.p; taT.value = orig.t; if (taR) taR.value = orig.r; flags.value = flagsOrig;
      [taP, taT, taR].forEach(function (x) { if (x) x.dispatchEvent(new Event("input")); });
      actualizar();
    });
    actualizar();

    if (esEjercicio && solP) {
      montarEjercicio(caja, {
        solucionTexto: "/" + solP + "/" + flagsSol + (solR != null ? "\nReemplazar por: " + solR : ""),
        ponerSolucion: function () {
          taP.value = solP; flags.value = flagsSol; if (taR && solR != null) taR.value = solR;
          [taP, taR].forEach(function (x) { if (x) x.dispatchEvent(new Event("input")); });
          actualizar();
        },
        comprobar: function () {
          if (!taP.value) return { ok: false, msg: "Primero escribe un patrón." };
          var texto = taT.value;
          var u, s;
          try { u = regexCoincidencias(taP.value, flags.value, texto).map(function (m) { return m[0]; }); }
          catch (e) { return { ok: false, msg: "El patrón no es válido: " + e.message.replace(/^Invalid regular expression: /, "") }; }
          s = regexCoincidencias(solP, flagsSol, texto).map(function (m) { return m[0]; });
          var faltan = diferencia(s, u), sobran = diferencia(u, s);
          if (faltan.length || sobran.length) {
            var partes = ["Tu patrón encuentra " + u.length + " y se esperaban " + s.length + "."];
            if (faltan.length) partes.push("Te falta encontrar: " + lista(faltan) + ".");
            if (sobran.length) partes.push("Sobra: " + lista(sobran) + ".");
            if (flags.value.indexOf("g") === -1 && s.length > 1) partes.push("Pista: sin el modificador g solo se busca la primera.");
            return { ok: false, msg: partes.join("\n") };
          }
          if (taR && solR != null) {
            var fu = flags.value.replace(/[^gimsuy]/g, ""), fs = flagsSol.replace(/[^gimsuy]/g, "");
            var ru = texto.replace(new RegExp(taP.value, fu), taR.value);
            var rs = texto.replace(new RegExp(solP, fs), solR);
            if (ru !== rs) {
              var lu = ru.split("\n"), ls = rs.split("\n"), i = 0;
              while (i < ls.length && lu[i] === ls[i]) i++;
              return { ok: false, msg: "Las coincidencias están bien, pero el reemplazo no da lo esperado.\nTu resultado:  " + (lu[i] || "") + "\nSe esperaba:   " + (ls[i] || "") };
            }
          }
          return { ok: true };
        }
      });
    }
  }

  /* =================== XML + XPath =================== */
  var xmlCache = {};
  var NS_CONOCIDOS = { dc: "http://purl.org/dc/elements/1.1/", dcterms: "http://purl.org/dc/terms/", marc: "http://www.loc.gov/MARC21/slim", oai_dc: "http://www.openarchives.org/OAI/2.0/oai_dc/" };
  function xmlParsear(txt) {
    var doc = new DOMParser().parseFromString(txt, "application/xml");
    var err = doc.getElementsByTagName("parsererror")[0];
    return { doc: doc, error: err ? (err.textContent || "").replace(/\s+/g, " ").trim() : null };
  }
  function xpathEvaluar(doc, expr) {
    var resolver = function (prefijo) { return doc.documentElement.lookupNamespaceURI(prefijo) || NS_CONOCIDOS[prefijo] || null; };
    var r = doc.evaluate(expr, doc, resolver, XPathResult.ANY_TYPE, null);
    if (r.resultType === XPathResult.NUMBER_TYPE) return { tipo: "número", valor: r.numberValue };
    if (r.resultType === XPathResult.STRING_TYPE) return { tipo: "texto", valor: r.stringValue };
    if (r.resultType === XPathResult.BOOLEAN_TYPE) return { tipo: "verdadero/falso", valor: r.booleanValue };
    var nodos = [], n;
    while ((n = r.iterateNext())) nodos.push(n);
    return { tipo: "nodos", nodos: nodos };
  }
  function valorNodo(n) { return (n.nodeType === 2 ? n.value : n.textContent || "").replace(/\s+/g, " ").trim(); }
  function consolaXPath(caja) {
    var esEjercicio = caja.hasAttribute("data-ejercicio");
    var solQ = extraer(caja, "solucion");
    var taQ = caja.querySelector("[data-rol='consulta']");
    var taX = caja.querySelector("[data-rol='xml']");
    var origQ = prepararTextarea(taQ, "Expresión XPath");
    if (!origQ) taQ.placeholder = "escribe aquí tu expresión XPath";
    if (!taX) { taX = el("textarea"); taX.setAttribute("data-rol", "xml"); caja.appendChild(taX); }
    var origX = prepararTextarea(taX, "Documento XML");

    var barra = el("div", "consola__barra");
    barra.appendChild(el("span", "consola__tag", "XPath"));
    var bReset = boton("Reiniciar"), bRun = boton("▶ Ejecutar", "consola__run", "Ejecutar (Ctrl + Enter)");
    barra.appendChild(bReset); barra.appendChild(bRun);
    caja.insertBefore(barra, taQ);
    var ajQ = autoalto(taQ, 30);

    var det = el("details", "xpath__doc");
    det.appendChild(el("summary", null, "Documento XML" + (caja.dataset.xml ? " (" + caja.dataset.xml + ")" : "") + " · puedes editarlo"));
    caja.insertBefore(det, taX);
    det.appendChild(taX);
    if (caja.dataset.abierto !== undefined) det.open = true;
    var ajX = autoalto(taX, 120);
    det.addEventListener("toggle", ajX);

    var salida = el("div", "consola__salida");
    salida.setAttribute("aria-live", "polite");
    caja.appendChild(salida);

    var listo = Promise.resolve();
    if (!origX && caja.dataset.xml) {
      var f = caja.dataset.xml;
      xmlCache[f] = xmlCache[f] || fetch(DATOS + f).then(function (r) { return r.text(); });
      listo = xmlCache[f].then(function (txt) { taX.value = txt.trim(); origX = taX.value; ajX(); });
    }
    function mostrar(nodos) { salida.innerHTML = ""; nodos.forEach(function (n) { salida.appendChild(n); }); }
    function serializar(n) {
      if (n.nodeType === 2) return "@" + n.name + " = \"" + n.value + "\"";
      if (n.nodeType === 3 || n.nodeType === 4) return n.nodeValue;
      var s = new XMLSerializer().serializeToString(n).replace(/ xmlns(:\w+)?="[^"]*"/g, "");
      return s.length > 600 ? s.slice(0, 600) + " …" : s;
    }
    function errorXML(txt) {
      var linea = txt.match(/line (\d+)/i);
      return [error("El XML no está bien formado" + (linea ? " (línea " + linea[1] + ")" : "") + ". Revisa que cada etiqueta que se abre se cierre, en el orden correcto, y que los atributos vayan entre comillas."),
              el("pre", "res__pre res__pre--min", txt.slice(0, 300))];
    }
    function ejecutar() {
      listo.then(function () {
        var p = xmlParsear(taX.value);
        if (p.error) { mostrar(errorXML(p.error)); return; }
        var expr = taQ.value.trim();
        if (!expr) { mostrar([ok("El XML está bien formado."), info("Escribe una expresión XPath para consultarlo.")]); return; }
        var r;
        try { r = xpathEvaluar(p.doc, expr); }
        catch (e) { mostrar([error("La expresión XPath no es válida. Revisa barras, corchetes y comillas.")]); return; }
        if (r.tipo !== "nodos") { mostrar([ok("Resultado (" + r.tipo + ")"), el("pre", "res__pre", String(r.valor))]); return; }
        if (!r.nodos.length) { mostrar([info("Ningún nodo coincide con la expresión.")]); return; }
        var ol = el("ol", "xpath__res");
        r.nodos.slice(0, MAX_FILAS).forEach(function (x, i) { var li = el("li", null, serializar(x)); li.style.setProperty("--i", Math.min(i, 20)); ol.appendChild(li); });
        mostrar([ok(r.nodos.length + (r.nodos.length === 1 ? " nodo" : " nodos")), ol]);
      });
    }
    bRun.addEventListener("click", ejecutar);
    [taQ, taX].forEach(function (t) {
      t.addEventListener("keydown", function (e) { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); ejecutar(); } });
    });
    bReset.addEventListener("click", function () {
      taQ.value = origQ; taX.value = origX; ajQ(); ajX();
      mostrar([info("Expresión y documento reiniciados.")]);
    });
    if (caja.dataset.ejecutar === "auto") ejecutar();

    if (esEjercicio && solQ) {
      montarEjercicio(caja, {
        solucionTexto: solQ,
        ponerSolucion: function () { taQ.value = solQ; ajQ(); ejecutar(); },
        comprobar: function () {
          return listo.then(function () {
            var expr = taQ.value.trim();
            if (!expr) return { ok: false, msg: "Primero escribe una expresión XPath." };
            var p = xmlParsear(origX);
            var s = xpathEvaluar(p.doc, solQ), u;
            try { u = xpathEvaluar(p.doc, expr); }
            catch (e) { return { ok: false, msg: "La expresión XPath no es válida. Revisa barras, corchetes y comillas." }; }
            if (s.tipo !== "nodos") {
              if (u.tipo === "nodos") return { ok: false, msg: "Tu expresión devuelve " + u.nodos.length + " nodos, pero se esperaba un " + s.tipo + (s.tipo === "número" ? " (pista: count() o sum())." : ".") };
              return String(u.valor) === String(s.valor) ? { ok: true } : { ok: false, msg: "Tu resultado es «" + u.valor + "» y no es el esperado." };
            }
            if (u.tipo !== "nodos") return { ok: false, msg: "Tu expresión devuelve un " + u.tipo + " y se esperaban nodos del documento." };
            var vu = u.nodos.map(valorNodo), vs = s.nodos.map(valorNodo);
            if (vu.length !== vs.length) return { ok: false, msg: "Tu expresión selecciona " + vu.length + (vu.length === 1 ? " nodo" : " nodos") + " y se esperaban " + vs.length + "." };
            var faltan = diferencia(vs, vu);
            if (faltan.length) return { ok: false, msg: "Seleccionas el número correcto de nodos, pero no son los esperados. Faltan: " + lista(faltan) + "." };
            return { ok: true };
          });
        }
      });
    }
  }

  /* =================== HTML + CSS (vista previa en vivo) =================== */
  var ESTILOS_BASE = "<style>body{font-family:system-ui,sans-serif;margin:14px;line-height:1.5;color:#1d2433}</style>";
  function consolaHTML(caja) {
    var esEjercicio = caja.hasAttribute("data-ejercicio");
    var sol = extraer(caja, "solucion");
    var checksTxt = extraer(caja, "comprobar");
    var ta = caja.querySelector("textarea");
    var original = prepararTextarea(ta, "Código HTML");
    var barra = el("div", "consola__barra");
    barra.appendChild(el("span", "consola__tag", "HTML"));
    barra.appendChild(el("span", "consola__nota", "La vista previa se actualiza sola"));
    var bReset = boton("Reiniciar");
    barra.appendChild(bReset);
    caja.insertBefore(barra, ta);
    var cuerpo = el("div", "html__cuerpo");
    caja.insertBefore(cuerpo, ta);
    cuerpo.appendChild(ta);
    var marco = el("iframe", "html__vista");
    marco.setAttribute("sandbox", "allow-popups allow-popups-to-escape-sandbox");
    marco.setAttribute("title", "Vista previa");
    cuerpo.appendChild(marco);
    var ajustar = autoalto(ta, 200);
    function pintar() { marco.srcdoc = "<base target=\"_blank\">" + ESTILOS_BASE + ta.value; }
    var t;
    ta.addEventListener("input", function () { clearTimeout(t); t = setTimeout(pintar, 250); });
    bReset.addEventListener("click", function () { ta.value = original; ajustar(); pintar(); });
    pintar();

    if (esEjercicio && checksTxt) {
      var checks = [];
      try { checks = JSON.parse(checksTxt); } catch (e) { caja.appendChild(error("Las comprobaciones de este ejercicio no son JSON válido.")); return; }
      montarEjercicio(caja, {
        solucionTexto: sol || "(sin solución de ejemplo)",
        ponerSolucion: function () { if (sol) { ta.value = sol; ajustar(); pintar(); } },
        comprobar: function () {
          return new Promise(function (resolver) {
            /* iframe de prueba invisible, sin scripts, accesible desde la página */
            var prueba = el("iframe");
            prueba.setAttribute("sandbox", "allow-same-origin");
            prueba.setAttribute("aria-hidden", "true");
            prueba.style.cssText = "position:absolute;left:-9999px;top:0;width:700px;height:500px;visibility:hidden";
            prueba.srcdoc = ESTILOS_BASE + ta.value;
            prueba.onload = function () {
              var d = prueba.contentDocument, w = prueba.contentWindow;
              if (!d || d.URL !== "about:srcdoc") return; /* ignora el about:blank inicial */
              var lista = el("ul", "checklist"), todos = true;
              checks.forEach(function (c, i) {
                var nodos = Array.prototype.slice.call(d.querySelectorAll(c.sel || "body"));
                var pasa = nodos.length > 0;
                if (pasa && c.min) pasa = nodos.length >= c.min;
                if (pasa && c.texto) pasa = nodos.some(function (n) { return (n.textContent || "").toLowerCase().indexOf(c.texto.toLowerCase()) !== -1; });
                if (pasa && c.attr) pasa = nodos.some(function (n) { return (n.getAttribute(c.attr) || "").trim() !== ""; });
                if (pasa && c.css) {
                  pasa = nodos.some(function (n) {
                    var v = w.getComputedStyle(n).getPropertyValue(c.css).toLowerCase();
                    if (c.valor) return v.replace(/\s+/g, "") === c.valor.toLowerCase().replace(/\s+/g, "");
                    if (c.contiene) return v.indexOf(c.contiene.toLowerCase()) !== -1;
                    return true;
                  });
                }
                if (!pasa) todos = false;
                var li = el("li", pasa ? "is-ok" : "is-ko", (pasa ? "✓ " : "✗ ") + c.msg);
                li.style.setProperty("--i", i);
                lista.appendChild(li);
              });
              prueba.parentNode.removeChild(prueba);
              resolver({ ok: todos, msg: todos ? "Tu página cumple todo lo que se pedía." : "Revisa lo que falta:", detalles: [lista] });
            };
            document.body.appendChild(prueba);
          });
        }
      });
    }
  }

  /* =================== Test de opción múltiple =================== */
  /* <div class="consola" data-lang="test" data-ejercicio markdown="0"><textarea data-rol="test">
       {"pregunta":"…","opciones":["A","B","C"],"correcta":1,"explicacion":"…","pistas":{"0":"…"}}
     </textarea></div> */
  var nTest = 0;
  function consolaTest(caja) {
    var txt = extraer(caja, "test");
    var d;
    try { d = JSON.parse(txt); } catch (e) { caja.appendChild(error("El test no es JSON válido: " + e.message)); return; }
    nTest++;
    var nombre = "test-" + nTest;
    var prev = caja.previousElementSibling;
    if (!prev || !prev.classList.contains("ejercicio")) {
      var enun = el("div", "ejercicio");
      var p = el("p");
      p.appendChild(el("strong", null, (d.titulo || "Pregunta.") + " "));
      p.appendChild(document.createTextNode(d.pregunta || ""));
      enun.appendChild(p);
      caja.parentNode.insertBefore(enun, caja);
    }
    var barra = el("div", "consola__barra");
    barra.appendChild(el("span", "consola__tag", "Test"));
    barra.appendChild(el("span", "consola__nota", "Elige una respuesta"));
    caja.appendChild(barra);
    var ops = el("div", "test__ops");
    ops.setAttribute("role", "radiogroup");
    var radios = [];
    (d.opciones || []).forEach(function (o, i) {
      var lab = el("label", "test__op");
      lab.style.setProperty("--i", i);
      var r = el("input");
      r.type = "radio"; r.name = nombre; r.value = i;
      radios.push(r);
      lab.appendChild(r);
      lab.appendChild(el("span", "test__letra", String.fromCharCode(65 + i)));
      lab.appendChild(el("span", "test__txt", o));
      r.addEventListener("change", function () {
        Array.prototype.forEach.call(ops.children, function (x) { x.classList.remove("is-elegida", "is-mal", "is-bien"); });
        lab.classList.add("is-elegida");
      });
      ops.appendChild(lab);
    });
    caja.appendChild(ops);
    montarEjercicio(caja, {
      solucionTexto: String.fromCharCode(65 + d.correcta) + ") " + d.opciones[d.correcta] + (d.explicacion ? "\n\n" + d.explicacion : ""),
      ponerSolucion: function () { radios[d.correcta].checked = true; radios[d.correcta].dispatchEvent(new Event("change")); },
      comprobar: function () {
        var elegida = radios.filter(function (r) { return r.checked; })[0];
        if (!elegida) return { ok: false, msg: "Primero elige una de las opciones." };
        var i = +elegida.value;
        var lab = elegida.parentNode;
        lab.classList.remove("is-bien", "is-mal");
        if (i === d.correcta) { lab.classList.add("is-bien"); return { ok: true, msg: d.explicacion || "" }; }
        lab.classList.add("is-mal");
        return { ok: false, msg: (d.pistas && d.pistas[String(i)]) || "Esa no es. Vuelve a leer la explicación de arriba y prueba otra vez." };
      }
    });
  }

  /* =================== arranque =================== */
  var motores = { sql: motorSQL, python: motorPython, js: motorJS, javascript: motorJS, sparql: motorSPARQL };
  function montar(caja) {
    if (caja.dataset.lista) return;
    caja.dataset.lista = "1";
    var lang = (caja.dataset.lang || (caja.classList.contains("consola-sql") ? "sql" : "")).toLowerCase();
    caja.classList.add("consola", "consola--" + lang);
    try {
      if (lang === "regex") consolaRegex(caja);
      else if (lang === "test") consolaTest(caja);
      else if (lang === "xpath") consolaXPath(caja);
      else if (lang === "html") consolaHTML(caja);
      else if (motores[lang]) consolaCodigo(caja, motores[lang]);
      else caja.appendChild(error("Lenguaje de consola desconocido: «" + lang + "»"));
    } catch (e) {
      caja.appendChild(error("No se pudo preparar la consola: " + e.message));
    }
  }
  function iniciar() {
    Array.prototype.forEach.call(document.querySelectorAll(".consola, .consola-sql"), montar);
    pintarContador();
    Array.prototype.forEach.call(document.querySelectorAll("details"), function (d) {
      d.addEventListener("toggle", function () {
        Array.prototype.forEach.call(d.querySelectorAll("textarea"), function (t) { t.dispatchEvent(new Event("input")); });
      });
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
