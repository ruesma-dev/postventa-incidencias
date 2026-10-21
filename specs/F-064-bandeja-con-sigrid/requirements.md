<!-- specs/F-064-bandeja-con-sigrid/requirements.md -->
# F-064 · La bandeja enseña también las incidencias que ya están en Sigrid y los conflictos con lo importado — Requisitos

> **Estado: PENDIENTE DE APROBACIÓN (PARADA 1).** Redactada el 2026-10-21 por
> el spec-author sobre `dev` `383bfd5` (F-038 Bloque 1 ya dentro). Las
> decisiones abiertas son **Q-1 a Q-10** de `design.md` §14, cada una con su
> recomendación; los requisitos de abajo están escritos **con las
> recomendaciones**, y los que dependen de una Q lo dicen.
>
> **Spec conjunta de dos tramos (Q-1, recomendado).** Igual que F-056/F-038 y
> F-059/F-040, la ficha se parte por el **límite de servicio**:
>
> - **Tramo A · backend** — `services/postventa-api`, `infra/` y documentos.
>   **Ficha nueva**, número a decidir por el líder (aquí **F-0NN**). Requisitos
>   **R1–R39**. Va **primero**.
> - **Tramo B · front** — `services/postventa-front` (`bandeja.html`). Se queda
>   con el número **F-064**. Requisitos **R50–R69**. Bloqueada por el tramo A
>   **y por F-038 en `done`** (las dos tocan `bandeja.html` y `js/revision.js`).
>
> Al aprobarse, el líder mueve el tramo A a su carpeta
> (`specs/F-0NN-…/`) conservando los números, como se hizo con F-059.
>
> Rigor **`critico`** en los dos tramos: el A lee el ERP de producción y
> expone datos de reclamaciones; el B es la pantalla con la que se aprueba lo
> que luego se escribe en Sigrid (F-038 también es `critico`).

## 0 · De dónde sale

Petición del humano (2026-10-20): «en la bandeja de revisión deberán poder
verse tanto las incidencias que queremos importar que salen del Excel, como
las que ya hay en Sigrid y si hay conflictos entre ellas». Criterios de
conflicto que dio: **misma unidad, oficio y ubicación**, y **la fila del Excel
que ya se volcó desde el portal** (referencia `PVI-`); el resto se propone
aquí (`design.md` §5, con ejemplos).

Hoy la bandeja solo se compara consigo misma (`duplicada` de F-036, motivo de
no aprobable de F-056) y **no lee las reclamaciones de la obra en Sigrid**.
Lo que existe y se reutiliza sin cambiarlo:

- `GET /api/revision` (F-056, F-059, F-060): el listado paginado, con tres
  lecturas de Sigrid (unidades, oficios, ubicaciones) y la medición
  `F-060 tiempos del listado` (p50 ≈ 5 s, máximo ≈ 13 s; F-061 lo optimizará).
- El estado derivado de cada incidencia, con `volcada` y `en_duda` (F-059) y
  su `sigrid_cod`.
- La referencia `PVI-<incidencia_id>` que F-059 manda y la pasarela guarda en
  `conext` `RCPCLI` (`azure-apps/sigrid_api.md` §8.9).
- El adaptador de lectura de F-036 (`AdaptadorCatalogoSigridApi`): puerta de
  entorno, reintentos, techo y errores; F-056 ya lo heredó sin tocarlo.
- `clave_de_ubicacion` (F-060) y `normalizar_para_clave` (F-036).

---

# Tramo A · backend (ficha nueva F-0NN)

## 1 · La ruta y lo que se mira antes de leer nada

**R1.** CUANDO llega `GET /api/revision/sigrid?obra=<código>`, el sistema debe
normalizar la obra con `normalizar_codigo_obra` (F-036) y, SI no vale,
ENTONCES responder **400** `peticion_invalida` sin construir ningún adaptador,
sin leer Sigrid y sin leer la base. Cualquier otro parámetro de la consulta se
ignora.

**R2.** El sistema debe construir el lector de reclamaciones de Sigrid
**antes** que el repositorio de la revisión, con las dos puertas de las
lecturas de F-036 y en ese orden —entorno (`dev` o `pro`) y configuración—:
fuera de esos entornos, **503** sin abrir ninguna conexión; sin configuración,
**503** nombrando las variables y **nunca** sus valores. No mira ninguna
ventana de escritura (`CIERRE_HABILITADO`, `ARCHIVO_HABILITADO`,
`VOLCADO_HABILITADO`).

**R3.** Cada petición debe hacer **exactamente una** lectura de la base
(`RevisionPort.listar` con el tope de F-056) y **como mucho una** de Sigrid
(`POST /api/sql/read`), en ese orden, y ninguna otra: ni el catálogo, ni las
ubicaciones, ni las equivalencias, ni el panel del volcado.

**R4.** SI la bandeja de la obra pasa de 10.000 incidencias, ENTONCES el
sistema debe responder **409** `bandeja_demasiado_grande` con el recuento
(`RevisionPort.contar`), **sin leer Sigrid**.

## 2 · Qué se lee de Sigrid

**R5.** La consulta debe traer las reclamaciones del tipo de concepto
configurado (`SIGRID_TIP_RECLAMACION`, 708) cuya unidad de posventa es de una
obra con ese código **literal y recortado** (el filtro de las lecturas de
F-036), y de ellas **solo**:

- las de estado `SAT` o `PTE`, de cualquier fecha;
- las de estado `TER` o `CER` con `con.fec` mayor o igual que la **fecha de
  corte** (R7);
- y **todas** las que tengan en `conext` `RCPCLI` una referencia que empiece
  por `PVI-`, en cualquier estado y de cualquier fecha (también `NPR`).

Los estados se resuelven **por su código** contra `conest`, nunca por número
(`CHECKPOINTS.md` C3). **Todo valor viaja como marcador `?`**: el tipo, la
obra, el campo `RCPCLI`, el patrón `PVI-%`, los cuatro códigos de estado y la
fecha de corte. *(Depende de Q-2.)*

**R6.** La consulta debe leer **solo** estas columnas: la referencia de la obra
de la unidad (`upv.obride`, para contar obras, que no sale de la aplicación),
`con.cod`, el código de su estado, `con.fec`, el código de la unidad, código y
nombre del oficio (`auxofc`), `rcp.resubi`, `con.res` y la referencia
`RCPCLI` **solo si empieza por `PVI-`** (si no, `NULL`). **Ninguna** columna de
propietario (`cliide`), persona que reclama (`recide`), contacto (`cntide`),
teléfonos (`tel`), correos (`ele`), descripción larga (`rcp.tex`), solución
(`solrcp`), urgencia (`texurg`) ni el `ide` de la reclamación. *(Depende de
Q-6.)*

**R7.** La fecha de corte debe ser la fecha de hoy **en Madrid**
(`SIGRID_ZONA_HORARIA`) menos `MESES_CERRADAS` meses (12, constante del
dominio), el mismo día del mes o el último del mes si no existe (29-feb →
28-feb), en `YYYYMMDD`. La calcula el dominio con la fecha **inyectada**.
*(El número depende de Q-2.)*

**R8.** La lectura debe pedir `max_rows` 1.000. SI vuelve con 1.000 filas o
más, ENTONCES el sistema debe responder **409** `reclamaciones_sin_verificar`
con el número de filas y **sin calcular ningún conflicto**: con la lista a
medias, una reclamación que choca podría no estar. SI llega cortada **por
debajo** (`truncated`), mal formada o la pasarela no responde, ENTONCES
**503** sin nada a medias. Lo transitorio se reintenta con la política de
F-036 (`SIGRID_REINTENTOS`, `SIGRID_TIMEOUT_S`).

**R9.** SI las filas son de más de una obra (dos `obride` distintos),
ENTONCES **409** `obra_ambigua`, como el catálogo de F-036. SI no vuelve
ninguna fila, ENTONCES **200** con la lista vacía: una obra sin reclamaciones
abiertas ni recientes es legítima.

## 3 · Emparejar por la referencia `PVI-`

**R10.** Una reclamación cuya referencia es `PVI-` seguido de un UUID que es el
`incidencia_id` de una incidencia **de la bandeja de esa obra** debe quedar
**emparejada** con ella. El prefijo y el UUID se comparan **sin distinguir
mayúsculas**, como la intercalación de la pasarela (`PVI-a` = `PVI-A`). Una
referencia `PVI-` que no es un UUID, o que no es de ninguna incidencia de la
obra, queda sin emparejar y con el hallazgo **`referencia_desconocida`**
(aviso).

**R11.** CUANDO una incidencia que **no** está `volcada` tiene una reclamación
emparejada, el sistema debe dar el hallazgo **`ya_en_sigrid`** (severidad
**conflicto**) con el código de esa reclamación: Sigrid tiene el parte y la
base no lo sabe.

**R12.** CUANDO una incidencia está `volcada`, el sistema debe dar, con su
código:

- **`volcada_no_encontrada`** (aviso) si ninguna reclamación de la lectura
  está emparejada con ella;
- **`codigo_distinto`** (aviso) si la emparejada tiene un `con.cod` distinto
  del `sigrid_cod` guardado;
- **`anulada_en_sigrid`** (aviso) si la emparejada está en `NPR`.

**R13.** Una reclamación emparejada con una incidencia **no** entra en los
criterios R14–R15 frente a esa misma incidencia; sí frente a las demás.

**R13 bis.** SI dos o más reclamaciones de la lectura están emparejadas con la
misma incidencia, ENTONCES el sistema debe dar **`varias_en_sigrid`**
(conflicto) con todos los códigos, y emparejarla con la de código mayor.

## 4 · Los criterios de coincidencia

**R14.** CUANDO una incidencia **evaluable** (R16) y una reclamación tienen la
misma **unidad** (código exacto), el mismo **oficio** (código exacto) y la
misma **ubicación** (por `clave_de_ubicacion` de F-060: NFC, recortada y sin
mayúsculas), el sistema debe dar el criterio
**`misma_unidad_oficio_ubicacion`**. Sin código de oficio en la incidencia
(oficio ambiguo o sin oficio) o en la reclamación, este criterio no se evalúa;
una ubicación vacía o ausente en cualquiera de las dos no casa con nada.

**R15.** CUANDO una incidencia evaluable y una reclamación tienen la misma
**unidad** y la misma **descripción** por `normalizar_para_clave` (la de la
clave de duplicado de F-036: sin tildes, sin mayúsculas, blancos colapsados y
sin la puntuación final), comparando la descripción vigente con `con.res`, el
sistema debe dar el criterio **`misma_descripcion`**. Una descripción vacía no
casa. *(Depende de Q-3.)*

**R16.** Son **evaluables** las incidencias en estado `nueva`, `editada`,
`aprobada` y `en_duda`; las `descartada` y las `volcada` no se evalúan por
R14–R15.

**R17.** Cada par (incidencia, reclamación) con al menos un criterio debe dar
**un** hallazgo **`coincide`** con la lista de criterios en el orden
`misma_unidad_oficio_ubicacion`, `misma_descripcion`, y su **severidad**:
**conflicto** si la reclamación está en `SAT` o `PTE`; **aviso** si está en
`TER` o `CER` (una reincidencia). Una reclamación en `NPR` o con un código de
estado que no es ninguno de los cinco **no** da pares; las de código
desconocido se cuentan en el resumen (`estados_desconocidos`).

**R18.** Por incidencia, el sistema debe devolver **como mucho 10** hallazgos
`coincide`: primero los de severidad conflicto, después por fecha de la
reclamación descendente y, a igual fecha, por código descendente; y el
**total real** de pares de esa incidencia (`coincidencias_total`).

**R19.** Todo lo de R7 y R10–R18 debe vivir en el **dominio puro**, sin red,
sin base y sin reloj, en **una sola función** de cruce, para que el día que
otra pieza lo necesite (el panel de volcado de F-040, por ejemplo) use la
misma regla.

## 5 · La respuesta

**R20.** CUANDO todo va bien, el sistema debe responder **200** con:

- `obra`, `leido_at_utc` (UTC con microsegundos y `+00:00`, la forma de
  F-053) y `criterio`: `{abiertas: ["SAT","PTE"], cerradas: ["TER","CER"],
  cerradas_desde: "AAAA-MM-DD"}`;
- `reclamaciones`: cada una `{cod, estado, fecha, unidad_codigo, ubicacion,
  oficio_codigo, oficio_nombre, descripcion, referencia, incidencia_id}`, con
  `fecha` en `AAAA-MM-DD` o `null` (el `0` de Sigrid es nulo),
  `referencia` solo si empieza por `PVI-` e `incidencia_id` solo si está
  emparejada (R10);
- `hallazgos`: cada uno `{tipo, severidad, incidencia_id, sigrid_cod,
  sigrid_cods, criterios}` (`incidencia_id` es `null` en
  `referencia_desconocida`; `sigrid_cods` solo en `varias_en_sigrid`;
  `criterios` solo en `coincide`);
- `incidencias`: un objeto por **cada incidencia con algún hallazgo**,
  indexado por `incidencia_id`, con `{estado, unidad_codigo, ubicacion,
  oficio_codigo, descripcion, coincidencias_total}` de los **vigentes**: lo que
  necesita la vista de conflictos para enseñar el par sin tener la incidencia
  cargada;
- `resumen`: `{reclamaciones, por_estado, emparejadas,
  estados_desconocidos, incidencias_evaluadas, incidencias_con_conflicto,
  incidencias_con_aviso, por_tipo, por_criterio}`.

**R21.** Las reclamaciones deben ir en orden estable: fecha descendente
(`null` al final) y, a igual fecha, código descendente. Los hallazgos, por
severidad (conflicto primero), tipo, `incidencia_id` y código.

**R22.** Ninguna respuesta, tampoco las de error, debe llevar el `oid`, un
correo, el `ide` de una reclamación ni la referencia de la obra (`obride`), ni
ninguna de las columnas excluidas en R6. Los mensajes de error **no repiten**
ninguna fila ni ningún texto de Sigrid.

**R23.** El handler debe traducir: **400** `peticion_invalida`; **409**
`bandeja_demasiado_grande`, `reclamaciones_sin_verificar` u `obra_ambigua`;
**503** sin Sigrid, sin su configuración, fuera de entorno o sin base, con el
cuerpo de error de siempre (`_sin_sigrid_o_sin_base`).

## 6 · Logs y tiempos

**R24.** Cada petición debe dejar **una** línea `F-064 sigrid de la bandeja`
—con 200 o con error— con la obra, el resultado (`200` o el tipo del error),
`proceso_nuevo`, los segundos totales y los de cada tramo
(`construir.sigrid`, `construir.bandeja`, `bandeja.listar`, `sigrid.leer`,
`calculo`, `serializar`), con el cronómetro de F-060
(`interface_adapters/api/tiempos.py`) sin cambiarlo, y los recuentos:
reclamaciones, incidencias evaluadas y hallazgos por severidad. **Nunca** una
descripción, una ubicación, un nombre de oficio, una referencia, un código de
reclamación, un correo ni un `oid`.

**R25.** El adaptador debe registrar la obra, las filas, si llegó al techo y
los segundos de la lectura, **y nada más** (la forma del log de F-056).

## 7 · Lo que no cambia

**R26.** `GET /api/revision`, `GET /api/revision/historial`,
`POST /api/revision/acciones`, `POST /api/revision/normalizar` y las tres rutas
del volcado deben quedar **sin cambios** de contrato, de número de lecturas de
Sigrid y de logs. `motivos_no_aprobable` **no gana ningún motivo**: un conflicto
no impide aprobar en el backend. *(Depende de Q-4.)*

**R27.** Ninguna pieza nueva o tocada debe nombrar una ruta de la pasarela que
no sea `/api/sql/read`, ni importar las escrituras del ERP
(`infrastructure/sigrid/escrituras.py`, `graficos.py`, `volcado.py`).

**R28.** Sin variables de entorno nuevas, sin DDL, sin dependencias nuevas y
**sin caché**: cada petición lee Sigrid.

## 8 · El script de medición y los documentos

**R29.** `infra/29_reclamaciones_obra_sigrid.ps1` debe ser **solo lectura**,
ASCII sin BOM y con CRLF, pasar por `08_lectura_sigrid_comun.ps1` y lanzar
**la misma consulta** que el adaptador (texto idéntico, comprobado por un
test), e imprimir **solo recuentos**: reclamaciones por estado; las cerradas
por tramo de antigüedad (< 6, 6–12, 12–24 y > 24 meses); cuántas sin oficio y
cuántas sin ubicación; cuántas con referencia `PVI-`; cuántos grupos de
(unidad, oficio, ubicación) tienen más de una reclamación **dentro de
Sigrid**, y cuántas filas entran en ellos (la medida del ruido de R14); si
llegó al techo; y los segundos. **Ningún** texto, código de reclamación ni
referencia. Ningún valor de la pasarela, la base ni la clave en el fichero.

**R30.** `docs/ARCHITECTURE.md` (sección nueva y fila «sigrid-api» de la tabla
de acceso), `docs/INTEGRACION.md` §1 (la **cuarta lectura**) y
`azure-apps/postventa_incidencias.md` deben describir la lectura, la ruta, los
campos que se exponen y lo que no hace; y la fila de consumidores de
`azure-apps/sigrid_api.md` debe ganar esta lectura. En el **mismo trabajo**
(regla del ecosistema).

**R31.** Verificación en producción, **solo lectura**: `MANUAL (humano)`,
`tasks.md` Bloque A7 (y la medición previa T-A0, Bloque A1).

---

# Tramo B · front (F-064)

## 9 · La carga

**R50.** CUANDO se carga la bandeja de una obra, la página debe pedir
`GET /api/revision/sigrid` **a la vez** que la primera página de
`GET /api/revision`, sin esperar una a la otra. La lectura de Sigrid **se
reintenta** ante lo transitorio (es una lectura) y **no** bloquea ni retrasa
la lista de la bandeja.

**R51.** SI la lectura de Sigrid falla (503, 409, sin respuesta o tiempo
agotado), ENTONCES la bandeja debe seguir **entera y operativa** —listar,
filtrar, editar, descartar, aprobar— y el panel de Sigrid debe decir, con texto
propio por caso, que no se han podido mirar los conflictos, con un botón
**«Volver a mirar Sigrid»**. MIENTRAS se lee, «Leyendo Sigrid…».

**R52.** «Volver a mirar Sigrid» y el cambio de obra deben volver a pedir la
ruta; **ninguna otra cosa** la pide (ni una acción ni un cambio de filtro).

## 10 · Cómo se ve

**R53.** La página debe ofrecer un selector de vista: **«Bandeja»** (la lista
de F-038, por defecto), **«Ya en Sigrid (N)»** y **«Conflictos (N)»**, con N
sacados de la respuesta. *(Depende de Q-7.)*

**R54.** La vista «Ya en Sigrid» debe listar las reclamaciones de la respuesta,
**de solo lectura** y marcadas «Sigrid · solo lectura»: código, estado legible
(«Sin atender», «Pendiente», «Terminada», «Cerrada», «No procede»), fecha,
unidad (el nombre del catálogo de la página si la unidad está en él; si no, el
código), ubicación, oficio y descripción. Las emparejadas llevan «Volcada desde
el portal». **Ningún** botón, enlace ni formulario que escriba.

**R55.** Cada fila de la bandeja con hallazgos debe enseñar **una línea por
hallazgo**, compuesta por una única función pura (`lineaDeHallazgo`), con
estilo distinto para conflicto y aviso; si tiene más de 3 `coincide`, las 3
primeras y «y N más» con el `coincidencias_total`. Ejemplos de texto:
«Choca con RS26.09/0123 (Pendiente): misma unidad, oficio y ubicación»;
«Ya hubo una igual, cerrada: RS26.03/0456 (Cerrada, misma descripción)»;
«Sigrid ya tiene este parte: RS26.10/0074».

**R56.** La vista «Conflictos» debe listar los hallazgos con incidencia, de
solo lectura, enseñando de cada par la incidencia (con los campos de
`incidencias` de la respuesta) y la reclamación; y «Ir a la incidencia»
**solo** si esa incidencia está cargada en la lista; si no, una nota de cómo
llegar a ella (filtrar o «Ver más»). *(Depende de Q-7.)*

## 11 · Aprobar con un conflicto

**R57.** CUANDO una incidencia con algún hallazgo de severidad **conflicto**
ofrece «Aprobar», el primer clic **no debe mandar nada**: enseña los conflictos
y cambia el botón a **«Aprobar a pesar del conflicto»**; solo el segundo clic,
sobre la misma incidencia y sin haber cambiado de fila, manda la acción, con el
**mismo** `cuerpoDeAccion` de F-038, sin ningún campo nuevo. Con solo avisos,
«Aprobar» funciona como en F-038. *(Depende de Q-4.)*

**R58.** CUANDO una acción se acepta, el panel de Sigrid debe marcar «Los
conflictos pueden haber cambiado» y **no** volver a leer Sigrid sin un clic.
*(Depende de Q-8.)*

## 12 · Seguridad y forma

**R59.** Ni los textos de Sigrid, ni los códigos de reclamación, ni los
correos, ni el `oid` deben ir a `console` ni al almacenamiento del navegador.

**R60.** La lógica de presentar la respuesta, componer las líneas, contar, el
estado del panel y la doble confirmación debe vivir en un módulo **puro**
(`js/sigrid_bandeja.js`) probado con `node --test`; el HTML no lee la
respuesta cruda.

**R61.** `js/api.js` debe ganar **una** función de lectura,
`sigridDeLaBandeja(obra)`, con reintentos de lectura y el mensaje del
servicio; ninguna otra ruta nueva.

**R62.** `bandeja.html` no debe nombrar ninguna ruta de escritura nueva, ni
llamar a Sigrid, ni a `POST /api/revision/normalizar`; las acciones siguen
saliendo solo de un `@click`.

**R63.** `docs/ARCHITECTURE.md` (sección de la página de revisión), el README
del front y `azure-apps/postventa_incidencias.md` deben describir el panel.

**R64.** Verificación en producción, **solo lectura** salvo la acción de prueba
de R57: `MANUAL (humano)`, `tasks.md` B5.
