<!-- specs/F-064-bandeja-con-sigrid/tasks.md -->
# F-064 · La bandeja enseña también las incidencias que ya están en Sigrid y los conflictos con lo importado — Tareas

> La página de la spec conjunta (Q-1, aprobada por el humano el 2026-10-21); el backend, **F-065**, está `done`.
> **Spec aprobada por el humano el 2026-10-21** (Q-1 a Q-10 y N-1 a N-3 de F-065); **[C-1126]** conciliada con `dev`
> el 2026-11-26, y **R-1 y R-2 decididas por el humano el 2026-11-26 con la opción (a)** (`design.md` §7): la
> lectura usa `revisionSigrid` de F-040 sin reintentos, y tras un volcado el panel solo marca que puede haber cambiado.
>
> **[C-1126]** Rama `feature/F-064-bandeja-con-sigrid` (worktree `postventa-f064`), que **ya trae `dev` `7c9b89c`**
> (`a33c161`): F-038, F-065, F-040 y F-072 `done`. **Base fija `7c9b89c`.** Cada bloque es **un encargo** y termina en
> **«Parar. Review»**; cada tarea, un commit `F-064 Tn: …`; los tests, `test_f064_rN_…` (pytest) y `f064 RN: …`
> (`node --test`). El implementer no ejecuta `bash harness/init.sh` (P-4): lo hace el líder. **Datos de prueba solo
> inventados** (R67): obras `99NN`, correos `@ejemplo.invalid`, teléfonos `000 000 000`, códigos `RS99.…`.
> Rigor **`critico`**: RED con traza en `progress/impl_F-064.md`; cobertura **N/A con motivo** (ningún `.py` de
> producción: el front solo tiene `dev_server.py`, que no se toca); mutación **a mano por familias** (T6), porque
> `harness.mutacion` solo muta Python. Todos los comandos, desde `services/postventa-front` salvo que se diga otra cosa.

## Bloque B0 · La rama

- [x] **T0** (2026-11-26): la rama trae `dev` `7c9b89c` (`a33c161`) y la spec se concilia con lo cerrado (este commit); R-1 y R-2 al humano. | Verificación: `git log --oneline -1 7c9b89c` es antecesor de `HEAD`; `python -m harness.tamano --feature F-064` sin pasarse

## Bloque B1 · Lo puro y la API

- [x] **T1** (2026-11-26): tests RED en `tests_js/sigrid_bandeja.test.js`: `presentarSigrid` (conteos, emparejadas, el nombre de la unidad del catálogo o su código, el tipo por nombre o código, el orden de la respuesta); `filtrarReclamaciones` con cada filtro de R55 solo y combinados, sobre los campos de `design.md` §3, fechas en los bordes, texto, persona y correo sin tildes ni mayúsculas, teléfono solo por cifras (en los de avisos y en los de las dos personas), sin filtros = todas, y que no muta la lista; `lineaDeHallazgo` con un texto por cada uno de los siete tipos, criterio, parecido, severidad, `guardado_cod` y un tipo desconocido (R56), con los textos de criterio de `js/volcado.js` y sin leer nada que no venga en la respuesta; los tres primeros `coincide` sin reordenar y «y N más»; `etiquetaEstadoSigrid` (los cinco y uno desconocido); `textoDelPanel` (leyendo, 400, los tres 409 de F-065 R23, 503, sin respuesta, un código desconocido); `necesitaSegundoClic` (sin hallazgos, solo avisos, un `coincide` conflicto, `ya_en_sigrid`, `varias_en_sigrid`, segundo clic en la misma fila, en otra fila, en otra vista, Sigrid sin leer o con error); la paginación de «Ya en Sigrid»; los pares de «Conflictos» por severidad, sin `referencia_desconocida` y con «Ir a la incidencia» solo si está cargada (R53–R57); `camposDeFicha` (los de R33 con valor, en orden, `null` y texto en blanco fuera, sin pedir nada: R60); que la lectura va por `api.revisionSigrid` una sola vez, sin reintento (R64, R-2 (a)); y que los tests solo traen correos `@ejemplo.invalid` (R67). | Verificación: `node --test "tests_js/*.test.js"` en **rojo** por los tests nuevos, traza en `progress/impl_F-064.md`
- [x] **T2** (2026-11-26): las funciones puras de `js/sigrid_bandeja.js`; exportar `nombreDeUnidad` y `TEXTO_CRITERIO` de `js/volcado.js` sin cambiar su conducta; `js/api.js` no se toca (R-2 (a)). | Verificación: `node --test "tests_js/*.test.js"` en verde (incluidos `volcado.test.js` y `api.test.js` sin tocar sus aserciones)

**Parar. Review del Bloque B1.**

## Bloque B2 · La página

- [x] **T3** (2026-11-26): tests RED con el componente de verdad (`SigridBandeja.conPanel(Volcado.conPanel(Revision.crearAppRevision(…)))` y un `api` doble), en `tests_js/sigrid_bandeja.test.js`: que la carga pide las dos rutas sin esperar una a otra (la de Sigrid sale antes de que resuelva `revision`) y que un fallo o una espera de Sigrid deja la bandeja y el panel de volcado enteros (R50, R51); que solo «Volver a mirar Sigrid» y el cambio de obra releen, y no un filtro, «Ver más», una acción, la recarga tras un error de acción, `volcadoReleer` ni «Registrar» (R52); el segundo clic de R58 con el **mismo** `cuerpoDeAccion`, y que otra fila, otra vista, recargar o cerrar el detalle lo anulan; la marca de R59 tras una acción, tras un volcado y tras un ensayo con `idempotente`, sin releer, y que «Registrar» no la toca (R-1 (a)); que desplegar la ficha no hace ninguna petición (R60); que cambiar de obra descarta la lista, las fichas y los filtros, y que `sigrid` y `volcado` no se mezclan (`volcado` sigue sin `ficha`, R61). En `tests/test_f064_front.py`: el `<script>` del módulo tras `js/volcado.js`, el selector, las tres vistas, los filtros y la ficha; ningún `x-html` (R66); y `js/sigrid_bandeja.js` dentro de las guardas de F-038/F-040 de rutas, `/revision/normalizar`, `@click`, consola y almacenamiento (R62, R65). | Verificación: `node --test "tests_js/*.test.js"` y `python -m pytest tests/test_f064_front.py` en **rojo**, traza en el informe
- [x] **T4** (2026-11-26): `conPanel` en `js/sigrid_bandeja.js`, los dos enganches y la composición en `js/revision.js` (`cuerpoDeAccion` sin tocar; `design.md` §1), y `bandeja.html` (`design.md` §2); en `tests/test_f040_front.py`, solo añadir `js/sigrid_bandeja.js` a sus guardas. | Verificación: `node --test "tests_js/*.test.js"`; `python -m pytest tests/test_f064_front.py tests/test_f040_front.py tests/test_f038_front.py tests/test_f035_paginas.py tests/test_f035_portal.py`; y, desde la raíz, `python -m pytest tests/test_f035_placeholders_vivos.py`

**Parar. Review del Bloque B2.**

## Bloque B3 · Documentos, mutación y verde

- [x] **T5** (2026-11-26): `docs/ARCHITECTURE.md` (sección «La página de revisión (F-038)» y la de F-065, que nombra la página), el README del front, `docs/INTEGRACION.md` y su copia `azure-apps/postventa_incidencias.md` (R68; en `azure-apps`, el protocolo de `design.md` §6, commit aparte, sin push). | Verificación: `python -m pytest tests/test_f064_front.py`; y, desde `services/postventa-api`, `python -m pytest tests -k documentacion` (trece `test_f0*_documentacion.py` leen `docs/INTEGRACION.md`; `test_f065_documentacion.py` fija la fila de F-065)
- [x] **T6** (2026-11-26; 115 muertos y 3 equivalentes, C-B2-6, a falta de la aceptación del humano): mutación **a mano por familias** sobre `js/sigrid_bandeja.js` y los enganches de `js/revision.js`, como F-038 (Bloque 1 quater) y F-040 (T3, T11), cada mutante con su test asesino y `node --test --test-timeout=60000 …`: el segundo clic (un primer clic que manda, uno en otra fila o vista que manda, Sigrid sin leer que bloquea, `ya_en_sigrid` tratado como aviso), la carga que espera a Sigrid, un fallo de Sigrid que vacía la bandeja, una acción, un filtro, `volcadoReleer` o «Registrar» que releen Sigrid, cada filtro invertido o ignorado (también el de teléfono comparando con los espacios), una línea con el criterio, la severidad o el orden cambiados, la unidad sin nombre, «Ir a la incidencia» de una no cargada, una ficha que pide algo, un campo en blanco que se pinta, un dato que se guarda o que pasa a `volcado`. | Verificación: `progress/mutacion_F-064.md` con cada mutante y su test asesino; ninguno vivo sin aceptación escrita del humano
- [x] **T7** (2026-11-26, líder: `init.sh` en verde sobre `d5be510`): ejecutar `bash harness/init.sh` en verde (**el líder**, P-4). | Verificación: `bash harness/init.sh`

**Parar. Review final de F-064.**

## Bloque B4 · Publicar la página (MANUAL, humano)

- [ ] **T-B4 · MANUAL (humano)**: merge normal a `dev` desde un worktree aparte (el líder, `init.sh` en verde); publicar el front desde una copia limpia de `dev`, **siempre con `-SoloFront`**: `git worktree add --detach ..\postventa-publicar dev`, `powershell -ExecutionPolicy Bypass -File ..\postventa-publicar\infra\desplegar_front.ps1 -SoloFront`, `git worktree remove ..\postventa-publicar`; anotar el commit publicado. | Verificación: MANUAL (humano)

## Bloque B5 · Verificar en producción (MANUAL, humano)

- [ ] **T-B5 · MANUAL (humano)**, en el front publicado, **sin copiar a las notas ningún nombre, teléfono, correo ni descripción**: (1) `bandeja.html?obra=0677`: la lista sale sin esperar a Sigrid; el panel dice cuántas reclamaciones y conflictos, y cuadran con el `resumen` de **esa misma** respuesta (pestaña Red; **[C-1126]** no con la foto de T-A13 de F-065, que es del 2026-10-31); (2) «Ya en Sigrid»: están todas; cada filtro de R55 reduce el «N de M» y «Quitar filtros» lo devuelve; sin ningún botón que escriba; (3) buscar por un propietario y por un teléfono que se vean en la lista: el «N de M» baja; desplegar su ficha sale con el aviso de datos personales y **sin ninguna petición** (pestaña Red); (4) una tarjeta con conflicto enseña su línea; **un** clic en «Aprobar» **no** manda nada (pestaña Red, filtro `acciones`: ninguna petición) y el botón pasa a «Aprobar a pesar del conflicto»; **no** se da el segundo clic: se recarga la página (el segundo clic lo cubren los tests); (5) Red → bloquear la URL `/api/revision/sigrid` y recargar: la bandeja lista, filtra y abre el detalle, el panel de volcado lee su estado y el de Sigrid dice que no ha podido mirar; desbloquear y «Volver a mirar Sigrid»; (6) `bandeja.html?obra=0626`: **[C-1126]** `RS26.10/0074` (F-059, anulado: «No procede») y `RS26.11/0091` (F-040, SAT) salen «Volcada desde el portal»; (7) consola y almacenamiento del navegador (pestaña Aplicación) sin datos de Sigrid, correos ni `oid`; **ningún** «Registrar», ensayo ni volcado en toda la verificación. | Verificación: MANUAL (humano)
