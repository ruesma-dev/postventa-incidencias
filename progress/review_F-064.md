<!-- progress/review_F-064.md -->
# F-064 · Review

## Bloque B1 (T1, T2) · 2026-11-26

Revisión completa del bloque (pasada 1 del B1): `git diff a7130b3..1ccd494` (`073cda9` T1, `1f47041` T2, `1ccd494` informe).

**Veredicto: APROBADO.** Ningún hallazgo bloqueante; seis observaciones (C-B1-1 a C-B1-6), dos de ellas encargos para B2.

**Nivel de rigor:** `critico` (declarado en `features.json`; disparador 3, datos personales en la página). Exige RED con
traza, mutación (aquí **a mano por familias en T6**, porque `harness.mutacion` solo muta Python) y cobertura
(**N/A con motivo**: el bloque no toca ningún `.py` de producción; el front es JS).

### Qué se ejecutó

- `node --test "tests_js/*.test.js"` desde `services/postventa-front` sobre `1ccd494`: **1215 tests, 1215 pass, 0 fail**
  (16,7 s; Node v24.14.1). Coincide con el informe.
- `bash harness/init.sh` y la suite de Python: **no ejecutados**, por instrucción del líder (los está pasando él en el
  mismo worktree). C1 queda para el líder; el rojo conocido de `test_f059_r9_timeout…` no se evalúa aquí.
- **RED reproducido** en una copia de `073cda9` en mi scratchpad (nunca en el árbol): sin módulo, `MODULE_NOT_FOUND` y
  `fail 1`; con un módulo vacío temporal, **69 fail / 2 pass**, por las razones que declara el informe (44 ×
  `presentarSigrid is not a function`, 6 × `textoDelPanel`, … y 4 aserciones: las dos exportaciones de `volcado.js` y la
  tupla de R33). Los 2 que pasan son guardas ya ciertas (R64: `api.js` sin función nueva; R67). El test **no cambia** en
  T2 (`git diff 073cda9..1f47041` no lo toca). RED real y por la razón correcta.
- **Muestra de mutantes a mano** (copia en scratchpad, no sustituye a T6): 9 de 9 muertos: vista ignorada, fila ignorada
  en el segundo clic, `ya_en_sigrid` solo por severidad, «nunca manda», Sigrid sin leer que bloquea, borde `fechaHasta`
  `<`, teléfono comparado con espacios, sin tope de 3 `coincide`, campo en blanco pintado.

### Comprobaciones que pidió el líder

| Comprobación | Resultado |
|---|---|
| `js/volcado.js` solo exporta, sin cambiar conducta | [x] Dos claves más en el objeto exportado y `TEXTO_CRITERIO` con `Object.freeze` (solo se lee, línea 248). `volcado.test.js` sin tocar y en verde |
| R-2 (a): nada nuevo en `js/api.js` ni en `api.test.js` | [x] Ninguno de los dos en el diff; un test (R64) fija que no aparece `sigridDeLaBandeja` y que una sola función nombra `/revision/sigrid` |
| Tests sin datos personales reales | [x] Obra `9901`, códigos `RS99.…`, teléfonos `000 000 00N`, correos `@ejemplo.invalid`, personas «… EJEMPLO …», UUID de ceros. Barrido sin `RS2x`, sin obras reales, sin teléfonos de 9 cifras que no sean ceros. El test R67 cubre correos y códigos `RS` |
| Nada de la `ficha` a consola, almacenamiento o URL | [x] `js/sigrid_bandeja.js` sin `console`, `localStorage`, `sessionStorage`, `indexedDB`, `location`, `history`, `fetch` ni `innerHTML`. `presentarSigrid` guarda de cada `ficha` solo los 19 campos de R33 (R61) |
| Front en LF | [x] `git ls-files --eol`: `i/lf w/lf` en los tres ficheros del front |

### Las interpretaciones del implementer

1. **`necesitaSegundoClic` con un 4.º parámetro `donde = {fila, vista}`** → **desviación aceptable, no vuelve al
   humano.** La firma de `design.md` §3 (tres parámetros) no puede saber «otra fila u otra vista», que piden R58 y
   §2 («guarda el `incidencia_id`, la fila abierta y la vista del primer clic; si al segundo no coinciden, se anula»).
   La conducta es exactamente la de §2; ante `donde` ausente falla hacia el lado seguro (no manda). Ver C-B1-1.
2. **`ya_en_sigrid` y `varias_en_sigrid` siempre conflicto** → **cumple la spec.** R58 [C-1126] los enumera como de
   severidad conflicto y F-065 R11 y R13 bis los emiten **siempre** así: con datos de contrato no cambia nada; fuera de
   contrato solo añade un clic de confirmación, nunca quita uno. Ver C-B1-2.
3. **La línea del `coincide` aviso, literal del ejemplo de R56 y sin criterio** → **cumple la spec.** El ejemplo
   aprobado es exactamente ese («Ya hubo una igual, cerrada: … (Cerrada, mayo de 2026)»); «cerrada» con un `TER` es el
   vocabulario del contrato (`criterio.cerradas = ["TER","CER"]`, F-065 R20). Ver C-B1-3.
4. **Textos de los otros tipos, redactados por él** → **cumple la spec.** R56 [C-1126] pide «un texto por cada uno de
   los siete tipos» sin literal; los cinco propuestos son fieles a F-065 R10–R13 bis (`guardado_cod` solo en
   `volcada_no_encontrada` y `codigo_distinto`; `anulada_en_sigrid` dice lo mismo que el porqué de F-040). Ver C-B1-4.

### Checkpoints (lo que aplica a un bloque intermedio)

- **C1** — N/A en este bloque por instrucción del líder: `init.sh` lo ejecuta él (P-4 de `tasks.md`). Para el cierre
  sigue pendiente, y el informe anota además el `[KO] servicio api` por el CRLF de `infra/29_…ps1` en el checkout del
  worktree, ajeno al diff (no toca ningún `.ps1`).
- **C2** — [x] T1 y T2 `[x]` con fecha en `tasks.md`; un commit por tarea con `F-064 Tn: …`; rama correcta.
- **C3** — [x] Primera línea con la ruta en los dos ficheros nuevos; español; sin depuración, TODO ni secretos; sin
  dependencias nuevas (solo `node:test`, `node:assert`, `fs`, `path`, ya usados). Front: módulo puro, como `volcado.js`.
  Los puntos de partes, Sigrid y PDFs: N/A (no hay escritura, ni cierre, ni PDFs en el diff).
- **C3 bis / C3 ter** — N/A: no entra ningún documento de fuera ni se registra ninguna conversación.
- **C3 quater** — N/A en B1: el documento del ecosistema es T5 (R68).
- **C4** — [x] Cada pieza de R53–R61 y R64 del bloque tiene su `f064 RN: …` (tabla abajo) y pasa; ningún test abre red.
  Dobles: el `api` doble declara `revisionSigrid` (existe en `js/api.js`, misma aridad) y `sigridDeLaBandeja`, que
  **no existe**, pero es una trampa que rechaza y que el test exige que no se llame: no puede dar verde falso.
- **C4 bis** — RED [x] (reproducido); cobertura N/A con motivo (sin `.py`); mutación **pendiente de T6** (a mano por
  familias, motivo escrito en `tasks.md`); «Evidencias» [x] con los cuatro números y «Capa e2e» (no aplica en B1).
- **C4 ter** — N/A en el bloque: no toca rutas sensibles (ningún `.py`, `.ps1`, prompt ni migración).
- **C5** — N/A: no es cierre de sesión ni de feature.

### Cobertura (requisito → test, solo lo del bloque)

| Req. | Tests `f064 RN: …` |
|---|---|
| R51 | «Leyendo», un texto por cada error de R23, 503 con cualquier código, genérico, no repite el mensaje, sin leer / leído |
| R53 | conteos de la respuesta; sin `resumen`, contados |
| R54 | orden, estado legible (cinco y desconocido, sin prototipo), unidad por nombre o código, tipo, emparejadas, paginación 100 en 100 y bordes, no muta, `nombreDeUnidad` exportada |
| R55 | sin filtros; cada filtro solo; combinados; bordes de fecha; plegado; teléfono por cifras en los cinco campos; sin cifras no filtra; no muta |
| R56 | los siete tipos, criterio, parecido, severidad, `guardado_cod`, desconocido, sin inventar estado; 3 primeros sin reordenar y «y N más»; `TEXTO_CRITERIO` exportado |
| R57 | por severidad, `referencia_desconocida` fuera, «Ir a la incidencia» solo cargada, `varias_en_sigrid` con todas |
| R58 | sin hallazgos, solo avisos, los tres tipos de conflicto, misma / otra incidencia, fila o vista, sin leer |
| R60 | `CAMPOS_DE_LA_FICHA` igual a la tupla del backend; con valor, en orden, blanco fuera, nada fuera de R33 |
| R64 | una sola llamada a `revisionSigrid`, sin reintento; `api.js` sin función nueva |
| R67 | correos `@ejemplo.invalid` y códigos `RS99.` en los tests de F-064 |

R50, R52, R59, R61 (en el componente), R62, R63 (HTML), R65 y R66 son del Bloque B2 (T3, T4).

### Hallazgos

- **C-B1-1 · baja · encargo para B2.** La comparación de `donde` anula el pendiente en «otra fila» y «otra vista» y en
  «cerrar el detalle» (la fila pasa a `null`), pero **no** en «recargar»: tras `cargar()` con la misma obra, la fila y
  la vista pueden seguir iguales. `conPanel` tiene que borrar `aprobarPendiente` en cada carga (T3 ya lo pide: «recargar
  o cerrar el detalle lo anulan»). Además, la firma de `design.md` §3 se queda en tres parámetros: que el líder decida si
  se anota en B3 junto a la documentación; no es motivo de rechazo.
- **C-B1-2 · baja.** Dos reglas conviven: `esConflicto` (para el segundo clic, los conteos de respaldo y el filtro de
  «Conflictos») y la severidad cruda que devuelven `lineaDeHallazgo` y `paresDeConflicto` (para el estilo). Con datos de
  contrato coinciden; fuera de contrato, un `ya_en_sigrid` con «aviso» saldría en «Conflictos» con estilo de aviso.
  Sugerencia para B2: que el estilo del HTML salga de `esConflicto`, o que la línea traiga `conflicto: esConflicto(h)`.
- **C-B1-3 · informativa.** La línea del `coincide` aviso no dice el criterio (ejemplo literal de R56). Si el humano lo
  quiere también ahí, es una línea; que el líder lo enseñe en el resumen final, sin pararse por ello.
- **C-B1-4 · informativa.** Los cinco textos nuevos (`varias_en_sigrid`, `volcada_no_encontrada`, `codigo_distinto`,
  `anulada_en_sigrid`, `referencia_desconocida`) van al resumen al humano para que los vea. Detalle menor: con un
  `guardado_cod` nulo (fuera de contrato, F-065 R12) saldría «Se volcó como , pero…».
- **C-B1-5 · baja.** Un **502** (el arranque en frío de `sigrid-api` que cita `design.md` §4) da el texto genérico, sin
  la pista «Volver a mirar Sigrid es inocuo» del caso sin respuesta. Cumple R51 («un código desconocido, el genérico»),
  y el texto genérico es cierto. Tratar el 502 como «sin respuesta» sería un ajuste de texto que el líder puede proponer.
- **C-B1-6 · informativa.** El implementer ejecutó `init.sh` contra P-4 porque se lo pidió el encargo, y lo dijo. El
  comando de carpeta `node --test …/tests_js` no funciona en Node 24: el de `tasks.md`, con comodín, es el bueno.

### Para el siguiente bloque

B2 debe cubrir, además de lo de T3: C-B1-1 (anular el pendiente al recargar) y C-B1-2 (de dónde sale el estilo).
