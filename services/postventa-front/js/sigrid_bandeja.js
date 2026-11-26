// services/postventa-front/js/sigrid_bandeja.js
// F-064 R50-R67 · Las reclamaciones de Sigrid en `bandeja.html`.
//
// `specs/F-064-bandeja-con-sigrid/design.md` §1-§3, contra el contrato
// **implementado** de F-065 (`GET /api/revision/sigrid`, R20-R23 y R33): todas
// las reclamaciones de la obra, cada una con su `ficha` (datos personales), y
// los hallazgos del cruce con la bandeja, en el orden de R21.
//
// - **Lógica pura** (`tests_js/sigrid_bandeja.test.js`, R63): presentar la
//   respuesta, filtrar en memoria (R55), componer las líneas de hallazgo
//   (R56), el texto del panel (R51), la doble confirmación (R58), paginar, los
//   pares de «Conflictos» (R57) y la ficha (R60).
// - **El panel en el componente** (`conPanel`, Bloque B2): su estado vive
//   bajo UNA clave, `sigrid`, del único `x-data="appRevision()"`, aparte de
//   `volcado` (R61).
//
// **Datos personales (R61, R62).** Lo de Sigrid vive solo en memoria: este
// módulo no escribe en `console`, ni en el almacenamiento del navegador, ni en
// la URL. La lectura es `api.revisionSigrid` (F-040), una vez y sin reintento
// (R64, R-2 (a)): «Volver a mirar Sigrid» es el reintento, y lo pulsa una
// persona.
//
// Los textos de criterio y el nombre de la unidad salen de `js/volcado.js`
// (`TEXTO_CRITERIO`, `nombreDeUnidad`): el panel de volcado y esta bandeja
// dicen lo mismo sin copiarlo (R54, R56).

(function () {
  "use strict";

  const VolcadoModulo =
    (typeof window !== "undefined" && window.Volcado) ||
    (typeof require !== "undefined" ? require("./volcado.js") : null);
  const RevisionModulo =
    (typeof window !== "undefined" && window.Revision) ||
    (typeof require !== "undefined" ? require("./revision.js") : null);

  function propio(tabla, clave) {
    return (
      Boolean(tabla) && typeof clave === "string" && Object.prototype.hasOwnProperty.call(tabla, clave)
    );
  }

  function esObjeto(valor) {
    return Boolean(valor) && typeof valor === "object" && !Array.isArray(valor);
  }

  function valor(v) {
    return v === undefined ? null : v;
  }

  /** Un número de la respuesta, o `defecto` si no lo es. */
  function numero(v, defecto) {
    return typeof v === "number" && Number.isFinite(v) ? v : defecto;
  }

  /** «a», «a y b», «a, b y c». */
  function listaConY(partes) {
    if (partes.length <= 1) {
      return partes.join("");
    }
    return partes.slice(0, -1).join(", ") + " y " + partes[partes.length - 1];
  }

  // --- Plegar y cifras (R55) --------------------------------------------------------------------

  /** Sin diacríticos, en minúsculas y con los blancos colapsados a uno (como `plegar` del backend). */
  function plegar(texto) {
    if (texto === null || texto === undefined) {
      return "";
    }
    return String(texto)
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .join(" ");
  }

  /** Solo las cifras de un teléfono: «000 00 00 00» es «000000000». */
  function soloCifras(texto) {
    if (texto === null || texto === undefined) {
      return "";
    }
    return String(texto).replace(/\D/g, "");
  }

  // --- Los textos (R51, R54, R56, R60) ----------------------------------------------------------

  /** Los estados de una reclamación de Sigrid (F-065 `EstadoSigrid`). */
  const ETIQUETA_ESTADO = {
    SAT: "Sin atender",
    PTE: "Pendiente",
    TER: "Terminada",
    CER: "Cerrada",
    NPR: "No procede",
  };

  const MESES = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
  ];

  /** La lista cerrada de R33 de F-065, en su orden (`CAMPOS_DE_LA_FICHA` del backend). */
  const CAMPOS_DE_LA_FICHA = Object.freeze([
    "descripcion_larga",
    "motivo",
    "urgencia",
    "forma_comunicacion",
    "fecha_prevista",
    "solucion",
    "clase_codigo",
    "clase_nombre",
    "telefonos_avisos",
    "correo_avisos",
    "propietario",
    "reclama_nombre",
    "reclama_telefono",
    "reclama_telefono2",
    "reclama_correo",
    "contacto_nombre",
    "contacto_telefono",
    "contacto_telefono2",
    "contacto_correo",
  ]);

  const ETIQUETA_CAMPO = {
    descripcion_larga: "Descripción larga",
    motivo: "Motivo",
    urgencia: "Urgencia",
    forma_comunicacion: "Forma de comunicación",
    fecha_prevista: "Fecha prevista de nueva visita",
    solucion: "Solución",
    clase_codigo: "Código de clase",
    clase_nombre: "Clase",
    telefonos_avisos: "Teléfonos de avisos",
    correo_avisos: "Correo de avisos",
    propietario: "Propietario",
    reclama_nombre: "Persona que reclama",
    reclama_telefono: "Teléfono de quien reclama",
    reclama_telefono2: "Otro teléfono de quien reclama",
    reclama_correo: "Correo de quien reclama",
    contacto_nombre: "Persona de contacto",
    contacto_telefono: "Teléfono de contacto",
    contacto_telefono2: "Otro teléfono de contacto",
    contacto_correo: "Correo de contacto",
  };

  /** Los campos de la `ficha` que mira cada filtro (`design.md` §3). */
  const CAMPOS_PERSONA = ["propietario", "reclama_nombre", "contacto_nombre"];
  const CAMPOS_TELEFONO = [
    "telefonos_avisos",
    "reclama_telefono",
    "reclama_telefono2",
    "contacto_telefono",
    "contacto_telefono2",
  ];
  const CAMPOS_CORREO = ["correo_avisos", "reclama_correo", "contacto_correo"];

  /** «Ya en Sigrid» se pinta de 100 en 100 (R54). */
  const TAMANO_PAGINA = 100;

  /** Con más de estos `coincide`, la tarjeta dice «y N más» (R56). */
  const COINCIDE_VISIBLES = 3;

  const PREFIJO_ERROR = "No se han podido mirar las reclamaciones ni los conflictos de Sigrid";

  /** R51 · el texto de cada `codigo` de error de F-065 R23. */
  const TEXTO_ERROR = {
    peticion_invalida: PREFIJO_ERROR + ": la petición no es válida, es un error de la página. Recarga la página.",
    bandeja_demasiado_grande: PREFIJO_ERROR + ": la obra pasa del tope de la bandeja.",
    reclamaciones_sin_verificar:
      PREFIJO_ERROR +
      ": Sigrid ha devuelto demasiadas reclamaciones de la obra, o cortadas, y no se puede saber qué hay. Avisa a sistemas.",
    obra_ambigua:
      PREFIJO_ERROR + ": hay más de una obra con ese código en Sigrid, y lo tiene que mirar una persona.",
  };
  const TEXTO_ERROR_503 =
    PREFIJO_ERROR + ": Sigrid o la base de datos no está disponible ahora. Vuelve a mirar más tarde.";
  const TEXTO_SIN_RESPUESTA =
    PREFIJO_ERROR + " (sin conexión o tardó demasiado). «Volver a mirar Sigrid» es inocuo: solo lee.";
  const TEXTO_ERROR_GENERICO = PREFIJO_ERROR + ".";

  const TEXTO_LEYENDO = "Leyendo Sigrid…";
  const TEXTO_SIN_LEER = "Sigrid aún no se ha mirado.";

  const NOTA_NO_CARGADA =
    "Esta incidencia no está entre las cargadas: filtra la bandeja o pulsa «Ver más» para llegar a ella.";

  /** R54 · el estado legible; uno desconocido, tal cual; sin estado, nada. */
  function etiquetaEstadoSigrid(codigo) {
    if (codigo === null || codigo === undefined || codigo === "") {
      return "";
    }
    return propio(ETIQUETA_ESTADO, codigo) ? ETIQUETA_ESTADO[codigo] : String(codigo);
  }

  /** «mayo de 2026» de «2026-05-14»; sin fecha válida, nada. */
  function mesDeFecha(fecha) {
    const partes = typeof fecha === "string" ? /^(\d{4})-(\d{2})/.exec(fecha) : null;
    if (!partes) {
      return "";
    }
    const mes = Number(partes[2]);
    return mes >= 1 && mes <= 12 ? MESES[mes - 1] + " de " + partes[1] : "";
  }

  function textoCriterio(criterio) {
    const textos = VolcadoModulo.TEXTO_CRITERIO;
    return propio(textos, criterio) ? textos[criterio] : String(criterio);
  }

  // --- Presentar la respuesta (R53, R54) --------------------------------------------------------

  /** La ficha con **solo** los campos de R33 (nada más se guarda en memoria). */
  function copiarFicha(ficha) {
    const copia = {};
    CAMPOS_DE_LA_FICHA.forEach(function (campo) {
      copia[campo] = esObjeto(ficha) && propio(ficha, campo) ? valor(ficha[campo]) : null;
    });
    return copia;
  }

  function copiarHallazgo(h) {
    return {
      tipo: valor(h.tipo),
      severidad: valor(h.severidad),
      incidencia_id: valor(h.incidencia_id),
      sigrid_cod: valor(h.sigrid_cod),
      sigrid_cods: Array.isArray(h.sigrid_cods) ? h.sigrid_cods.slice() : [],
      guardado_cod: valor(h.guardado_cod),
      criterios: Array.isArray(h.criterios) ? h.criterios.slice() : [],
      parecido: valor(h.parecido),
    };
  }

  /** Los códigos de reclamación que nombra un hallazgo (`sigrid_cod` y `sigrid_cods`). */
  function codsDelHallazgo(h) {
    const cods = h.sigrid_cods.slice();
    if (typeof h.sigrid_cod === "string" && cods.indexOf(h.sigrid_cod) === -1) {
      cods.unshift(h.sigrid_cod);
    }
    return cods;
  }

  function presentarReclamacion(r, catalogo, nombradas) {
    const unidad = valor(r.unidad_codigo);
    const incidenciaId = valor(r.incidencia_id);
    return {
      cod: r.cod,
      estado: valor(r.estado),
      estadoTexto: etiquetaEstadoSigrid(r.estado),
      fecha: valor(r.fecha),
      unidad_codigo: unidad,
      unidadNombre: unidad ? VolcadoModulo.nombreDeUnidad(catalogo, unidad) : "",
      ubicacion: valor(r.ubicacion),
      oficio_codigo: valor(r.oficio_codigo),
      oficio_nombre: valor(r.oficio_nombre),
      tipo_codigo: valor(r.tipo_codigo),
      tipo_nombre: valor(r.tipo_nombre),
      tipoTexto: r.tipo_nombre || r.tipo_codigo || "",
      descripcion: valor(r.descripcion),
      incidencia_id: incidenciaId,
      volcadaDesdePortal: Boolean(incidenciaId),
      conHallazgo: propio(nombradas, r.cod),
      ficha: copiarFicha(r.ficha),
    };
  }

  function incidenciasConSeveridad(hallazgos, conflicto) {
    const ids = {};
    hallazgos.forEach(function (h) {
      if (h.incidencia_id !== null && esConflicto(h) === conflicto) {
        ids[h.incidencia_id] = true;
      }
    });
    return Object.keys(ids).length;
  }

  /**
   * R53, R54 · con `respuesta` el 200 de `GET /api/revision/sigrid` y
   * `catalogo` el de `GET /api/revision`: las reclamaciones en el orden de la
   * respuesta, listas para pintar y filtrar; los hallazgos tal cual (copiados);
   * las incidencias; un índice por código; y las cuentas del `resumen` (sin
   * él, contadas de la lista). No muta la respuesta.
   */
  function presentarSigrid(respuesta, catalogo) {
    const datos = esObjeto(respuesta) ? respuesta : {};
    const hallazgos = (Array.isArray(datos.hallazgos) ? datos.hallazgos : []).filter(esObjeto).map(copiarHallazgo);
    const nombradas = {};
    hallazgos.forEach(function (h) {
      codsDelHallazgo(h).forEach(function (cod) {
        nombradas[cod] = true;
      });
    });
    const reclamaciones = (Array.isArray(datos.reclamaciones) ? datos.reclamaciones : [])
      .filter(function (r) {
        return esObjeto(r) && typeof r.cod === "string";
      })
      .map(function (r) {
        return presentarReclamacion(r, catalogo, nombradas);
      });
    const porCod = {};
    reclamaciones.forEach(function (r) {
      porCod[r.cod] = r;
    });
    const incidencias = {};
    if (esObjeto(datos.incidencias)) {
      Object.keys(datos.incidencias).forEach(function (id) {
        incidencias[id] = Object.assign({}, datos.incidencias[id]);
      });
    }

    const resumen = esObjeto(datos.resumen) ? datos.resumen : {};
    const contados = {};
    Object.keys(ETIQUETA_ESTADO).forEach(function (estado) {
      contados[estado] = 0;
    });
    let desconocidos = 0;
    reclamaciones.forEach(function (r) {
      if (propio(contados, r.estado)) {
        contados[r.estado] += 1;
      } else {
        desconocidos += 1;
      }
    });
    const emparejadas = reclamaciones.filter(function (r) {
      return r.volcadaDesdePortal;
    }).length;

    return {
      obra: valor(datos.obra),
      leidoAt: valor(datos.leido_at_utc),
      reclamaciones: reclamaciones,
      hallazgos: hallazgos,
      incidencias: incidencias,
      porCod: porCod,
      cuentas: {
        reclamaciones: numero(resumen.reclamaciones, reclamaciones.length),
        porEstado: esObjeto(resumen.por_estado) ? Object.assign({}, resumen.por_estado) : contados,
        emparejadas: numero(resumen.emparejadas, emparejadas),
        conConflicto: numero(resumen.incidencias_con_conflicto, incidenciasConSeveridad(hallazgos, true)),
        conAviso: numero(resumen.incidencias_con_aviso, incidenciasConSeveridad(hallazgos, false)),
        estadosDesconocidos: numero(resumen.estados_desconocidos, desconocidos),
      },
    };
  }

  // --- Los filtros (R55) ------------------------------------------------------------------------

  /** Los filtros de «Ya en Sigrid» sin nada puesto: un objeto nuevo cada vez. */
  function filtrosVacios() {
    return {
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
    };
  }

  function algunoContiene(valores, buscado) {
    return valores.some(function (v) {
      return plegar(v).indexOf(buscado) !== -1;
    });
  }

  function deLaFicha(ficha, campos) {
    return campos.map(function (campo) {
      return esObjeto(ficha) ? ficha[campo] : null;
    });
  }

  /**
   * R55 · las reclamaciones presentadas que pasan **todos** los filtros, en su
   * orden, sobre los campos de `design.md` §3. Persona, correo y texto se
   * comparan plegados; el teléfono, solo por sus cifras (un filtro sin cifras
   * no filtra); las fechas, con los bordes dentro y sin fecha fuera. Una lista
   * nueva: no muta ni la lista ni los filtros.
   */
  function filtrarReclamaciones(lista, filtros) {
    const f = Object.assign(filtrosVacios(), esObjeto(filtros) ? filtros : {});
    const estados = Array.isArray(f.estados) ? f.estados : [];
    const persona = plegar(f.persona);
    const telefono = soloCifras(f.telefono);
    const correo = plegar(f.correo);
    const texto = plegar(f.texto);
    return (Array.isArray(lista) ? lista : []).filter(function (r) {
      const ficha = r.ficha;
      if (estados.length && estados.indexOf(r.estado) === -1) {
        return false;
      }
      if (f.fechaDesde && !(r.fecha && r.fecha >= f.fechaDesde)) {
        return false;
      }
      if (f.fechaHasta && !(r.fecha && r.fecha <= f.fechaHasta)) {
        return false;
      }
      if (f.unidad && r.unidad_codigo !== f.unidad) {
        return false;
      }
      if (f.oficio && r.oficio_codigo !== f.oficio) {
        return false;
      }
      if (f.tipo && r.tipo_codigo !== f.tipo) {
        return false;
      }
      if (persona && !algunoContiene(deLaFicha(ficha, CAMPOS_PERSONA), persona)) {
        return false;
      }
      if (
        telefono &&
        !deLaFicha(ficha, CAMPOS_TELEFONO).some(function (t) {
          return soloCifras(t).indexOf(telefono) !== -1;
        })
      ) {
        return false;
      }
      if (correo && !algunoContiene(deLaFicha(ficha, CAMPOS_CORREO), correo)) {
        return false;
      }
      if (texto) {
        const donde = [r.cod, r.ubicacion, r.descripcion].concat(
          deLaFicha(ficha, ["descripcion_larga", "motivo", "solucion"]),
        );
        if (!algunoContiene(donde, texto)) {
          return false;
        }
      }
      if (f.soloVolcadas && !r.volcadaDesdePortal) {
        return false;
      }
      if (f.soloConHallazgo && !r.conHallazgo) {
        return false;
      }
      return true;
    });
  }

  // --- Las líneas de hallazgo (R56) -------------------------------------------------------------

  /** Conflicto: lo que dice el hallazgo, y `ya_en_sigrid` y `varias_en_sigrid` siempre (F-065 R11, R13 bis). */
  function esConflicto(h) {
    return (
      Boolean(h) && (h.severidad === "conflicto" || h.tipo === "ya_en_sigrid" || h.tipo === "varias_en_sigrid")
    );
  }

  function textoDeCriterios(h) {
    const criterios = (Array.isArray(h.criterios) ? h.criterios : []).map(textoCriterio);
    if (!criterios.length) {
      return "";
    }
    const parecido = typeof h.parecido === "number" ? " (" + h.parecido + " %)" : "";
    return listaConY(criterios) + parecido;
  }

  /**
   * R56 · la línea de un hallazgo: `{tipo, severidad, texto}`. La severidad es
   * la del hallazgo; el estado y la fecha de la reclamación, solo si viene en
   * `reclamacionesPorCod` (el `porCod` de `presentarSigrid`): no se inventa
   * nada. Un tipo desconocido, tal cual.
   */
  function lineaDeHallazgo(hallazgo, reclamacionesPorCod) {
    const h = esObjeto(hallazgo) ? hallazgo : {};
    const cod = typeof h.sigrid_cod === "string" ? h.sigrid_cod : "";
    const r = propio(reclamacionesPorCod, cod) ? reclamacionesPorCod[cod] : null;
    const estado = r ? etiquetaEstadoSigrid(r.estado) : "";
    let texto;
    switch (h.tipo) {
      case "coincide":
        if (h.severidad === "conflicto") {
          const criterios = textoDeCriterios(h);
          texto = "Choca con " + cod + (estado ? " (" + estado + ")" : "") + (criterios ? ": " + criterios : "");
        } else {
          const datos = [estado, r ? mesDeFecha(r.fecha) : ""].filter(Boolean);
          texto = "Ya hubo una igual, cerrada: " + cod + (datos.length ? " (" + datos.join(", ") + ")" : "");
        }
        break;
      case "ya_en_sigrid":
        texto = "Sigrid ya tiene este parte: " + cod;
        break;
      case "varias_en_sigrid": {
        const cods = Array.isArray(h.sigrid_cods) && h.sigrid_cods.length ? h.sigrid_cods.slice() : [cod];
        texto = "Sigrid tiene este parte varias veces: " + listaConY(cods);
        break;
      }
      case "volcada_no_encontrada":
        texto = "Se volcó como " + (h.guardado_cod || "") + ", pero Sigrid no tiene ese parte";
        break;
      case "codigo_distinto":
        texto = "Se volcó como " + (h.guardado_cod || "") + ", pero en Sigrid su parte es " + cod;
        break;
      case "anulada_en_sigrid":
        texto = "Su parte " + cod + " está anulado en Sigrid (No procede)";
        break;
      case "referencia_desconocida":
        texto = cod + " lleva una referencia del portal que no es de ninguna incidencia de esta obra";
        break;
      default:
        texto = String(h.tipo) + (cod ? ": " + cod : "");
    }
    return { tipo: valor(h.tipo), severidad: valor(h.severidad), texto: texto };
  }

  /** Los hallazgos de una incidencia, en el orden de la respuesta; `null` sin presentar (Sigrid sin leer). */
  function hallazgosDeIncidencia(presentado, incidenciaId) {
    if (!presentado || !Array.isArray(presentado.hallazgos)) {
      return null;
    }
    return presentado.hallazgos.filter(function (h) {
      return incidenciaId !== null && incidenciaId !== undefined && h.incidencia_id === incidenciaId;
    });
  }

  /**
   * R56 · las líneas de la tarjeta de una incidencia, en el orden de la
   * respuesta **sin reordenar** (R21 de F-065): los tres primeros `coincide`
   * y, si hay más (`coincidencias_total`, o los que han llegado), «y N más».
   */
  function lineasDeIncidencia(presentado, incidenciaId) {
    const propios = hallazgosDeIncidencia(presentado, incidenciaId);
    if (!propios) {
      return [];
    }
    let coincide = 0;
    const lineas = [];
    propios.forEach(function (h) {
      if (h.tipo === "coincide") {
        coincide += 1;
        if (coincide > COINCIDE_VISIBLES) {
          return;
        }
      }
      lineas.push(lineaDeHallazgo(h, presentado.porCod));
    });
    const info = propio(presentado.incidencias, incidenciaId) ? presentado.incidencias[incidenciaId] : null;
    const total = Math.max(numero(info && info.coincidencias_total, coincide), coincide);
    if (total > COINCIDE_VISIBLES) {
      lineas.push({ tipo: "y_mas", severidad: null, texto: "y " + (total - COINCIDE_VISIBLES) + " más" });
    }
    return lineas;
  }

  // --- El panel (R51) ---------------------------------------------------------------------------

  /**
   * R51 · lo que dice el panel: `estado` es `sin_leer`, `leyendo`, `leido` o
   * `error`; con error, un texto por caso de F-065 R23 (el `codigo`, luego el
   * 503, luego sin respuesta) y, si no, el genérico. Nunca repite el mensaje
   * del servicio.
   */
  function textoDelPanel(estado, error) {
    if (estado === "leyendo") {
      return TEXTO_LEYENDO;
    }
    if (estado === "sin_leer") {
      return TEXTO_SIN_LEER;
    }
    if (estado !== "error") {
      return "";
    }
    const e = error || {};
    if (propio(TEXTO_ERROR, e.codigo)) {
      return TEXTO_ERROR[e.codigo];
    }
    if (e.http === 503) {
      return TEXTO_ERROR_503;
    }
    if (e.http === null && e.tipo === "transitorio") {
      return TEXTO_SIN_RESPUESTA;
    }
    return TEXTO_ERROR_GENERICO;
  }

  /**
   * R50, R64 · lee Sigrid **una vez** con `api.revisionSigrid(obra)`, sin
   * reintento: `{estado: "leido", presentado, error: null}` o
   * `{estado: "error", presentado: null, error}` con el error tal cual.
   */
  async function leerSigrid(api, obra, catalogo) {
    try {
      const datos = await api.revisionSigrid(obra);
      return { estado: "leido", presentado: presentarSigrid(datos, catalogo), error: null };
    } catch (error) {
      return { estado: "error", presentado: null, error: error };
    }
  }

  // --- La doble confirmación (R58) --------------------------------------------------------------

  /** Lo que guarda el primer clic: la incidencia, la fila abierta y la vista. */
  function armarPendiente(incidenciaId, donde) {
    const d = donde || {};
    return {
      incidencia_id: incidenciaId,
      fila: d.fila === undefined ? null : d.fila,
      vista: d.vista === undefined ? null : d.vista,
    };
  }

  /**
   * R58 · ¿este clic en «Aprobar» NO debe mandar nada? Solo si la incidencia
   * tiene algún hallazgo de conflicto y no es el segundo clic sobre la misma
   * incidencia, en la misma fila y la misma vista que el primero (`donde` es
   * `{fila, vista}` de ahora). Sin hallazgos que mirar (Sigrid sin leer o con
   * error: `null`), nunca: «Aprobar» funciona como en F-038.
   */
  function necesitaSegundoClic(incidenciaId, hallazgosDeLaFila, pendiente, donde) {
    if (!Array.isArray(hallazgosDeLaFila)) {
      return false;
    }
    const conConflicto = hallazgosDeLaFila.some(function (h) {
      return Boolean(h) && h.incidencia_id === incidenciaId && esConflicto(h);
    });
    if (!conConflicto) {
      return false;
    }
    const mismo =
      Boolean(pendiente) &&
      Boolean(donde) &&
      pendiente.incidencia_id === incidenciaId &&
      pendiente.fila === donde.fila &&
      pendiente.vista === donde.vista;
    return !mismo;
  }

  // --- «Ya en Sigrid» y «Conflictos» (R54, R57) -------------------------------------------------

  /** R54 · las `n` primeras páginas de 100 (al menos una), y cuántas quedan. No muta la lista. */
  function paginaDeSigrid(lista, n) {
    const todas = Array.isArray(lista) ? lista : [];
    const paginas = Number.isInteger(n) && n >= 1 ? n : 1;
    const visibles = todas.slice(0, paginas * TAMANO_PAGINA);
    return { visibles: visibles, hayMas: todas.length > visibles.length, restantes: todas.length - visibles.length };
  }

  /**
   * R57 · los pares incidencia ↔ reclamación de «Conflictos»: los hallazgos
   * con incidencia (nunca `referencia_desconocida`), de `severidad`
   * (`conflicto` por omisión, `aviso` o `todos`), en el orden de la respuesta.
   * «Ir a la incidencia» solo si está en `cargadas` (los `incidencia_id` de la
   * lista); si no, la nota de cómo llegar.
   */
  function paresDeConflicto(presentado, cargadas, severidad) {
    if (!presentado || !Array.isArray(presentado.hallazgos)) {
      return [];
    }
    const cual = severidad === "aviso" || severidad === "todos" ? severidad : "conflicto";
    const ids = Array.isArray(cargadas) ? cargadas : [];
    return presentado.hallazgos
      .filter(function (h) {
        if (h.incidencia_id === null || h.incidencia_id === undefined || h.tipo === "referencia_desconocida") {
          return false;
        }
        return cual === "todos" || (cual === "conflicto") === esConflicto(h);
      })
      .map(function (h) {
        const reclamaciones = codsDelHallazgo(h)
          .filter(function (cod) {
            return propio(presentado.porCod, cod);
          })
          .map(function (cod) {
            return presentado.porCod[cod];
          });
        const cargada = ids.indexOf(h.incidencia_id) !== -1;
        return {
          tipo: h.tipo,
          severidad: h.severidad,
          incidencia_id: h.incidencia_id,
          incidencia: propio(presentado.incidencias, h.incidencia_id) ? presentado.incidencias[h.incidencia_id] : null,
          reclamaciones: reclamaciones,
          linea: lineaDeHallazgo(h, presentado.porCod),
          cargada: cargada,
          nota: cargada ? "" : NOTA_NO_CARGADA,
        };
      });
  }

  // --- La ficha (R60) ---------------------------------------------------------------------------

  function tieneValor(v) {
    if (v === null || v === undefined) {
      return false;
    }
    return !(typeof v === "string" && v.trim() === "");
  }

  /**
   * R60 · los campos de la ficha **con valor** (`null` y texto en blanco
   * fuera), en el orden de R33, con su etiqueta. Solo los de R33; no pide nada.
   */
  function camposDeFicha(ficha) {
    if (!esObjeto(ficha)) {
      return [];
    }
    return CAMPOS_DE_LA_FICHA.filter(function (campo) {
      return propio(ficha, campo) && tieneValor(ficha[campo]);
    }).map(function (campo) {
      return { campo: campo, etiqueta: ETIQUETA_CAMPO[campo], valor: ficha[campo] };
    });
  }

  // --- El panel en el componente (R50-R61, Bloque B2) ---------------------------------------------

  const VISTAS = ["bandeja", "sigrid", "conflictos"];
  const SEVERIDADES = ["conflicto", "aviso", "todos"];

  const TEXTO_PUEDEN_HABER_CAMBIADO =
    "Los conflictos pueden haber cambiado desde que se miró Sigrid. «Volver a mirar Sigrid» los actualiza.";
  const TEXTO_TARJETA_SIN_MIRAR = "No se han podido mirar los conflictos con Sigrid: «Aprobar» funciona como siempre.";
  // C-B2-1 · R58 también mientras se lee: en frío la lectura pasa de 35 s y quien
  // apruebe en ese rato tiene que saber que se salta la comprobación.
  const TEXTO_TARJETA_LEYENDO =
    "Leyendo Sigrid…: todavía no se han podido mirar los conflictos; «Aprobar» funciona como siempre.";
  const TEXTO_APROBAR = "Aprobar";
  const TEXTO_APROBAR_A_PESAR = "Aprobar a pesar del conflicto";

  /** El estado del panel de una obra: todo vacío (R61: otra obra, nada de la anterior). */
  function estadoSigrid(obra) {
    return {
      obra: obra,
      estado: "sin_leer",
      error: null,
      presentado: null,
      leidoA: "",
      puedenHaberCambiado: false,
      vista: "bandeja",
      filtros: filtrosVacios(),
      paginas: 1,
      severidad: "conflicto",
      fichaAbierta: null,
      aprobarPendiente: null,
    };
  }

  /** «10:42» de un instante UTC, en hora de Madrid (la de `Revision.fechaDeMadrid`). */
  function horaDeLectura(iso) {
    const fecha = RevisionModulo && typeof RevisionModulo.fechaDeMadrid === "function" ? RevisionModulo.fechaDeMadrid(iso) : "";
    const partes = fecha.split(" ");
    return partes.length === 2 ? partes[1] : "";
  }

  /** Lo del error que el panel necesita para su texto; ni el mensaje ni el cuerpo del servicio. */
  function errorDelPanel(error) {
    const e = error || {};
    return {
      codigo: typeof e.codigo === "string" ? e.codigo : null,
      http: typeof e.http === "number" ? e.http : null,
      tipo: typeof e.tipo === "string" ? e.tipo : null,
    };
  }

  /** Las opciones de un filtro de código (unidad, oficio, tipo) sacadas de lo leído, sin repetir. */
  function opcionesDe(lista, campo, texto) {
    const vistas = {};
    const opciones = [];
    lista.forEach(function (r) {
      const codigo = r[campo];
      if (typeof codigo === "string" && codigo && !propio(vistas, codigo)) {
        vistas[codigo] = true;
        const nombre = texto(r);
        opciones.push({ codigo: codigo, texto: nombre && nombre !== codigo ? codigo + " · " + nombre : codigo });
      }
    });
    return opciones.sort(function (a, b) {
      return a.codigo < b.codigo ? -1 : a.codigo > b.codigo ? 1 : 0;
    });
  }

  /**
   * Mezcla el panel en el componente `app` (`appRevision`, con el de volcado
   * ya compuesto): el estado bajo **una** clave, `sigrid` (R61), y sus métodos,
   * para que `this` sea el proxy de Alpine. `js/revision.js` solo lo avisa en
   * dos sitios (`sigridAlCargar`, `sigridAntesDeAprobar`, `design.md` §1).
   *
   * Además envuelve, sin cambiar lo que hacen, cuatro métodos que ya existen:
   * `abrirDetalle` y `cerrarDetalle` (otra fila o cerrar el detalle anulan el
   * primer clic, R58), `actuar` (una acción aceptada marca R59) y
   * `volcadoReleer` de F-040 (tras un volcado o un ensayo con `idempotente`,
   * la misma marca, R-1 (a)). «Registrar» no pasa por ninguno.
   *
   * En el cierre solo hay dos contadores (las cargas y las lecturas), para
   * saber si una respuesta es todavía la que se espera; ningún dato.
   */
  function conPanel(app, dependencias) {
    const api = dependencias.api;
    let lecturas = 0;
    let cargas = 0;

    const abrirDetalleOriginal = app.abrirDetalle;
    const cerrarDetalleOriginal = app.cerrarDetalle;
    const actuarOriginal = app.actuar;
    const volcadoReleerOriginal = app.volcadoReleer;

    const metodos = {
      sigrid: estadoSigrid(""),

      /**
       * R50, R52 · el enganche de `cargar()`, sin `await` y antes de pedir la
       * bandeja. Toda carga anula el primer clic de «Aprobar» (C-B1-1); solo
       * otra obra vacía el panel y lee Sigrid. Nunca lanza.
       */
      async sigridAlCargar(obra) {
        cargas += 1;
        const nueva = String(obra || "").trim();
        this.sigrid.aprobarPendiente = null;
        if (!nueva || nueva === this.sigrid.obra) {
          return;
        }
        this.sigrid = estadoSigrid(nueva);
        await this.sigridLeer();
      },

      /** R50, R64 · una lectura con `api.revisionSigrid`, sin reintento; una respuesta que ya no toca, se tira. */
      async sigridLeer() {
        lecturas += 1;
        const mia = lecturas;
        const obra = this.sigrid.obra;
        this.sigrid.estado = "leyendo";
        this.sigrid.error = null;
        this.sigrid.puedenHaberCambiado = false;
        this.sigrid.aprobarPendiente = null;
        const leido = await leerSigrid(api, obra, this.catalogo);
        if (mia !== lecturas || this.sigrid.obra !== obra) {
          return;
        }
        this.sigrid.presentado = leido.presentado;
        this.sigrid.error = leido.error ? errorDelPanel(leido.error) : null;
        this.sigrid.leidoA = leido.presentado ? horaDeLectura(leido.presentado.leidoAt) : "";
        this.sigrid.aprobarPendiente = null;
        this.sigrid.estado = leido.estado;
      },

      /** R51, R52 · «Volver a mirar Sigrid»: el reintento, siempre de una persona. */
      async sigridReleer() {
        if (!this.sigrid.obra || this.sigrid.estado === "leyendo") {
          return;
        }
        await this.sigridLeer();
      },

      sigridTextoPanel() {
        return textoDelPanel(this.sigrid.estado, this.sigrid.error);
      },

      /** R53 · las líneas del panel con Sigrid leído; sin leer, ninguna. */
      sigridResumen() {
        const p = this.sigrid.estado === "leido" ? this.sigrid.presentado : null;
        if (!p) {
          return [];
        }
        const c = p.cuentas;
        const estados = Object.keys(c.porEstado || {})
          .filter(function (estado) {
            return c.porEstado[estado] > 0;
          })
          .map(function (estado) {
            return estado + " " + c.porEstado[estado];
          });
        return [
          c.reclamaciones + " reclamaciones de la obra en Sigrid" + (estados.length ? " (" + estados.join(" · ") + ")" : ""),
          c.conConflicto + " incidencias de la bandeja chocan con Sigrid · " + c.conAviso + " con avisos",
          this.sigrid.leidoA ? "Leído a las " + this.sigrid.leidoA : "Leído",
        ];
      },

      /** R59 · la marca, sin releer. */
      sigridAvisoCambio() {
        return this.sigrid.puedenHaberCambiado ? TEXTO_PUEDEN_HABER_CAMBIADO : "";
      },

      /** R53 · cambiar de vista; el primer clic de «Aprobar» se anula (R58). */
      sigridVer(vista) {
        if (VISTAS.indexOf(vista) === -1) {
          return;
        }
        if (vista !== this.sigrid.vista) {
          this.sigrid.aprobarPendiente = null;
        }
        this.sigrid.vista = vista;
      },

      /** R53 · «Bandeja», «Ya en Sigrid (N)», «Conflictos (N)», con N de la respuesta. */
      sigridTextoVista(vista) {
        const p = this.sigrid.estado === "leido" ? this.sigrid.presentado : null;
        if (vista === "sigrid") {
          return "Ya en Sigrid" + (p ? " (" + p.cuentas.reclamaciones + ")" : "");
        }
        if (vista === "conflictos") {
          return "Conflictos" + (p ? " (" + p.cuentas.conConflicto + ")" : "");
        }
        return "Bandeja";
      },

      sigridLeido() {
        return this.sigrid.estado === "leido" && Boolean(this.sigrid.presentado);
      },

      /** R55 · lo leído que pasa los filtros, en memoria. */
      sigridFiltradas() {
        const p = this.sigrid.presentado;
        return p ? filtrarReclamaciones(p.reclamaciones, this.sigrid.filtros) : [];
      },

      /** R54 · lo que se pinta: de 100 en 100. */
      sigridVisibles() {
        return paginaDeSigrid(this.sigridFiltradas(), this.sigrid.paginas).visibles;
      },

      sigridHayMas() {
        return paginaDeSigrid(this.sigridFiltradas(), this.sigrid.paginas).hayMas;
      },

      /** R55 · «N de M». */
      sigridNDeM() {
        const p = this.sigrid.presentado;
        return this.sigridFiltradas().length + " de " + (p ? p.reclamaciones.length : 0);
      },

      sigridVerMas() {
        this.sigrid.paginas += 1;
      },

      /** R55 · al cambiar un filtro, otra vez desde la primera página. */
      sigridAlFiltrar() {
        this.sigrid.paginas = 1;
      },

      sigridQuitarFiltros() {
        this.sigrid.filtros = filtrosVacios();
        this.sigrid.paginas = 1;
      },

      /** R55 · las opciones de los filtros de código, de lo leído. */
      sigridOpciones() {
        const p = this.sigrid.presentado;
        const lista = p ? p.reclamaciones : [];
        const catalogo = this.catalogo;
        return {
          estados: Object.keys(ETIQUETA_ESTADO).map(function (codigo) {
            return { codigo: codigo, texto: ETIQUETA_ESTADO[codigo] };
          }),
          unidades: opcionesDe(lista, "unidad_codigo", function (r) {
            return VolcadoModulo.nombreDeUnidad(catalogo, r.unidad_codigo);
          }),
          oficios: opcionesDe(lista, "oficio_codigo", function (r) {
            return r.oficio_nombre;
          }),
          tipos: opcionesDe(lista, "tipo_codigo", function (r) {
            return r.tipo_nombre;
          }),
        };
      },

      /** R54 · el nombre de la unidad con el catálogo de AHORA (Sigrid puede llegar antes que la bandeja). */
      sigridUnidad(r) {
        return r && r.unidad_codigo ? VolcadoModulo.nombreDeUnidad(this.catalogo, r.unidad_codigo) : "";
      },

      /** R57 · conflictos, avisos o todos. */
      sigridSeveridad(severidad) {
        if (SEVERIDADES.indexOf(severidad) !== -1) {
          this.sigrid.severidad = severidad;
        }
      },

      /** R57 · los pares de «Conflictos», con «Ir a la incidencia» solo si está cargada. */
      sigridPares() {
        const cargadas = (this.incidencias || []).map(function (i) {
          return i.incidencia_id;
        });
        return paresDeConflicto(this.sigrid.presentado, cargadas, this.sigrid.severidad).map(function (par) {
          return Object.assign({}, par, { conflicto: esConflicto(par) });
        });
      },

      /** R57 · «Ir a la incidencia»: a la bandeja, con su detalle abierto (solo lee su historial). */
      async sigridIrA(incidenciaId) {
        if (!this.filaDe(incidenciaId)) {
          return;
        }
        this.sigridVer("bandeja");
        await this.abrirDetalle(incidenciaId);
      },

      /** R60 · desplegar o plegar la ficha: lo que ya está en memoria, sin pedir nada. */
      sigridAbrirFicha(cod) {
        this.sigrid.fichaAbierta = this.sigrid.fichaAbierta === cod ? null : cod;
      },

      sigridFichaAbierta(cod) {
        return this.sigrid.fichaAbierta !== null && this.sigrid.fichaAbierta === cod;
      },

      sigridCamposFicha(r) {
        return camposDeFicha(r && r.ficha);
      },

      /** R56 · las líneas de una tarjeta; el estilo de conflicto sale de `esConflicto` (C-B1-2). */
      sigridLineas(incidenciaId) {
        if (this.sigrid.estado !== "leido") {
          return [];
        }
        return lineasDeIncidencia(this.sigrid.presentado, incidenciaId).map(function (linea) {
          return Object.assign({}, linea, { conflicto: esConflicto(linea) });
        });
      },

      /** R58 · lo que dice la tarjeta con Sigrid sin leer, leyendo o con error. */
      sigridNotaDeTarjeta() {
        if (this.sigrid.estado === "leido") {
          return "";
        }
        return this.sigrid.estado === "leyendo" ? TEXTO_TARJETA_LEYENDO : TEXTO_TARJETA_SIN_MIRAR;
      },

      /** Los hallazgos de la incidencia si Sigrid está leído; si no, `null` (nada que mirar). */
      sigridHallazgos(incidenciaId) {
        return this.sigrid.estado === "leido" ? hallazgosDeIncidencia(this.sigrid.presentado, incidenciaId) : null;
      },

      /**
       * R58 · el enganche de `aprobar()`: `true` deja pasar la acción (y
       * `actuar` compone el `cuerpoDeAccion` de siempre); `false` es el primer
       * clic sobre una incidencia con conflicto, que solo arma el pendiente.
       */
      sigridAntesDeAprobar(incidenciaId) {
        const donde = { fila: this.abierta, vista: this.sigrid.vista };
        if (necesitaSegundoClic(incidenciaId, this.sigridHallazgos(incidenciaId), this.sigrid.aprobarPendiente, donde)) {
          this.sigrid.aprobarPendiente = armarPendiente(incidenciaId, donde);
          return false;
        }
        this.sigrid.aprobarPendiente = null;
        return true;
      },

      /** R58 · ¿está armado el primer clic de esta incidencia, aquí y ahora? */
      sigridPendienteDe(incidenciaId) {
        const p = this.sigrid.aprobarPendiente;
        return (
          Boolean(p) && p.incidencia_id === incidenciaId && p.fila === this.abierta && p.vista === this.sigrid.vista
        );
      },

      sigridTextoAprobar(incidenciaId) {
        return this.sigridPendienteDe(incidenciaId) ? TEXTO_APROBAR_A_PESAR : TEXTO_APROBAR;
      },

      /** R58 · los conflictos que enseña el primer clic. */
      sigridConflictosPendientes(incidenciaId) {
        if (!this.sigridPendienteDe(incidenciaId)) {
          return [];
        }
        return this.sigridLineas(incidenciaId).filter(function (linea) {
          return linea.conflicto;
        });
      },

      /** R58 · abrir otra fila anula el primer clic. */
      async abrirDetalle(incidenciaId) {
        if (this.abierta !== incidenciaId) {
          this.sigrid.aprobarPendiente = null;
        }
        return abrirDetalleOriginal.call(this, incidenciaId);
      },

      /** R58 · cerrar el detalle anula el primer clic. */
      cerrarDetalle() {
        this.sigrid.aprobarPendiente = null;
        return cerrarDetalleOriginal.call(this);
      },

      /** R59 · una acción aceptada (la fila se sustituye sin recargar) marca el panel; no relee. */
      async actuar(incidenciaId, accion, extra) {
        const antes = this.filaDe(incidenciaId);
        const cargasAntes = cargas;
        await actuarOriginal.call(this, incidenciaId, accion, extra);
        const despues = this.filaDe(incidenciaId);
        if (antes && despues && despues !== antes && cargas === cargasAntes) {
          this.sigrid.puedenHaberCambiado = true;
        }
      },
    };

    if (typeof volcadoReleerOriginal === "function") {
      /** R59, R-1 (a) · tras un volcado o un ensayo con `idempotente`: la marca, sin releer Sigrid. */
      metodos.volcadoReleer = async function () {
        this.sigrid.puedenHaberCambiado = true;
        return volcadoReleerOriginal.call(this);
      };
    }

    Object.keys(metodos).forEach(function (clave) {
      app[clave] = metodos[clave];
    });
    return app;
  }

  const SigridBandeja = {
    CAMPOS_DE_LA_FICHA: CAMPOS_DE_LA_FICHA,
    TAMANO_PAGINA: TAMANO_PAGINA,
    plegar: plegar,
    soloCifras: soloCifras,
    etiquetaEstadoSigrid: etiquetaEstadoSigrid,
    presentarSigrid: presentarSigrid,
    filtrosVacios: filtrosVacios,
    filtrarReclamaciones: filtrarReclamaciones,
    esConflicto: esConflicto,
    lineaDeHallazgo: lineaDeHallazgo,
    hallazgosDeIncidencia: hallazgosDeIncidencia,
    lineasDeIncidencia: lineasDeIncidencia,
    textoDelPanel: textoDelPanel,
    leerSigrid: leerSigrid,
    armarPendiente: armarPendiente,
    necesitaSegundoClic: necesitaSegundoClic,
    paginaDeSigrid: paginaDeSigrid,
    paresDeConflicto: paresDeConflicto,
    camposDeFicha: camposDeFicha,
    estadoSigrid: estadoSigrid,
    conPanel: conPanel,
  };

  if (typeof window !== "undefined") {
    window.SigridBandeja = SigridBandeja;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = SigridBandeja;
  }
})();
