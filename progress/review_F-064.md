<!-- progress/review_F-064.md -->
# F-064 · Review

> Con el tope de la puerta TAMAÑO (140 líneas) no caben las dos secciones enteras. La del B1 va **resumida**, con su
> veredicto y todos sus hallazgos. El texto completo: `git show 97f79bb:progress/review_F-064.md`.

## Bloque B1 (T1, T2) · 2026-11-26 · resumen

Revisión completa (pasada 1 del B1): `git diff a7130b3..1ccd494`. **Veredicto: APROBADO**, sin hallazgos bloqueantes.
Rigor `critico` (declarado; disparador 3): RED con traza, mutación **a mano por familias en T6** (`harness.mutacion`
solo muta Python) y cobertura **N/A con motivo** (ningún `.py` de producción). Ejecutado: `node --test` 1215/1215; RED
reproducido en copia (69 fail / 2 pass, por la razón correcta); 9 de 9 mutantes de muestra muertos. C1 para el líder
(P-4). Hallazgos: **C-B1-1** (baja, para B2) anular el primer clic al recargar; **C-B1-2** (baja, para B2) el estilo de
las líneas desde `esConflicto`; **C-B1-3** y **C-B1-4** (informativas) los textos del `coincide` aviso y de los cinco
tipos que redactó el implementer, para el resumen al humano; **C-B1-5** (baja) un 502 da el texto genérico;
**C-B1-6** (informativa) el comando de carpeta de `node --test` no funciona en Node 24.

## Bloque B2 (T3, T4) · 2026-11-26

Revisión completa del bloque (pasada 1 del B2): `git diff 97f79bb..f10cd02` (`5524ae4` T3, `4a77668` T4, `f10cd02`
informe). Lo aprobado hasta `97f79bb` se da por bueno.

**Veredicto: APROBADO.** Ningún hallazgo bloqueante. C-B1-1 y C-B1-2, resueltas. Seis observaciones (C-B2-1 a C-B2-6);
C-B2-1 y C-B2-3 son encargos para B3.

**Nivel de rigor:** `critico`, como en el B1. La mutación del bloque queda **pendiente de T6**; abajo va solo una muestra.

### Qué se ejecutó (sobre `f10cd02`, árbol limpio)

- `node --test "tests_js/*.test.js"` desde `services/postventa-front`: **1263 tests, 1263 pass, 0 fail** (16,5 s;
  Node v24.14.1). Coincide con el informe.
- `python -m pytest tests -q` desde `services/postventa-front` (incluye `test_f064_front`, `test_f040_front`,
  `test_f038_front`, `test_f035_paginas` y `test_f035_portal`): **948 passed, 7 skipped**. Desde la raíz,
  `tests/test_f035_placeholders_vivos.py`: **19 passed**. Coincide con el informe.
- `bash harness/init.sh` y la suite completa de Python: **no ejecutados**, por instrucción del líder (los pasa él).
- **RED reproducido** en una copia de `5524ae4` en mi scratchpad. `node --test`: **49 fail / 1214 pass**, que son los 48
  del informe (46 × `SigridBandeja.conPanel is not a function` y 2 aserciones del HTML) más `CAMPOS_DE_LA_FICHA es la
  lista cerrada… del backend`. Ese último es de B1, pasa en el árbol y en mi copia falla solo porque no extraje el
  backend. `pytest tests/test_f064_front.py`: **15 failed, 10 passed**, igual que el informe. T4 no toca ningún test
  nuevo (`git diff 5524ae4..4a77668`). La fase RED es real y falla por la razón correcta.
- **Muestra de mutantes a mano** (copia en el scratchpad; no sustituye a T6): **8 de 10 muertos**. Muertos: el volcado
  que no marca R59 (2 fallos), la acción rechazada que marca (1), la misma obra que relee (4), abrir otra fila sin
  anular (1), la respuesta tardía que pisa (1), «Volver a mirar» que duplica en vuelo (1), `aprobar` sin enganche (11)
  y la carga con `await` (cancelado por tiempo en el JS; además lo caza `test_f064_r50…`). Los 2 vivos son C-B2-6.

### Lo que pidió mirar el líder

| Punto | Resultado |
|---|---|
| Enmienda de `tests/test_f038_front.py` | [x] **Legítima.** Sin ella, dos aserciones de F-038 dan rojo por construcción: la lista **exacta** de scripts y la lista blanca de `x-model` (todo campo fuera de la puerta de editar o descartar salta). Son dos enmiendas fechadas (2026-11-26, F-064 T4), con el estilo de la de F-040 T2: el script, al final; y las **12 claves** de `filtrosVacios()`, nombradas una a una bajo `sigrid.filtros.` (no `sigrid.*`). Cualquier campo nuevo sigue saltando, y su control (`campos_fuera_de_su_puerta(copia) != []`) sigue en verde. No se relaja ninguna aserción. Ver C-B2-4 |
| `test_f040_front.py` | [x] Solo **amplía**: `js/sigrid_bandeja.js` entra en la lista de scripts, en la guarda de consola y almacenamiento (R55) y en la de rutas (R60). No quita nada |
| `conPanel` envuelve 4 métodos | [x] Cumple design §1. `revision.js` solo gana los dos enganches (`typeof … === "function"`): el de `cargar()`, sin `await` y antes de `api.revision`; el de `aprobar()`, antes de `actuar`. Gana también la composición en `appRevision()`. `volcado.js` y `cuerpoDeAccion` no se tocan; el `actuar` original se llama con los mismos tres argumentos. Los envoltorios viven en el módulo y no cambian lo que hacen los originales. **R58**: `abrirDetalle` anula con otra fila (y al reabrir, porque cerrar deja `abierta` en `null`), `cerrarDetalle` y `sigridAlCargar` anulan siempre (C-B1-1), `sigridVer` anula con otra vista. **R59/R-1 (a)**: `ensayar()` (solo con `hayIdempotente`) y `volcar()` llaman a `volcadoReleer` por `this.`, así que pasan por el envoltorio. `registrar()` **no** lo llama ni toca `sigrid`: un test compara el JSON entero antes y después. `actuar` solo marca si la fila se sustituyó sin recargar: una acción rechazada o un 409 que recarga no marcan. Ver C-B2-3 |
| `typeof sigrid === 'object'` | [x] **Correcto: no esconde un fallo grave.** Si `conPanel` lanza, cae el `x-data` entero, y eso se ve. Si el módulo falta, la página es la de F-040, como fija design §1 («sin el módulo nada cambia»; sus tests no cambian). Además cubre un caso real, una caché vieja de `revision.js`: sin la guarda, Alpine daría `ReferenceError` en cada expresión. Tres tests (F-038, F-040 y F-064) fijan que el script está en la página. Riesgo residual: C-B2-2 |
| `?v=` | [x] **Cumple la convención.** En el front solo lo llevan las hojas CSS (`css/styles.css?v=…`, guarda R59 e de `test_f035_paginas.py`). Ningún `<script>` de ninguna página lo lleva; tampoco `js/volcado.js` cuando lo añadió F-040. El bloque no cambia ninguna CSS. Ver C-B2-2 |

### Las otras comprobaciones

- [x] **Ficha y datos personales.** `js/sigrid_bandeja.js` no usa `console`, almacenamiento, `location`, `history`,
  `URLSearchParams` ni `innerHTML` (guardas de `test_f064_front` y `test_f040_front`). `bandeja.html` no trae ningún
  `x-html` (R66, con control) y pinta cada campo de la ficha con `x-text="campo.valor"`. Del error solo guarda
  `{codigo, http, tipo}`. Los filtros de texto llevan `autocomplete="off"`. `sigrid` y `volcado` no se mezclan (R61): un
  test mira el JSON de los dos tras «Registrar».
- [x] **Datos ficticios.** En las líneas añadidas solo hay correos `@ejemplo.invalid`, códigos `RS99.…`, obras
  `9901`/`9902`, un `oid` inventado y personas «… EJEMPLO …». Ningún teléfono ni obra real.
- [x] **La lectura de Sigrid no frena nada.** Con Sigrid aplazada, la bandeja y el panel de volcado ya están cuando
  vuelve `iniciar()`. Con cada error de F-065 R23 (y con 502 y sin respuesta), la lista sigue y «Aprobar» manda al
  primer clic el `cuerpoDeAccion` de siempre. Un contador tira la respuesta tardía de otra obra. `sigridAlCargar` nunca
  lanza: `leerSigrid` captura, y `horaDeLectura` y `copiarFicha` aguantan valores vacíos.
- [x] **El control de volcado de F-040, intacto.** B2 no cambia `js/volcado.js` ni `volcado.test.js`. La guarda del
  ensayo y la casilla «Incluirla…» siguen igual; el segundo clic de R58 vive solo en `aprobar()`.
- [x] **Front en LF**: `git ls-files --eol` da `i/lf w/lf` en los siete ficheros del bloque.

### Checkpoints (lo que aplica a un bloque intermedio)

- **C1** — N/A en el bloque, por instrucción del líder (P-4). Según el informe, el implementer lo ejecutó y solo salió
  el rojo ajeno de `test_f059_r9_timeout…`, que no evalúo.
- **C2** — [x] T3 y T4 `[x]` con fecha; un commit por tarea con `F-064 Tn: …`; rama correcta.
- **C3** — [x] Primera línea con la ruta en `test_f064_front.py`; en español; sin depuración ni secretos; sin
  dependencias nuevas. Partes, cierre en Sigrid y PDFs: N/A (el panel solo lee, nada escribe).
- **C3 bis / C3 ter** — N/A: no entra ningún documento de fuera ni se registra ninguna conversación.
- **C3 quater** — N/A en B2: el documento del ecosistema es T5 (R68).
- **C4** — [x] Cada requisito del bloque tiene su test (tabla). Ningún test abre red, y el `api` doble solo declara
  funciones que existen en `js/api.js`.
- **C4 bis** — RED [x] (reproducido); cobertura N/A con motivo (sin `.py`); mutación pendiente de T6; «Evidencias» [x].
- **C4 ter** — N/A: ninguna ruta sensible (ni `.py`, ni `.ps1`, ni prompts, ni migraciones). **C5** — N/A: no es cierre.

### Cobertura (requisito → test, lo del bloque)

| Req. | Tests |
|---|---|
| R50 | `f064 R50`: Sigrid sale antes de que resuelva la bandeja, y su espera no retrasa nada; `test_f064_r50_los_dos_enganches…` |
| R51 | `f064 R51, R58` × 7 casos de error; `f064 R51, R52`: el botón, deshabilitado mientras se lee |
| R52 | «Volver a mirar» sin duplicar; cambio de obra; respuesta tardía; ni filtro, ni «Ver más», ni acción, ni su recarga, ni «Registrar» releen; controles estáticos de lecturas fuera de un clic |
| R53–R57 | vistas y conteos; filtros en memoria; «N de M»; de 100 en 100; la unidad con el catálogo de ahora; severidad e «Ir a la incidencia»; líneas con `esConflicto`. En `test_f064_front`, el selector, las vistas y los filtros |
| R58 | primer y segundo clic con el mismo cuerpo; otra fila, otra vista, recargar, cerrar el detalle; otra incidencia; los cinco casos de hallazgos; Sigrid leyendo; el texto del botón en el HTML |
| R59 | acción aceptada sí, rechazada no; ensayo con y sin `idempotente`; volcado; «Volver a mirar» quita la marca; «Registrar» no la toca |
| R60–R62, R65, R66 | la ficha, sin peticiones y con su aviso; `sigrid` y `volcado` por separado; guardas de consola, almacenamiento, URL, rutas y `x-html` |
| R63 | cada expresión de `bandeja.html`, evaluada contra el componente en las tres vistas y sin el panel, con su control |

### Hallazgos

- **C-B2-1 · media, no bloqueante · encargo para B3.** Mientras se lee Sigrid, «Aprobar» manda al primer clic, como
  pide R58 para «sin leer», pero la tarjeta solo dice «Leyendo Sigrid…». R58 pide que **diga que no se han podido mirar
  los conflictos**. En frío la lectura pasa de 35 s (design §4), y quien apruebe en ese rato no ve que se salta la
  comprobación. Propuesta: con `leyendo`, `sigridNotaDeTarjeta()` (`js/sigrid_bandeja.js`) da un texto como «Leyendo
  Sigrid…: todavía no se han mirado los conflictos; «Aprobar» funciona como siempre», con su test. Mejor antes de T6,
  para que entre en su familia.
- **C-B2-2 · baja.** Los `<script>` no llevan `?v=` (la convención solo lo pone en las CSS). Tras publicar, un
  navegador con el `revision.js` viejo en caché enseña la página de F-040 **sin avisar**: sin panel y sin segundo clic.
  T-B5 debe hacerse tras una recarga forzada. Fuera de F-064, que el líder pregunte al humano si los JS del front
  deben llevar `?v=`.
- **C-B2-3 · baja · para B3 (T5).** Design §1 solo cuenta los dos enganches, no los cuatro envoltorios de `conPanel`
  (`abrirDetalle`, `cerrarDetalle`, `actuar` y `volcadoReleer`). Cumplen lo que pide, pero acoplan por nombre con F-038
  y F-040, así que `docs/ARCHITECTURE.md` debe contarlos. Un cambio de nombre lo cazan los tests de R58 y R59.
- **C-B2-4 · informativa.** `tests/test_f038_front.py` no está ni en la tabla de ficheros de design §3 ni en T4. La
  enmienda es forzada y legítima (ver arriba); que el líder lo diga en el resumen final.
- **C-B2-5 · informativa.** «Conflictos» pinta la incidencia con `unidad_codigo` y `estado` en crudo (cumple R57: «los
  campos de `incidencias`»). La ficha se abre por `cod`, así que una reclamación de varios pares se despliega en todos.
  El informe del implementer va por 219 de 220 líneas: en B3 tendrá que resumir B1 y B2.
- **C-B2-6 · informativa, para T6.** Hay dos mutantes vivos en la muestra: quitar la anulación de `cerrarDetalle()` y
  quitar la de `sigridAlCargar()`, sueltos y juntos. Son defensas **redundantes**: `cargar()` llama a `cerrarDetalle()`,
  cerrar deja `abierta = null`, y reabrir, en el envoltorio de `abrirDetalle`, ya anula. Quitar `cerrarDetalle` junto
  con `abrirDetalle` mata 2 tests. En T6 saldrán vivos. Hay que declararlos equivalentes con esta demostración
  ejecutable (RM5), con aceptación del humano, **sin borrar la defensa para matarlos** (RM6).

### Para el siguiente bloque

B3 debe cubrir, además de T5–T7: C-B2-1 (el texto de la tarjeta mientras se lee), C-B2-3 (los envoltorios en
`docs/ARCHITECTURE.md`) y C-B2-6 (los dos equivalentes en T6). Para el resumen final al humano quedan C-B1-3, C-B1-4,
C-B1-5 y C-B2-4.
