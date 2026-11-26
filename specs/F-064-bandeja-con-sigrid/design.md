<!-- specs/F-064-bandeja-con-sigrid/design.md -->
# F-064 · La bandeja enseña también las incidencias que ya están en Sigrid y los conflictos con lo importado — Diseño

> **Rigor: `critico`.** Disparador **3** de «Niveles de rigor» (`CHECKPOINTS.md`): la página recibe y enseña **datos
> personales** de clientes (la `ficha` de cada reclamación de `GET /api/revision/sigrid`, F-065 R33) y tiene que
> garantizar que no van a consola, almacenamiento, URL ni repositorio (R61, R62, R67).
>
> **La página** de la spec conjunta (Q-1, aprobada por el humano el 2026-10-21). El backend, sus criterios, el volumen,
> los datos personales y todas las decisiones (Q-1 a Q-10 y N-1 a N-3, **aprobadas por el humano el 2026-10-21**)
> están en **`specs/F-065-revision-sigrid-backend/design.md`**: no se repiten aquí. Este documento solo cubre
> `services/postventa-front`.
>
> **[C-1126] Conciliado con `dev` `7c9b89c` el 2026-11-26** (base fija de la rama; F-038, F-065, F-040 y F-072
> `done`). Lo corregido va marcado **[C-1126]**; las dos preguntas abiertas, en §7. Documentos: `docs/ARCHITECTURE.md`
> («La página de revisión (F-038)», «El panel de volcado (F-040)», «Las reclamaciones de Sigrid en la revisión
> (F-065)»), `docs/CONVENTIONS.md`, `specs/F-038-bandeja-revision/`, `specs/F-040-volcado-sigrid/`.

## 1 · Encaje

`bandeja.html` + `js/revision.js` (`appRevision`, F-038) + un módulo **nuevo**, `js/sigrid_bandeja.js`, con su test de
`node --test`. `cuerpoDeAccion` **no cambia** (la única pieza que compone la confirmación de una acción).

**[C-1126] El patrón lo fijó F-040.** La página tiene **un solo** `x-data="appRevision()"` (guardia R70 de F-035) y
el panel de volcado se mezcla en él con `Volcado.conPanel(app, {api})` (`js/volcado.js`: funciones puras arriba, el
panel abajo, su estado bajo **una** clave, `volcado`). F-064 hace lo mismo: `SigridBandeja.conPanel(app, {api})`,
con su estado bajo **una** clave, `sigrid` (lista, filtros, vista, ficha abierta, `aprobarPendiente`, estado del
panel, la marca de R59), y `appRevision()` compone los dos. `js/revision.js` (hoy **1.492** líneas, no 1.450) **no
llama a la ruta**: `test_f040_r56_nada_del_panel_sale_al_cargar` exige que no nombre `revisionSigrid`. Solo gana dos
enganches con el mismo estilo que `volcadoAlCargar` (`typeof this.x === "function"`, sin el módulo nada cambia):

- en `cargar()`, **antes** de `await api.revision(…)`, `this.sigridAlCargar(consulta.obra)` **sin `await`** (R50); el
  panel decide si lee: solo si la obra es otra que la del panel (R52), así que el filtro, la recarga tras un error de
  acción y `volcadoReleer()` de F-040, que pasan por `cargar()` con la misma obra, no releen;
- en `aprobar(id)`, `if (this.sigridAntesDeAprobar && !this.sigridAntesDeAprobar(id)) return;` antes de `actuar`
  (R58): el primer clic con conflicto solo arma el pendiente; el segundo pasa y `actuar` compone el cuerpo de siempre.

Los componentes de prueba de F-038 y F-040 (`Volcado.conPanel(Revision.crearAppRevision(…))`) no llevan el panel de
Sigrid: sus tests (`["identidad", "revision", "volcadoPanel"]` al cargar) no cambian.

## 2 · Cómo se ve (Q-7, aprobada el 2026-10-21)

```
┌ Resumen de la obra (F-038) ─────────────────────────────────────────────┐
├ Sigrid ─────────────────────────────────────────────────────────────────┤
│ 1.359 reclamaciones de la obra (SAT 40 · PTE 18 · TER 130 · CER 1.050…) │
│ 7 incidencias de la bandeja chocan con Sigrid · 12 con avisos           │
│ Leído a las 10:42 · [Volver a mirar Sigrid]  (o «Leyendo…», o el error) │
├ Volcado a Sigrid (F-040, sin cambios) ───────────────────────────────────┤
├ Ver: (•) Bandeja  ( ) Ya en Sigrid (1.359)  ( ) Conflictos (7) ─────────┤
│ Bandeja: las tarjetas de F-038, y en las que chocan:                    │
│   ⚠ Choca con RS26.09/0123 (Pendiente): misma unidad, oficio y …        │
│   · Ya hubo una igual, cerrada: RS26.03/0456 (Cerrada, mayo de 2026)    │
│   [Aprobar] → [Aprobar a pesar del conflicto]                           │
│ Ya en Sigrid: filtros (estado, fechas, unidad, oficio, tipo, persona,   │
│   teléfono, correo, texto, volcadas desde el portal, con hallazgo)      │
│   · «N de M» · lista de 100 en 100 · [Ficha] despliega lo que ya llegó  │
│ Conflictos: conflictos / avisos / todos · pares incidencia ↔ reclamación│
└─────────────────────────────────────────────────────────────────────────┘
```

- **[C-1126] Dónde va.** El panel de Sigrid, entre el «Resumen de la obra» y el panel «Volcado a Sigrid» de F-040,
  que no se mueve ni se oculta. El selector cambia solo el contenido de la sección «Incidencias»: «Bandeja» es la
  lista de F-038 tal cual. Los números del dibujo son de relleno (la 0677 tenía 1.359 reclamaciones el 2026-10-31).
- **Los filtros** (Q-2) se aplican en el navegador sobre las reclamaciones ya leídas (F-065 N-1: llegan todas en una
  respuesta); no piden nada. El texto, las personas y los correos se comparan plegados (sin tildes ni mayúsculas),
  como `plegar` del backend; los teléfonos, **solo por sus cifras**. Por omisión, todos los estados.
- **La ficha** (Q-6, N-3) **no se pide**: los datos personales llegan con cada reclamación (es lo que permite buscar
  por propietario o teléfono), y el botón solo despliega lo que ya está en memoria, con el aviso de datos personales.
- **El segundo clic** (Q-4): `sigrid.aprobarPendiente` guarda el `incidencia_id`, la fila abierta y la vista del
  primer clic; si al segundo no coinciden (otra fila, otra vista, recargar, cerrar el detalle), se anula. Así no hay
  que tocar `cerrarDetalle()` de F-038.

## 3 · Ficheros

| Ruta | Qué |
|---|---|
| **crear** `services/postventa-front/js/sigrid_bandeja.js` | Puro (R63): `presentarSigrid(respuesta, catalogo)`, `filtrarReclamaciones(lista, filtros)`, `filtrosVacios()`, `soloCifras(texto)`, `lineaDeHallazgo(hallazgo, reclamacionesPorCod)`, `etiquetaEstadoSigrid`, `textoDelPanel(estado, error)`, `necesitaSegundoClic(incidenciaId, hallazgosDeLaFila, pendiente)`, `paginaDeSigrid(lista, n)`, `paresDeConflicto(presentado, cargadas, severidad)`, `camposDeFicha(ficha)`. **[C-1126]** Y `conPanel(app, {api})` (§1), exportado como `window.SigridBandeja` y por `module.exports` |
| **crear** `services/postventa-front/tests_js/sigrid_bandeja.test.js` | R50–R61, R63, R67, con el componente de verdad compuesto con los dos paneles y un `api` doble |
| **crear** `services/postventa-front/tests/test_f064_front.py` | Guardas estáticas: el `<script>` del módulo (tras `js/volcado.js`), las vistas, ningún `x-html` (R66), R67; **[C-1126]** las de R62 y R65 reutilizan los ayudantes de `test_f038_front.py`/`test_f040_front.py` sobre `js/sigrid_bandeja.js` |
| modificar `js/api.js` | **Pendiente de R-2**: (a) nada; (b) `sigridDeLaBandeja(obra)` (R64) |
| modificar `js/revision.js` | **[C-1126]** Solo los dos enganches de §1 y, en `appRevision()`, componer `SigridBandeja.conPanel` sobre el de volcado |
| modificar `js/volcado.js` | **[C-1126]** Solo **exportar** `nombreDeUnidad` y los textos de criterio (`TEXTO_CRITERIO`), hoy internos, para que R54 y R56 no los copien; ningún cambio de conducta |
| modificar `bandeja.html` | El panel, el selector, las vistas, los filtros, la ficha y las líneas por tarjeta, todo con `x-text`; el `<script src="js/sigrid_bandeja.js">` tras el de `js/volcado.js` |
| modificar `tests_js/revision.test.js`, `tests_js/api.test.js` | R50–R52, R58, R59, R61; R64 según R-2 (con (b), la lista de «VEINTICUATRO» endpoints pasa a 25, con su enmienda) |
| modificar `tests/test_f040_front.py` | **[C-1126]** Solo para que sus guardas de rutas, consola y `@click` (R55, R56, R60) cubran también `js/sigrid_bandeja.js`; ninguna aserción de F-040 se relaja |
| modificar `README.md` del front, `docs/ARCHITECTURE.md` (sección de F-038 y la de F-065, que hoy dice «la página es F-064»), `docs/INTEGRACION.md` y su copia `azure-apps/postventa_incidencias.md` | R68 |

**[C-1126] Campos que mira cada filtro (R55)**, con los nombres de `CAMPOS_DE_LA_FICHA` de
`interface_adapters/api/sigrid_bandeja.py`: persona → `ficha.propietario`, `reclama_nombre`, `contacto_nombre`;
teléfono → `telefonos_avisos`, `reclama_telefono`, `reclama_telefono2`, `contacto_telefono`, `contacto_telefono2`;
correo → `correo_avisos`, `reclama_correo`, `contacto_correo`; texto → `cod`, `ubicacion`, `descripcion`,
`ficha.descripcion_larga`, `motivo`, `solucion`; unidad, oficio, tipo, estado y fecha → los campos de primer nivel de
F-065 R20. «Volcadas desde el portal» → `incidencia_id` no nulo; «con conflicto o aviso» → algún hallazgo cuyo
`sigrid_cod` o `sigrid_cods` la nombra.

**No se toca**: `importar.html`, `oficios.html`, `index.html`, `partes.html`, `js/portal.js` (`Portal.SECCIONES` y
`PAGINAS` no cambian), el backend, `cuerpoDeAccion`, la conducta de `js/volcado.js` (F-040) y sus tests salvo §3.

## 4 · Riesgos

- **Datos personales en pantalla** (decisión del humano, Q-6): la página no los guarda ni los manda a la consola y
  los pinta como texto. Llegan con la lista entera de la obra (N-3): el riesgo de que estén a la vista de todo
  `posventa-usuarios` está anotado en F-065 §12 y lo asume el humano. **[C-1126]** Ahora conviven en la misma página
  con el panel de volcado, que a propósito **no** guarda la `ficha`: las dos claves (`sigrid`, `volcado`) no se
  mezclan.
- **[C-1126] Volumen medido** (F-065 T-A11 a T-A17, 2026-10-31, 0677; `progress/history.md`): 1.359 reclamaciones, 1,3 MB, p50 0,67 s, máximo 4,7 s
  en frío. Filtrar y paginar en memoria es inmediato con ese tamaño; se pinta de 100 en 100. Ya no queda nada que
  medir antes de empezar (T-A0 de F-065 está hecho).
- **[C-1126] Dos lecturas de la misma ruta.** Cargar la obra lee Sigrid (R50) y «Registrar» vuelve a leerla (F-040
  R60): es lo aprobado (la sincronización antes de registrar es fresca, C-4 de F-040), cuesta una lectura más por
  registro y puede enseñar dos fotos de Sigrid de momentos distintos (R-1).
- **[C-1126] Arranque en frío de `sigrid-api`** (> 35 s; F-074 pendiente) y **listado lento** (F-073 pendiente): la
  lectura de Sigrid va en paralelo y no retrasa la lista, pero en frío puede dar 502 o tiempo agotado; el panel lo
  dice y «Volver a mirar Sigrid» es inocuo. Si reintenta solo o no, R-2.
- **Mutantes del segundo clic**: es la pieza que protege la aprobación; tiene su familia propia en la campaña (T6).

## 5 · Lo que no hace

No escribe nada nuevo (las acciones son las de F-038); no bloquea la aprobación (Q-4); no calcula conflictos (es
F-065); no guarda nada en el navegador; no toca el volcado (F-040) ni su sincronización, ni sustituye la guarda del
ensayo; no depende de F-070/F-063 (el código de obra sin el 0): el panel compara la obra que pide con la que pidió
antes, y si F-070 cambia la normalización, «677» y «0677» darían como mucho una lectura de más.

## 6 · Frontera

**¿Cruza la frontera del proyecto? No.** La página consume una ruta de este mismo proyecto
(`GET /api/revision/sigrid`, ya desplegada por F-065) y no añade rutas, tablas, variables, lecturas de `sigrid-api`
ni recursos compartidos. Lo único del ecosistema que cambia es el **estado** que cuenta el documento del proyecto: la
fila de F-065 en `docs/INTEGRACION.md` y su copia `azure-apps/postventa_incidencias.md` deja de decir «la página de
F-064, todavía no» (R68), con el protocolo de `CLAUDE.md`: `git pull --rebase`, solo ese documento, commit aparte,
push del humano y, ante un conflicto, parar.

## 7 · Decisiones

Ya decididas, en `specs/F-065-revision-sigrid-backend/design.md` §14: Q-1 a Q-10 y N-1 a N-3, **aprobadas por el
humano el 2026-10-21**. Las que afectan a esta página: Q-2 (filtros en pantalla, R55), Q-4 (segundo clic, R58), Q-6
(ficha con datos personales, R60–R62), Q-7 (vistas, R53–R57), Q-8 (no releer tras una acción, R59), N-1 (todas de una
vez, filtros en memoria) y N-3 (los datos personales en la lista: filtros por persona, teléfono y correo, R55; ficha
sin petición, R60).

Abiertas tras la conciliación del 2026-11-26 (el porqué de cada recomendación, en `progress/spec_F-064.md`):

| Decisión | Opciones | Recomendado | Decidido |
|---|---|---|---|
| R-1 · El panel de Sigrid tras un volcado de F-040 (escribe en Sigrid) o tras «Registrar» (otra lectura más fresca) | (a) marca «Los conflictos pueden haber cambiado» tras un volcado o un ensayo con `idempotente` (los que hacen `volcadoReleer`), como Q-8, sin releer; «Registrar» no lo toca; (b) relee solo tras un volcado; (c) toma la respuesta de «Registrar» y se refresca con ella | (a) | |
| R-2 · La función de `js/api.js` para la lectura de carga (R50, R64) | (a) reutilizar `revisionSigrid(obra)` de F-040, **sin** reintentos: «Volver a mirar Sigrid» es el reintento; R64 queda en «ninguna función ni ruta nueva»; (b) la aprobada: `sigridDeLaBandeja(obra)` con reintentos, sobre la misma ruta (dos funciones para una ruta; 25 endpoints) | (a) | |
