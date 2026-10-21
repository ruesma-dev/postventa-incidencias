<!-- specs/F-064-bandeja-con-sigrid/design.md -->
# F-064 · La bandeja enseña también las incidencias que ya están en Sigrid y los conflictos con lo importado — Diseño

> **PENDIENTE DE APROBACIÓN (PARADA 1).** Las decisiones abiertas están en
> §14 (Q-1 a Q-10), cada una con su recomendación y sus alternativas. Lo que
> sigue está escrito con las recomendaciones.
>
> Base: `dev` `383bfd5`. Documentos contra los que se diseña:
> `docs/ARCHITECTURE.md` (secciones de F-036, F-056, F-038, F-060 y F-059, y
> «Acceso a datos y sistemas externos»), `docs/CONVENTIONS.md`,
> `CHECKPOINTS.md`, `docs/referencia/03_modelo_posventa_sigrid.md`,
> `azure-apps/sigrid_api.md` (§6, §8.9, §9) y `azure-apps/sigrid_tablas.md`
> (`con`, `rcp`, `conext`, `upv`, `auxofc`). **No se ha consultado Sigrid ni la
> base**: lo que haga falta medir está en `tasks.md` como `MANUAL (humano)`.

## 0 · En una página

- **Una ruta nueva de solo lectura**, `GET /api/revision/sigrid?obra=`, que
  lee la bandeja de la obra (PostgreSQL, como el listado) y **una** consulta de
  Sigrid con las reclamaciones de la obra —abiertas, cerradas recientes y las
  nuestras (`PVI-`)—, las **empareja** con la bandeja por la referencia y
  **cruza** las demás con tres criterios. Devuelve las reclamaciones y los
  **hallazgos** (conflictos y avisos).
- **Es aparte del listado a propósito** (Q-5): el listado ya tarda ≈ 5 s y no
  se le añade nada; si Sigrid no responde, la bandeja sigue funcionando y solo
  el panel de Sigrid dice que no ha podido mirar.
- **Un conflicto avisa, no bloquea** (Q-4): el backend no gana motivo de no
  aprobable; la página pide un **segundo clic** para aprobar una incidencia con
  un conflicto.
- **Partida en dos tramos** (Q-1): backend (ficha nueva F-0NN) primero; la
  página (F-064) después de F-038 en `done` y antes de F-040.

## 1 · El límite de servicio y la partición (Q-1)

Leer Sigrid y cruzar es del **backend** (`services/postventa-api`: es el único
que habla con `sigrid-api` y el dueño de las reglas de la bandeja);
enseñarlo es del **front** (`services/postventa-front`, `bandeja.html`). Una
ficha no mezcla dos servicios (`CLAUDE.md`, LÍMITE DE SERVICIO), así que se
parte, con el precedente de F-056/F-038 y F-059/F-040:

| Tramo | Ficha | Servicio | Requisitos | Bloqueada por |
|---|---|---|---|---|
| A · backend | **nueva, F-0NN** (número del líder) | `postventa-api`, `infra/`, documentos | R1–R31 | nada (F-056, F-059 y F-060 ya en `dev`) |
| B · página | **F-064** | `postventa-front` | R50–R64 | tramo A **y F-038 en `done`** |

**Orden**: F-038 (Bloques 2–4, sus MANUAL) → **tramo A** → **F-064** →
F-040. El tramo A no toca `bandeja.html` ni `js/revision.js`, así que podría
implementarse mientras F-038 espera sus verificaciones manuales; pero
`init.sh` solo admite una feature `in_progress`, y eso lo decide el líder.
F-040 (el panel de volcado) también toca `bandeja.html`: ir detrás de F-064 es
la decisión del humano del 2026-10-20.

**Nada de otro proyecto**: `sigrid-api` ya sirve `sql/read` y no se le pide
nada; el portal corporativo no cambia.

## 2 · Encaje en la arquitectura

La misma hexagonal de F-056 y F-060:

```
GET /api/revision/sigrid?obra=
  interface_adapters/api/sigrid_bandeja.py   valida la obra, construye (Sigrid → base), mide, serializa
    application/pipelines/sigrid_bandeja.py  mirar_sigrid: base → (tope) → Sigrid → (techo, obras) → cruzar
      domain/models/sigrid_bandeja.py        puro: corte, referencia, emparejar, criterios, severidad, orden
      domain/ports/reclamaciones_obra.py     ReclamacionesObraPort (nuevo) + RevisionPort (F-056, sin cambiar)
    infrastructure/sigrid/reclamaciones_obra.py           hereda AdaptadorCatalogoSigridApi (F-036) sin tocarlo
    infrastructure/sigrid/consultas_reclamaciones_obra.py el SQL, puro, comprobado carácter a carácter
```

- **Dominio sin infraestructura**: el módulo nuevo importa solo del dominio
  (`revision.py` para `estado_de` y `valores_vigentes`, `normalizacion.py` para
  `clave_de_ubicacion`, `plantilla_incidencias.py` para `normalizar_para_clave`,
  `volcado.py` para `PREFIJO_REFERENCIA`). **No modifica** ninguno de ellos.
- **El adaptador hereda** el de F-036, como `ubicaciones_validas.py` (F-056):
  la misma puerta de entorno, el mismo cliente, los mismos reintentos, el mismo
  techo y los mismos errores (`CatalogoNoDisponible` → 503). Solo es suyo el
  SQL, el mapeo y el log.
- **Sin DDL**: no se guarda nada. **Sin variables nuevas**: tipo, zona,
  tiempo y reintentos son los de siempre (`SIGRID_TIP_RECLAMACION`,
  `SIGRID_ZONA_HORARIA`, `SIGRID_TIMEOUT_S`, `SIGRID_REINTENTOS`).

## 3 · Qué se lee de Sigrid (Q-2)

### 3.1 · La consulta (`infrastructure/sigrid/consultas_reclamaciones_obra.py`)

```sql
SELECT v.obride, c.cod, e.cod, c.fec, u.cod, a.cod, a.res, r.resubi, c.res, p.valt
FROM dbo.rcp r
JOIN dbo.con c ON c.ide = r.ide
JOIN dbo.upv v ON v.ide = r.upvide
JOIN dbo.con u ON u.ide = v.ide
JOIN dbo.con o ON o.ide = v.obride
LEFT JOIN dbo.conest e ON e.tip = c.tip AND e.est = c.est
LEFT JOIN dbo.auxofc a ON a.ide = r.ofcide
OUTER APPLY (SELECT TOP 1 x.valt FROM dbo.conext x
             WHERE x.conide = c.ide AND x.cod = ? AND x.valt LIKE ?
             ORDER BY x.ide) p
WHERE c.tip = ? AND LTRIM(RTRIM(o.cod)) = ?
  AND (e.cod IN (?, ?) OR (e.cod IN (?, ?) AND c.fec >= ?) OR p.valt IS NOT NULL)
ORDER BY c.cod
```

Parámetros, en orden: `RCPCLI`, `PVI-%`, el tipo (`SIGRID_TIP_RECLAMACION`),
la obra normalizada, `SAT`, `PTE`, `TER`, `CER` y la fecha de corte como entero
`YYYYMMDD`.

- **Por qué así**: parte de `rcp` (la extensión 1:1 de la reclamación,
  `docs/referencia/03` §1) y sube a la obra por la UPV, como
  `24_ubicacion_sigrid.ps1` y `28_volcado_lectura_sigrid.ps1`; el filtro de
  obra es el **mismo** que el de las unidades de F-036
  (`LTRIM(RTRIM(o.cod)) = ?`), así que lo que casa con el catálogo casa aquí.
- **La referencia** es la de `28_volcado_lectura_sigrid.ps1` (Q2), pero dentro
  de un `OUTER APPLY … TOP 1`: un `LEFT JOIN` a `conext` duplicaría la
  reclamación si tuviera dos filas `RCPCLI`, y el `LIKE 'PVI-%'` hace que una
  referencia que **no** es nuestra (Posventa puede usar ese campo a mano para
  una referencia del cliente) **no se lea nunca**: sale `NULL`.
- **Los estados, por código** (`conest.cod`), nunca por número (C3). La
  población medida en F-008 es `SAT` 1.989, `PTE` 1.011, `TER` 3.757, `NPR`
  656 y `CER` 14.141 en toda la instalación: filtrar las cerradas por fecha es
  lo que hace la lectura pequeña.
- **La fecha** es `con.fec` (fecha de alta del concepto). `rcp.fec` existe
  también («Fecha»); cuál de las dos es la que ve Posventa como fecha de la
  reclamación se comprueba en T-A0 (si es `rcp.fec`, se cambia una columna y
  un test, nada más).
- **`OUTER APPLY` y la pasarela**: la pasarela acepta «una única sentencia
  `SELECT`». Que su validador admita `OUTER APPLY` se comprueba en T-A0 con el
  script 29, que lanza **el mismo texto**. Si no lo admite, la alternativa es
  la subconsulta escalar `(SELECT MIN(x.valt) …)` en el `SELECT` y repetida en
  el `WHERE`; mismo resultado, un test cambia.
- **Rendimiento**: `conext` no tiene índice documentado por `conide`
  (`sigrid_tablas.md`: solo `codvaln`). El script 29 imprime los segundos de la
  consulta real; si pasara de unos pocos segundos, la alternativa es leer los
  partes `PVI-` en una consulta aparte con la forma ya probada del script 28
  (Q2), a costa de una segunda lectura (D-8).

### 3.2 · Qué entra (Q-2, recomendado)

| Estado | Qué se trae | Para qué |
|---|---|---|
| `SAT`, `PTE` (abiertas) | todas, de cualquier fecha | **conflicto**: la incidencia puede estar ya dada de alta y viva |
| `TER`, `CER` (cerradas) | las de los **últimos 12 meses** | **aviso** de reincidencia: ya hubo una igual y se cerró |
| `NPR` (no procede) | **solo** las nuestras (`PVI-`) | detectar un parte volcado y anulado (`anulada_en_sigrid`) |
| cualquiera con `PVI-` | todas | emparejar con la bandeja (§4) |

Alternativas: **solo las abiertas** (menos filas y menos ruido, sin
reincidencias); **24 meses** de cerradas (la garantía de habitabilidad es de
tres años, la de acabados de uno; más ruido). Los 12 meses son una
**constante del dominio** (`MESES_CERRADAS`), como el umbral de confianza de
F-004: cambiar una regla de negocio no es tocar una variable de entorno.

### 3.3 · El tope

`max_rows` 1.000 (`MAX_FILAS_CATALOGO`, el de las lecturas de F-036 y F-056):
con 1.000 filas o más, **409 `reclamaciones_sin_verificar`** y **ningún
conflicto calculado** —con la lista a medias, la reclamación que choca podría
ser la que falta—; cortada por debajo, mal formada o sin respuesta, 503. La
pasarela desplegada sirve hasta 500.000 filas (`azure-apps/sigrid_api.md`
§4.1), así que el techo es **nuestro**, no suyo. T-A0 mide cuántas filas da la
0677; si se acerca a 1.000, la contingencia es paginar con `OFFSET … FETCH`
(§6.4 de la pasarela) dentro del adaptador (D-8), no subir el techo a ciegas.

## 4 · Emparejar con la bandeja por la referencia

La referencia de F-059 es `PVI-` + el `incidencia_id` en su forma canónica
(`domain/models/volcado.py::referencia_de`, 40 caracteres en minúsculas). La
pasarela compara sin distinguir mayúsculas, así que aquí también:
`incidencia_de_referencia` quita el prefijo sin distinguir mayúsculas y parsea
un UUID; si no es un UUID, `None`.

| Situación | Hallazgo | Severidad |
|---|---|---|
| La reclamación es `PVI-<id>` de una incidencia de la obra que **no** está `volcada` | `ya_en_sigrid` | conflicto |
| Dos o más reclamaciones `PVI-<id>` de la misma incidencia | `varias_en_sigrid` (todos los códigos) | conflicto |
| La incidencia está `volcada` y ninguna reclamación de la lectura es la suya | `volcada_no_encontrada` | aviso |
| La incidencia está `volcada` y la suya tiene otro código que el `sigrid_cod` guardado | `codigo_distinto` | aviso |
| La incidencia está `volcada` y la suya está en `NPR` | `anulada_en_sigrid` | aviso |
| `PVI-` que no es UUID, o de un `incidencia_id` que no es de la bandeja de esta obra | `referencia_desconocida` (sin incidencia) | aviso |

- `ya_en_sigrid` es el caso de una incidencia **`en_duda`** cuyo volcado sí
  llegó (la respuesta se perdió): el mensaje dice que **ensayar y volcar de
  nuevo la deja `volcada` sin crear otro parte** (la pasarela devuelve
  `idempotente`). También el de una `aprobada` cuyo evento `creado` no se
  guardó (`volcado_sin_traza`, 500 de F-059).
- `varias_en_sigrid` no debería ocurrir (la pasarela es idempotente bajo
  `sp_getapplock`), pero F-059 lo dejó previsto sin índice único y avisa;
  aquí se enseña.
- Una incidencia emparejada **no choca consigo misma** (R13); su reclamación
  sí choca con **las demás** incidencias: es el segundo criterio del humano
  (§5, E6).

## 5 · Los criterios de coincidencia (Q-3), con ejemplos

Se cruzan las incidencias **evaluables** —`nueva`, `editada`, `aprobada` y
`en_duda`: las que todavía pueden llegar a Sigrid— con las reclamaciones de la
lectura, usando los **valores vigentes** (los de la última revisión). Las
`descartada` no van a ir a Sigrid y las `volcada` ya están: no se evalúan.

| Criterio | Regla | Comparación |
|---|---|---|
| **`misma_unidad_oficio_ubicacion`** (el del humano) | misma unidad, mismo oficio, misma ubicación | unidad y oficio por **código exacto** (los dos lados salen de las mismas columnas de Sigrid); ubicación por `clave_de_ubicacion` de F-060 (NFC, recortada, sin mayúsculas). Sin código de oficio en cualquiera de los dos lados, no se evalúa; ubicación vacía no casa |
| **`misma_descripcion`** (propuesto) | misma unidad y misma descripción | descripción vigente frente a `con.res` (que es la `descripcion` que manda F-059) por `normalizar_para_clave`, la de la clave de duplicado de F-036 |

**Severidad**: un par con algún criterio es un hallazgo `coincide`; es
**conflicto** si la reclamación está abierta (`SAT`, `PTE`) y **aviso**
(reincidencia) si está cerrada (`TER`, `CER`). `NPR` y estados desconocidos no
dan pares.

**El segundo criterio del humano** («la fila del Excel que ya se volcó desde el
portal») se lee de dos formas, y la spec cubre las dos (Q-3):
(a) la reclamación que se creó **desde** una fila de la bandeja es esa fila:
se **empareja** y no se enseña como un duplicado de sí misma (§4); y (b) una
fila **nueva** del Excel que coincide con una reclamación que se volcó desde el
portal **es** un conflicto, que la vista identifica como «volcada desde el
portal».

### 5.1 · Ejemplos (ficticios)

Unidad `VILLA 05`, oficio `0039` (fontanería), salvo que se diga otra cosa.

| # | Bandeja (vigentes) | Sigrid | Resultado |
|---|---|---|---|
| E1 | `nueva` · Cocina · 0039 · «Gotea el grifo» | RS26.09/0123 · **PTE** · Cocina · 0039 · «Fuga bajo el fregadero» | `coincide` [`misma_unidad_oficio_ubicacion`] · **conflicto** |
| E2 | `editada` · Baño principal · 0012 · «Silicona negra en bañera» | RS26.08/0045 · **SAT** · Baño 1 · 0050 · «Silicona negra en bañera.» | `coincide` [`misma_descripcion`] · **conflicto** |
| E3 | como E1 | RS26.03/0456 · **CER** (hace 7 meses) · Cocina · 0039 | `coincide` · **aviso** (reincidencia) |
| E4 | como E1 | RS25.06/0300 · **CER** (hace 16 meses) | no se lee (fuera de los 12 meses) |
| E5 | como E1 | RS26.09/0200 · **NPR** · Cocina · 0039 | nada (anulada a mano: no es conflicto) |
| E6 | A `volcada` como RS26.10/0074; B `nueva` · Cocina · 0039 | RS26.10/0074 · SAT · `PVI-<A>` · Cocina · 0039 | A: emparejada, sin hallazgo. B: `coincide` con RS26.10/0074 · conflicto, «volcada desde el portal» |
| E7 | X `en_duda` | RS26.10/0080 · SAT · `PVI-<X>` | `ya_en_sigrid` · conflicto: «volver a volcar la deja volcada sin crear otro» |
| E8 | — | RS26.09/0439 · `PVI-PRUEBA-0001` (la prueba de la pasarela en la 0626) | `referencia_desconocida` · aviso |
| E9 | `nueva` · **COCINA** · 0039 | E1 con «Cocina» | casa: misma clave de ubicación (F-060) |
| E10 | `nueva` · Cocina **1** · 0039 | E1 con «Cocina» | no casa: «Cocina 1» es otra ubicación |
| E11 | `nueva` · Cocina · oficio **ambiguo** | E1 | `misma_unidad_oficio_ubicacion` no se evalúa; solo `misma_descripcion` si coincide |
| E12 | `descartada` · como E1 | E1 | nada: no se evalúa |
| E13 | Y `volcada` como RS26.10/0090 | ninguna con `PVI-<Y>` | `volcada_no_encontrada` · aviso |

### 5.2 · Criterios que se estudiaron y no se proponen

- **Misma unidad y mismo oficio** sin ubicación: en una vivienda hay muchas
  reclamaciones de fontanería distintas; sería casi todo ruido.
- **Misma unidad y misma ubicación** sin oficio: ídem («Cocina» junta
  carpintería, electricidad y fontanería).
- **Descripción parecida** (distancia de edición, palabras en común): sin IA y
  sin umbral medido, inventaría un umbral; el proyecto no casa aproximado
  (F-036 §4.3).
- **Bandeja contra bandeja** con el criterio del humano (dos filas del Excel
  con la misma unidad, oficio y ubicación y distinta descripción): no es lo
  pedido (Excel contra Sigrid) y la bandeja ya tiene `duplicada`; queda fuera
  (Q-10).

### 5.3 · El ruido, medido antes de cerrar los criterios

R14 puede dar falsos positivos (dos defectos distintos de fontanería en la
misma cocina son dos reclamaciones legítimas). Por eso es **aviso con segundo
clic**, no bloqueo (§6), y por eso el script 29 cuenta, **dentro de Sigrid**,
cuántos grupos (unidad, oficio, ubicación) tienen más de una reclamación: si en
la 0677 la mitad de las reclamaciones comparten grupo, R14 marcará la mitad de
la bandeja y el humano puede querer dejarlo solo como aviso o solo frente a
abiertas. Es T-A0, antes de implementar el dominio.

## 6 · ¿Un conflicto impide aprobar? (Q-4)

**Recomendación: solo avisa en el backend, y la página pide un segundo clic.**

| Opción | Qué es | A favor | En contra |
|---|---|---|---|
| **(a) Aviso + segundo clic en la página** (recomendada) | El backend no cambia (`motivos_no_aprobable` igual); la página, si la fila tiene un conflicto, convierte «Aprobar» en «Aprobar a pesar del conflicto» y solo el segundo clic manda la acción | Sin lectura nueva en `aprobar` (que ya lee dos veces Sigrid); un falso positivo no bloquea; ningún contrato de F-056 cambia; el error que evita (un parte duplicado en Sigrid) se deshace desde la UI de Sigrid (NO PROCEDE) | Quien llame a la API a mano puede aprobar sin ver el aviso (solo `posventa-usuarios`) |
| (b) Motivo nuevo de no aprobable `conflicto_con_sigrid` | 409 `incidencia_no_aprobable` mientras haya conflicto | La puerta más fuerte | **Sin salida** para un falso positivo: la única forma de quitarlo sería editar los datos o descartar; aceptar el conflicto exigiría una acción nueva en `revisiones_bandeja`, y su `CHECK` de `accion` no la admite (DDL). Y `aprobar` ganaría una cuarta lectura de Sigrid |
| (c) Confirmación en el backend | `aprobar` acepta `conflictos_aceptados: true`; sin él y con conflicto, 409 | La puerta vive en el backend | Cambia el contrato de la acción de F-056 y una lectura más de Sigrid en cada aprobación; sin constancia de la aceptación salvo DDL |

Con (a) la puerta de verdad sigue siendo la de siempre: aprobar no escribe en
Sigrid, y entre aprobar y volcar hay un ensayo y una confirmación (F-059,
F-040). Si con el uso se ve que hace falta (c), es una ficha aparte.

## 7 · Aparte del listado, el coste y si Sigrid no responde (Q-5)

**Recomendación: una ruta aparte**, `GET /api/revision/sigrid?obra=`, que la
página pide **a la vez** que el listado.

| | Ruta aparte (recomendada) | Dentro de `GET /api/revision` |
|---|---|---|
| Tiempo del listado | **igual** (≈ 5 s p50) | + una lectura de Sigrid: 0,1–0,4 s normales, picos de 4–8 s (F-061) |
| Si Sigrid falla en esta lectura | el listado no se entera; el panel lo dice | o el listado entero da 503, o hay que hacer la lectura «de mejor esfuerzo» dentro del listado, con un estado parcial en su respuesta |
| Contrato de F-056 | sin cambios; sus guardas (una lectura por cosa, la línea `F-056 revision listada`, `F-060 tiempos del listado`) siguen igual | cambia la respuesta y el número de lecturas que vigilan los tests de F-056/F-060 |
| Filtro «con conflicto» en el servidor | no (los hallazgos van en otra respuesta) | posible |
| Coste total por carga | 1 petición más: 1 lectura de la base + 1 de Sigrid | 1 lectura de Sigrid más |

- **Cuántas lecturas más**: una de Sigrid y una de la base **por carga de la
  página** y por «Volver a mirar Sigrid»; **ninguna** por página de «Ver más»,
  por filtro ni por acción (R52, R58).
- **Caché: no** (D-7). Justo después de un volcado, una caché enseñaría
  `volcada_no_encontrada` de un parte que sí existe; Flex Consumption reparte
  las peticiones entre instancias (F-061, M1), así que acertaría poco; y las
  cachés del listado son F-061. Cada petición lee.
- **Si Sigrid no responde**: 503 de **esta** ruta, con los reintentos y el
  tiempo de la lectura de F-036; la página sigue entera y lo dice (R51). El
  peor caso de tiempo (35 s × reintentos) lo corta antes el front
  (`TIMEOUT_PETICION_MS`) o el proxy (45 s): ninguno de los dos afecta al
  listado, que va en otra petición.
- **Dos peticiones a la vez**: pueden caer en la misma instancia; el listado
  ya hace tres lecturas de Sigrid seguidas, esta hace una. Se mide en T-A15
  con las dos líneas de tiempos.

## 8 · Seguridad y datos (Q-6)

**Qué se expone a la página** (R6, R20): código de la reclamación, código de
estado, fecha, código de unidad, ubicación, código y nombre del oficio,
**descripción corta** (`con.res`, 128) y la referencia **solo si es nuestra**
(`PVI-`). La descripción corta es del mismo tipo que la descripción de la
bandeja, que la página ya enseña, y sin ella quien revisa no puede juzgar si
un par es la misma incidencia.

**Qué no se lee nunca** (R6): propietario, persona que reclama, contacto,
teléfonos, correos, descripción larga (`rcp.tex`), solución, urgencia, el `ide`
de la reclamación y cualquier referencia `RCPCLI` que no empiece por `PVI-`.
La referencia de la obra (`obride`) se lee solo para contar obras y no sale de
la aplicación (como `obra_ref` en F-036, R47).

**Qué va a un log** (R24, R25): la obra, recuentos, el resultado, si llegó al
techo y segundos. **Ningún** texto, ningún código de reclamación, ninguna
referencia, ningún correo ni `oid`. Los mensajes de error tampoco repiten
filas (el `_mapear` del adaptador heredado ya lo cumple).

Alternativa a Q-6: **sin descripción** (solo códigos). Se puede calcular igual
`misma_descripcion` en el backend, pero la página no podría enseñar por qué
choca.

## 9 · Ficheros del tramo A

### 9.1 · A crear

| Ruta | Qué |
|---|---|
| `services/postventa-api/domain/models/sigrid_bandeja.py` | El dominio puro (§10.1) |
| `services/postventa-api/domain/ports/reclamaciones_obra.py` | `FilaReclamacionObra` y `ReclamacionesObraPort` |
| `services/postventa-api/infrastructure/sigrid/consultas_reclamaciones_obra.py` | El SQL de §3.1, sus parámetros y el mapeo de una fila |
| `services/postventa-api/infrastructure/sigrid/reclamaciones_obra.py` | `AdaptadorReclamacionesObraSigridApi(AdaptadorCatalogoSigridApi)` |
| `services/postventa-api/application/pipelines/sigrid_bandeja.py` | `mirar_sigrid` y `VistaDeSigrid` |
| `services/postventa-api/interface_adapters/api/sigrid_bandeja.py` | `sigrid_de_la_bandeja`: validar, construir, medir, serializar |
| `infra/29_reclamaciones_obra_sigrid.ps1` | La medición de R29 (ASCII, CRLF, sin BOM) |
| `services/postventa-api/tests/test_f0NN_dominio.py` | R7, R10–R19 |
| `services/postventa-api/tests/test_f0NN_consulta.py` | R5, R6 (texto, parámetros, columnas prohibidas, mapeo) |
| `services/postventa-api/tests/test_f0NN_adaptador.py` | R2, R8, R25, R27 |
| `services/postventa-api/tests/test_f0NN_aplicacion.py` | R3, R4, R8, R9 |
| `services/postventa-api/tests/test_f0NN_http.py` | R1, R20–R24 |
| `services/postventa-api/tests/test_f0NN_alcance_cerrado.py` | R26–R28, con la base fija del tramo |
| `services/postventa-api/tests/test_f0NN_scripts_infra.py` | R29 |
| `services/postventa-api/tests/test_f0NN_documentacion.py` | R30 |

(`F-0NN` es el número que dé el líder; los tests llevan ese prefijo,
`test_f0NN_rN_…`.)

### 9.2 · A modificar

| Ruta | Qué cambia |
|---|---|
| `services/postventa-api/infrastructure/sigrid/fabrica.py` | `construir_reclamaciones_obra(ajustes)`: las dos puertas de `construir_ubicaciones_validas`, en el mismo orden. Nada más |
| `services/postventa-api/domain/models/errores.py` | `ReclamacionesSinVerificar` (409, con `filas`). Nada más |
| `services/postventa-api/function_app.py` | La ruta `revision/sigrid` (GET, `ANONYMOUS` como las demás) y su traducción de errores (R23); su párrafo en la cabecera del módulo |
| `docs/ARCHITECTURE.md` | Sección «Las reclamaciones de Sigrid en la bandeja (F-0NN)» y la frase en la fila `sigrid-api` |
| `docs/INTEGRACION.md` | §1 «Con F-0NN · la cuarta lectura»; §4 «Las de F-0NN: ninguna» |
| `C:\Users\pgris\PycharmProjects\azure-apps\postventa_incidencias.md` | Lo mismo que INTEGRACION (es su copia en el ecosistema), en el mismo trabajo |
| `C:\Users\pgris\PycharmProjects\azure-apps\sigrid_api.md` | La fila de `postventa-incidencias` de la tabla de consumidores (§10): la lectura nueva |

### 9.3 · Lo que NO se toca (y tienta)

- `domain/models/revision.py` (ni un motivo nuevo: Q-4),
  `application/pipelines/revision.py`, `interface_adapters/api/revision.py`
  (el listado, las acciones y el historial no cambian: R26).
- `infrastructure/sigrid/catalogo_obra.py`, `consultas_catalogo.py`,
  `ubicaciones_validas.py`: se heredan o se imitan, no se tocan.
- `domain/models/volcado.py`, `situacion_volcado.py`, todo el volcado
  (`application/pipelines/volcado.py`, `interface_adapters/api/volcado.py`,
  `infrastructure/sigrid/volcado.py`): se usa `PREFIJO_REFERENCIA` y nada más.
- `domain/models/normalizacion.py` y `plantilla_incidencias.py`: se usan
  `clave_de_ubicacion` y `normalizar_para_clave` tal cual.
- `interface_adapters/api/tiempos.py`: se usa el `Cronometro` sin cambiarlo.
- `config/settings.py`, `local.settings.json.example` y similares: ninguna
  variable nueva. `sql/`: ningún DDL. `requirements.txt`: nada.
- `services/postventa-front/`: es el tramo B.

## 10 · Clases y funciones del tramo A

### 10.1 · Dominio — `domain/models/sigrid_bandeja.py`

```python
class EstadoSigrid(StrEnum):          # códigos de conest, nunca números
    SAT = "SAT"; PTE = "PTE"; TER = "TER"; CER = "CER"; NPR = "NPR"

ABIERTAS = frozenset({EstadoSigrid.SAT, EstadoSigrid.PTE})
CERRADAS = frozenset({EstadoSigrid.TER, EstadoSigrid.CER})
MESES_CERRADAS = 12                   # Q-2
TOPE_COINCIDENCIAS = 10               # R18

class Severidad(StrEnum):    CONFLICTO = "conflicto"; AVISO = "aviso"
class Criterio(StrEnum):     MISMA_UNIDAD_OFICIO_UBICACION = "..."; MISMA_DESCRIPCION = "..."
class TipoHallazgo(StrEnum): COINCIDE, YA_EN_SIGRID, VARIAS_EN_SIGRID, VOLCADA_NO_ENCONTRADA,
                             CODIGO_DISTINTO, ANULADA_EN_SIGRID, REFERENCIA_DESCONOCIDA

@dataclass(frozen=True)
class ReclamacionSigrid:
    cod: str
    estado: str | None              # el código tal cual (uno desconocido se cuenta)
    fecha: date | None
    unidad_codigo: str | None
    ubicacion: str | None
    oficio_codigo: str | None
    oficio_nombre: str | None
    descripcion: str | None
    referencia: str | None          # solo `PVI-…` (la consulta no trae otra)

@dataclass(frozen=True)
class Hallazgo:
    tipo: TipoHallazgo
    severidad: Severidad
    incidencia_id: UUID | None
    sigrid_cod: str | None
    sigrid_cods: tuple[str, ...] = ()
    criterios: tuple[Criterio, ...] = ()

@dataclass(frozen=True)
class Cruce:
    reclamaciones: tuple[tuple[ReclamacionSigrid, UUID | None], ...]   # en el orden de R21
    hallazgos: tuple[Hallazgo, ...]                                    # en el orden de R21
    coincidencias_total: Mapping[UUID, int]
    evaluadas: int
    estados_desconocidos: int

def fecha_de_corte(hoy: date, meses: int = MESES_CERRADAS) -> date: ...      # R7
def incidencia_de_referencia(referencia: str | None) -> UUID | None: ...    # R10
def cruzar(situaciones: Sequence[SituacionDeRevision],
           reclamaciones: Sequence[ReclamacionSigrid]) -> Cruce: ...        # R10–R18
```

`cruzar` indexa las reclamaciones por `(unidad, oficio, clave de ubicación)` y
por `(unidad, descripción normalizada)`, así que es lineal en filas más pares,
no un producto de 10.000 × 1.000. Sin red, sin base, sin reloj.

### 10.2 · Puerto — `domain/ports/reclamaciones_obra.py`

```python
@dataclass(frozen=True)
class FilaReclamacionObra:
    obra_ref: str                   # para contar obras; nunca sale
    cod: str
    estado_codigo: str | None
    fecha: date | None              # el entero YYYYMMDD ya convertido; 0 → None
    unidad_codigo: str | None
    oficio_codigo: str | None
    oficio_nombre: str | None
    ubicacion: str | None
    descripcion: str | None
    referencia: str | None

class ReclamacionesObraPort(Protocol):
    def leer(self, *, codigo_obra: str, tip: int,
             cerradas_desde: date) -> LecturaCatalogo[FilaReclamacionObra]: ...
```

Reutiliza `LecturaCatalogo` (filas + `llego_al_techo`) de
`domain/ports/catalogo_obra.py`.

### 10.3 · Infraestructura

- `consultas_reclamaciones_obra.py`: `SQL_RECLAMACIONES_DE_LA_OBRA`,
  `select_reclamaciones_de_la_obra(*, codigo_obra, tip, cerradas_desde) ->
  tuple[str, tuple]` y `fila_a_reclamacion_obra(fila)`: diez columnas exactas
  (lista o tupla), `obra_ref` obligatoria, `cod` obligatorio, la fecha
  `YYYYMMDD` a `date` (`0` o `None` → `None`; un entero imposible →
  `ValueError`, que el adaptador convierte en 503 sin la fila). Puro.
- `reclamaciones_obra.py`: `AdaptadorReclamacionesObraSigridApi.leer(...)`
  con `self._leer(...)` heredado y un `log.info` de obra, filas, techo y
  segundos. Delgado: no decide nada.
- `fabrica.py::construir_reclamaciones_obra(ajustes)`.

### 10.4 · Aplicación — `application/pipelines/sigrid_bandeja.py`

```python
@dataclass(frozen=True)
class VistaDeSigrid:
    obra_codigo: str
    cerradas_desde: date
    cruce: Cruce

def mirar_sigrid(obra_codigo: str, *, revision: RevisionPort,
                 reclamaciones: ReclamacionesObraPort, tip: int,
                 hoy: date) -> VistaDeSigrid: ...
```

En este orden: `revision.listar(tope=TOPE_LECTURA_OBRA)` → si pasa,
`contar` y `BandejaDemasiadoGrande` sin leer Sigrid (R4) → `fecha_de_corte` →
`reclamaciones.leer` → techo: `ReclamacionesSinVerificar` (R8) → más de un
`obra_ref`: `ObraAmbigua` (R9) → filas a `ReclamacionSigrid` → `cruzar`.

### 10.5 · Borde — `interface_adapters/api/sigrid_bandeja.py`

```python
def sigrid_de_la_bandeja(obra: Any, *, revision: RevisionPort | None = None,
                         reclamaciones: ReclamacionesObraPort | None = None,
                         ahora: datetime | None = None) -> dict[str, Any]: ...
```

Normaliza la obra (400 antes de construir nada, R1); construye Sigrid y luego
la base (R2) bajo `Cronometro`; `hoy` es `ahora` en `SIGRID_ZONA_HORARIA`;
llama a `mirar_sigrid` con los puertos medidos (`sigrid`, `bandeja`);
serializa (R20, R21) y deja la línea `F-064 sigrid de la bandeja` en un
`finally` (R24). Las fábricas de módulo son la costura de test, como en
`revision.py`.

### 10.6 · `function_app.py`

```python
@app.route(route="revision/sigrid", methods=["GET"], auth_level=func.AuthLevel.ANONYMOUS)
def revision_sigrid(req: func.HttpRequest) -> func.HttpResponse: ...
```

400 (`CodigoDeObraInvalido`, `PeticionDeRevisionInvalida`), 409
(`BandejaDemasiadoGrande`, `ReclamacionesSinVerificar`, `ObraAmbigua`), 503
(`CatalogoNoDisponible`, `ConfiguracionSigridIncompleta`,
`ConfiguracionPgIncompleta`, `PersistenciaNoDisponible`), con los helpers de
siempre.

## 11 · El tramo B: la página (F-064)

### 11.1 · Cómo se ve (Q-7, recomendado)

```
┌ Resumen de la obra (F-038) ─────────────────────────────────────────┐
├ Sigrid ─────────────────────────────────────────────────────────────┤
│ 212 reclamaciones de la obra (SAT 40 · PTE 18 · TER 30 · CER 120…)  │
│ 7 incidencias de la bandeja chocan con Sigrid · 12 con avisos       │
│ [Volver a mirar Sigrid]   (o «Leyendo Sigrid…», o el error)         │
├ Ver: (•) Bandeja  ( ) Ya en Sigrid (212)  ( ) Conflictos (7) ───────┤
│ Bandeja: las tarjetas de F-038, y en las que chocan:                │
│   ⚠ Choca con RS26.09/0123 (Pendiente): misma unidad, oficio y …    │
│   · Ya hubo una igual, cerrada: RS26.03/0456 (Cerrada)              │
│   [Aprobar] → [Aprobar a pesar del conflicto]                       │
│ Ya en Sigrid: lista de solo lectura, «Sigrid · solo lectura»        │
│ Conflictos: pares incidencia ↔ reclamación, de solo lectura         │
└─────────────────────────────────────────────────────────────────────┘
```

- **«Ya en Sigrid»** pagina en el navegador (las ≤ 1.000 filas ya están
  cargadas), de 100 en 100 con «Ver más», en el orden de R21.
- **«Conflictos»** enseña los pares con los vigentes que da `incidencias` de la
  respuesta; «Ir a la incidencia» solo si está cargada (Q-7, opción (a)).
- Alternativas: una sola lista mezclada (Excel y Sigrid juntas, ordenadas por
  unidad) —más cerca de «verlas todas», pero mezcla tarjetas con acciones y
  filas sin ellas, y la paginación del servidor no lo permite—; o solo las
  marcas en las tarjetas, sin vistas nuevas —lo mínimo, pero no enseña «las que
  ya hay en Sigrid»—.

### 11.2 · Ficheros

| Ruta | Qué |
|---|---|
| **crear** `services/postventa-front/js/sigrid_bandeja.js` | Puro (R60): `presentarSigrid(respuesta, catalogo)`, `lineaDeHallazgo(hallazgo, reclamacionesPorCod)`, `etiquetaEstadoSigrid`, `textoDelPanel(estado, error)`, `necesitaSegundoClic(incidenciaId, hallazgosDeLaFila, pendiente)`, `paginaDeSigrid(lista, n)`, `paresDeConflicto(presentado, cargadas)` |
| **crear** `services/postventa-front/tests_js/sigrid_bandeja.test.js` | R53–R60 |
| **crear** `services/postventa-front/tests/test_f064_front.py` | Guardas estáticas: el `<script>` del módulo nuevo, ninguna ruta de escritura nueva, nada a `console`/almacenamiento (R59, R62) |
| modificar `services/postventa-front/js/api.js` | `sigridDeLaBandeja(obra)` (R61) |
| modificar `services/postventa-front/js/revision.js` | En `appRevision`: estado `sigrid`, `vista`, `aprobarPendiente`; `mirarSigrid()` lanzado a la vez que la primera página (R50); el paso por `necesitaSegundoClic` antes de aprobar (R57); la marca tras una acción (R58). **`cuerpoDeAccion` no cambia** |
| modificar `services/postventa-front/bandeja.html` | El panel, el selector, las dos vistas y las líneas por tarjeta |
| modificar `services/postventa-front/tests_js/revision.test.js`, `tests_js/api.test.js` | R50–R52, R57, R58, R61 |
| modificar `services/postventa-front/README.md`, `docs/ARCHITECTURE.md` (sección de F-038), `azure-apps/postventa_incidencias.md` | R63 |

**No se toca**: `importar.html`, `oficios.html`, `index.html`, `partes.html`,
`js/portal.js` (`Portal.SECCIONES` y `PAGINAS` no cambian), el backend.

## 12 · Medición y verificación (resumen; el detalle en `tasks.md`)

- **T-A0 · antes de implementar el dominio** (MANUAL, solo lectura): la
  población real de la 0677 y la 0626 con el script 29, para cerrar Q-2 y Q-3
  con datos: volumen frente al techo, ruido de R14, cuántas `PVI-`, si la
  pasarela admite el `OUTER APPLY` y cuánto tarda. **Va en el Bloque A1**: el
  script se escribe primero y lo lanza el humano; el dominio espera a sus
  números.
- **T-A12–T-A16** (MANUAL, solo lectura): tras publicar, la ruta contra el
  script en la 0677 y la 0626 (con E6/E8 reales: `RS26.10/0074` volcada desde
  el portal y `RS26.09/0439` con `PVI-PRUEBA-0001`), errores, tiempos y logs
  sin textos.
- **T-B5** (MANUAL): la página publicada; Sigrid bloqueado con las
  herramientas del navegador para ver que la bandeja sigue; el primer clic de
  «Aprobar» en una fila con conflicto **sin** mandar nada.

## 13 · Riesgos y decisiones

| # | Decisión | Por qué / alternativa descartada |
|---|---|---|
| D-1 | Dos tramos, backend primero (Q-1) | Límite de servicio; precedente F-056/F-038 y F-059/F-040. Alternativa: F-064 para el backend y ficha nueva para la página (es igual de válido; se elige así porque el título de F-064 describe la pantalla) |
| D-2 | Ruta aparte (Q-5) | §7 |
| D-3 | Abiertas siempre, cerradas 12 meses, `NPR` solo nuestras (Q-2) | §3.2 |
| D-4 | Dos criterios + emparejamiento `PVI-` + cuatro avisos de coherencia (Q-3) | §4, §5 |
| D-5 | Aviso, segundo clic en la página (Q-4) | §6 |
| D-6 | Se expone la descripción corta, nunca personas ni la larga (Q-6) | §8 |
| D-7 | Sin caché, sin variables nuevas | §7; los tiempos y reintentos de las lecturas de F-036 |
| D-8 | Techo 1.000 con 409; contingencias medidas, no implementadas: paginar, o separar la lectura de `PVI-` | §3.1, §3.3; T-A0 dice si hacen falta |
| D-9 | El adaptador hereda el de F-036 | Dos copias divergen (F-036 §2.3); F-056 hizo lo mismo |
| D-10 | Módulo de dominio nuevo; `revision.py` intacto | Las guardas de alcance de F-056/F-059/F-060 y R26 |
| D-11 | Tope de 10 pares por incidencia, con el total | Una unidad con muchas reclamaciones de un oficio no puede inflar la respuesta |
| D-12 | Tras una acción, no se relee Sigrid (Q-8) | Una lectura por clic, no por acción |

**Riesgos**:

- **Ruido de R14** (falsos positivos): mitigado con aviso y segundo clic, y
  medido en T-A0 antes de cerrar el criterio.
- **El `OUTER APPLY` o el rendimiento de `conext`**: medidos en T-A0, con la
  alternativa escrita (§3.1).
- **La fecha** (`con.fec` frente a `rcp.fec`): T-A0.
- **Una obra con más de 1.000 filas**: 409 claro en vez de conflictos
  incompletos; contingencia en D-8.
- **Dos peticiones simultáneas por carga**: medido en T-A15.
- **Lo que se ve en Sigrid cambia mientras se revisa** (Posventa da de alta a
  mano): «Volver a mirar Sigrid»; el panel enseña `leido_at_utc`.

## 14 · Decisiones abiertas para el humano

- **Q-1 · Partición.** Recomendado: tramo A backend con **ficha nueva** (número
  del líder) y tramo B página con **F-064**; orden F-038 → A → F-064 → F-040.
  Alternativa: F-064 para el backend y ficha nueva para la página.
- **Q-2 · Qué reclamaciones.** Recomendado: `SAT` y `PTE` todas; `TER` y `CER`
  de los **últimos 12 meses**; `NPR` solo las `PVI-`; techo 1.000.
  Alternativas: solo abiertas; 24 meses de cerradas. ¿12 meses vale, o
  prefieres esperar a los números de T-A0?
- **Q-3 · Criterios.** Recomendado: **misma unidad + oficio + ubicación**
  (el tuyo), **misma unidad + descripción** (propuesto), el **emparejamiento**
  `PVI-` (tu segundo criterio leído como (a) y (b), §5) y los cuatro avisos de
  coherencia de §4. Alternativa mínima: solo el tuyo y el `PVI-`. ¿Confirmas la
  lectura (a)+(b) de «la fila del Excel que ya se volcó desde el portal»?
- **Q-4 · ¿Impide aprobar?** Recomendado: **no**; aviso en la fila y **segundo
  clic** «Aprobar a pesar del conflicto» en la página (§6, opción a).
  Alternativas: motivo nuevo de no aprobable (b) o confirmación en el backend
  (c).
- **Q-5 · ¿Ruta aparte o dentro del listado?** Recomendado: **aparte**, pedida
  a la vez (§7).
- **Q-6 · Campos expuestos.** Recomendado: código, estado, fecha, unidad,
  ubicación, oficio y **descripción corta**; nunca personas, teléfonos, correos
  ni la descripción larga. Alternativa: sin descripción.
- **Q-7 · Cómo se ven.** Recomendado: selector «Bandeja / Ya en Sigrid /
  Conflictos», marcas en las tarjetas, y en «Conflictos» «Ir a la incidencia»
  solo si está cargada. Alternativas en §11.1.
- **Q-8 · Tras una acción.** Recomendado: marcar «pueden haber cambiado» y
  releer solo con el botón. Alternativa: releer solo tras «editar».
- **Q-9 · Obras de la verificación.** Recomendado: **0677** (la piloto, la del
  volumen) y **0626** (la de los partes `PVI-` reales: `RS26.10/0074` y
  `RS26.09/0439`).
- **Q-10 · Bandeja contra bandeja** con tu criterio (dos filas del Excel con la
  misma unidad, oficio y ubicación): recomendado **fuera** de esta ficha (no es
  Excel contra Sigrid; la bandeja ya tiene `duplicada`); si lo quieres, es una
  ficha aparte.

## 15 · Lo que no hace

- **No escribe nada**: ni en Sigrid (solo `sql/read`), ni en la base (ni una
  revisión, ni un evento), ni en SharePoint.
- **No bloquea la aprobación** en el backend (Q-4), ni cambia el volcado: el
  ensayo de F-059 y el panel de F-040 no miran los conflictos (si se quiere, es
  otra ficha).
- **No corrige Sigrid**: un duplicado ya creado se anula desde la UI de Sigrid
  (NO PROCEDE); gestionarlo desde el portal es **F-062**.
- **No casa aproximado** ni con IA.
- **No optimiza el listado** (F-061) ni añade cachés.
- **No toca `importar.html`** (F-057) ni la plantilla (F-058).
