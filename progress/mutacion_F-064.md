<!-- progress/mutacion_F-064.md -->
# F-064 · Campaña de mutación a mano por familias (T6)

> **2026-11-26**, implementer, rama `feature/F-064-bandeja-con-sigrid`. Como F-038 (Bloque 1 quater) y F-040 (T3, T11):
> `harness.mutacion` solo muta Python, y F-064 es JS del front. Ámbito: `js/sigrid_bandeja.js` y los enganches de
> `js/revision.js` (`cargar()`, `aprobar()` y la composición en `appRevision()`).

## Método

> **Catálogo exacto (C-B3-1):** `progress/mutacion_F-064_catalogo.json`. Trae los 121 mutantes (S01–S112, R01–R06, E14, E15
> y E18), con su fichero, la línea en `6972c5c`, cada par `viejo → nuevo` tal cual y el resultado de cada pasada (fallos
> de node y de pytest, y los tests asesinos). Las tablas de abajo lo resumen con palabras.

- **118 mutantes** escritos a mano en 9 familias, que cubren todo lo que pide T6 (además de sus parientes cercanos). Cada uno
  es una sustitución exacta, que aparece **una sola vez** en el fichero. El catálogo exacto está versionado (arriba). El guion que los
  aplica era de la sesión.
- Por cada mutante, el guion: (1) comprueba `git diff --quiet` del fichero; (2) aplica el mutante; (3) corre
  `node --test --test-timeout=60000 "tests_js/*.test.js"` (toda la suite JS, 1264 tests en la pasada 1) y
  `python -m pytest tests/test_f064_front.py tests/test_f040_front.py` (las guardas estáticas de consola, almacenamiento,
  URL y rutas); (4) **restaura el original en un `finally`**; (5) vuelve a comprobar `git diff --quiet`. **Ningún mutante
  se quedó en el árbol**: los 118 + 16 + 3 pasaron las dos comprobaciones, y `git status` acabó limpio en el front.
- Un mutante **muere** si falla un test de `node`, se cancela uno (tiempo agotado) o falla un test de pytest.
- **Pasada 1** (sobre `6972c5c`): **103 muertos y 15 vivos.** Los vivos se reprodujeron a mano y se miró por qué ningún
  test los cazaba (C4 bis). Para 12 de ellos escribí 11 tests asesinos nuevos (`tests_js/sigrid_bandeja.test.js`, sección «T6»), y
  después volví a lanzar solo esos 15 y el que quedaba. **Final: 115 muertos y 3 equivalentes** (S14, S15 y S16, que son
  C-B2-6). Ninguna defensa se ha borrado para matar un mutante (RM6).

| Familia | Mutantes | Vivos en la pasada 1 | Vivos al final |
|---|---|---|---|
| F1 · El segundo clic | 24 | 6 (S05, S12, S14, S15, S16, S18) | 3 equivalentes (S14, S15, S16) |
| F2 · La carga y la lectura | 11 | 2 (R06, S25) | 0 |
| F3 · Qué relee Sigrid y la marca | 13 | 1 (S40) | 0 |
| F4 · Los filtros | 35 | 0 | 0 |
| F5 · Las líneas | 14 | 1 (S91) | 0 |
| F6 · La unidad | 3 | 1 (S94) | 0 |
| F7 · «Conflictos» e «Ir a la incidencia» | 6 | 2 (S96, S97) | 0 |
| F8 · La ficha | 5 | 0 | 0 |
| F9 · Datos guardados o que pasan a volcado | 7 | 2 (S106, S111) | 0 |
| **Total** | **118** | **15** | **3 equivalentes** |

## Los vivos de la pasada 1, uno a uno

| Id | Por qué ningún test lo cazaba | ¿Hueco real? | Ahora lo mata |
|---|---|---|---|
| S05 | `necesitaSegundoClic` con la misma fila y vista y **otra** incidencia no estaba probado. En la página «Aprobar» solo está en el detalle abierto (`fila` = incidencia), así que allí no se ve. | Sí, en el contrato de la función pura | `f064 R58 (T6, S05)` |
| S12, S91 | Con «Volver a mirar Sigrid» en vuelo, `presentado` sigue con la foto anterior. Nadie probaba que esa foto ni frena «Aprobar» ni pinta líneas. | **Sí**: con el mutante, una relectura bloquearía con conflictos viejos | `f064 R58 (T6, S12, S91)` |
| R06 | `appRevision()` (la composición de la página) no la montaba ningún test. Todos usan `crearAppRevision` y componen a mano. | **Sí**: sin la composición, la página se queda en la de F-040 sin avisar | `f064 R63 (T6, R06)`, con `vm` y una `window` doble |
| S25 | Solo estaba probada la respuesta tardía de **otra** obra. Faltaba la de la misma obra: A → B → A con la primera lectura de A aún en vuelo. | Sí | `f064 R52 (T6, S25)` |
| S40 | La acción «rechazada» del test era un 422, que no recarga. Un 409 `revision_desactualizada` recarga la bandeja y sustituye la fila. | **Sí**: el mutante marcaría R59 sin que nada se haya aceptado | `f064 R59 (T6, S40)` |
| S94 | Las opciones del filtro de unidad no estaban probadas. | Sí (cosmético: el desplegable sin nombre) | `f064 R54 (T6, S94)` |
| S96 | `sigridIrA` de una incidencia no cargada: con el mutante, `abrirDetalle` ya no hace nada (no está en la lista), pero la vista salta a «Bandeja». | Sí (menor) | `f064 R57 (T6, S96)` |
| S97 | El backend da `referencia_desconocida` con `incidencia_id: null` (`domain/models/sigrid_bandeja.py`), y el filtro por `null` ya lo quita. La guarda explícita es una defensa ante un contrato distinto. | Defensa sin probar | `f064 R57 (T6, S97)`: llega **con** incidencia y no sale |
| S106 | Ningún test daba una `ficha` con campos de más (DNI, dirección). | **Sí** (R61: guardar solo los de R33) | `f064 R61 (T6, S106)` |
| S111 | Ningún test miraba qué claves quedan del error en `sigrid`. | **Sí** (R61: ni el cuerpo ni el mensaje del servicio) | `f064 R61 (T6, S111)` |
| S18 | `sigridPendienteDe` sin mirar la vista. `sigridVer` ya anula el pendiente al cambiar de vista, pero un test (`la vista cambiada a mano…`) cambia `sigrid.vista` sin pasar por él. | Hueco de prueba | `f064 R58 (T6, S18)`: con la vista cambiada, el botón vuelve a decir «Aprobar» |

## Equivalentes (C-B2-6) · aceptados por escrito por el humano el 2026-11-27

**S14** (quitar la anulación de `cerrarDetalle`), **S15** (quitar la de `sigridAlCargar`) y **S16** (las dos a la vez)
no cambian ninguna conducta que se pueda observar. Son defensas **redundantes**, y se demuestra así (RM5, con ejecución):

- `aprobar()` solo puede llamarse desde el botón del detalle abierto (`bandeja.html`, dentro de
  `x-if="abierta === fila.incidencia_id"`), y el pendiente guarda `fila` = la incidencia abierta.
- `cerrarDetalle()` deja `abierta = null`. Para volver a pulsar «Aprobar» hay que reabrir el detalle, y el envoltorio de
  `abrirDetalle` anula el pendiente porque `abierta (null) !== incidenciaId`.
- `cargar()` llama a `this.cerrarDetalle()` antes que a `sigridAlCargar`, y cae en el caso anterior.
- **Demostración ejecutable:** quitar además la anulación de `abrirDetalle` los mata. **E14** = S14 + S13: muerto (2 tests).
  **E15** = S15 + S14 + S13: muerto (3 tests). Ver la tabla final.

Recomendación: **declararlos equivalentes y conservar las defensas** (RM6). Son baratas, y protegen el R58 si F-038 cambia
`cerrarDetalle()` o el orden de `cargar()`. **Aceptados por escrito por el humano el 2026-11-27** («ok a todo», en
respuesta al resumen final de la PARADA 2, que pedía expresamente aceptar S14, S15 y S16 como equivalentes). Las defensas
se conservan.

## Detalle por mutante

### F1 · El segundo clic (R58)

| Id | Mutante | Pasada 1 | Final | Test asesino |
|---|---|---|---|---|
| S01 | el segundo clic nunca manda | muerto | muerto | `f064 R58: con un conflicto, el primer clic no manda nada y el segundo manda el mismo cuerpoDeAccion` (+1) |
| S02 | un primer clic con conflicto manda | muerto | muerto | `f064 R58: cerrar el detalle entre los dos clics anula el primero` (+13) |
| S03 | un segundo clic en otra fila manda | muerto | muerto | `f064 R58: otra incidencia, otra fila u otra vista vuelven a pedir el primer clic` |
| S04 | un segundo clic en otra vista manda | muerto | muerto | `f064 R58: la vista cambiada a mano entre los dos clics anula el primero` (+1) |
| S05 | un segundo clic sobre otra incidencia manda | **vivo** | muerto | `f064 R58 (T6, S05): el pendiente de una incidencia no vale para el clic en otra, aunque coincidan fila y vista` |
| S06 | Sigrid sin leer o con error bloquea | muerto | muerto | `f064 R51, R58: con Sigrid en 400 peticion_invalida, la bandeja sigue entera y «Aprobar» es el de F-038` (+8) |
| S07 | ya_en_sigrid tratado como aviso | muerto | muerto | `f064 R56: las líneas de la tarjeta, con el estilo de conflicto según esConflicto (C-B1-2)` (+2) |
| S08 | varias_en_sigrid tratado como aviso | muerto | muerto | `f064 R58: ya_en_sigrid y varias_en_sigrid son conflicto aunque llegaran como aviso` |
| S09 | solo avisos también piden segundo clic | muerto | muerto | `f064 R58: sin hallazgos o con solo avisos, «Aprobar» manda al primer clic` (+1) |
| S10 | sigridAntesDeAprobar deja pasar el primer clic | muerto | muerto | `f064 R58: cerrar el detalle entre los dos clics anula el primero` (+10) |
| S11 | sigridAntesDeAprobar no arma el pendiente | muerto | muerto | `f064 R58: con un conflicto, el primer clic no manda nada y el segundo manda el mismo cuerpoDeAccion` (+2) |
| S12 | Sigrid sin leer se mira como leído | **vivo** | muerto | `f064 R58 (T6, S12, S91): con «Volver a mirar Sigrid» en vuelo, la foto anterior no frena ni pinta líneas` |
| S13 | abrir otra fila no anula el primer clic | muerto | muerto | `f064 R58: otra fila entre los dos clics anula el primero` |
| S14 | cerrar el detalle no anula el primer clic (C-B2-6) | **vivo** | **equivalente** | ver «Equivalentes» |
| S15 | recargar no anula el primer clic (C-B2-6) | **vivo** | **equivalente** | ver «Equivalentes» |
| S16 | S14 y S15 juntos (C-B2-6) | **vivo** | **equivalente** | ver «Equivalentes» |
| S17 | cambiar de vista no anula el primer clic | muerto | muerto | `f064 R58: otra vista entre los dos clics anula el primero` |
| S18 | el botón dice «a pesar del conflicto» también en otra vista | **vivo** | muerto | `f064 R58 (T6, S18): con la vista cambiada tras el primer clic, el botón vuelve a decir «Aprobar»` |
| S19 | el texto del segundo botón cambiado | muerto | muerto | `f064 R58: con un conflicto, el primer clic no manda nada y el segundo manda el mismo cuerpoDeAccion` (+2) |
| S20 | con Sigrid leyendo la tarjeta no dice nada (C-B2-1) | muerto | muerto | `f064 R58 (C-B2-1): con Sigrid leyendo, la tarjeta dice que aún no se han mirado los conflictos y que «Aprobar» va como siempre` (+1) |
| S21 | con Sigrid leyendo la tarjeta solo dice «Leyendo Sigrid…» (C-B2-1) | muerto | muerto | `f064 R58 (C-B2-1): con Sigrid leyendo, la tarjeta dice que aún no se han mirado los conflictos y que «Aprobar» va como siempre` |
| S22 | con Sigrid en error la tarjeta no dice nada | muerto | muerto | `f064 R51, R58: con Sigrid en 400 peticion_invalida, la bandeja sigue entera y «Aprobar» es el de F-038` (+6) |
| R01 | aprobar() sin el enganche del segundo clic (`revision.js`) | muerto | muerto | `f064 R58: cerrar el detalle entre los dos clics anula el primero` (+11) |
| R02 | el enganche de aprobar() invertido (`revision.js`) | muerto | muerto | `f064 R51, R58: con Sigrid en 400 peticion_invalida, la bandeja sigue entera y «Aprobar» es el de F-038` (+22) |

### F2 · La carga y la lectura (R50, R51, R64)

| Id | Mutante | Pasada 1 | Final | Test asesino |
|---|---|---|---|---|
| R03 | la carga espera a Sigrid (await) (`revision.js`) | muerto | muerto | `f064 R50, R51: una espera de Sigrid no retrasa la bandeja ni el panel de volcado` (+5) |
| R04 | la lectura de Sigrid tras la de la bandeja (`revision.js`) | muerto | muerto | `f064 R50: la lectura de Sigrid sale antes de que resuelva la bandeja, sin esperarla` (+2) |
| R05 | cargar() sin el enganche de Sigrid (`revision.js`) | muerto | muerto | `f064 R50, R51: una espera de Sigrid no retrasa la bandeja ni el panel de volcado` (+37) |
| R06 | appRevision() no compone el panel (`revision.js`) | **vivo** | muerto | `f064 R63 (T6, R06): appRevision() compone el panel de Sigrid sobre el de volcado, con el mismo api` |
| S23 | un fallo de Sigrid se propaga a la carga | muerto | muerto | `f064 R51, R58: con Sigrid en 400 peticion_invalida, la bandeja sigue entera y «Aprobar» es el de F-038` (+8) |
| S24 | la lectura se reintenta una vez | muerto | muerto | `f064 R51, R58: con Sigrid en 400 peticion_invalida, la bandeja sigue entera y «Aprobar» es el de F-038` (+8) |
| S25 | una respuesta tardía de otra lectura pisa la buena | **vivo** | muerto | `f064 R52 (T6, S25): de dos lecturas de la misma obra en vuelo, manda la última` |
| S26 | un error se queda como «leido» | muerto | muerto | `f064 R51, R58: con Sigrid en 400 peticion_invalida, la bandeja sigue entera y «Aprobar» es el de F-038` (+7) |
| S27 | un 503 da el texto genérico | muerto | muerto | `f064 R51: un texto propio por cada error de F-065 R23, todos con «no se han podido mirar»` |
| S28 | sin respuesta da el texto genérico | muerto | muerto | `f064 R51: un texto propio por cada error de F-065 R23, todos con «no se han podido mirar»` |
| S29 | el panel repite el mensaje del servicio | muerto | muerto | `f064 R51: un código desconocido, o un error sin forma, el texto genérico` |

### F3 · Qué relee Sigrid y la marca (R52, R59, R-1 (a))

| Id | Mutante | Pasada 1 | Final | Test asesino |
|---|---|---|---|---|
| S30 | la misma obra relee (filtro, recarga, volcadoReleer) | muerto | muerto | `f064 R52: ni un filtro, ni «Ver más», ni los filtros de Sigrid, ni una acción, ni su recarga por error releen Sigrid` (+3) |
| S31 | una acción relee Sigrid | muerto | muerto | `f064 R52: ni un filtro, ni «Ver más», ni los filtros de Sigrid, ni una acción, ni su recarga por error releen Sigrid` (+2) |
| S32 | volcadoReleer relee Sigrid | muerto | muerto | `f064 R59: tras un volcado, la misma marca y sin releer Sigrid` (+1) |
| S33 | «Registrar» relee Sigrid | muerto | muerto | `f064 R52, R59: «Registrar» no relee el panel de Sigrid ni lo toca` |
| S34 | «Registrar» pone la marca de R59 | muerto | muerto | `f064 R52, R59: «Registrar» no relee el panel de Sigrid ni lo toca` (+2) |
| S35 | «Ver más» relee Sigrid | muerto | muerto | `f064 R52: ni un filtro, ni «Ver más», ni los filtros de Sigrid, ni una acción, ni su recarga por error releen Sigrid` (+1) |
| S36 | un filtro relee Sigrid | muerto | muerto | `f064 R52: ni un filtro, ni «Ver más», ni los filtros de Sigrid, ni una acción, ni su recarga por error releen Sigrid` (+1) |
| S37 | «Volver a mirar» duplica con una lectura en vuelo | muerto | muerto | `f064 R52: «Volver a mirar Sigrid» relee una vez; con la lectura en vuelo, no se duplica` |
| S38 | un volcado no pone la marca | muerto | muerto | `f064 R59: tras un volcado, la misma marca y sin releer Sigrid` (+1) |
| S39 | una acción aceptada no pone la marca | muerto | muerto | `f064 R59: una acción aceptada marca el panel y no relee Sigrid; una rechazada, no` |
| S40 | una acción que recarga pone la marca | **vivo** | muerto | `f064 R59 (T6, S40): una acción que falla y recarga la bandeja (409) no pone la marca` |
| S41 | una acción rechazada pone la marca | muerto | muerto | `f064 R59: una acción aceptada marca el panel y no relee Sigrid; una rechazada, no` |
| S42 | «Volver a mirar» no quita la marca | muerto | muerto | `f064 R59: una acción aceptada marca el panel y no relee Sigrid; una rechazada, no` |

### F4 · Los filtros (R55)

| Id | Mutante | Pasada 1 | Final | Test asesino |
|---|---|---|---|---|
| S43 | estado ignorado | muerto | muerto | `f064 R55: estado, uno y varios a la vez` (+1) |
| S44 | estado invertido | muerto | muerto | `f064 R55: estado, uno y varios a la vez` (+1) |
| S45 | fecha desde ignorada | muerto | muerto | `f064 R55: fecha desde y hasta, con los bordes dentro; sin fecha, fuera` |
| S46 | fecha desde sin el borde | muerto | muerto | `f064 R55: fecha desde y hasta, con los bordes dentro; sin fecha, fuera` |
| S47 | fecha hasta ignorada | muerto | muerto | `f064 R55: fecha desde y hasta, con los bordes dentro; sin fecha, fuera` |
| S48 | fecha hasta sin el borde | muerto | muerto | `f064 R55: fecha desde y hasta, con los bordes dentro; sin fecha, fuera` |
| S49 | sin fecha pasa el filtro de fechas | muerto | muerto | `f064 R55: fecha desde y hasta, con los bordes dentro; sin fecha, fuera` |
| S50 | unidad ignorada | muerto | muerto | `f064 R55: los filtros se combinan (todos a la vez)` (+1) |
| S51 | unidad invertida | muerto | muerto | `f064 R55: los filtros se combinan (todos a la vez)` (+1) |
| S52 | oficio ignorado | muerto | muerto | `f064 R55: unidad, oficio y tipo por su código` |
| S53 | oficio invertido | muerto | muerto | `f064 R55: unidad, oficio y tipo por su código` |
| S54 | tipo ignorado | muerto | muerto | `f064 R55: unidad, oficio y tipo por su código` |
| S55 | tipo invertido | muerto | muerto | `f064 R55: unidad, oficio y tipo por su código` |
| S56 | persona ignorada | muerto | muerto | `f064 R53-R55: las vistas, sus conteos, los filtros en memoria, «N de M» y «Quitar filtros»` (+1) |
| S57 | persona invertida | muerto | muerto | `f064 R53-R55: las vistas, sus conteos, los filtros en memoria, «N de M» y «Quitar filtros»` (+2) |
| S58 | persona sin el contacto | muerto | muerto | `f064 R55: los filtros se combinan (todos a la vez)` (+1) |
| S59 | teléfono ignorado | muerto | muerto | `f064 R55: los filtros se combinan (todos a la vez)` (+1) |
| S60 | teléfono invertido | muerto | muerto | `f064 R55: los filtros se combinan (todos a la vez)` (+1) |
| S61 | teléfono comparado con los espacios de la ficha | muerto | muerto | `f064 R55: teléfono solo por cifras, en los de avisos y en los de las dos personas` |
| S62 | teléfono buscado con sus espacios | muerto | muerto | `f064 R55: teléfono sin cifras no filtra` (+1) |
| S63 | teléfono solo en los de avisos | muerto | muerto | `f064 R55: teléfono solo por cifras, en los de avisos y en los de las dos personas` |
| S64 | correo ignorado | muerto | muerto | `f064 R55: correo, en los de avisos y de las personas, sin mayúsculas` |
| S65 | correo invertido | muerto | muerto | `f064 R55: correo, en los de avisos y de las personas, sin mayúsculas` (+1) |
| S66 | texto ignorado | muerto | muerto | `f064 R55: los filtros se combinan (todos a la vez)` (+1) |
| S67 | texto invertido | muerto | muerto | `f064 R55: los filtros se combinan (todos a la vez)` (+1) |
| S68 | texto sin la descripción larga | muerto | muerto | `f064 R55: texto, en código, ubicación, descripción corta y larga, motivo y solución` |
| S69 | volcadas desde el portal ignorado | muerto | muerto | `f064 R55: solo volcadas desde el portal y solo con conflicto o aviso` |
| S70 | volcadas desde el portal invertido | muerto | muerto | `f064 R55: los filtros se combinan (todos a la vez)` (+1) |
| S71 | con hallazgo ignorado | muerto | muerto | `f064 R55: solo volcadas desde el portal y solo con conflicto o aviso` |
| S72 | con hallazgo invertido | muerto | muerto | `f064 R55: los filtros se combinan (todos a la vez)` (+1) |
| S73 | plegar sin quitar tildes | muerto | muerto | `f064 R53-R55: las vistas, sus conteos, los filtros en memoria, «N de M» y «Quitar filtros»` (+2) |
| S74 | plegar sin minúsculas | muerto | muerto | `f064 R53-R55: las vistas, sus conteos, los filtros en memoria, «N de M» y «Quitar filtros»` (+4) |
| S75 | con hallazgo sin sigrid_cods | muerto | muerto | `f064 R55: presentarSigrid marca las que nombra algún hallazgo (sigrid_cod o sigrid_cods)` (+1) |
| S76 | «Quitar filtros» no vacía | muerto | muerto | `f064 R53-R55: las vistas, sus conteos, los filtros en memoria, «N de M» y «Quitar filtros»` |
| S77 | filtrar muta la lista | muerto | muerto | `f064 R55: correo, en los de avisos y de las personas, sin mayúsculas` (+9) |

### F5 · Las líneas de hallazgo (R56)

| Id | Mutante | Pasada 1 | Final | Test asesino |
|---|---|---|---|---|
| S78 | el criterio sin su texto | muerto | muerto | `f064 R56: coincide conflicto, con los dos criterios en su orden` (+8) |
| S79 | la línea sin el parecido | muerto | muerto | `f064 R56: coincide conflicto, con los dos criterios en su orden` (+1) |
| S80 | la línea con la severidad cambiada | muerto | muerto | `f064 R56: coincide aviso, la reincidencia cerrada, con su mes` (+8) |
| S81 | el estilo de conflicto por la severidad, no por esConflicto (C-B1-2) | muerto | muerto | `f064 R56: las líneas de la tarjeta, con el estilo de conflicto según esConflicto (C-B1-2)` |
| S82 | un coincide aviso con el texto del conflicto | muerto | muerto | `f064 R56: coincide aviso, la reincidencia cerrada, con su mes` (+5) |
| S83 | las líneas en otro orden | muerto | muerto | `f064 R56: con tres coincide o menos no hay «y N más»; otra incidencia no se mezcla` (+2) |
| S84 | cuatro coincide visibles | muerto | muerto | `f064 R56: las líneas de una incidencia, los tres primeros coincide sin reordenar y «y N más»` (+1) |
| S85 | «y N más» con el total | muerto | muerto | `f064 R56: las líneas de una incidencia, los tres primeros coincide sin reordenar y «y N más»` (+1) |
| S86 | «y N más» sin coincidencias_total | muerto | muerto | `f064 R56: las líneas de una incidencia, los tres primeros coincide sin reordenar y «y N más»` |
| S87 | el estado de la reclamación inventado | muerto | muerto | `f064 R56: sin la reclamación en la respuesta, no se inventa estado ni fecha` |
| S88 | la línea de aviso sin el mes | muerto | muerto | `f064 R56: coincide aviso, la reincidencia cerrada, con su mes` (+4) |
| S89 | codigo_distinto sin el código guardado | muerto | muerto | `f064 R56: codigo_distinto con guardado_cod y sigrid_cod` |
| S90 | un tipo desconocido no sale | muerto | muerto | `f064 R56: un tipo desconocido, tal cual` |
| S91 | las líneas con Sigrid leyendo de nuevo (las viejas) | **vivo** | muerto | `f064 R58 (T6, S12, S91): con «Volver a mirar Sigrid» en vuelo, la foto anterior no frena ni pinta líneas` |

### F6 · La unidad (R54)

| Id | Mutante | Pasada 1 | Final | Test asesino |
|---|---|---|---|---|
| S92 | la unidad sin nombre en lo presentado | muerto | muerto | `f064 R54: el estado legible, la unidad por nombre o código y el tipo por nombre o código` |
| S93 | la unidad sin nombre en la página | muerto | muerto | `f064 R54: la unidad sale con el nombre del catálogo aunque Sigrid respondiera antes que la bandeja` |
| S94 | las opciones de unidad sin nombre | **vivo** | muerto | `f064 R54 (T6, S94): las opciones del filtro de unidad llevan el nombre del catálogo` |

### F7 · «Conflictos» e «Ir a la incidencia» (R57)

| Id | Mutante | Pasada 1 | Final | Test asesino |
|---|---|---|---|---|
| S95 | «Ir a la incidencia» de una no cargada | muerto | muerto | `f064 R57: «Conflictos» con su filtro por severidad; «Ir a la incidencia» abre la cargada en la bandeja` (+1) |
| S96 | sigridIrA sin mirar si está cargada | **vivo** | muerto | `f064 R57 (T6, S96): «Ir a la incidencia» de una no cargada no hace nada, ni cambiar de vista` |
| S97 | referencia_desconocida entre los pares | **vivo** | muerto | `f064 R57 (T6, S97): referencia_desconocida no sale en «Conflictos» aunque llegara con incidencia` |
| S98 | la severidad de «Conflictos» invertida | muerto | muerto | `f064 R57: avisos y todos; referencia_desconocida no sale nunca` (+2) |
| S99 | «todos» como «conflicto» | muerto | muerto | `f064 R57: avisos y todos; referencia_desconocida no sale nunca` (+1) |
| S100 | sigridIrA no vuelve a la bandeja | muerto | muerto | `f064 R57: «Conflictos» con su filtro por severidad; «Ir a la incidencia» abre la cargada en la bandeja` |

### F8 · La ficha (R60)

| Id | Mutante | Pasada 1 | Final | Test asesino |
|---|---|---|---|---|
| S101 | desplegar la ficha pide algo | muerto | muerto | `f064 R52, R61: el cambio de obra relee con la obra nueva y descarta lista, fichas y filtros` (+1) |
| S102 | un campo en blanco se pinta | muerto | muerto | `f064 R60: camposDeFicha, los que tienen valor, en el orden de R33; null y blanco fuera` (+1) |
| S103 | un campo null se pinta | muerto | muerto | `f064 R60: camposDeFicha, los que tienen valor, en el orden de R33; null y blanco fuera` (+1) |
| S104 | la ficha sin etiqueta | muerto | muerto | `f064 R60: camposDeFicha, los que tienen valor, en el orden de R33; null y blanco fuera` |
| S105 | la ficha no se pliega | muerto | muerto | `f064 R60: desplegar la ficha no hace ninguna petición y enseña los campos con valor` |

### F9 · Datos que se guardan o pasan a volcado (R61, R62)

| Id | Mutante | Pasada 1 | Final | Test asesino |
|---|---|---|---|---|
| S106 | la ficha entera en memoria (campos fuera de R33) | **vivo** | muerto | `f064 R61 (T6, S106): de la ficha solo quedan en memoria los campos de R33` |
| S107 | lo leído pasa a volcado | muerto | muerto | `f064 R61: los datos de Sigrid viven en `sigrid`; `volcado` sigue sin ficha tras «Registrar»` |
| S108 | lo leído se guarda en el almacenamiento | muerto | muerto | `test_f064_r62_ni_consola_ni_almacenamiento_ni_url` (+1) |
| S109 | lo leído va a la consola | muerto | muerto | `test_f064_r62_ni_consola_ni_almacenamiento_ni_url` (+1) |
| S110 | otra obra no descarta lo de la anterior | muerto | muerto | `f064 R52, R61: el cambio de obra relee con la obra nueva y descarta lista, fichas y filtros` |
| S111 | el error guarda el cuerpo del servicio | **vivo** | muerto | `f064 R61 (T6, S111): del error de Sigrid solo se guarda código, http y tipo` |
| S112 | lo leído en la URL | muerto | muerto | `test_f064_r62_ni_consola_ni_almacenamiento_ni_url` |

### Demostraciones de equivalencia (RM5)

| Id | Mutante | Resultado | Test asesino |
|---|---|---|---|
| E14 | S14 junto con S13 (cerrar y reabrir sin anular) | muerto | `f064 R58: cerrar el detalle entre los dos clics anula el primero` (+1) |
| E15 | S15 junto con S14 y S13 (recargar, cerrar y reabrir sin anular) | muerto | `f064 R58: cerrar el detalle entre los dos clics anula el primero` (+2) |
