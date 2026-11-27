<!-- progress/review_F-064.md -->
# F-064 · Review

> Con el tope de la puerta TAMAÑO (140 líneas), **B1 y B2 van resumidos** a su veredicto y sus hallazgos. El texto
> completo: `git show 97f79bb:progress/review_F-064.md` (B1) y `git show 0b557a6:progress/review_F-064.md` (B2).

## Bloque B1 (T1, T2) · 2026-11-26 · resumen

Revisión completa (`a7130b3..1ccd494`). **APROBADO**. RED reproducido (69 fail / 2 pass) y `node --test` 1215/1215.
Hallazgos: **C-B1-1** (anular el primer clic al recargar) y **C-B1-2** (el estilo de las líneas desde `esConflicto`),
resueltos en B2. **C-B1-3** y **C-B1-4** (informativas): los textos del `coincide` aviso y de los cinco tipos, que
redactó el implementer, van al resumen para el humano. **C-B1-5** (baja): un 502 da el texto genérico. **C-B1-6**
(informativa): en Node 24 no funciona el comando de carpeta de `node --test`.

## Bloque B2 (T3, T4) · 2026-11-26 · resumen

Revisión completa (`97f79bb..f10cd02`). **APROBADO**. RED reproducido (49 fail JS, 15 fail pytest), 1263/1263 y 948 de
pytest. Las enmiendas de `test_f038_front.py` y `test_f040_front.py` son legítimas y no relajan nada. **C-B2-1** (media):
la tarjeta, mientras se lee, tenía que decir que los conflictos aún no se han mirado. **C-B2-2** (baja): los `<script>`
no llevan `?v=`, así que T-B5 se hace tras una recarga forzada (pregunta para el humano). **C-B2-3** (baja): los cuatro
envoltorios de `conPanel`, a `ARCHITECTURE.md`. **C-B2-4** (informativa): `test_f038_front.py` no está en design §3.
**C-B2-5** (informativa): «Conflictos» con `unidad_codigo` y `estado` en crudo. **C-B2-6**: dos defensas redundantes,
que en T6 quedan como equivalentes con demostración.

## Bloque B3 (C-B2-1, T5, T6) y cierre · 2026-11-26

Revisión **incremental** desde `0b557a6` (pasada 1 del B3: `c7d3032`, `6972c5c`, `e8ec045`; en `azure-apps`,
`71aab54`). Lo de antes se da por bueno. **Revisión final** de la feature entera contra la spec: `7c9b89c..e8ec045`.

**Pasada 1 (`94f73a6`): RECHAZADO**, solo por **C-B3-1**. **Pasada 2: revisión incremental desde `94f73a6`**, solo de
`f62f213` (C-B3-1; solo toca `progress/`, sin código, tests ni spec). **Veredicto final: APROBADO**, con dos condiciones
fuera del código: T7 (`init.sh`, del líder) y la **aceptación escrita del humano** de S14, S15 y S16, dada el 2026-11-27.

**Nivel de rigor:** `critico` (declarado; disparador 3, datos personales). Exige RED con traza, cobertura (N/A con
motivo: no hay ningún `.py` de producción, solo JS y HTML) y mutación **a mano por familias**, porque `harness.mutacion`
solo muta Python. Los equivalentes necesitan la aceptación **escrita** del humano.

### Qué se ejecutó (sobre `e8ec045`, árbol limpio antes y después)

- `node --test "tests_js/*.test.js"` (Node v24.14.1): **1275 tests, 1275 pass**. Coincide con el informe.
- Front, `python -m pytest tests -q`: **954 passed, 7 skipped**. Raíz, `tests/test_f035_placeholders_vivos.py`:
  **19 passed**. API, `.venv` `pytest tests -k documentacion`: **662 passed, 20 skipped**. Todo coincide.
- `bash harness/init.sh` y la suite completa de Python: **no ejecutados**, por instrucción del líder (T7, C1 es suyo).
- `harness.mutacion` da 0 legítimo. Recalculado con `alcance.parsear_diff(7c9b89c..HEAD)`: los cuatro `.py` tocados
  son tests y `es_produccion` vale `[]`. Control: `generar_mutantes` sobre `test_f064_front.py` sin la exclusión da
  185 mutantes, así que el generador funciona.
- **Reproducción en una copia** (`git archive e8ec045`, en mi scratchpad; nunca el árbol) con el **catálogo exacto del
  implementer** (`mutantes.py`, en el scratchpad de la sesión) y su mismo juicio: node más pytest de `test_f064_front`
  y `test_f040_front`. Base: 1275/1275 y 70 passed. Resultados:

  | Mutante | Resultado | Lo caza (test de F-064) |
  |---|---|---|
  | **S14, S15, S16** (equivalentes) | **vivos**, 0 fallos | — (RM3: ningún equivalente sale muerto) |
  | E14 (S14 + S13) / E15 (S15 + S14 + S13) | muertos, 2 / 3 | `f064 R58: cerrar el detalle…`, `…otra fila…`, `…recargar…` |
  | S05, S40, S106, R06 (T6) | muertos, 1 cada uno | sus asesinos de T6 |
  | R03 `await this.sigridAlCargar` | muerto, 6 cancelados + 1 pytest | `f064 R50, R51`, `test_f064_r50_los_dos_enganches…` |
  | S61 teléfono con espacios | muerto, 1 | `f064 R55: teléfono solo por cifras…` |
  | **Míos, fuera del catálogo:** X01 páginas de 50, X02 `hayMas` con `>=`, X03 `PTE`→«Sin atender», X04 vista por omisión vacía, X05 ficha sin `tieneValor`, X06 `soloCifras` solo quita `\s` | muertos, 2–3 cada uno | `f064 R54` ×3, `R54/R56`, `R53/R61`, `R60` ×2, `R55` ×3 |
  | X07 `aprobar` con `{ sigrid: true }` | vivo: **equivalente** | `cuerpoDeAccion` no lee `extra` en `aprobar` (`revision.js:956-981`) |

  Todos los asesinos son tests **de la propia feature**. Al acabar, los tres ficheros de la copia son idénticos a
  HEAD (`cmp`) y `git status --short` del worktree sale vacío.

### Lo que pidió mirar el líder

| Punto | Resultado |
|---|---|
| C-B2-1, con RED real | [x] `c7d3032`: `TEXTO_TARJETA_LEYENDO` y su test. La traza RED está pegada (`'Leyendo Sigrid…'` no casa con la regex); los mutantes S20 y S21 caen con ese test. El texto del panel no cambia |
| T5 (R68), en los cuatro documentos | [x] Los cuatro tienen su subsección, párrafo o fila. En `ARCHITECTURE.md`, «El panel de Sigrid (F-064)» va dentro de F-038 con los **dos enganches** y los **cuatro envoltorios**, y dice que el acoplamiento es «por nombre» (resuelve C-B2-3). La sección de F-065 remite a ella. `azure-apps` `71aab54` toca un solo fichero, va en commit aparte y sin push, y lleva el párrafo y la viñeta idénticos (lo fija un test) |
| Enmiendas de tests de documentación | [x] `test_f065_documentacion.py`: enmienda fechada, **no quita ninguna aserción** y añade tres (no «todavía no», sí `bandeja.html` y `js/sigrid_bandeja.js`). `test_f064_front.py` gana el R68 con tres controles no ciegos |
| T6, las familias | [x] 118 mutantes en 9 familias: `js/sigrid_bandeja.js` y los tres enganches de `revision.js` (R01–R06). Cubren todo lo que nombra T6 y van con su test asesino. 12 vivos de la pasada 1 se cerraron con 11 tests nuevos y sin tocar código (`git diff 6972c5c..HEAD -- js` vacío) |
| Los 3 equivalentes | [x] **Lo son.** El único lector de `aprobarPendiente` es `sigridPendienteDe`, que exige `p.fila === this.abierta`. «Aprobar» solo existe dentro de `x-if="abierta === fila.incidencia_id"`. `cerrarDetalle` deja `abierta = null`, y `cargar()` lo llama siempre antes de `sigridAlCargar`. Ningún otro código escribe `abierta` (solo `revision.js:1268` y `:1279`). Reabrir pasa por el envoltorio de `abrirDetalle`, que anula. Lo he reproducido: vivos, y E14/E15 muertos. **Aceptados por escrito por el humano el 2026-11-27** |
| El árbol, sin mutantes | [x] `git status` vacío; `js/` sin cambios desde `6972c5c` |

### Checkpoints (feature entera)

- **C1** — Pendiente del líder (T7, P-4): no lo ejecuto, por instrucción.
- **C2** — [x] T1–T6 `[x]` con fecha; T7 es del líder, y T-B4 y T-B5 son MANUAL (humano). Hay un commit por tarea
  (`F-064 Tn: …`), más los de review y C-B2-1. La rama es la correcta y no queda nada sin trackear.
- **C3** — [x] Ruta en la primera línea, todo en español, sin depuración ni secretos y sin dependencias nuevas. El front
  está en **LF** (`git ls-files --eol`: `i/lf w/lf` en los siete ficheros). Sigrid, partes y SharePoint: solo lectura.
- **C3 bis / C3 ter** — N/A: no entra ningún documento de fuera ni se registra ninguna conversación.
- **C3 quater** — [x] `azure-apps/postventa_incidencias.md` al día en `71aab54`; push del humano (ver C-B3-3).
- **C4** — [x] Cada requisito tiene su test (tabla), ningún test abre red y el `api` doble solo usa funciones de `api.js`.
- **C4 bis** — Nivel [x]. RED [x] (B1, B2 y C-B2-1, con traza; T5, traza de los R68). Cobertura N/A con motivo (sin
  `.py` de producción; lo justifica el lenguaje). «Evidencias» [x]: falta la fila de workers, que en una campaña a mano
  en serie es 1. RM1 [x] (medida sobre `6972c5c`, el mismo código de producción que HEAD). RM2 N/A (la campaña a mano
  no tiene tiempos de la herramienta). RM3 [x]. RM5 [x] (reproduje los tres y no uno). RM6 [x] (no se quitó ninguna
  defensa). RM7 [x] (los órdenes de R50 y R58 los matan R03, reproducido por mí, y R04, R01 y R02, según el informe). **[x] Campaña MANUAL
  con texto exacto (pasada 2, C-B3-1).** Cero supervivientes salvo aceptación escrita: **dada por el humano el 2026-11-27** (S14–S16).
  Capa e2e: N/A (`CAPA E2E: N/A`, sin requisitos `(capa: e2e)`).
- **C4 ter** — N/A: ninguna ruta sensible declarada tocada (ni `.py`, ni `.ps1`, ni prompts, ni migraciones).
- **C5** — Pendiente del líder (T7) y de los bloques manuales B4 y B5.

### Cobertura (requisito → test, la feature entera)

| Req. | Tests |
|---|---|
| R50, R64 | `f064 R50`: Sigrid sale antes de que resuelva la bandeja, y su espera no retrasa nada; `leerSigrid` llama una vez y sin reintento; `test_f064_r50_los_dos_enganches…` |
| R51 | `f064 R51` con un texto por cada error de F-065 R23, el genérico y la bandeja entera con cada error |
| R52 | `f064 R52` ×5: «Volver a mirar» sin duplicar, otra obra, la respuesta tardía (T6, S25) y lo que no relee |
| R53–R55 | `f064 R53-R55` (vistas, conteos, «N de M», «Quitar filtros»); `f064 R55`, un test por filtro y combinados; `test_f064_front` (selector, vistas y filtros) |
| R54, R57 | la paginación, `etiquetaEstadoSigrid`, la unidad y el tipo; «Conflictos» por severidad e «Ir a la incidencia» (T6: S94, S96, S97) |
| R56 | `f064 R56`: los siete tipos, los criterios, el parecido, «y N más» y el estilo por `esConflicto` |
| R58 | los dos clics con el mismo cuerpo; otra fila, vista, recarga o cierre; Sigrid leyendo o con error (C-B2-1); T6: S05, S12/S91, S18 |
| R59 | acción aceptada o rechazada, el 409 que recarga (T6, S40), el ensayo, el volcado y «Registrar» |
| R60–R62, R65, R66 | `camposDeFicha` y la ficha sin peticiones; `sigrid` y `volcado` separados; T6: S106, S111; `test_f064_r62…`, las guardas de F-040 ampliadas, ningún `x-html` |
| R63 | cada expresión de `bandeja.html` contra el componente, con su control; `appRevision()` compone (T6, R06) |
| R67 / R68 / R69 | la guarda `@ejemplo.invalid` / `test_f064_r68_*` y la enmienda de `test_f065…` / MANUAL (T-B5) |

**Datos personales:** las líneas añadidas solo traen correos `@ejemplo.invalid` y códigos `RS99.…`, ningún teléfono ni
DNI. Los `RS26.…` solo aparecen en la spec y en T-B5. `js/sigrid_bandeja.js` no usa `console`, el almacenamiento, la
URL ni `innerHTML`, y `bandeja.html` no tiene ningún `x-html`. `progress/` no trae ningún dato real.

### Hallazgos del B3

- **C-B3-1 · media · era bloqueante · RESUELTA en `f62f213`.** El informe describía los mutantes solo con palabras, y
  el catálogo exacto vivía solo en el scratchpad. Ahora `progress/mutacion_F-064_catalogo.json` lo trae y el `.md` lo
  enlaza. Lo he comprobado entrada a entrada con un guion contra `git show 6972c5c:<fichero>`:
  - **121** entradas, los mismos ids que el catálogo de la sesión, con fichero, línea y pares `viejo → nuevo`
    **idénticos**.
  - Cada `viejo` aparece una sola vez y **en la línea declarada**, aplicando las sustituciones en orden. **0 discrepancias.**
  - Cada pasada lleva `muerto` y los fallos de node, cancelados y pytest. Totales: 117 muertos, 3 equivalentes y E18 muerto.
  - Cuadra con mis 11 filas: S05, S40, S106 y R06, 1 fallo; E14, 2; E15, 3; S61, 1; S14–S16, 0. R03 da 5 cancelados
    más 1 de pytest sobre 1264 tests; los 6 míos, sobre 1275, suman el test S25 de T6.
  - Sin datos personales: ni correos, ni teléfonos, ni DNI, ni códigos `RS…`.
- **C-B3-2 · informativa.** En `dev`, la fila de **F-072** de `docs/INTEGRACION.md` §8 dice todavía «Implementada en su
  rama y sin desplegar». La copia de `azure-apps` dice «Desplegada el 2026-11-18». Es una divergencia anterior y ajena
  a F-064 (su test de copia solo compara los párrafos de F-064). Que el líder la apunte.
- **C-B3-3 · informativa.** `azure-apps` `main` va 4 por delante de `origin`: `71aab54` y 3 commits ajenos (`e09fd49`,
  `19062db`, `96f023e`). El push del humano los sube todos juntos (`pull` y después `push`).

**Para cerrar (el líder):** T7 (C1); la **aceptación escrita del humano** de S14, S15 y S16, sin la cual C4 bis no cierra
en `critico`; y, para el resumen final, C-B1-3, C-B1-4, C-B1-5, C-B2-2, C-B2-4, C-B3-2 y C-B3-3.

**Automejora (propuesta, no aplicada), para `implementer.md` y `arnes-base`:** con la mutación a mano, el catálogo
ejecutable se versiona en `progress/` en el mismo commit que el informe, nunca solo en el scratchpad.
