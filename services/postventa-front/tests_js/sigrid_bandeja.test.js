// services/postventa-front/tests_js/sigrid_bandeja.test.js
// F-064 R50-R67 · Las reclamaciones de Sigrid en `bandeja.html`: lo puro (Bloque B1).
//
// `specs/F-064-bandeja-con-sigrid/design.md` §3, contra el contrato
// **implementado** de F-065 (`GET /api/revision/sigrid`, R20-R23 y R33): las
// reclamaciones de la obra con su `ficha`, los hallazgos en el orden de R21 y
// los errores de R23.
//
// Lo que se fija, además de lo obvio:
//
// - Los filtros (R55) se aplican en memoria, sobre los campos de `design.md`
//   §3, plegados (sin tildes ni mayúsculas) y los teléfonos solo por cifras,
//   y no mutan la lista.
// - Las líneas de hallazgo (R56) usan los textos de criterio de
//   `js/volcado.js` (exportados, no copiados) y toman los `coincide` en el
//   orden de la respuesta, sin reordenar.
// - El segundo clic (R58) solo pasa en la misma incidencia, fila y vista.
// - La lectura va por `api.revisionSigrid`, una vez y sin reintento (R64).
//
// Todo inventado (R67): obra 9901, unidades 9901-0N «VILLA 9N», oficios
// OF01/OF02, códigos RS99.NN/00NN, personas «EJEMPLO», teléfonos 000 000 00N,
// correos del dominio reservado ejemplo.invalid, UUID con ceros que no son de
// nadie. NI UN TEST ABRE RED: el `api` es un doble.

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const Volcado = require("../js/volcado.js");
const SigridBandeja = require("../js/sigrid_bandeja.js");

const OBRA = "9901";

/** Un UUID con ceros: el `n` de `UUID(int=n)`. */
function ID(n) {
  return "00000000-0000-0000-0000-" + String(n).padStart(12, "0");
}

/** El `catalogo` de `GET /api/revision` (lo que usa el panel). La 9901-03 no tiene nombre. */
function catalogo() {
  return {
    unidades: [
      { codigo: "9901-01", nombre: "VILLA 91" },
      { codigo: "9901-02", nombre: "VILLA 92" },
      { codigo: "9901-03", nombre: null },
    ],
    oficios: [
      { codigo: "OF01", nombre: "FONTANERIA DE EJEMPLO", grupo: null },
      { codigo: "OF02", nombre: "PINTURA DE EJEMPLO", grupo: null },
    ],
    listados: [{ codigo: "0002", etiqueta: "PRIMER LISTADO EJEMPLO (0002)" }],
  };
}

/** Una ficha con todos los campos de R33 a `null`, y lo que se pase encima. */
function ficha(campos) {
  const base = {};
  SigridBandeja.CAMPOS_DE_LA_FICHA.forEach(function (c) {
    base[c] = null;
  });
  return Object.assign(base, campos || {});
}

/** Una reclamación con la forma de `_reclamacion` (F-065 R20). */
function reclamacion(cod, estado, campos) {
  return Object.assign(
    {
      cod: cod,
      estado: estado,
      fecha: "2026-10-01",
      unidad_codigo: "9901-01",
      ubicacion: "COCINA",
      oficio_codigo: "OF01",
      oficio_nombre: "FONTANERIA DE EJEMPLO",
      tipo_codigo: "0002",
      tipo_nombre: "PRIMER LISTADO EJEMPLO",
      descripcion: "Gotea el grifo de ejemplo",
      referencia: null,
      incidencia_id: null,
      ficha: ficha(),
    },
    campos || {},
  );
}

function hallazgo(tipo, severidad, incidenciaId, sigridCod, campos) {
  return Object.assign(
    {
      tipo: tipo,
      severidad: severidad,
      incidencia_id: incidenciaId,
      sigrid_cod: sigridCod,
      sigrid_cods: [],
      guardado_cod: null,
      criterios: [],
      parecido: null,
    },
    campos || {},
  );
}

/**
 * El 200 de `GET /api/revision/sigrid?obra=9901`, inventado, en el orden de
 * R21 (reclamaciones por fecha descendente; hallazgos por severidad y tipo).
 *
 * - RS99.10/0005 (SAT, 9901-01): propietario con tilde, teléfono de avisos.
 * - RS99.10/0004 (PTE, 9901-02, sin nombre de tipo): emparejada con ID(1).
 * - RS99.09/0003 (TER, 9901-03, sin nombre de unidad): persona que reclama.
 * - RS99.05/0002 (CER, 2026-05): la de «Ya hubo una igual, cerrada».
 * - RS99.04/0001 (NPR, sin fecha): emparejada con ID(2), anulada.
 * - RS99.03/0009 (XYZ, estado desconocido), con referencia desconocida.
 */
function respuesta() {
  return {
    obra: OBRA,
    leido_at_utc: "2026-11-26T09:42:00.000000+00:00",
    criterio: { abiertas: ["SAT", "PTE"], cerradas: ["TER", "CER"], umbral_parecido: 50, tope: 500000 },
    reclamaciones: [
      reclamacion("RS99.10/0005", "SAT", {
        fecha: "2026-10-20",
        descripcion: "Humedad en el baño de ejemplo",
        ficha: ficha({
          propietario: "PROPIETARIA EJEMPLO ÁLVAREZ",
          telefonos_avisos: "000 000 001",
          correo_avisos: "Avisos.Uno@Ejemplo.Invalid",
          motivo: "   ",
          urgencia: "",
          descripcion_larga: "Mancha de humedad junto al plato de ducha",
        }),
      }),
      reclamacion("RS99.10/0004", "PTE", {
        fecha: "2026-10-10",
        unidad_codigo: "9901-02",
        oficio_codigo: "OF02",
        oficio_nombre: "PINTURA DE EJEMPLO",
        tipo_codigo: "0003",
        tipo_nombre: null,
        ubicacion: "SALÓN",
        descripcion: "Pintura levantada",
        referencia: "PVI-" + ID(1),
        incidencia_id: ID(1),
        ficha: ficha({
          contacto_nombre: "CONTACTO EJEMPLO PÉREZ",
          contacto_telefono: "000-000-002",
          contacto_correo: "contacto.dos@ejemplo.invalid",
          solucion: "Repintar con imprimación",
        }),
      }),
      reclamacion("RS99.09/0003", "TER", {
        fecha: "2026-09-15",
        unidad_codigo: "9901-03",
        ubicacion: "TERRAZA",
        descripcion: "Baldosa rota",
        ficha: ficha({
          reclama_nombre: "RECLAMANTE EJEMPLO GÓMEZ",
          reclama_telefono: "(000) 000 003",
          reclama_telefono2: "000.000.004",
          reclama_correo: "reclama.tres@ejemplo.invalid",
          motivo: "Golpe en la obra",
        }),
      }),
      reclamacion("RS99.05/0002", "CER", {
        fecha: "2026-05-14",
        descripcion: "Gotea el grifo de ejemplo",
        ficha: ficha({ contacto_telefono2: "000 000 005" }),
      }),
      reclamacion("RS99.04/0001", "NPR", {
        fecha: null,
        unidad_codigo: "9901-02",
        referencia: "PVI-" + ID(2),
        incidencia_id: ID(2),
        descripcion: "Parte anulado de ejemplo",
      }),
      reclamacion("RS99.03/0009", "XYZ", {
        fecha: null,
        referencia: "PVI-no-es-un-uuid",
        descripcion: "Una con estado raro",
      }),
    ],
    hallazgos: [
      hallazgo("coincide", "conflicto", ID(3), "RS99.10/0005", {
        criterios: ["misma_unidad_oficio_ubicacion"],
      }),
      hallazgo("coincide", "conflicto", ID(4), "RS99.10/0004", {
        criterios: ["misma_unidad_descripcion_parecida"],
        parecido: 50,
      }),
      hallazgo("ya_en_sigrid", "conflicto", ID(1), "RS99.10/0004"),
      hallazgo("coincide", "aviso", ID(3), "RS99.05/0002", {
        criterios: ["misma_unidad_oficio_ubicacion", "misma_unidad_descripcion_parecida"],
        parecido: 100,
      }),
      hallazgo("anulada_en_sigrid", "aviso", ID(2), "RS99.04/0001"),
      hallazgo("referencia_desconocida", "aviso", null, "RS99.03/0009"),
    ],
    incidencias: {
      [ID(1)]: { estado: "aprobada", unidad_codigo: "9901-02", ubicacion: "SALÓN", oficio_codigo: "OF02", descripcion: "Pintura levantada", coincidencias_total: 0 },
      [ID(2)]: { estado: "volcada", unidad_codigo: "9901-02", ubicacion: "COCINA", oficio_codigo: "OF01", descripcion: "Parte anulado de ejemplo", coincidencias_total: 0 },
      [ID(3)]: { estado: "nueva", unidad_codigo: "9901-01", ubicacion: "COCINA", oficio_codigo: "OF01", descripcion: "Gotea el grifo", coincidencias_total: 2 },
      [ID(4)]: { estado: "editada", unidad_codigo: "9901-02", ubicacion: "SALÓN", oficio_codigo: "OF02", descripcion: "Pintura levantada", coincidencias_total: 1 },
    },
    resumen: {
      reclamaciones: 6,
      por_estado: { SAT: 1, PTE: 1, TER: 1, CER: 1, NPR: 1 },
      emparejadas: 2,
      estados_desconocidos: 1,
      incidencias_evaluadas: 3,
      incidencias_con_conflicto: 3,
      incidencias_con_aviso: 2,
      por_tipo: {},
      por_criterio: {},
    },
    volcado: { candidatas: 0, por_veredicto: {}, por_unidad: {}, veredictos: [] },
  };
}

function presentado() {
  return SigridBandeja.presentarSigrid(respuesta(), catalogo());
}

function cods(lista) {
  return lista.map(function (r) {
    return r.cod;
  });
}

function filtros(campos) {
  return Object.assign(SigridBandeja.filtrosVacios(), campos || {});
}

function filtrar(campos) {
  return cods(SigridBandeja.filtrarReclamaciones(presentado().reclamaciones, filtros(campos)));
}

const TODAS = ["RS99.10/0005", "RS99.10/0004", "RS99.09/0003", "RS99.05/0002", "RS99.04/0001", "RS99.03/0009"];

// --- Las piezas de `js/volcado.js` (T2: exportadas, no copiadas) -------------------------------

test("f064 R54: js/volcado.js exporta nombreDeUnidad con su conducta de siempre", () => {
  assert.equal(typeof Volcado.nombreDeUnidad, "function");
  assert.equal(Volcado.nombreDeUnidad(catalogo(), "9901-01"), "VILLA 91");
  assert.equal(Volcado.nombreDeUnidad(catalogo(), "9901-03"), "9901-03");
  assert.equal(Volcado.nombreDeUnidad(catalogo(), "9901-99"), "9901-99");
  assert.equal(Volcado.nombreDeUnidad(null, "9901-01"), "9901-01");
});

test("f064 R56: js/volcado.js exporta TEXTO_CRITERIO con los dos textos del panel de volcado", () => {
  assert.deepEqual(Volcado.TEXTO_CRITERIO, {
    misma_unidad_oficio_ubicacion: "misma unidad, oficio y ubicación",
    misma_unidad_descripcion_parecida: "misma unidad y descripción parecida",
  });
  // El texto del porqué de F-040 sigue saliendo de ahí.
  assert.equal(
    Volcado.textoPorque({ tipo: "criterios", criterios: ["misma_unidad_oficio_ubicacion"], parecido: null }, {}),
    "Coincide en " + Volcado.TEXTO_CRITERIO.misma_unidad_oficio_ubicacion,
  );
});

// --- presentarSigrid (R53, R54) ---------------------------------------------------------------

test("f064 R53: presentarSigrid da los conteos de la respuesta", () => {
  const p = presentado();
  assert.equal(p.obra, OBRA);
  assert.equal(p.leidoAt, "2026-11-26T09:42:00.000000+00:00");
  assert.equal(p.cuentas.reclamaciones, 6);
  assert.equal(p.cuentas.emparejadas, 2);
  assert.equal(p.cuentas.conConflicto, 3);
  assert.equal(p.cuentas.conAviso, 2);
  assert.equal(p.cuentas.estadosDesconocidos, 1);
  assert.deepEqual(p.cuentas.porEstado, { SAT: 1, PTE: 1, TER: 1, CER: 1, NPR: 1 });
});

test("f064 R53: sin resumen, los conteos salen de la lista y no se inventan", () => {
  const r = respuesta();
  delete r.resumen;
  const p = SigridBandeja.presentarSigrid(r, catalogo());
  assert.equal(p.cuentas.reclamaciones, 6);
  assert.equal(p.cuentas.emparejadas, 2);
});

test("f064 R54: presentarSigrid conserva el orden de la respuesta y todas las reclamaciones", () => {
  assert.deepEqual(cods(presentado().reclamaciones), TODAS);
});

test("f064 R54: el estado legible, la unidad por nombre o código y el tipo por nombre o código", () => {
  const porCod = presentado().porCod;
  assert.equal(porCod["RS99.10/0005"].estadoTexto, "Sin atender");
  assert.equal(porCod["RS99.10/0005"].unidadNombre, "VILLA 91");
  assert.equal(porCod["RS99.10/0005"].tipoTexto, "PRIMER LISTADO EJEMPLO");
  assert.equal(porCod["RS99.10/0004"].unidadNombre, "VILLA 92");
  assert.equal(porCod["RS99.10/0004"].tipoTexto, "0003", "sin tipo_nombre, el código");
  assert.equal(porCod["RS99.09/0003"].unidadNombre, "9901-03", "unidad sin nombre en el catálogo: su código");
  assert.equal(porCod["RS99.03/0009"].estadoTexto, "XYZ", "estado desconocido, tal cual");
});

test("f064 R54: sin catálogo, la unidad es su código", () => {
  const p = SigridBandeja.presentarSigrid(respuesta(), null);
  assert.equal(p.porCod["RS99.10/0005"].unidadNombre, "9901-01");
});

test("f064 R54: las emparejadas salen «Volcada desde el portal»", () => {
  const porCod = presentado().porCod;
  assert.equal(porCod["RS99.10/0004"].volcadaDesdePortal, true);
  assert.equal(porCod["RS99.04/0001"].volcadaDesdePortal, true);
  assert.equal(porCod["RS99.10/0005"].volcadaDesdePortal, false);
  assert.equal(porCod["RS99.03/0009"].volcadaDesdePortal, false);
});

test("f064 R55: presentarSigrid marca las que nombra algún hallazgo (sigrid_cod o sigrid_cods)", () => {
  const r = respuesta();
  r.hallazgos.push(
    hallazgo("varias_en_sigrid", "conflicto", ID(5), "RS99.09/0003", { sigrid_cods: ["RS99.09/0003", "RS99.05/0002"] }),
  );
  r.hallazgos = r.hallazgos.filter(function (h) {
    return h.sigrid_cod !== "RS99.05/0002";
  });
  const porCod = SigridBandeja.presentarSigrid(r, catalogo()).porCod;
  assert.equal(porCod["RS99.05/0002"].conHallazgo, true, "nombrada solo en sigrid_cods");
  assert.equal(porCod["RS99.10/0005"].conHallazgo, true);
  assert.equal(porCod["RS99.03/0009"].conHallazgo, true, "referencia_desconocida también cuenta");
});

test("f064 R54: presentarSigrid no muta la respuesta", () => {
  const r = respuesta();
  const antes = JSON.stringify(r);
  SigridBandeja.presentarSigrid(r, catalogo());
  assert.equal(JSON.stringify(r), antes);
});

test("f064 R54: una respuesta vacía o rara no rompe", () => {
  const p = SigridBandeja.presentarSigrid({}, catalogo());
  assert.deepEqual(p.reclamaciones, []);
  assert.deepEqual(p.hallazgos, []);
  assert.equal(p.cuentas.reclamaciones, 0);
  assert.deepEqual(SigridBandeja.presentarSigrid(null, null).reclamaciones, []);
});

// --- etiquetaEstadoSigrid (R54) ---------------------------------------------------------------

test("f064 R54: etiquetaEstadoSigrid, los cinco y uno desconocido", () => {
  assert.equal(SigridBandeja.etiquetaEstadoSigrid("SAT"), "Sin atender");
  assert.equal(SigridBandeja.etiquetaEstadoSigrid("PTE"), "Pendiente");
  assert.equal(SigridBandeja.etiquetaEstadoSigrid("TER"), "Terminada");
  assert.equal(SigridBandeja.etiquetaEstadoSigrid("CER"), "Cerrada");
  assert.equal(SigridBandeja.etiquetaEstadoSigrid("NPR"), "No procede");
  assert.equal(SigridBandeja.etiquetaEstadoSigrid("ABC"), "ABC");
  assert.equal(SigridBandeja.etiquetaEstadoSigrid(null), "");
  assert.equal(SigridBandeja.etiquetaEstadoSigrid("toString"), "toString", "nada heredado del prototipo");
});

// --- filtrarReclamaciones (R55) ---------------------------------------------------------------

test("f064 R55: sin filtros, todas", () => {
  assert.deepEqual(filtrar(), TODAS);
});

test("f064 R55: filtrosVacios da un objeto nuevo cada vez, sin nada puesto", () => {
  const a = SigridBandeja.filtrosVacios();
  const b = SigridBandeja.filtrosVacios();
  assert.notEqual(a, b);
  assert.notEqual(a.estados, b.estados);
  assert.deepEqual(a, {
    estados: [],
    fechaDesde: "",
    fechaHasta: "",
    unidad: "",
    oficio: "",
    tipo: "",
    persona: "",
    telefono: "",
    correo: "",
    texto: "",
    soloVolcadas: false,
    soloConHallazgo: false,
  });
});

test("f064 R55: estado, uno y varios a la vez", () => {
  assert.deepEqual(filtrar({ estados: ["SAT"] }), ["RS99.10/0005"]);
  assert.deepEqual(filtrar({ estados: ["TER", "CER"] }), ["RS99.09/0003", "RS99.05/0002"]);
  assert.deepEqual(filtrar({ estados: ["XYZ"] }), ["RS99.03/0009"]);
});

test("f064 R55: fecha desde y hasta, con los bordes dentro; sin fecha, fuera", () => {
  assert.deepEqual(filtrar({ fechaDesde: "2026-10-10" }), ["RS99.10/0005", "RS99.10/0004"]);
  assert.deepEqual(filtrar({ fechaHasta: "2026-09-15" }), ["RS99.09/0003", "RS99.05/0002"]);
  assert.deepEqual(filtrar({ fechaDesde: "2026-09-15", fechaHasta: "2026-10-10" }), ["RS99.10/0004", "RS99.09/0003"]);
  assert.deepEqual(filtrar({ fechaDesde: "2026-10-11", fechaHasta: "2026-10-19" }), []);
});

test("f064 R55: unidad, oficio y tipo por su código", () => {
  assert.deepEqual(filtrar({ unidad: "9901-02" }), ["RS99.10/0004", "RS99.04/0001"]);
  assert.deepEqual(filtrar({ oficio: "OF02" }), ["RS99.10/0004"]);
  assert.deepEqual(filtrar({ tipo: "0003" }), ["RS99.10/0004"]);
});

test("f064 R55: persona, en propietario, persona que reclama y contacto, sin tildes ni mayúsculas", () => {
  assert.deepEqual(filtrar({ persona: "alvarez" }), ["RS99.10/0005"], "propietario");
  assert.deepEqual(filtrar({ persona: "GOMEZ" }), ["RS99.09/0003"], "persona que reclama");
  assert.deepEqual(filtrar({ persona: "  contacto   ejemplo pérez " }), ["RS99.10/0004"], "contacto, blancos plegados");
  assert.deepEqual(filtrar({ persona: "nadie" }), []);
});

test("f064 R55: teléfono solo por cifras, en los de avisos y en los de las dos personas", () => {
  assert.deepEqual(filtrar({ telefono: "000000001" }), ["RS99.10/0005"], "avisos");
  assert.deepEqual(filtrar({ telefono: "000 00 00 02" }), ["RS99.10/0004"], "contacto, con espacios en el filtro");
  assert.deepEqual(filtrar({ telefono: "000-000-003" }), ["RS99.09/0003"], "reclama_telefono");
  assert.deepEqual(filtrar({ telefono: "000 000 004" }), ["RS99.09/0003"], "reclama_telefono2");
  assert.deepEqual(filtrar({ telefono: "0000 00005" }), ["RS99.05/0002"], "contacto_telefono2");
  assert.deepEqual(filtrar({ telefono: "000 000 009" }), []);
});

test("f064 R55: teléfono sin cifras no filtra", () => {
  assert.deepEqual(filtrar({ telefono: "  -  " }), TODAS);
});

test("f064 R55: correo, en los de avisos y de las personas, sin mayúsculas", () => {
  assert.deepEqual(filtrar({ correo: "avisos.uno@ejemplo.invalid" }), ["RS99.10/0005"], "avisos, en mayúsculas en Sigrid");
  assert.deepEqual(filtrar({ correo: "RECLAMA.TRES" }), ["RS99.09/0003"]);
  assert.deepEqual(filtrar({ correo: "contacto.dos" }), ["RS99.10/0004"]);
  assert.deepEqual(filtrar({ correo: "@ejemplo.invalid" }), ["RS99.10/0005", "RS99.10/0004", "RS99.09/0003"]);
});

test("f064 R55: texto, en código, ubicación, descripción corta y larga, motivo y solución", () => {
  assert.deepEqual(filtrar({ texto: "rs99.05/0002" }), ["RS99.05/0002"], "código");
  assert.deepEqual(filtrar({ texto: "terraza" }), ["RS99.09/0003"], "ubicación");
  assert.deepEqual(filtrar({ texto: "salon" }), ["RS99.10/0004"], "ubicación sin tilde");
  assert.deepEqual(filtrar({ texto: "BAÑO" }), ["RS99.10/0005"], "descripción");
  assert.deepEqual(filtrar({ texto: "plato de ducha" }), ["RS99.10/0005"], "descripción larga");
  assert.deepEqual(filtrar({ texto: "golpe" }), ["RS99.09/0003"], "motivo");
  assert.deepEqual(filtrar({ texto: "imprimacion" }), ["RS99.10/0004"], "solución, sin tilde");
  assert.deepEqual(filtrar({ texto: "alvarez" }), [], "el texto no mira las personas");
});

test("f064 R55: solo volcadas desde el portal y solo con conflicto o aviso", () => {
  assert.deepEqual(filtrar({ soloVolcadas: true }), ["RS99.10/0004", "RS99.04/0001"]);
  assert.deepEqual(filtrar({ soloConHallazgo: true }), [
    "RS99.10/0005",
    "RS99.10/0004",
    "RS99.05/0002",
    "RS99.04/0001",
    "RS99.03/0009",
  ]);
});

test("f064 R55: los filtros se combinan (todos a la vez)", () => {
  assert.deepEqual(filtrar({ estados: ["SAT", "PTE"], unidad: "9901-02" }), ["RS99.10/0004"]);
  assert.deepEqual(filtrar({ soloVolcadas: true, soloConHallazgo: true, texto: "anulado" }), ["RS99.04/0001"]);
  assert.deepEqual(filtrar({ fechaDesde: "2026-01-01", persona: "ejemplo", correo: "ejemplo.invalid" }), [
    "RS99.10/0005",
    "RS99.10/0004",
    "RS99.09/0003",
  ]);
  assert.deepEqual(filtrar({ estados: ["SAT"], telefono: "000000002" }), []);
});

test("f064 R55: filtrar no muta la lista ni los filtros", () => {
  const lista = presentado().reclamaciones;
  const f = filtros({ estados: ["SAT"], texto: "Baño" });
  const antes = JSON.stringify(lista);
  const filtrosAntes = JSON.stringify(f);
  const salida = SigridBandeja.filtrarReclamaciones(lista, f);
  assert.equal(JSON.stringify(lista), antes);
  assert.equal(JSON.stringify(f), filtrosAntes);
  assert.notEqual(salida, lista);
  assert.equal(lista.length, 6);
});

test("f064 R55: soloCifras", () => {
  assert.equal(SigridBandeja.soloCifras("000 00 00 00"), "000000000");
  assert.equal(SigridBandeja.soloCifras("(000) 000-001"), "000000001");
  assert.equal(SigridBandeja.soloCifras(null), "");
  assert.equal(SigridBandeja.soloCifras(12), "12");
});

// --- lineaDeHallazgo y las líneas de una tarjeta (R56) ----------------------------------------

function linea(h) {
  return SigridBandeja.lineaDeHallazgo(h, presentado().porCod);
}

test("f064 R56: coincide conflicto, con un criterio", () => {
  const l = linea(hallazgo("coincide", "conflicto", ID(3), "RS99.10/0005", { criterios: ["misma_unidad_oficio_ubicacion"] }));
  assert.deepEqual(l, {
    tipo: "coincide",
    severidad: "conflicto",
    texto: "Choca con RS99.10/0005 (Sin atender): " + Volcado.TEXTO_CRITERIO.misma_unidad_oficio_ubicacion,
  });
});

test("f064 R56: coincide conflicto, por descripción parecida con su porcentaje", () => {
  const l = linea(
    hallazgo("coincide", "conflicto", ID(4), "RS99.10/0004", { criterios: ["misma_unidad_descripcion_parecida"], parecido: 50 }),
  );
  assert.equal(l.texto, "Choca con RS99.10/0004 (Pendiente): misma unidad y descripción parecida (50 %)");
});

test("f064 R56: coincide conflicto, con los dos criterios en su orden", () => {
  const l = linea(
    hallazgo("coincide", "conflicto", ID(3), "RS99.10/0005", {
      criterios: ["misma_unidad_oficio_ubicacion", "misma_unidad_descripcion_parecida"],
      parecido: 80,
    }),
  );
  assert.equal(
    l.texto,
    "Choca con RS99.10/0005 (Sin atender): misma unidad, oficio y ubicación y misma unidad y descripción parecida (80 %)",
  );
});

test("f064 R56: coincide aviso, la reincidencia cerrada, con su mes", () => {
  const l = linea(hallazgo("coincide", "aviso", ID(3), "RS99.05/0002", { criterios: ["misma_unidad_oficio_ubicacion"] }));
  assert.deepEqual(l, {
    tipo: "coincide",
    severidad: "aviso",
    texto: "Ya hubo una igual, cerrada: RS99.05/0002 (Cerrada, mayo de 2026)",
  });
});

test("f064 R56: la severidad la manda el hallazgo, no se recalcula", () => {
  const l = linea(hallazgo("coincide", "aviso", ID(3), "RS99.09/0003", { criterios: ["misma_unidad_oficio_ubicacion"] }));
  assert.equal(l.severidad, "aviso");
  assert.equal(l.texto, "Ya hubo una igual, cerrada: RS99.09/0003 (Terminada, septiembre de 2026)");
});

test("f064 R56: sin la reclamación en la respuesta, no se inventa estado ni fecha", () => {
  const sola = SigridBandeja.lineaDeHallazgo(
    hallazgo("coincide", "conflicto", ID(3), "RS99.01/0077", { criterios: ["misma_unidad_oficio_ubicacion"] }),
    {},
  );
  assert.equal(sola.texto, "Choca con RS99.01/0077: misma unidad, oficio y ubicación");
  const avisoSolo = SigridBandeja.lineaDeHallazgo(hallazgo("coincide", "aviso", ID(3), "RS99.01/0077"), undefined);
  assert.equal(avisoSolo.texto, "Ya hubo una igual, cerrada: RS99.01/0077");
});

test("f064 R56: ya_en_sigrid", () => {
  assert.deepEqual(linea(hallazgo("ya_en_sigrid", "conflicto", ID(1), "RS99.10/0004")), {
    tipo: "ya_en_sigrid",
    severidad: "conflicto",
    texto: "Sigrid ya tiene este parte: RS99.10/0004",
  });
});

test("f064 R56: varias_en_sigrid con todos sus códigos", () => {
  const l = linea(
    hallazgo("varias_en_sigrid", "conflicto", ID(1), "RS99.10/0004", { sigrid_cods: ["RS99.10/0004", "RS99.09/0003", "RS99.05/0002"] }),
  );
  assert.equal(l.texto, "Sigrid tiene este parte varias veces: RS99.10/0004, RS99.09/0003 y RS99.05/0002");
  assert.equal(l.severidad, "conflicto");
});

test("f064 R56: volcada_no_encontrada con su guardado_cod", () => {
  const l = linea(hallazgo("volcada_no_encontrada", "aviso", ID(2), null, { guardado_cod: "RS99.02/0066" }));
  assert.equal(l.texto, "Se volcó como RS99.02/0066, pero Sigrid no tiene ese parte");
  assert.equal(l.severidad, "aviso");
});

test("f064 R56: codigo_distinto con guardado_cod y sigrid_cod", () => {
  const l = linea(hallazgo("codigo_distinto", "aviso", ID(1), "RS99.10/0004", { guardado_cod: "RS99.02/0066" }));
  assert.equal(l.texto, "Se volcó como RS99.02/0066, pero en Sigrid su parte es RS99.10/0004");
});

test("f064 R56: anulada_en_sigrid", () => {
  const l = linea(hallazgo("anulada_en_sigrid", "aviso", ID(2), "RS99.04/0001"));
  assert.equal(l.texto, "Su parte RS99.04/0001 está anulado en Sigrid (No procede)");
});

test("f064 R56: referencia_desconocida", () => {
  const l = linea(hallazgo("referencia_desconocida", "aviso", null, "RS99.03/0009"));
  assert.equal(l.texto, "RS99.03/0009 lleva una referencia del portal que no es de ninguna incidencia de esta obra");
});

test("f064 R56: un tipo desconocido, tal cual", () => {
  assert.equal(linea(hallazgo("tipo_nuevo", "aviso", ID(1), "RS99.10/0004")).texto, "tipo_nuevo: RS99.10/0004");
  assert.equal(linea(hallazgo("tipo_nuevo", "aviso", ID(1), null)).texto, "tipo_nuevo");
});

test("f064 R56: lineaDeHallazgo no muta el hallazgo", () => {
  const h = hallazgo("varias_en_sigrid", "conflicto", ID(1), "RS99.10/0004", { sigrid_cods: ["RS99.10/0004", "RS99.09/0003"] });
  const antes = JSON.stringify(h);
  linea(h);
  assert.equal(JSON.stringify(h), antes);
});

/** Una respuesta con cinco `coincide` para ID(3), en un orden que NO es alfabético. */
function conCincoCoincide() {
  const r = respuesta();
  r.hallazgos = [
    hallazgo("coincide", "conflicto", ID(3), "RS99.10/0004", { criterios: ["misma_unidad_oficio_ubicacion"] }),
    hallazgo("coincide", "conflicto", ID(3), "RS99.10/0005", { criterios: ["misma_unidad_oficio_ubicacion"] }),
    hallazgo("ya_en_sigrid", "conflicto", ID(3), "RS99.04/0001"),
    hallazgo("coincide", "aviso", ID(3), "RS99.09/0003", { criterios: ["misma_unidad_oficio_ubicacion"] }),
    hallazgo("coincide", "conflicto", ID(4), "RS99.10/0005", { criterios: ["misma_unidad_oficio_ubicacion"] }),
    hallazgo("coincide", "aviso", ID(3), "RS99.05/0002", { criterios: ["misma_unidad_oficio_ubicacion"] }),
    hallazgo("coincide", "aviso", ID(3), "RS99.03/0009", { criterios: ["misma_unidad_oficio_ubicacion"] }),
  ];
  r.incidencias[ID(3)].coincidencias_total = 14;
  return SigridBandeja.presentarSigrid(r, catalogo());
}

test("f064 R56: las líneas de una incidencia, los tres primeros coincide sin reordenar y «y N más»", () => {
  const lineas = SigridBandeja.lineasDeIncidencia(conCincoCoincide(), ID(3));
  assert.deepEqual(
    lineas.map(function (l) {
      return l.texto;
    }),
    [
      "Choca con RS99.10/0004 (Pendiente): misma unidad, oficio y ubicación",
      "Choca con RS99.10/0005 (Sin atender): misma unidad, oficio y ubicación",
      "Sigrid ya tiene este parte: RS99.04/0001",
      "Ya hubo una igual, cerrada: RS99.09/0003 (Terminada, septiembre de 2026)",
      "y 11 más",
    ],
  );
  assert.equal(lineas[4].tipo, "y_mas");
  assert.equal(lineas[4].severidad, null);
});

test("f064 R56: con tres coincide o menos no hay «y N más»; otra incidencia no se mezcla", () => {
  const lineas = SigridBandeja.lineasDeIncidencia(presentado(), ID(3));
  assert.deepEqual(
    lineas.map(function (l) {
      return l.severidad + " " + l.texto;
    }),
    [
      "conflicto Choca con RS99.10/0005 (Sin atender): misma unidad, oficio y ubicación",
      "aviso Ya hubo una igual, cerrada: RS99.05/0002 (Cerrada, mayo de 2026)",
    ],
  );
  assert.deepEqual(SigridBandeja.lineasDeIncidencia(presentado(), ID(99)), []);
  assert.deepEqual(SigridBandeja.lineasDeIncidencia(null, ID(3)), []);
});

test("f064 R56: sin coincidencias_total, «y N más» cuenta las que han llegado", () => {
  const p = conCincoCoincide();
  delete p.incidencias[ID(3)].coincidencias_total;
  const ultima = SigridBandeja.lineasDeIncidencia(p, ID(3)).slice(-1)[0];
  assert.equal(ultima.texto, "y 2 más");
});

// --- textoDelPanel (R51) ----------------------------------------------------------------------

function errorApi(http, codigo, tipo) {
  return { name: "ErrorApi", http: http, codigo: codigo || null, tipo: tipo || "permanente", mensaje: "x" };
}

test("f064 R51: «Leyendo Sigrid…» mientras se lee", () => {
  assert.equal(SigridBandeja.textoDelPanel("leyendo", null), "Leyendo Sigrid…");
});

test("f064 R51: un texto propio por cada error de F-065 R23, todos con «no se han podido mirar»", () => {
  const casos = [
    errorApi(400, "peticion_invalida"),
    errorApi(409, "bandeja_demasiado_grande"),
    errorApi(409, "reclamaciones_sin_verificar"),
    errorApi(409, "obra_ambigua"),
    errorApi(503, "sigrid_no_disponible"),
    errorApi(null, null, "transitorio"),
  ];
  const textos = casos.map(function (e) {
    return SigridBandeja.textoDelPanel("error", e);
  });
  textos.forEach(function (t) {
    assert.match(t, /^No se han podido mirar las reclamaciones ni los conflictos de Sigrid/);
  });
  assert.equal(new Set(textos).size, casos.length, "cada caso, su texto");
  assert.match(textos[0], /error de la página/);
  assert.match(textos[1], /tope de la bandeja/);
  assert.match(textos[2], /demasiadas reclamaciones/);
  assert.match(textos[3], /más de una obra/);
  assert.match(textos[4], /no está disponible/);
  assert.match(textos[5], /sin conexión o tardó demasiado/);
});

test("f064 R51: un 503 con cualquier código es el texto del 503", () => {
  assert.equal(
    SigridBandeja.textoDelPanel("error", errorApi(503, "base_de_datos_no_disponible")),
    SigridBandeja.textoDelPanel("error", errorApi(503, null)),
  );
});

test("f064 R51: un código desconocido, o un error sin forma, el texto genérico", () => {
  const generico = SigridBandeja.textoDelPanel("error", errorApi(409, "codigo_nuevo"));
  assert.equal(generico, "No se han podido mirar las reclamaciones ni los conflictos de Sigrid.");
  assert.equal(SigridBandeja.textoDelPanel("error", errorApi(502, null)), generico);
  assert.equal(SigridBandeja.textoDelPanel("error", null), generico);
  assert.equal(SigridBandeja.textoDelPanel("error", new Error("cualquiera")), generico);
});

test("f064 R51: el texto del error no repite el mensaje del servicio", () => {
  const e = errorApi(503, "sigrid_no_disponible");
  e.mensaje = "TEXTO-DEL-SERVICIO-INVENTADO";
  e.mensajeServicio = "TEXTO-DEL-SERVICIO-INVENTADO";
  assert.doesNotMatch(SigridBandeja.textoDelPanel("error", e), /INVENTADO/);
});

test("f064 R51: sin leer, el panel dice que no se ha mirado; leído, nada", () => {
  assert.equal(SigridBandeja.textoDelPanel("sin_leer", null), "Sigrid aún no se ha mirado.");
  assert.equal(SigridBandeja.textoDelPanel("leido", null), "");
});

// --- necesitaSegundoClic (R58) ----------------------------------------------------------------

const DONDE = { fila: ID(3), vista: "bandeja" };

function hallazgosDe(id) {
  return presentado().hallazgos.filter(function (h) {
    return h.incidencia_id === id;
  });
}

test("f064 R58: sin hallazgos o con solo avisos, «Aprobar» manda al primer clic", () => {
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(9), [], null, DONDE), false);
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(2), hallazgosDe(ID(2)), null, DONDE), false, "solo avisos");
});

test("f064 R58: un coincide conflicto, ya_en_sigrid o varias_en_sigrid piden el segundo clic", () => {
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(3), hallazgosDe(ID(3)), null, DONDE), true, "coincide");
  assert.equal(
    SigridBandeja.necesitaSegundoClic(ID(1), [hallazgo("ya_en_sigrid", "conflicto", ID(1), "RS99.10/0004")], null, DONDE),
    true,
  );
  assert.equal(
    SigridBandeja.necesitaSegundoClic(ID(1), [hallazgo("varias_en_sigrid", "conflicto", ID(1), "RS99.10/0004")], null, DONDE),
    true,
  );
});

test("f064 R58: ya_en_sigrid y varias_en_sigrid son conflicto aunque llegaran como aviso", () => {
  assert.equal(
    SigridBandeja.necesitaSegundoClic(ID(1), [hallazgo("ya_en_sigrid", "aviso", ID(1), "RS99.10/0004")], null, DONDE),
    true,
  );
  assert.equal(
    SigridBandeja.necesitaSegundoClic(ID(1), [hallazgo("varias_en_sigrid", "aviso", ID(1), "RS99.10/0004")], null, DONDE),
    true,
  );
});

test("f064 R58: el segundo clic en la misma incidencia, fila y vista manda", () => {
  const pendiente = SigridBandeja.armarPendiente(ID(3), DONDE);
  assert.deepEqual(pendiente, { incidencia_id: ID(3), fila: ID(3), vista: "bandeja" });
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(3), hallazgosDe(ID(3)), pendiente, { fila: ID(3), vista: "bandeja" }), false);
});

test("f064 R58: otra incidencia, otra fila u otra vista vuelven a pedir el primer clic", () => {
  const pendiente = SigridBandeja.armarPendiente(ID(3), DONDE);
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(4), hallazgosDe(ID(4)), pendiente, { fila: ID(4), vista: "bandeja" }), true);
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(3), hallazgosDe(ID(3)), pendiente, { fila: ID(4), vista: "bandeja" }), true);
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(3), hallazgosDe(ID(3)), pendiente, { fila: null, vista: "bandeja" }), true);
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(3), hallazgosDe(ID(3)), pendiente, { fila: ID(3), vista: "conflictos" }), true);
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(3), hallazgosDe(ID(3)), pendiente, undefined), true);
});

test("f064 R58: con Sigrid sin leer o con error (sin hallazgos que mirar), «Aprobar» como en F-038", () => {
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(3), null, null, DONDE), false);
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(3), undefined, null, DONDE), false);
});

test("f064 R58: los hallazgos de otra incidencia no cuentan", () => {
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(2), hallazgosDe(ID(3)), null, DONDE), false);
});

// --- paginaDeSigrid (R54) ---------------------------------------------------------------------

function muchas(n) {
  const lista = [];
  for (let i = 0; i < n; i += 1) {
    lista.push({ cod: "RS99.01/" + String(i).padStart(4, "0") });
  }
  return lista;
}

test("f064 R54: «Ya en Sigrid» pagina de 100 en 100", () => {
  assert.equal(SigridBandeja.TAMANO_PAGINA, 100);
  const lista = muchas(250);
  const una = SigridBandeja.paginaDeSigrid(lista, 1);
  assert.equal(una.visibles.length, 100);
  assert.equal(una.visibles[0].cod, "RS99.01/0000");
  assert.equal(una.hayMas, true);
  assert.equal(una.restantes, 150);
  const dos = SigridBandeja.paginaDeSigrid(lista, 2);
  assert.equal(dos.visibles.length, 200);
  assert.equal(dos.visibles[199].cod, "RS99.01/0199");
  const tres = SigridBandeja.paginaDeSigrid(lista, 3);
  assert.equal(tres.visibles.length, 250);
  assert.equal(tres.hayMas, false);
  assert.equal(tres.restantes, 0);
});

test("f064 R54: la paginación con 100 justas, vacía, o con un número de páginas raro", () => {
  assert.equal(SigridBandeja.paginaDeSigrid(muchas(100), 1).hayMas, false);
  assert.deepEqual(SigridBandeja.paginaDeSigrid([], 1), { visibles: [], hayMas: false, restantes: 0 });
  assert.equal(SigridBandeja.paginaDeSigrid(muchas(150), 0).visibles.length, 100, "al menos una página");
  assert.equal(SigridBandeja.paginaDeSigrid(null, 1).visibles.length, 0);
  const lista = muchas(150);
  SigridBandeja.paginaDeSigrid(lista, 1).visibles.push({ cod: "otra" });
  assert.equal(lista.length, 150, "no muta la lista");
});

// --- paresDeConflicto (R57) -------------------------------------------------------------------

test("f064 R57: por omisión, solo los conflictos, con su incidencia y su reclamación, en orden", () => {
  const pares = SigridBandeja.paresDeConflicto(presentado(), [ID(3)]);
  assert.deepEqual(
    pares.map(function (p) {
      return [p.incidencia_id, p.severidad, cods(p.reclamaciones).join(",")];
    }),
    [
      [ID(3), "conflicto", "RS99.10/0005"],
      [ID(4), "conflicto", "RS99.10/0004"],
      [ID(1), "conflicto", "RS99.10/0004"],
    ],
  );
  assert.equal(pares[0].incidencia.descripcion, "Gotea el grifo");
  assert.equal(pares[0].linea.texto, "Choca con RS99.10/0005 (Sin atender): misma unidad, oficio y ubicación");
});

test("f064 R57: avisos y todos; referencia_desconocida no sale nunca", () => {
  const avisos = SigridBandeja.paresDeConflicto(presentado(), [], "aviso");
  assert.deepEqual(
    avisos.map(function (p) {
      return p.tipo;
    }),
    ["coincide", "anulada_en_sigrid"],
  );
  const todos = SigridBandeja.paresDeConflicto(presentado(), [], "todos");
  assert.equal(todos.length, 5);
  assert.ok(
    todos.every(function (p) {
      return p.tipo !== "referencia_desconocida" && p.incidencia_id !== null;
    }),
  );
});

test("f064 R57: «Ir a la incidencia» solo si está cargada; si no, la nota de cómo llegar", () => {
  const pares = SigridBandeja.paresDeConflicto(presentado(), [ID(3)], "conflicto");
  assert.equal(pares[0].cargada, true);
  assert.equal(pares[0].nota, "");
  assert.equal(pares[1].cargada, false);
  assert.match(pares[1].nota, /filtra la bandeja o pulsa «Ver más»/);
  const ninguna = SigridBandeja.paresDeConflicto(presentado(), undefined, "conflicto");
  assert.ok(
    ninguna.every(function (p) {
      return p.cargada === false;
    }),
  );
});

test("f064 R57: varias_en_sigrid trae todas sus reclamaciones; volcada_no_encontrada, ninguna", () => {
  const r = respuesta();
  r.hallazgos = [
    hallazgo("varias_en_sigrid", "conflicto", ID(1), "RS99.10/0004", { sigrid_cods: ["RS99.10/0004", "RS99.09/0003"] }),
    hallazgo("volcada_no_encontrada", "aviso", ID(2), null, { guardado_cod: "RS99.02/0066" }),
  ];
  const pares = SigridBandeja.paresDeConflicto(SigridBandeja.presentarSigrid(r, catalogo()), [], "todos");
  assert.deepEqual(cods(pares[0].reclamaciones), ["RS99.10/0004", "RS99.09/0003"]);
  assert.deepEqual(pares[1].reclamaciones, []);
});

test("f064 R57: sin presentar, ningún par", () => {
  assert.deepEqual(SigridBandeja.paresDeConflicto(null, [], "todos"), []);
});

// --- camposDeFicha (R60) ----------------------------------------------------------------------

test("f064 R60: CAMPOS_DE_LA_FICHA es la lista cerrada de R33, la misma del backend", () => {
  const fuente = fs.readFileSync(
    path.join(__dirname, "..", "..", "postventa-api", "interface_adapters", "api", "sigrid_bandeja.py"),
    "utf8",
  );
  const tupla = fuente.match(/CAMPOS_DE_LA_FICHA = \(([^)]*)\)/);
  assert.ok(tupla, "no encuentro CAMPOS_DE_LA_FICHA en el backend");
  const delBackend = tupla[1].match(/"[a-z_0-9]+"/g).map(function (s) {
    return s.slice(1, -1);
  });
  assert.deepEqual(SigridBandeja.CAMPOS_DE_LA_FICHA.slice(), delBackend);
});

test("f064 R60: camposDeFicha, los que tienen valor, en el orden de R33; null y blanco fuera", () => {
  const f = presentado().porCod["RS99.10/0005"].ficha;
  const campos = SigridBandeja.camposDeFicha(f);
  assert.deepEqual(
    campos.map(function (c) {
      return c.campo;
    }),
    ["descripcion_larga", "telefonos_avisos", "correo_avisos", "propietario"],
    "motivo («   ») y urgencia («») llegan en blanco y no se pintan",
  );
  assert.deepEqual(campos[3], { campo: "propietario", etiqueta: "Propietario", valor: "PROPIETARIA EJEMPLO ÁLVAREZ" });
  campos.forEach(function (c) {
    assert.equal(typeof c.etiqueta, "string");
    assert.ok(c.etiqueta.length > 0, c.campo + " sin etiqueta");
  });
});

test("f064 R60: camposDeFicha tiene una etiqueta para cada campo de R33", () => {
  const llena = {};
  SigridBandeja.CAMPOS_DE_LA_FICHA.forEach(function (c, i) {
    llena[c] = "valor " + i;
  });
  const campos = SigridBandeja.camposDeFicha(llena);
  assert.deepEqual(
    campos.map(function (c) {
      return c.campo;
    }),
    SigridBandeja.CAMPOS_DE_LA_FICHA.slice(),
  );
  assert.equal(new Set(campos.map(function (c) { return c.etiqueta; })).size, campos.length, "etiquetas distintas");
});

test("f064 R60: camposDeFicha no pinta lo que no es de R33, ni pide nada, ni rompe sin ficha", () => {
  const campos = SigridBandeja.camposDeFicha({ propietario: "EJEMPLO", nif: "NO-DEBE-SALIR", fecha_prevista: "2026-12-01" });
  assert.deepEqual(
    campos.map(function (c) {
      return c.campo;
    }),
    ["fecha_prevista", "propietario"],
  );
  assert.deepEqual(SigridBandeja.camposDeFicha(null), []);
  assert.deepEqual(SigridBandeja.camposDeFicha(undefined), []);
});

// --- La lectura (R50, R64, R-2 (a)) -----------------------------------------------------------

/** Un `api` doble que apunta las llamadas; nunca abre red. */
function apiDoble(respuestas) {
  const llamadas = [];
  const cola = respuestas.slice();
  return {
    llamadas: llamadas,
    revisionSigrid: function (obra) {
      llamadas.push(["revisionSigrid", obra]);
      const siguiente = cola.shift();
      return siguiente instanceof Error ? Promise.reject(siguiente) : Promise.resolve(siguiente);
    },
    sigridDeLaBandeja: function () {
      llamadas.push(["sigridDeLaBandeja"]);
      return Promise.reject(new Error("no debe llamarse"));
    },
  };
}

test("f064 R64: la lectura va por api.revisionSigrid una vez, con la obra, y presenta la respuesta", async () => {
  const api = apiDoble([respuesta()]);
  const leido = await SigridBandeja.leerSigrid(api, OBRA, catalogo());
  assert.deepEqual(api.llamadas, [["revisionSigrid", OBRA]]);
  assert.equal(leido.estado, "leido");
  assert.equal(leido.error, null);
  assert.deepEqual(cods(leido.presentado.reclamaciones), TODAS);
});

test("f064 R64: si falla, no se reintenta: una sola llamada y el error tal cual", async () => {
  const fallo = Object.assign(new Error("x"), { http: 503, codigo: "sigrid_no_disponible" });
  const api = apiDoble([fallo, respuesta()]);
  const leido = await SigridBandeja.leerSigrid(api, OBRA, catalogo());
  assert.deepEqual(api.llamadas, [["revisionSigrid", OBRA]]);
  assert.equal(leido.estado, "error");
  assert.equal(leido.presentado, null);
  assert.equal(leido.error, fallo);
});

test("f064 R64: js/api.js no gana ninguna función para esta ruta (R-2 (a))", () => {
  const fuente = fs.readFileSync(path.join(__dirname, "..", "js", "api.js"), "utf8");
  assert.doesNotMatch(fuente, /sigridDeLaBandeja/);
  assert.equal((fuente.match(/\/revision\/sigrid/g) || []).length, 1, "una sola función nombra la ruta");
});

// --- R67: solo datos inventados en los tests de F-064 -----------------------------------------

test("f064 R67: los tests de F-064 solo traen correos del dominio reservado", () => {
  const propios = fs
    .readdirSync(__dirname)
    .filter(function (nombre) {
      return /^sigrid_bandeja.*\.test\.js$/.test(nombre);
    })
    .concat(
      fs.existsSync(path.join(__dirname, "..", "tests", "test_f064_front.py")) ? ["../tests/test_f064_front.py"] : [],
    );
  assert.ok(propios.length >= 1);
  propios.forEach(function (nombre) {
    const texto = fs.readFileSync(path.join(__dirname, nombre), "utf8");
    const correos = texto.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+/g) || [];
    correos.forEach(function (correo) {
      assert.match(correo.toLowerCase(), /@ejemplo\.invalid$/, nombre + ": " + correo + " no es del dominio reservado");
    });
    const partes = texto.match(/\bRS\d\d\.\d\d\/\d{4}\b/g) || [];
    partes.forEach(function (cod) {
      assert.match(cod, /^RS99\./, nombre + ": " + cod + " parece un parte real (los de ejemplo son RS99…)");
    });
  });
});
