<!-- specs/F-065-revision-sigrid-backend/tasks.md -->
# F-065 · Las reclamaciones de Sigrid en la revisión, en el backend — Tareas

> Tramo A de la spec conjunta de F-064 (Q-1, aprobada por el humano el
> 2026-10-21). **Q-1 a Q-10 aprobadas el 2026-10-21; N-1 a N-3 (`design.md`
> §14.2) esperan el OK del humano** antes del Bloque A2 (y T-A0 puede
> moverlas).
>
> Rama `feature/F-065-revision-sigrid-backend` desde `dev`, base fija anotada
> en `progress/impl_F-065.md` (la usan la guarda de alcance y la mutación).
> Cada bloque es **un encargo** al implementer y termina en **«Parar.
> Review»**. Cada tarea es un commit `F-065 Tn: …`; los tests,
> `test_f065_rN_…`. El implementer **no** ejecuta `bash harness/init.sh`
> (P-4): lo hace el líder al final de cada bloque. Nada se ejecuta contra
> Sigrid ni contra la base desde un puesto de trabajo salvo las tareas
> `MANUAL (humano)`, que son **solo lectura**.
>
> **Datos de prueba** (R39): solo inventados —«Ejemplo …», correos
> `@ejemplo.invalid`, teléfonos `000 000 000`—. Nada copiado de Sigrid.

## Bloque A1 · El script de medición, y medir antes del dominio

- [ ] **T1**: tests RED de `infra/29_reclamaciones_obra_sigrid.ps1`
  (`tests/test_f065_scripts_infra.py`): existe; ASCII sin BOM y CRLF; carga
  `08_lectura_sigrid_comun.ps1`; solo `Invoke-SigridLectura` (ni `sql/write`,
  ni `partes-reclamacion`, ni `concepto-grafico`); todos los valores por `?`;
  ningún valor de pasarela, base, clave ni obra en el texto; ningún
  `Write-Host` de una columna de texto (`cod`, `res`, `resubi`, `valt`, `tex`,
  `nom`, `tel`, `ele`…) ni de una fila: solo recuentos, sí/no y segundos
  (R29); las consultas no nombran `dni`, `esiglog`, `esigpas`, `clamai` ni
  direcciones. | Verificación: `python -m pytest tests/test_f065_scripts_infra.py` (desde `services/postventa-api`) en **rojo**, traza en `progress/impl_F-065.md`
- [ ] **T2**: el script (R29), con los dos SQL de `design.md` §3 en
  here-strings; `-CodigoObra` (con y sin ceros, como el 28), `-MaxFilas 20000`,
  `-Cod` opcional para la ficha; los recuentos de R29, con el parecido de §5.3
  aproximado en PowerShell (dicho en la ayuda); los bytes de la respuesta y los
  segundos; y si la pasarela aceptó la consulta. | Verificación: `python -m pytest tests/test_f065_scripts_infra.py` en verde

**Parar. Review del Bloque A1.**

- [ ] **T-A0 · MANUAL (humano)**, solo lectura, **antes del Bloque A2**:
  ```
  powershell -ExecutionPolicy Bypass -File infra\29_reclamaciones_obra_sigrid.ps1 -CodigoObra 0677 -SigridBaseUrl <raíz de la pasarela> -SigridBaseDatos ruesma
  powershell -ExecutionPolicy Bypass -File infra\29_reclamaciones_obra_sigrid.ps1 -CodigoObra 0626 -SigridBaseUrl <raíz de la pasarela> -SigridBaseDatos ruesma
  powershell -ExecutionPolicy Bypass -File infra\29_reclamaciones_obra_sigrid.ps1 -CodigoObra 0626 -Cod <código RS de una reclamación de la 0626> -SigridBaseUrl <raíz de la pasarela> -SigridBaseDatos ruesma
  ```
  Anotar en `progress/impl_F-065.md` **solo recuentos, sí/no y segundos**:
  filas frente a 20.000, bytes, segundos, si la pasarela aceptó el
  `OUTER APPLY`, la población por estado y antigüedad, por unidad, el ruido de
  R14 y los pares con parecido 40/50/60, `con.fec` frente a `rcp.fec`, y qué
  campos de la ficha vienen rellenos. Con eso el líder lleva al humano N-1
  (¿hace falta paginar?), N-2 (¿umbral 50?) y la columna de fecha; si alguno
  cambia, se enmienda la spec **antes** del Bloque A2. |
  Verificación: MANUAL (humano)

## Bloque A2 · El dominio puro

- [ ] **T3**: tests RED de `domain/models/sigrid_bandeja.py`
  (`tests/test_f065_dominio.py`): R10 (UUID con y sin mayúsculas, `PVI-` sin
  UUID, de otra obra), R11, R12 (los tres avisos), R13, R13 bis, R14 (cada lado
  sin oficio, ubicación vacía, `COCINA`/`Cocina`, `Cocina 1`), R15 (umbral
  justo, 49 y 50, una sola palabra en común con parecido alto, descripción
  vacía o solo de palabras vacías), R16 (las seis situaciones), R17 (las
  severidades, sin corte de fecha, un estado desconocido contado), R18 (tope
  10, orden y total), R21, R36 (tildes, mayúsculas, puntuación, plural, palabras
  vacías, menos de 3 letras, cifras) y los ejemplos E1–E13 de `design.md` §5.4
  tal cual; y que el cruce es por unidad (una obra de 20.000 reclamaciones y
  10.000 incidencias se cruza en un tiempo acotado). Sin red, sin base, sin
  reloj. | Verificación: `python -m pytest tests/test_f065_dominio.py` en **rojo**, traza en el informe
- [ ] **T4**: `domain/models/sigrid_bandeja.py` (`design.md` §10.1), sin tocar
  `revision.py`, `normalizacion.py`, `plantilla_incidencias.py` ni
  `volcado.py`. | Verificación: `python -m pytest tests/test_f065_dominio.py` en verde

**Parar. Review del Bloque A2.**

## Bloque A3 · Las consultas y el adaptador

- [ ] **T5**: tests RED (`tests/test_f065_consulta.py`,
  `tests/test_f065_adaptador.py`): los dos SQL carácter a carácter e
  **idénticos** a los del script 29; los parámetros en orden; las columnas de
  R6 en el listado y la lista cerrada de R33 en la ficha, y ninguna prohibida;
  el mapeo (columnas exactas, `obra_ref` y `cod` obligatorios, `YYYYMMDD` a
  fecha, `0` a nulo, un entero imposible a error **sin la fila**); las filas
  sin valores en su `repr` (R40); el adaptador: puerta de entorno sin abrir
  conexión (R2), `max_rows` 20.000 en el listado y 2 en la ficha, techo y
  `truncated` (R8), reintento de lo transitorio, solo `/api/sql/read` (R27), y
  el log con obra, filas, techo y segundos y **nada más** (R25, R38). La
  fábrica, con sus dos puertas en orden. | Verificación: `python -m pytest tests/test_f065_consulta.py tests/test_f065_adaptador.py` en **rojo**, traza en el informe
- [ ] **T6**: `domain/ports/reclamaciones_obra.py`,
  `infrastructure/sigrid/consultas_reclamaciones_obra.py`,
  `infrastructure/sigrid/reclamaciones_obra.py` (hereda
  `AdaptadorCatalogoSigridApi` **sin tocarlo**, `design.md` §2) y
  `construir_reclamaciones_obra` en `fabrica.py`. | Verificación: los dos ficheros de T5 en verde y `python -m pytest tests/test_f036_adaptador_catalogo.py tests/test_f056_ubicaciones.py` sin cambios

**Parar. Review del Bloque A3.**

## Bloque A4 · La aplicación, el borde y las rutas

- [ ] **T7**: tests RED (`tests/test_f065_aplicacion.py`,
  `tests/test_f065_http.py`, `tests/test_f065_datos_personales.py`): en el
  listado, el orden de lecturas, **una** de la base y **como mucho una** de
  Sigrid (R3), 409 por la bandeja sin leer Sigrid (R4), 409 al techo sin
  cruzar (R8), 409 `obra_ambigua` y 200 vacío (R9), 400 sin construir nada
  (R1), Sigrid antes que la base (R2), la forma de R20 y el orden de R21, nada
  de `oid`, correo, `ide` ni `obride` (R22), la traducción de R23 y la línea
  `F-065 sigrid de la bandeja` sin textos ni códigos (R24); en la ficha, R32
  (400 por `cod`, una lectura, sin base), R34 (200, 404, 409, 503) y su línea
  sin el código ni datos (R38); `Cache-Control: no-store` en las dos y en
  ninguna otra ruta (R35); que con una ficha inventada en el doble, **ningún**
  registro de log de ninguna de las dos rutas contiene ninguno de sus valores
  (R38); que nada se escribe en la base (R37: el doble de `RevisionPort` no
  recibe ninguna escritura); que los ficheros de tests, `specs/` y `progress/`
  de F-065 solo traen correos `@ejemplo.invalid` (R39); y que el listado, el
  historial, las acciones, la normalización y el volcado responden y registran
  igual (R26: sus tests sin tocar). | Verificación: `python -m pytest tests/test_f065_aplicacion.py tests/test_f065_http.py tests/test_f065_datos_personales.py` en **rojo**, traza en el informe
- [ ] **T8**: `application/pipelines/sigrid_bandeja.py`,
  `interface_adapters/api/sigrid_bandeja.py`, los tres errores en
  `errores.py`, las dos rutas y `_json_sin_cache` en `function_app.py` (con su
  párrafo de cabecera). | Verificación: los tres ficheros de T7 en verde y `python -m pytest` del servicio entero en verde
- [ ] **T9**: la guarda de alcance (`tests/test_f065_alcance_cerrado.py`, base
  fija del tramo, como las de F-056/F-059/F-060): solo cambian los ficheros de
  `design.md` §9.1–9.2; lo de §9.3 intacto; ninguna variable, DDL ni
  dependencia nueva; ninguna pieza nueva nombra otra ruta de la pasarela que
  `sql/read` ni importa las escrituras (R26–R28); con su control no ciego. |
  Verificación: `python -m pytest tests/test_f065_alcance_cerrado.py` en verde

**Parar. Review del Bloque A4.**

## Bloque A5 · Los documentos

- [ ] **T10**: tests (`tests/test_f065_documentacion.py`) y los documentos de
  R30: `docs/ARCHITECTURE.md`, `docs/INTEGRACION.md`,
  `azure-apps/postventa_incidencias.md` y la fila de consumidores de
  `azure-apps/sigrid_api.md` (los de `azure-apps/` con su propio commit local
  en ese repositorio). Que dicen que hay datos personales, dónde se enseñan y
  dónde no van. | Verificación: `python -m pytest tests/test_f065_documentacion.py` en verde

**Parar. Review del Bloque A5.**

## Bloque A6 · Mutación y verde

- [ ] **T11**: la campaña de mutación, cada superviviente con su test o su
  justificación (`critico`: cero sin la aceptación escrita del humano), y
  «Evidencias» con los cuatro números y los workers. |
  Verificación: `python -m harness.mutacion --feature F-065 --base <base fija>` → `progress/mutacion_F-065.md`
- [ ] **T12**: ejecutar `bash harness/init.sh` en verde (**el líder**, P-4). |
  Verificación: `bash harness/init.sh`

**Parar. Review final de F-065.**

## Bloque A7 · Publicar y verificar en producción (MANUAL, humano; solo lectura)

- [ ] **T-A11 · MANUAL (humano)**: merge normal a `dev` desde un worktree
  aparte (el líder) y publicar el backend desde un worktree limpio de `dev`,
  con los mismos parámetros que el último despliegue:
  ```
  git worktree add --detach ..\postventa-publicar dev
  powershell -ExecutionPolicy Bypass -File ..\postventa-publicar\infra\desplegar_backend.ps1
  git worktree remove ..\postventa-publicar
  ```
  Sin DDL. Anotar el commit publicado. **Vuelta atrás**: publicar el anterior
  con el mismo mecanismo; es segura (las rutas solo leen y no dejan nada). |
  Verificación: MANUAL (humano)
- [ ] **T-A12 · MANUAL (humano)**, **antes**: el script 29 para la 0677 y la
  0626 (los dos primeros comandos de T-A0); y en la consola del navegador (F12)
  en una pestaña del front publicado:
  `fetch('/api/revision?obra=0677').then(r => r.json()).then(d => console.log(JSON.stringify(d.resumen)))`.
  Solo recuentos. | Verificación: MANUAL (humano)
- [ ] **T-A13 · MANUAL (humano)**, el listado, en la misma consola:
  ```
  fetch('/api/revision/sigrid?obra=0677').then(r => r.json()).then(d => console.log(JSON.stringify(d.resumen)))
  fetch('/api/revision/sigrid?obra=0626').then(r => r.json()).then(d => console.log(JSON.stringify({resumen: d.resumen, emparejadas: d.reclamaciones.filter(x => x.incidencia_id).map(x => x.cod), hallazgos: d.hallazgos.map(h => [h.tipo, h.severidad, h.sigrid_cod])})))
  ```
  Pasa si `reclamaciones` y `por_estado` cuadran con T-A12 (salvo actividad de
  Posventa, anotada por estado); en la 0626, `RS26.10/0074` sale emparejada y
  sin `volcada_no_encontrada`, y `RS26.09/0439` con `referencia_desconocida`.
  Anotar solo recuentos y códigos `RS`. | Verificación: MANUAL (humano)
- [ ] **T-A14 · MANUAL (humano)**, la ficha y los errores, sin copiar ningún
  valor a las notas:
  ```
  fetch('/api/revision/sigrid/reclamacion?obra=0626&cod=' + encodeURIComponent('RS26.10/0074')).then(r => { console.log(r.status, r.headers.get('cache-control')); return r.json(); }).then(d => console.log(Object.keys(d.ficha).filter(k => d.ficha[k] !== null)))
  fetch('/api/revision/sigrid/reclamacion?obra=0626&cod=NOEXISTE').then(r => console.log(r.status))
  fetch('/api/revision/sigrid?obra=%25%25').then(r => console.log(r.status))
  ```
  Pasa con `200 no-store` y la lista de **nombres** de campo rellenos, `404` y
  `400`. | Verificación: MANUAL (humano)
- [ ] **T-A15 · MANUAL (humano)**, tiempos y logs: diez cargas del listado de
  la 0677 y tres fichas; en Application Insights (Logs):
  ```
  traces
  | where timestamp > ago(1h)
  | where message startswith "F-065" or message startswith "F-060 tiempos del listado"
  | project timestamp, message
  | order by timestamp desc
  ```
  Anotar p50 y máximo de las dos rutas y de `sigrid.leer`, y comprobar que
  **ninguna** línea lleva un texto, un nombre, un teléfono, un correo, una
  referencia, un código `RS` ni un `oid`. | Verificación: MANUAL (humano)
- [ ] **T-A16 · MANUAL (humano)**, **después**: repetir T-A12; mismos
  recuentos salvo la actividad de Posventa. | Verificación: MANUAL (humano)
