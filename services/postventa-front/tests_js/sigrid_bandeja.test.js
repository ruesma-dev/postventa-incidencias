// services/postventa-front/tests_js/sigrid_bandeja.test.js
// F-064 R50-R67 · Las reclamaciones de Sigrid en `bandeja.html`: lo puro (Bloque B1) y el panel en la página (Bloque B2).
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

// =============================================================================================
// Bloque B2 (T3) · el panel en la página, con el componente de verdad
// =============================================================================================
//
// `SigridBandeja.conPanel(Volcado.conPanel(Revision.crearAppRevision(…)))`, como
// lo compone `appRevision()`, con un `api` doble que apunta cada llamada. Lo que
// se fija (R50-R61): la lectura de Sigrid sale a la vez que la bandeja y nunca
// la retrasa ni la rompe; solo «Volver a mirar Sigrid» y el cambio de obra
// releen; el segundo clic de «Aprobar» con el mismo `cuerpoDeAccion`; la marca
// de R59 sin releer; la ficha sin peticiones; y `sigrid` aparte de `volcado`.

const Revision = require("../js/revision.js");
const Api = require("../js/api.js");
const { recorrer, evaluarEn } = require("./recorrido_html.js");

const OTRA_OBRA = "9902";
const CORREO_REVISORA = "revisora.sigrid@ejemplo.invalid";
const IDENTIDAD = { usuarioOid: "oid-inventado-para-el-test", correo: CORREO_REVISORA };
const AHORA = Date.parse("2026-11-26T10:00:00Z");
const CADUCA = "2026-11-26T10:30:00.000000+00:00";

/** Los valores de una fila de la bandeja, aprobables (F-038 `_fila`). */
function valoresDeFila(n) {
  return {
    unidad_codigo: "9901-01",
    unidad_nombre: "VILLA 91",
    ubicacion: "COCINA",
    descripcion: "Descripción de ejemplo " + n,
    detalle: null,
    oficio_codigo: "OF01",
    oficio_nombre: "FONTANERIA DE EJEMPLO",
    oficio_ambiguo: false,
    proveedor_codigo: "EJ11",
    proveedor_nombre: "PROVEEDOR EJEMPLO",
    proveedor_ambiguo: false,
    urgencia: "normal",
    listado: "0002",
  };
}

/** Una incidencia de `GET /api/revision`, con la forma de `_fila`. */
function filaDeBandeja(n, estado) {
  return {
    incidencia_id: ID(n),
    origen: "excel",
    importacion_id: ID(900),
    fila_origen: n + 1,
    creada_at_utc: "2026-11-20T08:00:00.000000+00:00",
    duplicada_de: null,
    importados: valoresDeFila(n),
    vigentes: valoresDeFila(n),
    cambios: [],
    estado: estado,
    revision_id: estado === "nueva" ? null : ID(500 + n),
    revisado_at_utc: estado === "nueva" ? null : "2026-11-21T08:00:00.000000+00:00",
    revisado_por: estado === "nueva" ? null : CORREO_REVISORA,
    motivos_no_aprobable: [],
    volcado: null,
  };
}

/**
 * La bandeja de la obra: ID(3) y ID(4) con un `coincide` conflicto, ID(5) sin
 * hallazgos, ID(1) aprobada con `ya_en_sigrid` e ID(6) aprobada, la candidata
 * del volcado.
 */
function bandejaDeLaObra(obra) {
  return {
    obra: obra || OBRA,
    catalogo: catalogo(),
    resumen: { total: 5, por_estado: { nueva: 2, editada: 1, aprobada: 2 }, con_motivos: 0, por_motivo: {} },
    filtros: { estado: "activas", con_motivos: null },
    total_filtrado: 5,
    incidencias: [filaDeBandeja(3, "nueva"), filaDeBandeja(4, "editada"), filaDeBandeja(5, "nueva"), filaDeBandeja(1, "aprobada"), filaDeBandeja(6, "aprobada")],
    siguiente: null,
  };
}

/** `GET /api/revision/sigrid` de la página: la de B1, con el bloque `volcado` para «Registrar» (ID(6) va). */
function sigridDeLaObra(obra) {
  const r = respuesta();
  r.obra = obra || OBRA;
  r.volcado = {
    candidatas: 1,
    por_veredicto: { va: 1 },
    por_unidad: { "9901-01": { va: 1, se_enlaza: 0, ya_existe: 0, choca: 0 } },
    veredictos: [{ incidencia_id: ID(6), unidad_codigo: "9901-01", estado: "aprobada", veredicto: "va", sigrid_cods: [] }],
  };
  return r;
}

/** `GET /api/volcado`: ID(6), la única candidata. */
function panelDeVolcado() {
  return {
    obra: OBRA,
    partes_por_llamada: 2,
    resumen: { aprobadas: 2, en_duda: 0, volcadas: 0 },
    candidatas: [{ incidencia_id: ID(6), revision_id: ID(506), estado: "aprobada", ultimo_volcado: null }],
  };
}

/** Un parte del ensayo de ID(6) (F-059 §1). */
function parteDeEnsayo(estado) {
  return {
    incidencia_id: ID(6),
    revision_id: ID(506),
    referencia_externa: "PVI-" + ID(6),
    estado: estado,
    motivo: null,
    sigrid_cod: estado === "idempotente" ? "RS99.11/0100" : null,
    envio: {
      referencia_externa: "PVI-" + ID(6),
      unidad_postventa: "9901-01",
      descripcion: "Descripción de ejemplo 6",
      tipo: "0002",
      oficio: "OF01",
      ubicacion: "COCINA",
      forma_comunicacion: "E",
      intervinientes: [{ oficio: "OF01", proveedor: "EJ11", causante: false }],
    },
  };
}

function ensayoDe(estado) {
  return {
    ensayo_id: "ensayo-inventado",
    obra: OBRA,
    caduca_at_utc: CADUCA,
    resumen: { previstos: estado === "previsto" ? 1 : 0, idempotentes: estado === "idempotente" ? 1 : 0, rechazados: 0, no_procesados: 0, excluidas: 0 },
    partes: [parteDeEnsayo(estado)],
    excluidas: [],
    sigrid: null,
  };
}

function volcadoHecho() {
  return {
    llamada_id: "llamada-inventada",
    obra: OBRA,
    resumen: { creados: 1, idempotentes: 0, rechazados: 0, no_procesados: 0, sin_respuesta: 0, excluidas: 0 },
    partes: [{ incidencia_id: ID(6), referencia_externa: "PVI-" + ID(6), estado: "creado", motivo: null, sigrid_cod: "RS99.11/0101" }],
    excluidas: [],
    avisos: [],
  };
}

/** Un `ErrorApi` como el de `js/api.js` ante `http` con `cuerpo`. */
function falloApi(http, cuerpo) {
  const error = Api.clasificar(http, cuerpo);
  error.http = http;
  return error;
}

/** Sin respuesta del servicio: red caída o el corte. */
function corteApi() {
  return new Api.ErrorApi("transitorio", null, Api.TEXTO_SIN_REINTENTO);
}

/** Una promesa que el test resuelve cuando quiere. */
function aplazada() {
  const d = {};
  d.promesa = new Promise(function (resolver, rechazar) {
    d.resolver = resolver;
    d.rechazar = rechazar;
  });
  return d;
}

/** Deja correr lo pendiente (las lecturas sin `await` de la carga). */
async function vaciar() {
  for (let i = 0; i < 5; i += 1) {
    await new Promise(function (r) {
      setImmediate(r);
    });
  }
}

/** El `api` doble de la página: cada llamada se apunta; el guion da la respuesta (función, lista o valor). */
function apiDeLaPagina(guion) {
  const llamadas = [];
  const api = {};
  ["identidad", "revision", "historialRevision", "accionRevision", "volcadoPanel", "revisionSigrid", "volcadoEnsayo", "volcadoVolcar"].forEach(
    function (nombre) {
      api[nombre] = async function () {
        const args = Array.prototype.slice.call(arguments);
        llamadas.push({ nombre: nombre, args: JSON.parse(JSON.stringify(args)) });
        const paso = guion[nombre];
        const valor = Array.isArray(paso) ? paso.shift() : paso;
        const resuelto = typeof valor === "function" ? await valor.apply(null, args) : valor;
        if (resuelto instanceof Error) {
          throw resuelto;
        }
        return resuelto;
      };
    },
  );
  return { api: api, llamadas: llamadas };
}

function relojQuieto() {
  return {
    ahora: function () {
      return AHORA;
    },
    cadaSegundo: function () {
      return function () {};
    },
  };
}

/** El componente de `appRevision()`: los dos paneles sobre la bandeja de F-038. */
function montar(guion) {
  const { api, llamadas } = apiDeLaPagina(
    Object.assign(
      {
        identidad: IDENTIDAD,
        revision: function (obra) {
          return bandejaDeLaObra(obra);
        },
        historialRevision: { incidencia_id: null, importada_at_utc: "2026-11-20T08:00:00.000000+00:00", revisiones: [] },
        volcadoPanel: function () {
          return panelDeVolcado();
        },
        revisionSigrid: function (obra) {
          return sigridDeLaObra(obra);
        },
        accionRevision: function (cuerpo) {
          return Object.assign(filaDeBandeja(Number(cuerpo.incidencia_id.slice(-12)), "aprobada"), { revision_id: ID(700) });
        },
      },
      guion || {},
    ),
  );
  const app = SigridBandeja.conPanel(
    Volcado.conPanel(Revision.crearAppRevision({ api: api, parametros: "?obra=" + OBRA }), { api: api, reloj: relojQuieto() }),
    { api: api },
  );
  return { app: app, llamadas: llamadas };
}

async function cargado(guion) {
  const montado = montar(guion);
  await montado.app.iniciar();
  await vaciar();
  return montado;
}

function nombresDe(llamadas) {
  return llamadas.map(function (l) {
    return l.nombre;
  });
}

function cuantas(llamadas, nombre) {
  return nombresDe(llamadas).filter(function (n) {
    return n === nombre;
  }).length;
}

function sinMetodos(objeto) {
  return JSON.parse(JSON.stringify(objeto));
}

test("f064 R63: js/sigrid_bandeja.js trae el panel, conPanel, como js/volcado.js", () => {
  assert.equal(typeof SigridBandeja.conPanel, "function");
});

// --- R50 · la carga pide las dos rutas a la vez --------------------------------------------------

test("f064 R50: la lectura de Sigrid sale antes de que resuelva la bandeja, sin esperarla", async () => {
  const bandeja = aplazada();
  const { app, llamadas } = montar({ revision: () => bandeja.promesa });

  const iniciado = app.iniciar();
  await vaciar();

  assert.deepEqual(nombresDe(llamadas), ["identidad", "revisionSigrid", "revision"], "Sigrid sale antes de esperar a la bandeja");
  assert.deepEqual(llamadas[1].args, [OBRA]);

  bandeja.resolver(bandejaDeLaObra(OBRA));
  await iniciado;
  await vaciar();
  assert.equal(app.incidencias.length, 5);
  assert.equal(app.sigrid.estado, "leido");
  assert.equal(cuantas(llamadas, "revisionSigrid"), 1);
});

test("f064 R50, R51: una espera de Sigrid no retrasa la bandeja ni el panel de volcado", async () => {
  const sigrid = aplazada();
  const { app, llamadas } = montar({ revisionSigrid: () => sigrid.promesa });

  await app.iniciar();

  assert.equal(app.incidencias.length, 5, "la bandeja ya está");
  assert.ok(app.volcado.panel, "el panel de volcado ya ha leído");
  assert.ok(nombresDe(llamadas).includes("volcadoPanel"));
  assert.equal(app.sigrid.estado, "leyendo");
  assert.equal(app.sigridTextoPanel(), "Leyendo Sigrid…");
  sigrid.resolver(sigridDeLaObra(OBRA));
  await vaciar();
  assert.equal(app.sigrid.estado, "leido");
});

for (const [que, error] of [
  ["400 peticion_invalida", falloApi(400, { error: "x", codigo: "peticion_invalida" })],
  ["409 bandeja_demasiado_grande", falloApi(409, { error: "x", codigo: "bandeja_demasiado_grande" })],
  ["409 reclamaciones_sin_verificar", falloApi(409, { error: "x", codigo: "reclamaciones_sin_verificar" })],
  ["409 obra_ambigua", falloApi(409, { error: "x", codigo: "obra_ambigua" })],
  ["503", falloApi(503, { error: "Sin Sigrid, inventado." })],
  ["502 (código desconocido)", falloApi(502, { error: "x" })],
  ["sin respuesta", corteApi()],
]) {
  test(`f064 R51, R58: con Sigrid en ${que}, la bandeja sigue entera y «Aprobar» es el de F-038`, async () => {
    const { app, llamadas } = await cargado({ revisionSigrid: () => error });

    assert.equal(app.sigrid.estado, "error");
    assert.equal(app.sigridTextoPanel(), SigridBandeja.textoDelPanel("error", error));
    assert.doesNotMatch(app.sigridTextoPanel(), /inventado/, "no repite el mensaje del servicio");
    assert.equal(app.incidencias.length, 5, "la lista sigue");
    assert.ok(app.volcado.panel, "el panel de volcado sigue");
    assert.equal(cuantas(llamadas, "revisionSigrid"), 1, "sin reintento (R-2 (a))");
    assert.notEqual(app.sigridNotaDeTarjeta(), "", "la tarjeta dice que no se han podido mirar los conflictos");

    await app.abrirDetalle(ID(3));
    const antes = app.filaDe(ID(3));
    await app.aprobar(ID(3));
    const acciones = llamadas.filter((l) => l.nombre === "accionRevision");
    assert.equal(acciones.length, 1, "al primer clic, como en F-038");
    assert.deepEqual(acciones[0].args[0], sinMetodos(Revision.cuerpoDeAccion(antes, "aprobar", {}, IDENTIDAD)));
  });
}

// --- R52 · qué relee Sigrid ----------------------------------------------------------------------

test("f064 R52: «Volver a mirar Sigrid» relee una vez; con la lectura en vuelo, no se duplica", async () => {
  const segunda = aplazada();
  const { app, llamadas } = await cargado({ revisionSigrid: [corteApi(), () => segunda.promesa, () => sigridDeLaObra(OBRA)] });
  assert.equal(app.sigrid.estado, "error");

  const releyendo = app.sigridReleer();
  assert.equal(app.sigrid.estado, "leyendo");
  await app.sigridReleer();
  assert.equal(cuantas(llamadas, "revisionSigrid"), 2, "un segundo clic con la lectura en vuelo no pide otra");

  segunda.resolver(sigridDeLaObra(OBRA));
  await releyendo;
  assert.equal(app.sigrid.estado, "leido");
  assert.equal(app.sigrid.presentado.cuentas.reclamaciones, 6);
  assert.deepEqual(llamadas.filter((l) => l.nombre === "revisionSigrid").map((l) => l.args), [[OBRA], [OBRA]]);
});

test("f064 R52, R61: el cambio de obra relee con la obra nueva y descarta lista, fichas y filtros", async () => {
  const otra = aplazada();
  const { app, llamadas } = await cargado({ revisionSigrid: [() => sigridDeLaObra(OBRA), () => otra.promesa] });
  app.sigrid.filtros.persona = "EJEMPLO";
  app.sigrid.filtros.estados = ["SAT"];
  app.sigridVer("sigrid");
  app.sigridAbrirFicha("RS99.10/0005");
  app.sigrid.paginas = 2;

  app.obra = OTRA_OBRA;
  await app.cargar();

  assert.deepEqual(llamadas.filter((l) => l.nombre === "revisionSigrid").map((l) => l.args), [[OBRA], [OTRA_OBRA]]);
  assert.equal(app.sigrid.obra, OTRA_OBRA);
  assert.equal(app.sigrid.presentado, null, "la lista de la otra obra, fuera");
  assert.deepEqual(sinMetodos(app.sigrid.filtros), SigridBandeja.filtrosVacios(), "los filtros, fuera");
  assert.equal(app.sigrid.fichaAbierta, null, "la ficha, fuera");
  assert.equal(app.sigrid.paginas, 1);
  assert.equal(app.sigrid.vista, "bandeja");
  assert.doesNotMatch(JSON.stringify(app.sigrid), /PROPIETARIA|EJEMPLO ÁLVAREZ|ejemplo\.invalid/i, "ningún dato de la obra anterior");
  otra.resolver(sigridDeLaObra(OTRA_OBRA));
  await vaciar();
  assert.equal(app.sigrid.estado, "leido");
});

test("f064 R52: la respuesta tardía de la obra anterior no pisa la de la nueva", async () => {
  const primera = aplazada();
  const { app } = await cargado({
    revisionSigrid: [() => primera.promesa, () => Object.assign(sigridDeLaObra(OTRA_OBRA), { reclamaciones: [] })],
  });
  app.obra = OTRA_OBRA;
  await app.cargar();
  await vaciar();
  assert.equal(app.sigrid.presentado.reclamaciones.length, 0);

  primera.resolver(sigridDeLaObra(OBRA));
  await vaciar();
  assert.equal(app.sigrid.obra, OTRA_OBRA);
  assert.equal(app.sigrid.presentado.reclamaciones.length, 0, "la de la obra anterior se ignora");
});

test("f064 R52: ni un filtro, ni «Ver más», ni los filtros de Sigrid, ni una acción, ni su recarga por error releen Sigrid", async () => {
  const { app, llamadas } = await cargado({
    revision: [bandejaDeLaObra(OBRA), bandejaDeLaObra(OBRA), Object.assign(bandejaDeLaObra(OBRA), { siguiente: null }), bandejaDeLaObra(OBRA), bandejaDeLaObra(OBRA)],
    accionRevision: [
      falloApi(409, { error: "x", codigo: "revision_desactualizada" }),
      (cuerpo) => Object.assign(filaDeBandeja(5, "aprobada"), { incidencia_id: cuerpo.incidencia_id }),
    ],
  });
  assert.equal(cuantas(llamadas, "revisionSigrid"), 1);

  app.filtros.estado = "todas";
  await app.cambiarFiltro();
  app.siguiente = "cursor-inventado";
  await app.cargarMas();
  app.sigrid.filtros.texto = "humedad";
  app.sigridAlFiltrar();
  app.sigridVerMas();
  app.sigridVer("conflictos");
  app.sigridSeveridad("todos");
  app.sigridVer("bandeja");
  await app.abrirDetalle(ID(5));
  await app.aprobar(ID(5));
  assert.match(app.mensajeAccion, /./, "la acción falló y la bandeja se recargó");
  await app.abrirDetalle(ID(5));
  await app.aprobar(ID(5));
  await vaciar();

  assert.ok(cuantas(llamadas, "revision") >= 4, "la bandeja sí se ha releído");
  assert.equal(cuantas(llamadas, "accionRevision"), 2);
  assert.equal(cuantas(llamadas, "revisionSigrid"), 1, "Sigrid no");
});

test("f064 R52, R59: «Registrar» no relee el panel de Sigrid ni lo toca", async () => {
  const { app, llamadas } = await cargado();
  const antes = JSON.stringify(app.sigrid);

  await app.registrar();
  await vaciar();

  assert.equal(app.volcado.fase, "sincronizado");
  assert.equal(cuantas(llamadas, "revisionSigrid"), 2, "una de la carga y la suya de F-040");
  assert.equal(JSON.stringify(app.sigrid), antes, "el panel de Sigrid, igual (R-1 (a))");
  assert.equal(app.sigrid.puedenHaberCambiado, false);
});

// --- R58 · el segundo clic de «Aprobar» ----------------------------------------------------------

test("f064 R58: con un conflicto, el primer clic no manda nada y el segundo manda el mismo cuerpoDeAccion", async () => {
  const { app, llamadas } = await cargado();
  await app.abrirDetalle(ID(3));
  const antes = app.filaDe(ID(3));
  assert.equal(app.sigridTextoAprobar(ID(3)), "Aprobar");

  await app.aprobar(ID(3));
  assert.equal(cuantas(llamadas, "accionRevision"), 0, "el primer clic no manda nada");
  assert.equal(app.sigridTextoAprobar(ID(3)), "Aprobar a pesar del conflicto");
  assert.deepEqual(
    app.sigridConflictosPendientes(ID(3)).map((l) => l.texto),
    ["Choca con RS99.10/0005 (Sin atender): misma unidad, oficio y ubicación"],
    "enseña los conflictos",
  );
  assert.equal(app.sigridTextoAprobar(ID(4)), "Aprobar", "las demás, sin tocar");

  await app.aprobar(ID(3));
  const acciones = llamadas.filter((l) => l.nombre === "accionRevision");
  assert.equal(acciones.length, 1, "el segundo clic manda");
  assert.deepEqual(acciones[0].args[0], sinMetodos(Revision.cuerpoDeAccion(antes, "aprobar", {}, IDENTIDAD)), "el cuerpo de siempre, sin campos nuevos");
  assert.equal(app.sigrid.aprobarPendiente, null);
  assert.equal(app.sigridTextoAprobar(ID(3)), "Aprobar");
});

for (const [que, hacer] of [
  ["otra fila", async (app) => { await app.abrirDetalle(ID(4)); await app.abrirDetalle(ID(3)); }],
  ["otra vista", async (app) => { app.sigridVer("sigrid"); app.sigridVer("bandeja"); }],
  ["la vista cambiada a mano", async (app) => { app.sigrid.vista = "conflictos"; }],
  ["recargar", async (app) => { await app.cargar(); await app.abrirDetalle(ID(3)); }],
  ["cerrar el detalle", async (app) => { app.cerrarDetalle(); await app.abrirDetalle(ID(3)); }],
]) {
  test(`f064 R58: ${que} entre los dos clics anula el primero`, async () => {
    const { app, llamadas } = await cargado();
    await app.abrirDetalle(ID(3));
    await app.aprobar(ID(3));

    await hacer(app);
    await app.aprobar(ID(3));

    assert.equal(cuantas(llamadas, "accionRevision"), 0, "vuelve a ser el primer clic");
    assert.equal(cuantas(llamadas, "revisionSigrid"), 1);
  });
}

test("f064 R58: el primer clic en otra incidencia no vale como segundo de la primera", async () => {
  const { app, llamadas } = await cargado();
  await app.abrirDetalle(ID(3));
  await app.aprobar(ID(3));
  await app.abrirDetalle(ID(4));
  await app.aprobar(ID(4));
  assert.equal(cuantas(llamadas, "accionRevision"), 0);
  assert.equal(app.sigridTextoAprobar(ID(3)), "Aprobar");
  assert.equal(app.sigridTextoAprobar(ID(4)), "Aprobar a pesar del conflicto");
});

for (const [que, extra, segundoClic] of [
  ["sin hallazgos", null, false],
  ["solo con un aviso", hallazgo("coincide", "aviso", ID(5), "RS99.05/0002", { criterios: ["misma_unidad_oficio_ubicacion"] }), false],
  ["con un coincide conflicto", hallazgo("coincide", "conflicto", ID(5), "RS99.10/0005", { criterios: ["misma_unidad_oficio_ubicacion"] }), true],
  ["con ya_en_sigrid (aunque llegue como aviso)", hallazgo("ya_en_sigrid", "aviso", ID(5), "RS99.09/0003"), true],
  ["con varias_en_sigrid", hallazgo("varias_en_sigrid", "conflicto", ID(5), "RS99.09/0003", { sigrid_cods: ["RS99.09/0003", "RS99.05/0002"] }), true],
]) {
  test(`f064 R58: ${que}, ${segundoClic ? "pide el segundo clic" : "«Aprobar» manda al primer clic"}`, async () => {
    const { app, llamadas } = await cargado({
      revisionSigrid: () => {
        const r = sigridDeLaObra(OBRA);
        if (extra) r.hallazgos.push(extra);
        return r;
      },
    });
    await app.abrirDetalle(ID(5));
    await app.aprobar(ID(5));
    assert.equal(cuantas(llamadas, "accionRevision"), segundoClic ? 0 : 1);
  });
}

test("f064 R58: con Sigrid leyendo todavía, «Aprobar» funciona como en F-038", async () => {
  const sigrid = aplazada();
  const { app, llamadas } = await cargado({ revisionSigrid: () => sigrid.promesa });
  await app.abrirDetalle(ID(3));
  await app.aprobar(ID(3));
  assert.equal(cuantas(llamadas, "accionRevision"), 1);
  assert.notEqual(app.sigridNotaDeTarjeta(), "");
});

test("f064 R58 (C-B2-1): con Sigrid leyendo, la tarjeta dice que aún no se han mirado los conflictos y que «Aprobar» va como siempre", async () => {
  const sigrid = aplazada();
  const { app } = await cargado({ revisionSigrid: () => sigrid.promesa });
  assert.equal(app.sigrid.estado, "leyendo");
  const nota = app.sigridNotaDeTarjeta();
  assert.match(nota, /todavía no se han podido mirar los conflictos/);
  assert.match(nota, /«Aprobar» funciona como siempre/);
  assert.notEqual(nota, app.sigridTextoPanel(), "la tarjeta no repite solo el texto del panel");
  sigrid.resolver(sigridDeLaObra(OBRA));
  await vaciar();
  assert.equal(app.sigridNotaDeTarjeta(), "", "leído, la tarjeta ya no lleva la nota");
});

// --- R59 · «Los conflictos pueden haber cambiado», sin releer ------------------------------------

test("f064 R59: una acción aceptada marca el panel y no relee Sigrid; una rechazada, no", async () => {
  const { app, llamadas } = await cargado({
    accionRevision: [
      falloApi(422, { error: "x", codigo: "incidencia_no_aprobable", detalle: { motivos: ["sin_ubicacion"] } }),
      (c) => Object.assign(filaDeBandeja(5, "aprobada"), { incidencia_id: c.incidencia_id }),
    ],
  });
  assert.equal(app.sigridAvisoCambio(), "");
  await app.abrirDetalle(ID(5));

  await app.aprobar(ID(5));
  assert.equal(cuantas(llamadas, "accionRevision"), 1);
  assert.equal(app.sigrid.puedenHaberCambiado, false, "rechazada: no se ha cambiado nada");

  await app.aprobar(ID(5));
  assert.equal(cuantas(llamadas, "accionRevision"), 2);
  assert.equal(app.sigrid.puedenHaberCambiado, true);
  assert.match(app.sigridAvisoCambio(), /^Los conflictos pueden haber cambiado/);
  assert.equal(cuantas(llamadas, "revisionSigrid"), 1, "sin releer (Q-8)");

  await app.sigridReleer();
  assert.equal(app.sigrid.puedenHaberCambiado, false, "«Volver a mirar Sigrid» la quita");
  assert.equal(cuantas(llamadas, "revisionSigrid"), 2);
});

test("f064 R59: un ensayo con algún idempotente marca el panel y no relee Sigrid; sin idempotentes, no", async () => {
  for (const [estado, marca] of [["previsto", false], ["idempotente", true]]) {
    const { app, llamadas } = await cargado({ volcadoEnsayo: () => ensayoDe(estado) });
    await app.registrar();
    const sigridAntes = cuantas(llamadas, "revisionSigrid");

    await app.ensayar();
    await vaciar();

    assert.equal(cuantas(llamadas, "volcadoEnsayo"), 1, estado);
    assert.equal(app.volcado.vistaEnsayo.hayIdempotente, marca, estado);
    assert.equal(app.sigrid.puedenHaberCambiado, marca, estado);
    assert.equal(cuantas(llamadas, "revisionSigrid"), sigridAntes, estado + ": sin releer Sigrid");
  }
});

test("f064 R59: tras un volcado, la misma marca y sin releer Sigrid", async () => {
  const { app, llamadas } = await cargado({ volcadoEnsayo: () => ensayoDe("previsto"), volcadoVolcar: () => volcadoHecho() });
  await app.registrar();
  await app.ensayar();
  assert.equal(app.sigrid.puedenHaberCambiado, false);
  const sigridAntes = cuantas(llamadas, "revisionSigrid");

  app.pedirVolcado();
  app.volcado.tecleado = "1";
  await app.volcar();
  await vaciar();

  assert.equal(cuantas(llamadas, "volcadoVolcar"), 1);
  assert.equal(app.sigrid.puedenHaberCambiado, true);
  assert.equal(cuantas(llamadas, "revisionSigrid"), sigridAntes, "sin releer Sigrid");
});

// --- R60 · la ficha, sin pedir nada --------------------------------------------------------------

test("f064 R60: desplegar la ficha no hace ninguna petición y enseña los campos con valor", async () => {
  const { app, llamadas } = await cargado();
  app.sigridVer("sigrid");
  const r = app.sigridVisibles()[0];
  const antes = llamadas.length;

  app.sigridAbrirFicha(r.cod);

  assert.equal(llamadas.length, antes, "ninguna petición");
  assert.equal(app.sigridFichaAbierta(r.cod), true);
  assert.deepEqual(app.sigridCamposFicha(r).map((c) => c.campo), ["descripcion_larga", "telefonos_avisos", "correo_avisos", "propietario"]);
  app.sigridAbrirFicha(r.cod);
  assert.equal(app.sigridFichaAbierta(r.cod), false, "el mismo botón la pliega");
});

// --- R53-R57 en el componente ---------------------------------------------------------------------

test("f064 R53-R55: las vistas, sus conteos, los filtros en memoria, «N de M» y «Quitar filtros»", async () => {
  const { app, llamadas } = await cargado();
  const antes = llamadas.length;
  assert.equal(app.sigrid.vista, "bandeja", "por omisión, la bandeja");
  assert.equal(app.sigridTextoVista("sigrid"), "Ya en Sigrid (6)");
  assert.equal(app.sigridTextoVista("conflictos"), "Conflictos (3)");

  app.sigridVer("sigrid");
  assert.equal(app.sigridNDeM(), "6 de 6");
  app.sigrid.filtros.persona = "alvarez";
  app.sigridAlFiltrar();
  assert.deepEqual(app.sigridVisibles().map((r) => r.cod), ["RS99.10/0005"]);
  assert.equal(app.sigridNDeM(), "1 de 6");
  app.sigridQuitarFiltros();
  assert.equal(app.sigridNDeM(), "6 de 6");
  assert.equal(llamadas.length, antes, "filtrar no pide nada");
});

test("f064 R54: «Ver más» enseña de 100 en 100 sin pedir nada", async () => {
  const { app, llamadas } = await cargado({
    revisionSigrid: () => {
      const r = sigridDeLaObra(OBRA);
      r.reclamaciones = [];
      for (let i = 0; i < 150; i += 1) {
        r.reclamaciones.push(reclamacion("RS99.01/" + String(1000 + i), "TER"));
      }
      r.hallazgos = [];
      delete r.resumen;
      return r;
    },
  });
  app.sigridVer("sigrid");
  const antes = llamadas.length;
  assert.equal(app.sigridVisibles().length, 100);
  assert.equal(app.sigridHayMas(), true);
  app.sigridVerMas();
  assert.equal(app.sigridVisibles().length, 150);
  assert.equal(app.sigridHayMas(), false);
  assert.equal(llamadas.length, antes);
});

test("f064 R54: la unidad sale con el nombre del catálogo aunque Sigrid respondiera antes que la bandeja", async () => {
  const bandeja = aplazada();
  const { app } = montar({ revision: () => bandeja.promesa });
  const iniciado = app.iniciar();
  await vaciar();
  assert.equal(app.sigrid.estado, "leido", "Sigrid llegó primero, sin catálogo");
  bandeja.resolver(bandejaDeLaObra(OBRA));
  await iniciado;
  app.sigridVer("sigrid");
  assert.equal(app.sigridUnidad(app.sigridVisibles()[0]), "VILLA 91");
  assert.equal(app.sigridUnidad(app.sigrid.presentado.porCod["RS99.09/0003"]), "9901-03", "sin nombre, el código");
});

test("f064 R57: «Conflictos» con su filtro por severidad; «Ir a la incidencia» abre la cargada en la bandeja", async () => {
  const { app } = await cargado();
  app.sigridVer("conflictos");
  assert.equal(app.sigrid.severidad, "conflicto");
  assert.deepEqual(app.sigridPares().map((p) => p.incidencia_id), [ID(3), ID(4), ID(1)]);
  app.sigridSeveridad("aviso");
  assert.deepEqual(app.sigridPares().map((p) => p.incidencia_id), [ID(3), ID(2)]);
  assert.equal(app.sigridPares()[1].cargada, false, "ID(2) no está cargada");

  await app.sigridIrA(ID(3));
  assert.equal(app.sigrid.vista, "bandeja");
  assert.equal(app.abierta, ID(3));
});

test("f064 R56: las líneas de la tarjeta, con el estilo de conflicto según esConflicto (C-B1-2)", async () => {
  const { app } = await cargado({
    revisionSigrid: () => {
      const r = sigridDeLaObra(OBRA);
      r.hallazgos.push(hallazgo("ya_en_sigrid", "aviso", ID(5), "RS99.09/0003"));
      return r;
    },
  });
  assert.deepEqual(
    app.sigridLineas(ID(3)).map((l) => [l.texto, l.conflicto]),
    [
      ["Choca con RS99.10/0005 (Sin atender): misma unidad, oficio y ubicación", true],
      ["Ya hubo una igual, cerrada: RS99.05/0002 (Cerrada, mayo de 2026)", false],
    ],
  );
  assert.deepEqual(app.sigridLineas(ID(5)).map((l) => l.conflicto), [true], "ya_en_sigrid llegado como aviso pinta como conflicto");
  assert.deepEqual(app.sigridLineas(ID(6)), []);
});

// --- R61 · sigrid y volcado no se mezclan --------------------------------------------------------

test("f064 R61: los datos de Sigrid viven en `sigrid`; `volcado` sigue sin ficha tras «Registrar»", async () => {
  const { app } = await cargado();
  await app.registrar();

  assert.match(JSON.stringify(app.sigrid), /PROPIETARIA EJEMPLO ÁLVAREZ/, "la ficha vive en sigrid (Q-6)");
  assert.doesNotMatch(JSON.stringify(app.volcado), /ficha|PROPIETARIA|ejemplo\.invalid/i, "volcado sin ficha (F-040 R55)");
  assert.equal(app.volcado.sigrid, undefined);
  assert.equal(app.sigrid.volcado, undefined);
});

// --- bandeja.html contra el componente -----------------------------------------------------------

const BANDEJA_HTML = path.join(__dirname, "..", "bandeja.html");

function leerBandeja() {
  return fs.readFileSync(BANDEJA_HTML, "utf-8");
}

const IDS_DE_SIGRID = ["sigrid", "sigrid-reclamaciones", "sigrid-conflictos"];

/** Lo que pinta el panel de Sigrid y sus vistas (dentro de `#sigrid`, `#sigrid-reclamaciones` o `#sigrid-conflictos`). */
function deSigrid(elementos) {
  return elementos.filter(
    (e) => IDS_DE_SIGRID.includes(e.atributos.id) || e.antepasados.some((a) => IDS_DE_SIGRID.includes(a.atributos.id)),
  );
}

function metodoDe(e) {
  const m = (e.atributos["@click"] || "").match(/^\s*([\w$.]+)\s*\(/);
  return m ? m[1] : null;
}

/** El componente cargado con todo abierto: el primer clic dado, la marca de R59, la ficha desplegada. */
async function alcanceConTodo(vista) {
  const { app } = await cargado();
  await app.abrirDetalle(ID(3));
  await app.aprobar(ID(3));
  app.sigrid.puedenHaberCambiado = true;
  if (vista !== "bandeja") {
    app.sigridVer(vista);
  }
  app.sigridSeveridad("todos");
  app.sigridAbrirFicha("RS99.10/0005");
  return app;
}

for (const vista of ["bandeja", "sigrid", "conflictos"]) {
  test(`f064 R53, R63: en la vista «${vista}», cada expresión de bandeja.html se evalúa contra el componente sin error`, async () => {
    const app = await alcanceConTodo(vista);
    const { elementos, problemas } = recorrer(leerBandeja(), app);

    assert.deepEqual(problemas, []);
    assert.ok(deSigrid(elementos).length > 10, `el panel de Sigrid pinta ${deSigrid(elementos).length} elementos: ¿se ha leído?`);
  });
}

test("f064 R53: el panel de Sigrid y la vista pedida se ven; las demás, no", async () => {
  for (const vista of ["bandeja", "sigrid", "conflictos"]) {
    const app = await alcanceConTodo(vista);
    const { elementos } = recorrer(leerBandeja(), app);
    const ids = elementos.map((e) => e.atributos.id).filter(Boolean);
    assert.ok(ids.includes("sigrid"), "el panel");
    assert.equal(ids.includes("sigrid-reclamaciones"), vista === "sigrid", vista);
    assert.equal(ids.includes("sigrid-conflictos"), vista === "conflictos", vista);
    const lista = elementos.find((e) => e.atributos.id === "bandeja-lista");
    assert.ok(lista, "la lista de F-038 sigue en la página");
    assert.equal(lista.visible, vista === "bandeja", vista + ": la lista de F-038 solo en «Bandeja»");
  }
});

test("f064 R54, R57, R65: en «Ya en Sigrid» y «Conflictos» ningún botón escribe", async () => {
  const leen = ["sigridAbrirFicha", "sigridVerMas", "sigridQuitarFiltros", "sigridIrA", "sigridSeveridad", "sigridAlFiltrar"];
  for (const [vista, id] of [["sigrid", "sigrid-reclamaciones"], ["conflictos", "sigrid-conflictos"]]) {
    const app = await alcanceConTodo(vista);
    const { elementos } = recorrer(leerBandeja(), app);
    const pintados = elementos.filter((e) => e.antepasados.some((a) => a.atributos.id === id));
    const metodos = pintados.map(metodoDe).filter(Boolean);
    assert.ok(metodos.length >= 1, vista);
    metodos.forEach((m) => assert.ok(leen.includes(m), `${vista}: ${m} no es de solo lectura`));
  }
});

test("f064 R60: la ficha desplegada lleva el aviso de datos personales y pinta cada campo como texto", async () => {
  const app = await alcanceConTodo("sigrid");
  const { elementos } = recorrer(leerBandeja(), app);
  const aviso = deSigrid(elementos).filter((e) => /Datos personales: no los copies fuera de Sigrid/.test(e.atributos["x-text"] || ""));
  const valores = deSigrid(elementos).filter((e) => (e.atributos["x-text"] || "") === "campo.valor");
  assert.ok(aviso.length >= 1 || leerBandeja().includes("Datos personales: no los copies fuera de Sigrid"), "el aviso");
  assert.ok(valores.length >= 1, "los campos, con x-text");
});

test("f064 R51, R52: «Volver a mirar Sigrid» está en el panel, llama a sigridReleer y no se pulsa mientras se lee", async () => {
  const { app } = await cargado();
  const { elementos } = recorrer(leerBandeja(), app);
  const botones = deSigrid(elementos).filter((e) => e.nombre === "button" && metodoDe(e) === "sigridReleer");

  assert.equal(botones.length, 1);
  const alcance = Object.create(botones[0].alcance);
  alcance.sigrid = Object.assign({}, app.sigrid, { estado: "leyendo" });
  assert.equal(Boolean(evaluarEn(alcance, botones[0].atributos[":disabled"])), true);
  alcance.sigrid = Object.assign({}, app.sigrid, { estado: "error" });
  assert.equal(Boolean(evaluarEn(alcance, botones[0].atributos[":disabled"])), false);
});

test("f064 R58: el botón «Aprobar» de bandeja.html dice «Aprobar a pesar del conflicto» tras el primer clic", async () => {
  const app = await alcanceConTodo("bandeja");
  const { elementos } = recorrer(leerBandeja(), app);
  const aprobar = elementos.filter((e) => e.nombre === "button" && metodoDe(e) === "aprobar");

  assert.equal(aprobar.length, 1);
  assert.equal(evaluarEn(aprobar[0].alcance, aprobar[0].atributos["x-text"]), "Aprobar a pesar del conflicto");
});

test("f064 R63: sin el panel de Sigrid (los componentes de F-038 y F-040), bandeja.html se evalúa igual sin error", async () => {
  const { api } = apiDeLaPagina({ identidad: IDENTIDAD, revision: () => bandejaDeLaObra(OBRA), volcadoPanel: () => panelDeVolcado() });
  const app = Volcado.conPanel(Revision.crearAppRevision({ api: api, parametros: "?obra=" + OBRA }), { api: api, reloj: relojQuieto() });
  await app.iniciar();
  await app.abrirDetalle(ID(3));
  const { elementos, problemas } = recorrer(leerBandeja(), app);

  assert.deepEqual(problemas, []);
  assert.deepEqual(deSigrid(elementos), [], "sin el módulo, nada del panel");
  const aprobar = elementos.find((e) => e.nombre === "button" && metodoDe(e) === "aprobar");
  assert.ok(aprobar, "«Aprobar» sigue");
  assert.equal(evaluarEn(aprobar.alcance, aprobar.atributos["x-text"]), "Aprobar");
  const lista = elementos.find((e) => e.atributos.id === "bandeja-lista");
  assert.equal(Boolean(lista && lista.visible), true, "la lista de F-038 se ve");
});

test("f064 R63: control: un nombre que el componente no tiene, en el panel de Sigrid, salta", async () => {
  const html = leerBandeja();
  const app = await alcanceConTodo("sigrid");
  for (const [viejo, nuevo] of [
    ['@click="sigridReleer()"', '@click="sigridReleerla()"'],
    ['x-text="sigridNDeM()"', 'x-text="sigridNDeMal()"'],
  ]) {
    assert.ok(html.includes(viejo), `el control no encuentra ${viejo}`);
    const { problemas } = recorrer(html.replace(viejo, nuevo), app);
    assert.notDeepEqual(problemas, [], `${nuevo}: el recorrido no lo ve`);
  }
});

// --- T6 · los asesinos de los mutantes que sobrevivieron a la primera pasada --------------------
//
// `progress/mutacion_F-064.md`: cada test nombra el mutante que mata.

test("f064 R58 (T6, S05): el pendiente de una incidencia no vale para el clic en otra, aunque coincidan fila y vista", () => {
  const pendiente = SigridBandeja.armarPendiente(ID(3), DONDE);
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(4), hallazgosDe(ID(4)), pendiente, DONDE), true);
  assert.equal(SigridBandeja.necesitaSegundoClic(ID(3), hallazgosDe(ID(3)), pendiente, DONDE), false, "control: la misma, pasa");
});

test("f064 R58 (T6, S12, S91): con «Volver a mirar Sigrid» en vuelo, la foto anterior no frena ni pinta líneas", async () => {
  const segunda = aplazada();
  const { app, llamadas } = await cargado({ revisionSigrid: [() => sigridDeLaObra(OBRA), () => segunda.promesa] });
  assert.ok(app.sigridLineas(ID(3)).length > 0, "control: leído, ID(3) tiene sus líneas");

  const releyendo = app.sigridReleer();
  assert.equal(app.sigrid.estado, "leyendo");
  assert.deepEqual(app.sigridLineas(ID(3)), [], "leyendo, ninguna línea de la foto anterior");
  await app.abrirDetalle(ID(3));
  await app.aprobar(ID(3));
  assert.equal(cuantas(llamadas, "accionRevision"), 1, "leyendo, «Aprobar» va al primer clic, como en F-038");

  segunda.resolver(sigridDeLaObra(OBRA));
  await releyendo;
});

test("f064 R52 (T6, S25): de dos lecturas de la misma obra en vuelo, manda la última", async () => {
  const primera = aplazada();
  const tercera = aplazada();
  const { app } = await cargado({
    revisionSigrid: [() => primera.promesa, () => sigridDeLaObra(OTRA_OBRA), () => tercera.promesa],
  });
  app.obra = OTRA_OBRA;
  await app.cargar();
  await vaciar();
  app.obra = OBRA;
  await app.cargar();
  await vaciar();

  tercera.resolver(Object.assign(sigridDeLaObra(OBRA), { reclamaciones: [] }));
  await vaciar();
  assert.equal(app.sigrid.presentado.reclamaciones.length, 0);
  primera.resolver(sigridDeLaObra(OBRA));
  await vaciar();
  assert.equal(app.sigrid.presentado.reclamaciones.length, 0, "la primera lectura, tardía, se tira");
});

test("f064 R59 (T6, S40): una acción que falla y recarga la bandeja (409) no pone la marca", async () => {
  const { app, llamadas } = await cargado({
    accionRevision: [falloApi(409, { error: "x", codigo: "revision_desactualizada" })],
  });
  await app.abrirDetalle(ID(5));
  await app.aprobar(ID(5));
  assert.equal(cuantas(llamadas, "accionRevision"), 1);
  assert.ok(cuantas(llamadas, "revision") >= 2, "control: la bandeja se ha recargado");
  assert.equal(app.sigrid.puedenHaberCambiado, false);
});

test("f064 R54 (T6, S94): las opciones del filtro de unidad llevan el nombre del catálogo", async () => {
  const { app } = await cargado();
  const unidades = app.sigridOpciones().unidades;
  assert.ok(unidades.some((u) => u.codigo === "9901-01" && u.texto === "9901-01 · VILLA 91"), JSON.stringify(unidades));
});

test("f064 R57 (T6, S96): «Ir a la incidencia» de una no cargada no hace nada, ni cambiar de vista", async () => {
  const { app, llamadas } = await cargado();
  app.sigridVer("conflictos");
  const antes = cuantas(llamadas, "historialRevision");
  await app.sigridIrA(ID(77));
  assert.equal(app.sigrid.vista, "conflictos");
  assert.equal(cuantas(llamadas, "historialRevision"), antes);
});

test("f064 R57 (T6, S97): referencia_desconocida no sale en «Conflictos» aunque llegara con incidencia", () => {
  const p = presentado();
  p.hallazgos.push(Object.assign({}, p.hallazgos.find((h) => h.tipo === "referencia_desconocida"), { incidencia_id: ID(3) }));
  const pares = SigridBandeja.paresDeConflicto(p, [ID(3)], "todos");
  assert.ok(pares.length > 0, "control: hay pares");
  assert.equal(pares.filter((par) => par.tipo === "referencia_desconocida").length, 0);
});

test("f064 R61 (T6, S106): de la ficha solo quedan en memoria los campos de R33", () => {
  const r = respuesta();
  r.reclamaciones[0].ficha = Object.assign({}, r.reclamaciones[0].ficha, { dni_inventado: "DNI-INVENTADO", direccion: "CALLE EJEMPLO 0" });
  const p = SigridBandeja.presentarSigrid(r, catalogo());
  assert.deepEqual(Object.keys(p.reclamaciones[0].ficha), Array.from(SigridBandeja.CAMPOS_DE_LA_FICHA));
});

test("f064 R61 (T6, S111): del error de Sigrid solo se guarda código, http y tipo", async () => {
  const { app } = await cargado({
    revisionSigrid: () => falloApi(503, { error: "Mensaje inventado del servicio", detalle: { algo: "x" } }),
  });
  assert.equal(app.sigrid.estado, "error");
  assert.deepEqual(Object.keys(app.sigrid.error).sort(), ["codigo", "http", "tipo"]);
});

test("f064 R63 (T6, R06): appRevision() compone el panel de Sigrid sobre el de volcado, con el mismo api", () => {
  const fuente = fs.readFileSync(path.join(__dirname, "..", "js", "revision.js"), "utf8");
  const apiFalso = { soy: "api" };
  const compuestas = [];
  const ventana = {
    CONFIG_POSTVENTA: { baseApi: "/api" },
    Api: { crearApi: () => apiFalso },
    location: { search: "?obra=" + OBRA },
    Volcado: { conPanel: (app, deps) => (compuestas.push(["volcado", deps.api]), Object.assign(app, { conVolcado: true })) },
    SigridBandeja: {
      conPanel: (app, deps) => (compuestas.push(["sigrid", deps.api, app.conVolcado]), Object.assign(app, { conSigrid: true })),
    },
  };
  require("node:vm").runInNewContext(fuente, { window: ventana, console: console });
  const app = ventana.appRevision();
  assert.deepEqual(compuestas, [["volcado", apiFalso], ["sigrid", apiFalso, true]]);
  assert.equal(app.conSigrid, true);

  delete ventana.SigridBandeja;
  assert.equal(ventana.appRevision().conSigrid, undefined, "sin el módulo, la de F-040");
});

test("f064 R58 (T6, S18): con la vista cambiada tras el primer clic, el botón vuelve a decir «Aprobar»", async () => {
  const { app } = await cargado();
  await app.abrirDetalle(ID(3));
  await app.aprobar(ID(3));
  assert.equal(app.sigridTextoAprobar(ID(3)), "Aprobar a pesar del conflicto", "control: armado");
  app.sigrid.vista = "conflictos";
  assert.equal(app.sigridTextoAprobar(ID(3)), "Aprobar");
  assert.deepEqual(app.sigridConflictosPendientes(ID(3)), []);
});
