<!-- docs/ARCHITECTURE.md -->
# Arquitectura · postventa-incidencias

> Este documento es NORMATIVO: el spec-author diseña contra él y el
> reviewer rechaza lo que lo incumpla. Si no está aquí, no es un requisito.
>
> Lo marcado `[PENDIENTE]` está sin decidir y **bloquea** la feature que lo
> necesite: no se resuelve inventando, se pregunta al humano.

## Qué hace este proyecto

Automatiza el circuito de los **partes de posventa firmados** del
departamento de Posventa. Entra una remesa escaneada —un PDF con varios
partes, un ZIP o una carpeta— y salen tres cosas: cada parte troceado,
validado y renombrado con la convención de Posventa; archivado en
SharePoint; y su incidencia cerrada en Sigrid.

Lo usa el departamento de Posventa (interlocutora: Ana Bello, Jefa de
Posventa). Se despliega en Azure con el patrón de nóminas: **Static Web App**
para el front y **Function App en Python** para el backend, con
autenticación de Entra ID.

Hoy ese trabajo es manual: alguien abre el PDF, localiza cada parte,
comprueba que está firmado, lo renombra `CHALET XX - Nº INCIDENCIA`, lo
guarda y lo cierra a mano en Sigrid.

Desde **F-036** (2026-09-30, implementada en su rama y sin desplegar) hay una
segunda vía, la de **entrada**: las incidencias que manda la propiedad de una
promoción en un Excel se importan a una bandeja propia a partir de una
plantilla que genera el servicio. Se describe en «Entrada de incidencias
(F-036)», más abajo.

## Capas y estructura

Monorepo con un servicio por responsabilidad, igual que `partes` y
`albaranes`. Un solo arnés, en la raíz.

```
services/
  postventa-api/            # backend: Function App Python
    domain/                 # entidades puras: Parte, Remesa, Validacion, Firma
      models/
      ports/                # interfaces: ExtractorPort, ArchivoPort, ErpPort
    application/
      pipelines/            # orquestación por pasos (abajo)
      services/
    infrastructure/
      documentos/           # adaptadores de los ficheros que entran: PDF y ZIP,
                            # y desde F-036 el .xlsx (único que importa openpyxl)
      llm/                  # adaptador Gemini (y los que vengan) + su fábrica
      prompts/              # carga de config/prompts.yaml
      sharepoint/           # adaptador Graph + su fábrica (F-006).
                            # ÚNICO paquete del servicio que conoce Graph:
                            # ni domain/ ni application/ importan httpx
      sigrid/               # cliente de sigrid-api
      persistencia/         # PostgreSQL
    interface_adapters/api/ # handlers HTTP de la Function
    config/                 # settings (pydantic-settings) y prompts.yaml
    scripts/                # scripts puntuales (F-036: migrar el Excel actual)
  postventa-front/          # front estático: HTML + Tailwind CDN + Alpine.js
infra/                      # scripts PowerShell de despliegue
tests/                      # unit tests: sin red, sin BBDD, sin IA
```

### Pasos del pipeline

1. **Ingesta** — normaliza la entrada (PDF suelto, ZIP, varios ficheros,
   carpeta seleccionada en el navegador) a una lista de PDFs.
2. **Troceado** — parte cada PDF de remesa en documentos de **un parte**,
   detectando el comienzo por la plantilla impresa. La señal es el pie que
   imprime Sigrid: una página cuyo pie diga `Página N` con N ≥ 2 es la segunda
   hoja del parte anterior. Esa señal **solo se puede leer si el PDF trae capa
   de texto**; un escaneo sin OCR no la tiene, así que el troceado degrada a
   «una página, un parte» y cada parte declara en `modo_deteccion` cómo se
   troceó, para que nadie confunda «no había parte de dos hojas» con «no se ha
   podido mirar». Recuperar el parte de dos hojas en remesas escaneadas es
   F-014, apoyándose en la lectura multimodal del paso 3.
3. **Extracción** — modelo multimodal sobre las páginas del parte: promoción,
   código de obra, **unidad**, nº de incidencia, fecha de servicio,
   descripción **y todo lo manuscrito** (DNI, observaciones). Un escaneo no
   tiene capa de texto: esto es visión. Tres precisiones que decidió F-003:
   - **Cada campo viaja con su confianza** (`confianza_pct`, entero 0–100),
     también los manuscritos. Un dato leído a medias no vale lo mismo que uno
     impreso, y quien valida (paso 4) necesita saberlo.
   - **Lee el «Página N» del pie impreso y lo devuelve, pero no reagrupa
     nada.** El modelo ve ese pie aunque el escaneo no tenga capa de texto,
     que es justo lo que el troceado no pudo leer. Unir las dos hojas de un
     parte con ese dato es **F-014**; la extracción no toca `paginas_origen`
     ni el troceado.
   - **No juzga la firma ni dice si el parte es válido**: eso es el paso 4.
   El dato de la unidad se llama **`unidad`** en todo el proyecto: el papel lo
   imprime con la etiqueta «Vivienda» y el backlog lo llamaba «chalet», pero
   `unidad` es como lo nombra la estructura de archivo de Posventa
   (`PARTES INCIDENCIAS / <UNIDAD> / PARTES FIRMADOS`). Son tres nombres del
   mismo dato y en el código hay uno solo.
4. **Validación** — qué se hace con el parte. Lo decidió F-004, y son reglas
   de **dominio puro**: sin red, sin base de datos y sin IA, para poder
   probarlas enteras sin un proveedor delante.
   - **Los campos que deciden son dos**: código de obra y nº de incidencia. Un
     campo cuenta como leído si trae valor —«solo espacios» es vacío— y su
     confianza llega al umbral (**50**, constante del dominio y no
     configuración: aflojar una regla de negocio no puede ser un cambio de
     variable de entorno).
   - **La firma se lee aparte**, con su propio prompt y su propia llamada
     (`POST /api/firma`), y se clasifica en `humana`, `marca_simple`,
     `casilla_vacia` o `ilegible`. Ante cualquier duda, `ilegible`: nunca se
     da por firmado lo que no se entendió. Una `humana` con confianza por
     debajo del umbral **se publica ya como `ilegible`**, para que la etiqueta
     y el motivo no se contradigan delante de quien los lea.
   - **Dos destinos, porque son dos trabajos para dos personas distintas**:
     `cola_validacion_humana` es «hay algo que **decidir**» —el parte está
     completo y firmado, pero el cliente escribió algo, y la transcripción
     viaja con él—; `revision_manual` es «hay algo que **arreglar**»: falta un
     campo decisivo o no hay firma humana, y toca volver al papel.
   - **Lo que NO hace este paso**: comprobar contra Sigrid que la incidencia
     exista y esté abierta —eso necesita red, es **F-008/F-009** y es una
     segunda puerta, posterior y aparte—, e interpretar **qué dice** la
     observación, que es **F-016**. Guardar la cola es F-005; pintarla,
     F-007/F-011.
5. **Nombrado** — `0677 - RS26.08 - 0123 PARTE FIRMADO.pdf`: código de obra,
   código de incidencia y sufijo. **Dominio puro** (`domain/models/nombrado.py`):
   sin reloj, sin red y sin configuración, para que volver a nombrar un parte
   meses después dé exactamente el mismo fichero. Cuatro reglas que no se
   negocian:
   - **La barra del código de incidencia pasa a guion.** `RS26.08/0123` se
     nombra `RS26.08 - 0123`: la barra es un separador de ruta y dejarla
     partiría el fichero en dos carpetas.
   - **Los ceros a la izquierda se conservan.** `0677` nunca es `677`:
     `int("0677")` es un bug, no una normalización, y `677` es otra obra.
   - **El sufijo va literal.** ` PARTE FIRMADO` en mayúsculas y `.pdf`: es lo
     que ya usa Posventa y lo que distingue el parte conformado.
   - **Un nombre imposible es un error, nunca un saneo silencioso.** Si falta
     un código o el nombre lleva algo que SharePoint no admite, el parte va a
     revisión manual. Sustituir el carácter raro por `_` archivaría en el
     archivo de Posventa un fichero que nadie pidió, y nadie se enteraría.
6. **Archivo** — subida a SharePoint, en `<carpeta base>/<código de obra>/`.
   **Solo se archiva lo que el paso 4 declaró apto**; con cualquier otro
   destino no se sube nada y ni siquiera se crea la carpeta.

   > **Enmienda del 2026-09-24 (F-013) · a dónde se sube, desde el corte.** La
   > primera frase de este paso dice «subida a SharePoint, en `<carpeta
   > base>/<código de obra>/`». Sigue siendo cierta con
   > `SHAREPOINT_ESTRUCTURA=por_obra`, que es lo desplegado **hasta el corte**
   > (`docs/DESPLIEGUE.md` §9). El humano decidió el 2026-09-18 que el archivo
   > vaya a la biblioteca de **Posventa** con **la estructura que ya usa
   > Posventa** (H1, H2), y el 2026-09-24, con la medición de la obra piloto,
   > cómo se casan y se crean sus carpetas (T4). Con `posventa` la ruta es
   > `<obra>/PARTES INCIDENCIAS/<unidad>/PARTES FIRMADOS/`, en la raíz de la
   > biblioteca, y **no se compone: se resuelve** contra lo que existe.
   >
   > - **Dónde entra**: entre la capa L1 (F-033) y el aviso del intento
   >   anterior, antes de la traza `pendiente`. Un parte que ya consta
   >   archivado —los 133 de IT, por ejemplo— no lee Sigrid ni lista nada.
   > - **Qué hace**: lee en Sigrid la obra y la unidad de la reclamación
   >   (dos lecturas por `sql/read`, con los códigos **guardados**, nunca los
   >   del cuerpo ni el papel) y baja nivel a nivel listando **solo
   >   carpetas**: la obra casa por su número (`677  MIRASIERRA` es la 0677),
   >   la unidad por su clave (`VILLA 05` ↔ «Viviendas Bloque Villa 5»), la
   >   hoja es `PARTES FIRMADOS` o `PARTES FIRMADO`.
   > - **Qué crea**: un nivel que falta, solo si no hay **ninguna** carpeta
   >   que case **ni parecida**; la unidad, como `VILLA NN`. Las creaciones
   >   van **después** de la traza `pendiente`, una por llamada, nunca con
   >   `asegurar_carpeta`. `SHAREPOINT_CREAR_CARPETAS=false` las apaga.
   > - **Si no se puede decidir**: 409 con `motivo` y `candidatas`, traza en
   >   `error` y nada subido ni creado. Si Sigrid no responde, 503: nunca se
   >   cae a la unidad del papel.
   > - **Lo que no cambia**: el nombre del fichero, las puertas de estado y
   >   de cotejo, L1, el reemplazo del homónimo y la traza.
   >
   > El resolutor es `application/pipelines/destino_archivo.py`, puro y sin
   > escribir nada; la regla, `domain/models/destino_posventa.py`. El detalle,
   > en `specs/F-013-archivo-posventa/` y en `docs/INTEGRACION.md` §3.

   **Precisado por F-026 el 2026-09-12**: eso sigue siendo cierto **salvo
   aprobación humana registrada**. Un parte que el paso 4 mandó a
   `revision_manual` o a `cola_validacion_humana` se archiva si —y solo si— una
   persona lo aprobó y esa aprobación consta **viva** en
   `postventa.aprobaciones`. Es una puerta **más estrecha** que la que abría el
   veredicto automático, no más ancha: exige una persona identificada, un parte
   concreto, un motivo aprobable —no todo motivo lo es: un código de obra o un
   número de incidencia ilegibles **no se aprueban**, se teclean— y un registro
   con quién y cuándo. **Nunca es automática**, y se revoca sola en cuanto
   cambia el veredicto sobre el que se decidió. El detalle está en
   `specs/F-026-aprobacion-humana/`.

   **Precisado por F-028 el 2026-09-16**: dicho con el vocabulario del estado,
   solo se archiva lo que está `aprobado` —uno de los cuatro estados:
   `pendiente`, `aprobado`, `rechazado`, `cerrado`—. La novedad de F-028 no es
   un permiso más, es el contrario: una persona puede dejar `rechazado` un
   parte que la máquina dio por bueno, y ese parte **no se archiva** por mucho
   que su veredicto sea apto. La decisión vive en
   `postventa.historico_estado`, **append-only**, donde manda la última fila
   humana; `postventa.aprobaciones` se **congela** —no se borra: se siembra en
   el histórico, para que las decisiones que ya había sigan contando— y deja de
   leerse y de escribirse. Lo que no cambia: la puerta se comprueba en los tres
   pasos del backend, leyendo el estado **del repositorio y nunca del cuerpo de
   la petición**. El detalle está en `specs/F-028-estado-del-parte/`.

   Y **solo se archiva lo que ya consta guardado** (F-019). El mecanismo no es
   una comprobación en Python: antes de tocar SharePoint se escribe la traza
   del archivo en estado `pendiente`, y `postventa.archivos.hash_parte` tiene
   una **clave ajena** contra `postventa.partes`, así que esa escritura solo
   puede hacerse si el parte ya está guardado. Si no lo está, la restricción
   la rechaza, el archivado se aborta **sin llamar a nadie** y el endpoint
   responde **409** diciendo que hay que guardar el parte primero
   (`POST /api/parte`, y `POST /api/remesa` antes si tampoco consta).

   Se usa **la restricción** y no una consulta previa a propósito: entre una
   consulta y la escritura cabe otro proceso, y una comprobación paralela
   puede divergir de la restricción real. Es además la misma restricción que
   el 2026-08-25 hacía fallar el proceso **después** de subir el fichero
   —dejando un PDF en la biblioteca de Posventa del que el sistema no sabía
   nada—, puesta a fallar antes.

   Reprocesar una remesa no puede duplicar, y para eso hay **tres capas**:
   - **traza** — si ya consta archivado ese `hash` de parte, no se llama a
     nadie: ni token, ni red, ni bytes. Esta capa va **antes** que la escritura
     previa en `pendiente`: al revés, un parte ya archivado quedaría degradado
     a `pendiente`, y `pendiente` no corta el reintento, así que el intento
     siguiente volvería a subir el fichero;
   - **reemplazo** — la subida pide **siempre** reemplazar el homónimo, nunca
     renombrar. Renombrar produce el `... (1).pdf` que el criterio de
     aceptación prohíbe, y es el comportamiento por defecto de más de un
     cliente de Graph;
   - **carpeta** — crearla dos veces es un éxito, no un error.

   **Precisado por F-033 el 2026-09-18**: la capa **traza** lee la traza del
   almacén, dentro de la **misma consulta** con la que la puerta de estado lee
   la situación del parte (un `LEFT JOIN` más a `postventa.archivos`, sin
   ninguna sentencia añadida). Hasta F-033 el paso la recibía por parámetro y
   el endpoint nunca se la pasaba, así que en el circuito real esta capa no
   cortaba. Además:
   - **`archivado` no se pisa**: la escritura de la traza no actualiza una fila
     que ya consta `archivado`, y si otra petición la dejó así entre la lectura
     y la escritura, se relee una vez y se responde como si la capa hubiera
     cortado desde el principio;
   - **una traza `archivado` que apunta a otro destino** —otra carpeta, otro
     nombre de fichero u otra biblioteca— **corta igual** y lo avisa: el fichero
     se queda donde está y no se sube otro;
   - **el re-archivo del mismo parte no existe desde el circuito**: ni campo del
     cuerpo ni parámetro para forzarlo. Si algún día hace falta, será una ficha
     propia. El detalle está en `specs/F-033-l1-traza-archivo/`.

   **Precisado por F-031 el 2026-09-22**: **la carpeta y el nombre del fichero
   salen del `codigo_obra` y el `numero_incidencia` que constan guardados** en
   `postventa.partes`, no de los que trae el cuerpo de la petición. Salen, en
   concreto, de la **misma** situación que la puerta de estado acaba de leer
   (`ctx.situacion.validacion`), así que el fichero se nombra byte por byte con
   los dos valores que la puerta acaba de dar por buenos. Hasta F-031 la puerta
   aprobaba **unos** valores y el fichero se nombraba con **otros** —los del
   cuerpo—, y coincidían solo porque el front manda lo que leyó: una costumbre,
   no una garantía. Además:
   - **lo que venga en el cuerpo ya solo puede cerrar la puerta, nunca
     abrirla**: los dos campos siguen siendo obligatorios (contrato HTTP
     intacto) pero pasan a **cotejarse** contra lo guardado. Si no cuadran, el
     endpoint responde **409** diciendo **cuál** de los dos y con qué valores,
     y **no se archiva nada**;
   - **el cotejo va antes de dejar cualquier rastro**: después de la puerta y
     antes del nombrado, de la traza previa en `pendiente` y de cualquier
     llamada a SharePoint. Con L1 cortando por `hash` + estado y sin forma de
     forzar el re-archivo, un PDF puesto en la carpeta equivocada no se
     arregla desde el circuito;
   - **el cotejo normaliza los dos lados** con el mismo criterio que F-032, así
     que `RS 26.09/0178` y `RS26.09/0178` son el mismo número y no un 409;
   - **el front fuerza el guardado de lo escrito y lo espera** antes de calcular
     la tanda: quien corrige un código y pulsa «archivar y cerrar» dentro del
     rebote de 1,5 s del autoguardado no manda un código que no esté en la
     base. Las dos mitades van juntas. El detalle está en
     `specs/F-031-nombrado-persistido/`.
7a. **Gráfico** (F-012) — el PDF del parte se adjunta a la reclamación como
   **gráfico** de Sigrid, a través del endpoint de dominio de la pasarela
   (`POST /api/sigrid/concepto-grafico`): tres filas en dos bases —el binario
   en la documental, sus metadatos en la de negocio y el enlace—, escritas en
   **una transacción** por la pasarela.

   Va **delante del cierre**, y ese orden es la mitad de la feature: la
   atomicidad entre dos llamadas HTTP no existe, así que se sustituye por
   **orden más idempotencia**. Lo que garantiza es que **ninguna reclamación
   cerrada por este servicio queda sin su parte dentro del ERP**.

   - **las mismas precondiciones que el cierre**, más dos propias: el PDF no
     puede pasar del tope (`GRAFICO_MAX_BYTES`) ni dejar de empezar por
     `%PDF-`, y las dos se comprueban **antes** de llamar a la pasarela;
   - **solo se adjunta lo que se va a poder cerrar**: una reclamación ya
     cerrada o en un estado que no admite cierre **no recibe gráfico**. El
     gráfico es la primera mitad del cierre y no se deja en el ERP sin la
     segunda que lo justifica;
   - **tres capas de idempotencia**: la traza local por `hash` de parte —que
     responde sin llamar a nadie—, la de la pasarela por tamaño y `sha256`, y
     `evaluar`. La consecuencia práctica es que **el reintento es seguro**, al
     revés que en el cierre, y el mensaje de error lo dice;
   - **`ok && (committed || idempotente)`** es la única forma de dar un
     gráfico por colgado: en la respuesta idempotente `committed` vale `false`
     **en un éxito**, y decidir por él daría por fallido cada reintento.

   **Precisado por F-034 el 2026-09-23**: **«consta archivado» se lee de la
   traza guardada** en `postventa.archivos`, y **la reclamación a la que se
   adjunta —y el nombre del gráfico— salen del `codigo_obra` y el
   `numero_incidencia` guardados** en `postventa.partes`. Todo viene de la
   **misma** situación que la puerta de estado acaba de leer
   (`ctx.situacion`), sin una sola sentencia más. Hasta F-034 el endpoint
   fabricaba la traza de archivo con el `estado_archivo` del cuerpo —que el
   front manda fijo— y buscaba la reclamación con los códigos del cuerpo. Además:
   - **lo que venga en el cuerpo ya solo puede cerrar la puerta, nunca
     abrirla ni moverla**: los tres campos siguen siendo obligatorios y
     validados (contrato HTTP intacto), `estado_archivo` ya no decide nada y
     los dos códigos **se cotejan** contra lo guardado con el criterio
     normalizado de F-031/F-032. Si no cuadran, **409** diciendo cuál, y no se
     adjunta nada;
   - **si falta un código guardado** (vacío, o un número sin ningún tramo),
     **409** `CodigoNoConsta` diciendo cuál: se teclea en el parte y se guarda.
     Nunca se rellena con el del cuerpo;
   - **el cotejo va antes de hablar con nadie**: tras la puerta de aptitud y
     antes de la de archivo, del fichero, de la traza local y del login.
     También en dry-run: un dry-run que enseñara la reclamación de un cuerpo
     que miente enseñaría otra cosa;
   - la puerta de archivo vive **en un solo sitio**,
     `puerta_de_estado.exigir_parte_archivado`, compartida con el cierre. El
     detalle está en `specs/F-034-archivo-persistido-en-erp/`.
7b. **Cierre** (F-009) — dry-run contra `sigrid-api`, confirmación del usuario,
   y solo entonces `commit: true`. Es, con el paso 7a, una de las **dos
   escrituras de este proyecto en un ERP de producción**, y por eso es el paso
   con más puertas.

   **Desde F-025 (2026-09-11) la confirmación explícita es una sola** y cubre
   los tres pasos —archivar en SharePoint (paso 6), adjuntar el gráfico (7a) y
   cerrar (7b)—: el usuario confirma una vez, sobre la tanda de partes aptos, y
   el circuito los ejecuta seguidos, parte a parte y en ese orden. Lo que
   desapareció es la **pantalla intermedia** que enseñaba los dos dry-run antes
   de confirmar, no el dry-run: **el cálculo previo se sigue ejecutando, en la
   misma llamada que escribe** y antes de cualquier `commit`, dentro de
   `paso_grafico.py` y `paso_cierre.py`. Un `commit` que llega sin ninguna
   llamada anterior hace su comprobación previa él mismo; eso es lo que sostiene
   que R8 y R10 de F-009 y R20 de F-012 sigan cumpliéndose, y lo vigila
   `services/postventa-api/tests/test_f025_sin_dry_run_previo.py`. El precio
   aceptado de la decisión está escrito en
   `specs/F-025-confirmacion-unica/requirements.md` §0.

   Las puertas del paso:
   - **precondiciones propias**: el parte tiene que ser apto (F-004),
     **constar archivado** (F-006) y, desde F-012, **constar adjuntado** —su
     gráfico dentro de Sigrid—. Esa última se lee de **nuestra traza**
     (`postventa.graficos`) y **nunca** consultando `rcg` ni `gra` del ERP: el
     dominio del cierre sigue sin saber qué es un gráfico;
   - **quién firma**: el login de Sigrid de la persona que confirma, resuelto
     contra `postventa.usuarios_sigrid` o derivado de su correo y
     **verificado contra el ERP** antes de escribir nada. Sin confirmación del
     ERP no se cierra;
   - **qué se escribe**: `con.est` al estado de cierre —resuelto contra
     `conest` por su **código**, nunca por su número— y **una fila en
     `dbo.log`**, las dos en un solo batch transaccional con tope de dos filas
     afectadas. El `UPDATE` lleva en su `WHERE` el estado de origen leído en el
     dry-run: si alguien movió la reclamación entretanto, no se aplica nada;
   - **qué no se reintenta**: nada. Un fallo de escritura lo reintenta una
     persona, después de mirar el ERP.

   **Precisado por F-034 el 2026-09-23**: **la reclamación que se cierra es la
   del `numero_incidencia` guardado** para el parte, y **«consta archivado» se
   lee de la traza guardada**, los dos de la misma situación que la puerta de
   estado acaba de leer y sin una sentencia más. Hasta F-034 se cerraba la
   reclamación que nombrara el cuerpo de la petición, y el archivo lo decía
   también el cuerpo. Además:
   - el número del cuerpo sigue siendo obligatorio (contrato intacto) pero **se
     coteja** contra el guardado —solo el número: el cuerpo de `/api/cerrar` no
     trae obra—; si no cuadra, **409** y **no se cierra nada**, ni en dry-run.
     Si el guardado falta o no tiene ningún tramo, **409** `CodigoNoConsta`;
   - la puerta de archivo es la misma que la del gráfico
     (`exigir_parte_archivado`); la de «consta adjuntado» no cambia;
   - **el front guarda lo escrito y lo espera también al reintentar el
     cierre** («Reintentar el cierre»), igual que ya hacía al lanzar la tanda
     desde F-031: sin eso, corregir un número y reintentar mandaría un número
     que no está en la base y recibiría el 409. Si el guardado falla, no se
     lanza nada y se dice. El detalle está en
     `specs/F-034-archivo-persistido-en-erp/`.

### Por qué el proceso va parte a parte y no de una tacada

La Function App corta a los **230 s**. Una remesa de 5 MB con veinte partes,
a una llamada de IA por parte, se pasa de largo. Por eso el contrato HTTP es:
`POST /split` (rápido, devuelve N partes) y luego **una llamada por parte**
desde el front, con concurrencia limitada. Efecto lateral bienvenido: barra
de progreso real.

### Por qué el front sube los ficheros aunque el usuario "indique una ruta"

Una Function App en Azure no ve `C:\...` ni un recurso de red interno. El
front usa el selector de carpeta del navegador: el usuario elige la carpeta
igual que hoy, y por debajo se suben los PDFs.

## El portal de posventa (F-035)

El proyecto deja de ser solo el circuito de partes firmados: pasa a cubrir el
**ciclo entero de la incidencia de posventa** (entrada, revisión, alta en
Sigrid, gestión, parte, cierre y coste). La forma no cambia: **un backend**
(`services/postventa-api/`) y **un front** (`services/postventa-front/`), que
ahora es un **portal con secciones**. Diseño completo:
`specs/F-035-portal-posventa/design.md`.

### Las dos páginas del front

| Página | Qué es | Estado |
|---|---|---|
| `index.html` (la portada `/`) | El **portal**: una sola página de Alpine (`portalPosventa()`) con rutas por hash (`#/bandeja`, `#/incidencias/EJ-0003`…) | **Maqueta** con datos de ejemplo (F-035) |
| `partes.html` | El **circuito** de partes firmados (F-001…F-034), mudado de `index.html` con `git mv` y sin tocar su lógica | En producción |

Las dos llevan **la misma barra superior** (`<nav data-barra-portal>`) con las
ocho secciones de `Portal.SECCIONES` en su orden. Desde el circuito, las otras
siete se abrían **en otra pestaña del navegador**: la remesa en curso vive en
memoria y salir de la página la perdería (superado el 2026-10-05: ver abajo).
La barra del circuito es HTML plano,
sin directivas de Alpine. El circuito **no se incrusta** en el portal (ni
`<iframe>`, que chocaría con `X-Frame-Options: DENY`, ni copiando su marcado):
es su pestaña `partes`.

> **Enmienda del 2026-10-05 · el portal en producción, con secciones en
> construcción** (`design.md` §16). Con F-036 cerrada, el humano decide
> (opción b) publicar el portal **entero** en producción.
>
> - **Cuatro páginas**: `index.html` (el portal), `partes.html` (el
>   circuito) y las dos páginas reales de la sección «Entrada»,
>   `importar.html` y `oficios.html` (las de F-036, remodeladas a la
>   identidad Ruesma: barra común, migas, subnavegación). Las páginas reales
>   de una sección se declaran en **`Portal.PAGINAS`**
>   (`{"importar.html": "entrada", "oficios.html": "entrada"}`), única
>   fuente de qué página es de qué sección; el portal las enlaza desde
>   `#/entrada`, y el recuadro de `bandeja` a `importar.html#bandeja`.
> - **El `estado` de cada sección** (`real`, `parcial`, `construccion`) va
>   escrito en `Portal.SECCIONES` y lo comprueba contra
>   `harness/features.json` la guardia de R62 de la raíz. Hoy `inicio`,
>   `entrada` y `partes` están en `parcial` y las otras cinco en
>   `construccion`; `inicio` solo es `real` cuando lo son las otras siete,
>   `partes` incluida.
>   *Nota del 2026-11-11 (cierre de F-038, su R17):* `bandeja` pasa a
>   `parcial` con F-038 `done`: hoy son `inicio`, `entrada`, `bandeja` y
>   `partes` las que están en `parcial`, y las otras cuatro en
>   `construccion`.
> - **«En construcción»** sustituye a «maqueta» en lo que ve el usuario. Se
>   reconoce en tres capas: el punto ámbar y el `aria-label` de la pestaña
>   (`data-construccion`, R66), el recuadro `data-en-construccion` con su
>   rótulo que enmarca todo lo inventado (R63–R65) y la portada sin cifras
>   inventadas, con los chips «En construcción» / «En producción» (R67).
>   *F-040 T6a (decisión del humano, 2026-11-04):* la pestaña, los pasos 02
>   y 03 y la tarjeta de la bandeja llevan a la página real `bandeja.html`
>   (`enlace` en `Portal.SECCIONES`), no a la maqueta `#/bandeja`, y la
>   pestaña y los pasos van sin punto (`Portal.marcadaEnConstruccion`)
>   aunque la sección siga en `construccion`.
> - **Todo se navega en la misma pestaña** (R73 ajustado), también desde el
>   circuito: ningún enlace entre páginas del front lleva `target`. La
>   remesa a medias la protege la **guarda de salida** del circuito
>   (`js/guarda_salida.js`, R78–R80): un `beforeunload` que **solo lee** el
>   estado de `appPostventa()` (con `Alpine.$data` y los selectores puros de
>   `Pipeline` y `Autoguardado`) y pide confirmación solo si hay trabajo sin
>   terminar (algo en marcha, correcciones sin guardar, partes por terminar
>   o un parte abierto sin cerrar); sin trabajo, se navega sin preguntar, y
>   si no puede leer el estado, no pregunta. Para cargarla sin tocar ningún
>   módulo del circuito hay una excepción cerrada (R81): un `<script>` en
>   `partes.html`, una línea de `test_f007_estaticos.py` y las de R51 de
>   `test_f036_front.py`.
> - **La tira del recorrido** (enmienda del 2026-10-06, R83–R89): bajo la
>   barra de las cuatro páginas, los siete pasos del ciclo con el actual
>   marcado (`aria-current="step"`); su fuente única es `Portal.RECORRIDO`
>   (con `Portal.pasoDeSeccion`), y una guardia de `tests_js/portal.test.js`
>   compara con ella las cuatro copias en HTML.
> - **Los dos datos del backend son de otra ficha (R76).** El rótulo del
>   resumen original de `importar.html` (R74) y «Decididos como distintos»
>   de `oficios.html` (R75) se pintan en el front, pero los datos
>   (`importado_at_utc` y `oficio.distintos`) son de `services/postventa-api`,
>   otro servicio: los añade **F-053**. El front los consume de forma
>   tolerante (sin el campo, rótulo sin fecha y sección oculta), así que se
>   publica antes sin romper nada. F-035 no toca `services/postventa-api/`.

### El mapa: qué ficha construye cada sección

| Sección (`id`) | Etiqueta | Qué muestra | Fichas que la construyen |
|---|---|---|---|
| `inicio` | Inicio | El ciclo en una línea, con un contador de ejemplo por fase y enlace a cada sección | — (la maqueta misma); el registro sin firma de su tarjeta «Partes firmados», F-045 |
| `entrada` | Entrada | Importar el Excel de la propiedad y el resultado de su validación; la entrada desde la web de clientes | F-036, F-037 |
| `bandeja` | Bandeja de revisión | Lo importado, antes de Sigrid: revisar, proponer industrial, aprobar, volcar por obra | F-038, F-039, F-040, F-043 |
| `incidencias` | Incidencias | Listado de Sigrid con filtros, selección y operaciones en bloque; y la ficha en `#/incidencias/<id>` | F-041, F-042, F-043, F-045, F-047 |
| `impresion` | Impresión de partes | Seleccionar partes y generar el PDF con la plantilla de posventa | F-044 |
| `partes` | Partes firmados | **El circuito mismo** (`partes.html`); no hay bloque `partes` dentro del portal | F-045 (el circuito: F-001…F-034, ya hecho) |
| `economico` | Coste y venta | Coste por obra (capítulo de POSTV2) y vínculo incidencia-proforma-coste-venta | F-046, F-047 |
| `datos` | Datos y datamart | Qué publica cada fase en el datamart | F-048 |

Lo que esas fichas cruzarán fuera de este repositorio (la web de clientes,
endpoints nuevos de `sigrid-api`, el envío de correo, el datamart) está
anotado en `design.md` §10; se decide en cada una, no aquí.

### La regla de los placeholders (norma)

Mientras una sección sea maqueta, se rige por estas reglas, y el reviewer
rechaza lo que las incumpla:

1. **Todo control que haría algo de verdad es un placeholder visible**:
   `data-placeholder="F-0NN"` con la ficha que lo construirá, clase
   `.placeholder`, la etiqueta `F-0NN` a la vista y `aria-disabled="true"`. Al
   pulsarlo solo **dice qué haría y qué ficha lo construye** en una región
   `role="status"`, sin temporizadores y sin tocar otro estado (R11). Lo que
   solo lee y navega (pestañas, filtros, selección, abrir una ficha) sí
   funciona, en pantalla y sobre los datos de ejemplo.
2. **Los ficheros de la maqueta no salen de la pantalla** (R14–R16, R18): ni
   `fetch`, ni `XMLHttpRequest`, ni `/api/`, ni Sigrid, ni SharePoint, ni
   `mailto:`, ni almacenamiento del navegador. Los datos de ejemplo son **ficticios**
   (obras `99NN`, incidencias `RS99.…`, nombres con «Ejemplo», correos en
   `ejemplo.invalid`); solo los catálogos generales de Sigrid llevan códigos
   reales. La regla es de los ficheros de la maqueta (`js/maqueta_datos.js`,
   `js/portal.js`, `js/portal_app.js`), **no** una prohibición al portal de
   tener backend: una sección real habla con él desde **sus propios**
   módulos, como `js/api.js`.
3. **Cada ficha retira sus restos en el mismo trabajo en que construye su
   pieza** (R28): borra sus `data-placeholder`, sus entradas de
   `Portal.PLACEHOLDERS` y su bloque de `MaquetaDatos` (`ficha: "F-0NN"`). Lo
   vigila `tests/test_f035_placeholders_vivos.py` en la suite de la **raíz**
   (que no se cachea): una ficha en `done` con restos pone `init.sh` en rojo,
   y ninguna ficha puede citar una que no exista en `harness/features.json`
   (R27) ni a la propia F-035. El procedimiento, en el `README.md` del front.
4. **Cuando una sección deja de ser maqueta, del circuito se va a ella en la
   misma ventana (R48)**, como en una web normal. Una sección es **real**
   cuando todas las fichas de su entrada de `Portal.SECCIONES` están `done`
   (`inicio`, cuando lo son todas las demás; `partes` es el circuito y no
   cuenta). Desde ese momento, su enlace en la barra de `partes.html` pierde
   el `target="_blank"`. Mientras sea maqueta, se sigue abriendo aparte (R31).
   **Consecuencia para la ficha que lo active**: navegar desde el circuito en
   la misma ventana descarga la **remesa** en curso, que vive en memoria; esa
   ficha decide en el mismo trabajo cómo no perderla (aviso al salir o
   recuperar el trabajo) y lo propone al humano. Lo vigila
   `tests/test_f035_placeholders_vivos.py` en la suite de la raíz.

   > **Ajuste del 2026-10-05: R48 queda absorbida por R73.** Desde el
   > circuito, todas las secciones —reales o no— se abren ya en la **misma
   > ventana**, y la **remesa** en curso la protege la guarda de salida
   > (R78). La guardia de R48 sigue, en verde por construcción.
5. **Al cerrar la ficha, se actualiza el `estado` de su sección** en
   `Portal.SECCIONES` (R62): si deja de estar en `construccion`, se quita su
   recuadro de sección y lo que siga sin funcionar va en recuadros de bloque
   `data-en-construccion="F-0NN"` (R64); y su pestaña pierde el
   `data-construccion` y el `aria-label` en las cuatro barras (R66). Si se
   olvida, la guardia de R62 de la raíz se pone en rojo.
6. **Una sección real con página propia** (el patrón de `importar.html` y
   `oficios.html`) lleva la barra común en HTML estático, la identidad
   Ruesma y nada de la maqueta (R70–R73, R77), y se declara en
   `Portal.PAGINAS` con su sección.

> **Identidad visual (F-035, segunda ronda del 2026-09-25).** Las dos páginas
> comparten la hoja de la marca, `css/styles.css` (tokens `--rs-*` tomados de
> `front-portal`); en el circuito solo cambian clases, la barra y las fuentes
> (R59). Detalle en el `README.md` del front, «Identidad visual Ruesma
> (F-035)», y en `specs/F-035-portal-posventa/design.md` §15.

El acceso al portal es el del circuito, sin configuración propia: misma
Static Web App, `/*` con `authenticated` y la asignación obligatoria de la
aplicación en Entra (fila «Entra ID» de «Acceso a datos y sistemas
externos», con su recuadro del 2026-09-25).

## Semántica de dominio imprescindible

1. **La unidad de trabajo es el parte, no el fichero.** Un PDF de remesa
   contiene N partes de N incidencias distintas. Nada del dominio se razona
   "por fichero".
2. **`RS26.08 – 0123` es el código de la incidencia**, no obra + número: lo
   emite Sigrid entero (serie + correlativo). El **código de obra es otra
   cosa** —`0677` en Mirasierra— y va impreso en el parte, en su propio
   campo. No confundirlos es lo que decide el nombrado y la carpeta.
3. **La firma debe ser humana.** Una casilla vacía, una aspa, o un trazo
   geométrico sin estructura de firma **no** son conformidad del cliente. Un
   parte sin firma válida no se archiva ni se cierra: va a revisión manual.
   Solo firma el cliente: la columna del técnico viene vacía en toda la
   remesa de ejemplo, así que exigirla dejaría fuera todos los partes.

   **Precisado por F-026 el 2026-09-12**: de revisión manual ya se sale, pero
   **salvo aprobación humana registrada** no se sale de ninguna otra forma. Una
   firma que el modelo no dio por humana la puede dar por buena **una persona**
   que mira el papel, y entonces el parte entra en el circuito normal; la
   máquina sigue sin poder hacerlo sola. Es una puerta **más estrecha** que la
   que abría el veredicto: una persona identificada, un parte concreto, un
   motivo aprobable y un registro con quién y cuándo en
   `postventa.aprobaciones`. **Nunca es automática.** Lo que no cambia es el
   criterio: una casilla vacía, una aspa o un trazo geométrico **siguen sin
   ser** conformidad del cliente, y lo que decide que valen no es el modelo, es
   quien firma la aprobación.

   **Precisado por F-028 el 2026-09-16**: lo que decide si un parte entra en el
   circuito es su **estado**, y solo entra el que está `aprobado`. Una firma
   que el modelo no dio por humana la sigue pudiendo dar por buena **una
   persona**, exactamente igual que con F-026; lo que se añade es la dirección
   contraria, que antes no existía: una persona puede dejar `rechazado` un
   parte que la máquina dio por bueno, y entonces no se archiva ni se cierra.
   La decisión consta en `postventa.historico_estado` —append-only, con quién
   y cuándo, y manda la última fila humana—, y `postventa.aprobaciones` queda
   congelada y sembrada en él. El criterio de la firma no lo toca nadie: una
   casilla vacía, una aspa o un trazo geométrico **siguen sin ser**
   conformidad del cliente.

   **Precisado por F-030 el 2026-09-16**, el mismo día y a costa de una
   regresión en producción: lo que decide si un parte entra en el circuito es
   el estado derivado **del veredicto que consta guardado** en
   `postventa.validaciones`, y de nada más. **Ningún endpoint del circuito
   emite veredicto**: `POST /api/archivar`, `POST /api/adjuntar` y
   `POST /api/cerrar` no reciben la extracción del parte —pedirla obligaría al
   front a reenviar el DNI y las observaciones manuscritas del cliente en cada
   llamada— así que no pueden emitirlo, y **tampoco lo fabrican**: el veredicto
   lo emite F-004 con la extracción delante, o se lee de la base. Lo que venga
   en el cuerpo de esas tres peticiones se comprueba contra las enumeraciones
   del dominio y no abre ni cierra ninguna puerta.

   Por qué está escrito aquí y no solo en la spec: mientras esos tres endpoints
   armaron un veredicto con lo poco que traía el formulario, la puerta
   recomponía la huella sobre ese objeto de pega, no coincidía nunca con la que
   apuntó quien decidió, y **una aprobación humana dejó de contar**. El parte
   `b7e9b037` de la incidencia RS26.09/0178 estuvo aprobado y sin archivar. Lo
   que no cambia, otra vez, es el criterio de la firma.

   **Cómo convive esto con «las observaciones son el único motivo de
   rechazo»** (3 bis), que parece lo contrario: son dos cosas distintas y las
   dos se sostienen. El alcance de «único motivo» son **los datos
   manuscritos** —DNI, fecha, horas, nombre—, no la firma, que no es un dato
   transcrito sino la conformidad misma; y el criterio está redactado sobre
   **la cola**: a la cola de validación humana no entra nadie más que quien
   trae observaciones. Un parte sin firma humana no va a la cola: va a
   revisión manual, que es otro destino y otro trabajo. Si se leyera «único
   motivo» como «lo único que impide ser apto», chocaría con el criterio
   —de la misma lista— de que un parte sin nº de incidencia nunca queda apto.
3 bis. **Firmado no es conforme.** En la remesa de ejemplo hay un parte
   firmado cuya observación manuscrita dice "se aprecia que se han hecho
   parcheados, no se reparó la totalidad". **Un parte con observaciones
   manuscritas nunca se cierra solo**: va a revisión manual con el texto
   delante de quien decide. Cerrarlo por tener firma sería dar por resuelta
   una reparación que el cliente dice que no lo está.
   Precisado el 2026-08-19, y manda sobre el diseño de F-004:
   - **Las observaciones manuscritas son, de momento, el único motivo de
     rechazo.** Ningún otro dato manuscrito descalifica el parte.
   - **Rechazado no es descartado.** El parte va a una **cola de validación
     humana** que presenta las observaciones transcritas para que una persona
     decida. Ni se cierra solo ni se tira: espera a que alguien lo mire.
   - El dimensionado esperable de esa cola sale del dato real: en la remesa
     de Mirasierra son **2 partes de 22** (~9 %).
   - **Interpretar automáticamente el contenido de la observación** —separar
     la inocua de la que impide dar la reparación por buena, y así encoger la
     cola humana— **no es F-004**: es **F-016**, dada de alta el
     2026-08-19 en `harness/features.json` y bloqueada por F-004. F-004 detecta que hay
     observaciones y las transcribe; no las juzga.
4. **Lo manuscrito es dato de primera, no decoración.** DNI y observaciones
   se escriben a mano y hay que extraerlos. Descartarlos porque "no es texto
   impreso" es un bug, no una simplificación.
4 bis. **No se exige lo que la realidad deja en blanco.** Fecha de servicio,
   horas, nombre y DNI del cliente están vacíos en casi toda la remesa. Una
   validación que los exija manda a revisión manual el 100 % de los partes.
   Los únicos campos que deciden son: código de obra, nº de incidencia,
   firma y observaciones.
   En particular, y aunque suene contraintuitivo: **un parte sin DNI del
   cliente pasa como conforme**. La ausencia de DNI manuscrito no descalifica
   nada. El dato real lo respalda: en la remesa de Mirasierra solo **7 de los
   22 partes** traen DNI, así que exigirlo dejaría fuera a dos tercios de una
   remesa normal.
5. **El número de incidencia lo emite Sigrid** y se escribe `RS26.08/0123`
   (con barra) en el ERP y en el parte impreso, pero con guion en el nombre
   del fichero. Sin él no se puede nombrar ni
   cerrar nada: el parte va a revisión manual, nunca se inventa ni se deduce.

   **Precisado por F-028 el 2026-09-16**: **los espacios que rodean al
   separador no forman parte del código**. `RS26.09 / 0149`, `RS26.09 /0149`,
   `RS26.09 - 0149`, `RS26.09- 0149` y `RS26.09 – 0149` son **el mismo** número
   que `RS26.09/0149`: al ERP viaja siempre `RS26.09/0149`, y al nombre del
   fichero, `RS26.09 - 0149`. Hasta el 2026-09-15 no era así y el cierre
   fallaba **en silencio**: Sigrid busca la reclamación por **igualdad
   exacta**, así que un número leído con un espacio de más se archivaba bien y
   no cerraba nada. Lo que **no** pasa por esta regla es el **código de obra**:
   `06-77` es una obra, no dos tramos, y partirlo por el guion metería un PDF
   con el DNI manuscrito de un cliente en la carpeta de otra promoción.

   **Precisado por F-032 el 2026-09-17**: **ningún espacio forma parte del
   código**, ni junto al separador ni dentro de un tramo. `RS 26.09/0178` es el
   mismo número que `RS26.09/0178`, y `06 26` la misma obra que `0626`. F-028
   había dejado fuera el espacio que no toca al separador, y el 2026-09-17 eso
   costó un cierre que hubo que rescatar editando el código a mano. Los códigos
   se sanean **al leerlos**, así que lo que se guarda en `postventa.partes` nace
   sin espacios. Lo que sigue sin cambiar: el código de obra **no se parte por
   sus guiones** (`06-77` es una obra), y la normalización de la **huella** del
   veredicto es **otra** y no se toca.

6. **Cerrar en Sigrid es escritura en producción.** Siempre dry-run primero;
   `commit: true` solo después de confirmación explícita (del usuario en el
   front, o de su preferencia de auto-cierre guardada).
   Precisado por **F-025 el 2026-09-11**, y las dos mitades importan por igual:
   - esa confirmación explícita es **una sola confirmación** para todo el
     circuito —archivar, adjuntar el gráfico y cerrar—, no una por escritura.
     Una sola no es **ninguna**: sin ella no se escribe nada, y sigue
     caducando (R12–R15 de F-009);
   - «siempre dry-run primero» sigue entero, y ocurre **en la misma llamada**
     que escribe, no en una pantalla anterior. Que ya no se le enseñe a nadie
     **no autoriza a quitarlo** de `paso_grafico.py` ni de `paso_cierre.py`:
     ahí es donde se comprueba que la reclamación existe, en qué estado está y
     si el documento ya cuelga de ella.
7. **Nada se archiva ni se cierra si no ha pasado todas las validaciones.**
   Archivar un parte inválido ensucia el archivo de Posventa; cerrarlo en
   Sigrid da por resuelta una incidencia que sigue viva.
   **Precisado por F-026 el 2026-09-12**: sigue entero **salvo aprobación
   humana registrada**, que es lo único que sustituye a una validación en
   verde, y solo porque pone en su lugar algo que la validación no tiene: una
   persona que ha mirado el papel y responde de ello. Es una puerta **más
   estrecha** que la que abría el veredicto —una persona identificada, un parte
   concreto, un motivo aprobable y un registro con quién y cuándo en
   `postventa.aprobaciones`—. **Nunca es automática**, y caduca sola cuando
   cambia el veredicto sobre el que se decidió. La aprobación **no se escribe
   en Sigrid**: consta en nuestra base y en ninguna otra, por decisión expresa
   del responsable del 2026-09-11 (*«no hace falta que conste en Sigrid, sí en
   nuestra base»*). Quien audite un cierre cruza `postventa.aprobaciones` con
   `postventa.cierres` por `hash_parte` y ve si lo cerró el veredicto o lo
   cerró una persona **a pesar** del veredicto; el ERP, por sí solo, no
   distingue esos dos cierres.

   **Precisado por F-028 el 2026-09-16**: con el vocabulario del estado, solo
   se archiva, se adjunta y se cierra lo que está `aprobado`. Y con una
   diferencia que F-026 no podía expresar: un parte **apto** que una persona ha
   dejado `rechazado` **no** pasa, porque lo automático puede retirar un
   permiso y nunca concederlo. La decisión consta en
   `postventa.historico_estado` —append-only, con quién y cuándo— y **sigue sin
   escribirse en Sigrid**, por la misma decisión del responsable del
   2026-09-11; `postventa.aprobaciones` se congela y se siembra en el
   histórico. Quien audite un cierre cruza hoy `postventa.historico_estado` con
   `postventa.cierres` por `hash_parte`, y ve si lo cerró el veredicto o lo
   cerró una persona a pesar de él.

8. **El nombre del fichero es `<cod obra> - <cod incidencia> PARTE FIRMADO.pdf`**
   —por ejemplo `0677 - RS26.08 - 0123 PARTE FIRMADO.pdf`— y la carpeta va por
   código de obra. El sufijo se conserva porque distingue el parte conformado
   de cualquier otro documento de la misma incidencia.
   Los separadores se normalizan a ` - ` con guion normal: el código que emite
   Sigrid puede traer guion largo (`–`), y un nombre de fichero no es sitio
   para depender de eso.

   **Precisado por F-031 el 2026-09-22**: **los dos códigos que rellenan ese
   nombre —y la carpeta— son los que constan guardados para el parte**, no los
   que declare quien llama. Las cuatro reglas del nombrado, el sufijo y los
   separadores no cambian ni una letra: lo que cambia es **de dónde salen sus
   entradas**. Si el código guardado está vacío o es innombrable, no se archiva
   y se dice cuál falta; un código ilegible **no se aprueba, se teclea y se
   guarda**, que es la regla que F-026 ya tenía escrita.
9. **Reprocesar una remesa no puede duplicar nada.** El mismo parte, subido
   dos veces, es el mismo parte: se identifica por hash del PDF troceado y
   por número de incidencia.

## Entrada de incidencias (F-036)

**Añadida el 2026-09-30 por F-036, implementada en su rama y sin desplegar.**
Todo lo anterior describe la **salida**: el parte firmado que cierra una
incidencia. F-036 abre la **entrada**: las incidencias que manda la propiedad
de una promoción, que hoy llegan en un Excel hecho a mano y se dan de alta en
Sigrid tecleándolas una a una. El camino es **plantilla → importación →
bandeja**, y termina en una bandeja del esquema propio **sin tocar Sigrid**.
Qué consume y qué expone, con sus tablas y rutas, está en
`docs/INTEGRACION.md` (§1, §2, §7 y §8); el diseño completo y sus decisiones,
en `specs/F-036-importar-excel/`.

### La plantilla

`GET /api/plantilla?obra=` genera un `.xlsx` para **una** obra con lo que
Sigrid dice de ella en ese momento: sus unidades de posventa, sus oficios
con proveedor (`obrofc`) y, **desde F-071** (2026-11-09), las ubicaciones de
la tipología de cada unidad (`prmtpl.ubica`, la tercera lectura de F-056).
Cada columna que no es texto libre —unidad, ubicación, oficio, proveedor,
urgencia y listado— es un **desplegable cerrado**, y **todos los desplegables
salen de Sigrid salvo urgencia y listado**, que siguen en
`config/plantilla_incidencias.yaml` porque Sigrid no tiene un catálogo de
ellos que la bandeja use (la urgencia, hasta la lista interna de prioridades
que pasará el humano; el listado, hasta **F-072**). Es la **versión 2** de la
plantilla:

- **La ubicación depende de la unidad** de la fila: en la hoja oculta
  `_catalogos` va la tabla `tabla_ubicaciones_de_unidad` (unidad → nombre de
  su lista), una columna por cada lista distinta y la celda vacía
  `ubicaciones_ninguna`; la validación de `Ubicación` busca con `INDIRECT` la
  lista de la unidad de su fila. Una fila sin unidad no ofrece ninguna. El
  desplegable no borra la ubicación si se cambia la unidad: lo comprueba la
  importación.
- **El oficio y el proveedor van por código**: el oficio enseña **una entrada
  por código** de oficio de la obra, con el código en la etiqueta, y el
  proveedor, una por cada par oficio · proveedor de `obrofc`, con el oficio y
  los dos códigos en la etiqueta. Dos oficios de Sigrid casi iguales se ven
  los dos y se distinguen por su código.
- **Los grupos de equivalencia ya no se aplican a la plantilla** (abajo, «La
  agrupación…»): la plantilla **no lee PostgreSQL**, solo Sigrid.

Solo `POST /api/sql/read`, con las tres lecturas que ya existían —unidades,
oficios de la obra y ubicaciones de las unidades—: **ninguna lectura nueva**,
ningún endpoint, ninguna variable de entorno y ningún DDL. Al log van solo
recuentos (listas distintas, unidades sin ubicaciones, opciones de oficio,
pares), nunca una ubicación ni un nombre. Antes de F-071 las ubicaciones eran
una lista del YAML igual para todas las filas y el oficio enseñaba una entrada
por grupo de equivalencia. La hoja va protegida, sin contraseña,
con una hoja de instrucciones y unos metadatos ocultos —identificador,
versión y obra— con los que se la reconoce al volver. Todo texto se escribe
como texto: nada de lo que llegue de Sigrid o de la propiedad se convierte en
una fórmula.

> **Enmienda del 2026-11-17 (F-072).** Lo de arriba describe F-071. Desde
> **F-072** el listado **también sale de Sigrid**: el desplegable `Listado`
> ofrece los **tipos de reclamación** vigentes de `dbo.auxtrcp`, leídos al
> descargar, y **solo la urgencia** sigue en el YAML, que ya no tiene la clave
> `listados` (si alguien la vuelve a poner, la configuración no carga). Es una
> **lectura más** por `sql/read`, después de las tres de F-071: cuatro por
> descarga. La plantilla
> sigue en la versión 2, con la misma hoja. El detalle, en la sección «El tipo
> de reclamación (F-072)».

### La importación, y el Excel de errores

`POST /api/importaciones` recibe el Excel rellenado y lo lleva por seis pasos,
en este orden (`application/pipelines/paso_importacion.py`):

1. **Huella.** El `sha256` del fichero. Si ese mismo fichero ya consta en una
   importación completa, responde `ya_importado` con el resumen de entonces,
   sin leer Sigrid ni escribir nada.
2. **Reconocimiento.** Solo se acepta **la plantilla**. Un fichero que no es
   un `.xlsx`, trae macros, es sospechoso —demasiadas entradas o demasiado
   grande al descomprimir—, no lleva los metadatos o tiene la forma del Excel
   antiguo hecho a mano se rechaza **entero**, con su motivo, sin leer Sigrid
   ni escribir nada. Antes de abrirlo se comprueba el ZIP, y `openpyxl` lo
   abre con `defusedxml` por debajo, **en un proceso hijo con tope de tiempo
   y de memoria** (abajo, «La lectura aislada»). **Desde F-071**, una
   plantilla de la versión 1 (la de las ubicaciones del YAML y los oficios
   por grupo) también se rechaza entera, con el código `version_anterior`:
   quien la tenga rellenada descarga la versión 2 y copia sus filas.
3. **Catálogo.** Se vuelve a leer el de la obra en Sigrid: el que vale es el
   del momento de importar, no el de la descarga. Desde F-071 se leen además
   las **ubicaciones de cada unidad** (la tercera lectura, una vez) y, **desde
   F-072**, los **tipos de reclamación** vigentes de `dbo.auxtrcp` (una lectura
   más, una vez, después de las ubicaciones); con `ya_importado` o un fichero que no
   es la plantilla no se lee nada.
4. **Validación**, fila a fila. Primero la **comparación exacta**: un valor
   tasado vale si es exactamente una opción de su desplegable, y el texto
   libre, si cabe en su tope. Una fórmula, una fecha o un número en una
   columna tasada es un error. **Desde F-071**, si no es exacto, las columnas
   tasadas —unidad, ubicación, oficio, proveedor, urgencia y listado— casan
   con **la misma regla de F-060** (`casado_con_lista.py`: la opción con la
   misma clave, que solo ignora mayúsculas y los blancos de los extremos, y
   solo si es **una**), con un aviso que dice qué valor se tomó; nada más
   parecido que eso. La ubicación se valida **contra las de la unidad de su
   fila**, y se guarda con el texto exacto de Sigrid: una de otra unidad, o
   de una unidad sin ubicaciones en Sigrid, vuelve con su motivo; sin unidad
   válida, se mira contra las de la obra entera sin guardar nada. Un valor
   que ya no está en Sigrid desde la descarga vuelve diciendo que se elija
   del desplegable del Excel de errores, que trae las listas de hoy.
5. **Registro.** Las filas válidas entran en la bandeja en una transacción.
   Dos filas del mismo fichero con la misma clave —obra, unidad, y ubicación y
   descripción normalizadas— entran la primera normal y la otra marcada
   **duplicada** de ella; una clave que ya está en la bandeja de esa obra no
   vuelve a entrar (`ya_en_bandeja`), así que reimportar no duplica nada. Cada
   oficio se resuelve a un **código concreto** de Sigrid: desde F-071 la
   opción elegida ya **es** un código, y el par de `Proveedor` trae el suyo
   (si la fila trae un `Oficio` distinto del del par, vuelve con error), así
   que **ya no hay `oficio_ambiguo` de entrada**. Las filas que entraron así
   antes de F-071 siguen en la bandeja y se resuelven al revisar, como hasta
   ahora.
6. **Excel de errores.** Si alguna fila tiene error, la respuesta lleva un
   **Excel de errores**: el mismo generador, el mismo catálogo —y desde F-071
   las mismas ubicaciones, en la versión 2, sin otra lectura— y los mismos
   metadatos que la plantilla, **solo** con esas filas, sus valores tal como
   llegaron, las celdas malas marcadas y una columna `Errores` que dice qué
   tiene cada una. Se corrige y se vuelve a importar; lo que ya entró no se
   duplica. La importación es `completa` si no hubo ningún error y `parcial`
   si los hubo. El Excel de errores **no se guarda**: viaja en la respuesta, y
   el `.xlsx` importado tampoco se guarda.

`GET /api/bandeja?obra=` enseña lo importado de una obra, **de solo lectura**,
con las duplicadas y los oficios ambiguos marcados, y un tope duro de 500
filas. Las tres cosas —plantilla, importación y bandeja— tienen su página en
el front, **`importar.html`**.

### La lectura aislada en un proceso hijo (R118–R120)

**Añadida el 2026-10-01 (octava enmienda de F-036).** Leer un `.xlsx` con
`openpyxl` puede costar mucho más de lo que pesa. Cuatro reviews encontraron
cuatro ficheros de menos de 100 KB que costaban de 36 s a casi dos minutos y
hasta 2,5 GB de memoria: una celda con estilo en la última fila, rangos que la
biblioteca expande al cargar, millones de elementos pequeños y un atributo
`sqref` con millones de rangos. En vez de un tope por cada estructura —cada
parche cerraba un caso y el siguiente salía de leer más código de la
biblioteca—, **`openpyxl` lee el fichero subido en un proceso hijo con tope de
tiempo y de memoria**, y lo que se pasa se mata. Cierra la clase entera,
también lo que la biblioteca analice mañana.

| Paso | Dónde | Tope | Si se pasa |
|---|---|---|---|
| 1. Tamaño del fichero | padre | 2 MiB | 413 |
| 2. ZIP: firma, entradas, macros, tamaño descomprimido | padre | 500 entradas, 17 MiB | 400 `no_es_xlsx`, `contiene_macros` o `fichero_sospechoso` |
| 2 bis. Elementos XML de todas las partes, en *streaming* | padre | 300.000 | 400 `fichero_sospechoso` |
| 3. Abrir en solo lectura y leer las filas | **hijo** | **30 s** de reloj, **1 GiB** de memoria | se mata; 400 `fichero_sospechoso` |
| 4. Devolver lo leído | hijo → padre | JSON validado campo a campo, 11 MiB | 400 `fichero_sospechoso` |

- **El padre no abre nunca el libro**: `infrastructure/documentos/lector_aislado.py`
  no importa `openpyxl`, y un test lo fija. Los pasos 1–2 bis son baratos y
  rechazan casi todo lo hostil sin arrancar un hijo.
- **JSON y no `pickle`**: el padre no ejecuta nada al leer lo que manda el
  hijo, y lo valida (tipos, filas, columnas). Un hijo que se pasa de tiempo, se
  queda sin memoria, muere o manda algo de más o con otra forma da **400
  `fichero_sospechoso`**, sin 5xx y sin escribir nada. Los 400 de siempre
  (`no_es_xlsx`, `cabecera_distinta`…) llegan del hijo con su mismo código.
- **Cómo arranca el hijo.** En Azure (Linux), `forkserver` con `openpyxl`
  precargado: el primer hijo de cada proceso tarda ~0,8 s y los siguientes
  ~0,1 s; el tope de memoria es `setrlimit(RLIMIT_AS)`, puesto dentro del hijo
  antes de abrir el fichero. En Windows (local), `spawn` (~0,6–0,8 s) y **sin
  tope de memoria**: con `ENTORNO` en `local` o `test` se lee solo con el de
  tiempo y se avisa en el log; con `dev` o `pro`, **503** y no se lee
  (`LectorSinAislamiento`): en el entorno desplegado no se lee nunca sin el
  tope. Cada lectura deja en el log su estado, sus segundos y si el tope de
  memoria se aplicó, sin contenido. El hijo lleva también, junto al de
  memoria, un **tope de CPU** (`setrlimit(RLIMIT_CPU)`, sus segundos más 5:
  35 s; cuenta CPU, no reloj, y no sustituye a los 30 s del padre), para el
  caso del padre muerto: a un hijo huérfano, al que ya nadie mira el reloj, lo
  mata el sistema al llegar a ese tope.
- **Una lectura aislada a la vez por proceso** (un semáforo): otra que llega y
  no encuentra hueco en 5 s responde **503** «otra importación en curso;
  reintenta» (`LecturaOcupada`), sin escribir nada.
- **Memoria.** El hijo, como mucho 1 GiB. El padre crece el resultado acotado
  (≤ 11 MiB) más lo que gasta el recuento de elementos —*expat* guarda entera
  la etiqueta de apertura, hasta ~5 veces el elemento más grande: 80,8 MiB
  medidos con uno de 17 MiB—, por debajo de 102 MiB y antes de arrancar el
  hijo, no a la vez. Con **una** lectura a la vez cabe en los **2.048 MB** de
  la instancia de Flex Consumption; qué lo rompe, en `docs/INTEGRACION.md` §6.
- **Tiempo.** Lo legítimo se lee en ~1 s (la plantilla completa, 1000 filas,
  y el Excel de errores más grande). El peor caso son los 30 s del hijo más
  los pasos del padre, por debajo de los 40 s del front y los 45 s del proxy
  («El presupuesto de 45 segundos»). Los ficheros de la review 4 costaban
  108 s y 1,6 GB y entraban en la bandeja; ahora son `fichero_sospechoso` en
  24,7–30,2 s, medido en Linux con los topes de producción.
- **El script de migración** del Excel actual, que leía en proceso porque
  corría en local sobre ficheros conocidos, **se retiró en F-071** («Dónde vive
  cada pieza»). Lo subido se lee siempre en el hijo.

### La agrupación de oficios casi duplicados

El catálogo de oficios de Sigrid tiene entradas casi iguales —el mismo nombre
con y sin tilde, un singular y un plural, uno que contiene al otro—, y un
desplegable con una entrada por código enseñaría el mismo oficio dos veces a
quien rellena. El sistema **propone** grupos con reglas puras y sin IA
(`domain/models/equivalencias.py`: mismo nombre salvo mayúsculas, tildes o
puntuación; plural; posible errata; uno contiene al otro), solo entre los
oficios de la obra, y **una persona** los confirma o los rechaza en
**`oficios.html`** (`GET /api/catalogos/propuestas` y
`POST /api/catalogos/decisiones`, con `confirmado: true`). **Nada se agrupa
solo.**

Las decisiones se guardan por pares en `postventa.decisiones_equivalencia`,
**append-only** como `historico_estado`: manda la última decisión de cada par,
«Separar» un grupo es guardar «distinto» para uno de sus pares, y una decisión
vale para todas las obras. Un grupo con una contradicción no se aplica y se
avisa. Se agrupa **para enseñar**, no para corregir: con F-036 la plantilla
enseñaba una entrada por grupo, pero lo que se guarda en la bandeja sigue
siendo un código de Sigrid —el que resuelve la fila— o ninguno, con
`oficio_ambiguo`. La pantalla baja además los grupos vigentes en un JSON, solo
con códigos, que usaba la migración del Excel actual (retirada en F-071).

> **Enmienda del 2026-11-09 (F-071).** Los grupos de equivalencia **ya no se
> aplican a la plantilla ni a la importación**: el desplegable de `Oficio`
> enseña una entrada por código, con el código en la etiqueta, y lo elegido ya
> es un código, así que lo que agrupaban —dos oficios casi iguales— se
> distingue a la vista por su código («La plantilla»). Ni la plantilla ni la
> importación leen `postventa.decisiones_equivalencia`. La agrupación sirve
> ahora a **la revisión de lo ya importado**: las filas que entraron como
> `oficio_ambiguo` antes de F-071 enseñan su grupo al revisarlas
> (`opciones_de_la_obra`, que se queda en `application/pipelines/plantilla.py`
> solo para la revisión). `oficios.html`, sus dos rutas y la tabla no cambian.

**La costura para las fichas siguientes.** La tabla lleva el discriminador
`catalogo`, que admite ya `oficio`, `proveedor` y `actividad_oficio`, y las
funciones del dominio reciben un `Perfil` por catálogo; F-036 solo tiene el de
oficios. Así F-050 y F-039 añaden su perfil y su pantalla sin tocar el
esquema ni el mecanismo.

### Dónde vive cada pieza

La misma hexagonal que el resto del servicio:

- **Dominio puro**: `domain/models/plantilla_incidencias.py` (opciones y
  etiquetas de la plantilla, topes; desde F-071, las opciones de oficio y los
  pares por código y las listas de ubicaciones por unidad),
  `importacion.py` (reconocer, validar, resolver oficio y proveedor, clave de
  duplicado), `equivalencias.py` y, **desde F-071**, `casado_con_lista.py`: la
  regla de casado de F-060 (`clave_de_ubicacion`, `ubicacion_de_sigrid`) movida
  sin cambiar una letra a una hoja del grafo de imports —para que
  `importacion.py` la use sin un ciclo; `normalizacion.py` la reexporta con
  los mismos nombres— más `casar_con_lista` para las demás columnas tasadas.
- **Puertos**: `CatalogoObraPort`, `GeneradorPlantillaPort` y
  `LectorPlantillaPort`, `BandejaPort` y `EquivalenciasPort`; desde F-071 la
  plantilla y la importación usan además `UbicacionesValidasPort` de F-056
  (ningún puerto nuevo).
- **Adaptadores**: `infrastructure/sigrid/catalogo_obra.py` (las dos lecturas,
  solo `POST /api/sql/read`), `infrastructure/sigrid/ubicaciones_validas.py`
  (la tercera, la de F-056, sin cambiar), `infrastructure/documentos/excel_openpyxl.py`
  (el único módulo que importa `openpyxl`: el generador, y la lectura que
  corre en el hijo), `infrastructure/documentos/lector_aislado.py` (el lector
  que usa la importación: pasos baratos, semáforo y validación del JSON) y
  `ejecutor_aislado.py` (el proceso hijo, sus topes y cómo se mata), y
  `infrastructure/persistencia/repositorio_bandeja_pg.py`.
- **Aplicación**: `application/pipelines/plantilla.py`, `paso_importacion.py`
  y `equivalencias.py`; los handlers, en `interface_adapters/api/`.
- **Front**: `importar.html` con `js/importacion.js` y `oficios.html` con
  `js/oficios.js`. Desde F-035 son páginas del portal con su barra común y se
  abren en la misma pestaña; el circuito vive en `partes.html` y una guarda
  pide confirmación antes de salir con una remesa a medias (ver la sección del
  portal).
- **La migración del Excel actual** de la obra piloto
  (`scripts/migrar_excel_f036.py`, `scripts/migracion_f036.py`,
  `scripts/migracion_f036_correcciones.yaml` y sus tests
  `test_f036_migracion*.py`) **se retiró en F-071** (R45, D-6): cumplió, y
  usaba la lista de ubicaciones del YAML y los grupos de equivalencia que la
  plantilla v2 ya no tiene. Entró con F-036 en `4a0bdaa`
  y sigue en `dev` hasta `ed935ad`, el último commit que la tiene, por si
  hiciera falta consultarla. `scripts/medir_catalogos_f036.py` y
  `scripts/contar_elementos_xml_f036.py` se quedan.

**Dependencias nuevas**: `openpyxl` y `defusedxml`, en `requirements.txt`.
**Ninguna variable de entorno nueva.**

### Lo que no hacen

- **Nada de F-036 escribe en Sigrid.** Solo `POST /api/sql/read`: ninguna
  pieza nombra una ruta de escritura de la pasarela, y un test lo vigila. Por
  eso no depende de `CIERRE_HABILITADO` ni de `ARCHIVO_HABILITADO`.
- **No crea las incidencias en Sigrid**: volcar la bandeja con el alta en lote
  de la pasarela es **F-040**.
- **No revisa**: editar, descartar o aprobar una fila de la bandeja, y elegir
  el código de un oficio ambiguo, es **F-038**. La bandeja es de solo lectura.
- **No recibe incidencias de la web** de clientes: es **F-037**; la bandeja
  admite ya ese `origen`.
- **No propone proveedor** cuando la fila no lo trae ni lee **las actividades
  del proveedor** en Sigrid: es **F-039**.
- **No sabe agrupar los proveedores casi duplicados** del maestro de Sigrid:
  es **F-050**. En F-036 cada proveedor de la obra es su propia opción, y la
  marca de proveedor ambiguo de la bandeja vale siempre falso.
- **No corrige Sigrid**: ni fusiona oficios ni proveedores del ERP; eso es de
  sus dueños.
- **No guarda ficheros**: ni el `.xlsx` importado ni el Excel de errores.

> **Enmienda del 2026-10-08 (F-056).** El punto «No revisa» era verdad al
> cerrar F-036 y lo sigue siendo de F-036; lo que cambia es quién lo hace.
> F-038 se partió por el límite de servicio: el backend de la revisión es F-056
> (sección siguiente) y la página es F-038. La bandeja sigue sin columna de
> estado y nadie la modifica: la revisión vive en su propia tabla.

> **Enmienda del 2026-10-13 (F-060).** Desde F-060 **la importación escribe
> revisiones del sistema**: tras registrar filas en la bandeja, normaliza las
> ubicaciones de la obra que solo difieren en mayúsculas de las de Sigrid, con
> una revisión `editar` de `sistema:normalizar_ubicacion` por incidencia
> (sección «Normalizar las ubicaciones (F-060)»). Es de mejor esfuerzo: la
> respuesta de la importación no cambia y un fallo solo deja un aviso. Lo
> demás de esta lista sigue: la bandeja no se modifica y nada se escribe en
> Sigrid.

## Revisión de la bandeja (F-056)

**Añadida el 2026-10-08 por F-056, implementada en su rama y sin desplegar.**
F-036 deja las incidencias de la propiedad en una bandeja **de solo lectura**.
F-056 construye en el backend lo que falta para que una persona las revise
antes de que nada llegue a Sigrid: **editar**, **descartar**, **aprobar** y
**recuperar** cada una, con constancia de quién y cuándo, y que **solo lo
aprobado** sea candidato al volcado de **F-040**. La página que lo usa es
**F-038**. Qué consume y qué expone, con su tabla, sus rutas y el correo, está
en `docs/INTEGRACION.md` (§1, §2, §7 y §8); el diseño completo y sus
decisiones, en `specs/F-056-revision-bandeja-backend/`.

### La revisión es una tabla append-only, y el estado se deriva

Cada acción aceptada añade **una** fila a `postventa.revisiones_bandeja` con la
**foto completa** de los valores vigentes tras ella —unidad, ubicación,
descripción, detalle, oficio, proveedor, urgencia y listado; desde F-072,
también el tipo de reclamación—, su huella
`sha256`, el motivo de un descarte, el instante UTC, el `oid` y el correo de
quien la pidió. Es **append-only**, como `historico_estado`: nada la actualiza
ni la borra, y **manda la de mayor `revision_id`**, nunca la hora.
`postventa.bandeja_incidencias` no se toca: lo importado queda como llegó, y
los «valores vigentes» son los de la última revisión o, sin ninguna, los
importados.

**El estado no se guarda: se deriva** de la última revisión, con la misma
idea que F-028 aplicó a los partes. `aprobada` si la última acción es
`aprobar`; `descartada` si es `descartar`; y, sin revisiones o con la última en
`editar` o `recuperar`, `editada` cuando los vigentes difieren de los
importados y `nueva` cuando no. Desde `nueva` y `editada` se puede editar,
descartar y aprobar; desde `aprobada`, editar —y la incidencia **pierde la
aprobación**— y descartar; desde `descartada`, solo recuperar. Cualquier otra
es 409 `accion_no_permitida`, sin leer Sigrid ni escribir.

**Enmienda de F-059 (2026-10-15): seis estados.** El volcado a Sigrid añade
dos, también **derivados** y con **precedencia** sobre los cuatro de F-056:
`volcada`, si Sigrid tiene el parte (algún evento `creado` o `idempotente` en
`postventa.volcados_sigrid`), y si no, `en_duda`, si se pidió crearlo y no
consta qué pasó (el último evento de modo `volcado` es `enviado` o
`sin_respuesta`). Desde `volcada` y desde `en_duda` **no se admite ninguna
acción**: 409 `accion_no_permitida` con `acciones: []`. Las candidatas al
volcado son las `aprobada` y las `en_duda`, nunca una `volcada`, y el filtro
`activas` deja fuera las `descartada` y las `volcada`. El diseño, en
`specs/F-059-volcado-sigrid-backend/design.md` §4.

### Validar contra el catálogo de hoy

Editar y aprobar comparan contra lo que Sigrid dice **en ese momento** —el
**catálogo de hoy**—, con **comparación exacta**: las dos lecturas del catálogo
de F-036 (las unidades de la obra y `obrofc`) y una tercera, las **ubicaciones
válidas** de cada unidad, que son las de la **tipología** de esa unidad
(`prmtpl.ubica`, partida por `;` y recortada) y se comparan **por unidad**:
una ubicación de otra unidad de la misma obra no vale, y cambiar la unidad al
editar vuelve a validar la ubicación. Una unidad sin tipología no admite
ninguna. No se valida contra la lista de `config/plantilla_incidencias.yaml`,
que era solo la del desplegable de la plantilla y **desde F-071 ya no existe**:
la plantilla ofrece las de cada unidad, con esta misma lectura.

Editar devuelve 400 `valores_no_validos` con **todos** los campos que fallan, o
`sin_cambios` si no cambia nada; los nombres de unidad, oficio y proveedor se
guardan como los da Sigrid, nunca del cuerpo. Aprobar guarda los vigentes
**sin cambiarlos**, y solo si no tienen ningún **motivo de no aprobable**, que
son exactamente estos y en este orden: `unidad_fuera_de_la_obra`,
`sin_ubicacion` (la ubicación es obligatoria para aprobar),
`ubicacion_fuera_de_lista`, `sin_oficio`, `oficio_ambiguo`,
`oficio_fuera_de_la_obra`, `par_fuera_de_la_obra`, `proveedor_ambiguo`,
`tipo_fuera_de_sigrid` (F-072: el tipo de reclamación guardado ya no está
vigente en Sigrid) y `duplicada`. Con alguno, 409 `incidencia_no_aprobable` con todos. Así se
resuelven los dos apuntes que dejó F-036: las filas importadas con un catálogo
viejo se ven por sus motivos y se corrigen editando, y las de oficio ambiguo
eligen su código.

### La concurrencia: optimista, y cerrada en la base

Cada acción lleva la `revision_previa` sobre la que decide —la `revision_id`
de la última revisión que vio quien actúa, o `null` si no había—. Se comprueba
dos veces: antes de leer Sigrid, para no gastar una lectura en balde, y otra
dentro de la transacción que escribe, con la fila de la incidencia bloqueada
(`SELECT … FOR UPDATE` sobre la tabla propia, en orden fijo). De dos acciones
simultáneas sobre la misma revisión, solo una se guarda; la otra recibe 409
`revision_desactualizada`. Al aprobar una duplicada se comprueba también, en
la misma transacción, que la original no ha cambiado entre medias.

### Los tres endpoints y la paginación

- `GET /api/revision?obra=&estado=&con_motivos=&tamano=&cursor=` lee **todas**
  las incidencias de la obra con su última revisión —hasta **10.000**; con
  más, 409 `bandeja_demasiado_grande` con el recuento, sin truncar en
  silencio—, calcula estado y motivos con las mismas funciones que las
  acciones y filtra **en el servidor**. Devuelve una página de `tamano` filas
  (100 por omisión, **200** como mucho), el `resumen` de la obra **entera**
  (`total`, `por_estado`, `con_motivos`, `por_motivo`) y el `catalogo` para
  editar, con las ubicaciones de cada unidad salidas **de la misma lectura**
  que valida: lo que se ofrece es lo que se acepta.
- `GET /api/revision/historial?incidencia_id=` da las revisiones de una
  incidencia, de la más antigua a la más reciente, con el correo de quien
  actuó, los campos cambiados y el motivo de un descarte. No lee Sigrid.
- `POST /api/revision/acciones` recibe la acción, exige `confirmado: true` y
  responde 200 con la incidencia en la forma de una fila del listado. Valida el
  cuerpo **entero antes de construir ningún adaptador**.

**El orden es total y estable** (`creada_at_utc` descendente, `fila_origen`
ascendente y el `incidencia_id`), y el `cursor` es la clave de la última fila
de la página. El dominio la maneja como un JSON canónico; la capa HTTP la
pasa a **base64url** al responder y la deshace al recibir (la regla de F-012:
el borde codifica, el dominio no), con un tope de longitud. Un cursor
manipulado es 400. Recorrer todas las páginas da cada fila una vez y en orden.

### El correo de quien revisa

Hasta F-056 la regla del servicio era «el `oid` y nada más». Por decisión del
humano del 2026-10-06, **solo** `postventa.revisiones_bandeja` guarda además el
correo corporativo de quien actúa, en `revisado_correo`, para que la página
enseñe quién hizo cada cosa. Sale de `/.auth/me` en el front, como el `oid`:
es una traza de quién dice ser, no una identidad verificada. Lo devuelven
**tres respuestas** —el listado, el historial y la 200 de la acción, con el
de quien acaba de actuar— y ningún error; **el correo nunca va a un log**, y
**el `oid` no sale en ninguna respuesta**. Los logs de F-056 llevan solo la
obra, el `incidencia_id`, la acción, el resultado y recuentos.

### Dónde vive cada pieza de la revisión

La misma hexagonal que el resto del servicio:

- **Dominio puro**: `domain/models/revision.py` —estados, transiciones,
  validación, motivos, la huella, la clave de orden, `paginar` y
  `CandidataAlVolcado`—; sus errores, en `domain/models/errores.py`.
- **Puertos**: `RevisionPort` (`domain/ports/revision.py`) y
  `UbicacionesValidasPort` (`domain/ports/ubicaciones_validas.py`), además de
  los de F-036, que se reutilizan sin cambiar.
- **Adaptadores**: `infrastructure/persistencia/repositorio_revision_pg.py` y
  `sentencias_revision.py`, con su DDL `15_revisiones_bandeja.sql`; y
  `infrastructure/sigrid/ubicaciones_validas.py` con
  `consultas_ubicaciones_validas.py`: la tercera lectura, solo
  `POST /api/sql/read`, que hereda la puerta de entorno, los reintentos y el
  techo del adaptador del catálogo de F-036 sin tocarlo.
- **Aplicación**: `application/pipelines/revision.py` (`listar_para_revisar`,
  `aplicar_accion`, `historial` y `candidatas_al_volcado`); el borde, en
  `interface_adapters/api/revision.py`, y tres rutas en `function_app.py`.

**Ninguna variable de entorno nueva**, ninguna dependencia nueva.

### Lo que hereda F-040

`candidatas_al_volcado(obra)` es el punto de entrada de F-040, sin ruta HTTP:
las incidencias cuya última revisión es `aprobar`, con los valores aprobados,
su huella y el instante, y **ninguna otra**. Cada una es una
`CandidataAlVolcado`, que no se puede construir sin oficio, sin ubicación
(recortada y de 48 caracteres como mucho) ni con oficio o proveedor ambiguos:
es la última defensa antes del ERP. Lo que decide F-040 —el login de Sigrid
de quien vuelca, el dry-run, la referencia externa, el tipo, la urgencia en
Sigrid y el estado `volcada`, en su propia tabla— queda fuera; y si Sigrid
cambia entre aprobar y volcar, basta editar para sacar una incidencia de las
candidatas.

**Enmienda de F-059 (2026-10-17).** F-040 se partió por el límite de servicio
(D-1 de F-059): lo que este apartado deja «fuera» para F-040 lo hace en el
backend **F-059** —el login de quien vuelca, el ensayo, la referencia `PVI-`,
el tipo `0002` (desde F-072, el tipo efectivo de cada incidencia), la tabla
`postventa.volcados_sigrid` y los estados `volcada` y
`en_duda`—, y F-040 se queda con la página. Las candidatas siguen saliendo de
`candidatas_al_volcado`, sin cambiarla; la urgencia sigue sin mandarse. Todo,
en la sección «Volcado a Sigrid (F-059)».

### Lo que no hace la revisión

- **Nada de F-056 escribe en Sigrid.** Solo hace **tres lecturas** por
  `POST /api/sql/read` —las dos del catálogo de F-036 y la de las ubicaciones
  válidas; desde F-072, una cuarta por petición, los tipos de reclamación de
  `dbo.auxtrcp`—, ninguna pieza nombra una ruta de escritura de la pasarela y
  un test lo vigila. Por eso ningún endpoint depende de `CIERRE_HABILITADO` ni de
  `ARCHIVO_HABILITADO`.
- **No crea las incidencias en Sigrid**: es **F-040**.
- **No tiene pantalla**: la página de revisión, con su paginación, es **F-038**.
- **No aprueba ni descarta varias a la vez** (F-043), ni propone industrial
  (F-039), ni agrupa proveedores (F-050).
- **No toca la plantilla Excel.** Con F-056 la plantilla ofrecía la lista de
  ubicaciones de `config/plantilla_incidencias.yaml`, y ofrecer la de cada
  unidad era una ficha aparte: es **F-071**. Desde ella **la lista de
  ubicaciones del YAML ya no existe** —la plantilla ofrece las de la unidad de
  cada fila, con la misma lectura que usa la revisión— y la revisión no
  cambia: sigue validando por unidad y con comparación exacta.

## La página de revisión (F-038)

**Añadida el 2026-10-20 por F-038 (Bloque 1 bis); publicada el 2026-10-21
y verificada en producción el 2026-11-09.** La pantalla de la revisión de F-056 es una **página real propia**
del front, **`bandeja.html`**, con su componente de Alpine `appRevision` en
**`js/revision.js`** (lógica pura, probada con `node --test`) y tres funciones
en `js/api.js`. Es la primera página real de la sección **«Bandeja de
revisión»** del portal: `Portal.PAGINAS` gana `"bandeja.html": "bandeja"`, y
la página lleva la barra común, la tira del recorrido (con 02 Revisión como
paso actual), sus migas, su pie y la identidad Ruesma, como `importar.html` y
`oficios.html`; no vive dentro del portal (`index.html`) porque los ficheros de
la maqueta no pueden hablar con el backend. Diseño:
`specs/F-038-bandeja-revision/`.

- **Sus rutas**, las tres de F-056 y ninguna más: `GET /api/revision` (el
  listado paginado por `cursor`, con el catálogo de Sigrid y el resumen de
  toda la obra), `GET /api/revision/historial` y `POST /api/revision/acciones`;
  y `/.auth/me` para el `oid` y el correo de quien revisa. No llama a Sigrid
  ni a SharePoint ni a `POST /api/revision/normalizar` (F-060 normaliza sola
  tras cada importación). Las lecturas reintentan lo transitorio; la acción,
  no.
- **Lo que se puede romper desde aquí es la confianza, no el dato**: la
  puerta de verdad de qué se puede aprobar es el backend. La página no manda
  nada sin un clic, la confirmación del cuerpo la compone una única función
  (`cuerpoDeAccion`), cada estado ofrece solo sus acciones (`accionesDe`, la
  tabla de `_PERMITIDAS` del backend) y la `revision_previa` impide pisar a
  otra persona.
- **En producción.** Con el cierre de F-038 (un único commit, el que la
  pone en `done`, D-11 de F-038) la sección está en `parcial`: su pestaña y
  sus pasos 02 y 03 van sin marca de construcción en las cinco páginas,
  también en `bandeja.html`; la tarjeta «Bandeja de revisión» de la portada
  lleva «En producción»; y en `#/bandeja` hay una tarjeta «Revisar la
  bandeja» a `bandeja.html` y, cada uno en su recuadro de bloque, lo que
  sigue en construcción: el industrial propuesto
  (F-039) y la aprobación en bloque (F-043). La tabla de ejemplo de la
  bandeja, sus filtros y los botones de F-038 salieron de la maqueta. Con el
  cierre de F-040 (R57, un único commit, el que la pone en `done`) salió
  también su panel de volcado de ejemplo, con sus tres placeholders,
  `resumenVolcado`, `etiquetaEstadoVolcado` y el bloque `volcado` de
  `MaquetaDatos` (sus catálogos `tipos`, `formas` y `oficios` se mudaron a
  `incidencias.catalogos`); sin enlace nuevo (D-4 de F-040): las dos
  tarjetas que llevan a `bandeja.html` dicen ya «y volcar a Sigrid lo
  aprobado».
- **`importar.html`** enlaza a la página de su obra («Revisar esta obra en la
  bandeja de revisión», `bandeja.html?obra=<obra>`, misma pestaña); su
  bandeja sigue siendo de solo lectura.

### El panel de Sigrid (F-064)

**Añadido el 2026-11-26 por F-064 (Bloques B1 y B2); pendiente de publicar
con el Bloque B4 (`-SoloFront`).** La cara de `GET /api/revision/sigrid`
(F-065) en `bandeja.html`: cuántas reclamaciones tiene ya Sigrid de la obra,
qué incidencias de la bandeja chocan con ellas, y un segundo clic antes de
aprobar una que choca. Solo lee: ninguna ruta nueva, ninguna escritura.
Diseño: `specs/F-064-bandeja-con-sigrid/`.

- **El módulo.** `js/sigrid_bandeja.js`: funciones puras arriba (presentar la
  respuesta, los filtros en memoria, las líneas de hallazgo con los textos de
  criterio de `js/volcado.js`, el segundo clic, la ficha) y, abajo,
  `SigridBandeja.conPanel(app, {api})`, que `appRevision()` compone sobre
  `Volcado.conPanel`. Su estado vive bajo **una** clave, `sigrid`, aparte de
  `volcado` (F-040), que sigue sin guardar la `ficha`. Lee con
  `api.revisionSigrid` de `js/api.js` (la de F-040), **una vez y sin
  reintento**: «Volver a mirar Sigrid» es el reintento.
- **Los dos enganches de `js/revision.js`** (el mismo estilo que
  `volcadoAlCargar`: `typeof this.x === "function"`, y sin el módulo la página
  es la de F-040): en `cargar()`, `this.sigridAlCargar(obra)` **antes** de
  `await api.revision(…)` y **sin `await`**, para que la lectura de Sigrid no
  retrase la bandeja (R50); solo relee si la obra es otra (R52). En
  `aprobar(id)`, `this.sigridAntesDeAprobar(id)` antes de `actuar`: con un
  conflicto, el primer clic solo arma el pendiente y el segundo pasa (R58).
  `cuerpoDeAccion` no cambia: el segundo clic manda el cuerpo de siempre.
- **Los cuatro envoltorios de `conPanel`.** Además de los dos enganches,
  `conPanel` **envuelve** cuatro métodos que no son suyos, sin cambiar lo que
  hacen: `abrirDetalle` y `cerrarDetalle` (de F-038) anulan el primer clic de
  R58 al abrir otra fila o al cerrar; `actuar` (de F-038) pone la marca «Los
  conflictos pueden haber cambiado» de R59 cuando la acción se acepta y la fila
  se sustituye sin recargar; y `volcadoReleer` (de F-040), la misma marca tras
  un volcado o un ensayo con `idempotente` (R-1 (a)). «Registrar» no pasa por
  ahí y no la toca. **Este acoplamiento es por nombre**: si F-038 o F-040
  renombran uno de esos cuatro métodos, el envoltorio deja de engancharse sin
  dar error. Lo cazan los tests de R58 y R59 de
  `tests_js/sigrid_bandeja.test.js`, que montan el componente de verdad.
- **Datos personales.** La `ficha` de cada reclamación (F-065 R33) solo vive
  en la memoria de la página: no va a la consola, ni al almacenamiento del
  navegador, ni a la URL, ni a `innerHTML` (se pinta con `x-text`; la página
  no tiene ningún `x-html`), y desplegarla no pide nada al servidor.

## Normalizar las ubicaciones (F-060)

**Añadida el 2026-10-13 por F-060; desplegada el 2026-10-13 y verificada en el entorno el 2026-10-14.**
La plantilla de F-036 ofrecía las ubicaciones de su YAML (hasta F-071) y Sigrid guarda las de
cada tipología con otras mayúsculas: en la 0677, 110 de las 148 incidencias
con `ubicacion_fuera_de_lista` lo eran **solo por mayúsculas**. Por decisión
del humano, no se compara sin mayúsculas: la ubicación que coincide **salvo
mayúsculas** con una de la lista de su unidad **pasa a ser el texto exacto de
Sigrid**, con constancia, para que en la bandeja, en lo aprobado y en lo que
llegue al volcado solo haya textos de Sigrid. **La comparación de F-056 sigue
exacta**: editar y aprobar no normalizan al vuelo. Qué consume y qué expone,
en `docs/INTEGRACION.md` (§1, §2, §7 y §8); el diseño y sus decisiones, en
`specs/F-060-normalizar-ubicaciones/`.

### La regla

La **clave** de una ubicación es
`unicodedata.normalize("NFC", texto).strip().casefold()`: la misma letra
escrita de dos formas Unicode es la misma, los blancos de los extremos no
cuentan y las mayúsculas tampoco. Los **blancos interiores**, las **tildes**,
las letras y la **puntuación**, sí: lo que no es la misma palabra con otra caja
es una errata o una ubicación distinta, y la decide una persona. Contra la
lista de su unidad, en este orden:

- `exacta`: el texto, tal cual, está en la lista;
- `normalizable`: el texto recortado está en la lista, o **un único** valor de
  la lista tiene su clave;
- `ambigua`: dos o más valores de la lista tienen su clave (Sigrid conserva
  como opciones distintas dos textos que solo difieren en una mayúscula): no se
  elige;
- `sin_coincidencia`: ninguno, o la unidad no tiene lista.

El texto resultante es **el valor de la lista**, carácter a carácter, **nunca
una transformación** del de partida. Se mira la ubicación **vigente** contra la
lista de la unidad **vigente**.

### La constancia: una revisión del sistema, sin DDL

Normalizar es **una revisión editar del sistema** en
`postventa.revisiones_bandeja`: los vigentes con **solo la ubicación
cambiada**, su huella, sin motivo, el instante y, como `oid` y correo, el
literal `sistema:normalizar_ubicacion`. **Sin DDL**: el `CHECK` de `accion` no
admite otra y la tabla no gana columnas. La foto anterior sigue ahí, así que el
historial enseña lo que mandó la propiedad y quién lo cambió. **La marca es el
correo** (`revisado_correo`), que ninguna persona puede enviar porque la ruta
de las acciones exige un `@`; el `oid` no lo es, porque esa ruta admite
cualquiera.

Solo se normalizan las incidencias **nueva y editada** (lista permitida):
**nunca una aprobada** —perdería la aprobación—, ni una descartada, ni, cuando
exista F-059, una volcada o en duda; esas se cuentan en `no_editables`. La
incidencia normalizada **pasa de nueva a editada**, por la regla de F-056 sin
tocarla: sus vigentes ya no son los importados.

### Cuándo, y la concurrencia

- **Tras cada importación que registra filas**, con el catálogo que la
  importación ya leyó y después del Excel de errores, la obra **entera**. Es de
  **mejor esfuerzo** (decisión del humano 2026-10-12): **cualquier excepción**
  al componer o ejecutar la normalización se registra **por su tipo** y la
  importación responde exactamente igual; una interrupción del proceso sí sube.
- **A demanda**, con `POST /api/revision/normalizar` y `ensayo` obligatorio,
  **sin valor por omisión**: primero el ensayo, que cuenta sin escribir, y
  luego la real. Sirve para lo ya importado, para lo que se saltó y para cuando
  Sigrid cambie una lista.

El plan se calcula fuera de la transacción, con la última `revision_id` leída
de cada incidencia como esperada. La escritura es **una transacción** por
ejecución: `SELECT … FOR UPDATE` de las filas de la bandeja en orden fijo, sus
últimas revisiones y un `INSERT` por cada una que siga igual. La que una persona
tocó entre medias **se salta** y se cuenta en `conflictos`, sin abortar las
demás. Es **idempotente**: dos ejecuciones seguidas, la segunda no escribe.

### La medición del listado

`GET /api/revision` tardó p50 7,1 s y máx. 12,7 s en la T19 de F-056, y el
código no dice dónde se va el tiempo (hipótesis de `design.md` §11.2). Antes de
optimizar se mide: cada listado deja **una** línea `F-060 tiempos del listado`
—con 200 o con error— con la obra, el resultado (`200` o el tipo del error), el
total, `proceso_nuevo` (la primera petición del listado en ese proceso), los
segundos desde que arrancó el proceso y los de cada tramo:
`construir.catalogo`, `construir.ubicaciones`, `construir.tipos` (F-072),
`construir.bandeja`, `construir.equivalencias` y `configuracion` (la
construcción); `bandeja.listar` (y `bandeja.contar` si la obra pasa del tope),
`catalogo.leer_unidades`, `catalogo.leer_oficios`,
`equivalencias.ultimas_decisiones`, `ubicaciones` y `tipos` (cada lectura de
un puerto; `tipos` es la de los tipos de reclamación de `auxtrcp`, F-072);
`aplicacion`, `calculo` (la aplicación menos los puertos) y `serializar`. Lleva solo la obra, nombres de tramo y números: **ni
correo, ni oid, ni textos**.

La medición **no cambia nada** del listado: el cronómetro
(`interface_adapters/api/tiempos.py`) envuelve los puertos con un proxy que
devuelve los mismos objetos y relanza las mismas excepciones, y el orden de
construcción es el mismo. El repositorio de la revisión se mide como
`bandeja`, y no como «revision», porque la línea de F-056 del listado tiene
que seguir siendo la única que lo dice (`test_f056_r31`). Con la medición en
producción se elige el remedio entre los ya diseñados (`design.md` §11.4); ninguno se
implementa sin el dato.

Con la primera medición (M1) se eligió **M-3**, la **importación diferida**:
importar `function_app.py` ya no carga la IA, el PDF ni `openpyxl`, que el
listado no usa; cada uno se importa dentro de la función que lo usa
(`_construir_gemini`, `trocear_remesa`, `importar_excel` y
`descargar_plantilla`), sin cambiar ningún comportamiento. La segunda
medición (M2, 2026-10-14) da en caliente p50 5,00 s y máximo 13,21 s: no llega
al objetivo de `design.md` §11.4, y lo que domina son las lecturas lentas de
`sigrid-api`. Lo que falta va a **F-061**.

### Dónde vive cada pieza

- **Dominio puro**: `domain/models/normalizacion.py` —la clave, la
  clasificación, la revisión del sistema y el plan—, sin tocar
  `domain/models/revision.py`.
- **Puerto y repositorio**: `registrar_lote` en `RevisionPort` y en
  `repositorio_revision_pg.py`, con las sentencias de F-056 sin cambiarlas.
- **Aplicación**: `normalizar_ubicaciones` en `application/pipelines/revision.py`.
- **Borde**: `interface_adapters/api/normalizacion.py` (la ruta), la llamada
  tras importar en `interface_adapters/api/importar.py` y la medición en
  `interface_adapters/api/tiempos.py`, usada solo por `listar_revision`.

**Ninguna variable de entorno nueva**, ninguna dependencia nueva, ningún DDL.

### Lo que no hace

- **Nada de F-060 escribe en Sigrid**: solo las lecturas de F-056 por
  `POST /api/sql/read`, y ninguna ventana de escritura.
- **No compara sin mayúsculas**: editar y aprobar siguen exactos.
- **No toca la plantilla**: que lo nuevo llegue ya exacto es **F-058**, y
  F-060 sigue haciendo falta después para lo ya importado y las plantillas
  viejas. F-058 la absorbió **F-071**: desde ella lo importado entra con el
  texto exacto de Sigrid y la normalización tras importar no encuentra nada
  que normalizar en lo recién importado.
- **No tiene pantalla**: la página de revisión es **F-038**, que la consume sin
  cambios de forma.
- **No optimiza el listado** más allá de la importación diferida: lo mide, y
  lo demás es **F-061**.

## Volcado a Sigrid (F-059)

**Añadida el 2026-10-17 por F-059, implementada en su rama; no está desplegada
todavía.** Es la primera feature que **crea** cosas en el ERP de producción:
cada incidencia **aprobada** de la bandeja (F-056) se da de alta en Sigrid como
**parte de reclamación** (`con.tip` 708, serie `RS<aa>.<mm>/`), con los mismos
campos que el alta manual de Posventa, en **lote**, con un **ensayo** previo y
una **confirmación**, y su número vuelve a la bandeja. Lo escribe la pasarela,
`POST /api/sigrid/partes-reclamacion` (`sigrid-api` F-006, `azure-apps/sigrid_api.md`
§8.9): este servicio decide **qué** se vuelca, **cómo** se traduce, **quién**
firma y **qué se recuerda**. Es el **tramo A** de la spec conjunta de F-040
(D-1): el backend; la página es **F-040**. Qué consume y qué escribe, con su
tabla, sus rutas y el correo de quien vuelca, está en `docs/INTEGRACION.md`
(§2, §3 bis, §4, §7, §8 y §9); el diseño y sus decisiones, en
`specs/F-059-volcado-sigrid-backend/`.

### El flujo: panel, ensayo, confirmación y volcado

```
GET  /api/volcado?obra=        las candidatas (aprobada, en_duda) y sus recuentos; sin leer Sigrid
POST /api/volcado/ensayo       partes-reclamacion con commit: false; los eventos «ensayo» se guardan
POST /api/volcado/volcar       puertas → ensayo vigente → login → escritura anticipada → commit: true → resultados
```

- **El ensayo** (`commit: false`) lee las candidatas de la obra, excluye con su
  motivo lo que no se puede mandar (`no_es_de_la_bandeja`, `de_otra_obra`,
  `no_es_candidata`, `ya_volcada`, `huella_no_coincide`), resuelve el login de
  Sigrid de quien pide y manda **una** llamada. Guarda un evento por parte, con
  el mismo `llamada_id` (el `ensayo_id`), y devuelve por parte lo que se mandó
  (`envio`) y lo que dijo la pasarela: `previsto`, `idempotente`, `rechazado` o
  `no_procesado`, con el **código** del motivo. Nunca los `cod` provisionales
  ni las `filas` del preview, que llevan los identificadores del propietario y
  de quien reclama.
- **El volcado** (`commit: true`) exige un **ensayo vigente**: de la misma
  obra, de la misma persona —lo compara la base, que nunca devuelve el `oid`
  guardado (B-1)— y de menos de **30 minutos**; y solo manda lo que salió
  `previsto` en él con la misma revisión. El orden es el requisito: **puertas
  → base → Sigrid lectura → base escritura → Sigrid escritura → base**, lo
  barato y lo que no escribe, primero. La **escritura anticipada** es una
  transacción que bloquea las filas de la bandeja con `SELECT … FOR UPDATE` en
  orden fijo —la misma `select_bloquear` que F-056 y F-060—, vuelve a comprobar
  que la última revisión sigue siendo la del ensayo y la huella, e inserta un
  evento **`enviado`** por parte; solo tras su `COMMIT` se llama a Sigrid, en
  **una** llamada que **no se reintenta**, ni ante un tiempo agotado. Después
  se guarda un evento por parte: `creado` o `idempotente` (con su `cod` y su
  `ide`), `rechazado` o `no_procesado` (con el código), o **`sin_respuesta`**
  si el parte no vuelve, vuelve con otra referencia o con algo incoherente.
  Si la respuesta entera no se entiende, `sin_respuesta` para todos y 502
  `volcado_sin_respuesta`; si Sigrid respondió y no se pudo guardar, 500
  `volcado_sin_traza` y las incidencias quedan con su `enviado`.

### La guarda del ensayo (F-065)

**Desde F-065**, el ensayo **lee Sigrid una vez más** antes de mandar nada, para
que la regla del botón «Registrar» de F-040 la garantice el backend: **solo
`sql/read`**, **por unidades** y **sin la `ficha`** (sí con `con.res` y
`rcp.resubi`, que el cruce compara y que se quedan en la memoria de la
petición), **después de la
selección** y **antes del login** y del lote (`application/pipelines/guarda_sigrid.py`;
si la selección no deja nada, no lee). Cruza con la misma función que la ruta
de F-065 (sección siguiente) y da a cada candidata un veredicto del dominio:

```
se_enlaza   emparejada por PVI- en PTE, SAT, TER o CER     se manda: la pasarela no puede crear otro
ya_existe   los dos criterios con una abierta (SAT, PTE)   se excluye: duplicada_en_sigrid
choca       emparejada que no se enlaza, u otro conflicto  se excluye: conflicto_sin_confirmar, salvo confirmada
va          lo demás, también con avisos                   se manda
```

**La función es la misma y la lectura no**: la ruta lee toda la obra y la
guarda solo las unidades de lo que se manda, así que **el bloque `volcado` de la
ruta y la guarda pueden diferir** con **una referencia `PVI-` en otra unidad**.
Si es la única, la ruta da `se_enlaza` y la guarda, `va`; si es la de código
mayor y está anulada, la ruta da `choca` y la guarda, `se_enlaza`. Ese caso lo
para la pasarela, con `referencia_en_conflicto`.

La regla de la emparejada va **primero**: **solo se enlaza en PTE, SAT, TER o
CER**; **en NPR, con un estado desconocido o vacío da `choca`**, con solo su
código y exigiendo la **confirmación explícita** (`conflictos_confirmados`, por
incidencia y con **todos** los códigos del veredicto), aunque tenga otras
coincidencias. Los dos motivos, `duplicada_en_sigrid` y
`conflicto_sin_confirmar`, se suman a los de arriba. Si la lectura falla, tres
códigos: 503 `sigrid_no_disponible`, 409 `reclamaciones_sin_verificar` y 409
`obra_ambigua`, sin login, sin lote y sin guardar nada: **Sigrid caída = no se
ensaya**, y **sin interruptor**. `volcar` y el panel no cambian, ni la tabla: la
confirmación consta en el log (`F-065 guarda del ensayo`), no en la base.

### Los seis estados

Los cuatro de F-056 —`nueva`, `editada`, `aprobada` y `descartada`— más dos,
**derivados** de los eventos y nunca guardados, con **precedencia**:
`volcada` si hay algún evento `creado` o `idempotente`, de cualquier modo
(también un `idempotente` del ensayo: es Sigrid diciendo que el parte existe);
si no, `en_duda` si el último evento de modo volcado es `enviado` o
`sin_respuesta`; y si no, el de F-056. Desde `volcada` y `en_duda` **no se
admite ninguna acción** de revisión (409 `accion_no_permitida`), y la
comprobación se repite **dentro** de la transacción de F-056 que bloquea la
fila: una edición y un volcado simultáneos no se cruzan. Son candidatas
exactamente las `aprobada` y las `en_duda`; una `volcada`, nunca (`ya_volcada`).
`GET /api/revision` y la respuesta de `POST /api/revision/acciones` llevan en
cada incidencia el objeto `volcado` (F-2 (a)). Las revisiones del sistema de
F-060 no pueden tocar una `volcada` ni una `en_duda`: solo escriben sobre
`nueva` y `editada`.

### La tabla: `postventa.volcados_sigrid`

`16_volcados_sigrid.sql`, con el DDL idempotente de siempre. Es
**append-only**: una fila por parte y por intento, de ensayo o de volcado; nada la actualiza ni
la borra, y manda el `evento_id`, nunca la hora. Sus `CHECK` de `modo` y
`estado` son los `Enum` del dominio, y los de fila dicen que el parte existe
—`sigrid_cod` y `sigrid_ide`— **si y solo si** el estado es `creado` o
`idempotente`, y que `rechazado` y `no_procesado` llevan su código. Va **sin
índice único** sobre `creado`, a propósito: si Sigrid llegara a crear dos
partes de una incidencia, el segundo se guarda y se avisa (`avisos`, y un
error en el log), en vez de fallar después de haber escrito en el ERP.
Guarda el `oid` de quien ensaya o vuelca, que **no se lee nunca**, y su
**correo** (D-8), que solo devuelve la revisión. Ni descripciones, ni
nombres, ni el login de Sigrid, ni el mensaje de la pasarela: del motivo,
solo el código. `bandeja_incidencias` y `revisiones_bandeja` no se tocan.

### El parte que se manda

Campo a campo contra §8.9 (`design.md` §5): la obra, la unidad, la
descripción, el detalle solo si lo hay, el oficio, la ubicación y, si hay
proveedor, **un** interviniente con `causante: false` (Q-2); el **tipo de
reclamación** —con F-059, **tipo 0002** siempre (PRIMER LISTADO POSTVENTA,
Q-1: el `listado` de la bandeja no lo decidía); **desde F-072, el tipo
efectivo** de la incidencia, el código de `dbo.auxtrcp` elegido al importar o
en la revisión, y `0002` solo si no tiene ninguno (sección «El tipo de
reclamación (F-072)»)—, `forma_comunicacion` 1 («Escrita»), los dos explícitos aunque sean
el defecto de la pasarela. Ni `clase`, ni urgencia (D-10), ni propietario, ni
persona: esos los copia la pasarela de la UPV. El `usu` es el login de Sigrid
**de la persona que pide** (F-009), nunca uno técnico. Y la **referencia**
`PVI-` seguida del `incidencia_id`, la misma toda la vida de la incidencia, que
la pasarela guarda en el campo extendido `RCPCLI` del parte.

### La ventana y el troceo

**`VOLCADO_HABILITADO`**, apagada por defecto en el código, **se publica
cerrada** en cada despliegue, con y sin `-VentanasCerradas` (D-3), y se abre
para cada volcado con `infra/27_ventana_volcado.ps1` (`-Abrir` pide una
palabra; `-Cerrar` no). Se comprueba en la fábrica, antes de leer nada, y en el
adaptador, que no manda `commit: true` si se construyó sin ella. Y **el ensayo
no la mira** (D-4): solo lee del ERP. Es una ventana **aparte** de
`CIERRE_HABILITADO`: el volcado es otra operación, con otro volumen, y abrir la
del cierre no puede abrir el volcado masivo. Ni el cierre, ni el gráfico, ni el
archivo la miran, y el volcado no mira las suyas.

**El troceo** lo hace quien llama —la página de F-040—, no el backend (D-6):
una obra son `k` llamadas de como mucho `N` partes,
`VOLCADO_PARTES_POR_LLAMADA` (5 por defecto, de 1 a 50; fuera de rango, 503),
encadenadas de una en una. Lo que aprieta es el **proxy** de la Static Web App,
que corta a los **45 s**, no los 150 s de la pasarela; el coste por parte de un
lote no está medido, así que `N` empieza bajo y es una App Setting, y el log
de cada llamada deja su duración y la media por parte para ajustarlo (Q-8).

### Por qué el reintento es seguro

En el cierre, un tiempo agotado obliga a que una persona mire el ERP. Aquí no:
la pasarela busca la referencia `PVI-` en `RCPCLI` **dentro** de la
transacción de cada parte y bajo `sp_getapplock`, así que lo que ya exista
vuelve **idempotente** y no se duplica. Una incidencia `en_duda` —o una
`aprobada` cuyo último resultado fue `rechazado` o `no_procesado`— se vuelve a
ensayar y a volcar con la **misma** referencia, y el mensaje del 502 lo dice:
**reintentar es seguro** y no hay que tocar Sigrid a mano. El reintento sigue
sin ser automático: la escritura **no se reintenta** por cuenta del servicio;
lo pide una persona. Dos volcados simultáneos de la misma incidencia pueden
mandarla los dos, y en Sigrid queda **un** parte.

### El parte queda en SAT

Nace en el estado inicial de la serie, **SAT**. **Posventa lo pasa a PTE a
mano** en Sigrid (Q-3), que es cuando Sigrid crea las tareas y avisa al
industrial: este servicio no lo hace. Un parte creado no se modifica ni se
anula desde aquí: se anula desde la UI de Sigrid (**NO PROCEDE**, sin correo),
**nunca con DELETE** ni `sql/write`; y recrear uno anulado queda fuera (Q-5).
Nuestros partes se reconocen por la referencia `PVI-` en `RCPCLI`
(`infra/28_volcado_lectura_sigrid.ps1`, solo lectura).

### Dónde vive cada pieza

- **Dominio puro**: `domain/models/volcado.py` —la referencia, el parte y el
  cuerpo del lote, la huella, las selecciones del ensayo y del volcado, la
  validación del ensayo, la interpretación de la respuesta y los duplicados— y
  `domain/models/situacion_volcado.py`, el módulo hoja con los tipos de la
  situación de volcado y su estado; los ocho errores, en
  `domain/models/errores.py`. En `domain/models/revision.py`, los dos estados y
  la precedencia.
- **Puertos**: `domain/ports/volcado.py` (`RepositorioVolcadoPort` y
  `VolcadoSigridPort`) y `VerificadorDeLoginPort` en
  `domain/ports/usuarios_sigrid.py`.
- **Adaptadores**: `infrastructure/sigrid/volcado.py` (la única pieza que
  nombra `partes-reclamacion`; `sql/read` para verificar el login) con sus dos
  fábricas en `infrastructure/sigrid/fabrica.py`; y
  `infrastructure/persistencia/repositorio_volcado_pg.py` con
  `sentencias_volcado.py`.
- **Aplicación**: `application/pipelines/volcado.py` (`panel_de_volcado`,
  `ensayar` y `volcar`); el borde, en `interface_adapters/api/volcado.py`, y
  tres rutas en `function_app.py`, con su propia traducción de errores.

**Dos variables de entorno nuevas** (`VOLCADO_HABILITADO` y
`VOLCADO_PARTES_POR_LLAMADA`), ninguna dependencia nueva.

### Lo que no hace

- **No pasa el parte a PTE**, ni crea tareas, ni correos, ni fotos, ni UPV ni
  oficios de obra: solo `partes-reclamacion` y `sql/read`, y ningún módulo
  nombra `sql/write`.
- **No anula ni modifica** un parte creado: es la UI de Sigrid.
- **No trocea**: el troceo y la confirmación (segundo clic y número de partes)
  son del front, **F-040** (sección «El panel de volcado (F-040)»).
- **No manda la urgencia** ni varios intervinientes por parte (**F-039**).
- **No es asíncrono**: sin cola; con la referencia idempotente, el troceo
  síncrono basta.

## El panel de volcado (F-040)

**Añadido el 2026-10-31 por F-040 (Bloque 1); publicado el 2026-11-02 (`dev`
`b9a66db`); el tipo de reclamación, del Bloque 1 bis (2026-11-19).** Es la
cara de las rutas de **F-059** y de la sincronización de **F-065**: el front
no añade ninguna ruta ni toca el backend.

- **Dónde.** En `bandeja.html`, dentro del componente de la bandeja
  (`appRevision`): `js/volcado.js` compone su panel sobre él
  (`Volcado.conPanel`), con su estado bajo `volcado`. `js/revision.js` solo le
  avisa tras una carga buena de la obra.
- **Qué consume.** `GET /api/volcado` al cargar (solo lee);
  `GET /api/revision/sigrid` con «Registrar»; `POST /api/volcado/ensayo` por
  trozos con «Ensayar»; `POST /api/volcado/volcar`, un ensayo cada vez, tras
  un segundo clic y teclear el número de partes. Las cuatro, por
  `js/api.js`; las tres que no son la lectura del panel, sin reintentos.
- **Qué escribe.** Solo el volcado escribe, y escribe en Sigrid a través del
  backend (F-059): el front no habla con Sigrid ni con la base.
- **El tipo de reclamación (F-072).** Cada parte del ensayo lleva en
  `envio.tipo` el tipo efectivo que pone el backend; el panel no lo calcula ni
  lee `auxtrcp`: lo enseña con la etiqueta de `catalogo.listados` de
  `GET /api/revision` (sin ella, el código tal cual). Con más de un tipo entre
  lo que se crearía, el resumen del ensayo y la confirmación dicen además el
  recuento por tipo. Un tipo dado de baja sale `rechazado` `tipo_no_valido`
  («No se crea», con qué hacer) y no cuenta en N. En la revisión, el campo es
  «Listado (tipo de reclamación)», sin opción en blanco y con el tipo no
  vigente marcado; el motivo `tipo_fuera_de_sigrid` tiene su texto (Q-11).
- **Lo que no hace.** No pasa nada a PTE (se avisa de que es a mano), no
  anula ni corrige un parte creado y no guarda la `ficha` de las reclamaciones
  de Sigrid.

## Las reclamaciones de Sigrid en la revisión (F-065)

**Añadida el 2026-10-30 por F-065; desplegada el 2026-10-31 desde `dev`
`ed590bd` y verificada en solo lectura (T-A11 a T-A17); T-A18 pendiente.** Hasta aquí la bandeja solo se comparaba consigo misma. `GET
/api/revision/sigrid?obra=` lee de Sigrid **todas** las reclamaciones de la obra,
de cualquier estado y fecha, y las cruza con la bandeja. Solo lee: ninguna
tabla, ninguna variable, ninguna escritura, ninguna caché. Es el **tramo A**: la
página es **F-064** (el panel de Sigrid de `bandeja.html`, «El panel de Sigrid
(F-064)», arriba) y el botón «Registrar», **F-040**. Qué consume y qué
expone, en `docs/INTEGRACION.md` (§1, §4, §6, §7, §8 y §9); el diseño, en
`specs/F-065-revision-sigrid-backend/`.

### El cruce

En el **dominio puro** y en **una sola función**, `cruzar`
(`domain/models/sigrid_bandeja.py`), sin red, sin base y sin reloj:

- **Emparejar por `PVI-`.** Una reclamación con la referencia `PVI-<id>` de una
  incidencia de la obra queda emparejada con ella (`ya_en_sigrid`,
  `varias_en_sigrid`, y los avisos `volcada_no_encontrada`, `codigo_distinto`,
  `anulada_en_sigrid` y `referencia_desconocida`). Con varias, manda la de
  código mayor.
- **Dos criterios**, sobre las incidencias `nueva`, `editada`, `aprobada` y
  `en_duda`: `misma_unidad_oficio_ubicacion` y
  `misma_unidad_descripcion_parecida` (Jaccard, umbral 50 y al menos dos
  palabras en común). Cada par da un `coincide`: **conflicto** con una
  reclamación en `SAT` o `PTE`, **aviso** en `TER` o `CER`, y nada en `NPR`.
- El cruce **no bloquea**: los hallazgos se enseñan y la aprobación no los mira. Quien
  pone la regla es la guarda del ensayo (sección anterior), con `veredictos`, la
  misma función en los dos sitios.

### Los datos personales

**Hay datos personales**: la `ficha` de cada reclamación lleva, con una lista
cerrada, nombres, teléfonos y correos de clientes, porque la página busca y
filtra por ellos. Salen solo en esta respuesta, con `Cache-Control: no-store`.
**No se guardan** ni en nuestra base **ni en ningún log**: la línea `F-065
sigrid de la bandeja` lleva solo la obra, el resultado, tramos, recuentos y
bytes. Nunca el DNI ni las credenciales de i-Sigrid. Las filas del puerto no
imprimen sus valores en su `repr`, y ningún error repite una fila.

### Lo que no hace

- **No escribe** en Sigrid ni en la base: la lectura de la base es la de F-056,
  sin cambiarla.
- **No toca `GET /api/revision`**, ni su línea de tiempos: es una ruta aparte.
- **No lee por trozos**: una sola lectura con el techo de 500.000 filas; si
  llega, 409 `reclamaciones_sin_verificar` y ningún conflicto a medias.

## El tipo de reclamación (F-072)

**Añadida el 2026-11-17 por F-072, implementada en su rama y sin desplegar.**
Hasta F-072 la columna `Listado` de la plantilla ofrecía dos valores fijos del
YAML (`primero`, `segundo`), la bandeja los guardaba y el volcado mandaba
**siempre** el tipo `0002`. Desde F-072 el **tipo de reclamación** sale de
Sigrid de punta a punta: la plantilla ofrece los tipos vigentes de
`dbo.auxtrcp`, la importación guarda el **código** elegido, la revisión lo
enseña y deja cambiarlo, y el volcado lo manda. **En blanco, `0002`**. Todo
cae en `services/postventa-api`: **el front no cambia**, porque el contrato
conserva la forma (abajo). Qué consume y qué expone, en `docs/INTEGRACION.md`
(§1, §2, §3 bis y §8); el diseño y sus decisiones, en
`specs/F-072-tipo-reclamacion-sigrid/`.

### La lectura: `dbo.auxtrcp`

Una lectura más por `POST /api/sql/read`, **sin parámetros**:
`SELECT cod, res, pos FROM dbo.auxtrcp WHERE ISNULL(fecbaj, 0) = 0 ORDER BY
pos, cod` (los tipos vigentes, en su orden). Se hace **una vez por petición** y
**sin caché entre peticiones**, en la plantilla, en la importación de un
fichero reconocido y no importado, en el listado de la revisión y al editar o
aprobar; siempre **después** del catálogo y de las ubicaciones, que es la más
barata. Descartar, recuperar, el historial, la bandeja y el volcado **no la
hacen**. Con el techo y los errores del catálogo: al techo de filas,
`CatalogoSinVerificar` (409), sin ofrecer ni validar con una lista cortada;
si falla o agota su tiempo, `CatalogoNoDisponible` (503). Las filas sin código
se ignoran y, de dos con el mismo código recortado, vale la primera. Al log va
una línea, `F-072 tipos de reclamación leídos en Sigrid`, con `tipos`,
`sin_codigo`, `repetidos`, `al_techo` y `segundos`: **nunca un `res`**.

### La columna `tipo_reclamacion` y el tipo efectivo

`17_tipo_reclamacion.sql` añade la columna `tipo_reclamacion` (texto de 1 a 24
caracteres, que admite nulo) a `postventa.bandeja_incidencias` y a
`postventa.revisiones_bandeja`, con `ALTER TABLE … ADD COLUMN IF NOT EXISTS`:
el primer `ALTER TABLE` del proyecto, aceptado por la guarda del DDL sin
cambiarla. Es una **columna nueva** y no un `CHECK` nuevo sobre `listado`,
porque la guarda no deja cambiar un `CHECK` ya creado; y no lleva `UPDATE`:
**lo heredado no se migra en la base, se interpreta en el dominio**.

El **tipo efectivo** de una incidencia es su `tipo_reclamacion` o, si es nulo
(las filas anteriores a F-072), `0002` (`tipo_efectivo`, en
`domain/models/plantilla_incidencias.py`). El `listado` heredado
(`primero`/`segundo`) se sigue leyendo y copiando, pero ya no decide nada ni se
enseña: lo nuevo nace con `listado` nulo y `tipo_reclamacion` no nulo.

### Plantilla e importación

La columna `Listado` ofrece una opción por tipo vigente, en su orden, con la
etiqueta `<res> (<cod>)` (o solo el código, si no tiene nombre); sin ningún
tipo vigente, solo admite el blanco. Misma cabecera, mismas hojas y **versión
2**. Al importar, la celda se casa con esas etiquetas con la regla de F-060 y
F-071 (`casar_con_lista`) y la fila guarda el **código**; **en blanco, guarda
`0002`** sin mirarlo contra la lista. Una celda que no casa —también «Primer
listado» o «Segundo listado» de una plantilla descargada antes de F-072— vuelve
en el Excel de errores, que ya lleva la lista de tipos leída en esa
importación.

### La revisión: el contrato de `listado`

**La forma del contrato no cambia**, y por eso el front publicado sigue
funcionando sin tocar una línea: la clave sigue siendo `listado`, ahora con el
código de `auxtrcp`.

- `GET /api/revision`: `catalogo.listados` son los tipos vigentes como
  `{codigo, etiqueta}`, y `valores.listado` e `importados.listado`, el **tipo
  efectivo**, **nunca `null`**. `GET /api/bandeja` también devuelve el tipo
  efectivo en `listado`.
- `POST /api/revision/acciones`, al editar: `valores.listado` es un código
  vigente leído en esa petición, o el tipo efectivo que ya tiene la incidencia
  (se conserva aunque esté de baja); con `null`, se guarda `0002`; con otro, 400
  con el error en `listado`, sin repetir lo recibido.
- Aprobar exige que el tipo guardado esté vigente: si no lo está, el motivo
  `tipo_fuera_de_sigrid` (entre `proveedor_ambiguo` y `duplicada`).
- `cambios`, el historial, el estado y `sin_cambios` comparan por el **tipo
  efectivo** —nulo y `0002` son iguales— e ignoran el `listado` heredado. La
  **huella** de una foto sin tipo es la de F-056; con tipo, lleva el código al
  final: una incidencia aprobada antes de F-072 **conserva su huella** y sigue
  siendo candidata al volcado.

### El volcado

El parte de cada candidata lleva `tipo` = su **tipo efectivo**, no una
constante (`parte_de`, en `domain/models/volcado.py`; `TIPO_RECLAMACION` queda
como el defecto, `0002`). El volcado **no lee `auxtrcp`**: si un tipo se da de
baja entre aprobar y volcar, `sigrid-api` rechaza el parte con
`tipo_no_valido`, que sale en el ensayo como cualquier rechazo de F-059, sin
escribir nada.

### Dónde vive cada pieza

- **Dominio**: `domain/models/plantilla_incidencias.py` (`TipoReclamacion`,
  `TIPO_RECLAMACION_POR_DEFECTO`, `tipos_del_desplegable`, `listas_con_tipos`,
  `tipo_efectivo`), `importacion.py`, `revision.py` y `volcado.py`.
- **Puerto**: `domain/ports/tipos_reclamacion.py` (`TiposReclamacionPort`).
- **Adaptador**: `infrastructure/sigrid/tipos_reclamacion.py`, hijo de
  `AdaptadorCatalogoSigridApi` sin tocarlo, con su consulta en
  `consultas_tipos_reclamacion.py`, y `construir_tipos_reclamacion` en
  `infrastructure/sigrid/fabrica.py`, con la puerta de entorno de las
  ubicaciones.
- **Aplicación**: `application/pipelines/tipos_reclamacion.py`
  (`leer_tipos_reclamacion`, `fuente_de_tipos`), que usan la plantilla, la
  importación y la revisión.
- **Persistencia**: `17_tipo_reclamacion.sql`, `sentencias_bandeja.py` y
  `sentencias_revision.py`.

**Ninguna variable de entorno nueva**, ninguna dependencia, ningún endpoint.

### Lo que no hace

- **No escribe en Sigrid** más de lo que ya escribía F-059: la lectura es solo
  `sql/read`, y el volcado sigue siendo el de F-059.
- **No toca el front**: los textos «Listado», «Sin listado», el motivo nuevo y
  los del panel de volcado van con **F-040**.
- **No traduce el `listado` heredado** a un tipo ni filtra los tipos internos:
  se ofrecen todos los vigentes.
- **No cambia** las consultas de Sigrid que ya existían, ni `ddl.py`, ni los
  `.sql` anteriores, ni el generador de `excel_openpyxl.py`, que recibe
  `Listado` como una lista más.

## Acceso a datos y sistemas externos

| Sistema | Uso | Límites |
|---|---|---|
| `sigrid-api` | **Única** vía al SQL Server de Sigrid. Lectura de la reclamación (dry-run), **gráfico por escritura** (F-012, `POST /api/sigrid/concepto-grafico`: tres filas en dos bases, en una transacción de la pasarela) y **cierre por escritura** (F-009, `sql/write`): `con.est` y una fila en `dbo.log`, en un solo batch transaccional. El destino es **configuración**: `CIERRE_HABILITADO`, `SIGRID_API_BASE_URL`, `SIGRID_API_KEY`, `SIGRID_BASE_DATOS`, `SIGRID_TIMEOUT_S`, `SIGRID_REINTENTOS`, `SIGRID_TIP_RECLAMACION`, `SIGRID_ZONA_HORARIA`, `SIGRID_GRATIPIDE_PARTE`, `GRAFICO_MAX_BYTES`. | Máx. 1.000 filas por petición; el balanceador corta a 230 s. **PUERTA DE ENTORNO**: escribir —el gráfico **y** el cierre, con **la misma** variable— solo se permite con `ENTORNO` en `dev` o `pro` **y** `CIERRE_HABILITADO` encendido, que está **apagado por defecto**. Las dos se comprueban en la fábrica **y en el constructor de los dos adaptadores**, así que componer las piezas a mano tampoco deja escribir desde un puesto de trabajo; y la guardia de red de la suite impide que un test abra la conexión. Encima de eso, `POST /api/cerrar` es **dry-run por omisión** y exige confirmación explícita o auto-cierre guardado. La lectura reintenta lo transitorio; **la escritura no se reintenta jamás**: un tiempo agotado no dice que el ERP no haya escrito. La diferencia entre las dos escrituras: el **cierre** no se puede reintentar solo —lo decide una persona tras mirar el ERP—, y el **gráfico** sí, porque su endpoint es idempotente por tamaño y `sha256`, así que su mensaje de error lo dice. Qué escribimos y qué se rompe si alguien cambia la configuración de escritura de la pasarela: **`docs/INTEGRACION.md`** y `azure-apps/postventa_incidencias.md`. **Desde F-036**, además, **dos lecturas** por `sql/read` del catálogo de una obra —sus unidades de posventa y sus oficios con proveedor—, para generar la plantilla y validar lo importado; se leen **sin `CIERRE_HABILITADO`** ni `ARCHIVO_HABILITADO`, con `ENTORNO` en `dev` o `pro`, y una lista que llega a las 1.000 filas es 409 `catalogo_sin_verificar` (sección «Entrada de incidencias (F-036)»). **Desde F-056**, una **tercera lectura** por `sql/read`, con las mismas puertas y el mismo techo: las ubicaciones válidas de la tipología de cada unidad, para validar lo que se edita o se aprueba en la revisión de la bandeja (sección «Revisión de la bandeja (F-056)»). **Desde F-060**, esa tercera lectura se hace también tras cada importación que registra filas y en `POST /api/revision/normalizar`, para normalizar las ubicaciones; ninguna lectura nueva y ninguna escritura (sección «Normalizar las ubicaciones (F-060)»). **Desde F-071**, la tercera lectura se hace también al descargar la plantilla y al importar, antes de validar, para ofrecer y comprobar las ubicaciones de cada unidad; ninguna lectura nueva y ninguna escritura (sección «Entrada de incidencias (F-036)», «La plantilla»). **Desde F-059**, una **tercera escritura**: la **creación de partes de reclamación** por `POST /api/sigrid/partes-reclamacion`, en lote y con ensayo previo (`commit: false`) de la misma persona; la escritura (`commit: true`) exige además su **propia ventana**, `VOLCADO_HABILITADO`, apagada en el código y **publicada cerrada** en cada despliegue, que no es la del cierre; **no se reintenta**, pero repetirla es seguro porque la pasarela es idempotente por la referencia `PVI-`; y una lectura por `sql/read` para verificar el login de quien vuelca (sección «Volcado a Sigrid (F-059)»). **Desde F-065**, una **cuarta lectura** por `sql/read`, con las mismas puertas y otro techo, 500.000 filas: todas las reclamaciones de la obra, con datos personales que no se guardan (sección «Las reclamaciones de Sigrid en la revisión (F-065)»); y la **guarda del ensayo**, la misma lectura por unidades y sin la `ficha`, sin la que no se ensaya. |
| SharePoint (Graph) | Archivo de los PDF validados. **Mientras estemos en dev**, biblioteca propia en el sitio de **IT** (donde vive la de albaranes), ruta `Postventa/<código de obra>/`. Identidad **app-only** (client credentials) y `httpx` como cliente, igual que `partes`. El destino es **configuración**: `SHAREPOINT_SITE_ID`, `SHAREPOINT_DRIVE_ID`, `SHAREPOINT_CARPETA_BASE`, `GRAPH_TENANT_ID`, `GRAPH_CLIENT_ID`, `GRAPH_CLIENT_SECRET`, `GRAPH_TIMEOUT_S`, `GRAPH_REINTENTOS`. | **PUERTA DE ENTORNO**: subir solo se permite con `ENTORNO` en `dev` o `pro` **y** `ARCHIVO_HABILITADO` encendido, que está **apagado por defecto**. Las dos se comprueban en la fábrica **y en el constructor del adaptador**, así que componer las piezas a mano tampoco deja subir desde un puesto de trabajo; y la guardia de red de la suite impide que un test abra la conexión. Al pasar a producción el archivo se muda a la biblioteca de Posventa, respetando la estructura que ya usan (`Postventa - Documentos / <cod> <OBRA> / PARTES INCIDENCIAS / <UNIDAD> / PARTES FIRMADOS`): es la feature **F-013**, y sale casi gratis porque la ruta es configuración. Qué consumimos y qué se rompe si alguien mueve la biblioteca o revoca el permiso: **`docs/INTEGRACION.md`**. |
| PostgreSQL `psql-albaranes-rs9k2` | Estado de remesas, partes, validaciones, archivo, cierres y preferencias de usuario. **Desde F-036**, también la entrada de incidencias: `importaciones`, `bandeja_incidencias` y `decisiones_equivalencia` (append-only), con texto libre de la propiedad y nombres de proveedor que no salen en ningún log. **Desde F-056**, `revisiones_bandeja` (append-only): una fila por cada acción de revisión, con el `oid` y el correo corporativo de quien actúa, que no salen en ningún log. **Desde F-060**, también revisiones del **sistema** (`sistema:normalizar_ubicacion`), sin DDL nuevo. **Desde F-059**, `volcados_sigrid` (append-only, `16_volcados_sigrid.sql`): un evento por parte y por ensayo o volcado a Sigrid, con el `oid` —que no se lee nunca— y el correo corporativo de quien vuelca, que no salen en ningún log. **Base propia `postventa` y schema propio `postventa`** dentro de ella, con `search_path` sin `public`. El DDL se aplica idempotente al arranque; la base y el rol los crea el humano, nunca la aplicación. | Servidor **compartido** con albaranes y compañía: nunca se tocan parámetros de servidor, autenticación ni almacenamiento, ni se sale del schema propio; los PDF no entran en la base. Qué consumimos, con qué variables y qué se rompe si alguien toca el servidor: **`docs/INTEGRACION.md`**, fuente de verdad que se copia a `azure-apps/`. |
| Gemini | Extracción multimodal y clasificación de firma. | Detrás de `ExtractorPort`. **El proveedor se elige con `IA_PROVIDER` y el modelo con `GEMINI_MODEL`** (por defecto `gemini-3.7-flash`): cambiar cualquiera de los dos es tocar configuración, nunca el pipeline, el dominio ni los puertos. El prompt vive en `config/prompts.yaml`, fuera del código. |
| Entra ID | Autenticación del front y de la tarjeta del portal. | **No existe** grupo de Posventa: hay que crearlo. Hasta entonces, ni el acceso ni la tarjeta se pueden cerrar. |

> **Enmienda del 2026-09-24 (F-013) a la fila «SharePoint (Graph)».** Dice
> «**Mientras estemos en dev**, biblioteca propia en el sitio de **IT**» y
> que la mudanza a Posventa «es la feature **F-013**, y sale casi gratis
> porque la ruta es configuración». Lo primero sigue siendo cierto **hasta el
> corte** (`docs/DESPLIEGUE.md` §9). Lo segundo no lo fue: el humano decidió
> el 2026-09-18 archivar con **la estructura que ya usa Posventa**, cuyas
> carpetas de obra y de unidad crean ellos a mano y no salen de ningún dato
> nuestro, así que hay que **encontrarlas** listando la biblioteca y, si no hay
> ninguna ni parecida, crearlas. Desde el corte, la fila gana:
> `SHAREPOINT_ESTRUCTURA` (`por_obra` o `posventa`),
> `SHAREPOINT_CARPETA_INCIDENCIAS`, `SHAREPOINT_CARPETA_FIRMADOS`,
> `SHAREPOINT_CARPETA_FIRMADOS_ALTERNATIVA` y `SHAREPOINT_CREAR_CARPETAS`; la
> base vacía es la raíz de la biblioteca; hay listados de carpetas (solo
> carpetas, todas las páginas) y creaciones de un nivel; y archivar **lee
> `sigrid-api`** —dos `sql/read` por parte, sin `CIERRE_HABILITADO`—, así que
> la fila de `sigrid-api` gana también esas dos lecturas. La puerta de entorno
> no cambia: listar y crear también exigen `ENTORNO` en `dev` o `pro`.

> **Corrección del 2026-09-25 (F-035, decisión D-5) a la fila «Entra ID».**
> Dice «**No existe** grupo de Posventa: hay que crearlo. Hasta entonces, ni
> el acceso ni la tarjeta se pueden cerrar». **Estaba desactualizada**:
>
> - El grupo **de seguridad `posventa-usuarios` existe** (medido por el líder
>   el 2026-09-25, solo lectura: 7 miembros). Es el que manda crear
>   `docs/DESPLIEGUE.md` §3, el que tiene asignado la aplicación empresarial
>   del front con **asignación obligatoria** desde F-010 (un no miembro
>   rebota: prueba del humano del 2026-08-21, `progress/impl_F-010.md`, T16)
>   y el que exige la tarjeta
>   del portal corporativo (`requiredGroupName: 'posventa-usuarios'`).
> - Existe además un grupo `Postventa` **que no es de seguridad** (9
>   miembros), probablemente el de Microsoft 365 del sitio de Posventa. **No**
>   da acceso al front.
> - **Decisión del humano (2026-09-25): el acceso es «posventa-usuarios, como
>   hoy»**, para el circuito y para el portal de F-035, que lo hereda sin
>   configuración propia. Ampliarlo al departamento sería añadir miembros al
>   grupo o asignar otro grupo a la aplicación en Entra: trabajo del humano,
>   no de una ficha.
> - **La tarjeta ya existe** en `front-portal` y apunta a la raíz del front:
>   desde F-035 aterriza en el portal. Su título y su descripción siguen
>   hablando solo del circuito; la propuesta para cambiarlos **al publicar**,
>   en `front-portal`, está en `docs/DESPLIEGUE.md` §6.
>
> Ningún identificador del grupo, del inquilino ni de la aplicación se
> escribe en este repositorio: viven en Entra y en `front-portal`.

**Prohibido desde local**: escribir en Sigrid (ni siquiera con `commit:false`
contra endpoints que no sean de lectura), escribir en el SharePoint de
Posventa y ejecutar DDL en el PostgreSQL compartido fuera del schema propio.

### Posventa en Sigrid: lo que ya se sabe

Está en `azure-apps/sigrid_tablas.md` (diccionario de la BBDD) y en
`azure-apps/sigrid_api.md` §9. **Se lee antes de diseñar nada contra Sigrid**;
no se duplica aquí.

| Tabla | Qué es |
|---|---|
| `upv` | **Unidad Postventa**: `obride` (obra), `cliide` (propietario), `peride` (contacto) y las fechas de garantía: vicios/defectos, habitabilidad/instalaciones, estructura, escrituración, visita del técnico. |
| `rcp` | **Reclamación** = la incidencia. `upvide` a la unidad, `fec`, `cliide`, `recide` (quien reclama), `tex` (descripción), `motrcp`, `resubi` (ubicación), `texurg` (urgencia), `ofcide` (oficio) y **`solrcp` (solución)**. Clase en `auxrcp`, tipo en `auxtrcp`. |
| `rcpint` | Intervinientes de la reclamación, con `cauave` (causante de la avería). |
| `act`, `tar` | Actividades y tareas colgadas de la reclamación (`act.rcpide`, `tar.rcpide`). |

**`rcp` es una extensión 1:1 de `con`**, así que:

- El **estado no está en `rcp`**: está en `con.est`, con el catálogo en
  `conest` (join por `con.tip = conest.tip AND con.est = conest.est`).
  **Cerrar una incidencia es mover `con.est`** al estado de cierre.
- **Nunca se hardcodea el número de un estado**: es configurable por
  instalación y se resuelve contra `conest`.
- El código legible y el nombre salen de `con.cod` / `con.res`, no de la
  extensión.

### Cómo se cierra hoy una incidencia, a mano

Documentado por Alicia Echevarría (Posventa) en su guía del 2026-08-18, que
vive en `docs/referencia/` (el original `.docx` no se versiona):

1. **Renombra** el parte firmado: `RS26.08 – 0123 PARTE FIRMADO`.
2. Entra en la obra → unidad de obra → busca la incidencia → **gráficos →
   importar → importar desde archivo**, y sube el PDF. Rellena unos datos en
   esa ventana.
3. Vuelve a la incidencia y **cambia el estado a CERRADA** ("Opción 3. Cerrar
   parte"), y confirma el mensaje.

También se puede localizar la incidencia por la **pestaña de reclamaciones**,
sin entrar en la unidad.

### Qué es eso en tablas, y qué implica

El "importar gráfico" son dos tablas:

| Tabla | Papel |
|---|---|
| `gra` | El documento: `ima` (binario), `nom` / `nomori` (nombre), `cod`, `res`, `fec`, `usu`, `gratipide` (clase, catálogo `auxgra`), `guid`. |
| `rcg` | **Gráficos en conceptos**: la N:N que ata el gráfico (`gra`) al concepto (`con`) de la reclamación, con `pos` y `cla`. |

**Cerrar una incidencia a mano son tres escrituras**, y en este orden:
`INSERT` en `gra` con el PDF → `INSERT` en `rcg` vinculándolo a la
reclamación → `UPDATE con.est` al estado de cierre.

**F-009 hace la tercera, y hace además la que no se ve**: la fila de
`dbo.log`, que F-008 midió y que un `UPDATE` a secas se dejaría por el camino.
Las dos van en un solo batch transaccional, así que son las dos o ninguna.

Las otras dos —el gráfico— son **F-012**, y ahí está el obstáculo que conviene
saber el primer día: `sigrid-api` sabe **leer** documentos (`POST
/api/documents/read`) pero **no sabe escribirlos**, `sql/write` no reserva
`ide` con applock ni está pensado para BLOBs, y —lo que de verdad bloquea— el
binario vive en la **base documental**, que la pasarela tiene **fuera de su
lista blanca de escritura a propósito**. F-012 no necesita solo un endpoint
nuevo: necesita una decisión del **dueño de `sigrid-api`** que afecta a todo el
ecosistema. Se propone al humano, no se implementa aquí (regla de LÍMITE DE
SERVICIO).

**F-009, en cambio, NO exige tocar el repositorio `sigrid-api`**: sus dos
sentencias caben en `POST /api/sql/write` tal y como está desplegado, con
`UPDATE` e `INSERT` permitidos y la base de negocio en la lista blanca.

### Alcance del cierre: validar → cerrar → subir el PDF

**Decidido por el humano el 2026-08-26, con lo que F-008 midió delante.** Ya
no está en el aire: el orden es **validar → cerrar → subir el PDF**, y el
último paso es F-012.

Posventa hace hoy dos cosas: sube el PDF a Sigrid como gráfico **y** cambia el
estado. Este servicio hace **lo segundo**, y hace lo primero a su manera: el
parte se archiva en SharePoint con su traza. En Sigrid se mueve `con.est` al
estado de cierre y se escribe la fila de `dbo.log` que el ERP escribiría — las
dos cosas, porque F-008 comprobó que el proceso «Cerrar parte» **no toca nada
más** (ni `con.tiemod`, ni `rcp.solrcp`, ni ninguna fecha).

**La precondición del cierre es propia**: parte apto y archivado. **No se
consulta el gráfico**, y esa es la decisión, no un olvido. El dato que la
justifica: el **98,7 % de las reclamaciones abiertas no tiene gráfico**, porque
subirlo y cerrar son el mismo gesto en el flujo manual. Exigirlo habría dejado
esta feature sin poder cerrar prácticamente nada.

#### RIESGO ACEPTADO · CERRADO el 2026-09-06 por F-012

**Este riesgo ya no está vigente, y no llegó a producirse ni una sola vez.**
F-012 adjunta el parte a la reclamación **antes** del cambio de estado, y el
cierre exige que conste adjuntado para poder ejecutarse: `POST /api/cerrar` con
`commit` y sin gráfico responde **409 sin tocar el ERP**. El texto que sigue se
conserva **en pasado** porque explica por qué el orden es el que es, y porque
la decisión que lo cerró —adjuntar antes que cerrar, sin atomicidad, con orden
más idempotencia— solo se entiende leyendo lo que evitaba.

Lo que se aceptaba, sin adornos y por escrito: **este servicio iba a producir
reclamaciones en estado `CER` sin ninguna fila en `rcg`, algo que no ha
ocurrido ni una sola vez en los 2.365 cierres con «Cerrar parte» desde 2023.**
Aquellos cierres habrían sido, mirando los datos del ERP, anómalos respecto a
todo el histórico reciente. Quien mirara la base lo habría visto.

Lo que lo hace asumible son tres cosas, y las tres tienen que sostenerse:

1. **El parte firmado existe.** Está archivado, con su traza en
   `postventa.archivos` y su clave ajena contra `postventa.partes`. No se
   cierra nada cuya prueba no esté guardada. Lo que falta no es el documento:
   es el documento **dentro de Sigrid**.
2. **El conjunto es localizable y reversible.** La fila de `dbo.log` lleva un
   `tex` propio —`Cerrar parte (postventa-incidencias)`— que identifica
   exactamente nuestros cierres con un solo `LIKE`, y que **sigue empezando por
   `Cerrar parte`** para no desaparecer de los informes de Posventa. Y los
   cierres se deshacen en el ERP: hay 81 precedentes.
3. **Quien confirma lo sabe.** El dry-run advierte explícitamente de que la
   reclamación quedará cerrada sin el parte dentro de Sigrid, y ese aviso se
   pinta **siempre**, antes de que nadie confirme.

**Tenía fecha de caducidad, y se cumplió**: la anomalía desaparecía cuando
**F-012** subiera el PDF, y F-012 se implementó **antes** de ejecutar el primer
cierre real (decisión del humano del 2026-09-06, orden (b) del `design.md` §13
de aquella feature). Así que el circuito reproduce lo que hace Posventa desde
el primer cierre, y esta sección se queda como registro de la decisión.

> Lo que le esperaba a F-012, escrito antes de saber cómo acabaría: el binario
> del gráfico vive en la **base documental** del ERP, y la configuración
> desplegada de `sigrid-api` tenía la base de negocio como **única** escribible.
> Subir el PDF a Sigrid no tenía por dónde hacerse: hacía falta una decisión del
> dueño de `sigrid-api`, que afecta a todo el ecosistema.
>
> **La tomó él, y está desplegada**: su F-004 expone
> `POST /api/sigrid/concepto-grafico`, el único camino por el que se escribe en
> la documental, mergeado en `dev` el 2026-09-06. F-012 lo consume como
> `remesas` o `partes` consumen `sql/read`, y no cruza ninguna frontera. Lo que
> sigue siendo ajeno son sus App Settings `SIGRID_DOCUMENT_*`, declaradas como
> **precondición** en `docs/INTEGRACION.md` §6.

### Lo que F-008 confirmó contra el ERP real (solo lecturas)

Las cuatro preguntas abiertas están **resueltas y medidas**, y el detalle vive
en `docs/referencia/03_modelo_posventa_sigrid.md`. No se duplica aquí; el
resumen es:

- **El tipo de concepto de la reclamación y sus estados**, con el de cierre
  identificado por su **código** `CER`. El número es configuración de la
  instalación y se resuelve en ejecución.
- **`con.cod` es entero el código de la reclamación** y es único dentro del
  tipo: 23.063 códigos distintos en 23.063 conceptos. En Sigrid va con barra;
  en el nombre del fichero, con guion.
- **Qué escribe «Cerrar parte»**: `con.est` y una fila en `dbo.log`. Nada más.
  Ni `con.tiemod`, que es lo más contraintuitivo de todo el hallazgo.
- **Hay dos tablas de gráficos, en dos bases distintas**, y el binario está en
  la documental. Es lo que condiciona a F-012.

## Infra y despliegue

- **Front**: Azure Static Web App sirviendo `services/postventa-front/`, con
  auth de Entra en `staticwebapp.config.json` y la Function App enlazada.
- **Backend**: Azure Function App (Python), desplegada desde
  `services/postventa-api/`.
- **Scripts** en `infra/`, re-ejecutables, en PowerShell, siguiendo el
  patrón de `partes/infra`.
- **Secretos**: en App Settings con referencia a Key Vault. `.env` es solo
  local y **nunca** viaja al despliegue ni a git.
- **Desarrollo local**: `func start` para el backend y el `dev_server.py` del
  front con proxy a `/api/*`, igual que en nóminas.

### Los recursos, y dónde vive cada uno (F-010)

Grupo de recursos **propio**, como `partes`. Los nombres se declaran en **un
solo sitio**, `infra/00_vars_postventa.ps1`: cambiar uno es cambiar una línea.

| Recurso | Nombre | Región |
|---|---|---|
| Grupo de recursos | `rg-postventa-dev` | `spaincentral` |
| Function App (Flex Consumption, Python) | `func-postventa-dev` | `spaincentral` |
| Cuenta de almacenamiento | `stpostventadev` | `spaincentral` |
| Key Vault **propio** | `kv-postventa-dev` | `spaincentral` |
| Identidad gestionada | `id-postventa-dev` | `spaincentral` |
| Log Analytics | `log-postventa-dev` | `spaincentral` |
| Application Insights | `appi-postventa-dev` | `spaincentral` |
| Static Web App (SKU Standard) | `swa-postventa-ruesma` | `westeurope` |

Se **reutiliza** y no se crea: `psql-albaranes-rs9k2`, que vive en el grupo de
recursos de albaranes y no es nuestro.

### Por qué el front está en otra región que el backend

**No es una elección**: la Static Web App **no existe en `spaincentral`**. El
backend se queda en `spaincentral` porque ahí está el PostgreSQL. El salto
entre regiones se paga en latencia y se descuenta del presupuesto de abajo.

### El presupuesto de 45 segundos

El proxy de la Static Web App **corta cualquier petición a los 45 s**. Es un
límite de la plataforma —`azure-apps/portal.md` §9, aprendido con la app de
nóminas—, y manda sobre los tiempos de espera del proyecto:

```
IA_TIMEOUT_S / GRAPH_TIMEOUT_S = 35 s  →  TIMEOUT_PETICION_MS = 40 s  →  proxy = 45 s
```

**Cada capa cede antes que la de fuera**, y ese es el criterio, no los números.
Así quien aborta es el front —que sabe reintentar y liberar la plaza de la
cola— y no el proxy, que devuelve un error opaco que nadie ha generado y deja
la llamada a la IA viva por detrás gastando cuota.

El peor caso medido del circuito (F-010, T2, con una remesa real de 22 partes)
es **6,5 s** en `/api/extraer` con seis peticiones vivas. Los 35 s son colchón
para lo que no se puede medir en local: el salto de región, el arranque en frío
y un mal día del proveedor de IA.

El `functionTimeout` de cinco minutos de `host.json` **no es** el límite que
aprieta: es el techo de la Function, no el del proxy.

### Los endpoints están en `ANONYMOUS`, y es deliberado

Con un backend enlazado, la Static Web App autentica al usuario y reenvía la
cabecera `x-ms-client-principal`; **no** una clave ni un token que la Function
pueda exigir. `auth_level=FUNCTION` rompería el front. El control de acceso
está en capas y ninguna vive en el `auth_level`: grupo de Entra con asignación
obligatoria, **ventana de escritura** de `/api/archivar` (`ARCHIVO_HABILITADO`,
apagado por defecto en el código; hasta el 2026-09-22 se desplegaba apagado y
desde el 2026-09-23 el despliegue lo publica encendido salvo con
`-VentanasCerradas`, por decisión del humano), tope de gasto en el proveedor de IA y, si resulta
compatible, restricción de acceso público. Está explicado en la cabecera de
`services/postventa-api/function_app.py` y en `docs/DESPLIEGUE.md` §4.

El runbook completo del despliegue está en **`docs/DESPLIEGUE.md`**.
