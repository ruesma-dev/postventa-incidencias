<!-- specs/F-064-bandeja-con-sigrid/tasks.md -->
# F-064 · La bandeja enseña también las incidencias que ya están en Sigrid y los conflictos con lo importado — Tareas

> **PENDIENTE DE APROBACIÓN (PARADA 1).** Escritas con las recomendaciones de
> `design.md` §14. Dos tramos (Q-1): el **A** (backend, ficha nueva **F-0NN**,
> número del líder) y el **B** (página, **F-064**). Cada bloque es **un
> encargo** al implementer y termina en **«Parar. Review»**: el implementer no
> sigue al bloque siguiente sin el veredicto del reviewer. Cada tarea es un
> commit `F-0NN Tn: …` (tramo A) o `F-064 Tn: …` (tramo B). Los tests llevan el
> prefijo de su ficha (`test_f0NN_rN_…`, `test_f064_rN_…`).
>
> El implementer **no** ejecuta `bash harness/init.sh` (P-4): lo hace el líder
> al final de cada bloque. Nada de esta lista se ejecuta contra Sigrid ni
> contra la base desde un puesto de trabajo salvo las tareas `MANUAL
> (humano)`, que son **solo lectura**.

---

# Tramo A · backend (F-0NN)

Rama `feature/F-0NN-<slug>` desde `dev`, base fija anotada en
`progress/impl_F-0NN.md` (la usan la guarda de alcance y la mutación).

## Bloque A1 · El script de medición, y medir antes de cerrar los criterios

- [ ] **T1**: tests RED de `infra/29_reclamaciones_obra_sigrid.ps1`
  (`tests/test_f0NN_scripts_infra.py`): existe; ASCII sin BOM y CRLF; carga
  `08_lectura_sigrid_comun.ps1`; solo `Invoke-SigridLectura` (ninguna ruta de
  escritura, ni `sql/write`, ni `partes-reclamacion`); todos los valores por
  `?`; ningún valor de pasarela, base, clave ni código de obra en el texto;
  ningún `Write-Host` de `cod`, `res`, `resubi`, `valt` ni de una fila (solo
  recuentos, R29); el SQL contiene las columnas de R6 y ninguna de las
  prohibidas. | Verificación: `python -m pytest tests/test_f0NN_scripts_infra.py` (desde `services/postventa-api`) en **rojo**, con la traza en `progress/impl_F-0NN.md`
- [ ] **T2**: el script (R29), con el SQL de `design.md` §3.1 en un
  here-string, `-CodigoObra` (las dos formas, con y sin ceros, como el 28),
  `-MesesCerradas 12`, `-MaxFilas 5000` (para medir **por encima** del techo
  de 1.000 y decir si se pasaría), y los recuentos de R29 (la clave de
  ubicación aproximada con `Trim().ToLowerInvariant()`, dicho en la ayuda).
  Imprime también los segundos de la consulta y si la pasarela la aceptó. |
  Verificación: `python -m pytest tests/test_f0NN_scripts_infra.py` en verde

**Parar. Review del Bloque A1.**

- [ ] **T-A0 · MANUAL (humano)**, solo lectura, **antes del Bloque A2**: la
  población real, para cerrar Q-2 y Q-3 con datos (`design.md` §3, §5.3).
  ```
  powershell -ExecutionPolicy Bypass -File infra\29_reclamaciones_obra_sigrid.ps1 -CodigoObra 0677 -SigridBaseUrl <raíz de la pasarela> -SigridBaseDatos ruesma
  powershell -ExecutionPolicy Bypass -File infra\29_reclamaciones_obra_sigrid.ps1 -CodigoObra 0626 -SigridBaseUrl <raíz de la pasarela> -SigridBaseDatos ruesma
  ```
  Anotar en `progress/impl_F-0NN.md`, **solo recuentos**: filas por estado,
  cerradas por tramo, sin oficio, sin ubicación, `PVI-`, grupos repetidos y sus
  filas, si pasaría del techo de 1.000, segundos, y si la pasarela aceptó el
  `OUTER APPLY`. Con eso el líder confirma con el humano Q-2 (12 meses), el
  ruido de R14 (Q-3) y la columna de fecha (`con.fec` o `rcp.fec`); si alguno
  cambia, se enmienda la spec **antes** del Bloque A2. |
  Verificación: MANUAL (humano)

  *Si se quiere un primer número antes incluso de aprobar la spec*, el script
  que ya existe da las reclamaciones por unidad, de todos los estados (una
  cota superior):
  `powershell -ExecutionPolicy Bypass -File infra\24_ubicacion_sigrid.ps1 -CodigoObra 0677 -SigridBaseUrl <raíz de la pasarela> -SigridBaseDatos ruesma`

## Bloque A2 · El dominio puro

- [ ] **T3**: tests RED de `domain/models/sigrid_bandeja.py`
  (`tests/test_f0NN_dominio.py`), uno o más por requisito: R7 (corte, 29-feb,
  fin de mes), R10 (UUID con y sin mayúsculas, `PVI-` sin UUID, de otra obra),
  R11, R12 (los tres avisos), R13, R13 bis, R14 (cada lado sin oficio,
  ubicación vacía, `COCINA`/`Cocina`, `Cocina 1`), R15 (tildes, puntuación
  final, descripción vacía), R16 (las seis situaciones), R17 (las cinco
  severidades y un estado desconocido contado), R18 (tope 10, orden y total),
  R21 (orden), y los ejemplos E1–E13 de `design.md` §5.1 tal cual. Sin red,
  sin base, sin reloj. | Verificación: `python -m pytest tests/test_f0NN_dominio.py` en **rojo**, traza en el informe
- [ ] **T4**: `domain/models/sigrid_bandeja.py` (`design.md` §10.1), sin
  tocar `revision.py`, `normalizacion.py`, `plantilla_incidencias.py` ni
  `volcado.py`. | Verificación: `python -m pytest tests/test_f0NN_dominio.py` en verde

**Parar. Review del Bloque A2.**

## Bloque A3 · La consulta y el adaptador

- [ ] **T5**: tests RED (`tests/test_f0NN_consulta.py`,
  `tests/test_f0NN_adaptador.py`): el SQL carácter a carácter y **idéntico**
  al del script 29 (R29), los nueve parámetros en orden, las columnas de R6 y
  ninguna prohibida (R6), el mapeo (diez columnas, `obra_ref` y `cod`
  obligatorios, `YYYYMMDD` a fecha, `0` a nulo, un entero imposible a error sin
  la fila); el adaptador: puerta de entorno fuera de `dev`/`pro` sin abrir
  conexión (R2), `max_rows` 1.000 y techo marcado (R8), `truncated` por debajo
  = 503, reintento de lo transitorio, solo `/api/sql/read` (R27), el log con
  obra, filas, techo y segundos y **nada más** (R25: ni `cod`, ni `res`, ni
  `resubi`, ni la referencia, ni `obride`); la fábrica con las dos puertas en
  orden. | Verificación: `python -m pytest tests/test_f0NN_consulta.py tests/test_f0NN_adaptador.py` en **rojo**, traza en el informe
- [ ] **T6**: `domain/ports/reclamaciones_obra.py`,
  `infrastructure/sigrid/consultas_reclamaciones_obra.py`,
  `infrastructure/sigrid/reclamaciones_obra.py` (hereda
  `AdaptadorCatalogoSigridApi` sin tocarlo) y `construir_reclamaciones_obra`
  en `infrastructure/sigrid/fabrica.py`. | Verificación: los dos ficheros de T5 en verde y `python -m pytest tests/test_f036_adaptador_catalogo.py tests/test_f056_ubicaciones.py` sin cambios

**Parar. Review del Bloque A3.**

## Bloque A4 · La aplicación, el borde y la ruta

- [ ] **T7**: tests RED (`tests/test_f0NN_aplicacion.py`,
  `tests/test_f0NN_http.py`): el orden de lecturas y que son **una** de la base
  y **como mucho una** de Sigrid (R3), 409 por la bandeja sin leer Sigrid (R4),
  409 al techo sin cruzar (R8), 409 `obra_ambigua` y 200 vacío (R9); la ruta:
  400 sin construir nada (R1), construir Sigrid antes que la base (R2), la
  forma entera de la respuesta (R20), el orden (R21), nada de `oid`, correo,
  `ide`, `obride` ni columnas prohibidas en ninguna respuesta ni error (R22),
  la traducción de R23, la línea `F-064 sigrid de la bandeja` con 200 y con
  error y sin textos ni códigos de reclamación (R24); y que
  `GET /api/revision`, el historial, las acciones, la normalización y el
  volcado responden y registran exactamente igual (R26: los tests de F-056,
  F-059 y F-060 sin tocar). | Verificación: `python -m pytest tests/test_f0NN_aplicacion.py tests/test_f0NN_http.py` en **rojo**, traza en el informe
- [ ] **T8**: `application/pipelines/sigrid_bandeja.py`,
  `interface_adapters/api/sigrid_bandeja.py`, `ReclamacionesSinVerificar` en
  `domain/models/errores.py` y la ruta `revision/sigrid` en `function_app.py`
  (con su párrafo de cabecera). | Verificación: los dos ficheros de T7 en verde y `python -m pytest` del servicio entero en verde
- [ ] **T9**: la guarda de alcance (`tests/test_f0NN_alcance_cerrado.py`, con la
  base fija del tramo, como las de F-056/F-059/F-060): solo cambian los
  ficheros de `design.md` §9.1–9.2; `revision.py` (dominio, aplicación y
  borde), el volcado, `catalogo_obra.py`, `tiempos.py`, `settings.py` y `sql/`
  intactos; ninguna variable de entorno, DDL ni dependencia nueva; ninguna pieza
  nueva nombra otra ruta de la pasarela que `sql/read` ni importa las
  escrituras (R26–R28); con su control no ciego. | Verificación: `python -m pytest tests/test_f0NN_alcance_cerrado.py` en verde

**Parar. Review del Bloque A4.**

## Bloque A5 · Los documentos

- [ ] **T10**: tests (`tests/test_f0NN_documentacion.py`) y los documentos de
  R30: `docs/ARCHITECTURE.md` (sección nueva y fila `sigrid-api`),
  `docs/INTEGRACION.md` (§1 la cuarta lectura, §4 «ninguna»),
  `azure-apps/postventa_incidencias.md` y la fila de consumidores de
  `azure-apps/sigrid_api.md` (los dos de `azure-apps/` con su propio commit en
  ese repositorio, local). | Verificación: `python -m pytest tests/test_f0NN_documentacion.py` en verde

**Parar. Review del Bloque A5.**

## Bloque A6 · Mutación y verde

- [ ] **T11**: la campaña de mutación, con cada superviviente con su test nuevo
  o su justificación (nivel `critico`: cero sin la aceptación escrita del
  humano), y la sección «Evidencias» con los cuatro números y los workers. |
  Verificación: `python -m harness.mutacion --feature F-0NN --base <base fija>` → `progress/mutacion_F-0NN.md`
- [ ] **T12**: ejecutar `bash harness/init.sh` en verde (**el líder**, P-4). |
  Verificación: `bash harness/init.sh`

**Parar. Review final del tramo A.**

## Bloque A7 · Publicar y verificar en producción (MANUAL, humano; solo lectura)

- [ ] **T-A11 · MANUAL (humano)**: con la review final APROBADA, merge normal a
  `dev` desde un worktree aparte (el líder) y publicar el backend desde un
  worktree limpio de `dev`, con los mismos parámetros que el último despliegue:
  ```
  git worktree add --detach ..\postventa-publicar dev
  powershell -ExecutionPolicy Bypass -File ..\postventa-publicar\infra\desplegar_backend.ps1
  git worktree remove ..\postventa-publicar
  ```
  Sin DDL. Anotar el commit publicado. **Vuelta atrás**: publicar el commit
  anterior con el mismo mecanismo; es segura (la ruta solo lee y no deja
  nada). | Verificación: MANUAL (humano)
- [ ] **T-A12 · MANUAL (humano)**, **antes**: el script 29 para la 0677 y la
  0626 (los comandos de T-A0); y desde la consola del navegador (F12) en una
  pestaña del front publicado, el resumen del listado:
  `fetch('/api/revision?obra=0677').then(r => r.json()).then(d => console.log(JSON.stringify(d.resumen)))`.
  Solo recuentos. | Verificación: MANUAL (humano)
- [ ] **T-A13 · MANUAL (humano)**, la ruta, en la misma consola:
  ```
  fetch('/api/revision/sigrid?obra=0677').then(r => r.json()).then(d => console.log(JSON.stringify(d.resumen)))
  fetch('/api/revision/sigrid?obra=0626').then(r => r.json()).then(d => console.log(JSON.stringify({resumen: d.resumen, emparejadas: d.reclamaciones.filter(x => x.incidencia_id).map(x => x.cod), hallazgos: d.hallazgos.map(h => [h.tipo, h.severidad, h.sigrid_cod])})))
  ```
  Pasa si: `reclamaciones` y `por_estado` cuadran con el script 29 de T-A12
  (salvo actividad de Posventa entre medias, anotada por estado); en la 0626,
  `RS26.10/0074` sale **emparejada** y sin `volcada_no_encontrada`, y
  `RS26.09/0439` sale con `referencia_desconocida`. Anotar solo recuentos y
  códigos `RS`, nunca descripciones. | Verificación: MANUAL (humano)
- [ ] **T-A14 · MANUAL (humano)**, los errores:
  `fetch('/api/revision/sigrid?obra=%25%25').then(r => console.log(r.status))`
  (400); y con un código que el script 29 confirme sin filas,
  `fetch('/api/revision/sigrid?obra=<código sin filas>').then(r => r.json()).then(d => console.log(d.resumen.reclamaciones))`
  (200 y 0). | Verificación: MANUAL (humano)
- [ ] **T-A15 · MANUAL (humano)**, tiempos y logs: diez cargas seguidas de
  T-A13 para la 0677 y, en Application Insights (Logs):
  ```
  traces
  | where timestamp > ago(1h)
  | where message startswith "F-064 sigrid de la bandeja" or message startswith "F-060 tiempos del listado"
  | project timestamp, message
  | order by timestamp desc
  ```
  Anotar p50 y máximo de la ruta nueva y de `sigrid.leer`, y comprobar que
  **ninguna** línea lleva una descripción, una ubicación, un código `RS`, una
  referencia, un correo ni un `oid`. | Verificación: MANUAL (humano)
- [ ] **T-A16 · MANUAL (humano)**, **después**: repetir T-A12. El resumen del
  listado es el mismo (la ruta no escribe) y el script da los mismos recuentos
  salvo la actividad de Posventa. | Verificación: MANUAL (humano)

---

# Tramo B · la página (F-064)

Rama `feature/F-064-bandeja-con-sigrid` **rehecha desde `dev`** cuando el tramo
A y F-038 estén mergeados (la de esta spec solo lleva los documentos).

## Bloque B1 · Lo puro y la API

- [ ] **T1**: tests RED (`tests_js/sigrid_bandeja.test.js`,
  `tests_js/api.test.js`): `presentarSigrid` (conteos, emparejadas, el nombre
  de la unidad del catálogo o su código, el orden), `lineaDeHallazgo` con un
  texto por cada tipo, criterio y severidad (los de R55, y que no lea nada que
  no venga en la respuesta), `etiquetaEstadoSigrid` (los cinco y uno
  desconocido), `textoDelPanel` (leyendo, 409 al techo, 409 obra ambigua, 503,
  sin respuesta), `necesitaSegundoClic` (sin hallazgos, solo avisos, un
  conflicto, segundo clic en la misma fila, clic en otra fila), la paginación
  de «Ya en Sigrid», los pares de «Conflictos» con «Ir a la incidencia» solo si
  está cargada (R53–R57, R60); y `sigridDeLaBandeja` con reintentos de lectura
  (R61). | Verificación: `node --test "tests_js/*.test.js"` (desde `services/postventa-front`) en **rojo**, traza en `progress/impl_F-064.md`
- [ ] **T2**: `js/sigrid_bandeja.js` y `sigridDeLaBandeja` en `js/api.js`. |
  Verificación: `node --test "tests_js/*.test.js"` en verde

**Parar. Review del Bloque B1.**

## Bloque B2 · La página

- [ ] **T3**: tests RED: en `tests_js/revision.test.js`, que la carga pide las
  dos rutas sin esperar una a otra y que un fallo de Sigrid deja la bandeja
  entera (R50, R51), que solo «Volver a mirar Sigrid» y el cambio de obra
  releen (R52), el segundo clic de R57 con el **mismo** `cuerpoDeAccion`, y la
  marca de R58; en `tests/test_f064_front.py`, el `<script>` del módulo, el
  selector y las tres vistas, ninguna ruta de escritura nueva ni llamada a
  `POST /api/revision/normalizar` (R62), y nada de Sigrid a `console` ni al
  almacenamiento (R59). | Verificación: `node --test "tests_js/*.test.js"` y `python -m pytest tests/test_f064_front.py` en **rojo**, traza en el informe
- [ ] **T4**: `js/revision.js` (el componente; `cuerpoDeAccion` sin tocar) y
  `bandeja.html` (panel, selector, vistas y líneas por tarjeta). |
  Verificación: `node --test "tests_js/*.test.js"`, `python -m pytest tests/test_f064_front.py tests/test_f038_front.py tests/test_f035_paginas.py tests/test_f035_portal.py` y, desde la raíz, `python -m pytest tests/test_f035_placeholders_vivos.py`

**Parar. Review del Bloque B2.**

## Bloque B3 · Documentos, mutación y verde

- [ ] **T5**: `docs/ARCHITECTURE.md` (la sección de la página de revisión), el
  README del front y `azure-apps/postventa_incidencias.md` (R63). |
  Verificación: `python -m pytest tests/test_f064_front.py`
- [ ] **T6**: mutación, la de la herramienta y las mutaciones a mano por
  familias como F-038 (Bloque 1 quater), cada una con `node --test
  --test-timeout=60000 …`: el segundo clic (un primer clic que manda, un
  segundo en otra fila que manda), la carga que espera a Sigrid, un fallo de
  Sigrid que vacía la bandeja, una acción que relee Sigrid, una línea con el
  criterio o la severidad cambiados, la unidad sin nombre, la vista de
  conflictos con «Ir a la incidencia» de una no cargada. |
  Verificación: `python -m harness.mutacion --feature F-064 --base <base fija>` → `progress/mutacion_F-064.md`
- [ ] **T7**: ejecutar `bash harness/init.sh` en verde (**el líder**, P-4). |
  Verificación: `bash harness/init.sh`

**Parar. Review final del tramo B.**

## Bloque B4 · Publicar la página (MANUAL, humano)

- [ ] **T-B4 · MANUAL (humano)**: merge normal a `dev` desde un worktree aparte
  (el líder); publicar el front desde un worktree limpio de `dev`, **siempre
  con `-SoloFront`**:
  ```
  git worktree add --detach ..\postventa-publicar dev
  powershell -ExecutionPolicy Bypass -File ..\postventa-publicar\infra\desplegar_front.ps1 -SoloFront
  git worktree remove ..\postventa-publicar
  ```
  Anotar el commit publicado. | Verificación: MANUAL (humano)

## Bloque B5 · Verificar en producción (MANUAL, humano)

- [ ] **T-B5 · MANUAL (humano)**, en el front publicado, sin nombres ni
  descripciones en las notas:
  1. `bandeja.html?obra=0677`: la lista sale sin esperar a Sigrid; el panel
     dice cuántas reclamaciones y conflictos, y cuadran con T-A13.
  2. «Ya en Sigrid»: solo lectura, sin ningún botón que escriba.
  3. Una tarjeta con conflicto enseña su línea; **un** clic en «Aprobar» **no**
     manda nada (pestaña Red, filtro `acciones`: ninguna petición) y el botón
     pasa a «Aprobar a pesar del conflicto». **No** se da el segundo clic: se
     recarga la página. (El segundo clic lo cubren los tests.)
  4. Herramientas del navegador → Red → bloquear la URL `/api/revision/sigrid`
     y recargar: la bandeja lista, filtra y abre el detalle; el panel dice que
     no ha podido mirar Sigrid. Desbloquear y «Volver a mirar Sigrid»: aparece.
  5. `bandeja.html?obra=0626`: `RS26.10/0074` sale «Volcada desde el portal»
     en «Ya en Sigrid».
  6. Consola y almacenamiento del navegador sin textos de Sigrid, códigos `RS`
     guardados, correos ni `oid`.
  | Verificación: MANUAL (humano)
