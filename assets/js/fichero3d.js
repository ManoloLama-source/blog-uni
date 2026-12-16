/* Bits & Fichas — el fichero de la portada.
   Un mueble de fichas hecho solo con geometría. Cada cajón es una sección CDU
   y abrirlo filtra los artículos. Si three.js o WebGL fallan, se queda el dibujo fijo. */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";

const caja = document.getElementById("mueble");
const datos = caja && JSON.parse(document.getElementById("mueble-datos").textContent);
if (caja) montar().catch((e) => console.warn("Fichero 3D no disponible:", e));

async function montar() {
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const lienzo = renderer.domElement;
  lienzo.className = "mueble__lienzo";
  lienzo.setAttribute("aria-hidden", "true");

  try { await Promise.all([document.fonts.load("600 60px 'IBM Plex Mono'"), document.fonts.load("600 40px 'IBM Plex Sans'")]); } catch (e) {}

  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(26, 1, 1, 240);

  /* ---------- Estudio: un foco grande y dos tiras de luz ---------- */
  const estudio = new THREE.Scene();
  estudio.background = new THREE.Color(0xa09684);
  const panel = (w, h, luz, pos) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(luz, luz, luz), side: THREE.DoubleSide }));
    m.position.set(...pos); m.lookAt(0, 0, 0); estudio.add(m);
  };
  panel(22, 16, 5, [-18, 20, 16]);
  panel(3, 30, 7, [26, 4, 12]);
  panel(3, 26, 3, [-26, 0, -6]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  escena.environment = pmrem.fromScene(estudio, 0.03).texture;
  escena.environmentIntensity = 1.05;
  pmrem.dispose();

  const sol = new THREE.DirectionalLight(0xfff4e6, 2.7);
  sol.position.set(-5, 13, 17);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  Object.assign(sol.shadow.camera, { left: -12, right: 12, top: 13, bottom: -11, near: 1, far: 50 });
  sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.03;
  escena.add(sol);

  /* ---------- Materiales ---------- */
  /* madera: vetas dibujadas en un canvas, con el corte de cada pieza un poco distinto */
  const vetas = textura(1024, 512, (x, w, h) => {
    x.fillStyle = "#fff"; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 150; i++) {
      const y = (i * 61.8) % h, a = 1.5 + (i % 5) * 1.3, f = 1 + (i % 2), fase = i * 1.7;
      x.strokeStyle = `rgba(70,34,10,${0.04 + (i % 7) * 0.016})`; x.lineWidth = 0.8 + (i % 4) * 0.9;
      x.beginPath();
      for (let u = 0; u <= w; u += 16) x.lineTo(u, y + Math.sin(u / w * Math.PI * 2 * f + fase) * a);
      x.stroke();
    }
  });
  const madera = (color, corte = 0) => {
    const map = vetas.clone();
    map.wrapS = map.wrapT = THREE.RepeatWrapping; map.repeat.set(0.11, 0.2); map.offset.set(corte * 0.37, corte * 0.23);  map.needsUpdate = true;
    return new THREE.MeshPhysicalMaterial({ color, map, roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.35 });
  };
  const esmalte = madera(0xa06c40);
  const laton = new THREE.MeshPhysicalMaterial({ color: 0xd1ab55, metalness: 1, roughness: 0.24 });
  const chapa = new THREE.MeshStandardMaterial({ color: 0x6b4526, roughness: 0.6 });
  const papel = new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.9 });

  function contorno(w, h, r) {
    const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }
  function bloque(w, h, d, mat, r = 0.06, b = 0.035) {
    const g = new THREE.ExtrudeGeometry(contorno(w - 2 * b, h - 2 * b, r), { depth: d - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 6 });
    g.center();
    const m = new THREE.Mesh(g, mat);
    m.castShadow = m.receiveShadow = true;
    return m;
  }

  /* ---------- Textos: etiquetas y ficha, dibujados en canvas ---------- */
  function textura(w, h, pintar) {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    pintar(c.getContext("2d"), w, h);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    return t;
  }
  const SANS = "'IBM Plex Sans', Arial, sans-serif", MONO = "'IBM Plex Mono', monospace";
  function ajustar(ctx, texto, ancho, px, letra) {
    do { ctx.font = `600 ${px}px ${letra}`; px -= 2; } while (ctx.measureText(texto).width > ancho && px > 18);
  }
  const etiqueta = (d) => textura(640, 256, (x, w, h) => {
    x.fillStyle = "#fffdf7"; x.fillRect(0, 0, w, h);
    x.textAlign = "center"; x.fillStyle = d.color;
    ajustar(x, d.cdu, w - 60, 108, MONO); x.fillText(d.cdu, w / 2, 122);
    x.fillStyle = "#1d2433";
    ajustar(x, d.nombre, w - 50, 66, SANS); x.fillText(d.nombre, w / 2, 208);
  });
  const ficha = (d) => textura(900, 640, (x, w, h) => {
    x.fillStyle = "#fffdf7"; x.fillRect(0, 0, w, h);
    x.strokeStyle = "#d3dff2"; x.lineWidth = 3;
    for (let y = 210; y < h; y += 72) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
    x.strokeStyle = d.color; x.lineWidth = 5;
    x.beginPath(); x.moveTo(0, 118); x.lineTo(w, 118); x.stroke();
    x.fillStyle = d.color; x.font = `600 66px ${MONO}`; x.fillText(d.cdu, 44, 90);
    x.fillStyle = "#1d2433"; x.font = `600 48px ${SANS}`;
    let linea = "", y = 192;
    for (const p of (d.ultimo || d.nombre).split(" ")) {
      if (x.measureText(linea + p).width > w - 90) { x.fillText(linea, 44, y); linea = ""; y += 72; }
      linea += p + " ";
    }
    x.fillText(linea, 44, y);
  });

  /* ---------- El mueble ---------- */
  const A = 4.3, H = 2.75, F = 7, G = 0.2, COL = 2, FIL = Math.ceil(datos.length / COL);
  const ancho = COL * A + (COL + 1) * G, alto = FIL * H + (FIL + 1) * G;
  const mueble = new THREE.Group();
  escena.add(mueble);
  const pon = (m, x, y, z) => { m.position.set(x, y, z); mueble.add(m); return m; };
  for (let c = 0; c <= COL; c++) pon(bloque(G, alto, F, esmalte), -ancho / 2 + G / 2 + c * (A + G), 0, 0);
  for (let f = 0; f <= FIL; f++) pon(bloque(ancho, G, F, esmalte), 0, -alto / 2 + G / 2 + f * (H + G), 0);
  pon(bloque(ancho, alto, 0.15, chapa), 0, 0, -F / 2);
  pon(bloque(ancho + 0.5, 0.32, F + 0.5, esmalte, 0.1, 0.06), 0, alto / 2 + 0.14, 0.05);
  pon(bloque(ancho + 0.3, 0.6, F + 0.2, esmalte, 0.1, 0.06), 0, -alto / 2 - 0.28, 0);

  /* sombra de contacto: se difumina sola y nunca se corta en el borde del lienzo */
  const mancha = textura(256, 256, (x, w, h) => {
    const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, "rgba(58,36,18,.85)"); g.addColorStop(0.55, "rgba(58,36,18,.6)"); g.addColorStop(1, "rgba(58,36,18,0)");
    x.fillStyle = g; x.fillRect(0, 0, w, h);
  });
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(ancho * 1.34, F * 1.7), new THREE.MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false, toneMapped: false }));
  suelo.rotation.x = -Math.PI / 2; suelo.position.set(-0.3, -alto / 2 - 0.58, 0);
  mueble.add(suelo);

  const marco = (() => {
    const s = contorno(3.1, 1.34, 0.08); s.holes.push(contorno(2.8, 1.04, 0.04));
    return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 2 });
  })();
  const tirador = new THREE.TorusGeometry(0.46, 0.075, 12, 36, Math.PI);
  const pomo = new THREE.SphereGeometry(0.13, 18, 12);
  const N = 46, geoFicha = new THREE.BoxGeometry(A - 0.7, 1.85, 0.03), geoGuia = new THREE.BoxGeometry(1, 0.34, 0.04);

  const cajones = datos.map((d, i) => {
    const g = new THREE.Group();
    const col = i % COL, fila = Math.floor(i / COL);
    g.position.set(-ancho / 2 + G + A / 2 + col * (A + G), alto / 2 - G - H / 2 - fila * (H + G), 0);
    const añade = (m, x, y, z) => { m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
    const Z = F / 2;
    añade(bloque(A - 0.1, H - 0.1, 0.26, madera(0xc8925c, i + 1), 0.08, 0.05), 0, 0, Z - 0.1);
    añade(new THREE.Mesh(marco, laton), 0, 0.42, Z + 0.04);
    const et = añade(new THREE.Mesh(new THREE.PlaneGeometry(2.86, 1.1), new THREE.MeshStandardMaterial({ map: etiqueta(d), roughness: 0.8 })), 0, 0.42, Z + 0.05);
    et.castShadow = false;
    añade(new THREE.Mesh(tirador, laton), 0, -0.55, Z + 0.2).rotation.x = Math.PI + 0.35;
    for (const s of [-1, 1]) añade(new THREE.Mesh(pomo, laton), s * 0.46, -0.55, Z + 0.12);
    añade(bloque(A - 0.3, 0.08, F - 0.6, chapa, 0.02, 0.01), 0, -H / 2 + 0.2, -0.1);
    for (const s of [-1, 1]) añade(bloque(0.08, 1.3, F - 0.6, chapa, 0.02, 0.01), s * (A / 2 - 0.2), -H / 2 + 0.8, -0.1);

    const fichas = new THREE.InstancedMesh(geoFicha, papel, N);
    const guias = new THREE.InstancedMesh(geoGuia, new THREE.MeshStandardMaterial({ color: d.color, roughness: 0.8 }), 5);
    const o = new THREE.Object3D();
    for (let k = 0, q = 0; k < N; k++) {
      const azar = Math.abs(Math.sin((k + 1) * 12.9 + i * 78.2) * 43758.5) % 1;
      const z = Z - 1.0 - k * 0.12, guia = k % 9 === 5;
      o.position.set((azar - 0.5) * 0.06, -0.18 + azar * 0.07, z); o.rotation.x = -0.13 - azar * 0.05; o.updateMatrix();
      fichas.setMatrixAt(k, o.matrix);
      if (guia && q < 5) { o.position.set(-1.15 + q * 0.57, 0.86, z - 0.14); o.updateMatrix(); guias.setMatrixAt(q++, o.matrix); }
    }
    for (const m of [fichas, guias]) { m.castShadow = m.receiveShadow = true; g.add(m); }

    const cara = new THREE.MeshStandardMaterial({ map: ficha(d), roughness: 0.85 });
    const asoma = añade(new THREE.Mesh(new THREE.BoxGeometry(A - 0.7, 2.56, 0.04), [papel, papel, papel, papel, cara, papel]), 0, -0.1, Z - 0.62);
    asoma.rotation.x = -0.1;
    const zona = añade(new THREE.Mesh(new THREE.BoxGeometry(A, H, 0.5), new THREE.MeshBasicMaterial({ visible: false })), 0, 0, Z);
    zona.castShadow = false; zona.userData.i = i;
    mueble.add(g);
    return { d, g, asoma, zona, e: 0 };
  });

  /* ---------- Fichas de los cursos: salen volando del mueble ---------- */
  const cursos = JSON.parse(document.getElementById("cursos-datos").textContent);
  const CW = 3.6, CH = 2.4, geoCurso = new THREE.BoxGeometry(CW, CH, 0.05);
  const caraCurso = (c) => textura(720, 480, (x, w, h) => {
    x.fillStyle = "#fffdf7"; x.fillRect(0, 0, w, h);
    x.strokeStyle = "#d3dff2"; x.lineWidth = 3;
    for (let y = 226; y < h; y += 68) { x.beginPath(); x.moveTo(0, y); x.lineTo(w, y); x.stroke(); }
    x.fillStyle = c.color; x.fillRect(0, 150, w, 7);
    ajustar(x, c.lang, w - 80, 96, MONO); x.fillText(c.lang, 40, 112);
    x.fillStyle = "rgba(29,36,51,.3)"; x.fillText(c.lang, 40, 112); x.fillRect(0, 150, w, 7);
    x.strokeStyle = "#1d2433"; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8);
    x.fillStyle = "#f4efe3"; x.lineWidth = 4; x.beginPath(); x.arc(w / 2, h - 34, 13, 0, 7); x.fill(); x.stroke();
    x.fillStyle = "#1d2433"; x.font = `600 52px ${SANS}`;
    let linea = "", y = 216;
    for (const p of c.titulo.split(" ")) {
      if (x.measureText(linea + p).width > w - 80) { x.fillText(linea, 40, y); linea = ""; y += 68; }
      linea += p + " ";
    }
    x.fillText(linea, 40, y);
  });
  const vuelan = cursos.map((c, i) => {
    const cara = new THREE.MeshStandardMaterial({ map: caraCurso(c), roughness: 0.8 });
    const m = new THREE.Mesh(geoCurso, [papel, papel, papel, papel, cara, papel]);
    m.castShadow = true; m.userData.i = i; m.visible = false;
    escena.add(m);
    return { c, m, sube: 0 };
  });

  /* ---------- Estado ---------- */
  const portada = caja.closest(".hero"), sitio = portada.querySelector(".hero__escena");
  const actos = [...portada.querySelectorAll(".acto")], pausa = document.getElementById("pausa");
  let activo = 0, encima = -1, ficha3 = -1, px = 0, py = 0, sx = 0, sy = 0, p = 0, sp = 0;
  let visible = true, raf = 0, antes = 0, lentos = 0, ligero = false, turnoSombra = 0;
  let reloj = quieto ? 99 : 0, girado = 0, elegido = false, parado = quieto, cambio = 5.5, movil = false;
  const botonDe = (id) => document.querySelector(`.cajon[data-filtro="${id}"]`);
  const marcar = (id) => { const i = datos.findIndex((d) => d.id === id); if (i >= 0) { activo = i; elegido = true; despertar(); } };
  const encendido = document.querySelector(".cajon.is-on");
  if (encendido && encendido.dataset.filtro !== "todas") marcar(encendido.dataset.filtro);

  const suave = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
  const frena = (x) => { x = Math.min(1, Math.max(0, x)); return 1 - Math.pow(1 - x, 4); };
  const rebota = (x) => { x = Math.min(1, Math.max(0, x)); const c = 1.4; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
  const t = Math.tan(THREE.MathUtils.degToRad(camara.fov / 2));
  const centro = new THREE.Vector3(), aire = new THREE.Vector3(), pared = new THREE.Vector3(), origen = new THREE.Vector3(), giro = new THREE.Quaternion(), eje = new THREE.Euler();

  /* Acto 1: el mueble. Acto 2: se abre entero y la cámara lo rodea. Acto 3: las fichas forman un panel. */
  function encuadre(b, entrada) {
    const altoUtil = movil ? 0.45 : 1, anchoUtil = movil ? 1 : 0.58;
    const lejos = Math.max(((movil ? 16.5 : 19) + b * 3.4) / 2 / t / altoUtil, ((movil ? 13.5 : 16.5) + b * 2.5) / 2 / t / (camara.aspect * anchoUtil));
    const az = 0.56 - b * 1.12 + sx * 0.2 + (1 - entrada) * 2.4, el = 0.3 + b * 0.2 - sy * 0.08;
    centro.set(0, 1.35, 0.9);
    camara.position.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(lejos).add(centro);
    camara.lookAt(centro);
    camara.updateMatrixWorld();
    escena.environmentRotation.set(sy * 0.3, -sx * 0.6, 0);
  }

  /* Reparte las fichas en filas 3-4-3 (en móvil, de dos en dos) */
  function hueco(i) {
    const n = cursos.length;
    if (movil) { const filas = Math.ceil(n / 2), f = Math.floor(i / 2), solo = f === filas - 1 && n % 2; return [solo ? 0.5 : 0.3 + (i % 2) * 0.4, 0.365 + (f + 0.5) * 0.56 / filas, Math.min(0.42, 0.51 / filas / camara.aspect * (CW / CH))]; }
    let f = 0, resta = i, hay = 3, quedan = n;
    while (resta >= hay) { resta -= hay; quedan -= hay; f++; hay = f % 2 ? 4 : 3; }
    const enFila = Math.min(hay, quedan), filas = Math.max(1, Math.ceil(n / 3.5));
    return [0.7 + (resta - (enFila - 1) / 2) * 0.139, 0.5 + (f - (filas - 1) / 2) * 0.139 * camara.aspect * (CH / CW) * 1.02, 0.127];
  }

  function fichas(b, c, quietas) {
    const n = vuelan.length;
    vuelan.forEach((v, i) => {
      const sale = quieto ? 0 : rebota((reloj - 1.7 - i * 0.11) / 1.1);
      const c1 = suave(c * 1.7 - (i / n) * 0.7);
      v.m.visible = sale > 0.01;
      if (!v.m.visible) return;
      /* en el aire: una corona de fichas que gira sobre el mueble */
      const a = (i / n) * Math.PI * 2 + girado + b * 1.5, radio = 5 + b * 1.2;
      aire.set(Math.cos(a) * radio, alto / 2 + 2.3 + Math.sin(reloj * 1.1 + i * 1.7) * 0.28 + b * 0.5, Math.sin(a) * radio * 0.8);
      cajones[i % cajones.length].g.getWorldPosition(origen); origen.z += 2.4;
      aire.lerpVectors(origen, aire, sale);
      aire.y += Math.sin(Math.min(1, sale) * Math.PI) * 1.4;
      /* en el panel: cada ficha, a su hueco de la pantalla */
      const [hx, hy, fr] = hueco(i);
      pared.set(hx * 2 - 1, 1 - hy * 2, 0.5).unproject(camara).sub(camara.position).normalize();
      const frente3 = pared.dot(camara.getWorldDirection(origen)), D = CW / (fr * 2 * t * camara.aspect);
      pared.multiplyScalar(D / frente3).add(camara.position);
      v.m.position.lerpVectors(aire, pared, c1);
      v.m.position.y += Math.sin(c1 * Math.PI) * 1.6;
      v.sube += ((i === ficha3 ? 1 : 0) - v.sube) * quietas;
      const e = THREE.MathUtils.lerp(0.5 * Math.min(1, sale), 1 + v.sube * 0.09, c1);
      v.m.scale.setScalar(Math.max(0.001, e));
      const baile = 1 - c1;
      eje.set(Math.sin(reloj * 0.9 + i) * 0.14 * baile, Math.sin(reloj * 0.7 + i * 2) * 0.42 * baile + (1 - Math.min(1, sale)) * 5 + Math.sin(c1 * Math.PI) * 2.2, Math.sin(reloj * 0.8 + i * 3) * 0.12 * baile + v.sube * -0.03);
      v.m.quaternion.copy(camara.quaternion).multiply(giro.setFromEuler(eje));
    });
  }

  function cuadro(ahora) {
    raf = 0;
    const real = (ahora - antes) / 1000; antes = ahora;
    const dt = Math.min(0.1, real > 0 ? real : 0.016);
    /* equipo lento: menos resolución y sombras a saltos, para que siga fluido */
    if (!ligero && real < 0.5) { lentos = real > 0.03 ? lentos + 1 : 0; if (lentos > 10) { ligero = true; renderer.setPixelRatio(1); renderer.shadowMap.autoUpdate = false; medir(); } }
    if (ligero && ++turnoSombra % 3 === 0) renderer.shadowMap.needsUpdate = true;

    const k = quieto ? 1 : 1 - Math.exp(-dt * 6);
    let resto = 0;
    const ir = (a, b) => { resto = Math.max(resto, Math.abs(b - a)); return a + (b - a) * k; };
    if (!parado || reloj < 4) { reloj += dt; girado += dt * 0.16; }
    sx = ir(sx, px); sy = ir(sy, py); sp = ir(sp, p);
    const entrada = frena(reloj / 1.9), b = suave((sp - 0.14) / 0.28), c = suave((sp - 0.56) / 0.34);

    /* mientras nadie elija cajón, el mueble se enseña solo */
    if (!elegido && !parado && reloj > cambio) { cambio = reloj + 3.2; if (b < 0.1) activo = (activo + 1) % cajones.length; }

    cajones.forEach((j, i) => {
      const ola = Math.sin(Math.PI * Math.min(1, Math.max(0, (reloj - 0.7 - i * 0.12) / 0.9))) * 0.5;
      const turno = suave(b * 1.8 - i * 0.14) * (0.42 + ((i * 5) % 3) * 0.2);
      j.e = ir(j.e, Math.max(i === activo && reloj > 1.5 ? 1 : i === encima ? 0.16 : 0, turno, quieto ? 0 : ola));
      j.g.position.z = j.e * 3.9;
      j.asoma.position.y = -0.1 + suave((j.e - 0.45) / 0.55) * 1.95;
    });
    mueble.position.y = (entrada - 1) * 13 - c * 22;
    mueble.visible = c < 0.99;
    encuadre(b, entrada);
    fichas(b, c, k);
    renderer.render(escena, camara);

    const acto = sp < 0.2 ? 0 : sp < 0.6 ? 1 : 2;
    if (+portada.dataset.acto !== acto) { portada.dataset.acto = acto; actos.forEach((x, i) => x.classList.toggle("is-acto", i === acto)); }
    if (!parado || resto > 0.0008 || reloj < 4) despertar();
  }
  function despertar() { if (!raf && visible) raf = requestAnimationFrame(cuadro); }

  function medir() {
    const w = caja.clientWidth, h = caja.clientHeight;
    if (!w || !h) return;
    movil = innerWidth <= 860;
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    if (movil) camara.setViewOffset(w, h, 0, -h * 0.175, w, h); else camara.setViewOffset(w, h, -w * 0.21, h * 0.03, w, h);
    camara.updateProjectionMatrix();
    despertar();
  }

  /* ---------- Ratón, dedo y scroll ---------- */
  const rayo = new THREE.Raycaster(), punto = new THREE.Vector2();
  function cual(ev) {
    const r = lienzo.getBoundingClientRect();
    punto.set((ev.clientX - r.left) / r.width * 2 - 1, 1 - (ev.clientY - r.top) / r.height * 2);
    rayo.setFromCamera(punto, camara);
    const enPanel = sp > 0.78, dado = rayo.intersectObjects(enPanel ? vuelan.map((v) => v.m) : cajones.map((j) => j.zona))[0];
    return [enPanel, dado ? dado.object.userData.i : -1];
  }
  lienzo.addEventListener("pointermove", (ev) => {
    if (ev.pointerType !== "mouse") return;
    const [enPanel, i] = cual(ev);
    encima = enPanel ? -1 : i; ficha3 = enPanel ? i : -1;
    lienzo.style.cursor = i >= 0 ? "pointer" : "";
    despertar();
  });
  if (!quieto) sitio.addEventListener("pointermove", (ev) => {
    if (ev.pointerType !== "mouse") return;
    const r = sitio.getBoundingClientRect();
    px = (ev.clientX - r.left) / r.width * 2 - 1; py = (ev.clientY - r.top) / r.height * 2 - 1; despertar();
  });
  sitio.addEventListener("pointerleave", () => { encima = ficha3 = -1; px = py = 0; despertar(); });
  lienzo.addEventListener("click", (ev) => {
    const [enPanel, i] = cual(ev);
    if (i < 0) return;
    if (enPanel) { location.href = cursos[i].url; return; }
    const bt = botonDe(datos[i].id);
    if (bt) bt.click(); else marcar(datos[i].id);
  });
  document.addEventListener("byf:cajon", (ev) => marcar(ev.detail));
  if (pausa && !quieto) {
    pausa.hidden = false;
    pausa.addEventListener("click", () => {
      parado = !parado;
      pausa.setAttribute("aria-pressed", parado); pausa.textContent = parado ? "Reanudar movimiento" : "Pausar movimiento";
      despertar();
    });
  }
  new IntersectionObserver((v) => { visible = v[0].isIntersecting; antes = performance.now(); despertar(); }).observe(sitio);
  lienzo.addEventListener("webglcontextlost", () => { visible = false; portada.classList.remove("con-3d"); caja.classList.remove("is-lista"); lienzo.remove(); if (pausa) pausa.hidden = true; });

  caja.appendChild(lienzo);
  caja.classList.add("is-lista");
  if (!quieto) {
    portada.classList.add("con-3d");
    const alBajar = () => { p = Math.min(1, Math.max(0, (scrollY - portada.offsetTop) / Math.max(1, portada.offsetHeight - sitio.offsetHeight))); despertar(); };
    addEventListener("scroll", alBajar, { passive: true });
    addEventListener("resize", alBajar);
    alBajar(); sp = p;
  }
  new ResizeObserver(medir).observe(caja);
  medir();
}
