<!-- docs/INTEGRACION.md -->
# Integración con el ecosistema · postventa-incidencias

> **Origen**: este repositorio. **Fecha**: 2026-10-31. **Última feature que
> lo tocó**: F-065, las reclamaciones de Sigrid en la revisión —la ruta
> `GET /api/revision/sigrid`, una cuarta lectura de `sigrid-api`, con datos
> personales que se enseñan y no se guardan, y la **guarda del ensayo**, que
> relee Sigrid antes de mandar nada (§1, §4, §6, §7, §8 y §9)—, **desplegada
> el 2026-10-31 desde `dev` `ed590bd`** y verificada en solo lectura (T-A11 a
> T-A17); T-A18 pendiente (el ensayo con la guarda). Ninguna tabla, ni
> variable, ni escritura.
> Antes, F-038, la página de revisión de la bandeja en el front
> —`bandeja.html`, que consume las tres rutas de F-056 ya documentadas y no
> añade rutas, ni variables, ni tablas, ni lecturas de Sigrid (§8)—,
> publicada el 2026-10-21, verificada en producción el 2026-11-09 y `done` el 2026-11-11.
> Antes, F-059, el volcado a Sigrid en el backend —crear como **partes de
> reclamación** del ERP de producción las incidencias aprobadas de la bandeja,
> con un ensayo previo, una tabla append-only de eventos, tres endpoints y una
> ventana propia que se publica cerrada (§1, §2, §3 bis, §4, §7, §8 y §9)—,
> **desplegada** el 2026-10-17 (desde `dev` `81049bc`, con la ventana
> cerrada) y **verificada** en producción el 2026-10-19 en la obra 0626 (un
> parte creado y anulado después desde la UI de Sigrid).
> Antes, F-060, normalizar las ubicaciones de la bandeja al texto exacto
> de Sigrid —una ruta nueva, revisiones del **sistema** en la tabla de F-056,
> también tras cada importación, y una línea de tiempos por listado (§1, §2,
> §4, §6, §7, §8 y §9)—, **desplegada** el 2026-10-13 y verificada en el
> entorno el 2026-10-14 (T26 y T27), con la importación diferida del
> Bloque 7 publicada el 2026-10-14.
> Antes, F-056, la revisión de la bandeja en el backend —una tabla
> append-only, tres endpoints, el correo de quien revisa y una tercera lectura
> de Sigrid—, **desplegada** el 2026-10-09 y verificada en el entorno (T19);
> F-053 el 2026-10-06 (dos campos aditivos, §8); F-036, **desplegada**
> desde su rama entre el 2026-10-02 y el 2026-10-05 y verificada en el entorno
> (T29) —el 2026-10-01, la lectura del Excel en un proceso hijo y lo que exige
> a la instancia (§6)—; F-013 el 2026-09-24; nació con F-005.
>
> Este documento es la **fuente de verdad** de lo que `postventa-incidencias`
> consume del ecosistema de Ruesma y de lo que expone a los demás. Se copia a
> `azure-apps/postventa_incidencias.md` (regla 1 del `README.md` de
> `azure-apps/`), y **el dueño del documento es este proyecto**: si cambia lo
> que consumimos, se actualiza aquí en el mismo trabajo, no después.
>
> **Ni un valor de conexión.** Aquí van nombres de recurso y nombres de
> variable de entorno; ni hosts, ni usuarios, ni contraseñas, ni IDs de
> suscripción, tenant u objeto, ni direcciones internas. Lo vigila
> `services/postventa-api/tests/test_f005_integracion_sin_secretos.py`, que
> falla si alguno entra.

> **CORTE HECHO el 2026-09-25 (11:41 UTC).** Lo que este documento describe
> «desde el corte» está **desplegado**: el archivo va a la biblioteca de
> Posventa (`SHAREPOINT_ESTRUCTURA=posventa`, carpeta base en la raíz —escrita
> `/` desde el 2026-10-01: vacía no llegaba a la aplicación, F-051—, crear
> carpetas activo), con F-049 (las villas que se crean llevan tres cifras,
> `VILLA 008`). Lo que dice «hasta el corte» queda como histórico; no se borra.

## 1 · Qué consumimos hoy

| Recurso | Compartido con | Qué hacemos | Desde |
|---|---|---|---|
| PostgreSQL `psql-albaranes-rs9k2` | `albaranes`, `partes`, `datamart-seg-anual` | Base propia `postventa`: estado de remesas, partes, validaciones, archivo, cierres y el **histórico de estado** de cada parte (F-028); desde **F-036**, las importaciones del Excel de la propiedad, la **bandeja de incidencias** y las decisiones sobre oficios casi duplicados; desde **F-056**, la **revisión** de esa bandeja (append-only, con el correo de quien revisa); desde **F-059**, los **eventos del volcado** a Sigrid (append-only, con el correo de quien vuelca); desde **F-072**, la columna `tipo_reclamacion` en la bandeja y en la revisión (§2) | **F-005** / **F-036** / **F-056** / **F-059** / **F-072** |
| `sigrid-api` | todo el ecosistema | Lectura de la reclamación **y DOS ESCRITURAS en el ERP de producción**: el **parte adjunto como gráfico** —`POST /api/sigrid/concepto-grafico`, tres filas en dos bases— y el **cierre** —`con.est` al estado de cierre y su fila de auditoría en `dbo.log`—. Solo desde el entorno desplegado y con el interruptor encendido. Desde **F-036**, además, **dos lecturas del catálogo de una obra** (sus unidades y sus oficios con proveedor), solo por `sql/read`; desde **F-056**, una **tercera lectura**, las **ubicaciones válidas** de la tipología de cada unidad, también solo por `sql/read`; desde **F-059**, una **TERCERA ESCRITURA**: la creación de **partes de reclamación** —`POST /api/sigrid/partes-reclamacion`, en lote, con ensayo previo y con su propia ventana— (§3 bis). **Desde F-065**, una **cuarta lectura**, las **reclamaciones de la obra** con datos personales, solo por `sql/read`, y la **guarda del ensayo**, que relee por unidades sin ellos. **Desde F-071**, la tercera lectura también al descargar la plantilla y al importar, antes de validar: ninguna lectura nueva. **Desde F-072**, una **quinta lectura**, los **tipos de reclamación** vigentes de `dbo.auxtrcp`, solo por `sql/read`, y el `tipo` de los partes que creamos deja de ser siempre `0002`: es el **tipo efectivo** de cada incidencia | F-008 / **F-009** / **F-012** / **F-036** / **F-056** / **F-059** / **F-065** / **F-071** / **F-072** |
| SharePoint (Graph) | IT | Archivo de los PDF validados | F-006 |
| Gemini | — | Extracción multimodal y clasificación de firma | F-003 |
| Entra ID | todo el ecosistema | Autenticación del front y de la tarjeta del portal | F-010 |

**Lo nuevo de F-005 es la primera fila**, y es la única que mete a este
proyecto como **cuarto inquilino** de un servidor que ya usaban otros tres.

**Lo nuevo de F-009 es la segunda**, y hay que decirlo con todas las letras:
hasta ahora este proyecto **solo leía** de Sigrid. Desde F-009 **escribe en el
ERP del que depende toda la empresa**. Qué escribe, con qué puertas y qué se
rompe si alguien cambia la configuración de escritura de la pasarela está en
**§3 bis**.

**Y lo nuevo de F-012 es la segunda escritura**, que además es la primera que
toca **dos bases** —la de negocio y la documental— y la primera que
**transporta el PDF del parte**, con el DNI manuscrito del cliente dentro,
hasta Sigrid. Va por el endpoint de dominio de la pasarela y **exige
precondiciones de configuración que son de su dueño**, no nuestras: §3 bis y
§6.

> **Enmienda del 2026-09-24 (F-013) · dos filas de esta tabla cambian el día
> del corte, no antes.** La de SharePoint dice, literal, que compartimos el
> recurso con «IT» para el «Archivo de los PDF validados». Es verdad **hasta
> el corte de F-013** (`docs/DESPLIEGUE.md` §9): desde ese día el archivo va a
> la biblioteca «Documentos compartidos» del **sitio de Posventa** —decisión
> del humano del 2026-09-18, H1— con la estructura que ya usa Posventa, y
> **ahí sí escribimos en algo que es suyo**. Y la de `sigrid-api` gana **dos
> lecturas por cada parte que se archiva**, por `sql/read`. Ni un recurso de
> Azure nuevo, ni una tabla, ni una columna. El detalle, en §3 («Con F-013»).

**Lo nuevo de F-036** (2026-09-30; implementada en su rama y **sin
desplegar**) es una **segunda vía de entrada** al servicio, además de los
partes escaneados: Posventa descarga una **plantilla** `.xlsx` de una obra, la
propiedad la rellena con sus incidencias y el Excel se importa a una
**bandeja** del esquema propio. Para generar la plantilla y validar lo
importado, el servicio lee en Sigrid **el catálogo de la obra**: dos lecturas
más en la fila de `sigrid-api` y tres tablas más en la de PostgreSQL (§2).
**Solo lee**: F-036 no escribe nada en el ERP. Tampoco consume ningún recurso
de Azure nuevo; el servicio gana dos dependencias de Python, `openpyxl` (leer y
generar el `.xlsx`) y `defusedxml` (que `openpyxl` usa por debajo para no
abrir un XML malicioso), que el despliegue instala en la compilación remota.

### Con F-036 · el catálogo de una obra: dos lecturas de `sigrid-api`

Dos lecturas por `POST /api/sql/read`, parametrizadas, con `max_rows` a 1.000
y **ninguna escritura**. Se hacen al descargar la plantilla, al importar un
Excel (salvo que ese mismo fichero ya estuviera importado) y al pedir o
registrar decisiones sobre oficios repetidos:

1. **Las unidades de posventa de la obra**: `dbo.upv` con `dbo.con` dos veces
   —la obra y la unidad—, buscando la obra por su código **literal**, sin
   quitar ceros. Si ninguna obra tiene unidades con ese código es
   `obra_sin_unidades`; si son varias obras, `obra_ambigua`.
2. **Los oficios de la obra con su proveedor**: `dbo.obrofc` con `dbo.auxofc`
   —el oficio, sin los dados de baja— y `dbo.con` —el proveedor, con un
   `LEFT JOIN`: una fila de `obrofc` sin proveedor es un oficio de la obra que
   no ofrece ningún par oficio · proveedor—.

El SQL exacto vive en
`services/postventa-api/infrastructure/sigrid/consultas_catalogo.py` y un test
lo fija carácter a carácter; aquí no se duplica.

- **El techo.** Si cualquiera de las dos llega a las **1.000 filas**, la lista
  puede venir cortada y es `catalogo_sin_verificar` (409): no se genera una
  plantilla ni se valida un Excel contra un catálogo incompleto. Una
  respuesta marcada como cortada con **menos** filas es
  `CatalogoNoDisponible` (503).
- **Las puertas.** Exige `ENTORNO` en `dev` o `pro` y la configuración de la
  pasarela, como las demás lecturas; **no** mira `CIERRE_HABILITADO` ni
  `ARCHIVO_HABILITADO`: leer el catálogo no abre ninguna ventana de
  escritura. Desde un puesto de trabajo no se lee el ERP.
- **Si la pasarela falla.** Lo transitorio se reintenta, como en toda lectura;
  si no responde, tarda o devuelve algo que no sirve, es
  `CatalogoNoDisponible`: **503**, y no se genera ni se importa nada.
- **Qué no sale.** Ni la referencia interna de la obra en el ERP ni los
  nombres de unidades o de proveedores van a un log; sí el código de obra, el
  número de filas y los segundos de cada lectura.
- **Volumen.** Dos lecturas por cada acción de una persona —una plantilla, una
  importación, una consulta de propuestas—; no hay procesos por lotes.

**Para el dueño de `sigrid-api`**: F-036 **no pide ningún cambio**; depende de
que `sql/read` siga sirviendo hasta 1.000 filas por petición (§6). Lo que sí le
pide algo son otras fichas, y se dice aquí para que no sorprenda: el volcado
(**F-059**, el backend, y **F-040**, su panel en `bandeja.html`, en producción)
vuelca lo aprobado de la bandeja a Sigrid con el alta en lote de reclamaciones
(`azure-apps/sigrid_api.md` §8.9, que hoy no admite la urgencia), y **F-039**
necesitará dar de alta en `obrofc` la pareja oficio–proveedor.

**Lo que queda fuera de F-036**, con su ficha: **las actividades del
proveedor** (`conact` → `auxpronat`) y la correspondencia actividad → oficio
son **F-039**; **agrupar los proveedores casi duplicados** del maestro es
**F-050**. Las dos se midieron en F-036 y salieron de ella por decisión del
humano del 2026-09-29; F-036 les deja hecha la costura en la base (§2). El
detalle está en `specs/F-036-importar-excel/`.

**Lo nuevo de F-056** (2026-10-08; implementada en su rama y **sin
desplegar**) es la **revisión de la bandeja** en el backend: editar,
descartar, aprobar y recuperar cada incidencia importada, con constancia de
quién y cuándo, para que solo lo aprobado sea candidato al volcado de
**F-040**. Para validar lo que se edita o se aprueba contra lo que Sigrid dice
**hoy**, el servicio vuelve a hacer las dos lecturas del catálogo de F-036 y
**una tercera**, las ubicaciones válidas de cada unidad; y guarda cada acción
en una tabla más del esquema propio (§2). **Solo lee**: F-056 no escribe nada
en el ERP. Ni un recurso de Azure nuevo, ni una dependencia, ni una variable
de entorno.

### Con F-056 · la tercera lectura: las ubicaciones válidas

Desde F-056 son **tres lecturas** por `POST /api/sql/read`, todas
parametrizadas, con `max_rows` a 1.000 y **ninguna escritura**: las dos del
catálogo de F-036, sin cambiar una letra, y la de las **ubicaciones válidas**
de cada unidad de posventa de la obra. Una ubicación solo se puede aprobar si
es una de las que Sigrid tiene para **la tipología de su unidad**.

- **Qué lee.** `dbo.upv` con `dbo.con` dos veces —la obra y la unidad, con el
  mismo filtro de obra que la lectura de unidades de F-036— y, con un
  `LEFT JOIN`, `dbo.prmtpl` por la tipología de la unidad (`upv.obrtplide`):
  una fila por unidad con su código y el texto de `prmtpl.ubica`, leído
  entero. La lista se parte por `;` y cada valor se recorta; los vacíos y los
  de más de 48 caracteres no cuentan, y solo se quitan los repetidos
  **exactos**. Una unidad sin tipología, o con la lista vacía, no admite
  ninguna ubicación. La comparación es **exacta** tras recortar —sin plegar
  mayúsculas ni tildes: es el dato de Sigrid tal cual, erratas incluidas— y
  **por unidad**: una ubicación de otra unidad de la misma obra no vale.
- **Cuándo.** **Una vez por petición**, después de las dos de F-036 y
  compartida por todas las filas: en cada página de `GET /api/revision` y en
  las acciones `editar` y `aprobar` de `POST /api/revision/acciones`. Nunca en
  `descartar`, `recuperar` ni el historial, que no leen Sigrid. Sin caché
  entre peticiones.
- **El techo y los errores**, los de F-036: con **1.000 filas** es
  `catalogo_sin_verificar` (409) y no se valida ni se aprueba nada; cortada
  por debajo del techo, o si la pasarela no responde, `CatalogoNoDisponible`
  (**503**) sin escribir nada.
- **Las puertas**, las de F-036: `ENTORNO` en `dev` o `pro` y la configuración
  de la pasarela; **no** mira `CIERRE_HABILITADO` ni `ARCHIVO_HABILITADO`.
- **Qué no sale.** El texto de la tipología no va a ningún log: solo el código
  de obra, cuántas unidades, cuántas sin tipología y los segundos.
- **Volumen.** Tres lecturas por cada página que se lista, cada edición y
  cada aprobación de una persona; descartar, recuperar y el historial, cero.
- **Lo que no cambiaba con F-056.** La plantilla Excel de F-036 ofrecía la
  lista de `config/plantilla_incidencias.yaml`, igual para todas las filas;
  que ofreciera las de la tipología de cada unidad era una ficha aparte. Lo
  hace **desde F-071**, con esta misma lectura (abajo, «Con F-071»).

El SQL exacto vive en
`services/postventa-api/infrastructure/sigrid/consultas_ubicaciones_validas.py`
y un test lo fija carácter a carácter; el diseño, en
`specs/F-056-revision-bandeja-backend/` (§16).

**Para el dueño de `sigrid-api`**: F-056 **no pide ningún cambio**; como
F-036, depende de que `sql/read` siga sirviendo hasta 1.000 filas por
petición. Lo que sí le pide algo es el volcado (**F-059** y el panel de
**F-040**), que vuelca lo aprobado con el alta en lote de reclamaciones (§1,
«Con F-036»).

### Con F-060 · la tercera lectura, también tras importar

F-060 **no añade ninguna lectura nueva** ni cambia ninguna: usa la tercera
lectura de F-056, la de las ubicaciones válidas, por `POST /api/sql/read`,
con su techo, sus errores y sus puertas. Lo que cambia es **cuándo** se hace:

- **tras cada importación** de `POST /api/importaciones` que **registra filas**
  en la bandeja (nuevas o duplicadas del fichero), **una vez por ejecución**,
  después de las dos lecturas del catálogo que la importación ya hacía y
  después del Excel de errores. Una importación repetida (`ya_importado`) o
  sin filas registradas no la hace;
- **a demanda**, con `POST /api/revision/normalizar` (§8): las dos lecturas
  del catálogo y esta, como mucho **tres** `sql/read` por llamada, también en
  el ensayo.

Para qué: poner en el **texto exacto** de Sigrid las ubicaciones de la bandeja
que solo difieren en mayúsculas (§2). **Volumen**: una lectura más por cada
importación con filas, y tres por cada llamada a la ruta nueva, que es de uso
puntual. **Nada se escribe en Sigrid.** El diseño, en
`specs/F-060-normalizar-ubicaciones/` (§5 y §9).

### Con F-071 · la tercera lectura, también en la plantilla

**Añadida el 2026-11-09 por F-071, implementada en su rama y sin desplegar.**
F-071 **no añade ninguna lectura nueva** ni cambia ninguna: usa las dos del
catálogo de F-036 y la tercera de F-056, la de las ubicaciones válidas, por
`POST /api/sql/read`, con su SQL sin cambiar una letra, su techo, sus errores
y sus puertas. Lo que cambia es **cuándo** se hace la tercera y **qué ofrece
la plantilla**:

- **al descargar la plantilla** (`GET /api/plantilla`), **una vez**, después
  de las dos del catálogo: son tres `sql/read` por descarga;
- **al importar** (`POST /api/importaciones`), **una vez y antes de validar**,
  después de las dos del catálogo, para comprobar cada ubicación contra las de
  la unidad de su fila. No se hace con `ya_importado` ni con un fichero que no
  es la plantilla —tampoco con una plantilla de la versión 1, que se rechaza
  con `version_anterior` sin leer Sigrid—. Si la importación registra filas,
  la de F-060 de después se sigue haciendo: **hasta cuatro** `sql/read` por
  importación.

Lo que eso cambia en la plantilla: **todos los desplegables salen de Sigrid
salvo urgencia y listado**, que siguen en el YAML porque Sigrid no tiene un
catálogo de ellos que la bandeja use; **la ubicación depende de la unidad** de
la fila (cada unidad, las de su tipología; una fila sin unidad, ninguna); **el
oficio y el proveedor van por código**, una entrada por código de oficio y una
por par oficio · proveedor de `obrofc`, con los códigos en la etiqueta; y **los
grupos de equivalencia ya no se aplican a la plantilla**: **la plantilla ya no
lee PostgreSQL** (`postventa.decisiones_equivalencia`), y la importación
tampoco. **La lista cerrada de ubicaciones de `config/plantilla_incidencias.yaml`
ya no existe**: si alguien vuelve a poner la clave `ubicaciones` en ese fichero,
leer la configuración falla (`ConfiguracionPlantillaInvalida`) con un motivo
que dice que la lista sale de Sigrid.

> **Enmienda del 2026-11-17 (F-072).** Lo de arriba es lo que dejó F-071.
> Desde **F-072** el listado **también sale de Sigrid** (los tipos de
> reclamación de `dbo.auxtrcp`, abajo, «Con F-072»), y en el YAML solo queda la
> urgencia: la clave `listados` corre la suerte de `ubicaciones`.

- **El techo y los errores**, los de F-036: si cualquiera de las tres llega a
  las **1.000 filas**, `catalogo_sin_verificar` (409) y no se genera ni se
  valida nada; cortada por debajo del techo o si la pasarela no responde,
  `CatalogoNoDisponible` (**503**).
- **Qué no sale.** Ni `prmtpl.ubica`, ni una ubicación, ni un nombre de
  unidad, oficio o proveedor van a un log: solo recuentos (listas distintas,
  unidades sin ubicaciones, opciones de oficio, pares).
- **Volumen.** Una lectura más por cada plantilla que se descarga y por cada
  importación que llega a validar; una acción de una persona cada vez, sin
  procesos por lotes. **Nada se escribe en Sigrid.**
- **Ninguna variable de entorno**, ni dependencia, ni tabla, ni DDL.

**Para el dueño de `sigrid-api`**: F-071 **no pide ningún cambio**; como
F-036 y F-056, depende de que `sql/read` siga sirviendo hasta 1.000 filas por
petición. El diseño, en `specs/F-071-plantilla-desde-sigrid/` (§1, §6 y §12).

### Con F-065 · la cuarta lectura: las reclamaciones de la obra

**F-065** (2026-10-30; desplegada el 2026-10-31 desde `dev` `ed590bd` y
verificada en solo lectura, T-A11 a T-A17; T-A18 pendiente) enseña
en la revisión lo que **ya hay en Sigrid** y lo cruza con la bandeja, en una
ruta aparte, `GET /api/revision/sigrid?obra=` (§8). Es una **cuarta lectura**
por `POST /api/sql/read`, parametrizada, y **ninguna escritura**.

- **Qué lee.** **Todas** las reclamaciones de la obra, **de cualquier estado y
  de cualquier fecha**: las del tipo de concepto `SIGRID_TIP_RECLAMACION` (708)
  cuya unidad de posventa es de una obra con ese código literal y recortado,
  el mismo filtro de las lecturas de F-036. Parte de `dbo.rcp` y une `dbo.con`,
  `dbo.upv`, `dbo.conest`, `dbo.auxofc`, `dbo.auxtrcp`, `dbo.auxrcp` y
  `dbo.per`; y, de `dbo.conext`, el campo `RCPCLI`, solo si empieza por `PVI-`.
  El estado se lee **por su código contra `dbo.conest`**, nunca por número.
- **Qué se sirve.** De cada reclamación, su código, estado, fecha, unidad,
  ubicación, oficio, tipo, descripción y la referencia `PVI-`; y una `ficha` con
  una **lista cerrada**: la descripción larga, el motivo, la urgencia, la forma
  de comunicación, la fecha prevista de nueva visita, la solución, la clase,
  los teléfonos y el correo de avisos de la reclamación, el nombre del
  **propietario**, y el nombre, los teléfonos y el correo de la **persona que
  reclama** y de la **persona de contacto**. Ampliarla es una decisión del
  humano.
- **Hay datos personales**, de clientes, y se enseñan **a propósito**: la
  página los necesita para buscar y filtrar. Solo en la respuesta de esta
  ruta, detrás de la sesión del grupo de Posventa y con `Cache-Control:
  no-store`. Se leen en cada petición y **no se guardan ni en nuestra base, ni
  en ningún log, ni en el repositorio**. **Nunca** se leen `per.dni`, las
  credenciales de i-Sigrid (`per.esiglog`, `per.esigpas`, `per.clamai`), las
  direcciones ni las observaciones de la persona, ni sale ningún `ide`. El
  detalle, en §7.
- **Cuándo.** Se hace **una vez por petición**, después de la única lectura de la base
  y sin caché entre peticiones. Si la bandeja pasa de 10.000 incidencias es 409
  `bandeja_demasiado_grande`, **sin leer Sigrid**.
- **El techo y los errores.** Pide `max_rows` a **500.000**, el
  `MAX_ALLOWED_ROWS` de la instancia desplegada de la pasarela (§4.1 de
  `sigrid_api.md`), y comprueba `truncated`. Con `truncated`, o con ese número
  de filas, es 409 `reclamaciones_sin_verificar` con las `filas` y **sin
  calcular ningún conflicto**: nunca conflictos a medias. Filas de dos obras:
  409 `obra_ambigua`. Si la pasarela no responde o responde mal formado, **503**
  sin nada a medias. Lo transitorio se reintenta, como en toda lectura.
- **Las puertas**, las de F-036: `ENTORNO` en `dev` o `pro` y la configuración
  de la pasarela. Y **no mira ninguna ventana de escritura**
  (`CIERRE_HABILITADO`, `ARCHIVO_HABILITADO` ni `VOLCADO_HABILITADO`).
- **Volumen.** Una lectura por cada petición de una persona; ningún proceso por
  lotes.

El SQL exacto vive en
`services/postventa-api/infrastructure/sigrid/consultas_reclamaciones_obra.py`
y un test lo fija carácter a carácter; se mide en seco, solo con recuentos, con
`infra/29_reclamaciones_obra_sigrid.ps1`. El diseño, en
`specs/F-065-revision-sigrid-backend/`.

**Para el dueño de `sigrid-api`**: F-065 **no pide ningún cambio**; depende de
que `sql/read` siga aceptando `max_rows` 500.000: por debajo, la pasarela rechaza
la petición, y es 503 en todas las obras (§6).

### Con F-065 · la guarda del ensayo

Desde F-065, el ensayo de F-059 (`POST /api/volcado/ensayo`) **lee Sigrid una
vez más** antes de mandar nada: lo que dedicación hace antes de escribir, leer
lo que ya hay y no duplicar. Es lo que garantiza en el **backend** la regla del
botón «Registrar» de F-040. `sigrid-api` no cambia, y su idempotencia por `PVI-`
sigue siendo la última defensa.

- **Qué lee.** Una lectura, **solo `sql/read`**, **por unidades** (las de lo que se va a
  mandar, de 1 a 50, cada una por marcador) y **sin la `ficha`**: ni
  nombres, ni teléfonos, ni correos. Sí lee dos textos libres de Sigrid,
  `con.res` y `rcp.resubi`, porque el cruce los compara: se quedan en la
  **memoria de la petición**, y no salen ni en la respuesta del ensayo ni en su
  log. Con el mismo techo.
- **Cuándo.** Va **después de la selección** de F-059 y **antes del login** de
  Sigrid y del lote; si la selección no deja nada que mandar, no lee. Con la
  lectura del login y el lote, son tres llamadas a la pasarela por ensayo.
- **El veredicto.** Cada candidata recibe uno, calculado por la **misma**
  función del dominio en la ruta de §8 y en el ensayo:

  | Veredicto | Cuándo | En el ensayo |
  |---|---|---|
  | `se_enlaza` | Emparejada por `PVI-` con una reclamación en `PTE`, `SAT`, `TER` o `CER` | Se manda: la pasarela no puede crear otro parte |
  | `ya_existe` | Una reclamación abierta (`SAT`, `PTE`) casa con los dos criterios de coincidencia | Se excluye con `duplicada_en_sigrid` |
  | `choca` | La emparejada no se puede enlazar, o hay otro conflicto | Se excluye con `conflicto_sin_confirmar` si falta confirmar alguno de sus códigos |
  | `va` | Todo lo demás, también con avisos de reincidencia | Se manda |

- **La función es la misma y la lectura no.** La ruta lee toda la obra, y la
  guarda solo las unidades de lo que se manda; así que **el bloque `volcado` de
  la ruta y la guarda pueden diferir** en un caso: **una referencia `PVI-` en
  otra unidad**. Si es la única, la ruta da `se_enlaza` y la guarda, `va`; si es
  la de código mayor y está anulada, la ruta da `choca` y la guarda, `se_enlaza`.
  Ese caso lo para la pasarela: con otra UPV, o con más de una, el parte vuelve `rechazado`
  con `referencia_en_conflicto`.
- **La regla de la emparejada.** La emparejada **solo se enlaza en PTE, SAT, TER
  o CER**; **en NPR, con un estado desconocido o vacío da `choca`**, con solo su
  código, y exige la **confirmación explícita**, aunque tenga además otras
  coincidencias: si no se sabe en qué estado está el parte, lo mira una persona.
- **La confirmación.** Una clave opcional del cuerpo, `conflictos_confirmados`,
  por incidencia y con los códigos: hay que confirmar **todos** los de su
  veredicto, también uno que apareció después de sincronizar. Un `ya_existe` no
  se puede confirmar. Una confirmación mal formada es 400 antes de construir
  nada. **La confirmación no se guarda** en la base: consta en el log.
- **Los dos motivos de exclusión nuevos**, `duplicada_en_sigrid` y
  `conflicto_sin_confirmar`, salen en las `excluidas` de siempre, con un código en
  `sigrid_cod`: en `duplicada_en_sigrid`, el primero de su veredicto; en
  `conflicto_sin_confirmar`, el primero sin confirmar. Si no queda nada que mandar, es la respuesta de «nada
  que mandar» de F-059 (`ensayo_id: null`), sin login ni lote.
- **Los tres códigos de error nuevos** del ensayo, y con ellos **ni login, ni
  lote, ni ensayo guardado**: 503 `sigrid_no_disponible`; 409
  `reclamaciones_sin_verificar`, con las `filas`; y 409 `obra_ambigua`.
  **Sigrid caída = no se ensaya**, y **sin interruptor** que apague la guarda.
- **La respuesta** 200 gana un bloque aditivo `sigrid`, con los veredictos de
  lo que pasó por la guarda, o `null` si no leyó. Las claves de F-059 no cambian.
- **Los logs.** Una línea `F-065 guarda del ensayo` por lectura: recuentos y
  segundos, **ni un código de reclamación**, ni un texto, ni ningún dato personal.
- **Lo que no cambia.** **`POST /api/volcado/volcar` y `GET /api/volcado` no
  cambian**: el volcado solo manda lo que un ensayo vigente dio `previsto`, así
  que lo excluido no puede volcarse. Riesgo aceptado: en los 30 minutos entre
  ensayo y volcado, `volcar` no relee Sigrid.

El diseño, en `specs/F-065-revision-sigrid-backend/` (`design.md` §15).

### Con F-072 · la quinta lectura: los tipos de reclamación

**Añadida el 2026-11-17 por F-072, implementada en su rama y sin desplegar.**
Una lectura más por `POST /api/sql/read`, **sin parámetros** y **ninguna
escritura**: los tipos de reclamación **vigentes** de `dbo.auxtrcp` (la tabla
que ya unía la cuarta lectura de F-065), con su código, su nombre y su
posición:

```sql
SELECT cod, res, pos FROM dbo.auxtrcp WHERE ISNULL(fecbaj, 0) = 0 ORDER BY pos, cod
```

- **Cuándo.** **Una vez por petición** y sin caché entre peticiones, siempre
  **después** del catálogo y de las ubicaciones: al descargar la plantilla
  (`GET /api/plantilla`, cuatro `sql/read`), al importar un fichero reconocido
  y no importado (`POST /api/importaciones`; con `ya_importado` o un fichero
  que no es la plantilla, no), al listar la revisión (`GET /api/revision`) y
  al **editar** o **aprobar** (`POST /api/revision/acciones`). **Descartar**,
  **recuperar**, el historial, la bandeja y el volcado **no la hacen**.
- **Para qué.** La plantilla ofrece en `Listado` una opción por tipo,
  `<res> (<cod>)`; la importación casa la celda y guarda el **código** (en
  blanco, `0002`); la revisión los ofrece en `catalogo.listados`, valida lo
  editado y pone el motivo `tipo_fuera_de_sigrid` si el guardado ya no está
  vigente (§8).
- **El techo y los errores**, los del catálogo de F-036: al techo de filas,
  `catalogo_sin_verificar` (409), sin ofrecer ni validar con una lista
  cortada; si la pasarela no responde, agota su tiempo o responde mal
  formado, `CatalogoNoDisponible` (**503**): ni plantilla, ni filas en la
  bandeja, ni revisión escrita. Las puertas, las del catálogo: `ENTORNO` en
  `dev` o `pro` y la configuración de la pasarela; ninguna ventana de
  escritura.
- **Qué no sale.** Al log va una línea, `F-072 tipos de reclamación leídos en
  Sigrid`, con `tipos`, `sin_codigo`, `repetidos`, `al_techo` y `segundos`:
  **nunca un `res`**. No hay datos personales.
- **Volumen.** Una tabla pequeña (cuatro tipos vigentes al medirla, el
  2026-11-15), una lectura más por cada acción de una persona; ningún proceso
  por lotes. **Nada se escribe en Sigrid** por esta lectura.

El SQL exacto vive en
`services/postventa-api/infrastructure/sigrid/consultas_tipos_reclamacion.py`
y un test lo fija carácter a carácter. **Para el dueño de `sigrid-api`**:
F-072 **no pide ningún cambio**; la pasarela ya admite `tipo` en
`partes-reclamacion` y lo valida contra `fecbaj` (§3 bis). El diseño, en
`specs/F-072-tipo-reclamacion-sigrid/`.

## 2 · La base de datos: qué pedimos y qué no tocamos

```
Servidor  psql-albaranes-rs9k2      COMPARTIDO — no tocamos nada suyo
   └── Base  postventa              propia; la crea el humano, una vez
         └── Esquema  postventa     propio; lo crea el DDL de la aplicación
               ├── remesas                 una subida de partes
               ├── partes                  la unidad de trabajo, PK = hash del PDF
               ├── validaciones            la cola de revisión humana
               ├── archivos                traza de lo subido a SharePoint
               ├── cierres                 traza del cierre en Sigrid
               ├── preferencias_usuario    auto-cierre por usuario
               ├── usuarios_sigrid         el login del ERP de quien confirma
               ├── graficos                traza del parte adjunto en Sigrid
               ├── aprobaciones            CONGELADA desde F-028: ya no se escribe
               ├── historico_estado        append-only: cada cambio de estado de un parte
               ├── importaciones           F-036: cada Excel importado, con sus recuentos
               ├── bandeja_incidencias     F-036: las incidencias importadas, sin revisar
               ├── decisiones_equivalencia F-036: append-only, oficios que son el mismo
               ├── revisiones_bandeja      F-056: append-only, cada revisión de la bandeja
               └── volcados_sigrid         F-059: append-only, cada ensayo y cada volcado a Sigrid
```

Las diez van en el orden en que las crea el DDL (`01_esquema.sql` …
`11_historico_estado.sql`). Las tres penúltimas se listan **desde F-026**
(2026-09-12): `aprobaciones` es suya, y `usuarios_sigrid` (F-009) y `graficos`
(F-012) llevaban existiendo desde sus features sin figurar en este árbol —un
inventario incompleto es peor que no tenerlo, así que se corrigen al pasar. La
última, `historico_estado`, la añade **F-028** (2026-09-16), y es la misma
feature que congela `aprobaciones`.

> **Enmienda del 2026-09-30 (F-036) · ya no son diez, son trece.** El párrafo
> anterior dice «Las diez van en el orden en que las crea el DDL
> (`01_esquema.sql` … `11_historico_estado.sql`)». F-036 añade tres tablas,
> detrás y en este orden: `12_importaciones.sql`, `13_bandeja_incidencias.sql`
> y `14_decisiones_equivalencia.sql`. Se describen al final de esta sección,
> en «Con F-036».

> **Enmienda del 2026-10-08 (F-056) · ya no son trece, son catorce.** F-056
> añade una tabla más, detrás: `15_revisiones_bandeja.sql`. Se describe al
> final de esta sección, en «Con F-056».

> **Enmienda del 2026-10-17 (F-059) · ya no son catorce, son quince.** F-059
> añade una tabla más, detrás: `16_volcados_sigrid.sql`. Se describe al final
> de esta sección, en «Con F-059».

**`aprobaciones` es la tabla nueva de F-026** y merece una línea aparte, porque
es la única del esquema que registra **una decisión humana que contradice a la
máquina**: que una persona dio por bueno un parte que la validación mandó a
revisión. Guarda el `oid` opaco de quien aprobó, el destino del que se rescató
el parte, los **códigos** de los motivos aprobados y una **huella** (`sha256`)
del veredicto sobre el que se decidió; **ni una copia del texto manuscrito** y
ningún binario. Cuando el veredicto cambia, la aprobación se **revoca** en la
misma operación que guarda la validación nueva: la fila no se borra nunca, se
marca. El detalle está en `specs/F-026-aprobacion-humana/design.md` §10.

> **Corrige lo que este párrafo dijo hasta el 2026-09-16 (F-028).** Sus dos
> últimas frases —«cuando el veredicto cambia, la aprobación se **revoca** en la
> misma operación que guarda la validación nueva: la fila no se borra nunca, se
> marca»— describían el **mecanismo vivo** de la decisión humana, y ya no lo es.
> **`postventa.aprobaciones` está CONGELADA**: sigue declarada en el DDL, sigue
> creándose en cada arranque y sigue consultable, pero **nadie escribe en ella**
> —ni un `INSERT`, ni un `UPDATE`, ni la revocación— desde F-028. El párrafo no
> se borra porque es lo que explica las filas que ya tiene dentro, escritas
> entre el 2026-09-12 y el 2026-09-16, que siguen siendo la prueba de aquellas
> decisiones y que **siguen consultándose** para auditar lo anterior a esa
> fecha.
>
> No se migró, y fue deliberado: su clave primaria es `hash_parte`, volverla
> append-only sería cambiarle la clave en una base **compartida y ya desplegada
> con datos reales**, y eso es una migración de verdad, no un `ADD COLUMN`. Se
> congela, se **siembra una vez** en la tabla nueva y se deja de escribir.

**`historico_estado` es la tabla nueva de F-028** (2026-09-16) y es la primera
del esquema cuya clave **no** es el `hash_parte`: es **append-only** y acumula
**todos** los cambios de estado de un parte, en orden —de qué estado a cuál,
quién lo decidió, cuándo y por qué—. Las diez anteriores se escriben con
`INSERT ... ON CONFLICT (hash_parte) DO UPDATE` porque de cada una solo
interesa el último valor; aquí interesan todos, que es justo lo que
`aprobaciones` no podía dar: un ciclo aprobar → rechazar → aprobar dejaba
**una** fila y borraba el rechazo por el camino, y después nadie podía
responder a quién lo rechazó y por qué.

Guarda el `oid` opaco de quien decide —**`NULL` cuando lo decidió la máquina**,
que no se sustituye por un autor inventado—, el **motivo** en texto libre de
quien revisa (tope de 500 caracteres en el borde) y la misma **huella**
(`sha256`) del veredicto sobre el que se decidió; **ni una copia del texto
manuscrito** y ningún binario, como en las demás. Es **constancia, nunca
criterio**: el estado de un parte **no se guarda, se deriva** del veredicto, de
la última decisión humana y de la traza de cierre, así que si mañana faltara
una fila el estado seguiría siendo el correcto y lo único perdido sería una
línea del relato. El detalle está en `specs/F-028-estado-del-parte/design.md`.

**La semilla es lo único que cruza las dos tablas, y ocurre una vez.** El DDL
de `11_historico_estado.sql` copia al histórico las aprobaciones **vigentes**
de F-026; es idempotente —`NOT EXISTS` por parte— y se ejecuta con el resto del
DDL al arrancar, antes de atender ninguna petición. Sin ella, el día del
despliegue todo parte aprobado a mano se habría quedado sin su decisión humana.
Las aprobaciones **ya revocadas no se siembran**: su efecto hoy es «no hay
aprobación», y resucitarlas como última decisión humana volvería a abrirles la
puerta del circuito que escribe en el ERP de producción.

**Base propia y esquema nominado, las dos cosas.** La base propia es cómo
aísla el ecosistema (`albaranes`, `partes`, `sigrid_dm`: un servidor, varias
bases). El esquema nominado —en vez del `public` que usan los demás— es
cinturón sobre tirantes: el `search_path` de nuestras sesiones es solo
`postventa`, **sin `public`**, así que una sentencia sin cualificar no puede
aterrizar donde no debe ni por descuido ni por copiar y pegar.

### Lo que este proyecto NO hace, y consta por escrito

| No hacemos | Por qué |
|---|---|
| `CREATE DATABASE` desde la aplicación | Crear bases al arrancar un servicio, en un servidor de producción ajeno, es justo lo que prohíbe `CLAUDE.md`. La base y el rol los crea el humano con `infra/crear_base_postventa.ps1`, una vez |
| `CREATE ROLE`, `GRANT`, `ALTER SYSTEM`, `CREATE EXTENSION` | Son cambios a nivel de servidor y afectan a los otros tres proyectos. Están en la lista negra del validador de DDL, que se ejecuta **antes de abrir la conexión** |
| Tocar el esquema `public` de ninguna base | Es donde trabajan `albaranes` y `partes` |
| Guardar los bytes de los PDF | El disco es compartido, solo crece y ya se llenó una vez (ver §5). Los PDF van a SharePoint; en la base quedan metadatos y hash |
| Guardar JSON crudo de la extracción | Duplicaría datos personales y engordaría el disco de todos |

El DDL se aplica **idempotente al arranque** (`CREATE ... IF NOT EXISTS`,
`ALTER TABLE ... ADD COLUMN IF NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`), es
el mismo patrón que ya usan `albaranes` y `partes`, y va protegido por un
`pg_advisory_lock` para que dos instancias arrancando a la vez no choquen. Un
DBA que mire `pg_stat_activity` nos verá con un `application_name` propio del
servicio y del entorno.

### Con F-036 · la bandeja, las importaciones y las decisiones de oficios

Tres tablas más en el esquema propio, creadas por el mismo DDL idempotente al
arrancar y **solo** con las formas que admite su validador (`CREATE TABLE IF
NOT EXISTS`, `CREATE INDEX IF NOT EXISTS`). Ninguna cambia nada de las diez
anteriores.

- **`postventa.importaciones`** (`12_importaciones.sql`): una fila por cada
  Excel importado. Guarda la huella `sha256` del fichero —con ella, subir dos
  veces el mismo fichero no importa nada la segunda (`ya_importado`)—, su
  nombre, la obra, la versión de la plantilla, si fue `completa` o `parcial`,
  el `oid` opaco de quien importó y los recuentos de filas.
- **`postventa.bandeja_incidencias`** (`13_bandeja_incidencias.sql`): una
  fila por incidencia válida importada, con su unidad, ubicación, descripción,
  detalle, oficio y proveedor de Sigrid, urgencia y listado, y la marca de
  **duplicada** si repite una que ya estaba. `origen` admite ya `excel` y
  `web` (la web de clientes será **F-037**). **No tiene columna de estado de
  revisión**: editar, descartar o aprobar una fila es **F-038**, que la
  añadirá con su propia tabla. Esta tabla no viaja a Sigrid por sí sola: lo
  aprobado lo vuelca el panel de **F-040**, por las rutas de **F-059**.

  > **Enmienda del 2026-10-08 (F-056).** F-038 se partió por el límite de
  > servicio: la revisión de la bandeja es F-056 en el backend —la tabla
  > propia que se anunciaba, `revisiones_bandeja`, abajo— y F-038 la página.
  > La bandeja sigue sin columna de estado y nadie la modifica.
- **`postventa.decisiones_equivalencia`** (`14_decisiones_equivalencia.sql`):
  la decisión de **una persona** de que dos códigos de oficio de Sigrid son el
  mismo oficio, o de que no lo son. Por pares, **append-only** como
  `historico_estado` —nada la actualiza ni la borra; manda la última decisión
  de cada par—, con el `oid` de quien decide y **sin ningún nombre**, solo
  códigos.

**La costura del discriminador `catalogo`.** La tabla de decisiones lleva una
columna `catalogo` cuyo `CHECK` admite **ya** tres valores: `oficio`,
`proveedor` y `actividad_oficio`. F-036 **solo escribe `oficio`**; la ruta que
registra decisiones rechaza cualquier otro con un 400. Los otros dos están ahí
porque el validador del DDL no deja ampliar un `CHECK` después: `proveedor` es
para **F-050** (agrupar los proveedores casi duplicados del maestro) y
`actividad_oficio` para **F-039** (las actividades del proveedor), y así
ninguna de las dos tendrá que tocar el esquema. Por lo mismo,
`bandeja_incidencias.proveedor_ambiguo` existe y en F-036 vale siempre falso.

**Lo que no entra en la base**: ni el `.xlsx` ni el Excel de errores —ninguna
columna binaria—. **Volumen**: una importación son decenas o cientos de filas
de menos de 1 KB, y las decisiones de oficios, decenas por obra; no cambia el
orden de magnitud de lo que ocupamos en el disco compartido. El detalle
columna a columna está en `specs/F-036-importar-excel/design.md` §6.1.

### Con F-056 · la revisión de la bandeja

Una tabla más en el esquema propio, `postventa.revisiones_bandeja`
(`15_revisiones_bandeja.sql`), creada por el mismo DDL idempotente al arrancar
y solo con `CREATE TABLE IF NOT EXISTS` y `CREATE INDEX IF NOT EXISTS`.
Ninguna de las trece anteriores cambia.

- **Una fila por acción** de una persona —`editar`, `descartar`, `aprobar` o
  `recuperar`— sobre una incidencia de la bandeja, con la **foto completa** de
  sus valores tras la acción (unidad, ubicación, descripción, detalle, oficio,
  proveedor, urgencia y listado), su huella `sha256`, el motivo de un
  descarte, el instante UTC y quién la pidió: `revisado_por`, el `oid` opaco,
  y `revisado_correo`, su **correo corporativo** (§7).
- **Append-only**, como `historico_estado` y `decisiones_equivalencia`: nada la
  actualiza ni la borra, y manda la de mayor `revision_id`, nunca la hora. **El
  estado no se guarda**: `nueva`, `editada`, `aprobada` o `descartada` se
  derivan de la última revisión.
- **`postventa.bandeja_incidencias` no se toca**: lo que mandó la propiedad se
  queda como llegó, y la revisión apunta a ello por una clave ajena, sin
  `ON DELETE CASCADE`. La concurrencia se resuelve con un `SELECT … FOR UPDATE`
  de la fila de la bandeja dentro de la transacción que escribe —nunca un
  bloqueo consultivo, cuyo espacio de claves es del servidor compartido—.
- Los `CHECK` de longitud y de ambigüedad son los de la bandeja, y el de
  `accion` lleva las cuatro del dominio; no se podrá ampliar, así que el
  volcado lleva su propia tabla (`postventa.volcados_sigrid`, de **F-059**).
- **Sin columnas binarias**: ninguna columna binaria ni JSON. **Volumen**: una fila de menos de 1 KB
  por acción de una persona; decenas o cientos por obra.

El detalle columna a columna está en
`specs/F-056-revision-bandeja-backend/design.md` §6.

### Con F-060 · las revisiones del sistema

F-060 escribe en la **misma** tabla de F-056, `postventa.revisiones_bandeja`,
**sin DDL**: ningún `.sql` nuevo ni cambiado, ninguna columna, ningún índice.
Lo que añade son filas de un autor nuevo, **el sistema**:

- **Una fila por incidencia normalizada**, con `accion = editar`, la foto
  completa de sus valores vigentes con **solo la ubicación** cambiada al texto
  exacto de Sigrid, su huella, sin motivo, el instante UTC y, como
  `revisado_por` y `revisado_correo`, el literal `sistema:normalizar_ubicacion`
  (§7). La incidencia pasa de `nueva` a `editada`. Solo se escribe sobre
  incidencias `nueva` o `editada`: nunca sobre una aprobada o descartada.
- **Append-only**, como las de las personas: nada se actualiza ni se borra, y
  **`postventa.bandeja_incidencias` no se toca** —lo que mandó la propiedad
  sigue como llegó y es lo que el listado enseña en `importados`—.
- **En una transacción por ejecución**: un `SELECT … FOR UPDATE` de las filas
  de la bandeja de todas las incidencias del lote, en orden fijo de
  `incidencia_id` —nunca un bloqueo consultivo, cuyo espacio de claves es del
  servidor compartido—, la lectura de sus últimas revisiones y un `INSERT`
  por cada una que siga como estaba cuando se calculó. Una que una persona
  tocó entre medias **se salta** y se cuenta en `conflictos`, sin abortar las
  demás. Si la base falla, `ROLLBACK` del lote entero y 503.
- **Cuándo**: tras cada importación que registra filas, y a demanda con
  `POST /api/revision/normalizar` (§8). Es **idempotente**: una segunda
  ejecución sin cambios no escribe nada.
- **El ensayo** (`ensayo: true`) **no escribe ninguna fila**, pero sí abre la
  conexión a la base como el listado —y, si es la primera petición del
  proceso, pasa por la guarda de DDL idempotente de siempre—: «no escribe»
  quiere decir que no inserta revisiones, no que no toque la base.

**Volumen**: como mucho una fila de menos de 1 KB por incidencia y ejecución
—en la 0677, unas 110 la primera vez y ninguna después—; el lote bloquea esas
filas de la bandeja mientras dura la transacción, del orden de un segundo con
mil. El diseño, en `specs/F-060-normalizar-ubicaciones/` (§4 y §7).

### Con F-059 · el volcado a Sigrid

Una tabla más en el esquema propio, `postventa.volcados_sigrid`
(`16_volcados_sigrid.sql`), creada por el mismo DDL idempotente al arrancar y
solo con `CREATE TABLE IF NOT EXISTS` y `CREATE INDEX IF NOT EXISTS`. Ninguna
de las catorce anteriores cambia: `bandeja_incidencias` y `revisiones_bandeja`
**no se tocan** —la tabla apunta a las dos por claves ajenas, sin
`ON DELETE CASCADE`—.

- **Una fila por parte** y por intento, de **ensayo** (`commit: false`) o de
  **volcado** (`commit: true`), con la referencia `PVI-` del parte, el estado
  que dijo la pasarela (`previsto`, `creado`, `idempotente`, `rechazado` o
  `no_procesado`, con el **código** del motivo, nunca su mensaje), el `cod` y
  el `ide` del parte en Sigrid cuando existe, el `llamada_id` de la llamada, el
  instante UTC y quién la pidió: `actor_oid`, el `oid` opaco, y
  `actor_correo`, su **correo corporativo** (§7).
- **Dos estados propios**: `enviado`, la **escritura anticipada** —se inserta
  **antes** de llamar a Sigrid con `commit: true`, en una transacción que
  bloquea las filas de la bandeja con `SELECT … FOR UPDATE` en orden fijo de
  `incidencia_id` (la misma que usan F-056 y F-060; nunca un bloqueo
  consultivo, cuyo espacio de claves es del servidor compartido)—, y
  `sin_respuesta`, que se llamó y no consta qué pasó.
- Es **append-only**, como `revisiones_bandeja`: nada la actualiza ni la
  borra, y manda el `evento_id`. **El estado no se guarda**: `volcada` y `en_duda` se
  derivan de los eventos.
- **`actor_oid` se escribe y no se lee nunca**: la lectura del ensayo lo
  compara dentro del SQL con el de quien pide y devuelve solo si coincide.
- **Va sin índice único** sobre los `creado`, a propósito: si Sigrid llegara a
  crear dos partes de la misma incidencia, la segunda fila tiene que poder
  guardarse y avisar, no fallar después de haber escrito en el ERP.
- **Sin columnas binarias**: ninguna columna binaria ni JSON, ni descripciones,
  ni nombres, ni el login de Sigrid, ni las `filas` del preview de la pasarela.
  **Volumen**: una fila de menos de 1 KB por parte y por intento; con `N`
  partes por llamada, decenas o cientos por obra.

El detalle columna a columna está en
`specs/F-059-volcado-sigrid-backend/design.md` §9.

### Con F-072 · la columna `tipo_reclamacion`

Una **columna nueva** en dos tablas propias, `postventa.bandeja_incidencias` y
`postventa.revisiones_bandeja`, con `17_tipo_reclamacion.sql`: `ALTER TABLE …
ADD COLUMN IF NOT EXISTS tipo_reclamacion text CHECK (char_length(…) BETWEEN 1
AND 24)`, aplicada por el mismo DDL idempotente al arrancar. Es el **primer
`ALTER TABLE`** del proyecto en producción: admite nulo y no lleva defecto,
así que solo toca el catálogo y no reescribe la tabla, pero pide un bloqueo
exclusivo breve y ser **dueño** de las tablas (lo es el rol de la Function,
medido el 2026-11-15). **Nada a nivel de servidor** y nada fuera del esquema
`postventa`.

- **Qué guarda.** El **código** del tipo de reclamación de `dbo.auxtrcp`,
  elegido al importar o en la revisión; nunca su nombre. Toda fila nueva de
  la bandeja lo lleva **no nulo** (en blanco, `0002`).
- **El nulo** es el de las filas anteriores a F-072, y su **tipo efectivo** es
  `0002`. No hay `UPDATE`: **lo heredado no se migra en la base**, se
  interpreta en el dominio.
- **`listado` se queda** como estaba, con su `CHECK` (`primero`, `segundo`):
  se sigue leyendo y copiando en cada revisión, pero ya no decide nada, no se
  enseña y lo nuevo nace con `listado` a `NULL`. Ningún DDL de F-072 lo toca.
- **Quien lea estas tablas** (el datamart, F-048) debe usar
  `tipo_reclamacion`, con el nulo como `0002`, y no `listado`.

El detalle, en `specs/F-072-tipo-reclamacion-sigrid/design.md` §6.2 y §7.

## 3 · SharePoint: dónde se archivan los partes

**Lo nuevo de F-006.** Con esta feature el proyecto pasa a consumir un segundo
recurso compartido: **SharePoint del tenant**, a través de **Microsoft Graph**.
Los dueños de `albaranes` y de `partes` —que ya archivan en ese mismo sitio—
tienen derecho a saber que hay otro inquilino y otra aplicación con permiso de
escritura sobre él.

> **Enmienda del 2026-09-24 (F-013) · el archivo se muda a la biblioteca de
> Posventa, y lo de abajo deja de describir el destino el día del corte.**
> Nada de esta sección se borra: es lo que está desplegado **hasta el corte**
> (`docs/DESPLIEGUE.md` §9) y lo que explica dónde están los 133 partes de IT.
> Pero cinco frases suyas dejan de ser ciertas ese día, y se citan tal cual:
>
> - el sitio, «El de **IT**, el mismo donde vive la biblioteca de albaranes»,
>   y la biblioteca, «**Propia de este proyecto**, no la de nadie más»;
> - la carpeta, «`SHAREPOINT_CARPETA_BASE`, y debajo **una carpeta por código
>   de obra**»;
> - el volumen, «Una subida por parte, sin listados de carpeta: se pide el
>   fichero por su nombre exacto, nunca el contenido entero de la carpeta de
>   una obra.»;
> - y la mudanza, que «es la feature **F-013**, y sale casi gratis porque la
>   ruta es configuración y no código».
>
> **Qué las invalidó, y quién.** El humano decidió el 2026-09-18 el destino
> —el sitio de **Posventa**, biblioteca «Documentos compartidos» (H1)— y la
> estructura —**la que ya usa Posventa**, `<cod> <OBRA> / PARTES INCIDENCIAS
> / <UNIDAD> / PARTES FIRMADOS` (H2)—, con la base en la raíz (D-1) y permiso
> para **crear toda la ruta que falte** (D-4). El 2026-09-24, con la medición
> de la obra piloto delante, cerró cómo se casan y cómo se crean las carpetas
> (parada T4, `specs/F-013-archivo-posventa/requirements.md` §0 ter). La ruta
> dejó de ser «configuración y nada más»: las carpetas de obra y de unidad
> **las crea Posventa a mano** y no salen de ningún dato que tengamos, así
> que hay que **encontrarlas** —listando— y, solo si no hay ninguna ni
> parecida, crearlas. Por eso F-013 no salió casi gratis. Lo que manda desde
> el corte está en las subsecciones **«Con F-013»**, al final de esta sección.

### Qué escribimos y dónde

| Qué | Valor |
|---|---|
| Sitio | El de **IT**, el mismo donde vive la biblioteca de albaranes. Por variable: `SHAREPOINT_SITE_ID` |
| Biblioteca | **Propia de este proyecto**, no la de nadie más. Por variable: `SHAREPOINT_DRIVE_ID` |
| Carpeta raíz | `SHAREPOINT_CARPETA_BASE`, y debajo **una carpeta por código de obra** |
| Qué se sube | El PDF de **un parte ya validado**, y nada más. Ni la remesa entera, ni ficheros intermedios, ni JSON |
| Cómo se llama | `<cod obra> - <cod incidencia> PARTE FIRMADO.pdf` |
| Con qué identidad | **App-only** (client credentials) del app registration del proyecto |
| Con qué cliente | `httpx`, igual que `partes`. Decisión del humano del 2026-08-20 |

**Mientras estemos en dev es una biblioteca propia dentro del sitio de IT.** Al
pasar a producción el archivo se muda a la biblioteca de Posventa: es la
feature **F-013**, y sale casi gratis porque la ruta es configuración y no
código.

### Volumen esperado

Minúsculo, y por el mismo motivo que en §2: una remesa real ronda los **22
partes**, y un parte escaneado es del orden de cientos de kilobytes. El
crecimiento anual se cuenta en cientos de megabytes, no en terabytes. Una
subida por parte, sin listados de carpeta: se pide el fichero por su nombre
exacto, nunca el contenido entero de la carpeta de una obra.

> **Enmienda del 2026-09-24 (F-013) · deja de ser cierto.** Con `posventa` hay **hasta
> cuatro listados de carpetas** por parte, y alguna creación: ver «Con F-013 ·
> ahora sí hay listados de carpeta», más abajo.

### Permisos: qué necesitamos y qué tenemos hoy

Lo que la aplicación **necesita** es escribir en **una** biblioteca:
`Sites.Selected`, con esa biblioteca asignada explícitamente.

Lo que la aplicación **tiene hoy**, verificado el 2026-08-20, es más que eso:
además de `Sites.Selected`, dos permisos de aplicación que alcanzan a **todos
los sitios del tenant** y que vuelven irrelevante al primero. No es un fallo:
es lo que pasa al configurar `Sites.Selected`, que exige el paso extra de
asignar la biblioteca concreta por Graph, mientras que los amplios funcionan a
la primera.

**El humano decidió el 2026-08-20 arrancar así y recortar después**, para no
mezclar un cambio de configuración del tenant con una implementación. El
recorte es la feature **F-018 · Mínimo privilegio en Graph**, lo ejecuta el
humano en Azure —un agente no toca permisos del tenant— y **hasta que ocurra,
esta aplicación puede escribir en sitios de SharePoint que no son el suyo**.
Quien administre el tenant merece saberlo por escrito, y por eso está aquí.

### La puerta que impide subir desde un puesto de trabajo

`CLAUDE.md` prohíbe subir al SharePoint de Posventa desde local. Eso **no
depende de la disciplina de nadie**: el código lo impide con tres cierres
independientes.

1. `ENTORNO` tiene que ser `dev` o `pro`. Se comprueba en la fábrica **y en el
   constructor del adaptador**, así que componer las piezas a mano tampoco
   sirve.
2. `ARCHIVO_HABILITADO` tiene que estar encendido, y está **apagado por
   defecto en el código** (`config/settings.py`, `default=False`): un
   despliegue a medio configurar no sube nada.
3. La suite de tests no puede abrir conexiones de red, y ningún test construye
   un adaptador capaz de llegar a Graph.

La única subida real permitida se hace **desde el entorno desplegado**.

> **Desde el 2026-09-23, el cierre 2 sigue siendo cierto para el código, pero
> ya no para el despliegue.** El humano decidió ese día que
> `desplegar_backend.ps1` publique **las dos** ventanas de escritura
> **abiertas** (*«quiero que por defecto publique abierto, no cerrado»*; *«Las
> dos»*): Posventa ya usa el servicio en real y cada despliegue les cerraba el
> archivo y el cierre. El script fija `ARCHIVO_HABILITADO=true` y
> `CIERRE_HABILITADO=true` salvo con `-VentanasCerradas`, que las cierra las
> dos. En un puesto de trabajo nada cambia: el defecto del código sigue
> apagado y el cierre 1 lo impide por su cuenta. En el entorno desplegado, lo
> que decide quién sube es la plataforma —Easy Auth en el host desnudo y la
> sesión del grupo de Posventa en el front, `docs/DESPLIEGUE.md` §5 bis—, no
> la ventana. El riesgo aceptado, en `docs/DESPLIEGUE.md` §4 bis.

### Qué se rompe si alguien toca algo

| Si alguien... | Nos pasa esto | Aviso |
|---|---|---|
| Mueve, renombra o borra **la biblioteca** de dev | Dejamos de archivar: cada parte apto acaba con traza en estado `error`. No se pierde nada, el parte se reintenta, pero no avanza ni un cierre | Es nuestra: nadie más debería tocarla |
| Revoca el **permiso** de la aplicación sobre el sitio | Igual que lo anterior, y con un `403` que **no se reintenta**: la aplicación no insiste contra un permiso denegado | Coordinar con IT antes |
| Cambia la carpeta raíz sin avisar | Los partes nuevos se archivan en otro sitio y los viejos se quedan donde estaban. El archivo de Posventa queda partido en dos | Es cambiar `SHAREPOINT_CARPETA_BASE`: hay que decirlo |
| Rota el secreto de la aplicación sin actualizarlo | Dejamos de archivar con un `401`, tampoco reintentable | El secreto vive en Key Vault, nunca en el repositorio |
| Borra a mano un parte ya archivado | No lo detectamos: la traza sigue diciendo `archivado` y no se vuelve a subir | Reprocesar el parte no basta; hay que borrar su traza |

Y al revés, lo que **nosotros** podemos romperles: mientras los permisos sigan
siendo los amplios de hoy, esta aplicación **podría** escribir en cualquier
sitio del tenant. No lo hace, solo toca su biblioteca, pero la única garantía
real es el recorte de **F-018**.

### Con F-013 · sitio, biblioteca y estructura (desde el corte)

**Estado a 2026-09-24**: F-013 está implementada en su rama y **no
desplegada**. Hasta el corte (`docs/DESPLIEGUE.md` §9) todo lo de arriba sigue
igual, con `SHAREPOINT_ESTRUCTURA=por_obra`. El corte pone
`SHAREPOINT_ESTRUCTURA=posventa`, y desde ese momento:

| Qué | Con `posventa` |
|---|---|
| Sitio | El de **Posventa**. Por variable, `SHAREPOINT_SITE_ID`, que se carga en el Key Vault en el corte; ni un identificador en el repositorio |
| Biblioteca | «Documentos compartidos», la de por defecto del sitio: **la de Posventa, sincronizada por OneDrive en sus equipos**. Por variable, `SHAREPOINT_DRIVE_ID` |
| Carpeta base | La **raíz de la biblioteca** (D-1): `SHAREPOINT_CARPETA_BASE=/` (o ausente). **Nunca vacía**: Azure no pasa un App Setting vacío (F-051) |
| Ruta | `<carpeta de obra>/PARTES INCIDENCIAS/<carpeta de unidad>/PARTES FIRMADOS/<fichero>` |
| Nombre del fichero | El de siempre, `<cod obra> - <cod incidencia> PARTE FIRMADO.pdf`, sin cambios |

> **Enmienda del 2026-10-01 (F-051) · la raíz se escribe `/`, no vacía.** La
> fila «Carpeta base» decía «`SHAREPOINT_CARPETA_BASE` vacía». **Azure no pasa
> a la aplicación un App Setting de valor vacío**: desde el corte del
> 2026-09-25 la Function no recibía la base, usaba el defecto del código
> (`Postventa`) y el archivo buscaba esa carpeta en la raíz de la biblioteca
> de Posventa, donde no existe. El 2026-10-01, primer uso real, los 90
> archivados de ~20 partes respondieron 502 y, como el cierre va detrás del
> archivo, ninguno se cerró en Sigrid; no se escribió nada a medias. Lo
> mitigó el humano ese día con `SHAREPOINT_CARPETA_BASE=/`. Desde F-051:
> `/` o vacía son la raíz en `posventa` y un error de configuración en
> `por_obra`; **ausente** es la raíz en `posventa` y `Postventa` en
> `por_obra`; el despliegue escribe `/` y se niega a fijar cualquier App
> Setting vacía; y la Function deja la traza `F-051 destino efectivo del
> archivo: …` con la estrategia y la base, sin identificadores, que es lo
> que se comprueba tras desplegar (`docs/DESPLIEGUE.md` §9, paso 6).

**Cada carpeta se encuentra, no se compone.** Ni Sigrid ni el papel dan el
nombre de las carpetas de Posventa; como mucho dan con qué casarlas:

- **Obra**: casa por su número. La primera palabra del nombre, solo cifras,
  tiene que valer lo mismo que el código de la obra como entero; el resto del
  nombre no cuenta. La carpeta real de la obra piloto es `677  MIRASIERRA`
  —sin el cero y con dos blancos— y casa con la `0677`; `06770 X` no.
- **`PARTES INCIDENCIAS`**: por su nombre, sin mayúsculas, tildes ni blancos
  de más.
- **Unidad**: la de **Sigrid** para esa reclamación —nunca la que imprime el
  papel, que es lectura de IA—, casada por su clave: `VILLA 05` casa con
  «Viviendas Bloque Villa 5»; `VILLA 15` no.
- **Hoja**: `PARTES FIRMADOS` o, como **única** forma alternativa,
  `PARTES FIRMADO` (`SHAREPOINT_CARPETA_FIRMADOS_ALTERNATIVA`: la hoja de
  VILLA 02 se llama así). Con las dos en la misma unidad, 409.

**Cuándo se crea una carpeta, y con qué nombre.** Solo cuando en un nivel **no
hay ninguna que case ni ninguna parecida** —otra grafía del mismo número de
obra, del mismo número de unidad o de la palabra del tramo—: una parecida
bloquea con 409, porque crear al lado partiría el archivo de Posventa en dos,
a la vista en todos sus equipos. Los nombres: la obra, `<código> <nombre de la
obra en Sigrid>`; los dos tramos, su literal; la unidad, **`VILLA NN`**,
derivado del código de la unidad en Sigrid (`0677.03VILLA 13.` → `VILLA 13`),
y si el código no tiene esa forma, 409: no se inventa. Una carpeta cada vez,
dentro de un padre que existe, y **después** de dejar la traza `pendiente`.
Cada una sale en los `avisos` de la respuesta y en el log como
`F-013 carpeta creada: <ruta>`. `SHAREPOINT_CREAR_CARPETAS=false` es el freno:
no se crea nada, y una carpeta que falta es 409 `sin_carpeta_<nivel>`.

En la obra piloto, la 0677: se usan las siete carpetas `VILLA 01` …
`VILLA 07`; en `VILLA 04`, que no tiene subcarpetas y guarda 142 partes
sueltos, se crea `PARTES FIRMADOS` y **los sueltos no se tocan**; y se crean
`VILLA 08` … `VILLA 15` según lleguen sus partes.

> **Enmienda del 2026-09-25 (F-049) · las villas se crean con tres
> cifras.** Esta sección decía, literal, que la unidad se deriva del código
> de Sigrid *«(`0677.03VILLA 13.` → `VILLA 13`)»*, y que en la 0677 se crean
> *«`VILLA 08` … `VILLA 15` según lleguen sus partes.»* **Qué lo invalidó**:
> en el paso 2 del corte (2026-09-25), el script 23 mostró que Posventa ha
> reorganizado las carpetas de unidad de la 0677 a `VILLA 001` …
> `VILLA 007`, `VILLA 012` y `VILLA 013`; y el humano decidió ese día que el
> sistema cree **siempre con tres cifras**, en todas las obras (F-049). Desde
> hoy: `0677.03VILLA 13.` → `VILLA 013`; `VILLA 008`; con 1.000 o más, tal
> cual (`VILLA 1000`). En la 0677 se usan las nueve carpetas que ya existen y
> se crean `VILLA 008` … `VILLA 011`, `VILLA 014` y `VILLA 015` según lleguen
> sus partes. **El casado no cambia**: compara números, y `VILLA 001`,
> `VILLA 01` y «Viviendas Bloque Villa 1» son la misma villa; si en una obra
> conviven `VILLA 01` y `VILLA 001`, esa unidad da 409 `unidad_ambigua` hasta
> que Posventa deje una.

**El sistema no borra, no mueve y no renombra nunca** una carpeta ni un
fichero de Posventa: el puerto que lista y crea tiene **dos** operaciones y
ninguna más. Tampoco lista ni nombra los ficheros que Posventa sube a mano:
con su nomenclatura (`RS26.08 – 0123 PARTE FIRMADO`, sin obra) no coincide la
nuestra, así que en una carpeta donde ya subieran un parte a mano convivirán
dos ficheros del mismo parte. No se deduplica por contenido.

### Con F-013 · ahora sí hay listados de carpeta

Encontrar las carpetas exige listarlas: **hasta cuatro listados** por parte
—raíz, obra, `PARTES INCIDENCIAS` y unidad—, un `GET` de los hijos con
`$select=name,folder`, **solo carpetas**, nunca los ficheros (sus nombres
pueden llevar el de un cliente), y siguiendo **todas** las páginas. El enlace
a la página siguiente (`@odata.nextLink`) **solo se sigue si apunta a Graph**
(`https://graph.microsoft.com/v1.0/`): lleva dentro el identificador de la
biblioteca y el token viaja con cada página, así que un enlace a otro sitio es
`ArchivoFallido` —502— sin pedirlo, y el enlace no se registra nunca. Debajo de
una carpeta que se va a crear no se lista: no puede tener nada.

Crear es un `POST` por nivel con `conflictBehavior=fail`; un `409` de Graph
cuenta como «ya existe», así que dos partes a la vez crean **una** carpeta.
Volumen: una remesa de 22 partes son del orden de 130 llamadas, casi todas
lecturas. Sin caché entre partes: una caché escondería la carpeta que
Posventa acaba de crear.

**Permisos**: con los amplios de hoy, la aplicación escribirá en el sitio de
Posventa sin que nadie le conceda nada. Al recortar a `Sites.Selected`
(**F-018**) habrá que conceder **el sitio de Posventa** con escritura.

### Con F-013 · archivar depende de `sigrid-api`: dos lecturas por parte

Con `posventa`, `/api/archivar` necesita saber **en Sigrid** de qué obra y de
qué unidad es la reclamación. Son **dos lecturas** por
`POST /api/sql/read`, parametrizadas, y **ninguna escritura**:

1. **La ubicación de la reclamación**: reclamación → unidad de posventa → obra
   (`rcp` → `upv` → `obr`; las tres son «propiedades de `con`»), con el código
   y el nombre de la obra y de la unidad. Hasta 10 filas: ninguna es
   `reclamacion_no_localizada`; varias, `reclamacion_ambigua`; sin unidad o sin
   obra, `reclamacion_sin_unidad`. Si la obra de Sigrid no es la del parte,
   `obra_no_coincide`: dos fuentes independientes tienen que decir la misma
   obra.
2. **Las unidades de posventa de las obras con el mismo número** (para la 0677,
   `LIKE '%677'` y `NOT LIKE '%[^0]%677'`; después el dominio vuelve a filtrar
   por número). Hasta 1.000 filas, el techo de la pasarela: si llegan 1.000,
   la lista puede venir cortada y es `unidades_sin_verificar`. Dos obras de
   Sigrid con el mismo número irían a la misma carpeta de Posventa, y eso es
   `obra_numero_no_unico`; una carpeta de unidad que casaría con dos unidades
   de la obra, `unidad_carpeta_compartida`.

Se lee **sin `CIERRE_HABILITADO`**: con la ventana del ERP cerrada se sigue
pudiendo archivar. Sí hace falta el resto de la configuración de Sigrid
(`SIGRID_API_BASE_URL`, `SIGRID_API_KEY`, `SIGRID_BASE_DATOS`,
`SIGRID_TIP_RECLAMACION`) y `ENTORNO` en `dev` o `pro`. Fuera de esos dos
entornos la lectura se niega con `ArchivoDeshabilitado` —el 503 de «archivar
deshabilitado»—, no con el error del cierre, porque no se ha intentado
escribir en el ERP. Si la pasarela no responde, tarda o devuelve algo que no
sirve, es `UbicacionNoDisponible`: **503**, y no se sube ni se crea nada. **No**
se recurre a la unidad del papel (D-7). Una respuesta marcada como cortada con
**menos** filas de las pedidas también es 503: el techo de la pasarela es
configurable, y una lista cortada por debajo escondería la segunda obra.

Ni la referencia de la obra en el ERP ni el nombre de la unidad salen en un
log, en una respuesta ni en la base; sí los códigos, el número de filas y los
segundos de cada lectura. El tiempo de la segunda lectura contra el ERP real
está **sin medir**: lo dirá el log del primer archivado,
`F-013 unidades leídas en Sigrid: obra=… filas=… segundos=…`.

### Con F-013 · el destino no resuelto: 409 con motivo

Cuando una carpeta del camino no se puede decidir sin una persona, **no se
sube nada ni se crea ninguna carpeta**: `/api/archivar` responde **409** con
`error` —qué tiene que hacer una persona—, `motivo` —un código— y `candidatas`
—nombres de carpeta, nunca un identificador—, y la traza del parte queda en
`error` con el código. En cuanto alguien arregla la carpeta, el siguiente
archivado lo sube, sin tocar la base. Los códigos:

| Motivo | Qué pasa | Qué hace una persona |
|---|---|---|
| `reclamacion_no_localizada` | Sigrid no tiene esa reclamación | Revisar el número de incidencia del parte |
| `reclamacion_ambigua` | Sigrid devuelve varias | Mirarlo en Sigrid |
| `reclamacion_sin_unidad` | No cuelga de ninguna unidad de posventa, o la unidad de ninguna obra | Asignarla en Sigrid |
| `obra_no_coincide` | La obra de Sigrid no es la del parte | Revisar el código de obra guardado |
| `obra_numero_no_unico` | Más de una obra de Sigrid (o ninguna) con ese número | Decidirlo con Posventa: el sistema no elige |
| `unidades_sin_verificar` | La lista de unidades llegó al techo de 1.000 filas | Avisarnos: no se puede comprobar |
| `obra_ambigua`, `incidencias_ambigua`, `unidad_ambigua`, `firmados_ambigua` | Casa más de una carpeta en ese nivel | Dejar una, renombrando la otra |
| `obra_parecida`, `incidencias_parecida`, `unidad_parecida`, `firmados_parecida` | No casa ninguna y hay alguna parecida | Renombrar la buena, o crear la correcta |
| `sin_carpeta_obra`, `sin_carpeta_incidencias`, `sin_carpeta_unidad`, `sin_carpeta_firmados` | Falta ese nivel y crear está apagado | Crearla a mano, o volver a encender crear |
| `nombre_carpeta_imposible` | El nombre que habría que crear lleva algo que SharePoint no admite | Corregir el dato en Sigrid, o crear la carpeta a mano |
| `unidad_sin_nombre_derivable` | Hay que crear la unidad y su código de Sigrid no tiene la forma `<obra>.<grupo>VILLA <n>.` | Crear la carpeta a mano |
| `nombre_no_casaria` | La carpeta que se crearía no se volvería a encontrar en el siguiente archivado | Crear la carpeta a mano |
| `unidad_carpeta_compartida` | Esa carpeta de unidad casaría con dos unidades de Sigrid, o con ninguna | Renombrar para distinguirlas |

### Con F-013 · lo que se queda en IT

> **Enmienda del 2026-09-24 (F-013), que recoge las del 2026-09-18 y del
> 2026-09-22.** La premisa original, H4 del 2026-09-18: *«Lo ya archivado en
> IT se queda en IT, sin migración, y se documenta que sigue allí»*. El
> humano la enmendó en dos frases: el 2026-09-18, *«lo que esta en IT eran
> pruebas, se puede olvidar»*, y el 2026-09-22, *«los partes en IT se pueden
> olvidar, pero no borrar»*.
>
> Queda así: los **133** partes archivados hasta el corte —medidos el
> 2026-09-18 con `infra/25_mediciones_despliegue.ps1`, todos `archivado` y
> todos en la biblioteca de IT— siguen allí: **no se migran, no se borran y
> no se les retira la traza** (`postventa.archivos` los sigue diciendo
> `archivado`, con su biblioteca). Como la capa L1 de F-033 corta por `hash` y
> estado, **nunca se volverán a subir**, y por eso el archivo de Posventa **no
> los contiene ni los contendrá**: tendrá lo que se archive a partir del
> corte. Y a propósito **no se documenta cómo localizarlos**: eran pruebas.
>
> Un matiz que se deja así a sabiendas (H-3 de F-034): la puerta de archivo
> del gráfico y del cierre (`exigir_parte_archivado`) mira el **estado** de la
> traza y **no su biblioteca**, así que uno de esos partes **sí** puede
> adjuntarse y cerrarse en Sigrid. Es coherente con «olvidar sin borrar»: el
> parte está archivado, aunque no en Posventa.

### Deshacer una carpeta creada por error (R43)

**El sistema no borra, no mueve ni renombra** carpetas ni ficheros, en ningún
caso. Si una carpeta que creó no le sirve a Posventa —el nombre no les vale, o
apareció al lado de la suya—, **lo hace una persona**, en este orden:

1. **Parar**: `infra/22_ventana_archivo.ps1 -Cerrar`, sin redesplegar, si
   puede seguir llegando algo a esa carpeta; o, si basta con dejar de crear,
   `$CrearCarpetasArchivo = "false"` y redesplegar (`docs/DESPLIEGUE.md` §9).
2. **Saber qué hay dentro** con la consulta de abajo, de solo lectura sobre
   `postventa.archivos`: los partes que el sistema archivó en esa carpeta y en
   lo que cuelga de ella. La ruta se escribe como sale en el aviso de
   «carpeta creada», sin barra inicial.
3. **Mover** cada PDF a la carpeta buena, **dentro de la misma biblioteca**.
   El `item_id` y el enlace de la traza siguen al fichero; la columna
   `carpeta` se queda con la ruta vieja, y no se persigue.
4. **Borrar o renombrar** la sobrante. El borrado va a la **papelera del
   sitio** y se propaga a los OneDrive sincronizados de Posventa. Si la buena
   no existía y el nombre creado solo es feo, lo sencillo es **renombrarla**:
   el siguiente archivado la encuentra si sigue empezando por el número de la
   obra (obra) o casando con la unidad (unidad); si no, da 409 `…_parecida`,
   que es el aviso correcto.
5. Si lo que no servía era el nombre, se enmienda la regla (R36 o R37 de
   F-013) **antes** de volver a abrir.

La consulta, con la cuenta de lectura y sin copiar a ningún fichero ni el
`drive_id` ni el `item_id`:

```sql
SELECT a.hash_parte, a.nombre_fichero, a.carpeta, a.estado, a.archivado_at_utc
FROM postventa.archivos AS a
WHERE a.carpeta = '<ruta de la carpeta>'
   OR starts_with(a.carpeta, '<ruta de la carpeta>/')
ORDER BY a.archivado_at_utc;
```

### Con F-013 · qué se rompe si alguien toca algo

| Si alguien... | Nos pasa esto | Aviso |
|---|---|---|
| Posventa **renombra la carpeta de obra** | Si el nombre sigue empezando por el número de la obra y un blanco, nada: se sigue encontrando. Si no (`MIRASIERRA 677`), 409 `obra_parecida` en cada parte de esa obra | Lo ya archivado sigue en su sitio: la traza guarda el `item_id` y el enlace, que siguen al fichero; su columna `carpeta` se queda con el nombre viejo |
| Posventa renombra una carpeta de unidad o una hoja | Si sigue casando, nada; si no, 409 `unidad_parecida` o `firmados_parecida` | — |
| Posventa crea una segunda carpeta que empieza por el mismo número de obra (`0677 MIRASIERRA FASE 2`) | 409 `obra_ambigua` en toda la obra: el sistema no elige | Hablarlo antes con nosotros |
| Posventa borra una carpeta que había creado el sistema | El siguiente parte de esa unidad la vuelve a crear, si no hay ninguna parecida | Para que no vuelva: el procedimiento de arriba |
| Alguien tiene abierto en su OneDrive el PDF que se va a reemplazar | Graph responde `423 Locked`: `ArchivoFallido`, **502**, y **no se reintenta solo** | Lo reintenta una persona |
| La pasarela `sigrid-api` cae o no responde | Con `posventa`, **503** en cada parte que haya que archivar, sin subir ni crear nada. Lo que ya consta archivado responde bien: L1 corta antes de leer Sigrid | Con `por_obra`, nada de esto |
| Nuestra Function queda con `sigrid-api` sin configurar | Con `posventa`, **503** en todo archivado, e **incluso un parte ya archivado responde 503**: el lector de Sigrid se construye en el borde, antes del paso, y falla antes de que L1 devuelva la traza. **Decisión del líder del 2026-09-24: se deja así**, fallando cerrado —no se sube ni se lee nada—, y se documenta aquí | La configuración de Sigrid ya la necesita el cierre |
| Alguien deja `SHAREPOINT_ESTRUCTURA` mal escrita | **503**: la fábrica la rechaza antes de pedir el token, y el borde también si el archivador le llegara ya construido | Solo valen `por_obra` y `posventa`, exactos |
| Se despliega con la base vacía y **el vacío no llega** a la App Setting | **Pasó el 2026-10-01** (F-051): la base volvía a `Postventa`, que no existe en la raíz de Posventa, y cada archivado daba **502** sin subir ni crear nada. Desde F-051, con `posventa` una base ausente es la raíz | El despliegue escribe `/` y no fija ningún App Setting vacío; el paso 6 del runbook comprueba la traza `F-051 destino efectivo del archivo` en Application Insights, no la configuración |
| Alguien cambia `SHAREPOINT_CARPETA_FIRMADOS_ALTERNATIVA` | Esa forma deja de contar como hoja; donde esté sola, pasa a ser parecida: 409 | Es la hoja de VILLA 02 |
| Se recorta a `Sites.Selected` (F-018) sin conceder el sitio de Posventa | `403`, no reintentable: dejamos de archivar | Conceder el sitio de Posventa con escritura |

## 3 bis · Sigrid: qué escribimos en el ERP de producción (F-009)

**Hasta F-009 este proyecto solo leía de Sigrid.** Ahora escribe, y esta
sección existe para que quien administre la pasarela o el ERP sepa exactamente
qué y con qué límites. El acceso es, como para todo el ecosistema, **a través
de `sigrid-api`**: nadie se conecta al SQL Server por su cuenta.

### Qué escribimos, exactamente

Dos sentencias, en **un solo batch transaccional** de `POST /api/sql/write`,
con `max_affected_rows = 2`:

1. **El estado de la reclamación** (`dbo.con.est`), al estado de cierre. Ese
   estado se resuelve **en ejecución** consultando `dbo.conest` por su
   **código**; el número no está escrito en ninguna parte de nuestro código y
   un test lo comprueba barriendo el árbol. El `WHERE` lleva el identificador
   de la reclamación, su tipo **y el estado de origen que se leyó en el
   dry-run**: si alguien la movió entretanto, no se aplica nada.
2. **Una fila de auditoría** en `dbo.log`, que es lo que el propio ERP escribe
   al cerrar un parte y lo que un `UPDATE` a secas se dejaría por el camino.
   Sus campos se copian de la reclamación dentro del propio SQL, y su
   identificador se reserva dentro de la misma sentencia, con bloqueo: la
   tabla no tiene IDENTITY y la pasarela no protege esa reserva.

**Nada más.** Ni `con.tiemod`, ni la solución de la reclamación, ni ninguna
fecha: F-008 midió que el proceso del ERP tampoco los toca.

### Cómo se reconocen nuestros cierres, y cómo se revierten

La fila de `dbo.log` lleva un texto propio, **`Cerrar parte
(postventa-incidencias)`**. Eso hace dos cosas a la vez:

- **sigue apareciendo en los informes de Posventa**, que filtran por el prefijo
  `Cerrar parte`;
- y **distingue nuestros cierres de los manuales con un solo `LIKE`**, que es
  lo que hace reversible el piloto: los cierres se deshacen en el ERP, y si
  esto se tuerce se sabe exactamente qué revertir.

### Quién firma el cierre

El login de Sigrid de **la persona que confirma**, nunca un usuario técnico ni
un valor constante. Se resuelve contra la tabla propia
`postventa.usuarios_sigrid`, y si no hay correspondencia se deriva un candidato
del correo del usuario y **se verifica por lectura contra `dbo.usu`** antes de
escribir nada. Si el ERP no lo confirma, **no se cierra**.

### Las puertas, de fuera adentro

1. **El entorno.** Escribir solo se permite con `ENTORNO` en `dev` o `pro`.
2. **El interruptor.** `CIERRE_HABILITADO`, apagado por defecto **en el
   código**. Se comprueba en la fábrica **y en el constructor del adaptador**:
   componer las piezas a mano tampoco deja escribir. **Desde el 2026-09-23 el
   despliegue lo publica encendido** (salvo `-VentanasCerradas`): en el
   entorno desplegado esta puerta está abierta por decisión del humano, y
   **cualquier versión desplegada escribe en Sigrid de producción sin una
   puerta manual**; y mientras F-034 no esté desplegada, `/api/adjuntar` y
   `/api/cerrar` toman el número de incidencia del cuerpo de la petición.
   Riesgo aceptado, detallado en `docs/DESPLIEGUE.md` §4 bis.
   **Nota del 2026-09-23 (F-034): desde el despliegue de F-034**, los dos
   endpoints dejan de tomar del cuerpo el número de incidencia y el estado de
   archivo: deciden con lo **guardado** del parte y un cuerpo que no cuadre
   recibe 409 sin llegar al ERP. Hasta ese despliegue, la frase anterior
   sigue siendo cierta.
3. **El dry-run.** `POST /api/cerrar` lee y no escribe salvo que se le pida
   `commit` explícitamente.
4. **La confirmación.** Con `commit` hace falta además la confirmación del
   usuario o su preferencia de auto-cierre guardada.
5. **La guardia de red de la suite**, que impide que un test abra la conexión.

Y una que no es una puerta sino una decisión: **la escritura no se reintenta
nunca**. Un tiempo agotado no dice que el ERP no haya escrito; dice que no nos
hemos enterado. El reintento lo pide una persona.

### Volumen esperado

Dos sentencias por incidencia cerrada, y una lectura por dry-run. En el piloto
de Mirasierra eso son decenas de escrituras, no miles: muy por debajo de
cualquier límite de la pasarela.

### Qué escribimos como GRÁFICO, exactamente (F-012)

**Desde F-012 hay una segunda escritura, y va ANTES que el cierre.** El PDF del
parte firmado se adjunta a la reclamación como **gráfico** de Sigrid, con
`POST /api/sigrid/concepto-grafico` — el endpoint de dominio de la pasarela, que
es la **única** vía por la que se escribe en la base documental.

Son **tres filas en dos bases**, y las escribe la pasarela en **una
transacción**: el binario en la base documental, sus metadatos en la de negocio
—con el mismo `cod` y el mismo `emp`— y el enlace con la reclamación. Este
servicio **no compone ni una sentencia**: manda el fichero y ocho campos.

Lo que mandamos, y lo que no:

- `database`: la de **negocio**. **Nunca nombramos la documental**: la elige la
  pasarela desde su propia configuración.
- `conide` y `contip`: salen de **la reclamación leída** en el dry-run, no de
  una constante ni de la configuración.
- `gratipide`: `SIGRID_GRATIPIDE_PARTE` (35 = `PV002`, «POSTVENTA:Fotos
  Reparaciones»), que es la clase bajo la que Posventa tiene sus partes
  firmados.
- `nom`: **el mismo nombre con el que el parte está en SharePoint**. Un
  documento, un nombre, dos sitios.
- `res`: `PARTE FIRMADO`, que es lo que Posventa teclea.
- `usu`: el login de quien confirma, el mismo que firma el cierre.
- `contenido` y su `sha256`, que la pasarela **coteja** antes de escribir.
- **No mandamos** `cod`, `ide`, `vin`, `pos`, `emp` ni la base documental: todo
  eso lo decide la pasarela con constantes medidas contra el ERP.

**No escribimos ninguna fila en `dbo.log` por el gráfico**, y es deliberado: el
propio ERP tampoco lo hace al importar uno (0 filas con `tab='gra'` en 8,4
millones). Escribir una nos haría anómalos respecto a los 13.450 gráficos de
Posventa — el argumento inverso al del cierre, donde el ERP **sí** escribe.

**El orden es la garantía.** No hay atomicidad entre dos llamadas HTTP, así que
se sustituye por **orden más idempotencia**: primero el gráfico, después el
cierre, y el cierre **exige** que el gráfico conste adjuntado en nuestra traza.
Un fallo entre los dos deja la reclamación **abierta con su parte dentro**, que
es un estado inocuo y del que se sale reintentando.

**El reintento del gráfico es seguro**, al revés que el del cierre: el endpoint
es idempotente por tamaño y `sha256`, comprobado dos veces por la pasarela —al
leer y otra vez dentro de la transacción—. Por eso nuestros mensajes de error
lo dicen: quien los lea puede volver a intentarlo sin abrir Sigrid.

### Lo que F-009 NO exige, y lo que F-012 SÍ exige (RESUELTO)

**F-009 no exige ningún cambio en el repositorio `sigrid-api`.** Las dos
sentencias caben en `POST /api/sql/write` tal y como está desplegado: `UPDATE` e
`INSERT` están permitidos y la base de negocio está en la lista blanca de
escritura. Se comprobó leyendo la configuración de la Function App, sin ver
ningún valor.

**F-012 sí exigía algo de otro dueño, y el 2026-09-06 quedó RESUELTO.** Lo que
sigue se conserva porque explica de dónde viene la precondición que hoy
declaramos en §6; lo que hay que leer primero es la resolución, al final del
bloque.

Lo que se descubrió al comprobar lo anterior, y que quien cogiera esa feature
debía saber el primer día:

> Subir el parte a Sigrid como gráfico exige **escribir en dos bases**: los
> metadatos y el enlace van en la base de negocio, pero **el binario vive en la
> base documental**. Y la configuración desplegada de la pasarela tiene la base
> de negocio como **única** escribible: la documental queda fuera de
> `ALLOWED_WRITE_DATABASES` **a propósito** («escritura SOLO en negocio»).
>
> Consecuencia: F-012 **no se resuelve con un endpoint de dominio nuevo**. Hace
> falta además habilitar la escritura en la base documental, y eso es una
> decisión del **dueño de `sigrid-api`** que afecta a todo el ecosistema, no
> solo a este proyecto. Con la configuración de hoy, subir el PDF a Sigrid **no
> tiene por dónde hacerse**.
>
> Esto **no bloquea F-009**, que solo escribe en la base de negocio.

**Actualización del 2026-09-03: el endpoint ya está especificado, y la premisa
del párrafo anterior era peor de lo que parecía y mejor de lo que se creía.**
La base documental **no es una réplica de solo lectura**: es una base normal en
la **misma instancia** de SQL Server —una sola pareja host/puerto en la
configuración de la pasarela, solo cambia el nombre de la base— y **el propio
ERP le escribe** cada vez que Posventa importa un documento. Lo que hay es una
**política** de la pasarela, más un permiso que probablemente falte en el motor.

> La especificación del endpoint vive **en el repositorio que la implementará**,
> como manda la regla de propiedad del ecosistema:
> `sigrid-api/docs/propuestas/2026-09-03_endpoint_adjuntar_documento.md`
> (rama `docs/propuesta-escritura-documental`, sin desplegar).
> Aquí no se duplica. El resumen de qué resuelve y qué deja abierto está en
> `progress/impl_spec_escritura_documental.md`.

**RESUELTO el 2026-09-06.** El dueño de `sigrid-api` implementó y desplegó el
endpoint (su F-004, mergeado en `dev`): `POST /api/sigrid/concepto-grafico`,
contrato en `azure-apps/sigrid_api.md` §8.8. Así que **F-012 no cruza ninguna
frontera**: consume un endpoint de dominio, exactamente como `remesas` o
`partes` consumen `sql/read`, y no pide ningún cambio en aquel repositorio.

Lo que sigue siendo suyo, y por eso es una **precondición** y no una
dependencia de código, son sus App Settings —`SIGRID_DOCUMENT_WRITE_ENABLED`,
`SIGRID_DOCUMENT_WRITE_DATABASE`, `SIGRID_DOCUMENT_ALLOWED_CONTIP`,
`SIGRID_DOCUMENT_ALLOWED_GRATIPIDE` y `SIGRID_DOCUMENT_MAX_BYTES`—. Qué se
rompe si las cambia está en **§6**, y **no se tocan desde aquí**: se piden.

### Qué escribimos como PARTE NUEVO (F-059)

**Desde F-059 hay una tercera escritura, y es la primera que CREA algo en el
ERP**: cada incidencia aprobada de la bandeja se da de alta como **parte de
reclamación** de Posventa (`con.tip` 708, serie `RS<aa>.<mm>/`), con
`POST /api/sigrid/partes-reclamacion` —el endpoint de dominio de la pasarela,
`sigrid-api` F-006, `azure-apps/sigrid_api.md` §8.9—. Este servicio **no
compone ni una sentencia**: manda el lote y la pasarela escribe, por cada
parte, **cinco filas** —`con`, `rcp`, `rcpint`, `conext` y `log`— en **una
transacción por parte**, que se revierte entera si el parte se rechaza. Un
lote es de **una** obra y de como mucho `VOLCADO_PARTES_POR_LLAMADA` partes.

Lo que mandamos, y lo que no:

- `obra`, y por parte `unidad_postventa`, `descripcion`, `descripcion_larga`
  (solo si hay detalle; si no, la clave no va y la pasarela pone la
  descripción), `oficio` y `ubicacion`: los valores **aprobados** en la
  revisión, después de recalcular su huella.
- **El tipo de reclamación.** Con F-059, **`tipo 0002` siempre** (PRIMER
  LISTADO POSTVENTA): el `listado` de la bandeja no decidía el tipo. **Desde
  F-072**, el **tipo efectivo** de la incidencia: el código de `dbo.auxtrcp`
  elegido al importar o en la revisión, o `0002` si no tiene ninguno (las
  filas anteriores a F-072). El volcado **no relee** `auxtrcp`: un tipo dado
  de baja entre aprobar y volcar lo rechaza la pasarela con `tipo_no_valido`,
  como cualquier parte rechazado, y en el ensayo no se escribe nada.
  `forma_comunicacion` 1 («Escrita»). Los dos van **explícitos** aunque sean
  el defecto de la pasarela.
- `intervinientes`: con proveedor, **uno**, `{oficio, proveedor,
  causante: false}`; sin proveedor, ninguno.
- **`referencia_externa`**: `PVI-` seguido del `incidencia_id` de la bandeja,
  la misma en toda la vida de la incidencia. La pasarela la guarda en el campo
  extendido **`RCPCLI`** del parte («Nº Referencia Externo», visible en la
  ficha).
- **`usu`**: **el login de Sigrid de la persona que vuelca**, resuelto como el
  del cierre (F-009); nunca uno técnico ni constante. Va a la fila de `log`.
- `commit`: **`commit: false`** en el ensayo y **`commit: true`** en el
  volcado, siempre explícito.
- **No mandamos** `clase`, `ide`, `cod`, `emp`, `est` ni `pos`, ni la
  urgencia, ni el **propietario** ni la persona que reclama: esos dos los copia
  la pasarela de la UPV, y las `filas` del preview que los traen se descartan
  sin guardarlas, devolverlas ni registrarlas.

**El parte nace en SAT** (el estado inicial de la serie) y **Posventa lo pasa
a PTE a mano** en Sigrid, que es cuando Sigrid crea las tareas y **avisa al
industrial**. Este servicio **no pasa a PTE**, ni crea tareas, correos ni
fotos.

**Cómo se reconocen nuestros partes, y cómo se anulan.** Por la referencia: un
parte nuestro es un `tip 708` con `PVI-` en `RCPCLI`, y
`infra/28_volcado_lectura_sigrid.ps1` (solo lectura) los cuenta y los lista
por obra. Un parte creado **no se modifica ni se anula desde aquí**: se anula
desde la UI de Sigrid (**NO PROCEDE**, sin correo), **nunca con DELETE** ni
`sql/write`. Recrear uno anulado queda fuera.

**Las puertas, de fuera adentro**: el entorno (`dev` o `pro`); la ventana
**`VOLCADO_HABILITADO`**, apagada en el código y **publicada cerrada** en cada
despliegue —se abre con `infra/27_ventana_volcado.ps1` para cada volcado—,
comprobada en la fábrica y en el adaptador, que se niega a mandar
`commit: true` si se construyó sin ella; un **ensayo previo** guardado de la
misma persona, de la misma obra y de menos de 30 minutos, del que solo se
manda lo que salió `previsto` con la misma revisión; la **confirmación**
explícita; la **escritura anticipada** de un evento `enviado` antes de llamar
(§2); y la guardia de red de la suite. El ensayo no necesita la ventana: solo
lee.

**El reintento: no se hace solo, pero reintentar es seguro.** Como en el
cierre, la escritura **no se reintenta** por cuenta del servicio, ni ante un
tiempo agotado. Pero aquí repetirla no duplica: la pasarela busca la
referencia **dentro** de la transacción de cada parte y bajo
`sp_getapplock`, y lo que ya existe vuelve `idempotente` con su código. Por
eso un tiempo agotado no obliga a mirar el ERP: la incidencia queda `en_duda`
y el mensaje dice que se vuelva a ensayar y volcar.

**Volumen esperado**: una obra son decenas o cientos de partes, en llamadas de
`N` (5 por defecto) encadenadas de una en una por la página (F-040); cada
parte, sus cinco filas en Sigrid y un par de eventos en nuestra tabla.

**F-059 no pide ningún cambio** en `sigrid-api`: consume el endpoint tal como
está desplegado y abierto desde el 2026-09-25. No nombra `sql/write` ni ninguna
otra escritura; la única lectura que añade es la del login, por `sql/read`.
Lo que la pasarela no hace —pasar a PTE, la urgencia— se queda fuera. El
diseño, en `specs/F-059-volcado-sigrid-backend/` (§5, §6 y §14).

## 4 · Variables de entorno (nombres, nunca valores)

Los nombres son deliberadamente los que ya usa el ecosistema, para que quien
despliegue no tenga que aprender dos vocabularios.

| Variable | Obligatoria | Notas |
|---|---|---|
| `PG_HOST` | sí, para persistir | Sin ella la aplicación arranca igual: `/health` no necesita base |
| `PG_PORT` | no | Puerto estándar de PostgreSQL por defecto |
| `PG_DB` | no | Por defecto, la base propia del proyecto |
| `PG_USER` | sí, para persistir | Rol de aplicación, propio de este proyecto |
| `PG_PASSWORD` | sí, para persistir | **Secreto**. En Azure va por referencia a Key Vault; nunca en el repositorio, ni en `.env.example`, ni en un fichero de despliegue |
| `PG_SCHEMA` | no | Por defecto, el esquema propio |
| `PG_SSLMODE` | no | Por defecto exige TLS, como pide Azure Flexible Server |
| `PG_MAX_CONEXIONES` | no | Techo bajo a propósito (§5, conexiones) |
| `PG_STATEMENT_TIMEOUT_S` | no | Ninguna consulta nuestra se eterniza en un servidor ajeno |
| `PG_LOCK_TIMEOUT_S` | no | Ni espera indefinidamente por un bloqueo |
| `PG_IDLE_IN_TRANSACTION_TIMEOUT_S` | no | Ni deja una transacción abierta ocupando una conexión |


### Las de SharePoint (F-006)

| Variable | Obligatoria | Notas |
|---|---|---|
| `ARCHIVO_HABILITADO` | no | **Interruptor maestro, apagado por defecto en el código.** Sin encenderlo no se sube nada, pase lo que pase. **El despliegue lo publica encendido desde el 2026-09-23** (salvo `-VentanasCerradas`) |
| `SHAREPOINT_SITE_ID` | no | El sitio del destino. No lo usa el adaptador, que va directo a la biblioteca; lo usan el script de verificación y este documento |
| `SHAREPOINT_DRIVE_ID` | sí, para archivar | La biblioteca donde se archivan los partes |
| `SHAREPOINT_CARPETA_BASE` | no | Carpeta raíz; debajo, una por código de obra |
| `GRAPH_TENANT_ID` | sí, para archivar | Tenant contra el que se pide el token |
| `GRAPH_CLIENT_ID` | sí, para archivar | La aplicación con la que se archiva |
| `GRAPH_CLIENT_SECRET` | sí, para archivar | **Secreto**. En Azure va por referencia a Key Vault; en local, solo en el `.env`, que no se versiona. Jamás en un log ni en un mensaje de error |
| `GRAPH_TIMEOUT_S` | no | La Function corta a los 230 s: una llamada colgada no puede comérselos |
| `GRAPH_REINTENTOS` | no | Intentos ante errores transitorios. Un `403` o un `404` **no** se reintentan |

### Las de F-013 (el destino de Posventa)

| Variable | Obligatoria | Notas |
|---|---|---|
| `SHAREPOINT_ESTRUCTURA` | no | `por_obra` (por defecto; la carpeta de F-006) o `posventa` (la estructura de Posventa, §3 «Con F-013»). Cualquier otro valor, exacto, es un error de configuración: **503** antes de pedir el token. El despliegue la escribe desde `$EstructuraArchivo`, `por_obra` **hasta el corte** |
| `SHAREPOINT_CARPETA_INCIDENCIAS` | no | El literal del segundo tramo, `PARTES INCIDENCIAS` por defecto. Solo cuenta con `posventa` |
| `SHAREPOINT_CARPETA_FIRMADOS` | no | El literal de la hoja, `PARTES FIRMADOS` por defecto. Es el nombre con el que se **crea** |
| `SHAREPOINT_CARPETA_FIRMADOS_ALTERNATIVA` | no | La **única** otra forma admitida de la hoja, `PARTES FIRMADO` por defecto (la de VILLA 02); vacía, ninguna. **Nunca se crea**. El despliegue no la escribe: vale su defecto |
| `SHAREPOINT_CREAR_CARPETAS` | no | Si se pueden crear los niveles que falten, **encendida** por defecto (D-4). `false` es el freno: una carpeta que falta es 409. El despliegue la escribe desde `$CrearCarpetasArchivo`, `true` |

No hay ninguna variable para elegir de dónde sale el nombre de una unidad
creada: es `VILLA NN`, con una regla fija (§3).

> **Enmienda del 2026-09-24 (F-013) a `SHAREPOINT_CARPETA_BASE`.** La tabla de
> F-006 dice de ella, literal, «Carpeta raíz; debajo, una por código de obra».
> Con `posventa`, **vacía es la raíz de la biblioteca** —D-1, decisión del
> humano del 2026-09-18— y debajo va la estructura de Posventa; con
> `por_obra`, vacía pasa a ser un **error de configuración**, porque dejaría
> las carpetas por código sueltas en la raíz. El despliegue la escribe desde
> `$CarpetaBaseArchivo`: `Postventa` hasta el corte, vacía después. Y las de
> Sigrid de la tabla siguiente pasan a ser obligatorias **también para
> archivar** con `posventa` (§3, «dos lecturas por parte»), salvo
> `CIERRE_HABILITADO`, que archivar no mira.

> **Enmienda del 2026-10-01 (F-051) a «`Postventa` hasta el corte, vacía
> después».** Después del corte es **`/`**, no vacía: un App Setting vacío no
> llega a la aplicación, y la base vacía del corte nunca llegó (el incidente
> del 2026-10-01, en el recuadro de F-051 de §3). Sin la variable, la base
> depende de la estrategia: la raíz con `posventa`, `Postventa` con
> `por_obra`.

### Las de Sigrid (F-009 y F-012)

| Variable | Obligatoria | Notas |
|---|---|---|
| `CIERRE_HABILITADO` | no | **Interruptor maestro, apagado por defecto en el código; el despliegue lo publica encendido desde el 2026-09-23** (salvo `-VentanasCerradas`). Sin encenderlo no se escribe nada en el ERP, pase lo que pase. Cubre **las dos escrituras**, el gráfico y el cierre: el gráfico es la primera mitad del cierre y no hay `GRAFICO_HABILITADO`. Es una variable **aparte** de `ARCHIVO_HABILITADO` a propósito: se abren en momentos distintos, y poder archivar no puede implicar poder escribir en el ERP |
| `SIGRID_API_BASE_URL` | sí, para cerrar | La raíz de la pasarela, que es el **único** acceso al SQL Server de Sigrid en todo el ecosistema |
| `SIGRID_API_KEY` | sí, para cerrar | **Secreto**. En Azure va por referencia a Key Vault; en local, solo en el `.env`, que no se versiona. Jamás en un log, en una URL ni en un mensaje de error |
| `SIGRID_BASE_DATOS` | sí, para cerrar | La base de negocio del ERP, que es la única con escritura permitida en la pasarela |
| `SIGRID_TIMEOUT_S` | no | Segundos por llamada. El balanceador de la pasarela corta a los 230 s de todas formas |
| `SIGRID_REINTENTOS` | no | Intentos ante errores transitorios **de una lectura**. La escritura **no se reintenta nunca**, y eso no es configurable |
| `SIGRID_TIP_RECLAMACION` | no | El tipo de concepto de la reclamación de posventa. Es configuración de la instalación, medida contra el ERP |
| `SIGRID_ZONA_HORARIA` | no | El huso con el que se escribe la hora en la fila de auditoría. Sigrid registra **hora local**: escribir UTC dejaría nuestras filas desfasadas del resto |
| `SIGRID_GRATIPIDE_PARTE` | no | **F-012** · la clase de gráfico con la que se adjunta el parte (`auxgra.ide`). Configuración de la instalación, con valor por defecto medido. **Cambiarla aquí a secas no basta**: la pasarela mantiene su propia lista blanca de clases, así que es una decisión de dos dueños |
| `GRAFICO_MAX_BYTES` | no | **F-012** · el tope propio del PDF, comprobado **antes** de llamar a la pasarela. **No debe superar el suyo**: subirlo aquí solo compra un rechazo más tardío, con el fichero ya mandado por el proxy |

Ninguna de estas variables tiene valor en el repositorio: `.env.example` y
`local.settings.json.example` llevan placeholders, y hay un test que lo
comprueba.

### Las de F-036: ninguna

**F-036 no añade ninguna variable de entorno.** La lectura del catálogo usa la
configuración de Sigrid de la tabla anterior —sin `CIERRE_HABILITADO`— y la
bandeja, la de PostgreSQL de la primera. Los topes de la importación (2 MiB
por fichero, 1.000 filas) y las listas de urgencias y listados son del dominio
y de `config/plantilla_incidencias.yaml`, versionado: cambiarlos es un cambio
de código, no de configuración. La lista cerrada de ubicaciones que también
vivía ahí se retiró en **F-071**: sale de Sigrid, por unidad (§1, «Con F-071»).
F-071 tampoco añade ninguna variable. Y la de listados, en **F-072**: son los
tipos de reclamación de Sigrid (§1, «Con F-072»); en el YAML solo queda la
urgencia.

`POSTVENTA_PG_TEST_DSN` es aparte: solo la usa la suite de base de datos
(`tests_bbdd/`) contra una base **efímera y local**, y su `conftest.py` aborta
si apunta a un host que no sea local. La suite normal del proyecto no abre ni
una conexión.

### Las de F-056: ninguna

**F-056 no añade ninguna variable de entorno**, y sus tres endpoints no miran
ninguna ventana de escritura. La tercera lectura usa la misma configuración
de Sigrid que las del catálogo, y la revisión, la de PostgreSQL. Los topes —el
tamaño de página (100 por omisión, 200 como mucho), las 10.000 incidencias por
obra y los 500 caracteres del motivo— son del dominio: cambiarlos es un cambio
de código.

### Las de F-060: ninguna

**F-060 no añade ninguna variable de entorno** ni mira **ninguna ventana de
escritura**: lee Sigrid con la configuración de las lecturas del catálogo y
escribe en el esquema propio con la de PostgreSQL. El literal del sistema
(`sistema:normalizar_ubicacion`) y la regla de qué coincide son del dominio.

### Las de F-059 (el volcado)

| Variable | Obligatoria | Notas |
|---|---|---|
| `VOLCADO_HABILITADO` | no | **La ventana del volcado: interruptor apagado por defecto en el código, y el despliegue la publica cerrada siempre**, con y sin `-VentanasCerradas` (D-3): se publica cerrada y se abre con `infra/27_ventana_volcado.ps1` para cada volcado. Sin encenderla, `POST /api/volcado/volcar` responde 503 `volcado_deshabilitado` sin leer ni la base ni el ERP; el ensayo no la mira. Es una variable **aparte** de `CIERRE_HABILITADO` y de `ARCHIVO_HABILITADO`: ninguna de las tres abre las otras |
| `VOLCADO_PARTES_POR_LLAMADA` | no | `N`, los partes de cada llamada a `partes-reclamacion`: un entero **de 1 a 50**, 5 por defecto en el código y en el despliegue. Fuera de rango, o si no es un entero, el ensayo, el volcado y el panel responden **503** `configuracion_de_volcado_invalida`; la aplicación arranca igual (`/health` no la mira). Se ajusta sin desplegar cuando se mida el primer volcado real |

El volcado usa además la configuración de Sigrid de la tabla «Las de Sigrid»
—sin `CIERRE_HABILITADO`— y la de PostgreSQL de la primera. Ninguna de las dos
nuevas tiene valor en el repositorio más allá de su defecto: `.env.example` y
`local.settings.json.example` las llevan con el mismo.

### Las de F-072: ninguna

F-072 no añade ninguna variable de entorno. La lectura de los tipos usa la
configuración de Sigrid de las lecturas del catálogo, sin mirar ninguna
ventana, y la columna nueva, la de PostgreSQL. El tipo por defecto, `0002`, es
del dominio (`TIPO_RECLAMACION_POR_DEFECTO`): cambiarlo es un cambio de
código.

### Las de F-065: ninguna

F-065 no añade ninguna variable de entorno. La cuarta lectura y la guarda del
ensayo usan la configuración de Sigrid de la tabla «Las de Sigrid», con
`SIGRID_TIP_RECLAMACION`, `SIGRID_TIMEOUT_S` y `SIGRID_REINTENTOS`, y ninguna
mira una ventana de escritura. La guarda no tiene interruptor.

## 5 · Qué le hacemos al servidor compartido, en números

Los tres límites que importan, y por qué nos importan:

**Disco.** El servidor tiene 32 GB compartidos, el almacenamiento **solo
crece, nunca decrece**, y el punto de restauración es del **servidor entero**:
no se puede volver atrás nuestra base sin arrastrar las ajenas. El 2026-08-09
el disco llegó al 93,4 % y el servidor quedó en solo-lectura diez minutos por
el build de otro proyecto. Ese precedente es el motivo de que ni los PDF ni el
JSON crudo entren en la base.

**Nuestro volumen esperado es minúsculo.** Una remesa real ronda los 22
partes; una fila de parte son unos cientos de bytes de texto más sus
confianzas. Con el ritmo previsto de Posventa, el crecimiento anual se cuenta
en megabytes, no en gigabytes. Si alguna vez deja de ser así, lo primero que
crecerá es `partes` y el primer sitio donde mirar es esta sección.

**Conexiones.** El servidor es pequeño y las conexiones las comparten cuatro
proyectos. Una Function App que escale a N instancias podría comérselas, así
que el techo de conexiones está bajo por defecto y las sesiones llevan los
tres timeouts de §4. Nada nuestro debería quedar colgado en
`pg_stat_activity`.

**CPU y memoria.** No ejecutamos analítica ni `VACUUM FULL` ni cargas masivas:
son inserciones y actualizaciones de una fila, con índices por número de
incidencia, código de obra y remesa.

## 6 · Qué se rompe si alguien toca algo

| Si alguien... | Nos pasa esto | Aviso |
|---|---|---|
| Cambia parámetros del servidor, autenticación o almacenamiento | Nos afecta igual que a `albaranes` y `partes`; es un cambio de los cuatro, no de uno | Avisar a los cuatro proyectos |
| Llena el disco desde otro proyecto | El servidor pasa a solo-lectura y **dejamos de poder guardar partes**: la validación humana se queda sin cola nueva | Ya pasó el 2026-08-09 |
| Borra o renombra la base `postventa` o su esquema | El servicio no arranca la parte de persistencia | Nadie más debería tocarla: es nuestra |
| Restaura el servidor a un punto anterior | Perdemos las filas posteriores a ese punto, sin manera de aislarlo | Coordinar antes: el PITR es del servidor entero |
| Toca el esquema `public` | A nosotros, nada: no tenemos ni una tabla ahí, y un test contra base efímera lo comprueba | — |
| Quita `UPDATE` o `INSERT` de `ALLOWED_WRITE_PREFIXES` en `sigrid-api` | **Dejamos de poder cerrar incidencias.** El endpoint responde 502 y la incidencia se queda abierta con el parte ya archivado | Es del dueño de `sigrid-api`; avisar antes |
| Saca la base de negocio de `ALLOWED_WRITE_DATABASES` | Lo mismo, y además cortaría cualquier escritura del ecosistema | Es del dueño de `sigrid-api`; avisar antes |
| Apaga `SIGRID_DOCUMENT_WRITE_ENABLED` en `sigrid-api`, o deja vacía `SIGRID_DOCUMENT_WRITE_DATABASE` | **Dejamos de poder adjuntar el parte**, y por tanto de poder cerrar: `/api/adjuntar` responde **503** nombrando la precondición, y `/api/cerrar` responde 409 porque el gráfico no consta. **El ERP queda intacto** | Es del dueño de `sigrid-api`; avisar antes |
| Quita `708` de `SIGRID_DOCUMENT_ALLOWED_CONTIP` o `35` de `SIGRID_DOCUMENT_ALLOWED_GRATIPIDE` | Lo mismo, con **409** en vez de 503: la pasarela rechaza la petición y no escribe nada | Es del dueño de `sigrid-api`; avisar antes |
| Baja `SIGRID_DOCUMENT_MAX_BYTES` por debajo del tamaño de un parte | Los partes grandes dejan de poder adjuntarse, con **409** y sin escribir nada. Nuestro `GRAFICO_MAX_BYTES` no protege de esto: es un tope propio y más bajo, no el suyo | Es del dueño de `sigrid-api`; avisar antes |
| Rota la clave de función de `sigrid-api` sin actualizar nuestro Key Vault | 502 en cada cierre, en cada gráfico y en cada dry-run | Coordinar la rotación |
| Cambia el catálogo de estados `conest` del tipo de posventa | Si el código `CER` deja de existir o se duplica, **abortamos sin escribir nada** y lo decimos. No cerramos con un estado supuesto | Es del ERP; se detecta solo |
| Baja el techo de filas de `sql/read` en `sigrid-api` por debajo de 1.000 (**F-013**, desde el corte) | Con `posventa`, una lista de unidades cortada por debajo de lo que pedimos es **503** y no se archiva: cortada, escondería la segunda obra con el mismo número | Es del dueño de `sigrid-api`; avisar antes |
| Baja ese mismo techo (**F-036**) | La plantilla, la importación y las propuestas de oficios de una obra cuyo catálogo venga cortado responden **503**; con el techo en 1.000 y una obra que lo alcance, **409** `catalogo_sin_verificar`. No se genera ni se valida nada contra un catálogo incompleto | Es del dueño de `sigrid-api`; avisar antes |
| La pasarela `sigrid-api` cae o no responde (**F-036**) | **503** en la plantilla, en la importación de un fichero nuevo y en las propuestas y decisiones de oficios; la bandeja se sigue leyendo, porque solo lee nuestra base | — |
| Alguien renombra, da de baja o quita de una obra un oficio en Sigrid (**F-036**) | Las plantillas ya descargadas de esa obra ofrecen un valor que ya no existe: las filas que lo usan **vuelven con error** en el Excel de errores —la comparación es exacta— y lo demás entra. Se descarga la plantilla de nuevo | Es de Sigrid; se ve al importar |
| Baja la memoria de la instancia de la Function App (**F-036**). Hoy es de **2.048 MB**, el valor por defecto de Flex Consumption: `infra/desplegar_backend.ps1` no pasa `--instance-memory` | **La importación deja de caber.** El Excel subido se lee en un proceso hijo que puede gastar hasta **1 GiB**, más el *worker* de Python y el *host*. Un Excel fabricado para costar podría agotar la memoria de la instancia —que sirve también el circuito de partes— en vez de acabar en un 400 | No bajarla sin volver a medir (decisión D-31 de F-036; se comprueba en el despliegue) |
| Sube la concurrencia HTTP por instancia o `FUNCTIONS_WORKER_PROCESS_COUNT` (**F-036**) | Lo mismo: el tope de **una lectura aislada a la vez** es **por proceso**, así que varios procesos, o varias peticiones de importación a la vez en una instancia, pueden tener cada uno su hijo de 1 GiB y no caben en 2.048 MB | No subirlos sin rehacer las cuentas de `specs/F-036-importar-excel/design.md` §5.2 |
| Dos importaciones a la vez en el mismo proceso (**F-036**) | La segunda espera hasta 5 s y, si no queda libre, **503** «otra importación en curso; reintenta», sin escribir nada | Es lo esperado: se reintenta |
| Despliega el backend en una plataforma sin `setrlimit` (que no sea Linux) con `ENTORNO` en `dev` o `pro` (**F-036**) | La importación responde **503** y no lee nada: en el entorno desplegado no se lee nunca un Excel sin el tope de memoria. La plantilla, la bandeja y los oficios siguen funcionando | Azure Functions en Linux lo tiene; se ve en el log (`tope_memoria_aplicado`) |
| La pasarela `sigrid-api` cae, no responde o baja el techo de `sql/read` (**F-056**) | El listado para revisar y las acciones **editar** y **aprobar** responden **503** (o **409** `catalogo_sin_verificar` al techo) y no escriben nada; **descartar**, **recuperar** y el historial siguen funcionando, porque solo usan nuestra base | Es del dueño de `sigrid-api`; avisar antes |
| La pasarela `sigrid-api` o la base fallan al normalizar tras una importación (**F-060**) | **Nada visible**: la importación ya está guardada y responde exactamente igual; la normalización no se hace y queda un aviso en el log con la obra y el **tipo** del error. Lo que no se normalizó sigue saliendo como `ubicacion_fuera_de_lista` y lo recoge la siguiente importación o `POST /api/revision/normalizar`, que con la pasarela o la base caídas responde **503** sin escribir nada | Es de mejor esfuerzo; se ve en el log |
| Alguien cambia en Sigrid las ubicaciones de una tipología, o la tipología de una unidad (**F-056**) | Una incidencia ya aprobada **sigue aprobada** —y candidata al volcado— con la ubicación de aquel día, aunque el listado le enseñe ya `ubicacion_fuera_de_lista`; para sacarla de las candidatas basta editarla. Las demás se validan contra la lista nueva. La comparación es exacta: corregir una errata en Sigrid también cuenta como cambio | Es de Sigrid; se ve al revisar |
| Baja `MAX_ALLOWED_ROWS` de `sql/read` en `sigrid-api` por debajo de 500.000 (**F-065**) | La pasarela **rechaza** con 400 todo `max_rows` mayor que su tope, y pedimos siempre 500.000: `GET /api/revision/sigrid` responde **503**, y el ensayo, **503** `sigrid_no_disponible`, en **todas las obras**, tengan las reclamaciones que tengan, y **no se ensaya**. El 1.000 por defecto del código de la pasarela nos deja igual | Es del dueño de `sigrid-api`; avisar antes |
| La pasarela `sigrid-api` cae o no responde (**F-065**) | **503** en `GET /api/revision/sigrid` y **503** `sigrid_no_disponible` en el ensayo: **no se ensaya**, y por tanto no se vuelca. Como en la fila de F-056, el listado de revisión, editar y aprobar también responden 503. Siguen el panel, descartar, recuperar y el historial, que solo miran la base | Es lo esperado: sin Sigrid no se registra nada |
| La pasarela `sigrid-api` cae o no responde, o la lectura de `dbo.auxtrcp` llega al techo (**F-072**) | Como en las filas de F-036 y F-056: **503** (o **409** `catalogo_sin_verificar` al techo) en la plantilla, en la importación de un fichero nuevo, en el listado de revisión y al editar o aprobar, sin escribir nada; descartar, recuperar, el historial y la bandeja siguen | Es del dueño de `sigrid-api`; avisar antes |
| Alguien da de baja en Sigrid un tipo de reclamación (`auxtrcp.fecbaj`), o el `0002` (**F-072**) | Deja de ofrecerse en la plantilla y en la revisión; las incidencias que lo tienen guardado muestran `tipo_fuera_de_sigrid` y no se pueden aprobar hasta cambiarlo. Una ya aprobada lo manda igual, y la pasarela la rechaza con `tipo_no_valido` en el ensayo, sin escribir nada. Si se da de baja el `0002`, todo lo que va en blanco se rechaza así | Es de Sigrid; avisar a Posventa antes |

Y al revés, lo que **nosotros** podemos romperles: nada, mientras se cumplan
las reglas de §2. La única superficie compartida real es el **disco** y el
**cupo de conexiones**, y las dos están acotadas a propósito.

## 7 · Datos personales

La base guarda **datos personales de clientes**: DNI y observaciones
manuscritas del parte, además de la promoción y la unidad, que localizan una
vivienda. También el identificador opaco de Entra (`oid`) del empleado que
sube la remesa, confirma un cierre o **aprueba un parte que la validación había
rechazado** (F-026) —desde **F-028**, el de quien **cambia el estado** de un
parte, lo apruebe o lo rechace, en `postventa.historico_estado`—; nunca su
correo ni su nombre.

Ese último `oid` se guarda por una razón distinta de las otras dos y conviene
que se sepa: no es traza de un proceso, es **la firma de una decisión** que
contradice a la validación automática. Quien audite un archivo o un cierre
tiene derecho a saber si lo abrió el veredicto o lo abrió una persona, y
cuándo. Para eso basta un identificador opaco: **para saber que alguien
decidió no hace falta saber quién es**, y por eso ahí no entra ni el correo, ni
el nombre, ni el login del ERP.

> **Enmienda del 2026-10-08 (F-056) · el correo de quien revisa.** El primer
> párrafo de esta sección —del empleado, el `oid` y «nunca su correo ni su
> nombre»— y el anterior siguen siendo verdad para todas las tablas que
> había y para toda tabla que no sea esta: desde F-056, por **decisión del
> humano del 2026-10-06**,
> `postventa.revisiones_bandeja` guarda además, en la columna
> `revisado_correo`, el **correo corporativo** de quien edita, descarta,
> aprueba o recupera una incidencia de la bandeja, para que la página de
> revisión (F-038) enseñe quién hizo cada cosa.
>
> - **Qué es.** El correo de un **empleado interno** del grupo
>   `posventa-usuarios`, no un dato del cliente ni de la propiedad. Lo manda el
>   front, que lo saca de `/.auth/me` como el `oid`: es una **traza de quién
>   dice ser**, no una identidad verificada. Se guarda recortado y tal cual.
> - **Dónde.** En **una sola columna de una sola tabla**: `revisado_correo`
>   de `postventa.revisiones_bandeja`, al lado de `revisado_por`, que es el
>   `oid`. **Ninguna otra tabla** del esquema gana una columna de correo, y
>   las reglas de las demás no cambian.
> - **Quién lo ve.** Lo devuelven **tres respuestas**, y ninguna más, todas
>   detrás de la sesión del grupo: `GET /api/revision` (el de la última
>   revisión de cada incidencia), `GET /api/revision/historial` (el de cada
>   revisión) y la respuesta 200 de `POST /api/revision/acciones`, que lleva el
>   de **quien acaba de actuar** —el mismo que mandó en la petición—. **Ningún
>   error** lo lleva (400, 404, 409 ni 503).
> - **Lo que no se hace con él.** **No va a ningún log** ni a ningún mensaje
>   de error, y **el `oid` no sale en ninguna respuesta**, tampoco en esas
>   tres. No se publica en el datamart (**F-048**) sin otra decisión expresa.
> - **El motivo de un descarte** es texto libre de quien revisa, con tope de
>   500 caracteres: como el de `historico_estado`, no va a ningún log y **solo
>   sale en el historial**.
> - **El texto libre de la propiedad** (§7, «desde F-036») gana sitios: cada
>   revisión guarda la foto completa de los valores —descripción, detalle y
>   nombres de unidad y de proveedor, editados o no—, y además de
>   `GET /api/bandeja` lo devuelven `GET /api/revision`, por páginas, y la 200
>   de la acción. Ninguno de esos textos va a un log: los de F-056 llevan solo
>   la obra, el `incidencia_id`, la acción, el resultado y recuentos.

> **Enmienda del 2026-10-13 (F-060) · la identidad del sistema.** Desde F-060,
> `postventa.revisiones_bandeja` tiene también filas que **no** escribe una
> persona: las de la normalización de ubicaciones (§2), con el literal
> `sistema:normalizar_ubicacion` en `revisado_por` y en `revisado_correo`.
>
> - **Qué es.** El nombre de **una regla** del servicio, siempre el mismo:
>   **no es un dato personal**, **no es un oid** de Entra ni el correo de
>   nadie. No amplía lo que esta sección guarda de las personas.
> - **La marca es el correo.** Quien tenga que distinguir una revisión del
>   sistema de una humana —la página de **F-038**, el datamart de **F-048**,
>   quien audite— mira `revisado_correo = 'sistema:normalizar_ubicacion'`. Es
>   fiable porque **ninguna persona puede enviar ese correo**: la ruta de las
>   acciones exige uno con `@`, y ese literal no lo lleva. En cambio **el oid
>   no sirve de marca**: la ruta de las acciones admite cualquier `oid` de 1 a
>   128 caracteres, también ese literal, así que una fila con ese `oid` y un
>   correo de persona es **de una persona**.
> - **Dónde sale.** En las mismas respuestas que el correo de quien revisa:
>   `revisado_por` del listado y `correo` del historial; la 200 de las
>   acciones nunca lo lleva, porque esa revisión la escribe una persona. Ni la
>   ruta de la normalización ni la importación lo devuelven.
> - **Los logs de F-060** llevan solo la obra, los recuentos, `ensayo`, los
>   segundos y nombres de tramo: ni textos de ubicación, ni `oid`, ni correo,
>   ni el `incidencia_id`.

> **Enmienda del 2026-10-17 (F-059) · el correo de quien vuelca, y la cuarta
> superficie.** La enmienda de F-056 dice que «**ninguna otra tabla** del
> esquema gana una columna de correo»: desde F-059, por la decisión **D-8**
> del humano, la gana una más, `volcados_sigrid.actor_correo`, el **correo
> corporativo** de quien ensaya o vuelca, al lado de `actor_oid`, su `oid`
> opaco. Son ya dos columnas en dos tablas, y ninguna más.
>
> - **Qué es.** Lo mismo que `revisado_correo`: el correo de un **empleado
>   interno** del grupo `posventa-usuarios`, sacado de `/.auth/me` en el
>   front; una traza de quién dice ser. `actor_oid` **no se lee nunca**: la
>   lectura del ensayo lo compara dentro del SQL y solo devuelve si coincide.
> - **Quién lo ve.** Solo la revisión: el objeto `volcado` de cada incidencia
>   en `GET /api/revision` y en la 200 de `POST /api/revision/acciones` (F-2
>   (a)) lleva en `volcado_por` el correo de quien la volcó. Las tres rutas del
>   volcado no lo devuelven, **el oid no sale en ninguna respuesta** y **ningún
>   error** lleva ni el uno ni el otro.
> - **Lo que no se hace con él.** No va a **ningún log** —los del volcado
>   llevan solo la obra, el `llamada_id`, el modo, recuentos, la duración y,
>   por parte, la referencia, el estado, el código del motivo y el
>   `sigrid_cod`—, ni el login de Sigrid tampoco. No se publica en el datamart
>   (**F-048**) sin otra decisión expresa.
> - **Lo que se descarta.** Las `filas` del preview de la pasarela, que llevan
>   los identificadores del propietario y de quien reclama, no se guardan, no
>   se devuelven y no se registran; del motivo de un parte rechazado se guarda
>   y se devuelve solo el **código**, nunca el `motivo.mensaje` que compone la
>   pasarela. El servicio **no manda** propietario ni persona: los copia la
>   pasarela de la UPV.

> **Enmienda del 2026-10-30 (F-065) · los datos de cliente de las reclamaciones
> de Sigrid.** `GET /api/revision/sigrid` sirve a la página datos personales de
> clientes: los nombres del propietario, de la persona que reclama y de la de
> contacto, sus teléfonos y correos, y los textos libres de la reclamación.
>
> - **Dónde se enseñan.** Solo en la respuesta de esa ruta, detrás de la sesión
>   del grupo de Posventa, y con `Cache-Control: no-store`, también en los
>   errores, para que ningún navegador ni proxy la guarde.
> - **Dónde no van.** **No se guardan**: ni en nuestra base ni en ningún fichero
>   del servicio; se leen de Sigrid en cada petición. No van a **ningún log** ni
>   a ninguna traza —la línea `F-065 sigrid de la bandeja` lleva la obra, el
>   resultado, recuentos, bytes y segundos, y **ningún** código de reclamación—,
>   ni a ningún mensaje de error, ni al repositorio: los tests usan datos
>   inventados y la medición del script 29 solo da recuentos. Tampoco se copian
>   a las notas de la verificación manual.
> - **Lo que no se lee nunca.** `per.dni`, las credenciales de i-Sigrid
>   (`per.esiglog`, `per.esigpas`, `per.clamai`), las direcciones y las
>   observaciones de la persona, ni ningún `ide`. La lista de campos es cerrada
>   (§1) y ampliarla es una decisión del humano.
> - **La guarda del ensayo no lee la ficha**: ni nombres, ni teléfonos, ni
>   correos. Sí lee dos textos libres de la reclamación, `con.res` y
>   `rcp.resubi`, porque el cruce los compara. Se quedan en la **memoria de la
>   petición**: no salen en la respuesta del ensayo ni en su log, que tampoco
>   lleva ningún código de reclamación.

Consecuencias para quien administre el servidor:

- El DNI vive en **una sola columna de una sola tabla**, nunca duplicado en
  otra ni en un blob; quien lo necesite hace `JOIN`.
- **Nunca** se escribe en logs, ni completo ni parcial.
- **Nunca** entra en el repositorio: los ejemplos de tests y specs son
  inventados y hay un test que barre el árbol buscando patrones de DNI y NIE.
- Una copia de la base, un volcado o una captura de pantalla del contenido de
  `partes` es un fichero con datos personales y se trata como tal.
- Desde **F-028** hay una **segunda superficie de texto libre**, y conviene
  saberlo: el `motivo` con el que una persona rechaza —o aprueba— un parte, en
  `postventa.historico_estado`. Lo escribe quien revisa, puede llevar dentro el
  nombre de un cliente, y por eso **no sale en ningún log ni en ninguna
  respuesta HTTP**: quien audite lo lee en la base.
- Desde **F-036** hay una **tercera superficie**, y es la más grande: el
  **texto libre de la propiedad**. En `postventa.bandeja_incidencias`, la
  `descripcion` y el `detalle` de cada incidencia los escribe quien rellena la
  plantilla —la propiedad o su administrador— y pueden llevar un nombre, un
  teléfono o el piso de una persona; y `proveedor_nombre` es el nombre del
  proveedor tal como está en Sigrid, que para un **autónomo** es el nombre de
  una persona. Nada de eso **sale en ningún log** —los de F-036 llevan solo el
  código de obra, recuentos, el identificador de la importación y códigos de
  motivo—, y solo lo devuelve `GET /api/bandeja`, detrás de la sesión del
  grupo de Posventa, con un tope duro de 500 filas por llamada.
- También desde **F-036**: el `nombre_fichero` del Excel importado
  (`postventa.importaciones`, puede llevar el nombre de quien lo mandó) se
  guarda y **no sale en ningún log**; el `oid` opaco de quien importa
  (`importado_por`) y de quien decide que dos oficios son el mismo
  (`decidido_por`, en `postventa.decisiones_equivalencia`) se guarda como el
  de las demás tablas, sin correo ni nombre, y `GET /api/bandeja` **no**
  devuelve `importado_por`. Ni el `.xlsx` ni el Excel de errores se guardan en
  ningún sitio.
- Desde **F-059** hay una **cuarta superficie**, y es la que sale de la casa:
  **lo que este servicio escribe en el ERP** de producción sale de la bandeja y
  del texto de la propiedad —la descripción, el detalle y la ubicación de cada
  incidencia aprobada van a `con.res`, `rcp.tex` y `rcp.resubi` del parte, y el
  código del proveedor, que para un autónomo identifica a una persona, a su
  interviniente—. En nuestra base no se guarda ninguno de esos textos por
  volcarlos (`volcados_sigrid` lleva códigos y la referencia), no van a ningún
  log, y solo los devuelve el `envio` de la respuesta del ensayo, detrás de la
  sesión del grupo.

- Desde **F-065** hay una **quinta superficie**, y esta **no se guarda**: los
  datos de cliente de las reclamaciones de Sigrid, que solo pasan por la
  memoria de la petición y por la respuesta de `GET /api/revision/sigrid`
  (enmienda de arriba).
- Desde **F-064**, esos mismos datos de cliente se **enseñan** en
  `bandeja.html` (el panel de Sigrid: los filtros por persona, teléfono y
  correo, y la `ficha` de cada reclamación, con el aviso «Datos personales: no
  los copies fuera de Sigrid»). Solo viven en la **memoria** de la página: no
  van a la consola, ni al almacenamiento del navegador, ni a la URL, ni a
  `innerHTML`, y el panel de volcado de F-040 sigue sin guardarlos.

El detalle columna a columna está en `specs/F-005-persistencia/design.md` §6
y, para las tablas de F-036, en `specs/F-036-importar-excel/design.md` §6.1.

## 8 · Qué exponemos nosotros

**Rellenada por F-010**, que es la feature que despliega el servicio. Hasta
entonces esta sección decía «hoy, nada»: el servicio solo corría en el puesto
de quien lo desarrollaba.

### Una aplicación de usuario, no una API para terceros

Lo que se expone es una **aplicación web para personas del grupo de Posventa**,
no un servicio que otro proyecto deba llamar. Ningún proyecto del ecosistema
consume esto, y nadie debería empezar a hacerlo sin hablarlo antes: el
contrato de los endpoints es interno y cambia con las features.

| Qué | Nombre del recurso | Quién entra |
|---|---|---|
| Front del piloto | `swa-postventa-ruesma` | Miembros del grupo `posventa-usuarios`, autenticados en Entra |
| Backend | `func-postventa-dev` | Solo a través del front: es el **backend enlazado** de la Static Web App |
| Tarjeta de acceso | `front-portal` (otro repositorio) | La misma restricción de grupo |

Los nombres de host **no se escriben aquí**, como ninguno del resto del
documento.

### Los endpoints, y qué hace cada uno

| Endpoint | Efecto |
|---|---|
| `GET /api/health` | Dice si el servicio vive. Sin datos y sin autenticación: lo usan el despliegue y el propio front |
| `POST /api/split` | Trocea una remesa. Sin efecto externo |
| `POST /api/extraer` | Llama al proveedor de IA. Gasta cuota |
| `POST /api/firma` | Llama al proveedor de IA. Gasta cuota |
| `POST /api/validar` | Solo reglas. Sin IA y sin efecto externo |
| `POST /api/remesa` | **Escribe** en `postventa.remesas` (esquema propio). Devuelve el `remesa_id` que hay que reenviar después |
| `POST /api/parte` | **Escribe** en `postventa.partes` y `postventa.validaciones`. Recalcula el veredicto con las reglas del dominio: nunca acepta el que venga en el cuerpo |
| `POST /api/estado` | **Escribe** en `postventa.historico_estado` (esquema propio): registra que **una persona** mueve un parte a `aprobado` o a `rechazado`, con su `oid`, el motivo —obligatorio al rechazar— y una huella del veredicto sobre el que decide. **No toca ningún sistema ajeno, y en Sigrid no consta**. Guarda además el parte y recalcula el veredicto: nunca acepta el que venga en el cuerpo. Es lo que decide si un parte entra después en el circuito de archivo y cierre —solo entra el que está `aprobado`—, y las tres puertas del backend lo comprueban una a una. Responde **409** si el parte ya está `cerrado`, que es un estado terminal porque lo escribió el ERP (F-028) |
| `GET /api/cola` | **Lee** la cola de validación humana. Único endpoint que devuelve **dato personal acumulado** sin que el llamante aporte el PDF: tope duro de 500 entradas por llamada |
| `POST /api/archivar` | **Escribe** en la biblioteca de dev de SharePoint y deja traza en la base. Exige que el parte **ya conste guardado**: si no, responde 409 sin subir nada |
| `POST /api/adjuntar` | **ESCRIBE EN EL ERP DE PRODUCCIÓN**: adjunta el PDF del parte a la reclamación como gráfico, **tres filas en dos bases**, por el endpoint de dominio de la pasarela. Va **antes** del cierre. `multipart/form-data`, con el fichero. **Por omisión es un dry-run** que solo lee; con `commit` exige además confirmación explícita o auto-cierre guardado. Desde un puesto de trabajo responde 503 sin tocar el ERP. **Su reintento es seguro**: el endpoint de la pasarela es idempotente por contenido |
| `POST /api/cerrar` | **ESCRIBE EN EL ERP DE PRODUCCIÓN**: mueve `con.est` al estado de cierre y añade una fila a `dbo.log`, en un solo batch transaccional con tope de dos filas. **Exige que el parte conste adjuntado** (F-012): con `commit` y sin gráfico responde 409 sin tocar el ERP. **Por omisión es un dry-run** que solo lee; con `commit` exige además confirmación explícita o auto-cierre guardado. Desde un puesto de trabajo responde 503 sin tocar el ERP |
| `GET /api/plantilla` | **F-036** · la plantilla de incidencias de **una** obra (`?obra=`): un `.xlsx` con sus unidades, sus oficios y sus pares oficio · proveedor, leídos de Sigrid en ese momento (§1). **Desde F-071** (versión 2), también las ubicaciones de cada unidad, con el desplegable de `Ubicación` dependiente de la unidad de la fila; el oficio y el proveedor van por código y sin los grupos de equivalencia, y no lee PostgreSQL. **No escribe en ningún sitio**. **Desde F-072**, también los **tipos de reclamación** vigentes de `dbo.auxtrcp` (una cuarta `sql/read`, §1): el desplegable `Listado` los ofrece como `<res> (<cod>)` |
| `POST /api/importaciones` | **F-036** · importa a la bandeja un Excel rellenado con esa plantilla (`multipart/form-data`: el fichero y el `oid` de quien importa; hasta 2 MiB). Solo acepta la plantilla: cualquier otro fichero es 400 con su motivo, sin leer Sigrid ni escribir nada; desde F-071, también una plantilla de la versión 1 (400 `version_anterior`). Las filas buenas **escriben** en `postventa.importaciones` y `postventa.bandeja_incidencias` (esquema propio) y las malas vuelven en un **Excel de errores**, dentro de la respuesta, que no se guarda. El mismo fichero dos veces no importa nada la segunda. El Excel se lee en un **proceso hijo** con 30 s y 1 GiB: lo que se pasa es 400 `fichero_sospechoso`; **503** si hay otra importación en curso en el proceso o si el entorno desplegado no puede poner el tope de memoria (§6). **Nada en Sigrid**. **Desde F-072** lee además los tipos de reclamación (§1) y guarda en `tipo_reclamacion` el **código** elegido en `Listado`, o `0002` en blanco; una celda que no casa vuelve en el Excel de errores |
| `GET /api/bandeja` | **F-036** · **lee** las incidencias importadas de una obra, de solo lectura, con un **tope duro de 500** filas por llamada. Es el **segundo** endpoint que devuelve dato de fuera acumulado —texto libre de la propiedad y nombres de proveedor, §7—, con las mismas cautelas que `GET /api/cola`. **Desde F-072**, `listado` es el **tipo efectivo** (el código de `auxtrcp`, o `0002`), nunca `null`; sin leer Sigrid |
| `GET /api/catalogos/propuestas` | **F-036** · **lee** los oficios de una obra en Sigrid y las decisiones guardadas, y devuelve qué oficios parecen el mismo, qué grupos se aplican y cuáles no por contradicción. No escribe en ningún sitio |
| `POST /api/catalogos/decisiones` | **F-036** · **escribe** en `postventa.decisiones_equivalencia` (esquema propio, append-only) que **una persona** confirma que varios oficios de Sigrid son el mismo, o que dos no lo son. Exige `confirmado: true` como booleano, como `POST /api/estado`, y **solo el catálogo `oficio`**: cualquier otro es 400. Un código que no es de la obra es 409. **Sigrid no se corrige desde aquí** |
| `GET /api/revision` | **F-056** · **lee** la bandeja de una obra **para revisarla**, **paginada** (`?obra=&estado=&con_motivos=&tamano=&cursor=`: hasta 200 por página, 100 por omisión, y un cursor opaco): cada incidencia con sus valores importados y los vigentes, su estado, sus motivos de no aprobable contra el catálogo de Sigrid **de ese momento** y el **correo** de quien la revisó por última vez; el resumen cuenta la obra entera. Lee Sigrid por `sql/read` (§1) y **no escribe en ningún sitio**. Es el **tercer** endpoint que devuelve dato de fuera acumulado (§7): su cautela de volumen es la página, con un tope de 10.000 incidencias por obra (409 `bandeja_demasiado_grande`, sin truncar en silencio). **Desde F-072**, sin cambiar la forma: `catalogo.listados` son los tipos de reclamación vigentes de `dbo.auxtrcp` como `{codigo, etiqueta}` (antes, `primero` y `segundo` del YAML), y `valores.listado` e `importados.listado`, el **tipo efectivo** —el código guardado, o `0002`—, **nunca `null`**; un motivo más, `tipo_fuera_de_sigrid` |
| `GET /api/revision/historial` | **F-056** · **lee** el historial de revisiones de **una** incidencia (`?incidencia_id=`), de la más antigua a la más reciente: acción, instante, **correo** de quien actuó, campos cambiados y el motivo de un descarte. Solo la base: **no lee Sigrid** ni escribe |
| `POST /api/revision/normalizar` | **F-060** · pone en el **texto exacto** de Sigrid la ubicación de cada incidencia de la bandeja de **una** obra que solo difiere en mayúsculas de una de la tipología de su unidad, y **escribe** en `postventa.revisiones_bandeja` (esquema propio, **append-only**) una revisión `editar` **del sistema** (`sistema:normalizar_ubicacion`) por cada una. Exige `confirmado: true` como booleano y `ensayo` booleano, **sin valor por omisión**: con `ensayo: true` lee y cuenta pero **no escribe ninguna fila**. Responde **solo números** (los recuentos, `normalizadas` y `conflictos`): ni textos, ni identificadores, ni correos. Lee Sigrid por `sql/read` (§1); los errores, los de `GET /api/revision`. **Nada en Sigrid** |
| `POST /api/revision/acciones` | **F-056** · **escribe** en `postventa.revisiones_bandeja` (esquema propio, **append-only**) que **una persona** edita, descarta, aprueba o recupera una incidencia de la bandeja, con su `oid` y su correo. Exige `confirmado: true` como booleano y la `revision_previa` sobre la que decide: si otra persona actuó entre medias, 409 `revision_desactualizada`. Editar y aprobar **vuelven a leer** el catálogo de Sigrid por `sql/read`; aprobar con algún motivo es 409 `incidencia_no_aprobable`. **Nada en Sigrid**: lo aprobado se vuelca con **F-040**. **Desde F-072**, editar y aprobar leen también los tipos de reclamación (descartar y recuperar, no): `valores.listado` es un **código de `auxtrcp`** vigente (o el que ya tenía la incidencia), o `null`, que guarda `0002`; otro es 400 `valores_no_validos` en `listado`. Aprobar un tipo que ya no está vigente es 409 `incidencia_no_aprobable` con `tipo_fuera_de_sigrid` |
| `GET /api/volcado` | **F-059** · el **panel** del volcado de **una** obra (`?obra=`): las candidatas —`aprobada` y `en_duda`— en el orden de la revisión, cada una con su último resultado, los recuentos de aprobadas, en duda y volcadas, y `partes_por_llamada`. Solo la base: **no lee Sigrid** ni escribe. El mismo tope de 10.000 incidencias por obra (409 `bandeja_demasiado_grande`) |
| `POST /api/volcado/ensayo` | **F-059** · el **ensayo** de hasta `N` incidencias de una obra: `POST /api/sigrid/partes-reclamacion` con `commit: false`, que **lee y no escribe en el ERP**, y **escribe** un evento de ensayo por parte en `postventa.volcados_sigrid` (esquema propio, **append-only**). Devuelve por parte lo que se mandó y lo que dijo la pasarela, el `ensayo_id` y su caducidad (30 minutos), y las excluidas con su motivo. Resuelve el login de Sigrid de quien pide por `sql/read`. **No mira la ventana**. **Desde F-065**, antes del login **lee Sigrid una vez más** por `sql/read` (la guarda, §1): el cuerpo admite `conflictos_confirmados`, la respuesta gana el bloque `sigrid`, dos motivos de exclusión nuevos y tres errores nuevos. **Desde F-072**, el `tipo` de cada parte es el **tipo efectivo** de la incidencia, no siempre `0002` (§3 bis) |
| `POST /api/volcado/volcar` | **F-059** · **ESCRIBE EN EL ERP DE PRODUCCIÓN**: crea como **partes de reclamación** las incidencias que salieron `previsto` en un ensayo vigente de la misma persona, con `commit: true`, en **una** llamada sin reintento. Exige `confirmado: true` como booleano y la ventana **`VOLCADO_HABILITADO`** abierta: con ella cerrada, que es como se publica, 503 `volcado_deshabilitado` sin leer nada. Antes de llamar escribe los eventos `enviado` (escritura anticipada) y después el resultado de cada parte, con su código de Sigrid. Si no hay respuesta, 502 `volcado_sin_respuesta` con las incidencias en duda: **reintentar es seguro** (§3 bis) |

> **Enmienda del 2026-09-24 (F-013), para el día del corte.** La fila de
> `POST /api/archivar` dice, literal, que «**Escribe** en la biblioteca de dev
> de SharePoint». Desde el corte escribe en la **biblioteca de Posventa**
> —decisión del humano del 2026-09-18—, puede **crear carpetas** en ella (una
> línea en `avisos` por cada una), **lee Sigrid dos veces** por parte y tiene
> un 409 más, el del destino no resuelto (con `motivo` y `candidatas`), y un
> 503 más, el de Sigrid (§3, «Con F-013»). Lo que no cambia: el contrato del
> cuerpo, el nombre del fichero y que un parte que ya consta archivado no se
> vuelve a subir.

Los tres endpoints de F-019 **no dependen de `ARCHIVO_HABILITADO`**: escriben
en el esquema propio del proyecto, no en un sistema ajeno. Con la ventana de
escritura cerrada —que es como se despliega— se sube la remesa, se trocea, se
extrae, se valida, **se guarda** y se lee la cola; solo `POST /api/archivar`
responde 503.

**`POST /api/estado` tampoco mira ninguna de las dos ventanas**, y es
deliberado: decidir es registrar una decisión en nuestra base, no escribir
fuera. Con `ARCHIVO_HABILITADO` y `CIERRE_HABILITADO` apagados se puede mover
de estado un parte y no pasa nada más; lo que el estado `aprobado` abre son las
puertas de `POST /api/archivar`, `POST /api/adjuntar` y `POST /api/cerrar`, que
**siguen teniendo las suyas intactas**. Dicho al revés, para que un parte acabe
dentro del ERP hacen falta las dos cosas: que esté `aprobado` y que la ventana
de escritura esté abierta.

Y admite un caso que antes no se podía ni enunciar: un parte que la máquina dio
por **apto** y que una persona **rechaza** deja de archivarse, de adjuntarse y
de cerrarse. La ruta de aprobación contestaba 409 a cualquier parte apto —«no
hay nada que aprobar»—, así que la única forma de pararlo era no mirar.

**Los cinco endpoints de F-036 no dependen de `ARCHIVO_HABILITADO` ni de
`CIERRE_HABILITADO`**, por el mismo motivo que los de F-019: leen Sigrid por
`sql/read` y escriben solo en el esquema propio, y ninguna de las dos cosas
abre una ventana de escritura en un sistema ajeno. Con las dos ventanas
cerradas se descarga la plantilla, se importa, se lee la bandeja y se deciden
los oficios repetidos. Lo que exigen es `ENTORNO` en `dev` o `pro` para leer
Sigrid (§1) y la base configurada.

Y dos páginas más en el front, detrás de la misma sesión del grupo:
**`importar.html`** —la plantilla, la importación con su Excel de errores y la
bandeja de la obra, de solo lectura— y **`oficios.html`** —los oficios casi
duplicados de Sigrid: propuestas, grupos vigentes y la descarga de esos grupos
en JSON, solo con códigos, que usaba la migración retirada en F-071; desde
F-071 los grupos ya no se aplican a la plantilla—. Desde F-035 (2026-10-06) la raíz del front es el
**portal de posventa** (`/`), con todas las secciones del ciclo —las que no
funcionan, marcadas «En construcción»— y una barra y una tira de siete pasos
comunes; el circuito de partes vive en **`/partes.html`**, e importar y oficios
son páginas del portal. Toda la navegación es en la misma pestaña; el circuito
pide confirmación antes de salir con una remesa a medias.

**Desde F-038** (publicada el 2026-10-21, verificada en producción el 2026-11-09 y `done` el 2026-11-11),
una tercera página, **`bandeja.html`**, detrás de la misma sesión del grupo:
la **revisión de la bandeja** de una obra —**editar**, **descartar**,
**recuperar** y **aprobar** cada incidencia, con constancia de quién (su
correo) y cuándo—; las **volcadas** a Sigrid y las que están **en duda** solo
se ven, con su línea de volcado y sin ningún botón. Es la página real de la
sección «Bandeja de revisión» del portal, y la enlaza el bloque de la bandeja
de `importar.html` («Revisar esta obra en la bandeja de revisión», a
`bandeja.html?obra=<obra>`, en la misma pestaña; esa bandeja sigue siendo de
solo lectura). **No añade nada a lo que exponemos ni a lo que consumimos**:
solo llama a las tres rutas de F-056 ya documentadas abajo
(`GET /api/revision`, `GET /api/revision/historial` y
`POST /api/revision/acciones`) y a `/.auth/me`; ni rutas nuevas, ni variables
de entorno, ni tablas, ni lecturas de Sigrid, ni SharePoint, y no ofrece
`POST /api/revision/normalizar` (F-060). El correo y el `oid` no se escriben
en la consola ni en el almacenamiento del navegador. Diseño:
`specs/F-038-bandeja-revision/`; el detalle, en
`services/postventa-front/README.md`.

**Desde F-064** (2026-11-26; se publica con su Bloque B4, solo el front),
`bandeja.html` enseña también **las reclamaciones que la obra ya tiene en
Sigrid** y los conflictos con lo importado: un panel de solo lectura
(`js/sigrid_bandeja.js`) que, al cargar la obra, pide `GET /api/revision/sigrid`
(**F-065**, ya documentada abajo) a la vez que la bandeja, una vez y sin
reintento —«Volver a mirar Sigrid» es el reintento—, con la misma función de
`js/api.js` que «Registrar» de F-040. Filtra en memoria (estado, fechas,
unidad, oficio, tipo, persona, teléfono, correo y texto), despliega la `ficha`
de cada reclamación sin pedir nada y, antes de aprobar una incidencia que
choca, pide un segundo clic; la acción que manda es la de siempre. **No añade
nada a lo que exponemos ni a lo que consumimos**: ninguna ruta, ni variable de
entorno, ni tabla, ni lectura nueva de `sigrid-api`, ni escritura. Diseño:
`specs/F-064-bandeja-con-sigrid/`.

**Desde F-053** (2026-10-06), dos campos más en dos respuestas, los dos
**aditivos**: el portal (F-035) los consume de forma tolerante y no se quita
ni se cambia nada de lo que ya había. `POST /api/importaciones` devuelve
`importado_at_utc`, el instante de la importación en UTC con una sola forma,
`AAAA-MM-DDTHH:MM:SS.ffffff+00:00` (siempre con microsegundos y `+00:00`), o
`null` si no se sabe su zona; con `ya_importado: true` es el de la importación
**original**, no el de la subida repetida. `GET /api/catalogos/propuestas`
devuelve `oficio.distintos`, una lista de `{codigo_a, codigo_b}`: los pares de
oficios **de la obra** cuya **última decisión** es `distinto`, con los códigos
como texto y con sus ceros (`0033`, no `33`), `codigo_a < codigo_b` y
ordenados. La respuesta de `POST /api/catalogos/decisiones` no lo lleva: el
front recarga las propuestas después de decidir. Los códigos de oficio de
Sigrid son dígitos, y el front identifica cada par con `a-b`: un código con
guion podría chocar; no se filtra, consta aquí
(`specs/F-053-datos-para-el-portal/`).

**Los tres endpoints de F-056 no dependen de `ARCHIVO_HABILITADO` ni de
`CIERRE_HABILITADO`**, por el mismo motivo que los de F-036: leen Sigrid por
`sql/read` y escriben solo en el esquema propio. Lo que exigen es `ENTORNO` en
`dev` o `pro` para leer Sigrid (§1) y la base configurada. Desde **F-056**
(2026-10-08; implementada en su rama y **sin desplegar**) la bandeja de F-036
**se revisa** —el backend; la página es **F-038**—:

- **La paginación.** `GET /api/revision` lee **todas** las incidencias de la
  obra —hasta 10.000; con más, 409 `bandeja_demasiado_grande` con el recuento,
  nunca una lista recortada en silencio—, las filtra en el servidor por
  `estado` (`activas` por omisión, `todas` o uno de los cuatro) y por
  `con_motivos`, y devuelve una página de `tamano` filas (100 por omisión, 200
  como mucho) en un orden total y estable, con `siguiente`: un cursor opaco que
  se reenvía tal cual en `cursor` para pedir la página siguiente, y `null` en
  la última. El `resumen` cuenta siempre la obra **entera**, sin filtros: por
  estado, con motivos y por motivo. Cada página vuelve a leer Sigrid.
- **La concurrencia.** Cada acción lleva la `revision_previa` sobre la que
  decide; si otra persona actuó entre medias, 409 `revision_desactualizada` sin
  escribir, y la comprobación y la escritura van en la misma transacción.
- **Lo que hereda F-040.** Las **candidatas al volcado** de una obra son las
  incidencias cuya última acción es `aprobar`, con los valores aprobados, su
  huella `sha256` y el instante, y ninguna otra; aprobar exige unidad de la
  obra, ubicación de la tipología de su unidad, oficio elegido de `obrofc` y,
  si hay proveedor, un par de `obrofc`, todo contra Sigrid **en ese momento**.
  No tienen ruta HTTP: son el punto de entrada del volcado (**F-059** en el
  backend y el panel de **F-040**), que es quien escribe en el ERP. El detalle, en `specs/F-056-revision-bandeja-backend/`.

**Desde F-060** (2026-10-13; **desplegada** el 2026-10-13 y verificada en el
entorno el 2026-10-14) las
ubicaciones de la bandeja que solo difieren en mayúsculas de las de Sigrid se
**normalizan** con revisiones del sistema (§2, §7), y las respuestas de F-056
y de la importación siguen con **las mismas claves**:

- **A demanda.** `POST /api/revision/normalizar` con
  `{"obra": "9901", "confirmado": true, "ensayo": true}` —primero el ensayo,
  se miran los números, y luego `ensayo: false`—. Responde 200 con `obra`,
  `ensayo`, `examinadas`, `no_exactas`, `normalizables`, `ambiguas`,
  `sin_coincidencia`, `no_editables`, `normalizadas` y `conflictos`; 400 si el
  cuerpo no es exactamente ese, antes de construir nada; y 404, 409 o 503 como
  `GET /api/revision`, sin escribir nada.
- **Tras cada importación que registra filas**, la importación normaliza la
  obra entera con el catálogo que ya leyó, después del Excel de errores. Es de
  **mejor esfuerzo**: **la respuesta de POST /api/importaciones no cambia**,
  normalice o no; si la normalización falla, por lo que sea, queda un aviso en
  el log con la obra y el tipo del error, y nada más.
- **La traza del listado.** Cada `GET /api/revision` deja además una línea
  `F-060 tiempos del listado` con la obra, el resultado (`200` o el tipo del
  error), el total, si es la primera petición del proceso y los segundos de
  cada tramo —la construcción de cada adaptador, cada lectura, la aplicación,
  el cálculo y la serialización—: solo números y nombres de tramo. Es para
  medir en producción por qué el listado tarda, antes de optimizarlo.

**POST /api/revision/normalizar tampoco depende de ninguna ventana**
(`ARCHIVO_HABILITADO`, `CIERRE_HABILITADO`): lee Sigrid por `sql/read` y
escribe solo en el esquema propio.

**Desde F-059** (2026-10-17; desplegada el 2026-10-17 con la ventana
`VOLCADO_HABILITADO` cerrada) lo aprobado en la revisión **se vuelca a Sigrid**
como partes de reclamación —el backend; la página que trocea, confirma y para
al primer fallo es **F-040**—, con tres rutas más (§3 bis). La ventana se abre
para cada volcado con `infra/27_ventana_volcado.ps1` y se cierra al terminar.

- **El orden de uso.** `GET /api/volcado?obra=` para ver las candidatas;
  `POST /api/volcado/ensayo` con `{obra, usuario_oid, usuario_correo,
  incidencias}` —de 1 a `N` identificadores distintos— para el ensayo; y, leído
  el ensayo, `POST /api/volcado/volcar` con `{obra, ensayo_id, usuario_oid,
  usuario_correo, confirmado: true, incidencias: [{incidencia_id,
  revision_id}]}`. Cualquier otra forma del cuerpo es 400 **antes de construir
  nada**, sin repetir el `oid` ni el correo en el mensaje.
- **Lo que cambia en las rutas de F-056.** `GET /api/revision` y la respuesta
  de `POST /api/revision/acciones` llevan en cada incidencia **el objeto
  `volcado`** —`null`, o `{estado, sigrid_cod, volcado_at_utc, volcado_por,
  motivo}`—, cuentan seis estados en el resumen y admiten `estado=volcada` y
  `estado=en_duda`; `activas` deja fuera las `volcada`. Desde una `volcada` o
  una `en_duda`, cualquier acción es 409 `accion_no_permitida`. Las claves que
  había **no cambian**: es una clave añadida.
- **Los errores**, siempre `{error, codigo}` y lo propio de cada uno: 409
  `ensayo_no_valido` (con `motivo`), `usuario_sigrid_no_mapeado`,
  `usuario_sigrid_inexistente` y `volcado_rechazado_por_la_pasarela` (con
  `codigo_pasarela`); 502 `ensayo_sin_respuesta` y `volcado_sin_respuesta`
  (con `en_duda`); 500 `volcado_sin_traza`; y 503 `volcado_deshabilitado`,
  `configuracion_sigrid_incompleta`, `configuracion_de_volcado_invalida` y
  `base_de_datos_no_disponible`. El contrato entero, en
  `specs/F-059-volcado-sigrid-backend/design.md` §11.

**Los tres endpoints de F-059 no dependen de `ARCHIVO_HABILITADO` ni de
`CIERRE_HABILITADO`**: el volcado tiene su propia ventana, **`VOLCADO_HABILITADO`**,
que se publica cerrada y que solo mira `POST /api/volcado/volcar`; el panel y
el ensayo funcionan con las tres cerradas. Lo que exigen el ensayo y el volcado
es `ENTORNO` en `dev` o `pro`, la configuración de Sigrid y la base.

Los veinticuatro quedan en nivel **anónimo**, y **es deliberado**: con un backend
enlazado, la Static Web App autentica al usuario y reenvía una cabecera de
identidad, no una credencial que la Function pueda exigir. Quien lo cambie
rompe el front. Y ese nivel es **irrelevante desde internet**: la plataforma
activa Easy Auth con el proveedor `azureStaticWebApps` en el backend enlazado,
así que solo se acepta lo que entra por el proxy, y el proxy exige sesión y
pertenencia al grupo. El razonamiento completo y las capas de protección que
sí sostienen el acceso están en la cabecera de
`services/postventa-api/function_app.py` y en `docs/DESPLIEGUE.md` §4 y §5 bis.

> **`GET /api/revision/sigrid` (F-065) · una ruta más.** Con ella **son
> veinticinco** en `function_app.py`, todas en el **mismo nivel anónimo** y por
> el mismo motivo; la tabla y la cuenta de arriba aún no la recogen. **Solo
> lee**: Sigrid una vez por `sql/read` y la base una vez, y no escribe en
> ningún sitio. `?obra=` es lo único que mira. 200 con `obra`, `leido_at_utc`,
> `criterio`, `reclamaciones`, `hallazgos`, `incidencias`, `resumen` y
> `volcado`, el recuento por veredicto de la guarda del ensayo (§1); **400**
> `peticion_invalida`; **409** `bandeja_demasiado_grande`,
> `reclamaciones_sin_verificar` u `obra_ambigua`; **503** sin Sigrid, sin su
> configuración, fuera de entorno o sin base. Todas con `Cache-Control:
> no-store`, porque lleva datos personales (§7). Deja una línea `F-065 sigrid
> de la bandeja`. Los conflictos **no bloquean** nada: se enseñan, y quien pone
> la regla es la guarda del ensayo. Las rutas de antes no cambian.

### Lo que deja de escribirse desde F-028 (2026-09-16)

Es lo que necesita saber quien audite, y el motivo de que esta sección cambie:

| Qué | Hasta el 2026-09-16 | Desde F-028 |
|---|---|---|
| El endpoint de la decisión humana | La ruta de aprobación, `/api/aprobar` | **Retirada**: ya no existe ninguna ruta con ese nombre, y llamarla da 404. La sustituye `POST /api/estado` |
| Dónde queda la decisión | Una fila por parte en `postventa.aprobaciones`, **sustituida** en cada decisión nueva | Una fila **más** por decisión en `postventa.historico_estado`, que no se pisa nunca |
| `postventa.aprobaciones` | Se escribía en cada aprobación y en cada revocación | **Congelada**: sigue declarada, sigue creándose y sigue consultable, pero **no se le escribe ni una fila más**. Sus filas vigentes se sembraron una vez en el histórico |
| Qué se puede contradecir de la máquina | Solo **aprobar** un parte no apto | **Aprobar** y **rechazar**, también un parte que la máquina había dado por apto |
| La marca de aprobación revocada | Una segunda escritura marcaba la fila al cambiar el veredicto | **No se escribe nada**: la caducidad se resuelve al **derivar** el estado, comparando la huella guardada con la del veredicto de ahora |

Para el ecosistema, **nada de esto cruza ninguna frontera**: no se consume
ningún recurso nuevo, no hay ninguna variable de entorno nueva, no se pide nada
al servidor compartido fuera del esquema propio y **en Sigrid no queda
constancia de la decisión**, exactamente igual que con F-026. Quien necesite
distinguir un cierre automático de uno que una persona autorizó a pesar del
veredicto cruza `postventa.historico_estado` con `postventa.cierres` por
`hash_parte`; para lo decidido **antes** del 2026-09-16,
`postventa.aprobaciones` sigue ahí y sigue siendo la fuente.

### Qué NO está desplegado, y hay que decirlo antes de enseñarlo

| Qué falta | Feature | Consecuencia visible |
|---|---|---|
| Que Posventa lo use de verdad | — | El circuito completo está probado, pero **solo lo ha recorrido el responsable del proyecto**. Posventa todavía no ha cerrado ninguna incidencia con esto |
| Rehidratar la sesión al recargar el navegador | **feature nueva**, decidida el 2026-08-26 (D4 de F-019) | Lo guardado **queda guardado** y la cola sobrevive, pero si el usuario recarga la página **pierde el trabajo en curso**: volver a pintarlo exige leer una remesa entera con sus partes, y eso es un método de lectura nuevo en el puerto de persistencia |
| Mudar el archivo a la biblioteca real de Posventa | F-013 | Los partes aterrizan en la biblioteca de **dev** del sitio de IT |
| Recortar los permisos de Graph | F-018 | La identidad de aplicación conserva permisos amplios (ver §3) |
| La entrada de incidencias por Excel | F-036 | **Desplegada** desde el 2026-10-02 (verificada en el entorno el 2026-10-05, T29): las rutas de la plantilla, la importación, la bandeja y los catálogos existen en el entorno desplegado. Lo importado **se queda en la bandeja**: se revisa y se edita en `bandeja.html` (**F-038**, en producción) y no crea ninguna incidencia en Sigrid hasta que se aprueba y se vuelca desde el panel de **F-040** (en producción) |
| Normalizar las ubicaciones | F-060 | **Desplegada** el 2026-10-13 y verificada en el entorno el 2026-10-14 (T26 y T27): la ruta `POST /api/revision/normalizar` existe, la importación normaliza tras registrar filas y el listado deja la línea de tiempos. Lo que aún no está es la velocidad del listado: tras la importación diferida del Bloque 7, la medición M2 (T35) da en caliente p50 5,00 s y máximo 13,21 s, por encima del objetivo (máximo < 10 s, p50 < 3 s); lo que falta, sobre todo las lecturas lentas de `sigrid-api`, va a **F-061** |
| La revisión de la bandeja | F-056 | **Desplegada** el 2026-10-09 y verificada en el entorno (T19): las rutas `/api/revision`, `/api/revision/historial` y `/api/revision/acciones` y la tabla `postventa.revisiones_bandeja` (la crea el DDL al arrancar) ya existen. Lo que aún no está: la página es **F-038** (`bandeja.html`, en producción); lo aprobado llega a Sigrid con el panel de volcado de **F-040** (en producción) |
| El volcado a Sigrid | F-059 | **Desplegada el 2026-10-17** (desde `dev` `81049bc`) y **verificada en producción el 2026-10-19** en la obra 0626 (T25 y T26): **un** parte de prueba, autorizado, creado con la ventana abierta y anulado después desde la UI de Sigrid (NO PROCEDE). Las rutas `/api/volcado`, `/api/volcado/ensayo` y `/api/volcado/volcar` y la tabla `postventa.volcados_sigrid` existen en el entorno desplegado. La ventana `VOLCADO_HABILITADO` queda **cerrada** (D-3; cada despliegue la cierra) y se abre para cada volcado con `infra/27_ventana_volcado.ps1`. Se vuelca desde el panel de **F-040** en `bandeja.html` (publicado el 2026-11-02; su primera escritura real, un parte de prueba en la 0626, el 2026-11-24, con la ventana abierta un minuto) |
| Las reclamaciones de Sigrid en la revisión | F-065 | **Desplegada el 2026-10-31** (desde `dev` `ed590bd`) y **verificada en solo lectura** (T-A11 a T-A17, `tasks.md` Bloque A7): la ruta `GET /api/revision/sigrid` y la guarda del ensayo existen en el entorno desplegado. Falta **T-A18**, un ensayo en la 0626 con la guarda, que espera la autorización expresa del humano. Sin ninguna tabla ni variable. La usa el panel de **F-040** («Registrar», en producción) y, desde **F-064** (2026-11-26), el panel de Sigrid de `bandeja.html` (`js/sigrid_bandeja.js`) al cargar cada obra; esa página se publica con el Bloque B4 de F-064 |
| El tipo de reclamación de Sigrid | F-072 | **Implementada en su rama y sin desplegar**: hasta su despliegue, la plantilla ofrece `primero` y `segundo` del YAML, la bandeja no tiene `tipo_reclamacion` y el volcado manda siempre `0002`. El despliegue aplica el primer `ALTER TABLE` (§2) |

> **Precisión del 2026-09-24 (F-013).** La fila de la mudanza sigue siendo
> cierta: F-013 está implementada en su rama y **no desplegada**. Deja de
> serlo el día del corte (`docs/DESPLIEGUE.md` §9), que decide y ejecuta el
> humano; desde entonces, lo nuevo se archiva en la biblioteca de Posventa y
> los 133 partes de IT se quedan donde están (§3).

### Lo que YA se ha ejecutado contra el ERP, y con qué evidencia

> **Corrige lo que este documento dijo hasta el 2026-09-15.** Sus dos primeras
> filas decían que el cierre y el gráfico estaban implementados pero que
> «todavía no se ha ejecutado ni un cierre real», y que la verificación se haría
> «sobre reclamaciones de la obra de prueba 404». **Las dos cosas dejaron de ser
> verdad el 2026-09-11**: el responsable decidió el 2026-09-10 probar sobre una
> **obra en uso**, la `0626`, con autorización expresa e incidencia por
> incidencia.

**Dos cierres reales**, los dos auditados por lectura y no de palabra:

| Cuándo | Incidencia | Qué se probó | Fila de `dbo.log` |
|---|---|---|---|
| 2026-09-11 | `RS26.09/0150` | F-012 y F-009: parte archivado, **adjunto** a la reclamación y reclamación **cerrada** | `ide` 8457839, `10:28:12` |
| 2026-09-15 | `RS26.09/0149` | F-026: un parte **no apto** aprobado a mano, y de ahí al archivado y al cierre | `ide` 8467000, `14:30:05` |

Las dos filas pasan las **once comprobaciones campo a campo** del §7.3 del
diseño de F-009, y en las dos el par `fec`/`hor` está en **hora local**, que es
como escribe el ERP —se comprobó a propósito: escribir en UTC habría dejado
nuestras filas una o dos horas por detrás de los 6.843 cierres manuales que las
rodean, sin que nadie lo notara—.

**Las ventanas de escritura siguen siendo la puerta.** `ARCHIVO_HABILITADO` y
`CIERRE_HABILITADO` se despliegan **apagadas**, se abren para la prueba y se
vuelven a cerrar: al terminar la del 2026-09-15 quedaron las dos en `false`. Con
ellas cerradas, las rutas responden `503` y **Sigrid no se toca** —ni para
leer—, que es lo que había que decir antes del primer cierre y lo que sigue
siendo verdad después.

### Lo que este proyecto añade al ecosistema

- Un **grupo de recursos propio** y un **Key Vault propio**, como `partes`.
  Nada se mete en los de otros proyectos.
- Un **registro de aplicación nuevo** para el inicio de sesión, separado del
  de Graph: la credencial de mayor privilegio y la aplicación con la que se
  loguean los usuarios no comparten identidad.
- Una **tarjeta en el portal**, que es el único punto donde este proyecto
  cruza la frontera de otro repositorio. El bloque y el procedimiento están en
  `docs/DESPLIEGUE.md` §6.

## 9 · Dónde está cada cosa

| Qué | Dónde |
|---|---|
| El DDL, en `.sql` numerados | `services/postventa-api/infrastructure/persistencia/sql/` |
| El validador que lo revisa antes de aplicarlo | `services/postventa-api/infrastructure/persistencia/ddl.py` |
| Crear la base y el rol, una vez | `infra/crear_base_postventa.ps1` |
| Suite contra base efímera en Docker | `infra/pruebas_bbdd_efimera.ps1` |
| Diseño completo y decisiones de la persistencia | `specs/F-005-persistencia/` |
| El adaptador de SharePoint y su fábrica | `services/postventa-api/infrastructure/sharepoint/` |
| Comprobar el destino de dev, solo lecturas | `infra/verificar_destino_sharepoint.ps1` |
| Comprobar el archivo end-to-end en dev | `infra/verificar_archivo_dev.ps1` |
| Diseño completo y decisiones del archivo | `specs/F-006-sharepoint/` |
| Diseño completo y decisiones de la mudanza a Posventa | `specs/F-013-archivo-posventa/` |
| La regla de casado y de creación de carpetas, pura | `services/postventa-api/domain/models/destino_posventa.py` |
| El resolutor del destino | `services/postventa-api/application/pipelines/destino_archivo.py` |
| Las dos lecturas de Sigrid al archivar | `services/postventa-api/infrastructure/sigrid/ubicacion.py` y `consultas_ubicacion.py` |
| Medir en seco el destino de Posventa y las unidades de Sigrid, solo lecturas | `infra/23_destino_posventa.ps1` y `infra/24_ubicacion_sigrid.ps1` |
| El runbook del corte de F-013 | `docs/DESPLIEGUE.md` §9 |
| Nombres de recurso, regiones y tags del despliegue | `infra/00_vars_postventa.ps1` |
| Runbook del despliegue y tarjeta del portal | `docs/DESPLIEGUE.md` |
| Comprobar el despliegue, solo lecturas | `infra/verificar_despliegue.ps1` |
| Diseño completo y decisiones del despliegue | `specs/F-010-despliegue/` |
| Diseño completo y decisiones de la entrada de incidencias por Excel | `specs/F-036-importar-excel/` |
| Las dos lecturas del catálogo de una obra en Sigrid | `services/postventa-api/infrastructure/sigrid/catalogo_obra.py` y `consultas_catalogo.py` |
| La bandeja, las importaciones y las decisiones de oficios, en la base | `services/postventa-api/infrastructure/persistencia/repositorio_bandeja_pg.py` y `sentencias_bandeja.py` |
| Generar y leer el `.xlsx` (único módulo que importa `openpyxl`) | `services/postventa-api/infrastructure/documentos/excel_openpyxl.py` |
| Medir en seco el catálogo de una obra en Sigrid, solo lecturas | `infra/26_catalogos_plantilla_sigrid.ps1` |
| Diseño completo y decisiones de la revisión de la bandeja | `specs/F-056-revision-bandeja-backend/` |
| La revisión, pura: estados, acciones, motivos de no aprobable y paginación | `services/postventa-api/domain/models/revision.py` |
| La aplicación de la revisión y las candidatas al volcado de F-040 | `services/postventa-api/application/pipelines/revision.py` |
| Los tres endpoints de la revisión | `services/postventa-api/interface_adapters/api/revision.py` |
| La revisión en la base | `services/postventa-api/infrastructure/persistencia/repositorio_revision_pg.py` y `sentencias_revision.py` |
| La tercera lectura de Sigrid, las ubicaciones válidas | `services/postventa-api/infrastructure/sigrid/ubicaciones_validas.py` y `services/postventa-api/infrastructure/sigrid/consultas_ubicaciones_validas.py` |
| Diseño completo y decisiones de la normalización de ubicaciones y de la medición del listado | `specs/F-060-normalizar-ubicaciones/` |
| La regla de la normalización, pura: la clave, la clasificación y el plan | `services/postventa-api/domain/models/normalizacion.py` |
| La ruta `POST /api/revision/normalizar` | `services/postventa-api/interface_adapters/api/normalizacion.py` |
| La traza de tiempos del listado | `services/postventa-api/interface_adapters/api/tiempos.py` |
| Diseño completo y decisiones del volcado a Sigrid | `specs/F-059-volcado-sigrid-backend/` |
| El volcado, puro: la referencia, el parte, el lote, el ensayo y la respuesta | `services/postventa-api/domain/models/volcado.py` y `services/postventa-api/domain/models/situacion_volcado.py` |
| Los puertos del volcado | `services/postventa-api/domain/ports/volcado.py` |
| La aplicación del volcado: el panel, el ensayo y el volcado | `services/postventa-api/application/pipelines/volcado.py` |
| Los tres endpoints del volcado | `services/postventa-api/interface_adapters/api/volcado.py` |
| La llamada a `partes-reclamacion` (única pieza que la nombra) | `services/postventa-api/infrastructure/sigrid/volcado.py` |
| Los eventos del volcado en la base, y su DDL | `services/postventa-api/infrastructure/persistencia/repositorio_volcado_pg.py`, `services/postventa-api/infrastructure/persistencia/sentencias_volcado.py` y `services/postventa-api/infrastructure/persistencia/sql/16_volcados_sigrid.sql` |
| Abrir y cerrar la ventana del volcado | `infra/27_ventana_volcado.ps1` |
| Las fotos de Sigrid del volcado, solo lecturas | `infra/28_volcado_lectura_sigrid.ps1` |
| Diseño completo y decisiones de las reclamaciones de Sigrid en la revisión y de la guarda del ensayo | `specs/F-065-revision-sigrid-backend/` |
| El cruce y el veredicto, puros | `services/postventa-api/domain/models/sigrid_bandeja.py` |
| El puerto de la lectura de las reclamaciones | `services/postventa-api/domain/ports/reclamaciones_obra.py` |
| La aplicación de la ruta | `services/postventa-api/application/pipelines/sigrid_bandeja.py` |
| La guarda del ensayo | `services/postventa-api/application/pipelines/guarda_sigrid.py` |
| La ruta `GET /api/revision/sigrid` | `services/postventa-api/interface_adapters/api/sigrid_bandeja.py` |
| La cuarta lectura de Sigrid y la de la guarda | `services/postventa-api/infrastructure/sigrid/reclamaciones_obra.py` y `services/postventa-api/infrastructure/sigrid/consultas_reclamaciones_obra.py` |
| Medir en seco las reclamaciones de una obra, solo recuentos | `infra/29_reclamaciones_obra_sigrid.ps1` |
| Diseño completo y decisiones del tipo de reclamación de Sigrid | `specs/F-072-tipo-reclamacion-sigrid/` |
| Los tipos de reclamación y el tipo efectivo, puros | `services/postventa-api/domain/models/plantilla_incidencias.py` |
| La lectura de los tipos de reclamación y su SQL | `services/postventa-api/infrastructure/sigrid/tipos_reclamacion.py` y `services/postventa-api/infrastructure/sigrid/consultas_tipos_reclamacion.py` |
| La aplicación de esa lectura (filtro, techo y log) | `services/postventa-api/application/pipelines/tipos_reclamacion.py` |
| La columna `tipo_reclamacion` | `services/postventa-api/infrastructure/persistencia/sql/17_tipo_reclamacion.sql` |
| Documento gemelo del ecosistema | `azure-apps/postventa_incidencias.md` |
