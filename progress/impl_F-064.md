<!-- progress/impl_F-064.md -->
# F-064 · Informe del implementer

Rigor `critico`. Worktree `postventa-f064`, rama `feature/F-064-bandeja-con-sigrid`, base fija `dev` `7c9b89c`.
Con el tope de 220 líneas, B1 y B2 van **resumidos** (decisiones, RED y resultados). El texto completo está en
`git show f10cd02:progress/impl_F-064.md`. La mutación de T6, en `progress/mutacion_F-064.md`.

## Bloque B1 (T1, T2) · 2026-11-26 · resumen

Commits: `073cda9` T1 (71 tests RED en `tests_js/sigrid_bandeja.test.js`) y `1f47041` T2 (`js/sigrid_bandeja.js`, puro;
`js/volcado.js` exporta `nombreDeUnidad` y `TEXTO_CRITERIO` sin cambiar su conducta). `js/api.js` no se toca (R-2 (a)).

Funciones: las de `design.md` §3, más `lineasDeIncidencia`, `hallazgosDeIncidencia` (`null` sin leer), `armarPendiente`,
`leerSigrid` (una llamada a `api.revisionSigrid`, sin reintento) y `CAMPOS_DE_LA_FICHA` (comparada con la tupla del backend).

Decisiones (aprobadas en la review del B1):
1. `necesitaSegundoClic` lleva un 4.º parámetro, `donde = {fila, vista}`. Sin él no se ve si el clic es en otra fila o vista.
2. Un conflicto es lo que diga `severidad`, y además `ya_en_sigrid` y `varias_en_sigrid` siempre (`esConflicto`).
3. La línea de un `coincide` aviso sigue el ejemplo de R56, sin criterios (C-B1-3).
4. Los textos de los otros cinco tipos de hallazgo los propuse yo (C-B1-4). Literales en `git show f10cd02:progress/impl_F-064.md`.
5. `textoDelPanel`: primero el `codigo` conocido, luego el 503 y luego sin respuesta. Lo demás (502 incluido) da el genérico (C-B1-5).
6. Los conteos salen del `resumen` de la respuesta. Sin `resumen`, se cuentan en la lista.
7. Filtros: un teléfono sin cifras no filtra; con un filtro de fecha, la reclamación sin fecha queda fuera; los códigos,
   por igualdad exacta; persona, correo y texto, plegados, por «contiene».
8. De cada `ficha` solo se guardan los 19 campos de R33 (R61).

RED (T1): `node --test "tests_js/*.test.js"` → `Cannot find module '../js/sigrid_bandeja.js'`. Con un módulo vacío temporal,
fuera de git: **69 fail / 2 pass** (las 2 guardas que ya se cumplían). Tras T2: **1215/1215** en verde.

## Bloque B2 (T3, T4) · 2026-11-26 · resumen

Commits: `5524ae4` T3 (48 tests JS RED y `tests/test_f064_front.py`, 25 tests) y `4a77668` T4 (`conPanel`, los dos enganches
de `js/revision.js` y la composición en `appRevision()`, `bandeja.html`, y las guardas de `test_f040_front.py` y
`test_f038_front.py`). `cuerpoDeAccion`, `js/api.js` y `js/volcado.js` no cambian.

Decisiones (aprobadas en la review del B2):
1. La página funciona sin el módulo: lo de Sigrid va bajo `x-if="typeof sigrid === 'object' …"`.
2. `conPanel` envuelve `abrirDetalle`, `cerrarDetalle`, `actuar` y `volcadoReleer` (R58, R59, R-1 (a)).
3. C-B1-1: `sigridAlCargar` anula el primer clic en cada carga. C-B1-2: el estilo de las líneas sale de `esConflicto`.
4. Carreras: un contador tira la respuesta tardía. Con una lectura en vuelo, «Volver a mirar» está deshabilitado.
5. Del error solo se guarda `{codigo, http, tipo}`, y los filtros de texto llevan `autocomplete="off"`.

Desviación aceptada (C-B2-4): `test_f038_front.py` lleva dos enmiendas fechadas: el script y los 12 `sigrid.filtros.<clave>`.

RED (T3): **48 fail / 1215 pass** (46 × `SigridBandeja.conPanel is not a function`), y `pytest tests/test_f064_front.py`
**15 failed / 10 passed**. Tras T4: `node --test` **1263/1263**; pytest del front **948 passed, 7 skipped**;
`tests/test_f035_placeholders_vivos.py` **19 passed**. `init.sh` (B2, implementer): solo el rojo ajeno conocido de
`test_f059_r9_timeout…`.

## Bloque B3 (C-B2-1, T5, T6) · 2026-11-26

| Commit | Qué |
|---|---|
| `c7d3032` | C-B2-1: la nota de la tarjeta mientras se lee Sigrid |
| `6972c5c` | T5: README del front, `docs/ARCHITECTURE.md`, `docs/INTEGRACION.md`, sus tests y T5 `[x]` |
| `71aab54` (en `azure-apps`) | T5: `postventa_incidencias.md`, commit aparte, solo ese documento, **sin push** |
| T6 (el commit `F-064 T6: …`) | `progress/mutacion_F-064.md`, los tests asesinos nuevos y T6 `[x]` |

### C-B2-1 · la tarjeta, con Sigrid leyendo

Con `leyendo`, `sigridNotaDeTarjeta()` decía «Leyendo Sigrid…». Ahora dice: «Leyendo Sigrid…: todavía no se han podido
mirar los conflictos; «Aprobar» funciona como siempre.» (`TEXTO_TARJETA_LEYENDO`). El texto del panel no cambia.
Test nuevo: `f064 R58 (C-B2-1): con Sigrid leyendo, la tarjeta dice…`. Comprueba las dos frases, que no es solo el texto del
panel y que, leído, la nota se va.

RED: `node --test --test-name-pattern="C-B2-1" tests_js/sigrid_bandeja.test.js`

```
✖ f064 R58 (C-B2-1): con Sigrid leyendo, la tarjeta dice que aún no se han mirado los conflictos y que «Aprobar» va como siempre
  AssertionError [ERR_ASSERTION]: The input did not match the regular expression /todavía no se han podido mirar los conflictos/. Input:
  'Leyendo Sigrid…'
ℹ pass 0
ℹ fail 1
```

Tras el cambio: `node --test "tests_js/*.test.js"` **1264/1264**, y `pytest tests/test_f064_front.py` **25 passed**.

### T5 · la documentación (R68, C-B2-3)

- **`docs/ARCHITECTURE.md`**: «### El panel de Sigrid (F-064)», **dentro** de «La página de revisión (F-038)». Cuenta el
  módulo, los **dos enganches** de `js/revision.js` y los **cuatro envoltorios** de `conPanel` (`abrirDetalle`,
  `cerrarDetalle`, `actuar` y `volcadoReleer`). Dice que su acoplamiento con F-038 y F-040 es **por nombre**: un cambio de
  nombre deja de engancharse sin error, y lo cazan los tests de R58 y R59. Cuenta también los datos personales. La sección de
  F-065 lleva ahora a esa subsección.
- **README del front**: «## Las reclamaciones de Sigrid en la bandeja (F-064)». Cuenta la lectura, el panel, las tres vistas,
  los filtros, el segundo clic, la marca de R59, la ficha y dónde no van los datos personales.
- **`docs/INTEGRACION.md`**: un párrafo «**Desde F-064**» en §8 (nada nuevo fuera: ninguna ruta, ni variable, ni tabla, ni
  lectura nueva de `sigrid-api`) y una viñeta «Desde **F-064**» en §7 (los datos se enseñan y solo viven en memoria). La fila
  de F-065 de «Qué NO está desplegado» deja de decir «la página de F-064, todavía no» y nombra `bandeja.html` y
  `js/sigrid_bandeja.js`. **No toco la cabecera**: `test_f065_documentacion.py` la fija en F-065, y F-040 y F-072 tampoco la
  movieron.
- **`azure-apps/postventa_incidencias.md`**: los **mismos** párrafo, viñeta y fila, en sus mismos sitios, y una línea
  «Refrescada el 2026-11-26 con F-064» en su cabecera, como hizo F-040. Protocolo: `git pull --rebase` antes de editar
  («Current branch main is up to date»), y luego un commit aparte, `71aab54`, que solo toca ese fichero. **Aviso**: `main`
  de `azure-apps` va **4 por delante** de `origin`. Además del mío, hay 3 commits locales de otros trabajos: `e09fd49`
  (F-084), `19062db` y `96f023e` (F-020, `sigrid_api.md`). El último entró mientras yo trabajaba. El push es del humano y
  los sube todos juntos.
- **Tests.** En `tests/test_f064_front.py`, `test_f064_r68_la_documentacion_cuenta_el_panel_de_sigrid` y tres controles
  (quitar `volcadoReleer`, `cerrarDetalle` o «por nombre» de la subsección salta). `test_f064_r68_la_copia_de_azure_apps…`
  exige que el párrafo y la viñeta sean idénticos en la copia (se salta si no está `azure-apps`). **Enmienda de
  `test_f065_documentacion.py`** (fechada el 2026-11-26, F-064 T5): `…la_seccion_ocho_dice_lo_que_falta_por_publicar`
  conserva todas sus aserciones y gana tres: la fila no dice «todavía no» y nombra `bandeja.html` y
  `js/sigrid_bandeja.js`. **No se relaja nada.**

RED (antes de escribir los documentos):

```
$ python -m pytest tests/test_f064_front.py -q -k r68            (desde services/postventa-front)
FAILED …::test_f064_r68_la_documentacion_cuenta_el_panel_de_sigrid
FAILED …::test_f064_r68_control_la_arquitectura_sin_un_envoltorio_salta[volcadoReleer|cerrarDetalle|por nombre]
FAILED …::test_f064_r68_la_copia_de_azure_apps_lleva_los_mismos_parrafos[**Desde F-064**|- Desde **F-064**]
6 failed, 25 deselected
$ .venv/Scripts/python.exe -m pytest tests/test_f065_documentacion.py -q -k seccion_ocho_dice   (desde services/postventa-api)
tests\test_f065_documentacion.py:497: AssertionError      (assert "todavía no" not in fila)
1 failed, 64 deselected
```

Resultado real tras T5:
- `python -m pytest tests/test_f064_front.py`: **31 passed**. La suite del front entera: **954 passed, 7 skipped**.
- Desde `services/postventa-api`, `python -m pytest tests -k documentacion` (con su `.venv`): **662 passed, 20 skipped**.
  Con `-k "integracion or alcance or f051 or sin_datos"` (los sin secretos y los de alcance cerrado): **520 passed, 336 skipped**.
- `test_f038_front`, `test_f040_front`, `test_f035_paginas`, `test_f035_portal`: en verde (dentro de los 954).
  `tests/test_f035_placeholders_vivos.py` desde la raíz: **19 passed**. `node --test`: **1264/1264**.

Nota de entorno: con el `python` del sistema, `services/postventa-api` no tiene `pydantic`. He usado su `.venv` (la
junction) sin tocarla.

### T6 · mutación a mano por familias

Detalle completo en `progress/mutacion_F-064.md`: método, cada mutante con su test asesino y el análisis de cada vivo.

- **118 mutantes en 9 familias**, todos los que nombra T6: el segundo clic (incluidos «un primer clic que manda», otra
  fila u otra vista, Sigrid sin leer que bloquea y `ya_en_sigrid` como aviso), la carga que espera, un fallo que se propaga,
  las relecturas (acción, filtro, «Ver más», `volcadoReleer`, «Registrar»), cada filtro invertido o ignorado (y el teléfono
  con espacios, por los dos lados), criterio, severidad y orden de las líneas, la unidad sin nombre, «Ir a la incidencia»
  de una no cargada, la ficha que pide algo, el campo en blanco, y el dato que se guarda o pasa a `volcado`. En
  `revision.js`: los dos enganches y `appRevision()`.
- Cada uno se aplica, se juzga con `node --test --test-timeout=60000 "tests_js/*.test.js"` más
  `pytest tests/test_f064_front.py tests/test_f040_front.py`, y se revierte en un `finally`, con `git diff --quiet` antes y
  después. **Ninguno se quedó en el árbol.**
- **Pasada 1: 103 muertos y 15 vivos.** 11 tests asesinos nuevos (sección «T6» de `tests_js/sigrid_bandeja.test.js`) matan
  12 de ellos. Cuatro eran **huecos reales**: la foto vieja de Sigrid durante una relectura (S12, S91), `appRevision()`
  sin componer (R06), la marca de R59 tras un 409 que recarga (S40), y la `ficha` y el error guardados de más (S106,
  S111). **Final: 115 muertos y 3 equivalentes**: S14, S15 y S16, las defensas redundantes de C-B2-6. Lo demuestran E14 y
  E15, que mueren al quitar además la anulación de `abrirDetalle`. Las defensas se conservan (RM6).
- **Para el líder:** la aceptación escrita del humano de esos 3 equivalentes. T6 la pide, y yo no la puedo dar.

Ficheros de T6: `tests_js/sigrid_bandeja.test.js` (+11 tests), `progress/mutacion_F-064.md` y T6 `[x]` en `tasks.md`.
No se toca código de producción.

### Evidencias (Bloque B3)

| Evidencia | Valor |
|---|---|
| Tests ejecutados | `node --test "tests_js/*.test.js"`: **1275/1275** (10,8 s); pytest del front **954 passed, 7 skipped**; API `-k documentacion` **662 passed, 20 skipped** |
| Cobertura de líneas cambiadas | N/A: ningún `.py` de producción (front JS; `tasks.md`) |
| Mutación | A mano: **118 mutantes; 115 muertos y 3 equivalentes** (S14, S15 y S16, a falta de la aceptación del humano) |
| Tiempo de la suite JS | 10,8 s |
| Capa e2e | No aplica (`CAPA E2E: N/A` en el B1 y el B2) |

### Salida de `init.sh`

**No ejecutado en el B3**, por instrucción del encargo: T7 es del líder.

### Pendiente

- T7 (`bash harness/init.sh`, el líder) y la review final.
- La aceptación del humano de S14, S15 y S16 (C-B2-6).
- Del B1 y el B2, para el resumen al humano: C-B1-3, C-B1-4, C-B1-5, C-B2-2 (`?v=` en los JS) y C-B2-4.
- **Push del humano**: la rama y `azure-apps` `main`. Este lleva `71aab54` y otros 3 commits locales ajenos.
