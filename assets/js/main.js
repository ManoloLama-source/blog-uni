/* Bits & Fichas — menú, filtro por secciones, progreso de cursos, copiar código y avisos */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reducido = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Efectos: confeti y avisos flotantes (los usa también consolas.js) ---------- */
  var COLORES = ["#c8382f", "#1f9d6b", "#2f6fd3", "#d9a21b", "#7b4ae2", "#e0662f"];
  var FX = {
    confeti: function (x, y, n) {
      if (reducido || !document.body.animate) return;
      n = n || 34;
      for (var i = 0; i < n; i++) {
        var p = document.createElement("i");
        p.className = "confeti";
        p.style.left = x + "px"; p.style.top = y + "px";
        p.style.background = COLORES[i % COLORES.length];
        if (i % 3 === 0) p.style.borderRadius = "50%";
        document.body.appendChild(p);
        var ang = Math.random() * Math.PI * 2, vel = 70 + Math.random() * 150;
        var dx = Math.cos(ang) * vel, dy = Math.sin(ang) * vel - 90;
        var anim = p.animate([
          { transform: "translate(-50%,-50%) rotate(0)", opacity: 1 },
          { transform: "translate(" + dx + "px," + dy + "px) rotate(" + (Math.random() * 720 - 360) + "deg)", opacity: 1, offset: .55 },
          { transform: "translate(" + dx * 1.2 + "px," + (dy + 220) + "px) rotate(" + (Math.random() * 900) + "deg)", opacity: 0 }
        ], { duration: 1100 + Math.random() * 600, easing: "cubic-bezier(.2,.7,.4,1)" });
        anim.onfinish = (function (el) { return function () { el.remove(); }; })(p);
      }
    },
    toast: function (titulo, texto, enlace) {
      var cont = $(".toasts") || (function () { var c = document.createElement("div"); c.className = "toasts"; c.setAttribute("aria-live", "polite"); document.body.appendChild(c); return c; })();
      var t = document.createElement("div");
      t.className = "toast";
      var h = document.createElement("p"); h.className = "toast__t"; h.textContent = titulo; t.appendChild(h);
      if (texto) { var p = document.createElement("p"); p.textContent = texto; t.appendChild(p); }
      if (enlace) { var a = document.createElement("a"); a.href = enlace.href; a.textContent = enlace.texto; a.className = "toast__a"; t.appendChild(a); }
      var x = document.createElement("button"); x.type = "button"; x.className = "toast__x"; x.setAttribute("aria-label", "Cerrar"); x.textContent = "×";
      x.addEventListener("click", function () { t.classList.add("sale"); setTimeout(function () { t.remove(); }, 300); });
      t.appendChild(x);
      cont.appendChild(t);
      setTimeout(function () { if (t.isConnected) x.click(); }, 7000);
    }
  };
  window.BYF_FX = FX;

  /* ---------- Contador de ejercicios resueltos (cabecera) ---------- */
  function pintarPuntos(animar) {
    var chip = $("#puntos");
    if (!chip) return;
    var n = 0;
    try { n = Object.keys(JSON.parse(localStorage.getItem("byf-ejercicios")) || {}).length; } catch (e) {}
    chip.hidden = n === 0;
    $(".puntos__n", chip).textContent = n;
    if (animar) { chip.classList.remove("bump"); void chip.offsetWidth; chip.classList.add("bump"); }
  }
  pintarPuntos(false);
  document.addEventListener("byf:ejercicio", function () { pintarPuntos(true); });

  /* ---------- Entradas: cada pieza aparece al llegar a ella, una detrás de otra ---------- */
  if (document.documentElement.classList.contains("anima")) {
    var entradas = new IntersectionObserver(function (lista) {
      var turno = 0;
      lista.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.style.setProperty("--d", Math.min(turno++, 9) * 75 + "ms");
        e.target.classList.add("visto");
        entradas.unobserve(e.target);
      });
    }, { rootMargin: "100000px 0px -24px 0px" });
    $$(".ficha, .articulos .ficha-hero, .curso-card, .recursos > li, .fichas-cdu > li, .reto, .cajon, .temario li, .h-sec, .prose > h2, .recursos-grupo h2, " +
       ".indice, .cartulina, .cta-avisos, .objetivos, .curso__info, .filtros, .fuentes, .pager a, .footer__logo").forEach(function (el) { entradas.observe(el); });
  }

  /* ---------- Índice de la página, sacado de los títulos ---------- */
  var indice = $("[data-indice]");
  var titulos = $$(".trio__centro .prose > h2");
  if (indice && titulos.length > 1) {
    var rotulo = document.createElement("p"); rotulo.textContent = indice.getAttribute("aria-label");
    var lista = document.createElement("ol");
    titulos.forEach(function (h, i) {
      if (!h.id) h.id = "apartado-" + (i + 1);
      var li = document.createElement("li"), a = document.createElement("a");
      a.href = "#" + encodeURIComponent(h.id); a.textContent = h.textContent;
      li.appendChild(a); lista.appendChild(li);
    });
    indice.appendChild(rotulo); indice.appendChild(lista); indice.hidden = false;
    var enlaces = $$("a", lista), pendiente = false;
    var situar = function () {
      pendiente = false;
      var cual = 0;
      titulos.forEach(function (h, i) { if (h.getBoundingClientRect().top < 160) cual = i; });
      enlaces.forEach(function (a, i) { if (i === cual) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
    };
    window.addEventListener("scroll", function () { if (!pendiente) { pendiente = true; requestAnimationFrame(situar); } }, { passive: true });
    situar();
  }

  /* ---------- Efecto 3D suave en las tarjetas de curso ---------- */
  if (!reducido && window.matchMedia("(hover: hover)").matches) {
    $$(".curso-card").forEach(function (c) {
      c.addEventListener("mousemove", function (e) {
        var r = c.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.setProperty("--rx", (-y * 6).toFixed(2) + "deg");
        c.style.setProperty("--ry", (x * 8).toFixed(2) + "deg");
        c.style.setProperty("--mx", ((x + .5) * 100).toFixed(1) + "%");
        c.style.setProperty("--my", ((y + .5) * 100).toFixed(1) + "%");
      });
      c.addEventListener("mouseleave", function () { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); });
    });
  }

  /* ---------- Menú móvil ---------- */
  var menuBtn = $("#menu-btn"), nav = $("#nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var abierto = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
  }

  /* ---------- Máquina de escribir de la portada ---------- */
  var typer = $("#typer");
  if (typer) {
    var lineas = [];
    try { lineas = JSON.parse(typer.dataset.lineas); } catch (e) {}
    if (reducido) {
      typer.textContent = lineas.join("\n");
    } else {
      var li = 0, ci = 0;
      (function paso() {
        if (li >= lineas.length) {
          setTimeout(function () { typer.textContent = ""; li = 0; ci = 0; paso(); }, 3500);
          return;
        }
        var linea = lineas[li];
        if (ci <= linea.length) {
          var hecho = lineas.slice(0, li).join("\n");
          typer.textContent = (hecho ? hecho + "\n" : "") + linea.slice(0, ci);
          ci++;
          setTimeout(paso, 38 + Math.random() * 50);
        } else {
          li++; ci = 0;
          setTimeout(paso, 380);
        }
      })();
    }
  }

  /* ---------- Cajonera: filtrar artículos por sección ---------- */
  var cajones = $$(".cajon");
  var fichero = $("#fichero");
  if (cajones.length && fichero) {
    var desc = $("#cajonera-desc"), vacio = $("#vacio");
    var descTodas = desc ? desc.textContent : "";
    function abrir(id, opts) {
      opts = opts || {};
      var btn = cajones.filter(function (b) { return b.dataset.filtro === id; })[0] || cajones[0];
      id = btn.dataset.filtro;
      cajones.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      if (desc) desc.textContent = btn.dataset.desc || descTodas;
      var n = 0;
      $$(".ficha", fichero).forEach(function (f) {
        var ok = id === "todas" || f.dataset.seccion === id;
        f.hidden = !ok;
        if (ok) { n++; f.style.animation = "none"; void f.offsetWidth; f.style.animation = ""; }
      });
      if (vacio) vacio.hidden = n !== 0;
      var pie = $("#mueble-pie"), total = +btn.dataset.n || 0;
      if (pie) pie.textContent = btn.dataset.nombre + ": " + (total === 0 ? "cajón vacío de momento" : total === 1 ? "ver 1 artículo" : "ver " + total + " artículos");
      document.dispatchEvent(new CustomEvent("byf:cajon", { detail: id }));
      if (!opts.sinHash) {
        try { history.replaceState(null, "", id === "todas" ? location.pathname : "#" + id); } catch (e) {}
      }
    }
    cajones.forEach(function (b) {
      b.addEventListener("click", function () { abrir(b.dataset.filtro); });
    });
    var h = decodeURIComponent(location.hash.slice(1));
    if (h && cajones.some(function (b) { return b.dataset.filtro === h; })) {
      abrir(h, { sinHash: true });
      var sec = $("#secciones");
      if (sec) sec.scrollIntoView();
    }
  }

  /* ---------- Progreso de los cursos (se guarda en este navegador) ---------- */
  var KEY = "byf-progreso";
  function leer() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function guardar(p) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {}
  }
  var progreso = leer();
  function hechas(curso) { return progreso[curso] || []; }

  function pintarProgreso() {
    $$("[data-leccion]").forEach(function (li) {
      var url = li.dataset.leccion;
      var ok = Object.keys(progreso).some(function (c) { return progreso[c].indexOf(url) !== -1; });
      li.classList.toggle("is-hecha", ok);
    });
    $$(".progreso").forEach(function (p) {
      var total = +p.dataset.total || 0;
      var n = Math.min(hechas(p.dataset.curso).length, total);
      var pct = total ? Math.round(n / total * 100) : 0;
      var bar = $(".progreso__bar i", p);
      if (bar) bar.style.width = pct + "%";
      var txt = $(".progreso__txt", p);
      if (txt) txt.textContent = n + " de " + total + (total === 1 ? " lección completada" : " lecciones completadas") + (n === total && total ? " 🎉" : "");
    });
    $$(".progreso-chip").forEach(function (c) {
      var n = hechas(c.dataset.curso).length;
      c.textContent = n ? n + "/" + c.dataset.total + " ✓" : "";
    });
    $$("[data-completar]").forEach(function (b) {
      var ok = hechas(b.dataset.curso).indexOf(b.dataset.completar) !== -1;
      b.classList.toggle("is-hecha", ok);
      b.setAttribute("aria-pressed", ok ? "true" : "false");
    });
    /* "Empezar" pasa a "Continuar" si ya hay lecciones hechas */
    $$("[data-continuar]").forEach(function (a) {
      var c = a.dataset.continuar;
      var primeraPendiente = $$(".temario:not(.temario--prox) [data-leccion]").filter(function (li) {
        return hechas(c).indexOf(li.dataset.leccion) === -1;
      })[0];
      if (hechas(c).length && primeraPendiente) {
        a.textContent = "Continuar el curso →";
        a.href = $("a", primeraPendiente).href;
      }
    });
  }
  function completarLeccion(b, forzar) {
    var c = b.dataset.curso, url = b.dataset.completar;
    var lst = hechas(c).slice();
    var i = lst.indexOf(url);
    if (i === -1) lst.push(url);
    else if (!forzar) lst.splice(i, 1);
    else return false;
    progreso[c] = lst;
    guardar(progreso);
    pintarProgreso();
    return i === -1;
  }
  $$("[data-completar]").forEach(function (b) {
    b.addEventListener("click", function () {
      if (completarLeccion(b)) {
        var r = b.getBoundingClientRect();
        FX.confeti(r.left + r.width / 2, r.top, 60);
      }
    });
  });
  pintarProgreso();

  /* ---------- Botón "Copiar" en los bloques de código ---------- */
  $$(".prose pre").forEach(function (pre) {
    if (pre.closest(".consola, .consola-sql")) return;
    var cont = pre.parentElement.classList.contains("highlight") ? pre.parentElement : pre;
    cont.classList.add("con-copiar");
    var b = document.createElement("button");
    b.type = "button";
    b.className = "copiar";
    b.textContent = "Copiar";
    b.addEventListener("click", function () {
      var texto = pre.innerText;
      var ok = function () { b.textContent = "¡Copiado!"; setTimeout(function () { b.textContent = "Copiar"; }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(texto).then(ok, function () {});
    });
    cont.appendChild(b);
  });

  /* ---------- Lección superada: todos los ejercicios resueltos ---------- */
  document.addEventListener("byf:leccion-superada", function () {
    var b = $("[data-completar]");
    if (b) completarLeccion(b, true);
    FX.confeti(window.innerWidth / 2, window.innerHeight / 3, 90);
    var sig = $(".pager__next");
    FX.toast(b ? "¡Lección superada! 🎉" : "¡Todos los retos resueltos! 🎉",
      b ? "Has resuelto todos los ejercicios. La lección queda marcada como completada." : "Has completado todos los ejercicios de esta página.",
      sig ? { href: sig.href, texto: (sig.querySelector("small") ? "Seguir: " : "") + (sig.lastChild.textContent || "Siguiente").trim() + " →" } : null);
  });

  /* ---------- Página de retos: filtro por lenguaje y nivel ---------- */
  var filtros = $$(".filtro-reto");
  if (filtros.length) {
    var activo = { lang: "todos", nivel: "todos" };
    function aplicar() {
      var n = 0;
      $$(".reto").forEach(function (r) {
        var ok = (activo.lang === "todos" || r.dataset.lang === activo.lang) && (activo.nivel === "todos" || r.dataset.nivel === activo.nivel);
        r.hidden = !ok;
        if (ok) n++;
      });
      var c = $("#retos-n"); if (c) c.textContent = n;
    }
    filtros.forEach(function (b) {
      b.addEventListener("click", function () {
        var tipo = b.dataset.tipo;
        activo[tipo] = b.dataset.valor;
        $$(".filtro-reto[data-tipo='" + tipo + "']").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        aplicar();
      });
    });
    aplicar();
  }

  /* ---------- Botón de avisos (OneSignal) ---------- */
  var principal = $("#btn-avisos");
  var onesignalOn = principal && principal.dataset.onesignal === "true";
  var feed = principal ? principal.dataset.feed : "/feed.xml";
  var botones = $$("#btn-avisos, [data-avisos]");

  function marcar(si) {
    botones.forEach(function (b) {
      b.classList.toggle("is-ok", !!si);
      var span = $("span", b);
      if (!span) return;
      if (!b.dataset.txt) b.dataset.txt = span.textContent;
      span.textContent = si ? "Avisos activados" : b.dataset.txt;
    });
  }
  if (onesignalOn) {
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(function (OneSignal) {
      try {
        marcar(OneSignal.User.PushSubscription.optedIn);
        OneSignal.User.PushSubscription.addEventListener("change", function (ev) {
          marcar(ev.current && ev.current.optedIn);
        });
      } catch (e) {}
    });
  }
  botones.forEach(function (b) {
    b.addEventListener("click", function () {
      if (!onesignalOn) { location.href = feed; return; }
      window.OneSignalDeferred.push(function (OneSignal) {
        if (!OneSignal.Notifications.isPushSupported()) {
          alert("Este navegador no admite notificaciones. Puedes seguir el blog por RSS.");
          location.href = feed;
          return;
        }
        if (OneSignal.User.PushSubscription.optedIn) {
          alert("Los avisos ya están activados en este navegador.");
          return;
        }
        if (OneSignal.Notifications.permissionNative === "denied") {
          alert("Tienes las notificaciones bloqueadas para esta web.\n\n" +
                "Pulsa el candado (o el icono) a la izquierda de la dirección, " +
                "cambia «Notificaciones» a «Permitir» y recarga la página.");
          return;
        }
        if (OneSignal.Notifications.permission) OneSignal.User.PushSubscription.optIn();
        else OneSignal.Slidedown.promptPush({ force: true });
      });
    });
  });
})();
