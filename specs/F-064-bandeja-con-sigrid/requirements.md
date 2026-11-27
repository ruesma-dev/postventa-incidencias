<!-- specs/F-064-bandeja-con-sigrid/requirements.md -->
# F-064 · La bandeja enseña también las incidencias que ya están en Sigrid y los conflictos con lo importado — Requisitos

> **La página** (`bandeja.html`) de la spec conjunta partida por el límite de servicio (Q-1, aprobada por el humano el
> 2026-10-21): requisitos **R50–R69**. El backend es **F-065** (`specs/F-065-revision-sigrid-backend/`), `done` y
> desplegada el 2026-10-31: su contrato **implementado** (R20–R23, R33, R42) es el que consume esta página.
> Rigor **`critico`**: es la pantalla con la que se aprueba lo que luego se escribe en Sigrid, y enseña datos
> personales de clientes.
>
> **Decisiones del humano del 2026-10-21**, todas «Aprobada por el humano el 2026-10-21» (`design.md` §7 y F-065
> `design.md` §14): Q-1 partición; **Q-2 todas las reclamaciones de la obra, con filtros en pantalla**; Q-3 criterios;
> **Q-4 no bloquea: aviso y segundo clic**; Q-5 ruta aparte; **Q-6 los datos personales se enseñan en la página**,
> nunca en consola, almacenamiento, logs ni repositorio; Q-7 a Q-10 como se recomendaban; **N-1** una sola lectura con
> el techo de la pasarela (llegan todas las reclamaciones de la obra de una vez), N-2 la «descripción parecida» y
> **N-3 todo en el listado, una sola ruta**: los datos personales viajan con cada reclamación para poder **buscar y
> filtrar por propietario o teléfono**; no hay ficha bajo demanda.
>
> **Conciliación con `dev` `7c9b89c` (2026-11-26, spec-author).** Desde la aprobación se cerraron F-065, F-038, F-040
> (panel de volcado con «Registrar», que lee la misma ruta) y F-072 (tipo de reclamación). Los ajustes de hecho van
> marcados **[C-1126]** y no cambian ninguna decisión; **R-1 y R-2**, decididas por el humano el 2026-11-26 con la
> opción (a) (`design.md` §7), ajustan R50, R59 y R64. Detalle: `progress/spec_F-064.md`, «Revisión contra dev».

## 0 · De dónde sale

Petición del humano (2026-10-20): «en la bandeja de revisión deberán poder verse tanto las incidencias que queremos
importar que salen del Excel, como las que ya hay en Sigrid y si hay conflictos entre ellas». F-065 sirve las
reclamaciones de la obra, con sus datos (también los personales de su R33), y los hallazgos, en **una sola ruta**
(`GET /api/revision/sigrid`); esta ficha los enseña en `bandeja.html`, junto a la revisión de F-038, que no cambia.
[C-1126] Hoy solo la pide «Registrar» (F-040 R60), que enseña las candidatas sin `ficha`: nada de esto está hecho.

## 1 · La carga

**R50.** CUANDO se carga la bandeja de una obra, la página debe pedir `GET /api/revision/sigrid` **a la vez** que la
primera página de `GET /api/revision`, sin esperar una a la otra. La lectura de Sigrid **no se reintenta sola**
(R-2 (a), humano, 2026-11-26: el reintento es «Volver a mirar Sigrid») y **no** bloquea ni retrasa la lista.
[C-1126] La lectura de «Registrar» (F-040 R60, C-4 de F-040) sigue siendo suya y aparte: esta no la sustituye.

**R51.** SI la lectura de Sigrid falla, ENTONCES la bandeja debe seguir **entera y operativa** —listar, filtrar,
editar, descartar, aprobar, y el panel de volcado— y el panel de Sigrid debe decir, con texto propio por caso, que no
se han podido mirar las reclamaciones ni los conflictos, con un botón **«Volver a mirar Sigrid»**. MIENTRAS se lee,
«Leyendo Sigrid…». [C-1126] Los casos son los de F-065 R23: 400 `peticion_invalida`; 409
`bandeja_demasiado_grande`, `reclamaciones_sin_verificar` (el techo o `truncated`) y `obra_ambigua`; 503; y sin
respuesta o tiempo agotado. Un código desconocido, el texto genérico.

**R52.** «Volver a mirar Sigrid» y el cambio de obra deben volver a pedir el listado de Sigrid; **ninguna otra cosa**
lo pide (ni una acción, ni un filtro, ni «Ver más»). [C-1126] Tampoco la recarga tras una acción con error
(`queHacerConElError`), ni la relectura de la bandeja tras un ensayo o un volcado (F-040 R53.5), ni «Registrar»: todas
pasan por `cargar()` de F-038 con la misma obra.

## 2 · Cómo se ve

**R53.** La página debe ofrecer un selector de vista: **«Bandeja»** (la de F-038, por defecto), **«Ya en Sigrid (N)»**
y **«Conflictos (N)»**, con N de la respuesta (Q-7, aprobada el 2026-10-21).

**R54.** La vista «Ya en Sigrid» debe listar **todas** las reclamaciones de la respuesta, de solo lectura, marcadas
«Sigrid · solo lectura»: código, estado legible («Sin atender», «Pendiente», «Terminada», «Cerrada», «No procede»
para `SAT`, `PTE`, `TER`, `CER`, `NPR`; un código desconocido, tal cual), fecha, unidad (el nombre del catálogo de la
página si la unidad está en él; si no, el código), ubicación, oficio, tipo, descripción, **propietario** y **persona
que reclama**; las emparejadas (`incidencia_id` no nulo), «Volcada desde el portal». Pagina en el navegador de 100 en
100 con «Ver más». **Ningún** botón, enlace ni formulario que escriba. *(N-1 de F-065: llegan todas en una
respuesta.)* [C-1126] El tipo es `tipo_nombre` (de `auxtrcp`, el catálogo del «Listado» de F-072) o, sin nombre,
`tipo_codigo`; el nombre de la unidad, con la misma regla que ya usa el panel de volcado (`design.md` §3).

**R55.** *(Q-2, aprobada el 2026-10-21.)* La vista «Ya en Sigrid» debe tener **filtros en pantalla**, aplicados en el
navegador sobre lo ya leído y sin volver a pedir nada: **estado** (varios a la vez; por omisión, todos), **fecha
desde** y **fecha hasta**, **unidad**, **oficio**, **tipo**, **persona** (busca en propietario, persona que reclama y
persona de contacto), **teléfono** (compara solo las cifras, en todos los teléfonos de la reclamación y de sus
personas: «000 00 00 00» encuentra «000000000»), **correo** (en los de avisos y de las personas, sin mayúsculas),
**texto** (en código, ubicación, descripción corta y larga, motivo y solución, sin tildes ni mayúsculas), **«solo
volcadas desde el portal»** y **«solo con conflicto o aviso»**; un recuento «N de M» y «Quitar filtros». *(N-1 y N-3
de F-065.)* [C-1126] Campos de la `ficha` que mira cada filtro: `design.md` §3.

**R56.** Cada tarjeta de la bandeja con hallazgos debe enseñar **una línea por hallazgo**, compuesta por una única
función pura (`lineaDeHallazgo`), con estilo distinto para conflicto y aviso; con más de 3 `coincide`, las 3 primeras
y «y N más» (`coincidencias_total`). Ejemplos: «Choca con RS26.09/0123 (Pendiente): misma unidad, oficio y
ubicación»; «Choca con RS26.08/0046 (Sin atender): misma unidad y descripción parecida (50 %)»; «Ya hubo una igual,
cerrada: RS26.03/0456 (Cerrada, mayo de 2026)»; «Sigrid ya tiene este parte: RS26.10/0074». [C-1126] Un texto por
cada uno de los siete tipos de F-065 R21 (`coincide`, `ya_en_sigrid`, `varias_en_sigrid` con sus `sigrid_cods`,
`volcada_no_encontrada` y `codigo_distinto` con `guardado_cod`, `anulada_en_sigrid`, `referencia_desconocida`); un
tipo desconocido, tal cual. Los `coincide` se toman en el orden de `hallazgos`, **sin reordenar** (R21 de F-065), y
el texto de cada criterio es el mismo que ya enseña el panel de volcado.

**R57.** La vista «Conflictos» debe listar los hallazgos con incidencia, de solo lectura, con un filtro **conflictos /
avisos / todos** (por omisión, conflictos), enseñando de cada par la incidencia (los campos de `incidencias` de la
respuesta) y la reclamación; «Ir a la incidencia» **solo** si está cargada en la lista; si no, una nota de cómo
llegar (filtrar o «Ver más»). [C-1126] `referencia_desconocida` no tiene incidencia: no sale aquí, sino en «Ya en
Sigrid» con «solo con conflicto o aviso».

## 3 · Aprobar con un conflicto (Q-4, aprobada el 2026-10-21)

**R58.** CUANDO una incidencia con algún hallazgo de severidad **conflicto** ofrece «Aprobar», el primer clic **no
debe mandar nada**: enseña los conflictos y cambia el botón a **«Aprobar a pesar del conflicto»**; solo el segundo
clic, sobre la misma incidencia y sin haber cambiado de fila ni de vista, manda la acción, con el **mismo**
`cuerpoDeAccion` de F-038, sin ningún campo nuevo. Con solo avisos, «Aprobar» funciona como en F-038. Con Sigrid sin
leer o con error, «Aprobar» funciona como en F-038 y la tarjeta dice que los conflictos no se han podido mirar.
[C-1126] Son de severidad conflicto `coincide` con `SAT`/`PTE`, `ya_en_sigrid` y `varias_en_sigrid` (F-065 R11, R13
bis, R17). Este segundo clic **no sustituye** a la guarda del ensayo (F-065 R44–R45) ni a la casilla «Incluirla…» de
F-040 R62: son otro momento y siguen igual.

**R59.** CUANDO una acción se acepta, el panel de Sigrid debe marcar «Los conflictos pueden haber cambiado» y **no**
volver a leer Sigrid sin un clic (Q-8, aprobada el 2026-10-21). [C-1126] Qué hace tras un volcado de F-040 (que sí
escribe en Sigrid) o tras un ensayo con algún `idempotente` (los que releen la bandeja, F-040 R53.5), la misma marca
y sin releer; «Registrar» no la toca (R-1 (a), humano, 2026-11-26).

## 4 · La ficha de una reclamación (Q-6 y N-3 de F-065, aprobadas el 2026-10-21)

**R60.** Cada reclamación de «Ya en Sigrid» y de «Conflictos» debe poder **desplegar su ficha** con lo que ya trae la
respuesta —descripción larga, motivo, urgencia, forma de comunicación, fecha prevista, solución, clase, teléfonos y
correo de avisos, propietario, persona que reclama y persona de contacto con sus teléfonos y correos—, de solo
lectura, **sin pedir nada al servidor**, con un aviso «Datos personales: no los copies fuera de Sigrid». Un campo sin
valor no se pinta. [C-1126] «Sin valor» es `null` **o texto en blanco**: así llegan hoy `motivo` y `urgencia`
(verificación de F-065 en producción, `progress/current.md`).

**R61.** Los datos de Sigrid —la lista, las fichas y los filtros con texto— deben vivir **solo en memoria**: al
cambiar de obra o recargar, se descartan; no se guardan en el almacenamiento del navegador ni en la URL. [C-1126]
Viven en su propia clave del componente, aparte de `volcado`, que sigue sin guardar la `ficha` (F-040 R55, R61).

## 5 · Seguridad y forma

**R62.** Ni los datos de Sigrid —textos, nombres, teléfonos, correos, referencias, códigos de reclamación—, ni los
correos de quien revisa, ni el `oid` deben ir a `console` ni al almacenamiento del navegador (`localStorage`,
`sessionStorage`, IndexedDB), tampoco los filtros si llevan texto. [C-1126] En `bandeja.html`, `js/revision.js` y
`js/volcado.js` ya lo fijan F-038 R15 y F-040 R55; F-064 extiende esas guardas a `js/sigrid_bandeja.js`.

**R63.** La lógica de presentar, filtrar, componer las líneas, contar, el estado del panel, la ficha y la doble
confirmación debe vivir en un módulo **puro** (`js/sigrid_bandeja.js`) probado con `node --test`; el HTML no lee la
respuesta cruda. [C-1126] Como `js/volcado.js`, el mismo módulo trae además el panel que se mezcla en el único
`appRevision()` (`conPanel`, F-035 R70); `js/revision.js` solo gana dos enganches (`design.md` §1).

**R64.** *(R-2 (a), humano, 2026-11-26.)* La página debe leer con `revisionSigrid(obra)` de `js/api.js` (F-040,
**sin** reintentos, con el mensaje del servicio); `js/api.js` no gana ninguna función ni ruta nueva.

**R65.** `bandeja.html` no debe nombrar ninguna ruta de escritura nueva, ni llamar a la pasarela, ni a `POST
/api/revision/normalizar`; las acciones siguen saliendo solo de un `@click`. [C-1126] Ya lo fijan, para
`bandeja.html`, `js/revision.js` y `js/api.js`, F-038 R23 y F-040 R56/R60 (ninguna `/api/` en la página, rutas de
`js/api.js` cerradas); F-064 añade `js/sigrid_bandeja.js` a esas guardas.

**R66.** Todo texto que venga de Sigrid se pinta como **texto** (`x-text`), nunca como HTML (`x-html`), ni en la lista
ni en la ficha.

**R67.** Los tests usan **solo datos inventados** («Ejemplo …», `@ejemplo.invalid`, `000 000 000`); un test comprueba
que los ficheros de tests de F-064 no traen otro dominio de correo.

**R68.** `docs/ARCHITECTURE.md` (sección de la página de revisión), el README del front y
`azure-apps/postventa_incidencias.md` deben describir el panel, los filtros, la ficha y dónde no van los datos
personales. [C-1126] El documento de `azure-apps` es copia de `docs/INTEGRACION.md` (su fuente): se editan los dos, y
su fila «Las reclamaciones de Sigrid en la revisión» deja de decir «la página de F-064, todavía no» sin perder lo que
fija `test_f065_documentacion.py`.

**R69.** Verificación en producción: `MANUAL (humano)`, `tasks.md` Bloque B5.
