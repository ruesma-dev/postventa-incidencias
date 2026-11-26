<!-- progress/impl_F-064.md -->
# F-064 · Informe del implementer

Rigor `critico`. Worktree `postventa-f064`, rama `feature/F-064-bandeja-con-sigrid`, base fija `dev` `7c9b89c`.

## Bloque B1 (T1, T2) · 2026-11-26

### Hecho

Lo puro del panel de Sigrid de la bandeja, en `js/sigrid_bandeja.js`, con sus tests. `js/volcado.js` ahora exporta
`nombreDeUnidad` y `TEXTO_CRITERIO`, y su conducta no cambia. No he tocado `js/api.js`, `api.test.js`, `volcado.test.js`,
`revision.js` ni `bandeja.html`. Nada contra Sigrid ni producción, sin push, ningún `status` tocado.

| Commit | Tarea |
|---|---|
| `073cda9` | T1: los tests RED en `tests_js/sigrid_bandeja.test.js` (71 tests) y T1 `[x]` |
| `1f47041` | T2: `js/sigrid_bandeja.js`, la exportación en `js/volcado.js` y T2 `[x]` |

### Ficheros

- **crear** `services/postventa-front/tests_js/sigrid_bandeja.test.js`. Solo datos inventados: obra 9901, `RS99.…`,
  teléfonos `000 000 00N`, correos `@ejemplo.invalid`, personas «EJEMPLO».
- **crear** `services/postventa-front/js/sigrid_bandeja.js`. Puro, en LF, exportado como `window.SigridBandeja` y por
  `module.exports`. Sin `console`, sin almacenamiento y sin URL. `conPanel` llega en T4.
- **modificar** `services/postventa-front/js/volcado.js`. Dos claves más en el objeto exportado, y `TEXTO_CRITERIO` va con
  `Object.freeze` (los textos no cambian).
- **modificar** `specs/F-064-bandeja-con-sigrid/tasks.md`: T1 y T2 marcadas `[x]`.

### Funciones (las de `design.md` §3 más cuatro auxiliares)

`presentarSigrid`, `filtrosVacios`, `filtrarReclamaciones`, `soloCifras`, `etiquetaEstadoSigrid`, `lineaDeHallazgo`,
`textoDelPanel`, `necesitaSegundoClic`, `paginaDeSigrid`, `paresDeConflicto` y `camposDeFicha`. Además:

- `lineasDeIncidencia(presentado, id)`: las líneas de una tarjeta, con los 3 primeros `coincide` sin reordenar y «y N más».
- `hallazgosDeIncidencia(presentado, id)`: devuelve `null` si Sigrid no se ha leído, que es lo que recibe `necesitaSegundoClic`.
- `armarPendiente(id, {fila, vista})`: el pendiente del primer clic.
- `leerSigrid(api, obra, catalogo)`: hace **una** llamada a `api.revisionSigrid` y devuelve `{estado, presentado, error}`
  sin reintentar (R64). Así T1 puede probar la lectura sin el componente.
- `CAMPOS_DE_LA_FICHA`, una lista congelada. Un test la compara con la tupla del backend
  (`interface_adapters/api/sigrid_bandeja.py`), que lee del disco.

### Decisiones de diseño (para la review)

1. **`necesitaSegundoClic` lleva un 4.º parámetro, `donde = {fila, vista}`.** La firma del diseño,
   `(incidenciaId, hallazgosDeLaFila, pendiente)`, no permite saber si el segundo clic se da en otra fila o en otra vista,
   y eso lo exige R58 y lo pide T1. Devuelve `true` cuando el clic **no** debe mandar nada.
2. **Qué es conflicto.** Lo que diga `severidad` del hallazgo. Además, `ya_en_sigrid` y `varias_en_sigrid` cuentan siempre
   como conflicto, aunque llegaran como aviso (F-065 R11, R13 bis), porque es la pieza que protege la aprobación. La misma
   regla (`esConflicto`) sirve para el filtro de «Conflictos».
3. **Línea de un `coincide` aviso.** Sigue al pie de la letra el ejemplo de R56: «Ya hubo una igual, cerrada: COD (Estado,
   mes de año)», **sin** criterios. Los criterios solo salen en la línea de conflicto («Choca con…»). Si se quieren también
   en la de aviso, es un cambio de una línea.
4. **Textos de los demás tipos de hallazgo.** R56 no los da literales, así que los he propuesto yo:
   - `varias_en_sigrid`: «Sigrid tiene este parte varias veces: A, B y C».
   - `volcada_no_encontrada`: «Se volcó como G, pero Sigrid no tiene ese parte».
   - `codigo_distinto`: «Se volcó como G, pero en Sigrid su parte es C».
   - `anulada_en_sigrid`: «Su parte C está anulado en Sigrid (No procede)».
   - `referencia_desconocida`: «C lleva una referencia del portal que no es de ninguna incidencia de esta obra».
   - Un tipo desconocido: «tipo: C».
5. **`textoDelPanel`.** Comprueba en este orden: primero el `codigo` conocido (400 y los tres 409), luego `http === 503`
   con cualquier código, y luego la falta de respuesta (`http === null` y `tipo === "transitorio"`, como `ErrorApi` de
   transporte). Cualquier otro caso (502, códigos desconocidos, errores sin forma) da el texto genérico. Nunca repite el
   mensaje del servicio. `sin_leer` dice «Sigrid aún no se ha mirado.» y `leido` devuelve `""`, porque el resumen de
   «Leído a las…» es del panel (T4).
6. **Conteos.** Salen del `resumen` de la respuesta («N de la respuesta», R53). Sin `resumen`, se cuentan en la lista.
   «Conflictos (N)» será `cuentas.conConflicto` (`incidencias_con_conflicto`), como en el dibujo de `design.md` §2.
7. **Filtros.** Un teléfono sin cifras no filtra. Con un filtro de fecha puesto, una reclamación sin fecha queda fuera.
   Unidad, oficio y tipo se comparan por código exacto. Persona, correo y texto se comparan plegados, como `plegar` del
   backend (NFKD, minúsculas, blancos colapsados), y basta con que el valor contenga lo buscado.
8. **Memoria (R61).** `presentarSigrid` guarda de cada `ficha` solo los 19 campos de R33. Si llegara algo más, no se
   queda en memoria.

### Traza de la fase RED (T1)

Comando, desde `services/postventa-front`, con solo el test nuevo (sin módulo): `node --test "tests_js/*.test.js"`

```
Error: Cannot find module '../js/sigrid_bandeja.js'
Require stack:
- C:\Users\pgris\PycharmProjects\postventa-f064\services\postventa-front\tests_js\sigrid_bandeja.test.js
    at Object.<anonymous> (...\tests_js\sigrid_bandeja.test.js:31:23)
  code: 'MODULE_NOT_FOUND',
ℹ pass 1144
ℹ fail 1
✖ tests_js\sigrid_bandeja.test.js (361.1843ms)
```

Para ver fallar cada test por su razón, lo lancé también contra un módulo vacío **temporal**, que nunca entró en git
(`module.exports = { CAMPOS_DE_LA_FICHA: [] }`): `node --test tests_js/sigrid_bandeja.test.js`

```
✖ f064 R54: js/volcado.js exporta nombreDeUnidad con su conducta de siempre
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:   (undefined !== 'function')
✖ f064 R56: js/volcado.js exporta TEXTO_CRITERIO con los dos textos del panel de volcado
✖ f064 R53: presentarSigrid da los conteos de la respuesta
  … (69 en rojo en total)
ℹ pass 2
ℹ fail 69
```

Razones agrupadas: `SigridBandeja.presentarSigrid is not a function` ×44, `textoDelPanel` ×6, `necesitaSegundoClic` ×3,
`leerSigrid` ×2, `camposDeFicha` ×2, `armarPendiente` ×2, una vez cada una de las demás, y 4 aserciones (las dos
exportaciones de `volcado.js` y la tupla de R33 frente al backend). Los 2 tests que pasan en RED son **guardas** que ya se
cumplían: `js/api.js` no gana función (R-2 (a)) y R67, solo correos del dominio reservado.

### Resultado real tras T2

- `node --test tests_js/sigrid_bandeja.test.js`: **71 pass, 0 fail**.
- `node --test "tests_js/*.test.js"` (la verificación de T1/T2 en `tasks.md`): **1215 tests, 1215 pass, 0 fail**,
  11,9 s. `volcado.test.js` y `api.test.js` pasan sin tocarlos.
- `bash harness/init.sh`: ver «Salida de `init.sh`» más abajo.

### Dudas y avisos

- **El comando del encargo, `node --test services/postventa-front/tests_js` (la carpeta), no funciona en Node v24.14.1.**
  Toma la ruta como un módulo y falla con `Cannot find module '…\tests_js'`. Falla igual sin mis cambios, así que no lo
  causa este bloque. La forma con comodín de `tasks.md` sí funciona, y es la que he usado.
- `tasks.md` dice que el implementer no ejecuta `init.sh` (P-4), y el encargo del líder pide ejecutarlo. He seguido el
  encargo.
- Las decisiones 1, 3 y 4 son interpretaciones mías donde la spec no da el literal. Ninguna cambia un requisito.

### Evidencias (Bloque B1)

| Evidencia | Valor |
|---|---|
| Tests ejecutados | 1215 de `node --test`, todos en verde (71 de F-064) |
| Cobertura de líneas cambiadas | N/A: no hay ningún `.py` de producción; el front es JS (`tasks.md`) |
| Mutación | Pendiente de T6 (a mano, por familias): `harness.mutacion` solo muta Python |
| Tiempo de la suite JS | 11,9 s |
| Capa e2e | No aplica en este bloque |

### Salida de `init.sh`

`bash harness/init.sh` tal cual, el 2026-11-26 sobre `1f47041`: **ROJO, 2 comprobaciones fallidas**. Ninguna de las
dos viene de este bloque: el diff `a7130b3..1f47041` solo toca 3 ficheros del front y `tasks.md`, y ningún `.py` ni `.ps1`.

- `[KO] pytest en rojo` (raíz): `tests/test_f059_ejecucion.py::test_f059_r9_timeout_mata_el_arbol_y_no_es_rojo` da
  `FileNotFoundError …/svc/nieto.pid`. Resultado: `1 failed, 1261 passed, 18 skipped in 922.79s`. Lanzado solo,
  `python -m pytest -q tests/test_f059_ejecucion.py`, sale **98 passed**. Parece un test **intermitente** por tiempos
  (el nieto no llegó a escribir su pid con la máquina cargada).
- `[KO] servicio api`: `tests/test_f065_scripts_infra.py::test_f065_r29_ascii_puro_sin_bom_y_crlf` da `assert 0 == 729`
  (ningún CRLF). Resultado: `1 failed, 9510 passed, 343 skipped in 2273.34s`. La causa es el **fichero en disco de este
  worktree**: `git ls-files --eol infra/29_reclamaciones_obra_sigrid.ps1` da `i/lf w/lf`, mientras que los demás `.ps1`
  dan `w/crlf` (`core.autocrlf=false`). No lo he tocado, y su último commit es `63d1daa` (F-065). Es un problema del
  checkout del worktree, no del código. No lo he arreglado (re-checkout o renormalizar) porque cae fuera del encargo: lo
  decide el líder.
- En verde: `[OK] servicio front: pytest en verde` (922 passed, 7 skipped), `PUERTA COBERTURA: N/A (F-064 no cambia
  líneas Python de producción frente a dev)`, `PUERTA TAMAÑO … impl 134/220`, `PUERTA CARRIL: N/A (critico)`,
  `CAPA E2E: N/A`, la rama correcta y `features.json` válido.

## Bloque B2 (T3, T4) · 2026-11-26

Commits: `5524ae4` T3 (tests RED, T3 `[x]`) y `4a77668` T4 (`conPanel`, enganches, `bandeja.html`, guardas, T4 `[x]`).

**Ficheros.** Crear `tests/test_f064_front.py` (25 tests). Modificar `tests_js/sigrid_bandeja.test.js` (+48), `js/sigrid_bandeja.js`
(`conPanel`, `estadoSigrid`), `js/revision.js` (solo los dos enganches de `design.md` §1 y la composición en `appRevision()`;
`cuerpoDeAccion` sin tocar), `bandeja.html`, y `tests/test_f040_front.py` y `tests/test_f038_front.py` (solo para meter el módulo
en sus guardas). Todo en LF. `js/api.js`, `js/volcado.js`, `revision.test.js` y `volcado.test.js` no se tocan. No hay `?v=` que
subir: en el front solo lo llevan las hojas CSS, y ninguna ha cambiado.

### Decisiones (para la review)

1. **La página funciona sin el módulo.** `revision.test.js` y `volcado.test.js` recorren todo `bandeja.html` con componentes
   sin el panel (`design.md` §1: sus tests no cambian). Por eso todo lo de Sigrid va bajo `x-if="typeof sigrid === 'object' …"`,
   y el texto de «Aprobar» sale de `typeof sigridTextoAprobar === 'function' ? … : 'Aprobar'`. Un test lo fija.
2. **`conPanel` envuelve cuatro métodos** sin tocar `revision.js` ni `volcado.js`:
   - `abrirDetalle` y `cerrarDetalle` anulan el primer clic. Comparando solo `donde`, cerrar y reabrir la misma fila no lo anulaba.
   - `actuar` marca R59 si la fila se sustituyó sin recarga. Una acción rechazada, o un 409 que recarga, no marca.
   - `volcadoReleer` marca R59: es lo que llaman el volcado y el ensayo con `idempotente` (R-1 (a)). «Registrar» no pasa por él.
3. **C-B1-1:** `sigridAlCargar` borra `aprobarPendiente` en cada carga, también con la misma obra.
   **C-B1-2:** el estilo de líneas y pares sale de `esConflicto`; un `ya_en_sigrid` que llega como aviso se pinta como conflicto.
4. **Carreras.** Un contador descarta la respuesta tardía de la obra anterior. Con una lectura en vuelo, «Volver a mirar
   Sigrid» está deshabilitado y no hace nada. La carga sin `await` nunca lanza.
5. **La unidad** se pinta con `sigridUnidad(r)`, con el catálogo del momento, porque Sigrid puede responder antes que la bandeja.
6. **Datos.** Del error solo se guarda `{codigo, http, tipo}`. Los filtros de texto van con `autocomplete="off"` (R62).
7. **Textos propios**, porque la spec no da el literal: el aviso de R59 («Los conflictos pueden haber cambiado desde que se
   miró Sigrid…»), la nota de tarjeta sin Sigrid y la caja del primer clic, junto a «Aprobar».

**Desviación:** T4 solo nombra `test_f040_front.py`, pero `test_f038_front.py` fija la lista exacta de scripts y la lista
blanca de `x-model`. Le he puesto dos enmiendas fechadas, como hizo F-040 en su T2: el script y los 12 `sigrid.filtros.<clave>`,
uno a uno. Ninguna aserción se relaja.

### Traza de la fase RED (T3)

Lanzado desde `services/postventa-front`, sobre `97f79bb` y con solo los tests nuevos: `node --test "tests_js/*.test.js"`

```
ℹ tests 1263
ℹ pass 1215
ℹ fail 48
  TypeError: SigridBandeja.conPanel is not a function        (×46)
✖ f064 R63: js/sigrid_bandeja.js trae el panel, conPanel …  AssertionError: + 'undefined' - 'function'
✖ f064 R63: sin el panel de Sigrid … se evalúa igual sin error  AssertionError: + undefined - 'Aprobar'
```

`python -m pytest tests/test_f064_front.py -q` da **15 failed, 10 passed**. Fallan porque faltan el script, `#sigrid`, el
selector, las vistas, los filtros, la ficha y los enganches (`assert 0 == 1` en `this.sigridAlCargar(`). Los 10 que pasan
son guardas que ya se cumplían: la cabecera, los datos reales, R62/R65 sobre el módulo puro, solo `api.revisionSigrid`,
ningún `x-html` y dos controles.
### Resultado real tras T4

- `node --test "tests_js/*.test.js"`: **1263 pass, 0 fail** (10,6 s); `sigrid_bandeja.test.js`, 119/119.
- `pytest` de `test_f064_front`, `test_f040_front`, `test_f038_front`, `test_f035_paginas` y `test_f035_portal`: **647 passed,
  7 skipped**. Desde la raíz, `tests/test_f035_placeholders_vivos.py`: **19 passed**. Suite entera del front: **948 passed, 7 skipped**.

### Evidencias (Bloque B2)

| Evidencia | Valor |
|---|---|
| Tests ejecutados | 1263 de `node --test` (119 de F-064) y 948 de pytest del front (25 de F-064), en verde |
| Cobertura de líneas cambiadas | N/A: ningún `.py` de producción (front JS) |
| Mutación | Pendiente de T6 (a mano, por familias) |
| Tiempo de la suite JS | 10,6 s |
| Capa e2e | No aplica en este bloque |

### Salida de `init.sh` (B2)

`bash harness/init.sh` tal cual sobre `4a77668`: **1 comprobación en rojo, la conocida ajena**: `tests/test_f059_ejecucion.py::test_f059_r9_timeout_mata_el_arbol_y_no_es_rojo` (`FileNotFoundError … nieto.pid`; raíz `1 failed, 1261 passed`), sin tocar. En verde: api (1604), front (948), `PUERTA COBERTURA` N/A, `PUERTA TAMAÑO` (impl 219/220), `PUERTA CARRIL` N/A, `CAPA E2E` N/A.
