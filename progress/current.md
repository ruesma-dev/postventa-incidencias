<!-- progress/current.md -->
# Sesión activa

> ## F-064 · OK del humano y merge a `dev` (líder, 2026-11-27)
> OK de la PARADA 2 y aceptación escrita de S14, S15 y S16 como equivalentes («ok a todo», 2026-11-27; anotada en
> `progress/mutacion_F-064.md` y `progress/review_F-064.md`). Mergeada en `dev`. Pendiente: T-B4 (el humano sube
> `dev` y `azure-apps` y publica el front), T-B5 (el líder verifica la 0677 en solo lectura) y el cierre (`done`).

> ## F-064 · `human_review` (líder, 2026-11-26)
> B1, B2 y B3 hechos por el implementer y APROBADOS (`progress/review_F-064.md`; C-B3-1 resuelto en `f62f213`).
> T7: `init.sh` en verde sobre `d5be510` (2202 / 1604 / 632). Pendiente del humano: la aceptación escrita de los
> equivalentes S14, S15 y S16 (`progress/mutacion_F-064.md`) y el OK de la PARADA 2; después merge a `dev`, T-B4
> (publicar el front) y T-B5 (verificar en la 0677). `azure-apps` `71aab54` sin push. El rojo intermitente de
> `test_f059_r9_timeout…` (arnés, de tiempos, con carga) salió en dos de cinco pasadas; pasa solo.

> ## F-064 · `in_progress` · spec aprobada por el humano el 2026-11-26 (líder)
> Revisión contra `dev` del spec-author (`ec8fc71`, `progress/spec_F-064.md`) y R-1 = (a), R-2 = (a) decididas por el
> humano (`ca58b8c`). Siguiente: Bloque B1 (T1, T2) al implementer; un bloque por encargo y parar.

> ## F-066 al backlog y F-064 en revisión de spec (líder, 2026-11-26)
> F-066 pasa de `blocked` a `pending` por decisión del humano («la f66 pasala a backlog»); su trabajo sigue en
> `feature/F-066-mudanza-posventa` (Bloque 2 sin review; ver la entrada de F-066 más abajo). F-064 (`spec_ready`, spec
> aprobada el 2026-10-21): la rama trae `dev` 7c9b89c (`a33c161`) y el spec-author la revisa contra lo cerrado desde
> entonces (F-065, F-038, F-040, F-072) antes de lanzarla; vuelve al humano si cambia alguna decisión aprobada.

> ## F-040 · CERRADA y en `dev` (líder, 2026-11-24)
> T5.3 (503 con la ventana cerrada), T5.4 (`RS26.11/0091`, SAT, tipo 0003; ventana abierta por el humano y cerrada
> por el líder), T5.5 y T5.6 (el parte no se anula, por decisión del humano). T6 (R57) y T6 bis (R58) del
> implementer, review corta APROBADO; T7 en `progress/history.md`. Pendiente del humano: push de `dev` y de
> `azure-apps` (`be26951`, con `64f8ace` de `dedicacion`, ajeno) y publicar el front (T6 lo cambia). Falta
> OK del humano el 2026-11-25: `ok_humano` y `fecha_cierre` anotados en `harness/features.json`. T5 bis (0677)
> queda aparte (P-3).

> ## F-040 · `in_progress`: Bloque 1 bis APROBADO y en `dev` (líder, 2026-11-20)
> Spec aprobada por el humano el 2026-11-19 (D-1..D-8 = (a), `design.md` §12). T8 (líder), T9–T11 (implementer,
> mutación 50/50) y review APROBADO (`progress/review_F-040.md`). Mergeado en `dev`. Siguiente: T12 (humano,
> publicar el front), después T5.3–T5.6 en la 0626 con la escritura real solo con su OK expreso (R69).

> ## Arreglos integrados en `dev` (líder, 2026-11-20), pendientes de publicar el backend
> - `Ajustes` sin secretos en `repr` (`5e44232`), review APROBADO.
> - Nombre del proveedor recortado en la edición y en `_pares` (función de dominio `nombres_de_los_pares`), review
>   APROBADO en segunda vuelta (`progress/review_fix_proveedor_nombre_recortado.md`). Oficio y unidad, sin
>   arreglar: a decisión del humano.

> ## F-072 · CERRADA (líder, 2026-11-18)
> T24 y T26 en verde en producción (`progress/impl_F-072_despliegue.md`), T27 y T28 hechos:
> F-072 `done`, resumen en `progress/history.md`. F-040 sigue `blocked` (aparcada por el humano)
> pero ya sin la dependencia de F-072: T5.4 puede hacerse. Siguiente propuesta al humano:
> actualizar la spec de F-040 (textos de Q-11, tipo, motivo) y retomarla.

> ## F-072 · T23 y T25 (líder, 2026-11-18)
> T23: merge `a269341` a `dev` en `postventa-merge`; `bash harness/init.sh` en verde en `dev`
> (2201 / 10365 / 911 passed). T25: `azure-apps` 31334dd (`postventa_incidencias.md` y la tabla de
> consumidores de `sigrid_api.md`, que está en §10, no en §8.9), sin push. Pendiente para T27:
> `docs/INTEGRACION.md` dice «DDL al arrancar» (l. ~737; es en la primera petición que abre la base)
> y «sin desplegar» (l. 411, 2077); `progress/impl_F-072.md` está en el tope (220/220): las notas de
> T24 y T26 irán en `progress/impl_F-072_despliegue.md`. Siguiente: T24 y T26 (humano).

> ## F-072 · T22 cerrada (líder, 2026-11-18)
> Campaña serie de la feature VÁLIDA: 41 evaluados, 38 muertos, 3 supervivientes de veracidad
> (`importacion.py:604`, `importar.py:218`, `plantilla.py:92`) declarados EQUIVALENTES
> (`progress/mutacion_F-072.md`, 1db3049/5bd518c), review APROBADO condicionado
> (`progress/review_F-072_t22.md`, c860367). **Aceptación escrita del humano, 2026-11-18, en el
> chat: «acepto»** (respuesta a «acepto los 3 equivalentes de F-072»). RM7 del líder: 3/3 muertos.
> `ARNES_SIN_CACHE=1 bash harness/init.sh` en verde sobre c860367 (2202 / 10377 / 911 passed,
> cobertura 158/158). Siguiente: T23 (merge a `dev`).

> ## F-072 · `in_progress` · 2026-11-17 · T13 en verde; OK del humano a la mutación a mano por bloque
> **T13 (humano, 2026-11-17)**: `infra\pruebas_bbdd_efimera.ps1` repetido tras `201b8f6`: **120 passed**.
> **OK del humano (2026-11-17, en el chat: «ok, t13 hecha y 120 passed»)** a la propuesta (b) del líder: en los
> Bloques 4–6 la mutación se cierra con la tabla a mano del implementer reproducida por el reviewer (sin campaña
> por bloque, que tarda ~4 h y la invalidan los tests de tiempo `test_f036_r115_*` bajo carga), y una única
> campaña de la feature entera en T22 con menos workers.

> ## F-072 · `in_progress` · 2026-11-17 · OK del humano al veredicto a mano del Bloque 3; T13 en rojo
> **OK explícito del humano (2026-11-17, en el chat: «a ok a cerrarla»)** a cerrar la mutación del Bloque 3 con el
> veredicto a mano en lugar de una campaña válida (condición de `progress/review_F-072_bloque3.md` §5 para C4 bis).
> **T13 (humano, base efímera)**: 119 passed, 1 failed: `test_f072_r17_el_ddl_dos_veces_sobre_filas_de_f036_y_f056`
> lee con `RepositorioRevisionPostgres.situacion` (que ya pide `r.tipo_reclamacion`) **antes** de aplicar el DDL
> sobre la base a la que le ha quitado la columna → `UndefinedColumn`. Fallo del test de T12, no del DDL; se corrige
> y el humano repite T13.

> ## F-072 · `in_progress` · 2026-11-16 · Bloque 3: veredicto de mutación a mano (decisión del líder)
> Dos campañas del Bloque 3 salieron NO VÁLIDAS solo porque un test de tiempo de F-036 (`test_f036_r115_*`, tope de
> 1 s, `tests/test_f036_excel_lector.py`) se pone rojo con varias suites a la vez; la segunda (4 workers, `c2f842e`):
> 30/30 muertos, 0 timeouts. El humano pidió el 2026-11-16 terminar F-072 cuanto antes: el líder acepta como veredicto
> del Bloque 3 la tabla a mano de `progress/mutacion_F-072_bloque3.md` (24/24 muertos con el test que mata cada uno)
> y lo somete a la review del Bloque 3. Los tests de tiempo de F-036 bajo carga quedan como deuda fuera de F-072.
> Bloque 4 arranca en paralelo en un worktree aparte.

> ## F-072 · `in_progress` · 2026-11-15 · Bloque 2 desbloqueado con la opción (b) del humano
> T4 `143802a` y T5 `fd0673d`. Los 7 rojos de F-056 (detalle en `progress/impl_F-072.md`, «Bloque 2») se cierran con
> (b): los 3 HTTP de aprobar editan con un código de la lista que aún compone el HTTP (citado con R22/R24; el Bloque 6
> los vuelve a tocar), r27 y r29 citando R24/R25, y la mención de `tipo_fuera_de_sigrid` en `docs/ARCHITECTURE.md`
> adelantada a este bloque. Descartadas (a) (R24 opcional en `decidir`) y (c). `_mismos_valores` por tipo efectivo
> queda para la review del Bloque 2.
> **Implementer (2026-11-15)**: (b) hecho en `0fb864e`; suite de api `10045 passed, 353 skipped`; T4 y T5 marcadas
> (`9b22088`). Un superviviente real a mano (`revision.py:856`, lista de vigentes vacía) cerrado con un test (`85d3c36`).
> Campaña `progress/mutacion_F-072_bloque2.md`: 24 generados, 16 evaluados y 8 descartados a mano, 0 supervivientes.
> Siguiente: review del Bloque 2 (líder; T6 sin marcar).

> ## F-072 · `in_progress` · 2026-11-15 · desbloqueada; Bloque 1, relanzando la mutación de T3
> T1 RED `50efef2` y T2 GREEN `0a3ed7e`. El bloqueo de T3 (13 tests de «configuración que falta» que veían el `.env`
> volcado a `os.environ` por `volcar_variables` del arnés 1.10) se resolvió con la opción (a) del humano: arreglo de
> tests en `fix/tests-configuracion-sin-entorno` (`a18956e`, informe `progress/impl_fix_tests_config_entorno.md`;
> `conftest.py` quita del entorno las variables de `Ajustes` en cada test; 11 tests frágiles más de F-006/F-013/F-031/
> F-051 cubiertos), `init.sh` verde (raíz 2202, api 9932, front 911), mergeado en `dev` `05c8a5a` y traído a F-072
> `299f21c`. **Pendiente de proponer para `arnes-base`**: que `volcar_variables` sea opt-in.
> **T3 relanzada (implementer)**: 5 mutantes, 5 muertos, 0 supervivientes (`progress/mutacion_F-072_bloque1.md`).
> Siguiente: review del Bloque 1 (líder).

> ## F-072 · `in_progress` · 2026-11-15 · spec aprobada por el humano; siguiente, Bloque 1
> `specs/F-072-tipo-reclamacion-sigrid/`, base fija `dev` `6994cb0`. **T0 (líder, solo lecturas, 2026-11-15)**:
> Q-1 `dbo.auxtrcp` tiene 4 tipos, todos vigentes (`0001` PREVENTA, `0002` PRIMER LISTADO POSTVENTA, `0003` POST VENTA,
> `0004` VISITA DE CORTESIA; catálogo, no datos personales); Q-2 la bandeja tiene 285 `primero`, 4 nulos y ningún
> `segundo` (288 sin volcar); Q-3 `postventa_app` es dueño de `bandeja_incidencias` y `revisiones_bandeja` y es el rol de
> la sesión. **Decidido por el humano el 2026-11-15**: Q-1..Q-11 la opción (a) (`design.md` §12). Implementación un
> bloque por encargo, con review al final de cada uno; se para antes del Bloque 8 (despliegue y T26 en la 0677).

> ## Arnés · caché de suites ajustada · 2026-11-13 · mergeado en `dev`
> `harness/servicios.json` con `depende_de` y `ejecutar_siempre` (inventario, ampliación (b) y recorte de F-059/F-060/F-065
> aprobados por el humano). Detalle en `progress/impl_arnes_servicios_cache.md`. Con caché, `init.sh` ejecuta igualmente
> 36 rutas de `api` (~2 min) y 5 de `front`. **Pendiente para `arnes-base`** (no portado, el humano no lo ha pedido):
> `tests/test_f059_ejecucion.py::test_f059_r9_timeout_mata_el_arbol_y_no_es_rojo` es intermitente con la máquina
> cargada (`timeout_s=3`; el nieto no llega a escribir su pid); falló una vez el 2026-11-13 y pasó en 3 repeticiones.
> Siguiente: F-072, con su rama sacada en la carpeta principal para arrancar ya con el arnés 1.10.

> ## Arnés 1.10.0 · instalado · 2026-11-13 · mergeado en `dev`
> Desde la 1.5.2 (con parches). Detalle en `progress/arnes_1.10.md`. Review APROBADO e `init.sh` en verde. El humano
> aprobó `rigor.local.json` (`critico` por defecto, 8 workers) y el `critico` de la 1.10 (cobertura 90 %, mutación
> muestreada). Ninguna feature en curso. Siguiente: el ajuste de `harness/servicios.json` (caché de suites) en su rama;
> después F-072 y luego retomar F-040.

> ## F-038 · `done` · 2026-11-12 · mergeada en `dev` `eca6ae3`, front publicado y verificado (T10)
> Detalle en `progress/history.md` y `progress/impl_F-038.md`. Ninguna feature en curso. Pendientes del humano:
> comprobaciones 2–4 de T14 de F-071; cerrar F-058 y retirar su worktree si lo aprueba. Siguiente según el
> backlog: F-072, luego retomar F-040 (Q-3 de F-071).

> ## F-071 · `done` · 2026-11-10 · mergeada en `dev` `c201f29`, backend publicado y verificado (T16)
> Detalle en `progress/history.md` y `progress/impl_F-071.md` «Bloque 5». Pendientes del humano: comprobaciones 2–4
> de T14; cerrar F-058 y retirar su worktree si lo aprueba.

> ## F-071 · (histórico de la sesión) · 2026-11-06 · URGENTE (prioridad 1) · spec aprobada por el humano
> **Bloque 4 · T11 hecha (2026-11-09, implementer):** `docs/ARCHITECTURE.md` y `docs/INTEGRACION.md` al día (R46),
> con `test_f071_documentacion.py` y `test_f071_alcance_cerrado.py` (R42, R43, R45) en verde. La cabecera de
> `INTEGRACION.md` (fecha y «Última feature que lo tocó») **no se tocó**: la fija `test_f065_documentacion.py` y la spec
> no la pide; queda para el líder al desplegar, con `azure-apps/`. Siguiente: T12 (líder). Detalle en
> `progress/impl_F-071.md`, «Bloque 4 · T11».
> **Tanda 2 en curso (2026-11-06, implementer):** T7 RED (`80abee2`), T8 GREEN (`862b384`) y T9 adelantada
> (`266e384`) hechas: plantilla e importación leen las ubicaciones de Sigrid por unidad y no leen las decisiones;
> migración de F-036 retirada. **Tanda 2 terminada**:
> - `init.sh` en verde: 9860 passed, 447 skipped; cobertura 100 % de 232 líneas.
> - Mutación de los Bloques 1–3: 66 mutantes, 62 muertos y 4 vivos. De los 4, uno se cierra con un test
>   (`d0dc548`) y los otros 3 son equivalentes, **pendientes de que el humano los acepte**.
> - Siguiente: review de los Bloques 1–3 (la encarga el líder) y después el Bloque 4.
> Detalle en `progress/impl_F-071.md` y `progress/mutacion_F-071.md`.
> **El humano aceptó por escrito el 2026-11-09 los 3 mutantes equivalentes** (`excel_openpyxl.py:401` `+3`, `:405` `−2`,
> `:426` `+=4`; C-1 de la review): siguiente, re-review de los Bloques 1–3 y luego el Bloque 4 (T11, T12).
> **El humano aceptó por escrito el 2026-11-06 la desviación de §7.3** (dos párrafos); anotada en el informe y en `design.md`.
> **Tanda 1 hecha (2026-11-06):** T4 RED y T5 GREEN, el generador v2 con `INDIRECT`. Detalle y recuento de rojos en
> `progress/impl_F-071.md`, «Tanda 1». **Desviación anotada para el humano:** el párrafo de §7.3 («Las listas salen de
> Sigrid…», 276 caracteres) va partido en dos y dice «Los desplegables de unidad, ubicación, oficio y proveedor salen de
> Sigrid…», porque «las listas» incluiría Urgencia y Listado, y R16 pide no decir que salen de Sigrid. Queda la tanda 2.
> **Opción (d) aprobada por el humano el 2026-11-06:** un solo GREEN para los Bloques 1–3 (T2 ya hecha, T5 y T8, con T9
> adelantada), en dos tandas seguidas. Tanda 1: T4/T5 (generador v2). Tanda 2: T7/T8 y T9. Entre tandas la suite puede
> estar en rojo. Al final: `init.sh` en verde, mutación de todo lo cambiado y una sola review. Lo de abajo ya está resuelto.
> **Bloqueada otra vez en T2 (2026-11-06):** con (b) el dominio queda en verde, pero la suite no: hay 230 rojos en 12
> ficheros, porque la importación no tiene ubicaciones de Sigrid hasta T8 y la migración de F-036 depende de los grupos.
> Propuestas (d) juntar el GREEN de los Bloques 1–3 (recomendada), (e) adelantar la lectura de T8 y T9, o (c), en
> `progress/impl_F-071.md`, «T2 con la opción (b)». Trabajo en el commit «F-071 T2 (a medias)». T3 sin lanzar.
> **Desbloqueada: opción (b) autorizada por el humano el 2026-11-06** (T2 con el mínimo imprescindible en los
> llamadores para mantener la suite en verde; T3 con la suite en verde). Lo de abajo es el bloqueo ya resuelto.
> **Bloque 1 (implementer, 2026-11-05): T1 RED hecha (`89a01d1`); T2 y T3 bloqueadas.** T2 cambia solo el dominio
> y rompe a sus llamadores de los Bloques 2 y 3 (`plantilla_yaml.py`, `excel_openpyxl.py`, `paso_importacion.py`,
> `plantilla.py`, el puerto): suite en rojo, y la mutación de T3 (suite entera) no mediría nada. Opciones (a)/(b)/(c)
> y recomendación (b) en `progress/impl_F-071.md` «Bloqueo de T2–T3». Decide el líder o el humano.
>
> Plantilla de incidencias con TODOS sus desplegables de Sigrid al descargar (petición del humano del 2026-11-04).
> Spec en `specs/F-071-plantilla-desde-sigrid/` (worktree `postventa-f071`, rama `feature/F-071-plantilla-desde-sigrid`,
> **rebasada sobre `dev` `ed935ad` el 2026-11-05**). **El estado del backlog se lleva en esta rama mientras esté en curso.**
> Absorbe F-058. Respuestas del humano (2026-11-05) a Q-1..Q-13 de `progress/spec_F-071.md`: todas según
> recomendación, con estos matices: **Q-2** la urgencia sigue en el YAML de momento; el humano pasará una lista
> interna de prioridades que la sustituirá. **Q-3** tipo de reclamación en ficha aparte **F-072**, orden
> F-071 → F-072 → F-040; en blanco = `0002`. **Q-7** se normalizan mayúsculas en todas las columnas.
> Siguiente: spec-author incorpora las decisiones; luego T0 (prueba manual de los prototipos, humano) y Bloque 1.
>
> F-040 aparcada (`blocked`, sin fallo) el 2026-11-05; motivo y punto de retorno en su `blocked_by`.
> El humano aceptó por escrito M4 y M5 de T6a, miga de pan sin enlace y tarjeta «En producción» (2026-11-05).

> ## F-065 · `done` · 2026-10-31 · desplegada desde `dev` `ed590bd` y verificada en solo lectura
> Bloques A1 a A6 aprobados (mutación 182/182, cobertura 100 %, review final APPROVED); merge a `dev` en `ed590bd`,
> publicada por el humano el 2026-10-31. T-A11 a T-A17 pasan (`progress/impl_F-065.md` «Bloque A7»). **T-A18 aplazada
> por el humano a F-040** (no había candidatas aprobadas). `azure-apps` al día en local (`03adbd6`), sin push. Para
> F-064: `motivo` y `urgencia` de la ficha llegan como texto en blanco, no `null` (coherente con la spec).

> ## F-040 · `in_progress` · 2026-10-31 · T0: base fija `dev` `7cc0bbb`; el spec-author concilia con F-065
> **El estado del backlog se lleva en la rama de F-040 mientras esté en curso** (worktree `postventa-f040`).
> Spec conciliada con `dev` en `b86e876` (worktree `postventa-f040`). Humano, 2026-10-28: C-2 el volcado de la VILLA 15 no es
> tarea de la ficha; C-4 botón «Registrar» que sincroniza con Sigrid (F-065) antes de ensayar y volcar; el resto como recomendó
> el spec-author. Siguiente: traer `dev` (`ed590bd`) a su rama y Bloque 1 (implementer). **Recoge T-A18 de F-065**: en el
> primer ensayo real de la 0677, una incidencia `choca` sin confirmar sale `conflicto_sin_confirmar` y confirmada `previsto`,
> con la línea `F-065 guarda del ensayo` sin códigos `RS` ni texto.
> **2026-10-31 · T0 (spec)**: base fija `f97ec6e`; spec conciliada con el contrato implementado de F-065 (T-A18 como
> T5 bis). Esperan al humano **P-1 a P-3** (`progress/spec_F-040.md`, «Conciliación con F-065»). Falta `init.sh` (líder).
> **2026-10-31 · Bloque 1 (implementer)**: T1 RED y T2 GREEN hechos (panel en `bandeja.html`, `js/volcado.js`, cuatro
> funciones en `js/api.js`, composición en `appRevision`, README y ARCHITECTURE); suites del front en verde. T3 hecha: 82 mutantes
> a mano, 1 vivo equivalente (V3) para aceptación del humano. Review: CHANGES_REQUESTED (C-B1-1, C-B1-2); corregidas con RED, 12/12 mutantes muertos, a la espera de re-review. Pendiente fuera del encargo: `azure-apps/postventa_incidencias.md` (R58). Detalle en `progress/impl_F-040.md`.

> ## F-066 · `pending` desde el 2026-11-26 (antes `blocked`, aparcada, sin fallo) · 2026-10-27 · espera a que termine F-040
> **Aparcada por el humano el 2026-10-27** para hacer F-040. Bloque 1 y T3 hechos y APROBADOS (lote versionado
> `config/mudanza_f066.yaml`, 358 + 10). **Bloque 2 (T4–T6)** implementado en la rama F-066 (`57a3eb0`..`38d1c73`),
> mutación 27/27 muertos (`progress/mutacion_F-066_bloque2.md`), **sin review**: al retomar, el implementer cierra su
> informe si no lo dejó, review del Bloque 2 y después Bloque 3. La rama F-066 está en la carpeta principal.
>
> Mudanza a Posventa de los 358 partes de la 0677 archivados en IT, y archivado sin cierre de los 10 que quedaron sin
> archivar (6 aptos; 4 no aptos, tras aprobarlos una persona). Clasificación en solo lectura y decisiones del humano en
> `progress/explore_mudanza_IT.md` y en la ficha. Rama `feature/F-066-mudanza-posventa` desde `dev` `f7f63da`, en la
> carpeta principal (el worktree `postventa-f066` se retiró el 2026-10-27: no tenía los venv). El estado del backlog
> se llevó en esa rama hasta el 2026-10-27. Grupo A (T30) cuando el humano quiera. T0: el «F-038 `done`»
> queda dispensado por el humano (2026-10-26: «Aparcar F-038 y empezar F-066»).


> ## F-038 · `blocked` (aparcada, sin fallo) · 2026-10-26 · espera T7 del humano
> **Aparcada por decisión del humano el 2026-10-26** para empezar F-066 (máximo una `in_progress`). No hay ningún
> fallo: solo espera **T7** (MANUAL del humano, comandos abajo). T6 está **hecha** (2026-10-21, `4dc8c54`). Con T7
> hecha, se retoma con T8–T11 y F-066 pasa a `blocked` o ya está cerrada.

> ### F-038 · histórico · 2026-10-20 · paso 1: poner la spec al día con `dev`
> **Pendientes MANUAL del humano (C-B1f-10, review final del Bloque 1)**, con su comando exacto; el detalle de cada
> paso está en `specs/F-038-bandeja-revision/tasks.md`, Bloques 2 y 3. Precondición: review final del Bloque 1 APPROVED
> y `bash harness/init.sh` en verde (el líder).
> - **T6 · Publicar la página.** El líder hace el merge normal a `dev` desde un worktree aparte; el push, el humano.
>   Después, el humano publica el front desde un worktree limpio de `dev`, en la raíz del repositorio principal y
>   **siempre con `-SoloFront`** (el modo completo regenera el secreto de cliente):
>   ```
>   git worktree add --detach ..\postventa-publicar dev
>   powershell -ExecutionPolicy Bypass -File ..\postventa-publicar\infra\desplegar_front.ps1 -SoloFront
>   git worktree remove ..\postventa-publicar
>   ```
>   Se anota el commit publicado en `progress/impl_F-038.md`. En el mismo trabajo, el líder pone al día
>   `azure-apps/postventa_incidencias.md` con la página nueva (R20).
> - **T7 · Verificar en producción**, en el front publicado, sin nombres ni correos en las notas. Foto de antes y de
>   después de las reclamaciones de la 0677 (la raíz de la pasarela y la base, como en las fotos de F-059; pide la clave):
>   ```
>   powershell -ExecutionPolicy Bypass -File infra\24_ubicacion_sigrid.ps1 -CodigoObra 0677 -SigridBaseUrl <raíz de la pasarela> -SigridBaseDatos ruesma
>   ```
>   Entre las dos fotos, los pasos 2 a 9 de T7: carga en caliente de `bandeja.html?obra=0677` y su resumen contra
>   `GET /api/revision`; la fila de prueba «PRUEBA F-038 - DESCARTAR», que **tiene que acabar `descartada`**; las
>   revisiones del sistema y un valor fuera de catálogo; la volcada `RS26.10/0074` de la 0626 en solo lectura;
>   concurrencia en dos pestañas; guarda de salida; el enlace de `importar.html`; sin correos ni `oid` en la consola ni
>   en el almacenamiento. Los recuentos de la foto no cambian.
> - **N11 aceptado como equivalente por el humano, por escrito, el 2026-10-20** («Sí, lo acepto»): en `abrirDetalle`,
>   `historialRevision(this.abierta)` frente a `historialRevision(incidenciaId)`, que valen lo mismo sin `await` entre
>   la asignación y la llamada.
> Rama `feature/F-038-bandeja-revision` **nueva** desde `dev` **`87a03f3`** (base fija: F-056, F-060 y F-059 cerradas y
> mergeadas). La rama anterior (spec del 2026-10-06 sobre `349ba06`) queda como `archivo/F-038-spec-2026-10-06`; su
> spec se trae tal cual; worktree `postventa-f038` retirado. Orden aceptado por el humano (2026-10-20): rama → spec-author
> concilia → el humano da el OK → implementer por bloques con review en cada uno.
> - Repaso del líder (2026-10-20), lo que la spec no recoge: estados `volcada` y `en_duda`, objeto `volcado` y 409
>   `accion_no_permitida` (F-059; `activas` excluye ya las volcadas); motivo `ubicacion_fuera_de_lista`, revisiones del
>   sistema `sistema:normalizar_ubicacion` y la ruta `POST /api/revision/normalizar` (F-060); `catalogo.pares`, marcas
>   `oficio_ambiguo`/`proveedor_ambiguo`, motivos `par_fuera_de_la_obra` y `proveedor_ambiguo`, 400 `sin_cambios`
>   (F-056); la dependencia de F-056 ya cumplida; F-057 también toca `importar.html`.
> - **Conciliación hecha (spec-author, 2026-10-20)**: `specs/F-038-bandeja-revision/` puesta al día con `87a03f3`
>   (marcas «Conciliado 2026-10-20», R20–R26 nuevos, `design.md` §10); informe en `progress/spec_F-038.md`. Ninguna
>   decisión aprobada cambia y no hace falta tocar `services/postventa-api`.
> - **Decisiones del humano (2026-10-20) aplicadas; conciliación cerrada**: Q-6 (b) ampliada (la presentación del volcado,
>   R54 de F-040, pasa a F-038: R21; sin acciones sobre `volcada`/`en_duda`), Q-7 a Q-10 como se recomendaban. `tasks.md`
>   repartida en Bloques 1, 1 bis, 1 ter (volcado) y 1 quater (mutación). **Siguiente**: implementer, Bloque 1. Pendiente
>   fuera de F-038: conciliar F-040 (soltar su R54) y la ficha nueva «editar o anular partes ya volcados» (el líder).
> - **Bloque 1 hecho (implementer, 2026-10-20)**: T1 `7c4598f` (RED) y T2 `77122eb` (`js/revision.js`, tres funciones
>   en `js/api.js`, `ErrorApi.detalle`). Suite JS 829/829, pytest del front 815 passed. Informe, decisiones y dudas
>   (D-a, D-b) en `progress/impl_F-038.md`. **Siguiente**: review del Bloque 1 e `init.sh` del líder (P-4).
> - **Bloque 1 bis hecho (implementer, 2026-10-20)**: T1 bis `fa433f5` (RED), T3 `7d9b926` (`bandeja.html`,
>   `Portal.PAGINAS`, README, ARCHITECTURE) y T4 `7b44fed` (enlace de `importar.html`). Front 865 passed, JS 858/858,
>   raíz 19 passed. Cambios a propósito en tests de F-035 (listas a cinco páginas, tres controles a `impresion`, guardia
>   de la tira por Q-10, huella de `importar.html`), cada uno con su porqué en `progress/impl_F-038.md`. **Siguiente**:
>   review del Bloque 1 bis e `init.sh` del líder (P-4).
> - **Bloque 1 ter hecho (implementer, 2026-10-20)**: T4 bis `12042ff` (RED) y T4 ter `453aa7e` (la presentación del
>   volcado, R21: `lineaDeVolcado`, `textoMotivoVolcado`, filtros `volcada`/`en_duda`, «Ya no se revisa aquí», README).
>   JS 896/896, front 882 passed, raíz 19 passed. Decisiones (formato del motivo de una en duda, dónde sale cada línea)
>   en `progress/impl_F-038.md`, «Bloque 1 ter». **Siguiente**: review del Bloque 1 ter e `init.sh` del líder (P-4);
>   después, Bloque 1 quater (T5, mutación).
> - **Bloque 1 quater hecho (implementer, 2026-10-20)**: T5 `e800242` (71 tests para los supervivientes) e informe.
>   La herramienta da 0 mutantes (sin `.py` de producción; no lanza ninguna suite). A mano, 281 mutantes por familias:
>   234 muertos, 42 supervivientes y 5 muertos solo por accidente; con los tests de T5 mueren 46 y queda **1 equivalente
>   propuesto (N11)**, que necesita la aceptación escrita del humano. JS 973/973, front 882 passed, raíz 19 passed. Sin
>   cambios de producción. Detalle en `progress/impl_F-038.md`, «Bloque 1 quater». **Siguiente**: `init.sh` del líder
>   (P-4), aceptación de N11 y review final del Bloque 1 (1 a 1 quater).

> ## ✅ F-059 CERRADA · 2026-10-20 · desplegada y verificada en producción · siguiente: F-038
> Resumen en `progress/history.md`; detalle en `progress/impl_F-059.md` y `progress/review_F-059.md`. Lo cerrado de F-059 y
> de F-060 se podó de aquí (O-F-3, 2026-10-20).
> - **T25 (2026-10-19)**: una escritura en la 0626, **`RS26.10/0074`**, creado en 1,8 s; ventana cerrada enseguida.
>   **T26 (2026-10-20)**: anulado desde la UI de Sigrid (Procesos → «Rechazar reclamación (NO enviar email)»), foto en NPR.
> - Merge del cierre en `dev` y `main` (locales). **Push pendiente del humano**: `dev`, `main`, `azure-apps` y `arnes-base`.
> - Antes de un volcado real: un ensayo de calentamiento (la primera lectura a `sigrid-api` puede pasar de 35 s).
> - **Siguiente** (prioridad del humano, 2026-10-15): **F-038** (`bandeja.html`; su spec, en el worktree `postventa-f038`,
>   es anterior a F-060 y hay que ponerla al día) y después **F-040** (panel de volcado).

> ## ✅ F-056 CERRADA · 2026-10-09 · desplegada y comprobada (T19) · siguiente: F-060 (spec)
>
> Merge en `dev`/`main` (`2feca6e`, push hecho) y cierre en la rama (`138d8d5`, pendiente de merge y push).
> T19 completo en producción (0677); `azure-apps` en `85f4128`. Resumen en `progress/history.md`.
>
> - **Siguiente: F-060** (normalizar las ubicaciones al texto exacto de Sigrid; y el listado lento, p50 7,1 s).
>   Falta su spec y enseñarla al humano (PARADA 1).
> - **Orden (humano, 2026-10-09, para llegar antes a escribir en Sigrid)**: F-060 → **F-059** (primera escritura real,
>   un parte en la 0626) → F-038 → **F-040** (volcado masivo) → F-057 → F-058 → F-055 → F-052 → F-054.
> - Worktrees vivos: `postventa-f038` (rama F-038, specs de F-038/F-056) y `postventa-f040` (rama F-040, specs
>   de F-040/F-059). Pendiente de respuesta del humano: si se manda a `arnes-base` la propuesta del «RED de
>   recogida» (review del Bloque 1 de F-056).

> ### Histórico de F-056
>
> ## F-056 · `in_progress` · 2026-10-09 · Bloques 1–4 hechos y aprobados por bloque · review final: cambios de texto en T19
>
> **Estado (líder, 2026-10-09).** Bloque 4 hecho (`55696f0`; T15 y T17, `init.sh` en verde: 7680 passed, cobertura
> 100 % de 1060 líneas). Review final `progress/review_F-056.md`: **CHANGES_REQUESTED solo en el texto del Bloque 5**
> (C-1 a C-3 en T19, encargados al implementer; C-4 es este párrafo); código, tests y `docs/` sin cambios.
> **Pendientes**: T16 (líder, `azure-apps` al desplegar); **T18 y T19 (MANUAL humano; comandos exactos en
> `specs/F-056-revision-bandeja-backend/tasks.md`, Bloque 5)**; T20 (líder, resumen en `history.md`).
> Mutación de la feature: 257 mutantes en cuatro campañas, 0 supervivientes. T8 en verde (53 passed).
>
> ### Histórico de F-056 en esta sesión
>
> Rama `feature/F-056-revision-bandeja-backend` desde `dev` en `f86d639` (base fija), con su spec traída de la rama
> de F-038 (`specs/F-056-revision-bandeja-backend/`, aprobada; Q-5 resuelta, T0 hecha). Mutación con `--timeout 1800`.
>
> Desbloqueada el 2026-10-07: el humano aprueba la opción (a) del choque con F-012 —el dominio maneja la clave del
> cursor como JSON canónico y el base64url lo pone y lo quita la capa HTTP (Bloque 3)—; el test de F-012 no se toca.
>
> **Bloque 1 hecho (implementer, 2026-10-08)**, pendiente de review: T1–T3 marcadas. Suite del servicio en verde
> (7071 passed), mutación 153/153 muertos (0 supervivientes), PUERTA COBERTURA 100 % (486/486), `init.sh` en verde.
> Detalle en `progress/impl_F-056.md`, «Bloque 1». No se ha pasado al Bloque 2.
>
> **Bloque 2 hecho (implementer, 2026-10-08)**, pendiente de review y de **T8 (MANUAL del humano**: Docker +
> `infra\pruebas_bbdd_efimera.ps1`, 53 tests esperados). T4–T7 y T9 marcadas; N-1, N-2, O-1, O-2 y O-4 hechos.
> Suite 7219 passed; mutación 17/17 muertos; PUERTA COBERTURA 100 % (648/648); `init.sh` en verde. Para el líder:
> confirmar la redacción de N-1 (decisión 1 del informe). Detalle en `progress/impl_F-056.md`, «Bloque 2».
>
> **T8 en verde** (humano, 2026-10-08, segunda ejecución tras arreglar un fallo del test en `4bf2791`): 53 passed,
> 0 failed, 0 skipped. T8 marcada.
>
> **Bloque 3 hecho (implementer, 2026-10-08)**, pendiente de review: T10–T14 marcadas; N-1 (b) del Bloque 2, O-3 y
> O-5 del Bloque 1, O-1 y O-5 del Bloque 2 hechos. Suite 7502 passed; mutación 77/77 muertos; PUERTA COBERTURA 100 %
> (1002/1002); `init.sh` en verde. Para el líder: decisión 1 (el correo en la respuesta de una acción, R8 frente a
> R11) y decisión 2 (la fuente de ubicaciones da 503 hasta el Bloque 3 bis). Detalle en `progress/impl_F-056.md`,
> «Bloque 3». No se ha pasado al Bloque 3 bis.
>
> **Bloque 3 bis hecho (implementer, 2026-10-08)**, pendiente de review: T14a–T14c marcadas; O-2, N-1 (se mantiene
> R8, anotado en R11 y §9) y N-2 de la review del Bloque 3 hechos. Suite 7607 passed; mutación 10/10 muertos;
> PUERTA COBERTURA 100 % (1060/1060); `init.sh` en verde. El 503 deliberado de la fuente de ubicaciones ya no existe.
> Detalle en `progress/impl_F-056.md`, «Bloque 3 bis». No se ha pasado al Bloque 4.

> ## ✅ F-053 CERRADA · 2026-10-06 · desplegada y comprobada · siguiente: F-056
>
> Merge en `dev`/`main` (`75b5b52`, con push), desplegada por el humano desde copia limpia; V1 y V2 «revisado,
> está ok»; `azure-apps` al día. Resumen en `progress/history.md`.
>
> **Orden (humano, 2026-10-06)**: **F-056** (backend de la revisión; spec aprobada en el worktree
> `postventa-f038`, rama `feature/F-038-bandeja-revision`, Q-5 resuelta: ubicaciones de `prmtpl.ubica` por
> unidad) → **F-038** (página `bandeja.html`) → **F-057** (tabla del paso 1) → **F-040** (volcado; el endpoint
> de sigrid-api ya está abierto desde el 2026-09-25, sin bloqueo externo) → **F-058** (ubicaciones por unidad
> en la plantilla) → F-055 → F-052 → F-054.
>
> ### Histórico de F-053 en esta sesión
>
> Bloques 1–3 hechos (`progress/impl_F-053.md`); review **APPROVED** sin cambios (`progress/review_F-053.md`,
> `ae40f5b`); `init.sh` en verde (6706 passed), cobertura 100 %, 0 supervivientes. Observaciones del
> reviewer, destino decidido por el líder: **O-1** (cabecera de `docs/INTEGRACION.md` y el test de F-036
> que fija «F-036» como última feature) → la arregla **F-056**, la próxima que toca el documento;
> **O-3/O-4** (timeout de mutación vs. duración de la suite; puerta de cobertura con sentencias de
> varias líneas) → apuntadas en **F-055** (arnés); O-2 y O-5 menores.
>
> **Bloque 1 hecho (implementer, 2026-10-06)**: T1 `7dcd3e5` (RED), T2 `1d64c31` (GREEN). Detalle en
> `progress/impl_F-053.md`. **Ojo**: la suite completa tiene 1 fallo **previo y ajeno** a F-053
> (`test_f006_r26…`: un GUID en `progress/review8_F-035.md`, sin cambios desde `349ba06`). Decide el
> humano; bloquea T9.
>
> Humano, 2026-10-06: «si, todo ok» → D-1, D-2 y D-3 aprobadas; T7 (`azure-apps`) la hace el líder al
> desplegar. Precondición de T11 cumplida: el `v2` de la 0677 se importó completo.
>
> **Bloque 1 hecho** (T1 `7dcd3e5`, T2 `1d64c31`). La suite destapó un **client ID real** en
> `progress/review8_F-035.md` l.93 (desde `fc06596`, 2026-09-26, ya en `origin/dev` y `origin/main`): la
> caché de suite de `init.sh` no repetía el barrido R26 de F-006 porque la carpeta del API no cambiaba.
> Humano, 2026-10-06 («si»): (1) se tapa en esta rama (`<client-id>`); (2) **no** se reescribe la
> historia; (3) alta de **F-055** (los barridos de repo siempre, aunque haya caché; también a `arnes-base`)
> con prioridad 3, justo tras F-053.
>
> **Nuevo orden del humano (2026-10-06, «ponlas como las 2 primeras features»)**: F-038 (1) y F-040 (2),
> para poder crear incidencias en Sigrid cuanto antes. F-053 (3) se termina igualmente, porque está en
> curso; después F-038 → F-040 → F-055 (4) → F-052 (5) → F-054 (6). El informe de F-053 llevaba dos uuid de prueba de la salida RED:
> tapados en `f068c1e`.
>
> **Bloque 2 hecho (implementer, 2026-10-06)**: T3 `5f7b3a3` (RED), T4 `371d74c`, T5 `67b5541`
> (`oficio.distintos`, R8–R17). Suite completa en verde: 6687 pasan, 56 omitidos. Sin desviaciones de
> la spec. Detalle en `progress/impl_F-053.md`, «Bloque 2». Siguiente: Bloque 3 (T6, T8, T9).
>
> `specs/F-053-datos-para-el-portal/` (requirements R1–R21 + V1/V2, design, tasks T1–T12 en 4 bloques).
> Solo `services/postventa-api`, solo aditiva, **sin DDL, sin variables nuevas y sin lecturas nuevas**.
>
> **Qué decide la spec**
> - `importado_at_utc` sale de `resultado.importacion.importado_at_utc`. La columna ya existe
>   (`12_importaciones.sql`) y el camino `ya_importado` ya la lee (`select_importacion_completa_por_hash`,
>   la original). Nunca sale de `contexto.ahora`. Forma única: `astimezone(UTC).isoformat(timespec="microseconds")`,
>   o sea `AAAA-MM-DDTHH:MM:SS.ffffff+00:00`. Es la forma exacta del caso de Node que ya existe, así que
>   el front no se toca (D-1). Sin zona sale `null` (D-2).
> - `oficio.distintos` se calcula con una función pura de dominio, `pares_distintos`, que reutiliza `_ultimas`
>   (manda la última decisión) sobre las decisiones que `propuestas_de_oficios` ya lee (D-4). Solo en
>   `GET /api/catalogos/propuestas`: la respuesta de decisiones no cambia (D-5). Los guiones no se
>   prueban con un test; consta en INTEGRACION (D-6).
>
> **Lo que debe aprobar el humano**
> - **D-3 (bloquea el Bloque 1).** Tres aserciones de F-036 comparan la respuesta entera
>   (`set(cuerpo) == CLAVES` y dos igualdades de `oficio`), así que cualquier campo nuevo las rompe.
>   «Los tests de F-036 siguen en verde» se cumple con **tres líneas añadidas** en
>   `test_f036_importar_http.py` (1) y `test_f036_catalogos_http.py` (2), sin quitar ni cambiar ninguna.
>   T8 lo comprueba con el diff.
> - D-1 y D-2: la forma de la fecha (con microsegundos siempre) y `null` sin zona.
> - T7: el implementer actualiza `azure-apps/postventa_incidencias.md` con commit local en ese repo.
>   Si prefieres que lo haga el líder al desplegar, como en F-035, se mueve a T10.
> - T11 (V1) solo si el `v2` de la 0677 se importó **completo**. Reimportar una parcial escribe una
>   importación más. La precondición está en la tarea.

> ## ✅ F-035 CERRADA · 2026-10-06 · el portal de posventa, publicado · siguiente: F-053
>
> Portal en producción (`dev` y `main` en `6a77b18`, publicado con `-SoloFront`; V4 y aviso a Posventa
> hechos por el humano, «todo ok»). Resumen en `progress/history.md`; detalle en `progress/impl_F-035.md`
> y `progress/review_F-035.md`. `docs/INTEGRACION.md` y `azure-apps/postventa_incidencias.md` al día.
>
> **Orden decidido por el humano (2026-10-06)**: **F-053** (los dos datos de backend que pinta el portal)
> → **F-038** (bandeja de revisión) → **F-040** (volcado a Sigrid) → **F-052** (secretos) → **F-054** (proxy
> de desarrollo por 127.0.0.1; mientras, `.\dev_front.ps1 -Api http://127.0.0.1:7073`).

> ## ✔ F-051 · decisiones del humano tras la review 2 · 2026-10-01
>
> «1, si, 2, si»: (1) **acepta como equivalente** el superviviente a mano de
> `progress/mutacion_F-051.md` (`archivar.py`, el `carpeta_base=... or "Postventa"` del paso);
> (2) **se corrigen dentro de F-051** los caracteres de control de R2-4 (`docs/DESPLIEGUE.md`
> líneas ~274 y ~352, los frenos de las ventanas; y dos bloques antiguos de `current.md`) con un
> test que los prohíba en `docs/` y `progress/`. El aviso genérico en `init.sh` es mejora de
> `arnes-base`, tarea aparte.

> ## 🚨 INCIDENTE · el archivo en Posventa falla (502) desde el 2026-09-28 · mitigado el 2026-10-01 · F-051 en curso
>
> **Alcance corregido el 2026-10-01** (las primeras consultas usaban sin querer la ventana de 1 h
> que `az monitor app-insights query` pone por defecto; hay que pasar `--offset`): el 2026-09-24 y
> 09-25, antes del corte, 35 archivados y cierres en 200. Desde el corte, **219 `archivar` en 502**
> (09-28: 3, 09-29: 6, 09-30: 18, 10-01: 192) de **26 partes distintos**, el primero el 2026-09-28
> 14:14 UTC; ninguno cerrado en Sigrid, nada escrito a medias. Causa: Azure no pasa App Settings
> vacíos y se usó el defecto «Postventa». **Mitigado por el humano** el 2026-10-01:
> `SHAREPOINT_CARPETA_BASE=/` (verificado en la configuración; falta verlo en ejecución con el
> próximo archivado). Arreglo definitivo: **F-051**, rama `feature/F-051-carpeta-base-raiz`.
>
> **F-051 · verificaciones MANUAL (humano), en este orden** (review 1, cambio 1):
> 1. *Antes de desplegar, solo lectura* — que las trazas INFO de la fábrica llegan a `traces`.
>    **HECHO por el líder el 2026-10-01**: la línea «F-006 archivador de SharePoint construido» sale
>    en `traces` el 09-29 (6), 09-30 (18) y 10-01 (195). El paso 6 del guion puede funcionar.
> 2. Desplegar desde la rama mergeada: `powershell -ExecutionPolicy Bypass -File infra\desplegar_backend.ps1`.
>    Antes de escribir `DESPLEGAR` tiene que decir «Destino del archivo: estructura 'posventa', carpeta
>    base '/', crear carpetas 'true'». Si para con «App Settings sin valor: …», no forzarlo.
> 3. Tras el primer archivado, en el portal (`appi-postventa-dev` → Registros):
>    `traces | where timestamp > ago(1d) | where message has "F-051 destino efectivo del archivo" | project timestamp, message | order by timestamp desc | take 20`
>    → tiene que salir «estructura posventa, carpeta base raíz». Si sale un nombre entre «»:
>    freno 1, `powershell -ExecutionPolicy Bypass -File infra\22_ventana_archivo.ps1 -Cerrar`, y avisar.
> 4. Con Posventa: el parte en su carpeta y el cierre hecho en Sigrid. Reintentar los 26 partes.

> ## 🚀 CORTE DE F-013 HECHO · 2026-09-25 11:41 UTC · pendientes R33 y R42 (humano, hoy)
>
> Desplegado por el humano con F-013 y F-049 (`dev` y `main` en `3e3883b`):
>
> - Paso 2 (R31): **PASA** contra la red real, con `VILLA 008`… (bloque de F-049).
>   Antes, un NO PASA por la hoja de VILLA 002 (`PARTES FIRMADOS 2`); el humano la
>   renombró a `PARTES FIRMADOS` y el paso 2 se repitió.
> - Paso 4: los dos IDs de la biblioteca de Posventa, cargados en el Key Vault: **sí**.
> - Paso 5: `desplegar_backend.ps1` con «Destino del archivo: estructura 'posventa',
>   carpeta base '', crear carpetas 'true'» y las dos ventanas abiertas: **sí**.
> - Paso 6: ventana de archivo **abierta**; App Settings `SHAREPOINT_ESTRUCTURA` =
>   `posventa`, `SHAREPOINT_CARPETA_BASE` vacía (el vacío llegó),
>   `SHAREPOINT_CREAR_CARPETAS` = `true`: **sí**.
> - `GET /api/health` contra el host desnudo responde **401** (lo corta la
>   autenticación de la plataforma antes de la Function); pendiente de mirarlo
>   desde el front.
> - **Pendiente hoy (humano, con Posventa)**: R33 (paso 7) y R42 (paso 8), con los
>   comandos de los bloques de abajo. Frenos en `docs/DESPLIEGUE.md` §9.

> ## ✅ F-049 CERRADA · 2026-09-25 · se despliega con el corte de F-013
>
> Review 2 **APROBADA** (`progress/review2_F-049.md`); M7 y M8 aceptados por el
> humano. El paso 2 del corte ya salió PASA con `VILLA 008` (bloque de abajo).
> Siguiente: merge a `dev` y `main`, el cambio de `00_vars_postventa.ps1` a
> `posventa` y el despliegue (pasos 4 y 5 de `docs/DESPLIEGUE.md` §9).

> ## ✅ F-049 · IMPLEMENTADA (T1–T7) · 2026-09-25 · siguiente: review
>
> implementer. Informe: **`progress/impl_F-049.md`**. Rama
> `feature/F-049-villa-tres-cifras`; sin push; `harness/features.json` e
> `infra/00_vars_postventa.ps1` sin tocar.
>
> - `nombre_derivado_de_unidad` crea `VILLA 008`, `VILLA 013`, `VILLA 1000`
>   (`:03d`); el casado no cambia (`VILLA 001` = `VILLA 01` = villa 1; las dos
>   juntas, `unidad_ambigua`). RED commiteado (`684021d`, 42 rojos).
> - Cascada de tests de F-013 **solo donde fijaban el ancho** del nombre
>   creado: lista en el informe, §3. Datos medidos de T2 intactos.
> - Recuadros fechados 2026-09-25 (F-049) en F-013 requirements (cabecera,
>   T4-1, T4-5, vocabulario, R37, R31 **y R42**, este fuera del encargo:
>   decía `VILLA 08` … `VILLA 15`), design (cabecera, §1, §4.5, §4.6, §7.3),
>   tasks (paso 2), INTEGRACION §3, DESPLIEGUE §9; gemelo de `azure-apps`
>   en `556e1b2` (local, sin push).
> - `bash harness/init.sh` en verde: 4.356 passed; cobertura 100 % (1/1);
>   mutación: 0 del arnés (no muta formatos de f-string), 9 a mano, 7 muertos
>   y 2 equivalentes (`progress/mutacion_F-049.md`).
> - **MANUAL · R31 (paso 2 del corte, antes de desplegar), con F-049.** Desde
>   una copia que ya lleve F-049 (el 23 ejecuta el dominio de la copia local;
>   sin ella diría «crearía `VILLA 08`»):
>   `powershell -ExecutionPolicy Bypass -File infra\24_ubicacion_sigrid.ps1 -CodigoObra 0677 -SigridBaseDatos ruesma -SalidaCsv <ruta fuera del repo>`
>   y
>   `powershell -ExecutionPolicy Bypass -File infra\23_destino_posventa.ps1 -UrlSitio "<URL del sitio Postventa>" -CodigoObra 0677 -DesdeKeyVault -UnidadesCsv <la misma ruta>`.
>   **Salida esperada (sustituye a la del bloque de F-013)**: obra y `PARTES
>   INCIDENCIAS` «resolvería»; `VILLA 001` … `VILLA 007` «resolvería»;
>   `VILLA 012` y `VILLA 013`, «crearía `PARTES FIRMADOS`»; las unidades sin
>   carpeta (8–11, 14 y 15), «crearía `VILLA 008`» … `VILLA 015` con su hoja;
>   **ninguna «bloquearía»**; `DESTINO DE POSVENTA : PASA`. Cualquier
>   diferencia: no se despliega.
> - **Hecho el 2026-09-25 (humano)**: el paso 2 se ejecutó contra la red real
>   desde la copia con `:03d` en su árbol y salió exactamente eso:
>   `DESTINO DE POSVENTA : PASA`, «crearía `VILLA 008` … `VILLA 015`», 012 y
>   013 «crearía `PARTES FIRMADOS`», 001–007 «resolvería», ninguna
>   «bloquearía». Recibido por el líder; sin identificadores.

> ## ✅ F-013 CERRADA · 2026-09-25 · falta el merge a `dev`, desplegar y el corte
>
> Review **APROBADA** (`progress/review_F-013.md`), cuatro hallazgos bajos
> resueltos al cerrar (H-1 aquí, H-2 test renombrado, H-3 y H-4 en `design.md`
> §10). P2, M19 y M20 aceptados por el humano. Acta: **`progress/cierre_F-013.md`**.
>
> **Verificaciones MANUAL (humano) pendientes, todas del corte y después del
> merge** (detalle en `specs/F-013-archivo-posventa/tasks.md`, «Después del
> merge», y `docs/DESPLIEGUE.md` §9):
>
> - **R31 (paso 2, antes de desplegar)**:
>   `powershell -ExecutionPolicy Bypass -File infra\24_ubicacion_sigrid.ps1 -CodigoObra 0677 -SigridBaseDatos ruesma -SalidaCsv <ruta fuera del repo>`
>   y
>   `powershell -ExecutionPolicy Bypass -File infra\23_destino_posventa.ps1 -UrlSitio "<URL del sitio Postventa>" -CodigoObra 0677 -DesdeKeyVault -UnidadesCsv <la misma ruta>`.
>   Tiene que salir exactamente lo de R31 (VILLA 01–03 y 05–07 «resolvería»,
>   VILLA 04 «crearía `PARTES FIRMADOS`», 08–15 «crearía `VILLA NN`» y su hoja,
>   ninguna «bloquearía»). Cualquier diferencia: no se despliega.
>   **Sustituida el 2026-09-25 por F-049**: Posventa reorganizó sus unidades
>   (`VILLA 001` … `VILLA 007`, `VILLA 012`, `VILLA 013`) y las villas se crean
>   con tres cifras; la salida esperada que manda es la del bloque de F-049,
>   arriba (la de esta línea se conserva como estaba).
> - **R33 (paso 7, el mismo día)**: `25_mediciones_despliegue.ps1` ve una
>   segunda biblioteca con trazas `archivado`; con Posventa, uno de esos partes
>   está en su carpeta y en su OneDrive.
> - **R42 (paso 8, el mismo día)**: tras la primera carpeta creada (`F-013
>   carpeta creada:` en el log), relanzar el 23 —esa unidad pasa a
>   «resolvería»— y confirmar con Posventa que el nombre sirve y no hay
>   duplicado.

> ## ✅ F-013 · BLOQUE 7 HECHO (T20 y T21) · 2026-09-25 · siguiente: review
>
> implementer. Informe: **`progress/impl_F-013.md`, sección «Bloque 7 · T20 y
> T21»**. Solo tests (`ea91013`, `a5dccf5`) e informes (`bfb45f8` y el
> cierre); sin código de producción. `harness/features.json` sin tocar; sin
> push.
>
> - **T20**: campaña del arnés **109 mutantes, 108 muertos, 1 superviviente**
>   (`_Nivel`, aceptado por el humano el 2026-09-24), 0 timeouts. Mutación a
>   mano de `unidades_que_casan` y vecinas (la herramienta no les genera
>   mutantes): 18/18 tras cerrar un hueco real con test (`ea91013`). Informe
>   `progress/mutacion_F-013.md`.
> - **T21**: estuvo bloqueada (puerta de cobertura a 0 % porque un test de
>   T14 compilaba la regla del 23 desde el temporal de pytest, que borraban
>   sesiones de otros proyectos). Por decisión del líder, la regla se compila
>   como `<regla_del_23>` (`a5dccf5`); el `.ps1` no cambia.
>   `bash harness/init.sh` en verde: **4.284 passed**, 35 skipped; cobertura
>   **100 % de 551 líneas cambiadas**.
> - Los equivalentes a mano del bloque 2 (P2, M19, M20) los lleva el líder al
>   humano y al reviewer.

> ## ✅ F-013 · BLOQUE 6 HECHO (T16–T19) · 2026-09-25 · siguiente: Bloque 7 (T20, T21)
>
> implementer. Informe: **`progress/impl_F-013.md`, sección «Bloque 6 · T16 a
> T19»**. Sin código de producción: tests (`b1e7a67`), documentación, infra y
> `.env.example` (`021ae39`); en `azure-apps`, `9ed8957` (T19). Sin push;
> `.env` y `harness/features.json` sin tocar.
>
> - **Desviación con nombre (T16)**: la spec manda el barrido del host (R30)
>   a `test_f006_repo_sin_identificadores.py`, y el control del diff de F-013
>   (bloque 2) prohibía tocar tests de F-006. Resuelto como T10 bis: ese
>   fichero es la única excepción y un control nuevo exige que **solo crezca**
>   con lo de R30. Sin choque con F-010 ni F-031…F-034. **A validar por el
>   líder** (informe, §0).
> - T17: recuadros fechados que citan la premisa en INTEGRACION, DESPLIEGUE,
>   ARCHITECTURE y la spec de F-006; runbook del corte en `docs/DESPLIEGUE.md`
>   §9; `infra/` en `por_obra`/`Postventa`/`true` hasta el corte, ventanas
>   intactas; la decisión 2 del bloque 5 (falla cerrado) en «qué se rompe».
> - T18: el párrafo para la ficha de F-018, en el informe §6 (lo pega el líder).
> - Para el líder: el gemelo de `azure-apps` ya divergía de INTEGRACION antes
>   de F-013 (se refrescó por bloques, sin pisar lo suyo).
> - `bash harness/init.sh` en verde: **4.283 passed**, 35 skipped; cobertura
>   **100 % de 551 líneas cambiadas**.

> ## ✅ F-013 · BLOQUE 5 HECHO (T15) · 2026-09-24 · siguiente: Bloque 6 (T16)
>
> implementer. Informe: **`progress/impl_F-013.md`, sección «Bloque 5 ·
> T15»**. Solo tests (`52ce8eb`), **sin código de producción**; sin rebase
> (`ba561b1` es solo documentación); `harness/features.json` sin tocar; sin push.
>
> - R25 = R45 desde el endpoint: con `posventa`, un parte `archivado` en IT
>   responde 200 con su traza y los dos avisos de F-033, y el registro de
>   llamadas **entero** de los cuatro dobles queda vacío (ni Sigrid, ni
>   listados, ni carpetas, ni subida, ni traza). Control: misma biblioteca →
>   un aviso; carpeta renombrada → un aviso; nombre viejo → dos.
> - Pasó a la primera; mutación a mano: 10 mutantes, 9 muertos por T15 y el
>   de la construcción anticipada muerto por T13 (T15 no la fija, a propósito).
> - **Observación para el líder**: con `posventa` y `sigrid-api` sin
>   configurar, lo ya archivado respondería 503 (la ubicación se construye en
>   el borde antes del paso). No viola R25/R45; decidir si se documenta en
>   T17 o se enmienda.
> - `bash harness/init.sh` en verde: **4.010 passed**, 35 skipped; cobertura
>   **100 % de 551 líneas cambiadas**.

> ## ✅ F-013 · BLOQUE 4 HECHO (T13 y T14) · 2026-09-24 · siguiente: Bloque 5 (T15)
>
> implementer. Informe: **`progress/impl_F-013.md`, sección «Bloque 4 · T13 y
> T14»**. Sin red ni escrituras en ningún sistema (los scripts, solo en
> ensayo local con red falsa); `harness/features.json` sin tocar; sin push.
>
> - **T13** (RED `ee7e675` → `3893e5d`, `3d9c5b1`): el borde compone según
>   `SHAREPOINT_ESTRUCTURA`; `por_obra` como F-006 (ni Sigrid ni listados);
>   `posventa` con el `partial` del resolutor, la misma instancia como
>   archivador y explorador, `construir_ubicaciones` tras archivador y
>   repositorio. `DestinoNoResuelto` → 409 `{error, motivo, candidatas}`;
>   `UbicacionNoDisponible`/`ConfiguracionSigridIncompleta` → 503.
> - **T14** (RED `f91095c` → `b87df4c`, `3bb32e1`, `edc9984`, `84085b8`): el
>   23 con la regla del dominio y el resolutor de verdad (por fichero),
>   `-UnidadesCsv`, resumen corregido; el 24 con `-SalidaCsv` (sin `obride`,
>   fuera del repo). Ensayo local: R31 exacto y resumen 1/1/7.
> - **Decisiones para el líder**: estrategia desconocida → 503 en el borde; el
>   23 usa el resolutor (no solo el dominio); columnas del CSV; el 24 pregunta
>   las obras por `IN` y no por `LIKE`.
> - Mutación a mano 26/26 (T13) y 17/17 (scripts), con 2 huecos cerrados.
>   Arnés: 109 mutantes, 108 muertos; el superviviente es `_Nivel` (aceptado).
> - `bash harness/init.sh` en verde: **4.005 passed**, 35 skipped; cobertura
>   **100 % de 551 líneas cambiadas**.

> ## ✅ F-013 · BLOQUE 3 HECHO (T11 y T12) · 2026-09-24 · siguiente: Bloque 4 (T13, T14)
>
> implementer. Informe: **`progress/impl_F-013.md`, sección «Bloque 3 · T11 y
> T12»**. Sin red ni escrituras en ningún sistema; `harness/features.json` sin
> tocar; sin push.
>
> - **T11** (RED `7b7d0d1`: 39 failed → `d6ab81a`): `listar_carpetas` y
>   `crear_subcarpeta` en el adaptador de Graph, que cumple los dos puertos con
>   la misma instancia. Solo carpetas, todas las páginas, `404` → `None`,
>   `nextLink` solo hacia Graph y fuera de los logs; crear = un `POST`, `409`
>   éxito, padre ausente → `ArchivoFallido`.
> - **T12** (RED `7a3468b`: `ImportError` → `66327f7`):
>   `consultas_ubicacion.py`, `ubicacion.py` (solo `/api/sql/read`) y
>   `construir_ubicaciones` (sin `CIERRE_HABILITADO`; con `ENTORNO=test` se
>   niega). `('%677', '%[^0]%677')` para la 0677.
> - **Decisiones que el líder debe conocer** (huecos de la spec): error nuevo
>   `UbicacionNoDisponible` para R41 (el borde lo tiene que mapear a 503 en
>   T13, junto con `ConfiguracionSigridIncompleta`); la puerta del entorno de
>   la ubicación levanta `ArchivoDeshabilitado`; una lista `truncated` con
>   menos filas de las pedidas no se devuelve; el `nextLink` solo se sigue si
>   apunta a Graph.
> - Mutación a mano 21/21 muertos. Arnés (900 s, 6 workers, solo): 105
>   mutantes, 101 muertos; 3 huecos reales (duración de los logs) cerrados en
>   `4da38a3`; 1 equivalente ya conocido (`_Nivel`), **aceptado por el humano el
>   2026-09-24** («si»).
> - `bash harness/init.sh` en verde: **3.962 passed**, 35 skipped; cobertura
>   **100 % de 526 líneas cambiadas**.

> ## ✅ F-013 · BLOQUE 2 CERRADO (T10 bis y T10) · 2026-09-24 · siguiente: Bloque 3 (T11, T12)
>
> implementer. Opción (a) del humano. Informe: **`progress/impl_F-013.md`,
> sección «Bloque 2 (cierre) · T10 bis y T10»**. Sin red ni escrituras en
> ningún sistema; `harness/features.json` sin tocar; sin push.
>
> - **T10** (RED `c6ec311`: 46 failed, 18 passed → código en `e279907`):
>   `paso_archivo` gana `resolver_destino`; en el orden de `design.md` §5
>   enmendado (tras L1 y el cotejo, antes del aviso y de la traza previa;
>   creaciones tras la traza previa, en orden, un nivel por llamada; R18, R40,
>   R45, R47). Tests nuevos: `test_f013_paso_archivo_posventa.py` (46) y
>   `test_f013_por_obra_intacto.py` (19, con los controles del diff).
> - **T10 bis** (en `e279907`, el mismo commit que la firma): el test de firma
>   de F-033 recoge `resolver_destino` con `==` y recuadro fechado; 10
>   inserciones y nada más. Ningún otro test de F-031…F-034 tocado.
> - **Decisión que el líder debe conocer**: las carpetas las crea el paso con
>   **el mismo `archivador`** (que en `posventa` es también
>   `ExploradorBibliotecaPort`, `design.md` §3.2); si no lo es, `TypeError`
>   antes de nada. **T13 tiene que pasar la misma instancia** como
>   `archivador` y como `explorador` del `partial`.
> - Mutación a mano de orden: 12/12 muertos (1 hueco cerrado en `668145c`).
>   Arnés (timeout 900 s, 6 workers, sin `init.sh` a la vez): 73 mutantes, 72
>   muertos, 1 superviviente **equivalente** (`_Nivel` frozen, ya visto en el
>   bloque 2; nivel `critico`: requiere aceptación del humano), 0 timeouts.
> - `bash harness/init.sh` en verde: **3.807 passed**, 35 skipped;
>   cobertura **100 % de 347 líneas cambiadas**.

> ## ⛔ F-013 · BLOQUE 2: T8 y T9 HECHAS, **T10 BLOQUEADA** · 2026-09-24 · decide el líder
>
> implementer. Informe: **`progress/impl_F-013.md`, sección «Bloque 2»** (el
> §0 explica el bloqueo con la traza). Sin red ni escrituras en ningún
> sistema; `harness/features.json` **sin tocar** por indicación del líder (la
> feature no está marcada `blocked` en el JSON: lo decide él).
>
> **El bloqueo.** T10 pide añadir `resolver_destino` a la firma de
> `paso_archivo` **y** mantener en verde sin tocarlos los tests de F-033.
> `test_f033_l1_desde_el_almacen.py::test_f033_r21_la_firma_no_ofrece_ninguna_forma_de_forzar`
> fija la firma **entera** con `==` (F-031 ya lo enmendó el 2026-09-22 para
> `codigos_declarados`). Comprobado con el parámetro añadido de forma temporal
> y el fichero restaurado: **1 failed, 43 passed**, «Extra items in the left
> set: 'resolver_destino'». No se ha improvisado nada.
>
> **Propuesta (a), recomendada**: una tarea con nombre («T10 bis») que enmiende
> ese test con recuadro fechado añadiendo `resolver_destino`, y la línea de
> verificación de T10. No abre ninguna puerta: en `posventa` L1 corta antes de
> resolver (R45). **(b)**, no recomendada: esquivar la firma con una función
> aparte (se desvía de `design.md` §2.2 y duplica el orden del paso).
>
> - **T8** (`8bfb964`): `domain/ports/biblioteca.py` (exactamente
>   `listar_carpetas` y `crear_subcarpeta`), `domain/ports/ubicacion.py` (las
>   dos lecturas), `tests/utiles_destino.py` (`ExploradorFalso` y
>   `UbicacionesFalsas`, que anotan cada llamada en un registro compartido; el
>   árbol medido de la 0677 y sus 15 unidades, igual carácter a carácter que el
>   de T6). RED `ModuleNotFoundError` → 42 passed.
> - **T9** (`560d88f`): `application/pipelines/destino_archivo.py`, el
>   resolutor sin `ctx` y sin escribir, en el orden de `design.md` §5
>   enmendado. 133 tests; el caso de conjunto (las 15 unidades de la 0677)
>   da la última columna de §4.6. RED `ImportError` → 134 passed. Mutantes a
>   mano: 26, 23 muertos y 3 equivalentes, incluidos los de **orden** (mover
>   cada puerta un paso: mueren). Arnés: 68 mutantes, 66 muertos; de los 2
>   supervivientes, 1 hueco cerrado con test (`821b27d`) y 1 equivalente.
> - `bash harness/init.sh` en verde: **3.742 passed**, 35 skipped; cobertura
>   **100 % de 304 líneas cambiadas**.
> - **Decisión que el líder debe conocer**: un `None` de `listar_carpetas`
>   (base inexistente, o carpeta borrada entre dos listados) es
>   `ArchivoFallido` (502), no un 409: la spec no lo fijaba.
>
> **Queda**: desbloquear T10 (decisión del líder), después el Bloque 3 (T11
> Graph, T12 Sigrid; no dependen de T10 y podrían ir antes) y del 4 al 7.

> ## ✅ F-013 · BLOQUE 1 HECHO (T5–T7) · 2026-09-24 · siguiente: Bloque 2 (T8–T10)
>
> implementer. Configuración y dominio puro, sin red ni escrituras en ningún
> sistema; `harness/features.json` sin tocar. Informe:
> **`progress/impl_F-013.md`, sección «Bloque 1»**.
>
> - **T5** (`77c62dd`, estilo `cd00118`): cinco campos en `settings.py`
>   (`SHAREPOINT_ESTRUCTURA`, `_CARPETA_INCIDENCIAS`, `_CARPETA_FIRMADOS`,
>   `_CARPETA_FIRMADOS_ALTERNATIVA` = `PARTES FIRMADO`, `_CREAR_CARPETAS` =
>   `true`), ninguno para el nombre de la unidad. La fábrica rechaza una
>   estrategia desconocida (R3) y la base vacía en `por_obra` (R17) antes de
>   construir el adaptador. RED 27 failed → 37 passed.
> - **T6** (`4d86c99`): `test_f013_destino_dominio.py` con las tablas de
>   `design.md` §4 enteras, en rojo por `ImportError` (traza en el commit).
> - **T7** (`a941acf`, y `0783c54` tras la mutación): `domain/models/destino_posventa.py`
>   (casado de la obra por número, hoja alternativa, unidad, parecidas
>   enmendadas, `VILLA NN`, R44, R50, `unir_ruta`) y `DestinoNoResuelto`.
>   246 passed. Los controles de alcance de F-031, F-033 y F-034, en verde sin
>   tocarlos.
> - **Mutación** (del arnés, informe en el scratchpad; la formal es T20): la 1.ª
>   pasada dejó 9 supervivientes (4 huecos reales con test nuevo, el resto
>   equivalentes por código redundante, que se simplificó); la 2.ª,
>   **43/43 muertos, 0 supervivientes**.
> - `bash harness/init.sh` en verde: **3.566 passed**, 35 skipped en 146 s;
>   cobertura del 100 % sobre 178 líneas cambiadas.
> - **Decisiones que el líder debe conocer** (informe §2): la estrategia se
>   compara exacta (sin recortar ni pasar a minúsculas); dos funciones que §2.1
>   no nombra (`nombre_de_obra_nueva`, `nombre_de_carpeta_admisible`);
>   `parecidas_de_tramo` recibe también la alternativa (para la partición);
>   `obra_ref` fuera del `repr`; y, por la regla escrita en §4.2,
>   `PARTES-INCIDENCIAS` casa con `PARTES INCIDENCIAS`.
>
> **Queda**: Bloque 2 (T8 puertos y dobles con el árbol medido, T9 resolutor,
> T10 paso), y del 3 al 7.

> ## ▶ F-013 · SPEC ENMENDADA APROBADA · 2026-09-24 · arranca el Bloque 1
>
> El humano aprobó la enmienda de `4579d7b` con **«si»**, incluidas las tres
> decisiones del spec-author que le tocaba validar: **R44** (dos obras con el
> mismo número en Sigrid → 409, con una lectura más por parte), **R50** (una
> carpeta de unidad que casaría con dos unidades → 409) y que **H-3 de F-034**
> (la puerta de gráfico y cierre no mira en qué biblioteca se archivó) queda
> fuera. Respuestas del mismo día ya recogidas en la enmienda: las villas 8-15
> se crean, y `PARTES FIRMADO` cuenta como hoja (el literal real se comprueba en
> el paso 2 del corte: si fuera otro, 409 sin archivar).

> ## ✅ F-013 · SPEC ENMENDADA TRAS T4 · 2026-09-24 · siguiente: aprobación del humano y Bloque 1
>
> spec-author. Enmienda de `specs/F-013-archivo-posventa/` con la medición de
> T2/T3 y las decisiones de la parada T4, en recuadros fechados que citan lo
> que decía cada requisito (nada borrado). **Sin código de producción.**
>
> - **Casado de la obra por número** (R10, T4-4): primera palabra del nombre,
>   solo cifras, igual como entero al número de la obra; el resto no cuenta.
>   `677  MIRASIERRA` casa; `0677-MIRASIERRA` y `677MIRASIERRA` son parecidas;
>   dos carpetas con el mismo número → `obra_ambigua` (R13). Códigos no
>   numéricos: la literal de antes.
> - **Nombres al crear** (T4-1): obra `<cod> <con.res>` literal (R36, sin
>   cambios; Posventa puede renombrarla si sigue empezando por el número);
>   unidad **`VILLA NN`** derivada del `con.cod` con un patrón fijo medido
>   (`<obra>.<grupo>VILLA <n>.`, solo `VILLA`), tabla de los 15 casos en
>   `design.md` §4.6; fuera del patrón → 409 `unidad_sin_nombre_derivable`,
>   solo cuando hay que crear. **`SHAREPOINT_NOMBRE_UNIDAD` se retira.**
> - **VILLA 04** (T4-2, R48): se crea `PARTES FIRMADOS`; el explorador solo
>   tiene `listar_carpetas` y `crear_subcarpeta`. **VILLA 02** (T4-6, R49):
>   `PARTES FIRMADO` casa como alternativa (config
>   `SHAREPOINT_CARPETA_FIRMADOS_ALTERNATIVA`), una forma y ninguna más; con
>   las dos → `firmados_ambigua`. **Villas 8–15** (T4-5): se crean.
> - **Arranque** (T4-3): runbook reescrito (`design.md` §7.3, `tasks.md`
>   «Después del merge»): medición en seco antes, aviso a Posventa **antes del
>   despliegue**, `$CrearCarpetasArchivo = "true"` nueva en `00_vars`,
>   comprobaciones con Posventa el mismo día (R33, R42 reescritas) y tres
>   frenos. Cierra el punto 1 de `impl_F-013.md` §8.
> - **Desfases técnicos** (`impl_F-013.md` §8, 2–8): línea citada (`:497`); el
>   resolutor va **entre L1 y el aviso del intento anterior** (R22, R45) y
>   recibe los códigos de `codigos_guardados(ctx)` **como dos cadenas, sin
>   `ctx`**; tests de alcance de F-031/F-032/F-033/F-034 que hay que mantener
>   en verde, con los nombres vigilados (`design.md` §2.3); T15 sin
>   precondición pendiente; parámetros añadidos del 23 y **sin BOM**
>   aceptados. Hallados además: L1 en `posventa` no puede comparar la carpeta
>   (R45) y una traza `pendiente` se perdía ante un 409 (R47).
> - **Hueco que enseñó la medición**: la regla amplia de tramo no habría
>   marcado `PARTES FIRMADO` como parecida (habría creado un duplicado); se
>   ensancha (sin `S` final, por prefijo), y las de obra y unidad miran todas
>   las secuencias de cifras (`design.md` §4.5).
> - **Defecto del resumen del script 23**: lo corrige T14, con ensayo local
>   sobre el árbol medido.
>
> **Para que el humano valide, sin bloquear** (las tres fallan cerradas o no
> cambian nada):
>
> 1. **R44** (spec-author): dos obras de Sigrid con el mismo **número** → 409
>    `obra_numero_no_unico`. Cuesta una segunda lectura de Sigrid por parte
>    (`design.md` §4.7, §6.2). En la 0677, una obra (T3). Hará parar obras
>    con código repetido (922 obras, 846 códigos).
> 2. **R50** (spec-author): una carpeta de unidad que casaría con dos unidades
>    de la obra → 409 `unidad_carpeta_compartida` (la derivación ignora el
>    grupo `03`). En la 0677 no para nada.
> 3. **H-3 de F-034**: la puerta de gráfico y cierre no mira la biblioteca; la
>    spec lo lee como coherente con «olvidar sin borrar» y no la toca (R26).
>
> **A verificar en el corte (riesgo 16 de `design.md` §10)**: el literal
> `PARTES FIRMADO` no cuadra del todo con la medición (la regla provisional
> del 23 exigía la palabra `FIRMADOS` y aun así la marcó parecida). No
> bloquea: si el literal es otro, la regla da 409. El paso 2 del corte lo
> comprueba (VILLA 02 tiene que decir «resolvería»).
>
> Ninguna pregunta abierta de la medición. `harness/features.json` sin tocar.

> ## ⏸ F-013 · PARADA T4 CERRADA · 2026-09-24 · decisiones del humano con la medición delante
>
> Medición de T2 y T3 en `progress/explore_F-013.md` (commit `32ddd42`). La
> medición **desmiente §4 de `design.md`**: la carpeta real de la obra es
> `677  MIRASIERRA` (sin cero, dos espacios, nombre corto que no es el de
> Sigrid), así que la regla provisional no la casaba. Por la regla de T4, **la
> spec vuelve al spec-author** antes del Bloque 1.
>
> Decisiones del humano, 2026-09-24 (respuestas literales a la pregunta):
>
> 1. **Nombre al crear**: «Unidad al estilo Posventa (Recomendado)». Unidad
>    `VILLA NN` derivada del `con.cod` de Sigrid (`0677.03VILLA 13.` →
>    `VILLA 13`, dos cifras); obra `<cod> <con.res de Sigrid>`, que Posventa
>    renombra si quiere: como se casa por número, el sistema la sigue
>    encontrando.
> 2. **Unidad sin subcarpetas** (VILLA 04, 142 partes sueltos): «Crear PARTES
>    FIRMADOS (Recomendado)». Lo antiguo se queda donde está.
> 3. **Arranque**: «Crear desde el principio». `SHAREPOINT_CREAR_CARPETAS`
>    activo desde el primer despliegue contra Posventa, con las ventanas
>    abiertas por defecto: el primer parte de una villa sin carpeta (VILLA 12
>    y 13 tienen reclamaciones y no tienen carpeta) la creará.
> 4. **Casar la obra por su número** (677 = 0677), ignorando el resto del
>    nombre: propuesto por el líder como necesario y no discutido.
>
> Sin respuesta todavía (no bloquean la enmienda): el literal de la carpeta
> **parecida** de VILLA 02 (con la regla actual, 409 y no se archiva) y si las
> villas 8-15 tienen carpeta en otro sitio de la biblioteca.

> ## ✅ F-013 · T1 HECHA · 2026-09-24 · siguiente: T2 y T3 (humano) y parada T4
>
> **T1 cerrada** (`553ce39`): `infra/23_destino_posventa.ps1` (Graph, solo
> `GET` + token: sitio y biblioteca desde la URL, roles, y con `-CodigoObra` el
> árbol **solo de carpetas** con casan/parecidas y ficheros **contados**) e
> `infra/24_ubicacion_sigrid.ps1` (Sigrid, solo `sql/read`: unidades de
> posventa de la obra con `con.cod`, `con.res` y reclamaciones). Test
> `test_f013_scripts_infra.py`: RED 40 failed → **44 passed**; 5 mutantes a mano,
> 5 muertos; ensayo local con red falsa en verde. `bash harness/init.sh` en
> verde: **3.283 passed**, 35 skipped. **Nada ejecutado contra Azure, Graph ni
> Sigrid.**
>
> - **Desviación**: los scripts van **sin BOM** (ASCII + CRLF) como los otros 25
>   de `infra/`: con BOM, `test_f010_prompt_keys_infra.py:77` (lee todo `infra/`
>   como `ascii`) tumbaba la suite. T1 y `design.md` §11 pedían BOM.
> - **Añadidos al 23** que la spec no nombra: `-MostrarNombres` (por defecto los
>   nombres salen enmascarados, `VILLA 05 - <txt>`), `-DesdeKeyVault` (lee las
>   `GRAPH_*` del vault en memoria), `-CarpetaObra`, `-MaxCarpetasObra`.
> - **Para el líder, antes del bloque 1**: 8 puntos de la spec desfasados, con
>   fichero y línea, en **`progress/impl_F-013.md` §8**. El más serio: el
>   runbook del corte da por cerrada `ARCHIVO_HABILITADO` y desde el 2026-09-23
>   se despliega **abierta** (el primer archivado en Posventa no sería el
>   autorizado de R33, y podría crear carpetas antes de R42).
> - **Las líneas de T2 y T3** (y cómo cargar las `GRAPH_*` sin escribir secretos
>   en disco): **`progress/impl_F-013.md` §7**.

> ## ✅ F-034 CERRADA · 2026-09-23 · falta desplegarla
>
> Review 2 APROBADA. V1 y V2 cerradas por decisión del humano («dalo por
> cerrado»): V1 cubierta por tests, V2 sin ejecutar. Acta:
> **`progress/cierre_F-034.md`**. **Siguiente: F-035**, el diseño del portal de
> posventa (prioridad 1 desde el 2026-09-23).

> ## ✅ F-034 · CORRECCIÓN DE LA REVIEW HECHA · 2026-09-23 · siguiente: reviewer (y T16/T17 del humano)
>
> Review **RECHAZADA** (`f0f20a0`) por H-R1 (los tests de `/api/cerrar` no
> veían el login) y H-R2 (R14 sin test con nombre). Corregido **solo con
> tests**, sin tocar producción (`1db79e6`, `4542bdd` y el commit del informe).
>
> - **H-R1**: el doble `Usuarios` de `tests/utiles_circuito.py` apunta cada
>   llamada y `nada_ha_tocado_el_erp()` de **los dos** mundos la exige vacía.
>   Los dos `r15_…_no_llega_al_login` lo afirman en el cuerpo y dos controles
>   positivos prueban que la lista no está vacía por construcción. **RED** en
>   una copia desechable (worktree del scratchpad, ya retirado): M1 y M2 de la
>   review, **vivas** con el doble viejo, **mueren** con el nuevo (18 y 7
>   fallos, suite entera). Extra: M3, el login por delante en `paso_grafico`,
>   **también vivía** y ahora muere (20 fallos): `/adjuntar` tenía el mismo
>   agujero.
> - **H-R2**: cuatro alias `test_f034_r14_*` (cotejo y puerta de archivo, en
>   `/adjuntar` y `/cerrar`), sin ninguna aserción nueva ni cambiada.
> - `bash harness/init.sh` en verde: **3.246 passed**, 28 skipped, cobertura
>   **88/88**. Mutación relanzada sobre `4542bdd`, línea base sin caché
>   comprobada: **12/12 muertos, 0 supervivientes** (139,8 s).
>
> Informe: **`progress/impl_F-034.md` §12**. T16 y T17 siguen siendo del
> humano. Nada escrito en ningún sistema; sin DDL; `features.json` y
> `azure-apps/` sin tocar.

> ## ✅ F-034 · BLOQUE 6 HECHO · 2026-09-23 · siguiente: T16 y T17 (humano) y reviewer
>
> **T15 y T18 cerradas** (`97ea9d3`, `d3cc9f5` y el commit de cierre). Ni una
> línea de producción en este bloque: el único cambio de código es un test.
>
> - **T15** · línea base verde **sin caché** antes de mutar (api 3.235, front
>   256, JS 322/322) y control del worktree sin mutar (verde). Vuelta 1: 12
>   mutantes, **1 superviviente** (`strict=True` del `zip` del cotejo,
>   equivalente con el código de hoy), matado con un test de «fallar cerrado»
>   con RED contra el mutante. Vuelta 2: **12/12 muertos, 0 supervivientes,
>   0 timeouts** (8 workers, `--timeout 600`); los doce los cazan los tests de
>   F-034 solos. El `if` de `_codigo_de_incidencia` (H-4) **no generó
>   mutantes** (línea sin cambios). **La campaña no muta el JS.** Informe:
>   `progress/mutacion_F-034.md`.
> - **T16 y T17 · MANUAL del humano, sin ejecutar.** Guiones en
>   `progress/impl_F-034.md` §10.2 y §10.3, pensados para recorrerse: por
>   consola con `fetch`, `window.CONFIG_POSTVENTA` y `Alpine.$data` (`api` no es
>   global), en el **entorno desplegado** (en local `func start` da 503 antes de
>   las puertas). **V1**: se propone declarar R32 cubierta por tests (ningún 409
>   nuevo se provoca desde la pantalla sin trucar el estado, y la tanda va
>   siempre con `commit` con las ventanas abiertas); complemento: V2-4, el 409
>   por consola. **V2**: dry-runs de cerrar y adjuntar antes y después de
>   desplegar F-034, con un parte autorizado aprobado, archivado y sin cerrar;
>   no escribe en Sigrid, **sí** deja la traza `dry_run_ok` en la base propia.
> - **T18** · `bash harness/init.sh` en verde: **3.236 passed**, 28 skipped,
>   cobertura **88/88**.
> - T13 estaba `[ ]` en `tasks.md` pese a estar hecha: marcada.
>
> **Para el líder**: `rigor.json` tiene 120 s por mutante y la suite `api` ya
> tarda 122–127 s sola (candidato a `arnes-base`); siguen la nota de
> `azure-apps` al desplegar y la frase de F-030 §10.7. H-5 y H-6, abiertos.
>
> **Resumen para el reviewer (desviaciones y hallazgos de los seis bloques):
> `progress/impl_F-034.md` §11.** Nada escrito en ningún sistema; sin DDL;
> `features.json` y `azure-apps/` sin tocar.

> ## ✅ F-034 · BLOQUE 5 HECHO · 2026-09-23 · siguiente: Bloque 6 (mutación, MANUAL y verde)
>
> **T12, T13 y T14 cerradas** (`5bd78d0`, `c377400`, `f50d0f6`). Ni una línea
> de código de producción en este bloque.
>
> - **T12** `tests/test_f034_sin_consultas_de_mas.py` (10): cuenta **todas**
>   las llamadas al repositorio desde los dos handlers; una sola
>   `consultar_situacion` y una sola `consultar_grafico` por petición, y la
>   lista completa **medida en `dev`** con el mismo fichero (verde allí en los
>   cinco casos positivos). Los rechazos nuevos cuestan una sola consulta.
> - **T13** `tests/test_f034_alcance_cerrado.py` (25, ninguno saltado en la
>   rama): dos mitades y las tres guardas del diff. El código de producción
>   tocado es **exactamente** el de `design.md` §2; persistencia, puerto,
>   `estado.py`, nombrado, gráfico, cierre y `sql/` intactos; de
>   `paso_archivo.py` y `archivar.py`, solo la mudanza aprobada (comparado por
>   árbol sintáctico con la base de la rama). **Hereda y amplía** el control
>   «dónde vive lo nuevo» de F-031 (decisión del humano del 2026-09-23).
> - **T14** documentación, solo añadidos fechados: pasos 7a y 7b de
>   `ARCHITECTURE.md`, cierre de D-6 (F-033) y de H-1 (F-031), y la nota
>   **«desde el despliegue de F-034»** junto al riesgo aceptado del 2026-09-23
>   en `DESPLIEGUE.md` §4 bis, `INTEGRACION.md` §3 bis, cabecera de
>   `infra/desplegar_backend.ps1` y recuadro de R33 de F-010.
>   `azure-apps/postventa_incidencias.md` **no cambia** por la feature (lo que
>   se expone y se consume es lo mismo; el 409 gana un motivo); **para el
>   líder**: su frase del riesgo (`:406-409`) necesitará la misma nota cuando se
>   despliegue F-034. Tampoco tocado: F-030 `design.md` §10.7 dice que H-1
>   «sigue abierto».
>
> `bash harness/init.sh` en verde: **3.235 passed**, 28 skipped, cobertura
> 88/88. Nada escrito en ningún sistema; sin DDL; `features.json` y
> `azure-apps/` sin tocar.
>
> **Para F-013 · H-3 de F-034** (`specs/F-034-archivo-persistido-en-erp/design.md`
> §8): la puerta de archivo de gráfico y cierre (`exigir_parte_archivado`) mira
> el **estado** de la traza guardada pero **no su biblioteca** (`drive_id`): un
> parte archivado en la biblioteca de IT pasa igual que uno de Posventa. No se
> tocó en F-034 (D-8); es terreno de F-013, junto con el asunto de las 133
> trazas de IT.
>
> **Queda**: **Bloque 6** (T15 mutación —con los mutantes equivalentes del
> `if` de `_codigo_de_incidencia`—, T16 y T17 MANUAL del humano, T18 verde).
> Informe: **`progress/impl_F-034.md`** §9.

> ## ✅ F-034 · BLOQUE 4 HECHO · 2026-09-23 · siguiente: Bloque 5 (alcance y documentación)
>
> **T11 cerrada** (`56e1102`). `reintentarCierre` (`js/app.js`) ya **espera**
> `vaciarPendientes()` de F-031 antes de lanzar el circuito y, si el vaciado
> falla, **no lanza nada** y pinta `AVISO_SIN_GUARDAR`, igual que
> `confirmarArchivo`; retira además el aviso de un intento anterior. H-2
> cerrado. El cuerpo de las peticiones no cambia (R31). Test nuevo
> `tests_js/reintento_vaciado.test.js` (12), que **ejecuta `app.js`** en
> `node:vm` con la API doble: RED con traza real (5 fallos, R29 y R30; el
> cierre salía con el número corregido y sin guardar) y verde. `node --test
> "tests_js/*.test.js"` 322/322; `pytest` del front 256 passed; ningún test
> existente tocado. `bash harness/init.sh` en verde (cobertura 88/88, solo
> Python). Nada escrito en ningún sistema; backend y `features.json` sin tocar.
>
> **Hallazgo nuevo H-6** (no cambiado, anterior a F-034): guardar una
> corrección de un parte «adjuntado» lo pone en «listo» (`_anotarVeredicto`,
> F-026) y esconde el botón «Reintentar el cierre»; el parte sigue saliendo
> por «Archivar y cerrar» si el guardado sale bien.
>
> **Queda**: **Bloque 5** (T12 contador de consultas, T13 alcance cerrado,
> T14 documentación) y **Bloque 6** (T15 mutación, T16 y T17 MANUAL, T18
> verde). Informe: **`progress/impl_F-034.md`** §8.

> ## ✅ F-034 · BLOQUE 3 HECHO · 2026-09-23 · siguiente: Bloque 4 (el front)
>
> **T8 (RED), T9 y T10 cerradas** (`e1603db`, `d3bccda`, `2a6efc4`).
> `POST /api/cerrar` ya decide **con lo guardado**: `paso_cierre` coteja el nº
> de incidencia en **1 bis** (completos → declarados, `solo_incidencia=True`)
> antes de hablar con nadie, también en dry-run, y **cierra la reclamación del
> nº guardado**; la puerta de archivo es la compartida (`exigir_parte_archivado`,
> traza guardada); la firma pierde `numero_incidencia` y gana
> `codigos_declarados`; `cerrar._como_contexto` ya no fabrica la `TrazaArchivo`;
> los dos errores nuevos son 409 también en `cerrar`. RED con traza real (37
> fallos; la sonda de antes cerraba la reclamación que nombraba el cuerpo) y
> verde: 134 tests de F-034. **H-4 cerrado** según la decisión del líder (nº
> guardado sin tramos → 409 `CodigoNoConsta` en gráfico y cierre; archivar
> idéntico, con tests; `design.md` §4.2 enmendado con fecha). Tests existentes
> adaptados con 3 líneas de comprobación sustituidas y explicadas; tabla de
> F-031 ampliada **solo en filas**. `bash harness/init.sh` en verde: 3.200
> passed, cobertura **86/86**. Nada escrito en Sigrid, SharePoint, Azure ni PG;
> sin DDL; sin tocar `features.json`.
>
> **Queda**: **Bloque 4** (T11, `reintentarCierre` espera
> `vaciarPendientes()`), **Bloque 5** (T12–T14: contador de consultas, alcance
> cerrado, documentación) y **Bloque 6** (T15 mutación —ojo: el `if` de
> `_codigo_de_incidencia` es ya inalcanzable, mutantes equivalentes—, T16 y
> T17 MANUAL, T18 verde). Hallazgo nuevo para el reviewer: **H-5** (el cotejo
> no iguala `RS26.08 - 0123` con `RS26.08/0123`; lado seguro, criterio de R12).
> Informe: **`progress/impl_F-034.md`** §7.

> ## ✅ F-034 · BLOQUE 2 HECHO · 2026-09-23 · siguiente: Bloque 3 (`/api/cerrar`)
>
> **T4 (RED), T5, T6 y T7 cerradas** (`0e48a8d`, `de054ef`, `5291b51`,
> `bc9a6ce`). `POST /api/adjuntar` ya decide **con lo guardado**: la puerta de
> archivo compartida `exigir_parte_archivado` (en `puerta_de_estado.py`) lee
> `ctx.situacion.archivo` y nunca `ctx.archivo`; `paso_grafico` coteja en
> **1 bis** (completos → declarados) antes de hablar con nadie, también en
> dry-run, y busca la reclamación y compone el nombre con los códigos
> **guardados**; la firma pierde `numero_incidencia`/`codigo_obra` y gana
> `codigos_declarados`; el borde ya no fabrica la `TrazaArchivo`; los dos
> errores nuevos son 409. RED con traza real (39 fallos) y verde: 81 tests de
> F-034. Tests existentes adaptados con **cero `assert` retirados**; tabla de
> F-031 ampliada **solo en filas** (autorizado). `bash harness/init.sh` en
> verde: 3.147 passed, cobertura **69/69**. Nada escrito en Sigrid,
> SharePoint, Azure ni PG; sin DDL.
>
> **Queda**: **Bloque 3** (T8–T10, `/api/cerrar` y `paso_cierre`, lo más grave:
> qué reclamación se **cierra**). Hasta entonces la rama **no es desplegable**:
> adjuntar y cerrar tienen reglas distintas. Pendiente de decidir (humano o
> reviewer) antes o dentro del Bloque 3: **H-4**, un nº guardado de solo
> separadores todavía llega al 400 de `_codigo_de_incidencia` con un texto que
> ya no es cierto (seguro, sin tocar el ERP). Luego Bloques 4–6 (T11–T18).
> Informe: **`progress/impl_F-034.md`** §6.

> ## ✅ F-034 · BLOQUE 1 HECHO · 2026-09-23 · siguiente: Bloque 2
>
> **T1, T2 y T3 cerradas** (`34982e7`, `633a8fb`, `75cb5ac`). T3: módulo nuevo
> `application/pipelines/codigos_del_parte.py` (`CodigosDelParte`,
> `codigos_guardados`, `exigir_codigos_declarados` con `solo_incidencia` e
> `y_por_eso`, `exigir_codigos_completos` → `CodigoNoConsta`); `paso_archivo.py`
> y `archivar.py` lo importan **sin cambiar ninguna regla**, y el mensaje de
> archivar es **byte a byte** el de F-031 (test propio). Enmienda fechada y
> mínima de dos tests de F-031 (solo la tabla de ubicaciones y un `import`) y
> recuadros en R26 y T3, según la decisión del humano de abajo.
> `bash harness/init.sh` en verde: 3.097 passed, cobertura **43/43**. Nada
> escrito en Sigrid, SharePoint, Azure ni PG; sin DDL.
>
> **Queda**: **Bloque 2** (T4–T7, `/api/adjuntar` y `paso_grafico`), que al
> llevar `codigos_declarados`/`CodigosDelParte` al gráfico tendrá que ampliar
> las filas de la tabla de F-031 (autorizado); luego Bloques 3 a 6 (T8–T18),
> con la mutación (T15) y las MANUAL (T16, T17). Informe:
> **`progress/impl_F-034.md`** §5.

> ## ▶ F-034 DESBLOQUEADA · 2026-09-23 · decisión del humano sobre el choque de T3
>
> Respuesta literal: **«si»**, a las dos propuestas de `progress/impl_F-034.md`
> §2.4 y §2.5:
>
> 1. **Opción (a)**: enmienda fechada y mínima de los tests de F-031. En
>    `test_f031_alcance_cerrado.py`, **solo** la tabla
>    `NOMBRES_NUEVOS_Y_DONDE_VIVEN` y su comentario («Enmienda del 2026-09-23
>    (F-034)»); en `test_f031_nombrado_persistido.py`, **solo el `import`** de
>    `codigos_guardados`. Se enmiendan también R26 y la verificación de T3. El
>    control «dónde vive lo nuevo» lo hereda y amplía `test_f034_alcance_cerrado.py`
>    (T13). Ninguna regla de F-031 cambia.
> 2. **§2.5**: el mensaje de archivar no cambia ni un byte; la parte fija es
>    común y `y_por_eso` lleva la cola de cada endpoint («no se ha adjuntado
>    nada…», «no se ha cerrado nada…», con la acción de guardar la corrección).

> ## ✔ (resuelto) F-034 · Bloque 1 parado en T3 · 2026-09-23
>
> El choque de T3 con el control siempre activo de `test_f031_alcance_cerrado.py`
> quedó resuelto por la decisión del humano de arriba. Detalle del bloqueo:
> `progress/impl_F-034.md` §2.

> ## ✅ F-031 CERRADA · 2026-09-23 · desplegada y en uso
>
> Review APROBADO, `init.sh` en verde, mergeada y desplegada (backend 11:01 UTC).
> V1 y V2 dadas por buenas por el humano («todo ok»), **sin detalle pegado**, y
> el guion de V1 tenía dos defectos: todo en **`progress/cierre_F-031.md`**.
> **Siguiente: F-034**, spec aprobada; después F-013.

> ## ✅ DESPLIEGUE CON LAS VENTANAS ABIERTAS · 2026-09-23 · encargo operativo, sin feature
>
> Decisión del humano: *«quiero que por defecto publique abierto, no
> cerrado»*; *«Las dos»*. `infra/desplegar_backend.ps1` fija ahora
> `ARCHIVO_HABILITADO=true` y `CIERRE_HABILITADO=true`; **`-VentanasCerradas`
> las cierra las dos**. El defecto del **código** (`config/settings.py:228` y
> `:312`, `default=False`) **no cambia**. Tests de R33/H2/T18 reescritos con
> control negativo; enmienda fechada bajo R33 de F-010 y notas en F-006 R20,
> F-009 R37, F-012 R39; `DESPLIEGUE.md`, `INTEGRACION.md`, `ARCHITECTURE.md` y
> cabeceras de 22, 19 y 14 al día; `90_push_dev_main.ps1` con `--no-pager`.
> Rama `chore/despliegue-ventanas-abiertas`, fusionada en `dev` con `--no-ff`.
> Nada ejecutado contra Azure.
>
> **Pendiente de decidir:** (1) `verificar_despliegue.ps1` no sale en verde con
> la ventana de archivo abierta (su guarda no se ha tocado); (2) docstrings de
> `function_app.py` que dicen «se despliega apagada», fuera del encargo;
> (3) `azure-apps/postventa_incidencias.md` (`:86`, `:400-401`, `:783-785`)
> dice que se despliegan apagadas: no se ha tocado ese repositorio.
> **Riesgo aceptado**: con la ventana del ERP abierta, cualquier versión
> desplegada escribe en Sigrid PRO sin puerta manual, y hasta que F-034 esté
> desplegada `/api/adjuntar` y `/api/cerrar` toman el número de incidencia del
> cuerpo. Informe: `progress/impl_despliegue_ventanas_abiertas.md`.

> ## ✅ SPEC DE F-034 APROBADA · 2026-09-22 · `spec_ready`
>
> **Aprobada por el humano el 2026-09-22** («a, aprobado»): **D-1 opción (a)**
> —F-031 mergeada en `dev` (`bd8d577`) y F-034 rebasada encima— y D-2 a D-8
> con la recomendación. **No arranca la implementación hasta que F-031 quede
> `done`**: sus verificaciones V1 y V2 son del humano y el arnés solo admite
> una feature `in_progress`.
>
> **`specs/F-034-archivo-persistido-en-erp/`** (requirements, design, tasks).
> Rama `feature/F-034-archivo-persistido-en-erp`, creada desde `dev` (`127e457`).
> No se ha escrito código de producción y no se ha tocado Sigrid, SharePoint,
> Azure ni PostgreSQL.
>
> **Las dos mitades, medidas sobre `dev`:**
>
> - **A · el estado del archivo** (D-6 de F-033): `adjuntar.py:262-265` y
>   `cerrar.py:235-238` fabrican la `TrazaArchivo` con el `estado_archivo` del
>   cuerpo, y el front lo manda fijo (`js/pipeline.js:540` y `:631`, constante
>   de `:158`). Detrás no hay otra puerta que mire el archivo.
> - **B · los dos códigos** (H-1 de F-031): `paso_grafico.py:157` elige la
>   reclamación y `:175-176` nombra el fichero; `paso_cierre.py:155` elige **qué
>   reclamación se cierra en producción**. Las diez referencias de la ficha
>   ampliada están verificadas una a una.
>
> **Lo que responde la spec, con medición:**
>
> - **El contrato HTTP NO cambia** (R18): mismos campos obligatorios, mismos
>   400, un 409 más por endpoint. El front no cambia lo que manda (R31), así que
>   backend y front se despliegan por separado y en cualquier orden
>   (`design.md` §9).
> - **El front SÍ se toca, en un solo punto** (R29). Hallazgo propio **H-2**:
>   `js/app.js:866-882` (`reintentarCierre`) entra al circuito llamando a
>   `_lanzarTanda([parte])` **sin pasar por el vaciado** que F-031 puso en
>   `confirmarArchivo`. Es el único camino del front que llega a `/api/cerrar`
>   sin vaciar los pendientes.
> - **Parte sin archivar** → 409 con el `ParteNoArchivado` que ya existe, con el
>   estado **persistido** en el mensaje. **Códigos que difieren** → 409
>   `CodigosNoCoinciden` (la de F-031), cotejo **normalizado** (F-032), abortando
>   **antes** de hablar con el ERP y antes de escribir ninguna traza.
> - **Ninguna sentencia más** (R2, R10, R38): todo sale de `ctx.situacion`, que
>   desde F-030 trae los dos códigos y desde F-033 la traza del archivo. Cero
>   columnas, cero métodos del puerto, cero DDL.
> - **Ventanas de escritura**: **[MEDIDO]** `adjuntar.py:163-167` y
>   `cerrar.py:141-144` construyen los adaptadores **como argumentos**, así que
>   `CIERRE_HABILITADO` apagado da **503 antes de cualquier puerta**. Los 409
>   nuevos son inalcanzables en local sin inyectar los puertos, y eso cambia la
>   verificación manual (T16).
> - **Dry-run**: el cotejo se aplica también con `commit=false` (R14). Un dry-run
>   que enseñara la reclamación que nombra un cuerpo que miente estaría
>   enseñando otra cosa.
>
> ## ⛔ DECISIÓN QUE BLOQUEA EL ARRANQUE · D-1
>
> **F-031 NO está en `dev`.** `git rev-list --left-right --count
> dev...feature/F-031-nombrado-persistido` → **`0 23`**. F-034 necesita cuatro
> piezas suyas que en `dev` no existen: `es_el_mismo_codigo`,
> `CodigosNoCoinciden`, `CodigosDelParte`/`_codigos_guardados` y
> `vaciarPendientes()`.
>
> - **(a) recomendada**: el humano mergea `feature/F-031-nombrado-persistido` a
>   `dev` y F-034 se rebasa encima. Es el orden que él fijó. **Coste**: espera a
>   las dos verificaciones manuales de F-031 (T14, T15), que siguen pendientes.
> - **(b)**: F-034 mergea esa rama dentro de la suya y las dos llegan juntas.
>   Consigue lo mismo sin esperar a nada.
> - **(c) no**: reescribir copias propias de las cuatro piezas.
>
> **El implementer no arranca hasta que el humano cierre D-1** (T1 de
> `tasks.md`).
>
> ## Decisiones abiertas, con recomendación (`design.md` §11.2)
>
> Las siete restantes se pueden cerrar con la recomendación, pero se enseñan:
>
> - **D-2** · `CodigosDelParte` y su cotejo → **módulo nuevo compartido**
>   `application/pipelines/codigos_del_parte.py` (lo aplican los tres pasos;
>   precedente exacto: `puerta_de_estado.py`).
> - **D-3** · `estado_archivo` del cuerpo → **sigue obligatorio y validado (400)
>   y no decide nada**; no se coteja (un 409 ahí solo podría saltar cuando el
>   cliente se queda corto, sin ninguna escritura que evitar) y no se retira del
>   contrato (cambiarlo obligaría a coordinar el despliegue del front).
> - **D-4** · «lo guardado está incompleto» → **409** con error propio
>   `CodigoNoConsta`, no el 400 de hoy.
> - **D-5** · ¿se toca el front? → **sí, solo `reintentarCierre`**.
> - **D-6** · la puerta de archivo → **unificada** en `puerta_de_estado.py`
>   (`exigir_parte_archivado`), hoy son dos copias.
> - **D-7** · los dos `str` de los pasos → **se sustituyen** por
>   `codigos_declarados`, no se conservan.
> - **D-8** · cotejar además la **biblioteca** de la traza (hallazgo **H-3**:
>   ninguna puerta la mira, un parte archivado en IT pasa igual) → **no aquí,
>   es F-013**.
>
> **H-3 queda anotado para F-013**, que ya tiene abierto el asunto de las 133
> trazas de la biblioteca de IT.
> ## ✅ F-031 · BLOQUES 4 Y 5 HECHOS · 2026-09-22 · lista para el reviewer
>
> **15 de las 17 tareas cerradas.** Las dos que quedan son **T14 y T15**, las
> verificaciones `MANUAL (humano)`: **no las ejecuta ningún agente**. El guion
> de las dos, con su comando y qué mirar en cada paso, está listo para copiar
> en **`progress/impl_F-031.md` §8 ter**.
>
> Informe completo de estos dos bloques, con las **11 desviaciones de los
> cuatro bloques reunidas en una sola lista**: `progress/impl_F-031.md`.
>
> **`bash harness/init.sh` en VERDE.** Cobertura de líneas cambiadas **100 %**
> (28/28, umbral 80 %). Mutación de la feature entera: **3 de 3 muertos, 0
> supervivientes** (78,6 s, 3 workers). Estos dos bloques **no cambian ni una
> línea de producción**: solo tests de alcance y documentación.
>
> ### Bloque 5 · las puertas de rigor
>
> - **T16** · campaña de mutación lanzada con la **línea base comprobada de
>   verdad**, reejecutando las tres suites **enteras y sin caché** antes de
>   lanzarla (3.066 + 256 + 310, todo verde), no fiándose del verde cacheado
>   del arnés. El alcance sigue siendo 305 líneas de Python porque **el mutador
>   solo muerde `.py`** (`harness/alcance.py:134`): el JavaScript del Bloque 3
>   no entra, y se dice así en vez de omitirlo.
> - **T17** · arnés en verde, con la rama correcta.
> - **T14 y T15** · **del humano**. V1 ya es ejercitable entera desde el
>   Bloque 3; V2 es la única comprobación contra la biblioteca real y va con
>   dry-run y autorización expresa.
>
> ### Bloque 4 · cierre de alcance y documentación
>
> - **T11** · `services/postventa-api/tests/test_f031_alcance_cerrado.py`, **10
>   controles** en verde. Cada frontera lleva **dos**: el del diff de la rama
>   (`git diff dev...HEAD`) y su hermano que **no depende de `git`** y se
>   comprueba en cualquier rama, que es lo que lo convierte en guardia y no en
>   foto.
> - **T12** · dos recuadros **«Precisado por F-031 el 2026-09-22»** en
>   `docs/ARCHITECTURE.md` (paso 6 del pipeline y semántica 8), la nota de
>   **CIERRE** del hallazgo en `specs/F-030-veredicto-persistido/design.md`
>   §10.7 y la nota al margen del nombrado en `specs/F-006-sharepoint/design.md`
>   §4. Y lo de abajo sobre `azure-apps/`.
> - **T13** · H-1 verificado y **ya decidido** (ver más abajo).
>
> ### `azure-apps/postventa_incidencias.md` NO cambia — medido, y no se ha tocado
>
> `design.md` §7.1 lo anticipaba y se ha comprobado leyendo el documento:
>
> | Lo que el documento dice | ¿Cambia con F-031? |
> |---|---|
> | Qué expone: la tabla de endpoints, `POST /api/archivar` («escribe en la biblioteca, exige que el parte conste guardado, si no 409 sin subir nada») | **No.** Sigue siendo cierto, y ahora **más**: el 409 gana un motivo, no un código nuevo |
> | El contrato HTTP | **No.** Los cinco campos obligatorios del cuerpo son los mismos (R10) y las seis claves de la respuesta también (R26) |
> | Cómo se llama el fichero y dónde se archiva | **No.** `<cod obra> - <cod incidencia> PARTE FIRMADO.pdf`, carpeta por código de obra. F-031 cambia de dónde salen esos dos códigos, no el nombre que producen |
> | Qué consumimos: Graph, `sigrid-api`, el PostgreSQL compartido | **No.** Ni una llamada más, ni una consulta más, ni DDL |
> | Las variables de entorno | **No.** Ninguna nueva y ninguna con otro significado |
> | El volumen contra el PostgreSQL compartido (§5) | **No.** El vaciado del front solo **adelanta** guardados que el rebote de 1,5 s iba a hacer igual, y **no dispara ninguno** si no hay nada escrito sin guardar (R22) |
>
> Por eso **no se ha tocado `azure-apps/`**: no hay nada que actualizar. Si el
> líder quisiera añadir una línea de precisión al endpoint, sería un adorno, no
> una corrección: hoy el documento no dice nada falso.
>
> ### T13 · HALLAZGO H-1 · verificado hoy y **ya decidido**
>
> La anotación que T13 pide **ya existe** más abajo en este mismo fichero (la
> escribió el `spec-author` al aprobarse la spec) y el humano **ya la decidió**
> el 2026-09-22: se recoge ampliando la ficha de **F-034** (recomendación D-6).
> Lo que se ha hecho en esta tarea es **comprobar que sigue siendo cierta**, que
> es lo único que quedaba por hacer:
>
> 1. **Las ocho referencias están medidas y vigentes hoy**, leídas una a una:
>    `adjuntar.py:94-95, 107-108, 148-149, 172-173` (el cuerpo trae los dos
>    códigos y viajan al paso) → `paso_grafico.py:116-117, 157, 175-176` (con
>    ellos se **nombra el gráfico** y se **localiza la reclamación**);
>    `cerrar.py:100, 149` → `paso_cierre.py:117, 155` (con el número del cuerpo
>    se elige **qué reclamación se cierra en el ERP de producción**).
> 2. **La ficha de F-034 está ampliada**: su `acceptance` tiene ya el punto de
>    los dos códigos persistidos citando H-1 y estas mismas líneas, y su
>    `description` lleva la enmienda «AMPLIADA el 2026-09-22 por decisión del
>    humano». O sea: la decisión **está ejecutada**, no solo tomada.
> 3. **F-031 no lo ha tocado ni de refilón**, y hay test que lo vigila:
>    `test_f031_r29_la_rama_no_toca_adjuntar_ni_cerrar_ni_sus_pasos`. La
>    tentación era real —F-031 acaba de escribir `_codigos_guardados(ctx)` y los
>    dos endpoints de al lado ya leen la misma `SituacionParte`—, y no se ha
>    cedido: cambiar de dónde sale el `numero_incidencia` de `/api/cerrar`
>    cambia **qué se cierra en producción**, y eso no se decide dentro de una
>    ficha que no lo ha revisado.
>
> **Nada pendiente de decisión aquí.** H-1 entra por F-034, que ya lo lleva
> escrito.

> ## 🔧 F-031 · BLOQUES 2 Y 3 HECHOS · 2026-09-22 · faltan el Bloque 4 y el 5
>
> **T1–T10 cerradas: las dos mitades de la feature están hechas.**
>
> - **Bloque 2 (backend, T2–T7)**: el fichero se nombra con el `codigo_obra` y
>   el `numero_incidencia` **guardados**, y los dos que vienen en el cuerpo de
>   `POST /api/archivar` dejan de nombrar y pasan a **cotejar**: si no cuadran,
>   **409 y no se archiva nada**.
> - **Bloque 3 (front, T8–T10)**: `js/autoguardado.js` gana
>   `vaciarPendientes()` —fuerza lo escrito y sin guardar de **cualquier**
>   parte y **espera**, con tope de tres rondas— y `confirmarArchivo` lo espera
>   **después** de resolver la confirmación única de F-025 y **antes** de
>   calcular la tanda (R19). Si el vaciado no sale bien, **la tanda no se
>   lanza** y se pinta el aviso (R20).
>
> Informe completo de los dos bloques, con la fase RED y las evidencias
> medidas: **`progress/impl_F-031.md`**.
>
> `bash harness/init.sh` en **verde**. Servicio `front`: **256 passed** y
> **310 tests de JavaScript** (`node --test "tests_js/*.test.js"`), con
> `autoguardado.test.js`, `confirmacion.test.js` y `circuito.test.js` **sin
> tocar**. Puerta de cobertura **100 %** (28/28, umbral 80 %) — esas 28 líneas
> son las del Bloque 2: la puerta mide **solo Python** y el Bloque 3 no cambió
> ni una línea de Python de producción.
>
> ### ✅ Se levanta la condición de despliegue
>
> El bloque anterior dejaba escrito que **no se despliega F-031 hasta tener las
> dos mitades**, porque solo el backend **empeora** el caso de la corrección
> reciente (`design.md` §1.3). **Las dos están.** Lo que falta para cerrar la
> feature no es funcionalidad.
>
> ### Lo que queda
>
> - **Bloque 4 (T11–T13)**: `tests/test_f031_alcance_cerrado.py` (R29), la
>   documentación (`docs/ARCHITECTURE.md`, las notas de cierre en las specs de
>   F-006 y F-030, y dejar escrito que `azure-apps/postventa_incidencias.md`
>   **no** cambia) y la anotación de H-1.
> - **Bloque 5 (T14–T16)**: **V1** y **V2** manuales (necesitan una persona
>   delante) y la campaña de mutación de la feature entera. **V1 ya es
>   ejercitable entera**: hasta este bloque, su primera mitad —«no ver el 409
>   porque el vaciado lo evita»— no se podía comprobar.
>
> ### Dos desviaciones declaradas, para que las mire el reviewer
>
> 1. **Bloque 2** · `design.md` §9 daba `tests/test_f033_archivar_http.py` por
>    intacto y **no lo era**: su caso del circuito F-032 manda un formulario con
>    `0626` contra una base que guardaba `0677`, así que con el cotejo nuevo
>    salía un 409. Se ha puesto la base a decir lo mismo que el formulario, que
>    es el mundo real.
> 2. **Bloque 3** · se ha añadido un fichero de test que `tasks.md` no pedía,
>    `services/postventa-front/tests/test_f031_front.py` (6 casos sobre el texto
>    fuente de `app.js`). Sin él, **R19 se quedaba sin ningún test**, contra R28
>    y contra el rigor `critico` de la ficha: `js/app.js` no lo ejecuta ninguna
>    suite y R19 es un orden entre dos líneas. Mismo planteamiento que
>    `test_f025_front.py` y `test_f026_front.py`, que ya existen.

> ## ✅ SPEC DE F-031 APROBADA · 2026-09-22 · `spec_ready`, lista para implementar
>
> **Aprobada por el humano el 2026-09-22** («si») con las recomendaciones de
> D-1 a D-7. El hallazgo **H-1** se recoge **ampliando la ficha de F-034**,
> que pasa a cubrir también el `codigo_obra` y el `numero_incidencia` que
> `/api/adjuntar` y `/api/cerrar` toman del cuerpo.
>
> `specs/F-031-nombrado-persistido/` (requirements, design, tasks). Rama
> `feature/F-031-nombrado-persistido`, desde `dev` (`7b013ff`). **No se ha
> escrito ni una línea de código de producción** y no se ha tocado SharePoint,
> Sigrid, Azure ni PostgreSQL: todo lo medido sale de leer el árbol.
>
> **Lo que la medición cambió respecto a la ficha**: los dos códigos guardados
> **ya viajan** en la consulta de situación desde F-030
> (`sentencias.py:635` trae `p.codigo_obra, p.numero_incidencia`, y
> `mapeo.py:432-433` los deja en `ResultadoValidacion`). Así que F-031 **no
> cuesta ninguna consulta, ninguna columna, ninguna sentencia ni ningún método
> nuevo del puerto**. Es lo contrario de F-033.
>
> **La segunda mitad, medida en el front**: `confirmarArchivo`
> (`js/app.js:703-746`) lanza la tanda **sin mirar si queda algo sin guardar**;
> `autoguardado.hayPendiente` (`js/autoguardado.js:283`) existe y **no lo llama
> nadie**. La ventana real son los **1.500 ms** de rebote de
> `js/config.js:64` más el guardado en vuelo. Y ojo: hacer **solo** el backend
> **empeoraría** ese caso —archivaría con el código viejo, en silencio—, así que
> las dos mitades van juntas (`design.md` §1.3).
>
> ### Decisiones abiertas que necesita validar el humano (`design.md` §11)
>
> **Bloquean el arranque D-1, D-3 y D-5**; las otras se pueden cerrar con la
> recomendación.
>
> | Id | Pregunta | Recomendación |
> |---|---|---|
> | **D-1** | ¿De dónde lee el paso los códigos guardados? | De `ctx.situacion.validacion`, que ya los trae. La alternativa (campos propios en `SituacionParte`) mete dos copias del mismo dato en el mismo objeto |
> | **D-2** | ¿Cómo llega al paso lo declarado en el cuerpo? | Parámetro explícito, y el endpoint deja de rellenar la `ExtraccionParte` de pega |
> | **D-3** | ¿Qué pasa si el cuerpo difiere de la base? | **409 y no se archiva.** Archivar con lo guardado más un aviso llegaría **después** de subir el PDF, y con L1 de F-033 eso ya no se arregla |
> | **D-4** | ¿Siguen obligatorios los dos campos del cuerpo? | Sí: dejan de nombrar y pasan a **cotejar**. El contrato HTTP no cambia |
> | **D-5** | ¿Qué hace el front antes de archivar? | Forzar el guardado y esperar; si falla, **no se lanza la tanda**. La tanda se calcula **después** del vaciado, porque guardar revalida y puede encogerla |
> | **D-6** | Hallazgo **H-1** (abajo) | Ampliar el `acceptance` de **F-034** |
> | **D-7** | ¿El cotejo compara literal o normalizado? | Normalizado (F-032): `RS 26.09/0178` y `RS26.09/0178` son el **mismo** código y no pueden dar 409 |
>
> ### HALLAZGO H-1 · fuera de alcance, para decidir
>
> `/api/adjuntar` y `/api/cerrar` toman `codigo_obra` y `numero_incidencia`
> **del cuerpo**, igual que archivar: `adjuntar.py:94-95, 107-108, 148-149,
> 172-173` → `paso_grafico.py:116-117, 157, 175-176` (nombra el fichero **y**
> localiza la reclamación), y `cerrar.py:100, 149` → `paso_cierre.py:117, 155`
> (elige **qué reclamación se cierra en el ERP de producción**). Es la misma
> familia y **más grave** que esta ficha, y **F-034 no lo cubre**: su
> `acceptance` habla solo del `estado_archivo`. Recomendación: ampliar F-034.
>
> ### Encaje con F-013 (aprobada, en espera)
>
> F-013 §2.3 y §8.2 declaran que **F-031 decide de dónde salen los códigos** y
> que su `resolver_destino` los recibe del paso. F-031 los deja resueltos en
> **un solo punto** dentro de `paso_archivo` y **no toca** nada del terreno de
> F-013: ni estructura de la biblioteca, ni Sigrid, ni creación de carpetas.

> ## ✅ VERIFICACIONES DE F-033 CERRADAS · 2026-09-22 · **Posventa lo está probando en real**
>
> El responsable dio la feature por cerrada: *«ahora lo esta probando postventa
> en produccion. da la feature por cerrada»*. **T13 hecha y medida** el
> 2026-09-18 (133 trazas, 0 `pendiente`). **T14 NO recorrida como está
> escrita**: no hay foto antes/después de un re-archivado ni
> `AVISO_YA_ARCHIVADO` observado. Acta con lo que respalda el cierre, lo que no,
> y cómo cerrar el hueco cuando se quiera:
> **`progress/cierre_verificaciones_F-033.md`**.
>
> **Sigue abierto**: F-034, F-031 y F-013 (aprobada, en espera de las dos). Y la
> decisión de las **133 trazas de la biblioteca de IT**, que con F-033 no se
> subirán nunca a Posventa.

> ## MEDICIONES PREVIAS AL DESPLIEGUE · 2026-09-18 · F-032 T14 y F-033 T13, EJECUTADAS por el humano
>
> `infra/25_mediciones_despliegue.ps1`, solo lectura del schema `postventa`.
>
> - **F-033 T13 (R26): CUMPLIDO.** 133 trazas, las 133 `archivado` y con
>   biblioteca; **0 `pendiente`**.
> - **Para F-013 (O-2):** las 133 están en **una sola biblioteca**, la de IT
>   (primer archivado 2026-08-26, último 2026-09-18). Con D-1 de F-033 ninguna se
>   subirá a Posventa. El humano dijo que lo de IT «eran pruebas, se puede
>   olvidar»; la decisión sobre estas trazas sigue abierta para F-013.
> - **F-032 T14 (R26): 1 fila.** `hash_parte` `b7e9b037…d1ce` (RS26.09/0178,
>   obra 0626), archivado 2026-09-17 07:16 UTC, guardado con el código
>   `RS 26.09/0178`, carpeta `Postventa/0626`, fichero
>   `0626 - RS 26.09 - 0178 PARTE FIRMADO.pdf`. Es el parte del caso que
>   originó F-032. Por R27 **no se re-archiva desde el circuito**, y desde
>   F-033 el propio L1 lo impide: la traza `archivado` corta antes de subir, así
>   que el nombre nuevo no puede generar un huérfano. El fichero con el nombre
>   viejo está en la biblioteca de IT. Si se quiere renombrar, lo hace una
>   persona a mano; el sistema no borra ni renombra nada.

> ## ✅ CERRADA · 2026-09-18 · **F-033 · L1 contra el duplicado, conectada**
>
> Review **APROBADO** (`progress/review_F-033.md`, cuatro hallazgos de gravedad baja y
> ninguno bloqueante). Rama `feature/F-033-l1-traza-archivo`, commits locales,
> **sin push y sin merge a `dev`**. **No se despliega sin T13.** T13 sirve además para
> contar cuántas trazas `archivado` apuntan a IT (observación O-2 de la review:
> con D-1 esos partes no se subirán nunca a Posventa; lo decide el humano en F-013).
>
> ### Verificaciones MANUAL pendientes (del humano, listas para copiar)
>
> **T13 · antes de desplegar (R26).** Solo lectura, dentro del schema
> `postventa`, con las credenciales del humano:
>
> ```sql
> SET search_path TO postventa;
>
> -- 1. Cuántas trazas hay en cada estado, y cuántas con biblioteca.
> SELECT estado, count(*) AS trazas, count(drive_id) AS con_biblioteca
> FROM postventa.archivos
> GROUP BY estado
> ORDER BY estado;
>
> -- 2. Las que se quedaron en 'pendiente': posibles ficheros subidos
> --    sin traza final (ArchivoSinTraza). Sin drive_id ni web_url.
> SELECT hash_parte, carpeta, nombre_fichero, intentos
> FROM postventa.archivos
> WHERE estado = 'pendiente'
> ORDER BY hash_parte;
> ```
>
> Anotar el resultado en `progress/` **sin identificadores de biblioteca**. Lo
> esperable: cero filas en la segunda. Si sale alguna, una persona mira esa
> carpeta en SharePoint antes de desplegar.
>
> **T14 · después de desplegar (R27).** Con autorización expresa para un parte
> concreto que ya conste `archivado`, y la ventana `ARCHIVO_HABILITADO`
> abierta solo para ello:
>
> 1. Anotar los tres valores de
>    `SELECT estado, intentos, archivado_at_utc FROM postventa.archivos WHERE hash_parte = '<hash>';`
> 2. Volver a archivarlo desde el front (o `POST /api/archivar` con el mismo
>    cuerpo).
> 3. Comprobar: la respuesta trae `AVISO_YA_ARCHIVADO` («este parte ya estaba
>    archivado: se devuelve el destino que ya tenía y no se ha vuelto a
>    subir»); en SharePoint el fichero conserva su fecha de modificación y no
>    hay otro; y la consulta del paso 1 devuelve **los mismos tres valores**
>    (`intentos` igual: no hubo ninguna escritura).
> 4. Cerrar la ventana.

> ## BLOQUE 3 HECHO · 2026-09-18 · **F-033, T9–T12 · documentación y cierre** (`in_progress`, listo para el reviewer)
>
> Rama `feature/F-033-l1-traza-archivo`, commits `444a50c` (T9), `801eb45`
> (T10), `ae698a1` (T11) y el de T12 (informe y este bloque). Detalle y
> **resumen para el reviewer, con las siete desviaciones D-impl-1…7**, en
> `progress/impl_F-033.md`.
>
> - T9: `docs/ARCHITECTURE.md`, «Precisado por F-033 el 2026-09-18» bajo las
>   tres capas; solo añade líneas (+17, −0).
> - T10: `tests/test_f033_alcance_cerrado.py`, fichero propio (D-impl-7):
>   sin DDL, sin front, sin D-6 ni nombrado; dos mitades por frontera y las
>   tres guardas del diff. Se comprobó que se ponen rojos ante un `.sql`
>   nuevo y ante un uso de `drive_id_vigente` fuera de su sitio.
> - T11: línea base verde reejecutada sin caché (2993 passed); mutación
>   **21 mutantes, 0 supervivientes** (8 workers, 253 s).
> - T12: `bash harness/init.sh` en verde: 2993 passed, 20 skipped;
>   cobertura de líneas cambiadas 100 % (65/65).
> - Lo que el proyecto expone o consume **no cambia**: `azure-apps/` no se toca.
>
> **Qué queda**: revisión (reviewer) contra `CHECKPOINTS.md`; **T13** (humano,
> lectura antes de desplegar) y **T14** (humano, después de desplegar), con
> los comandos listos para copiar en el informe. No desplegar sin T13.

> ## BLOQUE 2 HECHO · 2026-09-18 · **F-033, T5–T8 · L1 en el paso y en el endpoint** (`in_progress`)
>
> Rama `feature/F-033-l1-traza-archivo`, commits `b98ac7d` (T5, RED),
> `dec048e` (T6), `6f98f9b` (T7), `88eee31` (T8). Detalle en
> `progress/impl_F-033.md`, sección «Bloque 2».
>
> - `paso_archivo` ya **no** acepta `traza_previa`: L1 lee
>   `ctx.situacion.archivo`, la situación que leyó la puerta, sin consulta
>   propia. Entra `drive_id_vigente` y `archivar.py` le pasa
>   `SHAREPOINT_DRIVE_ID`.
> - Traza `archivado` en otro destino → corta igual y avisa
>   (`AVISO_ARCHIVADO_EN_OTRO_DESTINO`). `pendiente` en otra ruta → sigue, con
>   aviso y log. `SIN_CAMBIOS` en la traza previa → relee una vez y no sube;
>   en la final → log, no es fallo.
> - RED real: el circuito de doble archivado con `RepositorioComoLaBase`
>   caía por **dos subidas** (`assert 2 == 1`); hoy, una.
> - `bash harness/init.sh` en verde: 2985 passed; cobertura de líneas
>   cambiadas 100 % (65/65).
>
> **Para el reviewer** (en el informe, «Desviaciones… (bloque 2)»): D-impl-4
> (montaje del caso de circuito corregido tras el RED, sin aflojar), D-impl-5
> (un `pendiente` sin ruta avisa como «None/None»; no pasa en producción) y
> D-impl-6 (el 503 de la relectura de R18 lleva el texto genérico del borde).
>
> **Qué queda**: **Bloque 3** (T9 `ARCHITECTURE.md`, T10 control de alcance,
> T11 mutación con cero supervivientes, T12 `init.sh` final). Y T13/T14 del
> humano. No desplegar antes.

> ## BLOQUE 1 HECHO · 2026-09-18 · **F-033, T1–T4 · la traza en la situación** (`in_progress`)
>
> Rama `feature/F-033-l1-traza-archivo`, commits `29758f0` (T1, RED),
> `257456d` (T2), `60e61c7` (T3), `9d0fc33` (T4). Detalle en
> `progress/impl_F-033.md`.
>
> - `SituacionParte` trae `archivo` (quinto campo, último, `None` por omisión).
> - La traza viaja en `select_veredicto_y_cierre` como tercer `LEFT JOIN`:
>   **siguen siendo dos sentencias** por `consultar_situacion` (medido).
> - `upsert_archivo` ya **no pisa** una fila `archivado` (`WHERE … <> %s`,
>   estado como parámetro); `RepositorioComoLaBase` imita esa semántica.
> - Sin DDL. Ninguna escritura contra ningún sistema.
> - `bash harness/init.sh` en verde: 2931 passed; cobertura de líneas
>   cambiadas 100 % (21/21).
>
> **Desviaciones a revisar** (en el informe, «Desviaciones»): dos tests que
> fijaban el conjunto exacto de campos de `SituacionParte` y una fila literal
> de diez en `test_f005_logs_…` no estaban en la lista de `design.md` §7; se
> han tratado como cambio de forma, manteniendo la igualdad exacta. Y el
> ayudante de fila de `test_f030_veredicto_persistido.py` que §7 sí listaba
> **no** se toca: alimenta a `fila_a_validacion_y_cierre`, que sigue siendo
> de diez.
>
> **Qué queda**: **Bloque 2** (T5–T8, L1 en el paso y en el endpoint) y
> Bloque 3 (T9–T12). Hasta el bloque 2, `/api/archivar` no cambia de
> comportamiento: no desplegar el bloque 1 suelto.

> ## SPEC APROBADA · 2026-09-18 · **F-033 · L1 contra el duplicado, conectada** (`spec_ready`)
>
> **Aprobada por el humano el 2026-09-18** con todas las recomendaciones
> (D-1 a D-7). D-6 dado de alta como **F-034** (`critico`, bloqueada por
> F-033). Orden: **F-033 → F-031 → F-034 → F-013**.
>
> **Dato nuevo del humano, el mismo día**: *«lo que esta en IT eran pruebas,
> se puede olvidar.»* Deroga la premisa H4 de F-013 («lo de IT se queda en IT,
> localizable»): no hay que documentar cómo localizarlo. Pendiente de enmendar
> en la spec de F-013 (recuadro fechado) y de decidir qué pasa con las trazas
> `archivado` que apuntan a IT, porque con D-1 esos partes no se subirían
> nunca a Posventa.
>
> Rama `feature/F-033-l1-traza-archivo` (desde `dev`, `11dda9d`). Spec en
> `specs/F-033-l1-traza-archivo/` (requirements R1–R27, design, tasks T1–T14).
> Rigor `critico`. **Sin DDL. Sin código de producción. Sin escrituras en
> ningún sistema**: todo lo medido es lectura del repositorio, incluida la spec
> de F-013 en su rama (`8f72e66`).
>
> **Lo medido de la ficha, verificado**: `paso_archivo.py:97` (`traza_previa`,
> no `:96`), `archivar.py:118-131` no la pasa, solo la pasan
> `test_f006_paso_archivo.py` y `test_f019_orden_archivado.py`;
> `SituacionParte` (`estado.py:189-248`) sin traza; `upsert_archivo` pisa sin
> `WHERE`. Y la situación cuesta **dos** sentencias, fijado por tests
> (`test_f028_persistencia.py:458` y `:1453`).
>
> **Decisión de diseño cerrada por el criterio de la ficha**: la traza viaja
> como tercer `LEFT JOIN` dentro de `select_veredicto_y_cierre` (siguen dos
> sentencias). **No** hay `consultar_archivo` en el puerto, aunque la ficha lo
> nombraba: sería la tercera sentencia y una segunda fuente (design §3.1).
>
> ### Decisiones abiertas que tiene que validar el humano (design §10)
>
> - **D-1** Traza `archivado` en **otro destino** (nombre de F-032, biblioteca
>   de F-013): recomendación **cortar siempre** por `hash` + estado, con aviso
>   propio que diga que sigue donde estaba. Con eso R25 de F-013 queda cumplido
>   sin que F-013 añada nada.
> - **D-2** Quitar `traza_previa` del paso y leer L1 solo del almacén:
>   recomendación **sí**; los tests migran sembrando la situación, sin tocar
>   asertos.
> - **D-3** Rastro: recomendación **no pisar** (`archivado` terminal en el
>   `upsert`, como `cierres`/`graficos`, sin DDL). Histórico append-only
>   descartado mientras no haya caso.
> - **D-4** Re-archivo deliberado del mismo parte: recomendación **no existe
>   desde el circuito**. Un escaneo nuevo es otro `hash` y se archiva normal;
>   mover lo archivado lo hace una persona.
> - **D-5** Traza `pendiente` con otra ruta (posible subida huérfana de un
>   `ArchivoSinTraza`): recomendación **seguir con aviso + log**.
> - **D-6 · HALLAZGO**: `adjuntar.py:262-265` y `cerrar.py:235-238` leen
>   «consta archivado» **del cuerpo**, y el front lo manda **fijo**
>   (`pipeline.js:540`, `:631`). La puerta del gráfico no tiene otra detrás que
>   mire el archivo: un parte aprobado y sin archivar se adjuntaría al ERP.
>   Recomendación: **ficha nueva `critico`**, después de F-033 y antes de F-013.
>   No se arregla en F-033.
> - **D-7** Carrera en la traza previa (`SIN_CAMBIOS`): recomendación **releer
>   una vez y cortar**, sin subir.
>
> Verificaciones **MANUAL (humano)** ya escritas: T13 (lectura antes de
> desplegar: trazas por estado y las `pendiente`) y T14 (re-archivar un parte
> archivado tras desplegar, con autorización, y comprobar que no cambia nada).

> ## ENMIENDA DOCUMENTAL · 2026-09-22 · **F-013: lo de IT se olvida, pero no se borra**
>
> Enmienda **solo de spec**, sin una línea de código, en la rama
> `feature/F-013-archivo-posventa`. Recoge dos frases del humano con recuadro
> fechado, citando la premisa original sin borrarla (patrón de R28 de F-010):
>
> - **2026-09-18**, *«lo que esta en IT eran pruebas, se puede olvidar»*:
>   **deroga** la mitad de la premisa **H4** que obligaba a documentar **cómo
>   localizar** lo archivado en IT.
> - **2026-09-22**, *«los partes en IT se pueden olvidar, pero no borrar»*:
>   la precisa. **No se borra nada**: ni los ficheros de la biblioteca de IT,
>   ni las filas de `postventa.archivos`, ni se les retira la traza
>   `archivado` para poder re-archivarlos en Posventa.
>
> **Contrapartida aceptada y escrita**: con **D-1 de F-033** (cortar siempre
> por `hash` + estado) y las trazas intactas, los **133 partes** de IT
> —**[MEDIDO]** el 2026-09-18 con `infra/25_mediciones_despliegue.ps1`, todos
> `archivado` y todos en una sola biblioteca, la de IT— **nunca se subirán a
> la biblioteca de Posventa**. F-013 archiva allí **solo lo que se archive a
> partir de su despliegue**.
>
> **Queda CERRADA** la decisión abierta que dejaron el implementer de F-033 y
> su review (**observación O-2**, repetida en el acta de cierre de F-033):
> «qué hace F-013 con esas trazas». Respuesta: nada.
>
> Tocado, quirúrgicamente y sin reescribir secciones:
> `requirements.md` (fila **H4** de §0, dos filas nuevas en la tabla de
> «No entra», recuadro de §8, **R24** precisado, **R25** matizado, **R26**
> enmendado con su recuadro); `design.md` (fila de riesgo de §0.1, paso 3 del
> corte de §7.3 —tachado: ya medido, sale del corte—, nota en §8.1, nota en
> §8.3 sobre el `read` de IT y **§9 bis** nueva con la enmienda completa);
> `tasks.md` (**T17** ya no manda documentar cómo localizarlo, **T18**
> precisado, paso 3 del runbook tachado).
>
> **Sin cambios ejecutables**: ningún módulo, ninguna sentencia, ningún test
> de comportamiento. `bash harness/init.sh` **en verde** (2892 tests del api +
> 62 del arnés; puerta de cobertura N/A porque F-013 no cambia líneas Python
> frente a `dev`). Commit local, sin push. Rama devuelta a `dev` al terminar.
>
> **F-013 sigue `spec_ready`** y **sigue bloqueada por F-033 y F-031**. Matiz:
> **F-033 ya está cerrada** (implementada, aprobada, mergeada en `dev` y con
> sus verificaciones manuales en acta), así que la dependencia viva es
> **F-031**.

> ## SPEC APROBADA · 2026-09-18 · **F-013, mudar el archivo a la biblioteca de Posventa**
>
> **Aprobada por el humano el 2026-09-18** («si»), con la enmienda de D-4
> incluida. Queda `spec_ready` y **bloqueada por F-033 y F-031** (orden F-033 →
> F-031 → F-013). F-018 ya pedía asignar la biblioteca de Posventa en su
> criterio 2: no hace falta tocar esa ficha.
>
> **Enmendada el 2026-09-22** en lo tocante a lo archivado en IT: ver el
> bloque de arriba y `design.md` §9 bis. La aprobación no se reabre.
>
> Rama `feature/F-013-archivo-posventa` (desde `dev`). Spec en
> `specs/F-013-archivo-posventa/` (requirements, design, tasks). **Ni una
> línea de producción** y ninguna escritura en SharePoint, Sigrid, Key Vault,
> Azure ni PostgreSQL. Lecturas hechas: el datamart (`maestro.obras`) y el
> repositorio. La biblioteca de Posventa **no se pudo listar** desde la sesión.
>
> **Lo que cambia respecto a lo que se creía**: F-013 **no** es «cambiar tres
> variables». Medido: el nombre de la obra 0677 en Sigrid es «15 VIVIENDAS
> UNIFAMILIARES EN MIRASIERRA(MADRID)», el parte imprime la unidad como
> «Viviendas Bloque Villa 5» (Posventa la llama `VILLA 05`), y el código de
> obra no es único en Sigrid (922 obras, 846 códigos). Así que la carpeta **se
> encuentra** listando la biblioteca y casando, no se compone; y si no casa sin
> ambigüedad, **no se archiva** (409 con motivo). La obra y la unidad salen de
> Sigrid (`rcp→upv→obr`, lectura nueva por `sql/read`), y la obra de Sigrid
> tiene que coincidir con la del parte.
>
> ### Decisiones: CERRADAS por el humano el 2026-09-18 (`design.md` §9)
>
> Respuesta literal: *«si, pero quiero que tenga permiso para crear todas las
> carpetas no solo partes firmados.»* Aceptadas tal cual D-1 (base = raíz),
> D-2 y D-3 (orden **F-033 → F-031 → F-013**), D-5 (409 con motivo), D-6
> (regla de casado, condicionada a T2/T3), D-7 (503 si Sigrid cae) y D-R
> (**`critico`**; la ficha la actualiza el líder). **D-4 cambia**: el sistema
> puede crear **toda** la ruta que falte. Spec enmendada el mismo día, con
> recuadros fechados en R9, R13–R16:
>
> - **Cuándo se crea**: solo si en ese nivel no hay **ninguna** carpeta que
>   case **ni ninguna parecida** (R34). Si hay parecidas —otra grafía del mismo
>   código de obra, del mismo número de unidad o de la palabra clave del tramo
>   fijo, p. ej. `0677-MIRASIERRA`, `VILLA 05 - GARCIA`, `PARTES DE
>   INCIDENCIAS`—, **409 `<nivel>_parecida` y no se crea** (R35, con tests
>   obligatorios). Ambigüedad, 409 igual. Variable `SHAREPOINT_CREAR_CARPETAS`.
> - **Con qué nombre**: obra = `<cod> <con.res de esa obra>` literal (hoy
>   daría `0677 15 VIVIENDAS UNIFAMILIARES EN MIRASIERRA(MADRID)`); unidad =
>   `con.cod` o `con.res` de la `upv` según `SHAREPOINT_NOMBRE_UNIDAD`. **Nunca
>   se reformatea** (no se fabrica `VILLA 05` desde «Villa 5»). Los dos valores
>   **quedan condicionados a T2/T3** y se fijan en la parada **T4** con los datos
>   delante (R36, R37). Nombre imposible → 409, sin saneo, y todos los nombres
>   se comprueban antes de crear la primera carpeta (R38).
> - **Riesgo nuevo** (`design.md` §10, 11–14): duplicado por una grafía que ni
>   comparte el número (`VILLA CINCO`); nombre correcto pero feo para
>   Posventa; carpetas vacías si falla la subida. **Deshacer lo hace una
>   persona** (mover el PDF y borrar o renombrar la carpeta); el sistema no
>   borra, no mueve ni renombra nunca (R43). Nueva verificación manual **R42**:
>   primera creación real con Posventa avisada antes.

> ### Lo que el humano tiene que hacer antes de implementar la regla
>
> - **T2 y T3 son MANUALES y van antes del código**: los dos scripts de solo
>   lectura (`infra/23_destino_posventa.ps1`, `infra/24_ubicacion_sigrid.ps1`)
>   los escribe T1, y el humano los lanza para ver las carpetas reales de la
>   obra 0677 y cómo nombra Sigrid sus unidades. T4 es una PARADA.
> - **Para F-018** (no se toca aquí): al recortar a `Sites.Selected` hay que
>   conceder el **sitio de Posventa**. Conviene que el líder lo añada ya a la
>   ficha.
> - Lo archivado en IT se queda allí (H4); la documentación dirá cómo
>   localizarlo desde `postventa.archivos`.


> ## IMPLEMENTACIÓN CERRADA · 2026-09-17 · **F-032, bloques 4 y 5 (T11–T13, T15)**
>
> Rama `feature/F-032-codigos-sin-espacios`. Último encargo del líder: **T11,
> T12, T13 y T15**; **T14 es del humano**. El detalle vive en
> `progress/impl_F-032.md`.
>
> Con esto la implementación de F-032 está **terminada**: falta la medición de
> T14, el veredicto del reviewer y las verificaciones manuales de después del
> despliegue.
>
> - **T11**: `tests/test_f032_huella_intacta.py`, 10 tests. Los **tres
>   literales medidos en T1** —sobre `fd4fc70`, antes de tocar una línea—
>   escritos tal cual, y **los tres siguen valiendo lo mismo**. Con el
>   recálculo a mano con `hashlib` por un segundo camino y el efecto: un parte
>   no apto aprobado por una persona antes del cambio **sigue `aprobado`** y
>   sigue constando decidido por una persona.
> - **T12**: `tests/test_f032_alcance_cerrado.py`, 13 tests. R17, R22, R23, R24
>   y R29, cada uno con **dos mitades**: la del diff contra `dev` y otra que no
>   depende de `git` y se comprueba siempre. Es lo que evita el defecto que
>   F-030 tuvo que arreglar el 2026-09-17 —un control atado al diff deja `dev`
>   en rojo al mergear—: se copiaron sus tres guardas.
> - **T13**: la precisión fechada de F-032 en la **semántica 5** de
>   `docs/ARCHITECTURE.md`, debajo de la de F-028 y sin borrarla. **No** se
>   toca `azure-apps/postventa_incidencias.md`: no cambia endpoint, tabla ni
>   variable. El defecto **D-A1 ya está dado de alta como F-033**.
> - **T15**: mutación **3 mutantes, 3 muertos, 0 supervivientes**, 0 timeouts,
>   44,3 s, **3 workers efectivos** (tope 8). Informe en
>   `progress/mutacion_F-032.md`.
>
> `bash harness/init.sh` **en verde**: **2897 passed / 15 skipped** y puerta de
> cobertura **100 % de 12 líneas cambiadas** (umbral 80 %, nivel `critico`).
>
> ### Lo que el líder tiene que llevarle al humano
>
> 1. **T14 · la medición previa contra la base `postventa`**, de solo lectura y
>    dentro de nuestro schema. **Sin ella no se despliega** (R26), y va antes
>    del despliegue porque re-archivar pisa `postventa.archivos.nombre_fichero`,
>    que es la única pista del nombre viejo. La consulta está lista para copiar
>    en `progress/impl_F-032.md`, sección «T14». Lo esperable es **cero filas**.
> 2. Si devolviera filas: esos partes **no se re-archivan desde el circuito**
>    (R27) y lo decide una persona. El sistema no borra ni renombra nada.
> 3. **El criterio de aceptación 1 solo se puede dar por cumplido con un cierre
>    real**: escritura en el ERP de producción, con autorización expresa para
>    esa incidencia concreta, dry-run y confirmación.
>
> ### Desviaciones respecto a la spec
>
> **Una, consciente y menor**: `design.md` §1.1 listaba tres ficheros nuevos de
> test y se han escrito **cuatro**. Los controles de alcance (R17, R22, R23,
> R24, R29) fueron a un fichero propio, `test_f032_alcance_cerrado.py`, en vez
> de repartirse: miden **lo que la feature se prohíbe**, no lo que hace, y
> meterlos dentro del centinela de la huella lo habría diluido. Ningún
> requisito cambia de contenido. Razonada en el informe.
>
> **Ni una línea de producción** en estos dos bloques: los cuatro ficheros de
> producción se cerraron en T9. `aprobacion.py`, los centinelas de F-028 y
> F-026, el front, `infra/`, `persistencia/**`, `prompts.yaml`, `cierre.py` y
> `sigrid/consultas.py`: **intactos**, y comprobado con `git diff dev --stat`
> restringido a ellos, que devuelve vacío. Ninguna escritura contra Azure,
> Sigrid, SharePoint ni PostgreSQL.


> ## IMPLEMENTACIÓN · 2026-09-17 · **F-032, bloques 2 y 3 (T6–T10)**
>
> Rama `feature/F-032-codigos-sin-espacios`. Encargo del líder: **solo T6–T10**;
> el bloque 4 se encarga aparte. El detalle vive en `progress/impl_F-032.md`.
>
> Lo que arregla este encargo: que los dos códigos **se guarden limpios** en
> `postventa.partes`, para que nadie tenga que volver a editar un parte a mano
> como el 2026-09-17 con `RS 26.09/0178`. El bloque 1 había arreglado las tres
> **salidas** (ERP, nombre y carpeta); esto es la **entrada**.
>
> - **T6**: `tests/test_f032_saneo_en_la_extraccion.py` con R11–R16 por los dos
>   caminos. Fase RED con traza real: **21 failed, 8 passed**. Los 8 verdes son
>   las garantías que ya se cumplían —los siete textos se copian tal cual,
>   incluida una observación manuscrita con espacios dobles y saltos de línea—.
> - **T7**: `CAMPOS_DE_CODIGO` y `sanear_valor_leido` en
>   `domain/models/extraccion.py`, apoyándose en `normalizar_codigo` y **nunca
>   en una copia**. 24 passed / 6 failed, que es justo lo que pide la tarea.
> - **T8**: el saneo en `paso_extraccion::_completar_y_sanear` con el aviso de
>   R15, y la docstring del módulo corregida (decía que no normalizaba nada).
> - **T9**: el mismo saneo en `cuerpos.a_extraccion`, que es **la puerta por la
>   que el valor llega de verdad a la tabla**. Sin avisos y sin tocar el
>   contrato HTTP.
> - **T10**: el borde a borde. El de `POST /api/parte` ya se tendió en T6 (su
>   traza RED está allí); T10 añade `POST /api/estado`, el endpoint por el que
>   la corrección de una persona vuelve a la tabla —el camino del caso real—,
>   comprobado en rojo quitando el saneo del borde y restaurándolo.
>
> `bash harness/init.sh` **en verde**: 2874 passed / 15 skipped y puerta de
> cobertura **100 % de 12 líneas cambiadas**.
>
> ### Desviaciones respecto a la spec
>
> **Ninguna en el código de producción**: `extraccion.py`, `paso_extraccion.py`
> y `cuerpos.py` quedaron como dice `design.md` §4, letra por letra. Dos cosas
> que sí conviene que el líder sepa, y están razonadas en el informe:
>
> 1. **Un error del propio test de T6**, que T7 puso rojo: la tabla de formas
>    equivalentes metía `RS26.09 - 0178`. El saneo **no unifica separadores**
>    —eso es `a_codigo_de_sigrid`—. Corregida, y añadido el test que fija lo
>    contrario: `06 - 77` sanea a `06-77` y **no se parte por su guion** (F-028
>    R48).
> 2. **T10 encontró su test principal ya escrito**, porque el de R13 formaba
>    parte de «los casos de R11–R16» de T6. En vez de dejar la tarea vacía,
>    T10 añadió el segundo endpoint que escribe en `partes`.
>
> `aprobacion.py`, los centinelas de F-028 y F-026, el front, `infra/`,
> `persistencia/**` y `prompts.yaml`: **intactos**. Ninguna escritura contra
> Azure, Sigrid, SharePoint ni PostgreSQL. Los bloques 4 y 5 **no se han
> empezado**.


> ## IMPLEMENTACIÓN · 2026-09-17 · **F-032, bloques 0 y 1 (T1–T5)**
>
> Rama `feature/F-032-codigos-sin-espacios`. Encargo del líder: **solo T1–T5**;
> el bloque 2 se encarga aparte. El detalle vive en `progress/impl_F-032.md`.
>
> - **T1**: las tres huellas del control de `design.md` §7.2 medidas sobre
>   `fd4fc70` con el árbol limpio y **antes de tocar una línea**, confirmadas
>   por un segundo camino (`hashlib` a mano). Sin código de producción.
> - **T2**: `tests/test_f032_espacios_en_los_codigos.py` con la tabla entera de
>   §5. Fase RED con traza real: **39 failed, 69 passed**, todos por
>   `AssertionError` sobre el valor y ninguno por importación.
> - **T3**: `normalizar_codigo` elimina todos los blancos y desaparece
>   `_ESPACIOS_JUNTO_AL_SEPARADOR`. Docstring con la enmienda del 2026-09-17.
> - **T4**: suite completa sin `-x`. **Un solo fallo y el previsto**
>   (`test_f006_r8_los_espacios_interiores_se_colapsan_a_uno`). Los centinelas
>   de F-028, F-026 y F-009, verdes sin tocarlos.
> - **T5**: ese test, renombrado y con la expectativa nueva, y la **segunda
>   enmienda fechada de R8** en `specs/F-006-sharepoint/requirements.md`.
>
> `bash harness/init.sh` **en verde**: 2842 passed / 15 skipped y puerta de
> cobertura 100 % de 1 línea cambiada.
>
> **Sin desviaciones respecto a la spec.** `aprobacion.py`, los centinelas de
> F-028 y el front, intactos (reglas duras 1, 2 y 4). Los bloques 2 a 5 **no se
> han empezado**: se encargan aparte.


> ## EN CURSO · 2026-09-17 · **F-032: spec escrita, pendiente de aprobación del humano**
>
> Rama `feature/F-032-codigos-sin-espacios`. Escrita
> **`specs/F-032-codigos-sin-espacios/`** (requirements, design, tasks). **No se
> ha tocado ni una línea de código.**
>
> ### Lo que resuelve la spec, y lo que encontró por el camino
>
> 1. **El alcance es el que fijó el humano el 2026-09-17**: `normalizar_codigo`
>    elimina todos los blancos en vez de colapsarlos (una línea, cubre ERP,
>    carpeta y nombre de fichero) y la extracción sanea `codigo_obra` y
>    `numero_incidencia`. La huella (`aprobacion.py::_normalizar`) **no se
>    toca**, y queda escrito como alternativa descartada con su motivo y su
>    fecha (`requirements.md` §8, D1).
> 2. **Hacen falta DOS puntos de saneo en la extracción, no uno.** [MEDIDO]
>    `paso_extraccion` nunca persiste: su resultado va al front y vuelve en el
>    cuerpo. Quien construye la extracción que acaba en `postventa.partes` es
>    `cuerpos.a_extraccion` (`parte.py:117`, `estado.py:157`, `validar.py:57`).
>    Sanear solo en el pipeline **no cumpliría** el criterio de aceptación 3.
> 3. **Por qué NO se migran las filas ya guardadas, con un motivo que no estaba
>    escrito en ninguna spec.** [MEDIDO] `sentencias.py:589` lee
>    `p.codigo_obra, p.numero_incidencia` **de `partes`** y `mapeo.py:406-426`
>    los mete en el `ResultadoValidacion` sobre el que la puerta **recompone la
>    huella**. Un `UPDATE` de limpieza revocaría decisiones humanas vivas: es
>    tocar la huella por la puerta de atrás. Reprocesar un parte sí lo limpia
>    **y caduca su aprobación** (R19 de F-028), que es el comportamiento
>    correcto y así queda escrito.
> 4. **El riesgo del renombrado en SharePoint, resuelto y medido.** Un parte ya
>    archivado con el nombre sucio se re-archivaría con nombre nuevo y el viejo
>    quedaría huérfano: el reemplazo solo alcanza al homónimo. Se asume, pero
>    con una **medición previa obligatoria** (`design.md` §6.3, SQL de solo
>    lectura sobre nuestro schema) **antes de desplegar**, porque re-archivar
>    pisa `postventa.archivos.nombre_fichero`, que es la única pista del nombre
>    viejo. Lo esperable es cero filas: el parte de ayer se editó a mano antes
>    de archivarlo.
> 5. **Defecto D-A1, declarado y NO arreglado aquí.** [MEDIDO] La capa L1 de
>    idempotencia del archivo —la que `docs/ARCHITECTURE.md` describe en el paso
>    6— **está inerte**: `archivar.py:118-128` llama a `paso_archivo` sin
>    `traza_previa`, y el único sitio del árbol que la pasa son los tests
>    (`paso_archivo.py:96,131`). `SituacionParte` no la trae y el puerto no
>    tiene `consultar_archivo`. Es lo único que haría **imposible** el
>    duplicado.
> 6. **La tabla de casos** amplía la de F-028 a 13 formas del número y 8 del
>    código de obra, con el caso real de ayer escrito literal (`RS 26.09/0178`),
>    tabuladores y espacio no separable.
> 7. **El control de la huella para este cambio concreto**: tres veredictos
>    nuevos —con el espacio **dentro** del tramo, que es lo que F-028 no
>    tocaba—, medidos **antes** del cambio (T1 del bloque 0) y recalculados a
>    mano con `hashlib` por un segundo camino.
>
> ### Decisiones abiertas que necesita validar el humano
>
> - **Aprobar la spec** (PARADA 1) antes de que el implementer toque nada.
> - **§6.2 · defecto D-A1**: ¿se da de alta como feature propia lo de cablear la
>   traza previa del archivo, o se acumula a **F-031**, que ya va a mirar de
>   dónde salen los códigos con los que se nombra el fichero archivado?
> - **§6.3 · la medición previa (T14)** es la única tarea que necesita la base
>   real. Es de **solo lectura** y dentro de nuestro schema, pero la ejecuta el
>   humano o la autoriza: **sin ella no se despliega** (R26).
> - **D3 · el espacio de ancho cero (`U+200B`)** sobrevive al saneo —`split()`
>   no lo considera blanco— y produciría un nombre de fichero con un carácter
>   invisible que `nombre_admisible` acepta. Se declara y **no** se arregla:
>   ¿conforme, o se quiere dentro?
> - **El criterio de aceptación 1 solo se puede dar por cumplido con un cierre
>   real**: es escritura en el ERP de producción y exige autorización expresa
>   del humano para esa incidencia concreta.

> ## EN CURSO · 2026-09-16 · **F-030, bloques 4 y 5 entregados: la implementación está CERRADA**
>
> Rama `feature/F-030-veredicto-persistido`, commits **locales**, sin `push` y
> sin merge. Hecho: **T1–T20**, la feature entera de
> `specs/F-030-veredicto-persistido/tasks.md`. Informe completo, con las trazas
> de todas las fases RED, la cobertura y la mutación:
> **`progress/impl_F-030.md`**. Campaña de mutación:
> `progress/mutacion_F-030.md`.
>
> **Falta el APROBADO del reviewer**: la feature **no** se marca `done` hasta
> entonces.
>
> ### Qué traen estos dos bloques
>
> **El test que faltó.** `tests/utiles_pg.py` gana `RepositorioComoLaBase`, un
> doble que **guarda columnas y no objetos**: guarda las 18 de
> `valores_de_campos`, las 7 de `valores_de_validacion` y un histórico
> append-only, y recompone el veredicto con la **misma**
> `mapeo.fila_a_validacion_y_cierre` de producción. Que no pueda devolver el
> objeto que entró es todo su valor: es la propiedad que
> `RepositorioEnMemoria` no tiene y por la que el defecto de RS26.09/0178 pasó
> sin que ningún test se enterara. **`RepositorioEnMemoria` no se toca.**
>
> `tests/test_f030_circuito_borde_a_borde.py` recorre el circuito con **los
> cuerpos reales**: `POST /api/estado` → `POST /api/archivar`, y lo mismo con
> `/api/adjuntar` y `/api/cerrar` en **dry-run**, sobre un parte no apto con
> observaciones manuscritas. El formulario **dice la verdad** (`no_apto`,
> `cola_validacion_humana`) y el parte pasa igual, porque lo que decide es la
> aprobación de la persona. Con **dos control-negativo** por puerta: sin nada
> en la base, y con el parte guardado por `POST /api/parte` pero sin aprobar.
>
> **Compatibilidad hacia atrás, medida** (T16): una decisión ya guardada sigue
> abriendo las tres puertas **sin que nadie vuelva a decidir** y sin que la
> puerta apunte nada nuevo; y si el parte se revalida con otra lectura, la
> huella deja de coincidir y vuelve a `pendiente`. Es lo que el humano puede
> comprobar mañana con su parte.
>
> ### Los números, medidos
>
> - `bash harness/init.sh` → **ENTORNO LISTO (VERDE)**, exit code 0. Suite del
>   servicio: **2 734 passed, 0 failed, 3 skipped** en 20,6 s.
> - **PUERTA COBERTURA: 100,0 %** (30/30 líneas cambiadas, umbral 80 %, nivel
>   `critico`).
> - **Mutación: 3 mutantes, 3 muertos, 0 supervivientes**, 21,1 s, **3 workers**
>   (se pidieron 8 y se resolvieron a 3, uno por mutante). Más **tres mutantes
>   a mano** —la puerta leyendo `ctx.validacion`, la recomposición perdiendo
>   las observaciones y la recomposición perdiendo el número de incidencia—,
>   cazados por **84, 19 y 18** casos respectivamente.
> - **DDL: cero.** `git diff --name-only dev...HEAD` son 40 ficheros y ninguno
>   de `infrastructure/persistencia/sql/`. Hay un test que lo vigila (T17).
>
> ### `docs/ARCHITECTURE.md`, al día
>
> El punto 3 de «Semántica de dominio imprescindible» gana la **precisión
> fechada del 2026-09-16 de F-030**: lo que decide si un parte entra en el
> circuito es el estado derivado **del veredicto que consta guardado**, y
> **ningún endpoint del circuito emite veredicto**. Las tres capas anteriores
> —la regla general, F-026 y F-028— se conservan, y hay dos casos que lo
> vigilan.
>
> ### Lo que sigue abierto
>
> 1. **El riesgo de `design.md` §10.7 ya está DADO DE ALTA como `F-031`**
>    (commit `11c04d0`, estado `pending`): `/api/archivar` sigue nombrando la
>    carpeta y el fichero con el `codigo_obra` y el `numero_incidencia` **del
>    cuerpo**, no con los guardados. Hoy no hace daño porque el front manda lo
>    que leyó. **No hay nada que decidir aquí**: está en el backlog y F-030 no
>    lo cierra.
> 2. **V1 y V2**, las dos verificaciones MANUAL de la feature, **pendientes del
>    humano** y **ninguna es condición de cierre**:
>    - **V1 · HECHA el 2026-09-17, y con un matiz que importa.** El humano
>      desplegó F-030 en `dev` y archivó el parte `b7e9b037` de
>      **RS26.09/0178**: el circuito completo funcionó —archivar, adjuntar y
>      cerrar— **sin volver a decidir nada**, que es justo lo que §8 de
>      `design.md` prometía. F-030 queda verificada contra producción.
>      **El matiz**: antes tuvo que **editar a mano el código del parte**. La IA
>      había leído `RS 26.09/0178`, con un espacio dentro del primer tramo, y
>      con ese espacio la búsqueda en Sigrid —igualdad exacta, `consultas.py`
>      líneas 78-84— no encuentra la reclamación. O sea que V1 salió bien
>      **después** de una corrección manual que no debería haber hecho falta.
>      De ahí sale **F-032**.
>    - **V2 · el coste, medido.** Sigue **pendiente**.
>      Contar las consultas de una tanda real de 22 partes contra el PostgreSQL
>      compartido y comprobar que no ha subido respecto a F-028 (R18).
>
> Ventanas de escritura de `dev`: **las dos abiertas**
> (`ARCHIVO_HABILITADO` y `CIERRE_HABILITADO`). **Estos dos bloques no han
> ejecutado ninguna llamada real** contra Azure, Sigrid, SharePoint ni el
> PostgreSQL compartido.


> ## SUPERADO por el bloque de arriba · 2026-09-16 · **F-030, bloques 2 y 3**
>
> Rama `feature/F-030-veredicto-persistido`, commits **locales**, sin `push` y
> sin merge. Hecho: **T1–T12** de `specs/F-030-veredicto-persistido/tasks.md`
> (bloques 0 a 3). Informe, con las trazas de las tres fases RED y la del
> centinela: **`progress/impl_F-030.md`**.
>
> **La puerta ya juzga el veredicto guardado.** `exigir_parte_aprobado`
> consulta primero y lee `ctx.situacion.validacion`; **`ctx.validacion` no se
> vuelve a mirar ahí**, así que aunque alguien vuelva a meter un veredicto en
> el contexto, la puerta no se entera (R1). Y los tres endpoints
> —`archivar.py`, `adjuntar.py`, `cerrar.py`— han dejado de fabricar el suyo:
> `_como_contexto` devuelve `validacion=None`. El contrato HTTP no cambia:
> `veredicto` y `destino` siguen siendo obligatorios y siguen dando **400**
> ante un valor desconocido (R19, D6).
>
> **`bash harness/init.sh` → ENTORNO LISTO (VERDE).** Suite del servicio:
> `2 711 passed, 0 failed, 3 skipped`. **PUERTA COBERTURA al 100,0 %** (30/30
> líneas cambiadas, umbral 80 %, nivel `critico`). Lint: 61 avisos antes y 61
> ahora. **Cero regresiones.**
>
> Los **9 casos de T1** que reproducían el defecto están en verde: los 6 de
> `test_f030_r11_...` —la aprobación humana que no sobrevivía, que es
> RS26.09/0178— y los 3 de `test_f030_r7_...` —el cuerpo que miente—.
>
> ### Desviación de la spec, para que la mire el reviewer
>
> **El alcance de T11 era mucho mayor de lo que preveía `design.md` §5.5.** La
> spec listaba cinco ficheros de test a tocar y describía T9 como «un cambio
> mecánico en dos ayudantes». Lo medido: **232 casos en 14 ficheros** se
> quedaron en la puerta al mudarse la fuente del veredicto, y la spec nombraba
> tres de esos catorce. Los once restantes son tests de los **pasos** del
> pipeline, no de los endpoints, y §5.5 no los previó.
>
> No se paró porque la **dirección** no era ambigua: §10.5 la prescribe letra
> por letra —«cada uno se arregla preparando el veredicto en el doble; lo que
> **no** vale es relajar la puerta»— y el encargo hacía explícitamente mías las
> regresiones. Lo subestimado fue el **volumen**, no el método. **Ninguna
> puerta se aflojó**: el arreglo se apoya en un ayudante compartido
> (`con_el_veredicto_guardado`, en `tests/utiles_pg.py`) y dos builders de
> veredicto emitidos por `validar_parte` de verdad. Todo aislado en el commit
> `7d7dacc`, con los 14 ficheros listados uno a uno en el informe.
>
> Dos desviaciones menores, las dos en el informe: **T9 tocó tres ayudantes y
> no dos** (los que nombraba §5.5 no existen en ese fichero), y **dos asertos
> de `test_f006_archivar_http.py` cambiaron** porque miraban el stub que T10
> retira —pasan a afirmar algo más fuerte: que no se fabrica ninguno—. Ningún
> aserto de `test_f028_puertas.py`, `test_f028_huella_intacta.py` ni
> `test_f026_*` cambia (regla dura 4).
>
> ### Lo que sigue abierto
>
> 1. **Riesgo declarado y fuera de alcance (`design.md` §10.7)**: `/api/archivar`
>    sigue nombrando la carpeta y el fichero con el `codigo_obra` y el
>    `numero_incidencia` **del cuerpo**, no con los guardados. Hoy no hace daño
>    porque el front manda lo que leyó. Ya está **dado de alta como `F-031`**
>    (commit `11c04d0`, estado `pending`); F-030 no lo cierra.
> 2. **V1 y V2**, las dos verificaciones MANUAL de la feature entera: archivar
>    RS26.09/0178 en `dev` —escribe en SharePoint y exige autorización expresa
>    del humano para esa incidencia— y contar las consultas de una tanda real de
>    22 partes (R18). Ninguna es condición de cierre.
>
> **Siguiente encargo: el bloque 4 (T13–T15).** El doble `RepositorioComoLaBase`
> que guarda **columnas y no objetos**, y `test_f030_circuito_borde_a_borde.py`
> con los cuerpos reales de los dos endpoints sobre el caso de RS26.09/0178,
> con sus control-negativo.
>
> Ventanas de escritura de `dev`: **las dos abiertas**. Estos dos bloques no
> han ejecutado ninguna llamada real contra Azure, Sigrid, SharePoint ni el
> PostgreSQL compartido.


> ## ✅ AL DÍA · 2026-09-16 · **`infra/22_ventana_archivo.ps1`**: la segunda puerta ya tiene script
>
> Rama `chore/script-22-ventana-archivo`, commits **locales, sin `push`** y
> **sin merge a `dev`**. `bash harness/init.sh` → **ENTORNO LISTO**. Ni una
> línea de `services/` tocada. **La única llamada ejecutada contra Azure ha
> sido la LECTURA** del modo `-Estado`; no se ha abierto ni cerrado nada.
>
> ### Este servicio tiene DOS puertas de escritura, y son independientes
>
> | App Setting | Qué abre | Script que la gobierna |
> |---|---|---|
> | `CIERRE_HABILITADO` | el **ERP** de producción: `POST /api/adjuntar` (gráfico) y `POST /api/cerrar` | `infra/19_ventana_escritura.ps1` |
> | `ARCHIVO_HABILITADO` | el **SharePoint de Posventa**: `POST /api/archivar` | `infra/22_ventana_archivo.ps1` **(nuevo)** |
>
> **Abrir una NO abre la otra**, y para el circuito completo —archivar,
> adjuntar y cerrar— hacen falta **las dos**. La de SharePoint se seguía
> abriendo con un `az ... appsettings set` copiado a mano: exactamente el
> problema que el 19 vino a resolver para la del ERP. El 2026-09-16 el humano
> tuvo que abrirla a mano otra vez, y de ahí sale este script.
>
> **Y cada despliegue del backend vuelve a cerrar la de SharePoint**:
> `infra/desplegar_backend.ps1` línea 429 la fuerza a `ARCHIVO_HABILITADO=false`
> en cada pasada. Quien despliega y la quería abierta **tiene que volver a
> abrirla a mano**. Es el motivo de que apareciera cerrada tras el despliegue
> de las 07:33 UTC. El 22 lo deja escrito en su encabezado.
>
> ### Estado real leído hoy, y no es el que se suponía
>
> El modo `-Estado` del 22, ejecutado contra `func-postventa-dev` /
> `rg-postventa-dev`, dice **«abierta»**: `ARCHIVO_HABILITADO=true`. Contrastado
> con `az` a mano, y de paso **`CIERRE_HABILITADO` también está a `true`**.
> **Las DOS puertas de `dev` están abiertas ahora mismo**, y ninguna la ha
> abierto este trabajo. Si no hay una sesión de verificación en curso, procede
> cerrarlas: `19_ventana_escritura.ps1 -Cerrar` y
> `22_ventana_archivo.ps1 -Cerrar`. **Decisión del humano, no de un agente.**
>
> Detalle completo en `progress/impl_script22_ventana_archivo.md` y en el
> addendum del 2026-09-16 de `progress/impl_utillaje_puesta_en_marcha.md`.

> ## ✅ AL DÍA · 2026-09-16 · **F-009 CERRADA** con cinco huecos escritos y fechados · nace **F-029**
>
> Rama `feature/F-009-cierre-sigrid`, commits **locales, sin `push`** y **sin
> merge a `dev`**. `bash harness/init.sh` → **ENTORNO LISTO**. Trabajo
> **documental**: no se ha tocado una línea de `services/` y **no se ha
> ejecutado nada** contra Sigrid, SharePoint ni el PostgreSQL compartido.
>
> ### La decisión, y qué la respalda
>
> El responsable ordenó cerrar F-009 con estas palabras: **«ya he probado que
> cierra y escribe bien en sigrid. cierrala»**. Preguntado qué respalda esa
> prueba, respondió: **los dos cierres reales ya auditados, y ninguno nuevo** —
> `RS26.09/0150` del **2026-09-11** (`ide` 8457839, dentro de F-012) y
> `RS26.09/0149` del **2026-09-15** (`ide` 8467000, dentro de F-026). **Nadie
> ejecutó nada contra el ERP el 2026-09-16.** Mismo precedente que el cierre de
> F-012: los huecos se escriben, no se ocultan.
>
> ### Los cinco huecos que sobreviven al cierre
>
> | # | Hueco | Requisito | Por qué sigue abierto |
> |---|---|---|---|
> | 1 | **T22 pasos 2 y 5** · el `503` con la ventana cerrada, y que el dry-run no escribe | R37, R49 / R8, R10 | el `503` sale gratis pero nadie lo ha pedido; «no escribe» exige foto antes/después con la ventana abierta |
> | 2 | **T22 paso 4** · las seis comprobaciones de R9 y el bloque `grafico` | R9, R49 | ventana abierta y **por consola**: desde F-025 el front ya no pide ningún dry-run por sí solo |
> | 3 | **T23** · el `COUNT` en `dbo.usu`, R33 en `postventa.usuarios_sigrid`, y el `409` del login inexistente | R34, R33, R31 | **bloqueado además por un script roto** (`07_`), ver F-029 |
> | 4 | **T27** · el reintento sobre lo ya cerrado → `ya_cerrada`, sin escribir | R18, R42 | **el ÚNICO criterio de aceptación de la ficha que ningún cierre real ha ejercido**, y el único hueco que exige abrir la ventana de escritura |
> | 5 | **R22** · `filas_afectadas: 2`, y las fotos de partida del `MAX(ide)` y de `con.tiemod` | R22, T24 pasos 2/5/8 | **NO RECUPERABLE HACIA ATRÁS**: la foto que faltaba era la de **antes**. Exige una reclamación **abierta nueva** de la `0626`, que depende de Posventa |
>
> **Lo que sí está acreditado**: bloques 1–7 (T1–T21) con review **APROBADA**,
> **T25** y **T26** enteras, los pasos **6, 7 y 9 de T24** (R24, R25, R41, R43)
> por la sesión de solo lectura del 2026-09-15 —con el huso en **hora local,
> 0,0 min de desvío**—, **T28** (117 muertos, 6 supervivientes justificados) y
> **T29**.
>
> ### Qué se ha escrito
>
> | Fichero | Qué |
> |---|---|
> | `progress/cierre_F-009.md` | **el acta de cierre**: la decisión literal, qué acredita cada uno de los dos cierres reales, los cinco huecos uno a uno y la advertencia del hueco 5 |
> | `harness/features.json` | F-009 a **`done`**; criterio 3 **derogado por F-025** citando la premisa literal (lo que cayó es **la pantalla**, no la verificación del backend); criterio 5 acotado a «acreditado solo por tests»; `blocked_by` retirado con el porqué. **Y alta de F-029** |
> | `specs/F-009-cierre-sigrid/tasks.md` | **T22, T23, T24 y T27 explícitamente NO recorridas**, cada una con su motivo. T22 enmendada: no es Mirasierra sino la **0626**, y **R21 lo derogó R48** el 2026-09-06 |
> | `progress/guion_bloque8_F-009.md` | §4(a) desfasado, §9.4 son **cinco** huecos y no ocho, §0.2 resuelto, §9.5.5 cerrado, y un **§11** con el segundo cierre real, la verificación 6 de F-028 y lo que aporta F-028 |
>
> ### F-029 · la deuda que sobrevive
>
> **Dos scripts de `infra/` no arrancan** por el defecto de comillas de
> PowerShell 5.1 y **nunca se han ejecutado**:
> `infra/07_alta_usuario_sigrid.ps1` (líneas **161** y **248**) y
> `infra/17_traza_grafico_local.ps1` (línea **196**). El arreglo **ya existe y
> está probado**: `Invoke-PythonDelServicio`, en
> `infra/08_lectura_sigrid_comun.ps1`. Bloquean el hueco 3 (T23) y la
> precondición añadida de T24. **Prioridad baja, rigor `estandar`.**
>
> ### Dos cosas que este trabajo dejó escritas y que no estaban
>
> 1. **El front solo compone el cierre si el parte consta `aprobado`**
>    (`esCerrable` / `cuerpoDeCierre` en `js/pipeline.js`, R33 de F-028).
>    Archivado **ya no basta**, y la P5 del guion no lo decía. Ampliada.
> 2. **El histórico de estado NO es la fuente de cuándo se cerró una
>    incidencia**: `anotar_estado` fecha la fila con el instante en que **se
>    constata** el estado, no con el del hecho. Las fuentes son
>    `postventa.cierres` y la fila de `dbo.log` del ERP.
>
> ### Cabos abiertos de verdad, tras el cierre
>
> - `progress/peticion_posventa_prueba_F-012.md` sigue **escrita y sin enviar**.
>   Es **la llave del hueco 5** y también la del cierre real con espacios que
>   dejó pendiente F-028.
> - **F-029**, recién dada de alta.
> - Avisos de `ruff` (61) que **no son de ninguna feature**: salen de `harness/`.
> - **El cabo del «ni un cierre real» YA NO EXISTE**: `docs/INTEGRACION.md` y
>   `azure-apps/postventa_incidencias.md` llevan la sección «Lo que YA se ha
>   ejecutado contra el ERP» con los **dos** cierres, su `ide` y el veredicto
>   del huso. Que nadie lo vuelva a listar.

> ## 🧪 T27 de F-028 · **LAS SEIS VERIFICACIONES QUE EJECUTA EL HUMANO**, con su comando
>
> Lo pide el **hallazgo 1** de `progress/review_F-028.md`: F-009 tuvo su bloque
> propio aquí y F-028 no lo tenía, y aquí es donde se mira antes de desplegar.
> Detrás de la verificación 6 hay **un cierre real en el ERP de producción**.
>
> **Antes de nada, dos cosas del despliegue:**
>
> - **El front y la Function van juntos.** La rama es desplegable desde T18;
>   desplegar solo una mitad rompe la otra. El front, con `-SoloFront`: el modo
>   completo regenera el secreto y rompe el login.
> - **Las ventanas de escritura se despliegan cerradas** y hay **dos**:
>   `CIERRE_HABILITADO` (el ERP) y `ARCHIVO_HABILITADO` (SharePoint). Se abren
>   para las verificaciones 4 y 6, y **se vuelven a cerrar al terminar**.
>
> ### La consulta de solo lectura, que es la que decide las 1, 2 y 3
>
> ```sql
> SELECT estado_anterior, estado, decidido_por IS NOT NULL AS por_persona,
>        decidido_at_utc, motivo
> FROM postventa.historico_estado
> WHERE hash_parte = %s
> ORDER BY decidido_at_utc, cambio_id;
> ```
>
> Se lanza como las lecturas del bloque 8 de F-009: con el intérprete del
> servicio y `psycopg`, **sin `psql`**, que no está en el PATH de este puesto.
>
> ### Las seis
>
> | # | Qué se comprueba | Cómo, y el detalle que importa |
> |---|---|---|
> | **1** | El DDL **dos veces seguidas** no falla y **la semilla no duplica** | Desplegar y volver a aplicar. Su idempotencia es el `NOT EXISTS`. Importa más que antes: desde T15 **nadie escribe** en `postventa.aprobaciones`, así que **la semilla es lo único que la conecta con el sistema vivo** |
> | **2** | La aprobación que ya había **aparece sembrada** y su parte **sigue saliendo `aprobado`** | Es la de `RS26.09/0149`, la que aprobaste a mano el 2026-09-15. Se ve **desde la propia pantalla**. **Es la verificación que cierra T15**: antes había dos caminos y uno tapaba el fallo del otro; ahora solo hay uno, y si la semilla no copió bien el autor y la huella, **el parte saldrá `pendiente` y no hay nada detrás que lo rescate** |
> | **3** | Aprobar → rechazar → aprobar deja **tres** filas, en orden y ninguna pisada | Con la consulta de arriba. **Ojo al contarlas**: el primer guardado de un parte deja **su propia fila de constancia**, así que un parte no apto recién subido y luego rechazado enseña **dos**, no una |
> | **4** | Un parte **apto rechazado a mano NO se archiva** | **Es lo que pediste el 2026-09-15.** Era imposible por construcción hasta el bloque 4. Se hace entera desde la web: subir un parte que salga verde, rechazarlo con su motivo, y comprobar que **no entra en la tanda** |
> | **5** | Un parte cerrado responde **409**, y la web **lo explica** | Dos mitades y la web solo enseña una: **no ofrece el gesto** sobre un parte cerrado, así que hay que mirar **que lo explica** (la frase de por qué no se puede) y, aparte, que el 409 sigue estando para quien llame al endpoint por su cuenta: `curl -X POST …/api/estado` con un parte cerrado |
> | **6** | Un parte con el número **con espacios alrededor de la barra** cierra la incidencia | **El defecto que abrió el asunto 2.** **HAZ PRIMERO EL DRY-RUN** y mira que la reclamación que devuelve **es la que esperas**, antes de confirmar: el arreglo hace que ahora se encuentre una reclamación donde antes no se encontraba ninguna, y **que sea la correcta es lo que hay que ver con los ojos una vez** |
>
> ### ✅ Verificaciones 1 y 2, HECHAS el 2026-09-16
>
> `infra\21_historico_estado.ps1 -NumeroIncidencia "RS26.09/0149"` → **PASA**.
> La semilla **no ha duplicado** ninguna fila, y **la aprobación que había
> sobrevivió**: 1 aprobación en la tabla congelada, 1 vigente, y su fila humana
> en el histórico con **su autor y su hora reales** —`2026-09-15 12:29:51 UTC`,
> la que se dio el día 15—. El histórico tiene 4 filas repartidas en 3 partes.
>
> **Y un matiz que hay que conocer para no leer mal esta tabla.** El histórico
> de ese parte enseña dos filas:
>
> | # | desde | hasta | quién | cuándo (UTC) |
> |---|---|---|---|---|
> | 1 | — | `aprobado` | **persona** | 2026-09-15 12:29:51 |
> | 2 | `aprobado` | `cerrado` | máquina | **2026-09-16 11:47:11** |
>
> La segunda lleva fecha de **hoy**, y esa incidencia se cerró **ayer**. No es
> un defecto: `anotar_estado` fecha la fila con el instante en que **se
> constata** el estado, no con el del hecho. **La escribió la propia recarga**:
> el responsable volvió a cargar los partes hoy antes de lanzar el script, el
> parte se reprocesó, se derivó `cerrado` de su traza de cierre, y como el
> histórico aún decía `aprobado` se anotó el cambio con la hora de ese momento.
>
> ### Y esa recarga verificó, sin buscarlo, las dos cosas que más pesaban
>
> 1. **La aprobación del 2026-09-15 siguió vigente después del arreglo de los
>    espacios.** El reproceso volvió a leer el papel y a calcular la huella del
>    veredicto **con el arreglo ya desplegado**; si la huella se hubiera movido,
>    la aprobación se habría caído sola (R19) y el parte habría vuelto a
>    `pendiente`. No pasó. **Ese era el riesgo que la ficha de F-028 mandaba
>    tratar**, y T23 lo cerró en el dominio: ahora está comprobado **contra la
>    base real**.
> 2. **El histórico no creció con ruido.** Se recargaron varios partes y quedan
>    **4 filas en 3 partes**: solo se anotó el que de verdad cambió de estado.
>    La regla de «escribir solo si el estado cambió» (§24, §38.1) funciona en
>    real, que es lo que evita que la tabla acabe contando el ruido en vez de la
>    película.
>
> **Solo ocurre con los partes que ya estaban cerrados antes de que existiera el
> histórico** —los dos del piloto—: en uno nuevo, la constancia se escribe
> segundos después del cierre. Pero la consecuencia conviene tenerla escrita:
> **para saber cuándo se cerró de verdad una incidencia, la fuente NO es el
> histórico**, son `postventa.cierres` y la fila de `dbo.log` del ERP, que para
> `RS26.09/0149` dicen `2026-09-15 14:30:05` hora local y están auditadas campo
> a campo.
>
> ### Y una comprobación del despliegue, que no es de T27
>
> Que el host **publique la ruta nueva**: un `curl -X POST …/api/estado` contra
> el entorno es lo único que demuestra que el despliegue la recogió. Los tests
> la leen de `app.get_functions()`, que es lo que se despliega, pero eso no
> prueba que esté publicada.
>
> **Al terminar: cerrar las dos ventanas** con
> `infra\19_ventana_escritura.ps1 -Cerrar` y
> `az functionapp config appsettings set … ARCHIVO_HABILITADO=false`.

> ## ✅ AL DÍA · 2026-09-16 · **T26 y T28 de F-028: la implementación está CERRADA** · solo queda T27, que es del humano
>
> Rama `feature/F-028-estado-del-parte`, árbol limpio, commits **locales, sin
> `push`**.
>
> `bash harness/init.sh` → **ENTORNO LISTO**. **PUERTA COBERTURA 100,0 % de
> 297 líneas cambiadas (297/297)**, umbral 80 %, nivel `estandar`.
>
> ### Lo primero: la campaña de cierre, y por qué su número vale
>
> **32 mutantes, 32 muertos, 0 supervivientes, 0 timeouts** en 150,7 s
> (`python -m harness.mutacion --feature F-028 --base dev`; 21 ficheros, 2.118
> líneas en alcance). **No hay ningún superviviente que juzgar.**
>
> Y vale porque **la línea base se comprobó verde ANTES de lanzarla**, que es
> lo que invalidó la primera campaña de T13 y la entera del bloque 7. `init.sh`
> resolvió los dos servicios **por caché**, así que no bastaba: las cuatro
> suites se reejecutaron enteras y a mano —`api` **2.650 pasados**, `front`
> **250** (Python) y **298** (JavaScript), raíz **62**, cero fallos—.
>
> ### Lo que la campaña NO mide, dicho en voz alta
>
> - **El JavaScript y el HTML**: el arnés muta y mide solo Python, y los
>   bloques 6 y parte del 5 son front —**703 líneas añadidas y 325 borradas**
>   entre `pipeline.js`, `app.js`, `index.html` y `api.js`—. Lo respaldan los
>   **36 mutantes a mano** de T16/T17 (15) y T18 (21), todos muertos.
> - **Las retiradas**: T15 borró cinco ficheros (**2.611 líneas**) y lo borrado
>   no está en el alcance. Lo respaldan los **10 mutantes del revés** de §65.2
>   —reponer lo que se fue, o llevarse lo que debía quedarse—, todos muertos.
> - **Trece de los 21 ficheros en alcance no dan ni un mutante** (676 de las
>   2.118 líneas): el mutador no reescribe `is`, llamadas ni `try/except`. Los
>   respaldan los mutantes a mano de cada bloque.
>
> Recuento de la feature entera: **118 mutantes a mano, 116 muertos, 2
> supervivientes equivalentes con la equivalencia demostrada** (§95.3 y
> §105.3).
>
> ### Lo que el reviewer tiene sobre la mesa
>
> `progress/impl_F-028.md` §128–§136 reúne, para que no haya que rebuscarlo:
>
> - **§131 · las nueve desviaciones de `design.md`** declaradas por el camino,
>   con lo que hay que juzgar de cada una. Las tres de más peso:
>   `puerta_de_estado.py` (§31.1), `constancia.py` (§22.1) y `avisoDeEstado` en
>   `js/pipeline.js` (§83.1). Y una que no es del código sino de la spec: la
>   verificación de T20 —«T19 en verde»— **no es alcanzable sin T22** (§94.2).
> - **§132 · los puntos abiertos**: `ParteNoAprobable` vivo **sin emisor**
>   (§63.2); las **dos aserciones ciertas por construcción** sobre
>   `aprobaciones_consultadas` (§63.3); y que **las tres puertas siguen
>   levantando `ParteNoApto` y no `ParteCerrado`** (§31.2, decidido en §40.1).
>   Ninguno se ha tocado: son del reviewer.
> - **§135 · T27 entera, sin marcar**, con lo que cada bloque fue apuntando
>   sobre cada una de las seis verificaciones.
>
> ### Qué queda
>
> 1. **T27**, las seis verificaciones contra la base real y el ERP. **Las
>    ejecuta el humano tras desplegar**, y el front y la Function **se
>    despliegan juntos** (`infra/`).
> 2. El **reviewer** contra `CHECKPOINTS.md`.
> 3. `harness/features.json` **sin tocar**: F-028 sigue `in_progress`. Marcarla
>    `done` es del líder, tras el APROBADO.
> 4. Pendiente de propagar a `arnes-base` (**del líder**, el implementer no
>    toca el arnés): que la campaña avise de los ficheros en alcance sin
>    mutantes; que un servicio en **dos lenguajes** diga que mide y muta solo
>    uno; que `harness.mutacion` **compruebe la línea base** antes de empezar; y
>    que la caché del portero **no ve `docs/`**, así que un documento roto puede
>    pasar por verde.

> ## SUPERADO por el bloque de arriba · 2026-09-16 · **T23 y T24 de F-028 terminadas** · el control de la huella PASA
>
> Rama `feature/F-028-estado-del-parte`, árbol limpio, commits `6256762` (T23)
> y `0417104` (T24), locales, sin `push`.
>
> `bash harness/init.sh` → **ENTORNO LISTO**: **2.650 pasados**, 13 saltados,
> **0 fallos** en `api`; front en verde (caché); **PUERTA COBERTURA 100,0 % de
> 297 líneas cambiadas (297/297)**.
>
> ### Lo primero, porque es lo que el encargo pedía saber
>
> **Los tres controles de T23 pasan. Ninguna decisión humana vigente se ha
> invalidado, así que no había que parar.** El riesgo que la ficha mandaba
> tratar —que cambiar la normalización revocara aprobaciones que tomaron
> personas— queda **medido con el bloque 7 ya aplicado**, que era lo único que
> lo demostraba de verdad:
>
> - **el valor**: las **siete** huellas medidas en el árbol anterior al bloque
>   7 (`git worktree` sobre `71a5e00`) y en el de ahora son **idénticas**, y
>   van escritas **literales** en el test. Cuatro de las siete llevan el número
>   o la obra con espacios alrededor del separador;
> - **el acoplamiento**: `domain/models/aprobacion.py` importa exactamente
>   `__future__`, `hashlib` y `domain.models.validacion`. Ni `nombrado`, ni
>   `normalizar_codigo`, ni `tramos_de_codigo`;
> - **el efecto**: un parte aprobado por una persona sigue `aprobado` —incluido
>   el que tiene el número leído `RS26.09 /0149`, el caso exacto del riesgo— y
>   la pantalla sigue diciendo **«aprobado por una persona»**.
>
> ### Qué se ha cerrado
>
> - **T23** (`6256762`) · `tests/test_f028_huella_intacta.py`, **15 casos**.
>   **Ni una línea de código de producción.**
> - **T24** (`0417104`) · **siete recuadros fechados**: R12, R17 y R22 de F-026
>   enmendados (R56); R30 y R31 **precisados, no derogados** (R57); R36 de
>   F-025 con un segundo recuadro debajo del de F-026; los tres puntos de
>   `docs/ARCHITECTURE.md` que F-026 precisó, al día; y la **semántica 5**, que
>   pasa a decir que **los espacios alrededor del separador no forman parte del
>   código**. **42 casos nuevos**, ocho de ellos control negativo.
>   **Ningún texto original borrado**, y los tests de documentación de F-025 y
>   F-026 siguen en verde **sin tocarlos**.
>
> ### Tres cosas que el reviewer tiene que mirar con nombre propio
>
> 1. **§111.1** — el caso que recalcula la huella a mano **duplica a propósito**
>    el algoritmo dentro del test. Es una segunda opinión y por eso no importa
>    ninguna constante de `aprobacion.py`; el precio es que un cambio legítimo
>    del formato pondrá dos tests en rojo.
> 2. **§115.1** — la campaña automática da **32/32 sin supervivientes**, y
>    **no mide nada de este encargo**: T23 y T24 no añaden código de
>    producción. Lo que sí lo mide son los **13 mutantes a mano** de §115.2,
>    **13 muertos y ningún superviviente** (la primera campaña de la feature
>    sin ninguno).
> 3. **§117** — el **defecto latente D9** sigue sin arreglar, ahora **con
>    test**: una relectura que solo cambie los espacios alrededor de la barra
>    hace que una aprobación humana deje de contar. Arreglarlo cambiaría las
>    huellas ya escritas en `postventa.aprobaciones`, y el humano decidió el
>    2026-09-15 no alinear las dos normalizaciones aquí.
>
> ### Por dónde sigue
>
> **T25**, en su propio encargo: `docs/INTEGRACION.md` y
> `azure-apps/postventa_incidencias.md` —**dos repositorios, dos commits, sin
> `push`**—. Aviso vigente: `INTEGRACION.md` tiene un test que exige frases
> concretas (R26 de F-010, `tests/test_f010_integracion_expuesto.py`), y ya se
> rompió una vez esta semana por reescribirlo sin mirarlo. Después, el bloque
> 10: T26, T27 (las seis verificaciones MANUAL del humano tras desplegar) y
> T28.
>
> El informe completo, en `progress/impl_F-028.md` §109–§118.

---

> ## SUPERADO por el bloque de arriba · 2026-09-16 · **T21 y T22 de F-028** · la rama vuelve a estar EN VERDE
>
> Rama `feature/F-028-estado-del-parte`, árbol limpio, commits `30cf674` (T21)
> y `2482607` (T22), locales, sin `push`.
>
> `bash harness/init.sh` → **ENTORNO LISTO**: **2.593 pasados**, 13 saltados,
> **0 fallos** en `api`; front en verde (caché, árbol sin cambios); **PUERTA
> COBERTURA 100,0 % de 297 líneas cambiadas (297/297)**.
>
> **Los 25 rojos que declaraba §94 están los 25 en verde.** Y lo que más
> importaba de ellos: **los 4 de `tests/test_f028_puertas.py` —la red de
> seguridad del bloque 0— volvieron a verde SOLOS**, sin tocar ni una línea de
> ese fichero ni de las tres puertas. Fallaban por el código convertido, no por
> el control. El control nunca se aflojó.
>
> **Qué se ha cerrado: el bloque 7 entero, y con él el asunto 2 en el dominio.**
>
> - **T21** · `test_f006_r8_los_espacios_interiores_se_colapsan_a_uno` pasa a
>   esperar `"RS26.08-0123"`; R8 de F-006 recibe su **recuadro fechado** con el
>   patrón de R28 de F-010 —premisa citada literal, qué la invalidó, y **el
>   responsable, el 2026-09-15**, al ver fallar el circuito en real—; y
>   `tests/test_f028_documentacion.py` (nuevo, 6 casos) **fija ese recuadro**.
> - **T22** · `a_codigo_de_sigrid` compone por tramos:
>   `return "/".join(tramos_de_codigo(codigo))`. **Una línea** y su
>   importación. `cierre.py` no cambia en nada más: control negativo verificado
>   sobre el diff — ni `TEXTO_LOG_CIERRE`, ni `batch_de_cierre`, ni
>   `infrastructure/sigrid/escrituras.py`.
>
> ### Tres cosas que el reviewer tiene que mirar con nombre propio
>
> 1. **UN test existente cambió de expectativa** (§100), que es lo que la spec
>    manda declarar: `test_f006_r8_los_espacios_interiores_se_colapsan_a_uno`.
>    No es aflojarlo: R8 pedía que dos lecturas del mismo parte produjeran el
>    mismo nombre y **eso no se cumplía**; la garantía no se recorta, se cumple
>    por primera vez. Conserva su nombre, cita la expectativa vieja en su
>    docstring y **gana una segunda aserción** para no dejar de probar el
>    colapso que sí sigue vigente.
> 2. **La campaña automática da 32/32 y esta vez la línea base SÍ estaba verde,
>    pero no mide T22** (§105.1): el generador no produce ningún mutante sobre
>    `"/".join(...)`. Lo que respalda el bloque son los **15 mutantes a mano**:
>    14 muertos y 1 superviviente **equivalente**.
> 3. **El superviviente M8** (§105.3): la guarda `if not codigo: return ""` de
>    `a_codigo_de_sigrid` quedó **redundante** con el cambio de T22 —
>    `"/".join(())` ya es `""`—. Demostrado equivalente con ocho entradas. **No
>    se ha quitado**, y el porqué está escrito para que la decisión se tome
>    mirándola.
>
> **Decisión que `tasks.md` no enumera**: `tests/test_f028_documentacion.py` se
> crea en T21 con **solo los casos de R55**, para que «el recuadro presente»
> tenga verificación automática. **T24 lo extiende** con R56, R57 y R58.
>
> **Lo siguiente es el bloque 8 (T23)**: los tres controles negativos de que la
> huella de F-026 **no se ha movido**. No se ha entrado en él. Informe:
> `progress/impl_F-028.md`, secciones **99 a 108**.

> ## SUPERADO por el bloque de arriba · 2026-09-16 · T19 y T20 de F-028 · la rama estuvo en rojo (**resuelto por T22**)
>
> Rama `feature/F-028-estado-del-parte`, árbol limpio, commits `98968c8` (T19) y
> `c12d826` (T20), locales, sin `push`.
>
> **`bash harness/init.sh` sale EN ROJO, y es lo primero que hay que leer.**
> Hay **25 tests en rojo** con **dos** causas:
>
> - **1** es `test_f006_r8_los_espacios_interiores_se_colapsan_a_uno`, que es el
>   que **T21** tiene que actualizar. El encargo prohibía tocarlo y no se ha
>   tocado.
> - **24** son **una sola causa**: `a_codigo_de_sigrid` sigue convirtiendo con
>   `replace(" - ", "/")`, y el arreglo de R44 deja esa sustitución sin efecto.
>   Componer por tramos es **T22**, y el encargo prohibía entrar en ella.
>
> **T20 y T22 no se pueden separar**, y no es un descuido del implementer: es
> una consecuencia inevitable de R44. La línea de verificación de T20 en
> `tasks.md` —«T19 en verde»— **no es alcanzable** sin T22, y la propia T22 lo
> delata al pedir «T19 **entero** en verde». Entero en
> `progress/impl_F-028.md` **§94**.
>
> **Qué se ha cerrado: el arreglo de los espacios, en el sitio correcto.**
>
> - **T19** · `tests/test_f028_espacios_codigos.py`, **59 casos**, escrito
>   **antes** que el código: la tabla de `design.md` §9.3 fila a fila para las
>   dos conversiones. Falló en las **tres filas rotas**, y la quinta
>   (`RS26.09- 0149`) rompía además el nombre del fichero. Trazas pegadas en
>   **§92**.
> - **T20** · `normalizar_codigo` quita los espacios que flanquean a un
>   separador (R44); `SEPARADORES_DE_CODIGO` y `tramos_de_codigo` nuevas;
>   `nombre_de_archivo` compone uniendo tramos. **Un solo fichero de
>   producción**: `domain/models/nombrado.py`.
>
> `tests/test_f006_nombrado.py` queda **entero en verde salvo el único test de
> T21**, que era la condición que ponía el encargo.
>
> ### Tres cosas que el reviewer tiene que mirar con nombre propio
>
> 1. **La campaña automática de mutación da 32/32 y NO VALE** (§95.1): con la
>    línea base en rojo, el ejecutor da por muerto cualquier mutante. Lo que
>    respalda T20 son los **16 mutantes a mano** de §95.2, evaluados contra una
>    línea base construida verde a propósito: **15 muertos y 1 superviviente
>    equivalente**, demostrado con 55.987 cadenas (§95.3).
> 2. **Una decisión que `tasks.md` no enumera** (§93.2): un nº de incidencia de
>    solo separadores (`"/"`) ya no se archiva. No normaliza a vacío, así que la
>    guardia de F-006 R6 lo dejaba pasar, y al componer por tramos habría dado
>    `0626 -  PARTE FIRMADO.pdf` — un nombre que `nombre_admisible` **acepta**.
> 3. **El riesgo de la huella de F-026 sigue descartado y no se ha rediseñado
>    nada por él** (§93.4). El control explícito es el bloque 8 y **no** se ha
>    adelantado.
>
> **Propagación pendiente a `arnes-base`** (la tercera que anota esta feature):
> `harness.mutacion` **no comprueba que la línea base esté verde** antes de
> empezar, y publica un 100 % que solo dice que la suite ya fallaba.
>
> **Lo siguiente son T21 y T22, y hay que hacerlas juntas**: las dos devuelven
> la rama a verde; por separado la dejan rota entre medias sin ganar nada.
> Informe: `progress/impl_F-028.md`, secciones **90 a 98**.

> ## SUPERADO por el bloque de arriba · 2026-09-16 · T18 de F-028
>
> Rama `feature/F-028-estado-del-parte`, árbol limpio, `bash harness/init.sh` →
> **ENTORNO LISTO**: 2.528 pasados en `api`, **250 en `front`**, **298 casos de
> JavaScript** y cobertura **100,0 % de 283 líneas cambiadas**. Commit
> `4b85e6b`, local, sin `push`.
>
> **Qué se ha cerrado: la pantalla, y con ella el bloque 6 entero.**
>
> - **los dos gestos en el detalle** (R40), con el PDF delante y el campo de
>   motivo delante de los dos. El botón de **rechazar está deshabilitado
>   mientras no haya motivo** (R11), y un motivo de solo espacios no cuenta;
> - **las cuatro marcas** en la lista y en el detalle (R38): el rechazado gris
>   apagado y **tachado** —que no se confunda con «pendiente de mirar»—, el
>   cerrado azul y con candado, y el aprobado **por una persona** con anillo,
>   separado del que dio por bueno la máquina (R39);
> - **la frase del parte `cerrado`** (R41): la pantalla **explica** por qué no
>   se puede cambiar, en vez de fallar, y no ofrece ningún gesto;
> - **los textos de R43**, que son dos hechos distintos: «lo decidió una
>   persona · fecha» y «la decisión dejó de contar porque el veredicto cambió»;
> - **ningún `oid` en la sección del estado**, ni siquiera dentro de una
>   condición: lo pregunta `hayIdentidad()` (R42).
>
> Informe: `progress/impl_F-028.md`, secciones **80 a 89**.
>
> ### ✅ La rama vuelve a poder desplegarse
>
> Las tres líneas que T16/T17 dejaron rotas a propósito están arregladas y cada
> una tiene su control negativo: `api.aprobar` (ya no existe),
> `cuerpoDeAprobacion` (retirada) y `semaforoDe(validacion, parte.aprobacion)`
> (ahora recibe el bloque nuevo). El detalle, con su tabla, en la sección **89**.
>
> ### Tres cosas que el reviewer tiene que mirar con nombre propio
>
> 1. **R43 no se puede leer de una sola respuesta** y por eso hay una función
>    nueva, `js/pipeline.js::avisoDeEstado`, que compara dos bloques
>    consecutivos. El porqué —y la alternativa descartada, que sería tocar el
>    backend— están en **§83.1**. Es la única desviación respecto a `design.md`
>    §8.2, que no nombraba `pipeline.js` en T18.
> 2. **La campaña a mano tuvo DOS supervivientes en la primera pasada**, y los
>    dos tapaban un agujero real de mis propios tests: un test de texto que daba
>    por comprobada una estructura sin mirarla. Están contados enteros en
>    **§86.3**, con el arreglo. Después: **21 de 21 muertos**.
> 3. **20 tests retirados** —`tests_js/aprobacion.test.js` entero y 7 de
>    `tests/test_f026_front.py`—, todos con su recuadro fechado y su sustituto o
>    su derogación nombrada (§84). **Tres de los siete seguían en verde**, dos de
>    ellos iterando sobre listas vacías, y eran los que sostenían el requisito de
>    privacidad.
>
> Y el aviso de siempre, que ya lleva tres bloques: **ni la puerta de cobertura
> ni `harness.mutacion` miden una sola línea de esto**, porque el arnés solo
> mide y muta Python (§86.1). Lo que respalda la tarea son los 21 mutantes a
> mano y la ejecución real de `app.js` bajo Node (§85.1).
>
> **No se ha entrado en el bloque 7.** La siguiente es **T19**.

> ## SUPERADO por el bloque de arriba · 2026-09-16 · T16 y T17 de F-028
>
> Rama `feature/F-028-estado-del-parte`, árbol limpio, `bash harness/init.sh` →
> **ENTORNO LISTO**: 2.528 pasados en `api`, 223 en `front`, **305 casos de
> JavaScript** y cobertura **100,0 % de 283 líneas cambiadas**. Commits
> `9d379f3` (T16) y `efaaea4` (T17), locales, sin `push`.
>
> **Qué se ha cerrado:** la capa JS del front.
>
> - **T16** · `js/api.js::cambiarEstado` → `POST /api/estado` con su paso propio
>   de traza, y se retira `aprobar`, que llamaba a un endpoint que T15 borró.
>   `js/pipeline.js::cuerpoDeCambioDeEstado` compone el cuerpo y **se niega** sin
>   destino manual (R10), sin quien decide (R14), con un rechazo sin motivo
>   (R11), con un motivo pasado del límite del dominio (R13) o sin remesa.
>   `confirmado` viaja como el **booleano** de JSON. Ni un byte del PDF ni un
>   veredicto hecho (R28, R30).
> - **T17** · `semaforoDe(validacion, estado)` pinta las cuatro marcas y
>   distingue el aprobado **por una persona** del de la máquina (R39);
>   `esCirculable` y `pendientesDeCircuito` filtran por `estado === "aprobado"`.
>   **Un parte `rechazado` sale de la tanda aunque su veredicto sea apto** —el
>   caso que el responsable pidió— y un `cerrado` también.
>
> Informe: `progress/impl_F-028.md`, secciones **70 a 79**.
>
> ### ⚠️ Sigue sin poder desplegarse: falta T18
>
> `js/app.js` e `index.html` **no se han tocado** (son T18, y el encargo era
> pararse antes). Hoy `app.js` llama a `api.aprobar` —que ya no existe— y a
> `cuerpoDeAprobacion`, y le pasa a `semaforoDe` el bloque viejo. **El front y
> la Function se despliegan juntos**, así que hasta que T18 esté, nada de esto
> sale a Azure. Lo que T18 se encuentra hecho y los cinco apuntes para cogerla
> están en la sección **78** del informe.
>
> ### Dos cosas que el reviewer tiene que mirar con nombre propio
>
> 1. **Ni la puerta de cobertura ni la campaña de mutación miden este bloque**
>    (informe §76.1). El arnés mide y muta **Python**, y T16 y T17 son 307
>    líneas de **JavaScript**. Los 31 mutantes de la campaña son de los bloques
>    1 a 5 y siguen muriendo, pero no dicen nada de este. Lo que respalda el
>    bloque es la fase RED (§72) y **15 mutantes aplicados a mano, 15 muertos**
>    (§76.2). Queda anotado para el líder como posible mejora del arnés
>    genérico: un servicio con dos lenguajes mide uno solo y no lo dice.
> 2. **29 tests retirados y 8 reescritos**, todos con su recuadro fechado y su
>    sustituto nombrado (§74). Cuatro de los retirados **seguían en verde** y se
>    van por eso mismo: su montaje se había quedado inerte.
>
> La fase RED destapó un defecto real que no estaba en la spec: un
> `usuario_oid` de solo espacios es `truthy` en JavaScript y se colaba en la
> petición (§72.2). Arreglado y con test.

> ## SUPERADO por el bloque de arriba · 2026-09-16 · T13 de F-028, y el arnés está ROJO por otra cosa
>
> Rama `feature/F-028-estado-del-parte`. Lo de abajo («PARA RETOMAR · al
> 2026-09-15») es de la rama de F-026 y **se conserva entero**: sigue valiendo
> para el plan de merge y despliegue.
>
> **Qué se ha cerrado:** **T13** —`POST /api/estado`, su ruta en
> `function_app.py` y la traducción de `ParteCerrado` a **409**, que no
> existía—. El commit `822100e` había dejado la tarea a medias y en rojo a
> propósito (el vigilante mató al implementer a los 600 s): 57 casos en verde y
> 12 en rojo. **Los 12 eran de los tests, no del handler**, y el handler entra
> sin tocar ni un byte. Informe: `progress/impl_F-028.md`, secciones **36 a
> 47**.
>
> **No se ha entrado en T14 ni en T15.** La siguiente es **T14**.
>
> ### ⚠️ `bash harness/init.sh` sale ROJO, y **no es de F-028**
>
> ```
> FAILED tests/test_f010_integracion_expuesto.py::test_f010_r26_dice_la_consecuencia_visible_de_cada_ausencia
> E   AssertionError: assert 'Sigrid no se toca' in '...'
> ```
>
> **Ya estaba rojo en `HEAD` antes de empezar** —comprobado con `git stash`—: lo
> rompió el commit `6eb6d33` («INTEGRACION: los dos cierres reales...») al
> reescribir `docs/INTEGRACION.md` y sacar de su tabla la fila que contenía esa
> frase. Es documentación de F-010 y **decidir qué debe decir ahora ese
> documento no es del implementer de T13**. Queda para el humano o para quien
> retome F-010.
>
> Tiene **tres consecuencias** que no hay que confundir con un problema de
> F-028:
>
> 1. `[KO] servicio api: pytest en rojo` — ese caso y ningún otro;
> 2. `[KO] PUERTA COBERTURA: 58,3 %` es **falso**: `init.sh` lanza la suite con
>    `-x`, se para ahí y mide media suite. Entera, la puerta da **100,0 % de 276
>    líneas cambiadas**;
> 3. **la campaña de mutación sale falsa**, y esta es la grave. El evaluador da
>    un mutante por muerto cuando la suite falla; con un caso rojo antes de
>    mutar nada, **todos** salen «muertos» sin que ningún test los cace. La
>    campaña que consta en `progress/mutacion_F-028.md` se lanzó con ese único
>    caso deselecionado y `--workers 1`, con la línea base **verde**. Mientras
>    ese test siga rojo, **ninguna campaña lanzada a secas sobre el servicio
>    `api` vale nada**.
>
> **T12 sigue sin marcar en `tasks.md`** aunque el commit `0af9830` la hizo. No
> se marcó porque el encargo era «T13 y nada más». Es para el líder.

> ## SUPERADO por el bloque del 2026-09-16 · **PARA RETOMAR · al 2026-09-15, tras la sesión de solo lectura de F-009**
>
> **Se conserva entero porque describe bien cómo se llegó al cierre, pero tres
> cosas de aquí ya NO son verdad** (constancia del 2026-09-16): la tabla dice
> **F-009 `blocked`** y **F-026 `in_progress`**, y las dos están **`done`**; «la
> decisión que sigue encima de la mesa» **ya se tomó** —cerrar con los cinco
> huecos escritos, ver el bloque de arriba—; y de sus cabos abiertos, **el del
> «ni un cierre real» está corregido** (`docs/INTEGRACION.md` y
> `azure-apps/postventa_incidencias.md`) y **el de los dos scripts rotos es
> ahora la feature F-029**. Lo que sí sigue abierto es
> `progress/peticion_posventa_prueba_F-012.md`, sin enviar.
>
> **Dónde está todo:** rama `feature/F-026-aprobacion-humana`, árbol limpio,
> arnés en verde (`62 passed in 4.22s`, cobertura de líneas cambiadas 99,0 %).
> **195 commits sin mergear a `dev`** (medido con `git rev-list --count
> dev..HEAD`; el «185» del bloque anterior estaba corto) y **nada con `push`**
> en ninguno de los
> tres repositorios (este, `azure-apps` y `arnes-base`).
>
> ### El estado, en una tabla
>
> | Feature | Estado | Qué falta |
> |---|---|---|
> | **F-012** parte adjunto a la incidencia | `done` | nada |
> | **F-025** una sola confirmación | `done` | nada |
> | **F-026** aprobación humana y autoguardado | **`in_progress`** | **solo la verificación real**, que la hace el humano |
> | **F-009** cierre en Sigrid | `blocked` | decisión del humano: ver abajo |
> | **F-024** datos del parte para el datamart | `spec_ready` | cuatro decisiones del humano |
>
> ### El plan acordado, y por dónde va
>
> Por orden: **(1)** cerrar F-009, **(2)** merge de la cadena a `dev`, **(3)**
> desplegar backend y front, **(4)** el humano revisa F-026 en real y se cierra.
> **Los pasos 2, 3 y 4 siguen intactos.**
>
> ### Paso 1 · F-009: ya casi está, y la decisión sigue siendo del humano
>
> El **2026-09-15** se hizo la **sesión de solo lectura** que se había propuesto:
> cuatro scripts de `infra/` contra el ERP de producción, **sin abrir la ventana
> de escritura** —solo `POST /api/sql/read`, `CIERRE_HABILITADO` cerrado todo el
> tiempo— y solo lectura del esquema propio en PostgreSQL. **Los cuatro dan
> `PASA`.** Acta en `progress/guion_bloque8_F-009.md` **§10**; informe del
> encargo en `progress/impl_lectura_F-009.md`.
>
> **Lo que se ha ganado:**
>
> - **El huso de la fila de auditoría es HORA LOCAL**, con **0,0 min** de
>   diferencia. **El defecto que el diseño daba por probable no existía**: no
>   escribimos en UTC. Era *la única decisión de la feature que no se pudo tomar
>   con un dato*; ahora lo tiene.
> - **T25 queda marcada entera** (las dos condiciones de D1: seguimos saliendo en
>   los informes de Posventa, y el filtro exacto devuelve **solo lo nuestro**,
>   ninguno de los 6.843 cierres manuales).
> - **De T24 quedan acreditados los pasos 6, 7 y 9**, y con ellos **R24, R25, R41
>   y R43**. El paso 6 ya no depende de lo que viera una persona en la ficha.
>
> **Lo que NO se ha ganado, y por qué T24 sigue sin marcar**: su contrato son
> nueve pasos y faltan cinco —el 2, el 3, el 4 (el `estado` de la respuesta), el
> 5 y el 8—, y el **`filas_afectadas: 2` (R22) no es recuperable hacia atrás**:
> solo lo dará el siguiente cierre real. **T22, T23 y T27 tampoco se marcan.**
>
> **De ocho huecos quedan cinco** (`guion_bloque8_F-009.md` §9.4, actualización):
>
> | # | Hueco | Coste |
> |---|---|---|
> | 4 | **T23** · siembra del login, **reducido** a R33, R31 y la unicidad del candidato. Hoy se vio que el `usu` del ERP es `pgris`, luego el login se derivó, se resolvió y se usó para firmar — pero eso no prueba R33 | casi todo solo lectura |
> | 5 | **T22 pasos 2 y 5** · el `503` con el interruptor apagado, y que el dry-run no escribe | el `503` sale gratis; lo otro exige ventana |
> | 6 | **T22 paso 4** · las seis cosas de R9 y el bloque `grafico` | ventana abierta, pero **no escribe** |
> | 7 | **T27** · reintento sobre lo ya cerrado | **el único que exige abrir la ventana de escritura**, y **sale gratis cuando el humano revise F-026**: basta volver a subir un parte ya cerrado |
> | 8 | **`filas_afectadas: 2`** y el `tiemod` de partida | **no recuperable**: solo el siguiente cierre real |
>
> **La decisión que sigue encima de la mesa es la misma, con menos peso encima**:
> cerrar F-009 con los cinco huecos escritos y fechados —como se cerró F-012—, o
> recorrer antes alguno más. Lo que ya no puede decirse es que *nadie ha mirado
> la fila de auditoría*: está mirada, campo a campo, y pasa.
>
> ### Cabos abiertos, con dueño
>
> - **`azure-apps/postventa_incidencias.md` sigue diciendo que «todavía no se ha
>   ejecutado ni un cierre real»**, y desde el 2026-09-11 es falso. La regla de
>   propiedad de `CLAUDE.md` obliga a corregirlo, y ahora hay con qué hacerlo
>   bien: fecha, incidencia, `ide` de la fila de log y veredicto del huso.
> - **`infra/07_alta_usuario_sigrid.ps1`** (líneas 161 y 248) y
>   **`infra/17_traza_grafico_local.ps1`** (línea 196) arrastran el defecto de
>   comillas de PowerShell 5.1 que el 2026-09-15 tumbó al `12`, y **nunca se han
>   ejecutado**: se estrellarán en la primera línea de quien recorra T23 o la
>   precondición de T24. El arreglo ya está escrito
>   (`Invoke-PythonDelServicio`, en `infra/08_lectura_sigrid_comun.ps1`).
> - `progress/peticion_posventa_prueba_F-012.md` está **escrita y sin enviar**.
>   Su nota interna dice qué hacía falta antes; ya se cumple.
> - Dos avisos nuevos de `ruff` (58 → 60) que **no son de ninguna feature**:
>   salen de `harness/`.
> - `arnes-base` tiene el **encargo 1.7.12** sin implementar (la caché de
>   `init.sh` puede tapar un rojo — y en esta sesión las suites de `api` y
>   `front` volvieron a salir de caché) y el 1.7.11 sin confirmar siquiera.

> ## Estado al 2026-09-14 · **F-009: levantada el acta de su bloque 8; solo T26 queda acreditada**
>
> Encargo **documental** y acotado: F-009 sigue `blocked` desde el 2026-09-06
> esperando a F-012, pero **el cierre real ya se ejecutó** —dentro de la
> verificación de F-012, el 2026-09-11— así que buena parte del bloque 8 de
> F-009 **ya ocurrió**. Había que averiguar **qué exactamente**, y dejarlo
> escrito. **No se ejecutó nada** contra Azure, Sigrid, `sigrid-api`, el
> PostgreSQL compartido ni SharePoint: toda la evidencia estaba escrita.
> Informe: `progress/impl_cierre_F-009.md`.
>
> ### Lo hecho, en dos commits
>
> - **`092bf8d`** — `progress/guion_bloque8_F-009.md`: casillas de **T22–T27**
>   rellenas citando dónde consta cada cosa; **enmienda fechada de la obra**
>   (nombraba la obra de prueba **404**; fue **`RS26.09/0150` de la `0626`**,
>   una obra **en uso**, por decisión del responsable del 2026-09-10) **sin
>   borrar la premisa original**; y un **§9** nuevo con la evidencia medida, los
>   **ocho huecos con su coste** y el **veredicto**. Era el resto abierto de
>   **H10** de `guion_bloque9_F-012.md`.
> - **`ff5fb6a`** — `specs/F-009-cierre-sigrid/tasks.md`: **solo T26** del
>   bloque 8 marcada, más **T29**, cada una diciendo de dónde sale. Nota
>   fechada bajo el bloque 8 que enmienda además dos cosas que el texto de T22
>   dice mal: **Mirasierra** y el **aviso de R21**, derogado por R48 de F-012.
>
> ### El veredicto, para la decisión del líder
>
> **El cierre real está acreditado; sus comprobaciones, casi ninguna.** Una
> reclamación pasó a `CER` en producción, con autorización y **con su parte
> dentro**, y el responsable lo vio en la ficha de Sigrid. Pero **ninguno de
> los cinco scripts de lectura de `infra/` se ha ejecutado jamás**: de los nueve
> pasos de T24 constan **uno y medio**, y **la fila de auditoría del primer
> cierre real está escrita en producción y nadie la ha mirado** —su **huso**
> incluido, que §0.2 del guion daba por defecto probable—.
>
> **Marcar el bloque 8 como superado sería falso.** De los ocho huecos de §9.4,
> **siete no exigen escribir en el ERP y tres no exigen ni abrir la ventana**
> (la fila de `dbo.log` y su huso, T25 entera, la traza local). **El único que
> exige ventana de escritura es T27**, el reintento sobre lo ya cerrado — el
> escenario más probable en uso normal, y el que **las tres features dejaron
> sin marcar** (T27 de F-009, T30 de F-012, T22 de F-025).
>
> ### Tres cosas que el reviewer tiene que mirar
>
> 1. **La única marca del bloque 8 es T26, y se apoya en una inferencia**: `200`
>    + la reclamación en `CER` ⇒ el guard aceptó el batch, porque un rechazo lo
>    habría revertido entero. La cadena está escrita entera en su casilla y en
>    `tasks.md` **para que se pueda romper**; `filas_afectadas` no se anotó y
>    eso consta como salvedad, no se esconde.
> 2. **La prueba de F-025 se descartó a propósito como evidencia de T27** (§9.6
>    del guion): sus registros no muestran **ninguna** llamada a `cerrar`, y una
>    llamada que no consta no verifica un reintento.
> 3. **`T29` se marcó desde la rama `feature/F-026-aprobacion-humana`**, no
>    desde la de F-009, y la salvedad va escrita: el código de F-009 está en el
>    historial de HEAD, así que el verde cubre más, no menos.
>
> ### Lo que NO se tocó
>
> **El `status` de ninguna feature** —F-009 sigue `blocked`, lo lleva el líder—,
> ni código, ni tests, ni `azure-apps/`. Ese último es el pendiente con dueño:
> `azure-apps/postventa_incidencias.md` **sigue diciendo que «todavía no se ha
> ejecutado ni un cierre real»**, y desde el 2026-09-11 es falso.

> ## Estado al 2026-09-12 · **F-026: hecho el bloque 5, las enmiendas y la documentación**
>
> Entrega **parcial y pedida así**: el encargo acotaba el trabajo al **bloque
> 5** de `specs/F-026-aprobacion-humana/tasks.md` (T17–T19) y mandaba parar
> ahí. **El bloque 6 (verificación contra la base real, del responsable), el 7
> (cierre, del líder) y la campaña de mutación no se han tocado.** Informe
> completo, con la traza de la fase RED y las evidencias, en la **parte V** de
> `progress/impl_F-026.md` (§35 en adelante).
>
> ### Lo que hay hecho en esta tanda
>
> - **T17** (`b7ac982`) — el recuadro de enmienda bajo **R36 de F-025**, sin
>   borrar su texto, y `tests/test_f026_documentacion.py` (21 tests) escrito
>   **antes** que los documentos.
> - **T18** (`c9258f0`) — los **tres** puntos de `docs/ARCHITECTURE.md` que
>   decían que solo se archiva lo apto: paso 6, semántica 3 y semántica 7.
>   **Precisados, no borrados.**
> - **T19** (`02cb101` aquí, `0d7c843` en `azure-apps`) — `docs/INTEGRACION.md`
>   y su copia del ecosistema: la tabla `postventa.aprobaciones`, el endpoint
>   `POST /api/aprobar`, las ventanas de escritura y el `oid` de quien aprueba.
> - **Ajuste** (`212ba40`) — la cuenta de endpoints, de once a doce, en los dos
>   tests ajenos que la vigilan.
>
> ### Lo que cambia de verdad
>
> Hasta hoy el código abría una puerta que **tres documentos aprobados
> declaraban cerrada**. Quien leyera `ARCHITECTURE.md` encontraría
> `_exigir_admitido` y lo tomaría por un agujero; quien leyera R36 de F-025
> «arreglaría» el backend para volver a dejar fuera los partes aprobados. Eso
> ya no puede pasar, y **no porque alguien se acuerde: porque hay un test**.
>
> Y el documento del ecosistema ya dice lo único que el resto de proyectos
> necesita saber de F-026: que **no empezamos a consumir nada nuevo**, y que
> desde ahora una reclamación puede acabar cerrada aunque su parte no fuera
> apto —si una persona lo aprobó—, **sin que en el ERP quede constancia** de esa
> aprobación (decisión expresa del responsable).
>
> ### Tres cosas que el reviewer tiene que mirar
>
> 1. **El botón de aprobar consta como interpretación del líder**, no como
>    pronunciamiento del responsable, y así está escrito en el recuadro con su
>    test (§36.1 del informe). Lo que el responsable pidió fue lo contrario
>    —«según escribe guarda, sin botón»— pero para las correcciones, que es
>    otro juicio.
> 2. **Se tocaron dos documentos y no uno** (§38): `azure-apps/` declara ser
>    una copia de `docs/INTEGRACION.md`, así que tocar solo la copia habría
>    creado justo la divergencia que la regla quiere evitar. Dos repositorios,
>    dos commits, **sin `push`** en ninguno, `git -C ../azure-apps status`
>    limpio.
> 3. **Dos tests ajenos saltaron en rojo y ninguno se aflojó** (§39). El de
>    F-019 mantiene su cuenta a mano —es lo que ese test declara querer— y el de
>    F-012 pasa a **contar** las filas de la tabla en vez de fijar un literal,
>    porque así comprueba lo que afirma en lugar de avisar de una cifra vieja.
>    De paso, el árbol de tablas de §2 listaba seis de las nueve que crea el
>    DDL: se añaden `usuarios_sigrid` (F-009) y `graficos` (F-012), y queda
>    declarado como deuda ajena corregida al pasar (§38.1).
>
> ### Lo que falta para cerrar F-026
>
> - **Bloque 6 (T20–T23)** · **MANUAL (humano)**, contra la base de desarrollo:
>   el DDL aplicado dos veces, el circuito completo de un parte aprobado, la
>   traza reconstruible hasta el ERP y la revocación sobre datos reales. A esa
>   lista siguen sumadas las comprobaciones de pantalla de §26 y §33, que nadie
>   ha visto todavía en un navegador.
> - **Bloque 7 (T24)** · la campaña de mutación.
>
> `bash harness/init.sh` en **verde** al cerrar (exit 0): 62 tests en la raíz,
> **2 338** en el servicio `api` —**21 nuevos**—, `front` servido de caché, y
> la puerta de cobertura en **99,0 %** de 1 338 líneas cambiadas.


> ## Estado al 2026-09-12 · **F-026: hecho el bloque 4 bis, el autoguardado**
>
> Entrega **parcial y pedida así**: el encargo acotaba el trabajo al **bloque
> 4 bis** de `specs/F-026-aprobacion-humana/tasks.md` (TA1–TA5) y mandaba parar
> ahí. **El bloque 5 y el 7 (la campaña de mutación) no se han empezado.**
> Informe completo, con las trazas de la fase RED y las evidencias, en la
> **parte IV** de `progress/impl_F-026.md` (§28 en adelante).
>
> ### Lo que hay hecho en esta tanda
>
> - **TA1** (`428842c`) — `RETARDO_AUTOGUARDADO_MS: 1500` en `js/config.js`,
>   con la razón del número escrita al lado; `js/autoguardado.js` (el rebote y
>   la comparación con lo último guardado, lógica pura y con el temporizador
>   inyectado); `valoresDeCampos` en `js/pipeline.js`; y el disparador en
>   `app.js::editarCampo`.
> - **TA2** (`7beaa0b`) — lo que se dispara es `revalidarYGuardar`, la misma
>   función que el botón, con su control negativo.
> - **TA3** (`ebfb2ae`) — los tres estados en `index.html`.
> - **TA4 + TA5** (`1259c39`) — la corrección no pisa lo que leyó la IA (R53,
>   por F-015), una revocación como mucho por pausa (R54) y todos los partes
>   (R55).
>
> ### Lo que cambia de verdad en la pantalla
>
> Escribir en un campo **guarda lo que escribes**, tras una pausa de 1,5 s y
> **sin botón**. Hasta hoy la corrección vivía **solo en memoria** y quien
> escribía y se iba la perdía. Y hay un efecto de segundo orden que importa:
> como la **revocación de una aprobación ocurre en la escritura**, corregir un
> campo de un parte aprobado ahora lo revoca **solo**, sin que nadie tenga que
> acordarse de pulsar «Revalidar».
>
> Y si el guardado falla, se dice: **recuadro rojo que no se va solo**, con lo
> escrito intacto en el campo. Quien escribe y no ve nada supone que se guardó.
>
> ### Tres cosas que el reviewer tiene que mirar
>
> 1. **TA2, TA4 y TA5 no tuvieron fase RED, y está escrito por qué** (§31 del
>    informe): TA2 fija un acoplamiento que TA1 ya dejó cableado —y que existe
>    desde F-019 R28—, y TA4/TA5 son **control-negativo**, que por definición
>    no pueden fallar antes de existir el código. El rojo real de este bloque
>    está en TA1 y TA3, con la traza pegada.
> 2. **`guardarParte` no lanza cuando el backend rechaza** —devuelve
>    `{ok: false, motivo}`—, así que `_guardarCorreccion` convierte ese caso en
>    error a propósito. Sin eso, la pantalla diría «Guardado.» con la base sin
>    tocar.
> 3. **Un test que pasaba sin comprobar nada** (§31, último apartado): un `\b`
>    mal escapado acabó siendo un carácter de retroceso literal dentro del
>    patrón. Se detectó porque pasaba cuando tenía que fallar. Corregido en
>    `428842c`, pero conviene saber que el fichero se ve idéntico a uno bueno.
>
> ### Lo que falta para cerrar F-026
>
> - **Bloque 5 (T17–T19)** · la enmienda a R36 de F-025, los tres puntos de
>   `docs/ARCHITECTURE.md` y `azure-apps/postventa_incidencias.md`. El endpoint
>   nuevo y la tabla nueva **siguen sin documentar fuera de la spec**.
> - **Bloque 6 (T20–T23)** · **MANUAL (humano)**, contra la base de desarrollo.
>   A esa lista se le añaden las cuatro comprobaciones de pantalla del
>   autoguardado que enumera §33 del informe: nada de esto se ha visto en un
>   navegador.
> - **Bloque 7 (T24)** · la campaña de mutación.
>
> `bash harness/init.sh` en **verde** al cerrar: 62 tests en la raíz, 224 en el
> servicio `front` (que incluyen los 292 de JavaScript por el puente de
> `node --test`), `api` servido de caché, y la puerta de cobertura en
> **99,0 %** de 1 338 líneas cambiadas.


> ## Estado al 2026-09-12 · **F-026: hecho el bloque 4, la pantalla**
>
> Entrega **parcial y pedida así**: el encargo acotaba el trabajo al **bloque
> 4** de `specs/F-026-aprobacion-humana/tasks.md` (T13–T16) y mandaba parar
> ahí. **El bloque 4 bis (el autoguardado), el 5 y el 7 no se han empezado.**
> Informe completo, con las cuatro trazas de la fase RED y las evidencias, en
> la **parte III** de `progress/impl_F-026.md` (§18 en adelante).
>
> ### Lo que hay hecho hoy
>
> - **T13** (`3fbfbd2`) — `js/pipeline.js` gana `MOTIVOS_APROBABLES`,
>   `esAprobable`, `esCirculable`, `cuerpoDeAprobacion` y un `semaforoDe` que
>   acepta la aprobación y devuelve un **cuarto estado**, `"aprobado"` (R36).
> - **T14** (`bf2fdc0`) — `pendientesDeCircuito`, `cuerpoDeArchivo`,
>   `esCerrable` y, por su puerta, `cuerpoDeGrafico` y `cuerpoDeCierre` pasan
>   por `esCirculable` (R23). `esArchivable` **conserva su significado**: lo que
>   dio por bueno la máquina.
> - **T15** (`48e2799`) — `api.aprobar()`, `app.aprobarParte()`, `esAprobable()`
>   y `aprobacion` declarada en `_parteInicial` para que Alpine la repinte.
> - **T16** (`5270f8d`) — `index.html`: el botón en el **detalle**, la marca del
>   semáforo con anillo, el texto de R36/R37 y la frase de R39.
>
> ### Lo que cambia de verdad en la pantalla
>
> Hasta hoy el backend admitía en el circuito un parte aprobado y **no había
> forma de aprobarlo** desde la interfaz. Ahora quien revisa aprueba con el PDF
> delante, **sin una segunda confirmación** (R29, P7: sigue armándose **una**
> en todo el front), y **un parte aprobado no se lee igual que uno que siempre
> fue verde**: mismo punto verde **con anillo**, más el texto de quién lo
> aprobó —una persona, sin `oid`, sin correo y sin nombre—, de qué destino se
> rescató y cuándo.
>
> ### Dos decisiones que el reviewer tiene que mirar
>
> 1. **El cuerpo de `/api/aprobar` es el de `/api/parte` más `usuario_oid` y
>    `confirmado`**, tal y como manda `design.md` §6, y **no** una versión
>    recortada como podría leerse en la letra de T13. El motivo está en §23.1
>    del informe y es de fondo: el backend **recalcula** el veredicto sobre esa
>    extracción, así que sin el texto de las observaciones el parte dejaría de
>    ser aprobable y aprobar contestaría 409 a toda la cola ámbar. Lo que sí se
>    fija por test es que F-026 **no añade** ninguna clave personal propia.
>    Punto a confirmar por el líder.
> 2. **`guardarParte` propaga la `aprobacion` que devuelve el backend**, y eso
>    no estaba en la letra de las cuatro tareas (§23.2). Sin ello, una
>    revalidación que **revoca** la aprobación (R31) dejaría la pantalla
>    diciendo «aprobado» hasta la siguiente recarga, y al resubir la remesa los
>    partes aprobados volverían a parecer rechazados (R22).
>
> ### Tres avisos para quien siga
>
> 1. **Nada de esto se ha visto en un navegador.** Los tests de pantalla son de
>    texto, que es lo que esta suite sabe hacer. Que la marca con anillo se
>    distinga del verde liso **de un vistazo** es literalmente R36 y solo lo
>    puede decir una persona: va al bloque 6, con T20–T23.
> 2. **`esCirculable` es la puerta de la tanda en el front.** Un selector nuevo
>    que vuelva a preguntar por `esArchivable` para decidir si algo se archiva,
>    se adjunta o se cierra deshace F-026 **sin romper ningún test de F-007**.
> 3. **El bloque 4 no está mutado, y no puede estarlo con este utillaje**:
>    `harness/mutacion` muta Python, y aquí todo lo escrito es JavaScript y
>    HTML. T24 sigue siendo obligatoria sobre el Python de la feature, y para el
>    front lo que sostiene la calidad son los control-negativo.

> ## Estado al 2026-09-12 · **F-026: hecho el bloque 3, las puertas y el borde HTTP**
>
> Entrega **parcial y pedida así**: el encargo acotaba el trabajo al **bloque
> 3** de `specs/F-026-aprobacion-humana/tasks.md` (T9–T12) y mandaba parar ahí.
> **Los bloques 4, 4 bis, 5 y 7 no se han empezado.** Informe completo, con las
> cuatro trazas de la fase RED y las evidencias, en la **parte II** de
> `progress/impl_F-026.md` (§10 en adelante).
>
> ### Lo que hay hecho hoy
>
> - **T9** (`6b51d60`) — `interface_adapters/api/aprobar.py`. Aprobar guarda el
>   parte, su veredicto **recalculado** y la aprobación **en una sola llamada**,
>   en ese orden. Dos puertas antes de tocar el puerto: `usuario_oid` (R4) y
>   `confirmado: true` como booleano de JSON, y `es_aprobable` sobre el
>   veredicto recalculado (R5, R9, R10).
> - **T10** (`9760019`) — la ruta en `function_app.py`, su traducción de
>   errores (400 / 409 / 503) y un log con `hash_parte`, destino y resultado y
>   **nada más** (R44).
> - **T11** (`851f0d2`) — los tres `_exigir_apto` pasan a `_exigir_admitido`:
>   el apto de siempre **o** una aprobación viva del mismo destino (R23).
> - **T12** (`44c306c`) — `POST /api/parte` devuelve el bloque `aprobacion`
>   (R22), leído **después** de guardar.
>
> ### Lo que cambia de verdad en el servicio
>
> Hasta hoy, F-026 no cambiaba ningún comportamiento: la tabla existía y nadie
> la llamaba. **A partir de este commit, un parte que la validación mandó a
> revisión puede archivar, adjuntar y cerrar si consta aprobado y vigente.** Lo
> que sigue siendo imposible, y lo vigilan los trece casos de control negativo
> de T1: hacerlo **sin** aprobación, o con una **revocada**, o con una de otro
> destino. Y ninguno de los tres endpoints del circuito gana una clave en su
> cuerpo: la aprobación se lee del repositorio y nunca de la petición (R24).
>
> ### Tres puntos de diseño que no se pueden perder
>
> 1. **El orden de las tres escrituras de `/api/aprobar`** —parte, validación,
>    aprobación— es requisito: guardar la validación **revoca** la aprobación
>    cuyo veredicto ya no coincide (R30, bloque 2), así que escribir la
>    aprobación antes la dejaría revocada en el acto de nacer. Lo mismo, al
>    revés, en `/api/parte`: la aprobación se **lee después** de guardar, o se
>    devolvería como viva una que esa misma llamada acaba de tumbar.
> 2. **Las puertas solo consultan cuando el veredicto no basta.** El parte apto
>    circula sin pagar una lectura por paso —66 consultas inútiles en una remesa
>    de 22—, y hay un test que lo fija para que no se pierda en la primera
>    refactorización.
> 3. **Los parsers del cuerpo bajaron a `cuerpos.py`** (`CLAVES_DEL_PARTE`,
>    `a_remesa_id`, `a_parte_troceado`), sin cambiar ni una regla ni un mensaje.
>    El motivo no es estético: si aprobar y guardar describieran el parte de dos
>    formas distintas, **se aprobaría un veredicto y se guardaría otro**.
>
> ### Tres avisos para quien siga
>
> 1. **No hay forma de aprobar desde la pantalla.** El bloque 4 (T13–T16) no se
>    ha tocado: el endpoint existe y funciona, pero hoy solo se puede llamar a
>    mano. Es lo siguiente.
> 2. **El endpoint estará vivo en cuanto se despliegue**, y **no depende** de
>    `ARCHIVO_HABILITADO` ni de `CIERRE_HABILITADO` (R21, deliberado). Escribe
>    solo en el esquema propio; lo que habilita es que un parte no apto entre en
>    el circuito cuando alguien lo apruebe. La confirmación única de F-025 sigue
>    intacta delante de toda escritura externa (R27).
> 3. **El bloque 3 no está mutado.** Esta tanda no lanzó ninguna campaña, por
>    encargo. La que sí corrió —en paralelo, del implementer del bloque 2:
>    `3e1b63e`, 242 mutantes y 14 supervivientes analizados en
>    `progress/mutacion_F-026.md`— se generó sobre un árbol **sin** `aprobar.py`,
>    sin `aprobacion_serializada.py` y sin las tres puertas nuevas. **T24 sigue
>    siendo obligatoria** al cerrar (C4 bis), sobre la feature entera.
>
>    Dos agentes escribieron en esta rama a la vez, y conviene saberlo al leer el
>    historial: el commit `3e1b63e` arrastró la parte II de
>    `progress/impl_F-026.md` —escrita por esta tanda y todavía sin commitear—
>    porque no se podía separar del mismo fichero. El código del bloque 3 va
>    entero en `6b51d60`, `9760019`, `851f0d2` y `44c306c`.
>
>    Sigue en pie, además, lo que anotó la tanda anterior: **la traza de la fase
>    RED de los bloques 0 y 1 se perdió** con el agente que se interrumpió, y
>    **el `.sql` solo está verificado en su texto** — T20 y T23 son `MANUAL
>    (humano)` y ningún doble de conexión puede sustituirlos.
>
> ### Estado del arnés al cerrar
>
> `bash harness/init.sh` → **ENTORNO LISTO**. Cobertura de líneas cambiadas
> **99,0 %** (1 325/1 338, umbral 80 %). **2 317** tests del servicio `api` en
> verde —61 nuevos en esta tanda—, 62 en la raíz, el front en verde. **60**
> avisos de `ruff`: uno más que los 59 de partida, un `I001` en `aprobar.py`
> del mismo tipo que los otros 20 del servicio (el repositorio no configura
> `known-first-party` y separa con línea en blanco el grupo
> `interface_adapters`). Se ha seguido la convención del servicio en vez de
> dejar el fichero nuevo como excepción; arreglarlo de verdad es una línea de
> configuración que toca a los 21 a la vez, y esa decisión es del líder.

---

> ## Estado al 2026-09-12 · **F-026: hecho el bloque 2, la persistencia de la aprobación**
>
> Entrega **parcial y pedida así**: el encargo acotaba el trabajo al **bloque
> 2** de `specs/F-026-aprobacion-humana/tasks.md` (T6–T8) y mandaba parar ahí.
> **Los bloques 3, 4, 4 bis y 5 no se han empezado.** Informe completo, con la
> fase RED y las evidencias: **`progress/impl_F-026.md`**, que además recoge lo
> que hicieron los bloques 0 y 1 leyendo sus commits — los agentes que los
> escribieron se interrumpieron antes de redactarlo.
>
> ### Lo que hay hecho hoy
>
> - **T6** (`1ece459`) — el DDL `10_aprobaciones.sql` existía desde `f1e5718`
>   pero **no estaba declarado**. Y el sitio donde se declara no es `ddl.py`
>   —que descubre los `.sql` por `glob`— sino la lista escrita **a mano y a
>   propósito** de `tests/test_f005_ddl_idempotente_texto.py`. El arnés estaba
>   en rojo por eso.
> - **T7** (`4d80aaa`) — `sentencias.py` gana `upsert_aprobacion`,
>   `select_aprobacion` y `revocar_aprobacion_si_cambio`; `mapeo.py` gana
>   `json_de_codigos_de_motivo` y `fila_a_aprobacion`.
> - **T8** (`fc5a37a`) — el puerto gana `guardar_aprobacion` y
>   `consultar_aprobacion`, y `guardar_validacion` ejecuta además la
>   **revocación**. `RepositorioEnMemoria` crece para seguir cumpliendo el
>   puerto.
> - **`tests/test_f026_persistencia.py`** nuevo: **34 tests**, sin BBDD y sin
>   red, con el doble de `tests/utiles_pg.py`.
>
> ### El punto de diseño que no se puede perder (D-F)
>
> **La revocación ocurre en la escritura, no en la lectura**, y «en la misma
> operación» es literal: `guardar_validacion` ejecuta el `upsert` de la
> validación y el `UPDATE` de la revocación **en el mismo cursor y con un solo
> `commit`**. Con dos transacciones habría una ventana en la que el veredicto
> nuevo ya está guardado y la aprobación del viejo sigue viva, y un paso que
> leyera justo ahí admitiría en el circuito un parte que nadie ha aprobado. Un
> test lo fija: `len(ejecutadas) == 2` y `commits == 1`.
>
> ### Tres avisos para quien siga
>
> 1. **Nada de esto cambia todavía el comportamiento del servicio.** La tabla
>    existe y el repositorio sabe escribirla y leerla, pero **nadie llama a
>    esas operaciones**: el endpoint `POST /api/aprobar` (T9) y las tres
>    puertas que leen la aprobación (T11) son el bloque 3. Un parte no apto
>    sigue sin archivarse, sin adjuntarse y sin cerrarse, y eso lo vigilan los
>    trece casos de control negativo de T1.
> 2. **La traza de la fase RED de los bloques 0 y 1 se perdió** con el agente
>    que se interrumpió. No se ha reconstruido: una traza de hoy no es la de
>    entonces. La del bloque 2 está pegada entera en el informe. El reviewer
>    tiene que saberlo antes de mirar C4 bis.
> 3. **El `.sql` solo está verificado en su texto.** Que sea PostgreSQL válido
>    y que aplicarlo dos veces no falle es **T20, MANUAL (humano)**, y la
>    revocación sobre datos reales es **T23**. Un doble de conexión no puede
>    demostrar ninguna de las dos.
>
> ### Estado del arnés al cerrar
>
> `bash harness/init.sh` → **ENTORNO LISTO**. Cobertura de líneas cambiadas
> **98,7 %** (1 171/1 186, umbral 80 %), frente al **47,6 %** en `[KO]` con el
> que empezó la sesión. 2 253 tests del servicio `api` en verde; **59** avisos
> de `ruff`, los mismos que antes de esta tanda.

---

> ## Estado al 2026-09-11 · **F-025: hecho el bloque 4; los requisitos derogados ya llevan su constancia fechada**
>
> Entrega **parcial y pedida asi**: el encargo acotaba el trabajo al **bloque
> 4** de `specs/F-025-confirmacion-unica/tasks.md` (T14-T18) y mandaba parar
> ahi. **Los bloques 5 y 6 no se han empezado.** Informe completo, con la fase
> RED y las evidencias: **`progress/impl_F-025.md`**, de la §20 en adelante.
>
> ### Lo que hay hecho
>
> - **T14** - `specs/F-012-grafico-sigrid/requirements.md`: los **cinco**
>   recuadros de enmienda, uno bajo cada requisito (R63 **DEROGADO**, R22, R21,
>   R49, R50). Cada uno con fecha `2026-09-11`, la premisa original **citada
>   literal**, que la invalido y **quien lo decidio, con sus palabras**:
>   *«quiero que al darle a archivar los partes aptos me pida confirmacion como
>   ahora, y al confirmar ya haga el proceso de cierre»* y, ante la objecion de
>   que esa pantalla protege de cerrar la incidencia equivocada, *«no hace
>   falta ensenar nada»*. **+77 lineas, CERO suprimidas.**
> - **T15** - `specs/F-009-cierre-sigrid/requirements.md`: la nota bajo
>   R8/R10. Siguen vigentes y **se cumplen mejor**; R12-R15 igual; hay **UNA
>   sola** confirmacion, **no ninguna**; y R21 **no se vuelve a derogar**, que
>   ya lo estaba desde el 2026-09-06. **+21 lineas, CERO suprimidas.**
> - **T16** - el repaso formal de las retiradas en `test_f009_front.py` y
>   `test_f012_front.py`: cotejo nombre a nombre contra `e250775`. **Ningun
>   test desaparecido sin sustituto**; las bajas netas son fusiones. Tapado un
>   hueco: el control negativo de R9 vigilaba cinco de los siete campos de la
>   tarjeta retirada.
> - **T17** - `docs/ARCHITECTURE.md`, paso 7b y punto 6 de «Semantica de
>   dominio»: la confirmacion es **una sola** y el calculo previo ocurre **en
>   la misma llamada** que escribe.
> - **T18** - la constancia de que `azure-apps/postventa_incidencias.md` **no
>   se toca**, con el repaso hecho punto por punto (endpoints, cuerpos,
>   variables, tablas y las cinco puertas) en la §26 del informe. Ese
>   repositorio queda **limpio**.
> - **`services/postventa-api/tests/test_f025_documentacion.py`** nuevo:
>   **21 tests** que vigilan los recuadros, la nota y las dos precisiones de
>   arquitectura. Fase RED con **17 rojos de 21**, pegada en la §23 del
>   informe.
>
> ### Lo que cambia para quien lo lea dentro de seis meses
>
> Antes, quien abriera R63 de F-012 leia que el front tiene que ensenar dos
> dry-run antes de confirmar, y «arreglaria» el front para cumplir un requisito
> que ya no rige. Ahora lee el requisito **entero, sin una palabra borrada**, y
> debajo por que cayo y quien lo decidio. **Ningun fichero de produccion se ha
> tocado en esta tanda**: lo unico que cambia en codigo son dos aserciones de
> test.
>
> ### Tres avisos que siguen en pie
>
> 1. **La pantalla no se ejecuta en ninguna suite.** Sigue igual que tras el
>    bloque 3: son aserciones sobre el TEXTO de `index.html` y `app.js`. Nadie
>    ha abierto la pantalla. Es lo primero del bloque 5.
> 2. **`AVISO_CADUCADA_CIERRE` de `js/confirmacion.js` se queda sin llamante**
>    en produccion, y **no se retira a proposito**: `design.md` §9.3 deja ese
>    fichero fuera del alcance. Deuda menor declarada, con su motivo, en la
>    §24.5 del informe.
> 3. **La constancia de T18 es un repaso, no un test**: `azure-apps/` vive en
>    otro repositorio y ninguna suite lo lee. Si una feature futura cambia un
>    cuerpo o una variable, ese documento se quedara desactualizado sin que
>    nada se ponga rojo.
>
> ### Por donde sigue
>
> **Bloque 5 (T19-T23)**, `MANUAL (humano)`: escribe en el historico de una
> **obra en uso**. Empieza por **T19**, el guion
> `progress/guion_bloque5_F-025.md`, que todavia **no existe**. Reglas que no
> se negocian y que vienen de F-012: autorizacion expresa del responsable para
> la incidencia concreta, `CIERRE_HABILITADO` abierto **solo** durante la
> prueba y releido al cerrarlo, y **ninguna escritura desde un puesto de
> trabajo**. Despues, el **bloque 6** (mutacion y cierre), que lleva el lider.
>
> ### Estado del entorno
>
> `bash harness/init.sh` en **verde**: 62 + 2.144 (13 skipped) + 185 tests,
> cobertura de lineas cambiadas **99,0 %** (umbral 80, nivel critico). **13**
> commits locales en `feature/F-025-confirmacion-unica` desde el cierre de F-012
> (`e250775`), **cinco** de esta tanda, sin `push`.
> `features.json` **sin tocar**.

> ## Estado al 2026-09-11 (tanda 2) · **F-025: hechos los bloques 2 y 3; la pantalla YA pide UNA sola confirmacion** _(superado por el bloque de arriba)_
>
> Entrega **parcial y pedida asi**: el encargo acotaba el trabajo a los
> **bloques 2 y 3** de `specs/F-025-confirmacion-unica/tasks.md` (T7-T13) y
> mandaba parar ahi. **T14 en adelante no se ha empezado.** Informe completo,
> con la fase RED y las evidencias: **`progress/impl_F-025.md`**, de la §11 en
> adelante.
>
> ### Lo que hay hecho
>
> - **Bloque 2 (T7-T9)** - `js/app.js`: `confirmarArchivo` recorre
>   `pendientesDeCircuito` llamando a `ejecutarCircuito` por la MISMA cola,
>   envuelto en `conGuardaDeTanda`. Desaparecen `_archivarUno`,
>   `_adjuntarYCerrarUno`, `_cerrarUno`, `_dryRunUno`, `pedirDryRunCierre`,
>   `hayDryRun`, `dryRunDe` y `dryRunGraficoDe`. Entran `totalTanda`,
>   `parte.paso`, la fase `archivando_y_cerrando` y las dos banderas de las
>   puertas de entorno.
> - **Bloque 3 (T10-T13)** - `index.html`: las secciones «Archivar» y «Cerrar
>   en Sigrid» fundidas en UNA, con **un** boton, **una** confirmacion con el
>   texto aprobado en P3, el paso por parte y el **numero de incidencia** en el
>   resumen (R37). Sin identidad el boton se deshabilita (P2). Los dos
>   recuadros de F-012 R65 **siguen intactos**.
> - **`tests/test_f025_front.py`** nuevo: **57 tests**, casi todos control
>   negativo. Fase RED con 44 rojos sobre codigo real, pegada en el informe.
>
> ### Lo que cambia para quien lo pruebe
>
> El front pasa de **cinco** llamadas por parte a **tres**, y de **dos**
> confirmaciones a **una**. El backend **no cambia ni una linea**: lo que
> desaparece es la pantalla, no la verificacion — la comprobacion previa se
> sigue haciendo dentro de la misma llamada que escribe.
>
> ### Tres avisos que hay que tener a la vista
>
> 1. **La pantalla no se ejecuta en ninguna suite.** Los 57 tests son
>    aserciones sobre el TEXTO de `index.html` y `app.js`. Se ha cotejado a
>    mano que los 35 identificadores que invoca el HTML existen en `app.js`, y
>    `node --check` pasa, pero **nadie ha abierto la pantalla**. Es lo primero
>    que hay que hacer en el bloque 5.
> 2. **La bandera de «el ERP esta cerrado»** la ven los partes que aun no han
>    arrancado, no los que ya estan en vuelo en la cola: como mucho dos `503`
>    de mas. Aceptado, y **escrito en el codigo**, no descubierto en la review.
> 3. **T16 (bloque 4) esta medio consumida**: 28 tests de F-009 y F-012
>    apuntaban a la pantalla retirada y habia que adaptarlos para no dejar la
>    suite en rojo. Cada retirada deja su control negativo y cita R38/R39; la
>    tabla con las quince entradas esta en la §16 del informe. **El bloque 4
>    tiene que revisarla, no repetirla.**
>
> ### Por donde sigue
>
> **Bloque 4 (T14-T18)**: los cinco recuadros de enmienda en
> `specs/F-012-grafico-sigrid/requirements.md`, la nota en
> `specs/F-009-cierre-sigrid/requirements.md`, el repaso de T16,
> `docs/ARCHITECTURE.md` (R47) y la constancia de R48. Despues, el **bloque 5**
> contra el ERP, que ahora **si tiene algo que probar**.
>
> ### Estado del entorno
>
> `bash harness/init.sh` en **verde**: 62 + 2.123 (13 skipped) + 183 tests,
> cobertura de lineas cambiadas **99,0 %** (umbral 80, nivel critico). **Tres**
> commits locales en `feature/F-025-confirmacion-unica`, sin `push`.
> `features.json` **sin tocar**.

> ## Estado al 2026-09-11 (tanda 1) · **F-025: hechos los bloques 0 y 1; el front todavia pedia DOS confirmaciones** _(superado por el bloque de arriba)_
>
> Entrega **parcial y pedida asi**: el encargo acotaba el trabajo a los **dos
> primeros bloques** de `specs/F-025-confirmacion-unica/tasks.md` (T1-T6).
> **T7 en adelante no se ha empezado.** Informe completo, con la fase RED y las
> evidencias: **`progress/impl_F-025.md`**.
>
> ### Lo que hay hecho
>
> - **Bloque 0 (T1, T2)** - `services/postventa-api/tests/test_f025_sin_dry_run_previo.py`,
>   27 tests. Fija con una **bitacora ordenada compartida por los dos dobles**
>   el hallazgo del que depende la feature entera: un `commit` **sin ninguna
>   llamada previa** hace su comprobacion contra el ERP y la pasarela **dentro
>   de la misma invocacion** y solo entonces escribe. Mas los **siete
>   control-negativo** de `requirements.md` 6 (R29-R35).
> - **Bloque 1 (T3-T6)** - `js/pipeline.js` gana `pendientesDeCircuito`,
>   `porcentajeDeTanda`, `ejecutarCircuito`, `conGuardaDeTanda` y
>   `hayTandaEnCurso`; `tests_js/circuito.test.js` los cubre con **37 tests**.
>   El orden de las tres escrituras deja de vivir en `app.js`, que no tiene
>   tests.
>
> ### Lo que NO hay, y conviene no confundirlo
>
> **El comportamiento de la pantalla no ha cambiado ni un poco.** `js/app.js` e
> `index.html` estan intactos: el front sigue pidiendo **dos** confirmaciones y
> **cinco** llamadas por parte. `ejecutarCircuito` esta escrito y **no lo llama
> nadie** todavia.
>
> Tampoco se ha tocado: ni `paso_grafico.py` ni `paso_cierre.py` (regla dura de
> la feature), ni las enmiendas a F-009 y F-012 (bloque 4), ni la verificacion
> contra el ERP (bloque 5, MANUAL), ni la campana de mutacion (T24).
>
> ### Por donde sigue
>
> **Bloque 2 (T7-T9)**, en `js/app.js`, con `tests/test_f025_front.py` nuevo.
> El informe trae en su 7.2 el esqueleto de `confirmarArchivo` y **dos avisos
> que conviene leer antes de escribir codigo**: que la bandera `erpCerrado` no
> la veran los partes que ya esten en vuelo en la cola, y que
> `reintentarCierre` se queda sin funcion si T7 borra `_cerrarUno` (la salida
> limpia es reintentar por `ejecutarCircuito`, que ya se salta lo que consta
> hecho).
>
> ### Estado del entorno
>
> `bash harness/init.sh` en **verde**: 62 + 2.123 + 130 tests, cobertura de
> lineas cambiadas **99,0 %** (umbral 80, nivel critico). Dos commits locales
> en `feature/F-025-confirmacion-unica`, sin `push`. `features.json` **sin
> tocar**.

> ## Estado al 2026-09-11 · **el bloque 9 de F-012 se ejecutó contra el ERP y FUNCIONÓ; se cierra con cinco escenarios sin verificar**
>
> **Lo primero, porque es el hito que esta feature perseguía**: el
> responsable del proyecto recorrió el **circuito completo** contra el ERP de
> producción sobre la incidencia **`RS26.09/0150`** de la obra **`0626`**. Un
> parte subido por la web quedó **archivado**, **adjunto a su reclamación** y
> la **reclamación cerrada**. Sus palabras: ***«ha funcionado perfectamente»***
> y ***«cerró una y lo hizo bien»***. Es el **primer cierre real** de este
> servicio, y fue **con su parte dentro**: la anomalía que F-009 aceptaba como
> riesgo no llegó a producirse ni una vez.
>
> ### La evidencia objetiva, medida en `appi-postventa-dev`
>
> `az monitor app-insights query`, 2026-09-11. **Las cinco respuestas, `200`**:
>
> | Hora (UTC) | Ruta | Código | Duración |
> |---|---|---|---|
> | `08:27:15` | `archivar` | 200 | 1.756 ms |
> | `08:27:29` | `adjuntar` | 200 | **13.134 ms** |
> | `08:27:42` | `cerrar` | 200 | 4.424 ms |
> | `08:28:03` | `adjuntar` | 200 | **8.471 ms** |
> | `08:28:12` | `cerrar` | 200 | 472 ms |
>
> Los dos pares son **la comprobación previa y la escritura**: dry-run antes de
> cada `commit`, como manda el guion.
>
> **El número que R37 pedía anotar**: `adjuntar` tarda **13,1 s** en la primera
> llamada, frente a los **35 s** de `SIGRID_TIMEOUT_S`. Hay margen —21,9 s—,
> pero es **con diferencia el paso más lento**: el **37,5 %** del tope, **28
> veces** lo que tarda el cierre. **Con un parte más pesado se acerca**, y
> pasarse no da un error claro: da un `502` con el ERP en estado desconocido.
> **Lo que no se midió y hacía falta**: el **tamaño en bytes** del parte usado,
> así que los 13,1 s no se pueden extrapolar.
>
> ### El hallazgo de procedimiento: **el front desplegado no llevaba F-012**
>
> Durante la prueba el circuito **se paró después de archivar**, sin llamar a
> `adjuntar` ni a `cerrar` y **sin error visible**. Se diagnosticó con los
> registros —ni una llamada a esas dos rutas, luego no era el backend— y
> descargando el **JavaScript servido**, que no contenía el paso de adjuntar.
> Se resolvió con `infra/desplegar_front.ps1 -SoloFront`. **El guion daba por
> hecho que basta con desplegar el backend, y no basta**: queda como **H11** y
> el **Paso 0 (2) y la P2 están corregidos** para desplegar **las dos partes**
> y comprobar el JS servido. La lección vale para cualquier feature con front y
> backend: **un front al que le falta un paso no falla, no hace nada**.
>
> ### Qué se marcó, y qué queda SIN verificar
>
> Se ejecutó **el camino feliz y poco más**. Marcadas **T25, T27 y T32** —y aun
> esas, con pasos sin recorrer, anotados uno a uno en sus casillas— más **T34**.
> **Sin marcar, con el motivo y qué se pierde en cada casilla**:
>
> | Tarea | Escenario sin verificar |
> |---|---|
> | **T26** | el `commit` del cierre **rechazado** por no constar adjuntado (**R2**, la razón de ser de la feature). Su dry-run sí se ejecutó |
> | **T28** | **idempotencia** de extremo a extremo: nada se repitió |
> | **T29** | **«adjuntado pero no cerrado»** y el botón que saca de ahí: adjuntar y cerrar fueron seguidos (9 s) y ese estado no llegó a existir |
> | **T30** | **reintento sobre lo ya cerrado** — el más probable en uso normal y **el más barato de cerrar**: basta repetir el circuito |
> | **T31** | **rechazo de la pasarela** sin escritura; ya el guion lo daba por prescindible |
>
> Y transversal: **no se ejecutó ni uno de los scripts de lectura de `infra/`**.
> No está comprobado el `filas_afectadas: 3` de R27, ni que el binario dentro
> del ERP coincida **byte a byte**, ni que `dbo.log` no haya crecido por el
> gráfico (R36), ni el **huso** de la fila de auditoría del cierre, ni las dos
> trazas locales. **Todo eso es solo lectura y sigue disponible**: la
> incidencia, el gráfico y la fila están en el ERP.
>
> ### La decisión del responsable, fechada
>
> **El 2026-09-11 decidió cerrar F-012 así**, con esos cinco escenarios sin
> ejecutar: la feature se da por buena **con el camino principal verificado en
> producción**. Está escrito en `progress/guion_bloque9_F-012.md` §9.5 y en
> `progress/impl_F-012.md` §13.5 para que **las casillas vacías no se lean como
> un olvido**.
>
> ### Estado del entorno y qué queda pendiente
>
> - **`CIERRE_HABILITADO` = `false`**: la ventana se leyó (seguía `true`), se
>   cerró y **se releyó** para confirmarlo. **Falta** el paso 3 de T32:
>   comprobar en el borde que responde `503`.
> - **`SIGRID_GRATIPIDE_PARTE` sigue en 35** (nunca se cambió: T31 no se hizo).
> - **Pendiente**: `azure-apps/postventa_incidencias.md` —ya no es verdad que
>   «no se ha ejecutado ni un cierre real»— y `progress/guion_bloque8_F-009.md`,
>   que sigue nombrando la obra genérica.
> - **El `status` de F-012 no lo toca este encargo**: lo lleva el líder.
>
> **Encargo documental**: ningún código, ningún test, ninguna llamada a Azure,
> Sigrid, SharePoint ni PostgreSQL —toda la evidencia venía medida—.
> `bash harness/init.sh` **en verde**: 62 tests del arnés en 14,97 s y la
> puerta de cobertura en **99,0 % de 1.079 líneas**. Ficheros tocados:
> `progress/guion_bloque9_F-012.md`, `specs/F-012-grafico-sigrid/tasks.md`,
> `progress/impl_F-012.md` y este.

> ## Estado al 2026-09-11 · **la documentación de la verificación de F-012 ya nombra el caso concreto, con constancia fechada de quién cambió la premisa**
>
> Encargo **documental**: ningún código, ningún test, ninguna llamada a Azure,
> Sigrid, SharePoint ni PostgreSQL. `bash harness/init.sh` **en verde**
> (62 tests del arnés en 5,51 s; puerta de cobertura 99,0 % de 1.079 líneas; las
> suites de `api` y `front` **de caché**, legítimo porque no se tocó un solo
> `.py`).
>
> **Qué cambió.** Donde se decía «obra de prueba **404**, nunca una obra real»
> ahora se dice **incidencia `RS26.09/0150` (tipo 708) de la obra `0626`**, que
> **no es una obra de pruebas: está en uso**. La advertencia anterior **no se
> ha borrado**: en cada documento queda un recuadro fechado —calcado del de la
> enmienda del 2026-09-03 bajo el R28 de `specs/F-010-despliegue/requirements.md`—
> con la premisa original **literal**, quién la levantó (**el responsable del
> proyecto, el 2026-09-10**, tras planteárselo de forma explícita) y qué implica:
> la incidencia de la comprobación y su cierre quedan **en el histórico de una
> obra en uso**, con el documento adjunto colgado de ella.
>
> | Fichero | Qué se tocó |
> |---|---|
> | `progress/guion_bloque9_F-012.md` | Nota fechada arriba; regla del encabezado; P5 y **P6**; §3; casilla de T25; T25, T31 y T32; §7 (datos); H7 y H10 |
> | `specs/F-012-grafico-sigrid/requirements.md` | Término del glosario + recuadro de enmienda; trazabilidad de los `MANUAL` |
> | `specs/F-012-grafico-sigrid/design.md` | H5, D-B, mapa de ficheros, orden (b), P5 del §14 y **§15 con su propia enmienda** |
> | `specs/F-012-grafico-sigrid/tasks.md` | T22, encabezado y regla dura del bloque 9, P5, P6, T31 |
> | `harness/features.json` | **Solo** la descripción de F-012 (`status` intacto: `in_progress`); `BACKLOG.md` regenerado |
> | `progress/peticion_posventa_prueba_F-012.md` | Nota interna fechada, y el correo reenviable dice **a Ana y Alicia** que la 0626 está en uso y dónde queda lo que confirmen |
>
> **La consulta del §15 no se ha reinventado**: Q1 y Q2 se quedan como estaban
> —siguen dando estado y nº de gráficos de la incidencia— y solo se ajusta el
> parámetro de Q0 a `['0626', '626']`.
>
> **Lo que NO cambia, y se comprobó que sigue escrito en los seis ficheros**:
> comprobación previa (dry-run) antes de cada escritura; **autorización expresa
> del responsable por incidencia concreta —que aquí se dice explícitamente que
> gana peso, no lo pierde—**; `CIERRE_HABILITADO` como **interruptor único**
> del documento adjunto y del cambio de estado; y ninguna escritura desde un
> puesto de trabajo.
>
> **Queda fuera de este encargo y sigue nombrando la obra genérica** (no se
> tocó): `infra/15_reclamaciones_obra_prueba.ps1` —su `-CodigoObra` sigue con
> `404` por defecto, así que **hay que pasarle `0626` a mano**, y así está
> avisado en el guion y en la spec—, `progress/guion_bloque8_F-009.md`,
> el `blocked_by` de **F-009** en `features.json`, `docs/INTEGRACION.md` §520 y
> `specs/F-024-datos-parte-sigrid/tasks.md`. Los informes ya cerrados
> (`impl_F-012.md`, `review_F-012.md`) no se tocan: son histórico.
>
> **Qué falta para el bloque 9**: que el responsable dé de alta `RS26.09/0150`
> en el ERP, y que el parte `muestras/parte_prueba_RS26.09-0150.pdf` se
> imprima, se firme a mano y se escanee. T25–T32 siguen sin ejecutar.

> ## Estado al 2026-09-11 · **El entorno desplegado ya puede escribir: Paso 0 hecho, F-012 desplegada y la ventana de archivo abierta**
>
> **Decisión del humano, y cambia una premisa**: la verificación de F-012 se
> hace sobre la **obra 0626, que es una obra REAL**, y no sobre una obra de
> pruebas. Se le planteó explícitamente y lo reafirmó. La incidencia del caso
> es **`RS26.09/0150`**, que el humano crea en Sigrid; su parte de trabajo
> está preparado en `muestras/parte_prueba_RS26.09-0150.pdf` (no versionado,
> datos inventados salvo el código de obra y el de incidencia), **pendiente
> del nombre de la promoción**, de imprimir, firmar a mano y escanear.
>
> ### Lo que ya está hecho contra el entorno desplegado
>
> | Paso | Estado |
> |---|---|
> | Secretos de Sigrid en el Key Vault | hecho, desde el `.env` del puesto |
> | Referencias a Key Vault | **11 de 11 resueltas** |
> | Backend desplegado **con el código de F-012** | hecho: `adjuntar` está en el aire |
> | Configuración de la pasarela (tipo 708, clase 35, escritura documental) | ya estaba desde el 2026-09-06 |
> | Ventana de **archivo** | **abierta** |
> | Ventana del **ERP** (`CIERRE_HABILITADO`) | **cerrada**, y así sigue |
>
> Para subir los dos secretos desde el `.env` se escribió un script **fuera del
> repositorio**, en el home del humano: lee los dos nombres del mapa de
> `00_vars_postventa.ps1`, no imprime ningún valor y no toca el `.env`.
>
> ### Dos correcciones de la sesión
>
> 1. **Seis ayudantes de la suite leían el `.env` del puesto** pese a prometer
>    lo contrario, y el `.env` de hoy los puso en rojo. Arreglados con
>    `_env_file=None`. La suite del api: **2.096 pasan, 13 saltados**.
> 2. **La caché de `init.sh` tapó ese rojo** durante toda una sesión, porque
>    mira al árbol commiteado y no a los ficheros ignorados. Es del arnés y se
>    llevó a `arnes-base` como **encargo 1.7.12** (commit `9ff2224` allí).
>
> ### Lo que queda pendiente y no se ha hecho
>
> - **Cambiar la obra 404 por la 0626** en `progress/guion_bloque9_F-012.md`,
>   en la spec de F-012 y en `progress/peticion_posventa_prueba_F-012.md`, con
>   constancia fechada de que la premisa «nunca una obra real» la levantó el
>   humano el 2026-09-10. **Sin hacer**: el subagente que iba a hacerlo lo
>   bloqueó el clasificador de permisos de la sesión.
> - Comprobar el login del ERP de quien vaya a operar (`infra/20_login_sigrid.ps1`).
> - El bloque 9 entero: T25–T32 siguen sin ejecutar y sin marcar.
>
> **F-012 sigue `in_progress`**, F-009 `blocked` y F-024 `spec_ready`.

> ## Estado al 2026-09-11 · **utillaje de puesta en marcha del bloque 9 (F-012): entregado; `init.sh` en ROJO por un defecto ajeno**
>
> **`infra/19_ventana_escritura.ps1`** y **`infra/20_login_sigrid.ps1`**
> (nuevos): las dos operaciones que hasta hoy vivían como fragmentos sueltos
> dentro de `progress/guion_bloque9_F-012.md`. El 19 consulta, abre y cierra
> `CIERRE_HABILITADO` —por omisión **solo lee**; `-Abrir` avisa de que la
> ventana es **una sola** para el gráfico y para el cierre (D-B, §0.2) y exige
> teclear `ABRIR`; `-Cerrar` no pregunta, porque cerrar siempre es seguro; y
> tras escribir **relee** y dice el estado real—. El 20 deriva el login
> candidato como `derivar_login_candidato` y lo comprueba contra `dbo.usu` con
> la consulta del servicio (`SQL_USUARIO`, importada por el test), con veredicto
> de tres casos. **Ninguno de los dos se ha ejecutado**: nada contra Azure,
> Sigrid, el PostgreSQL compartido ni SharePoint, ni lecturas.
>
> **31 tests nuevos** en `test_f012_scripts_infra.py`, escritos **antes** que
> los scripts (traza RED pegada en el informe), y los dos entran en el censo
> `scripts_entregados()` de `test_f010_scripts_infra.py`. `ParseFile`: 0 errores
> de sintaxis en ambos. `ruff`: 58 avisos, la deuda previa exacta.
>
> **BLOQUEO, y no es de este trabajo.** `bash harness/init.sh` termina en rojo
> por **un** test, `test_f012_fabrica_grafico.py::test_f012_r40_la_tercera_puerta_nombra_todas_las_variables_que_faltan`.
> Su ayudante `_ajustes()` promete «sin tocar el `.env` de nadie» y no lo
> cumple: `Ajustes(**entorno)` es `pydantic-settings` y lee del `.env` todo lo
> que no se le pase. El `.env` de este puesto ya define `SIGRID_API_BASE_URL` y
> `SIGRID_API_KEY` (nombres; los valores no se han mirado), así que la fábrica
> solo echa en falta `SIGRID_BASE_DATOS` y el test, que exige las tres, falla.
> Con ese test deseleccionado, **2 095 pasan, 13 saltados, en 88 s**. Falla
> también ejecutando **solo su fichero**, que no importa nada de lo tocado aquí.
>
> Dos remedios, y los dos son decisión del humano: **(a)** una línea,
> `return Ajustes(_env_file=None, **entorno)` —comprobado que restituye los tres
> nombres—, que es lo que ya declara el propio `conftest.py`; o **(b)** quitar
> esas variables del `.env`, que este agente tiene **prohibido** tocar. No se ha
> aplicado ninguno: es la suite de una feature ya revisada, con la mutación
> cerrada y sus 5 supervivientes aceptados.
>
> **Hallazgo que conviene no perder:** el primer `init.sh` de la sesión salió en
> verde porque sirvió la suite del api **de la caché** («árbol sin cambios desde
> el último verde»). La caché puede tapar un rojo que depende del entorno, y
> este llevaba tapado desde que cambió el `.env`.
>
> Detalle completo: **`progress/impl_utillaje_puesta_en_marcha.md`**.
> No se tocó `features.json`, ni `tasks.md`, ni se relanzó la mutación (lo
> entregado es PowerShell y tests: `harness/alcance.py` solo mide `.py`).

> ## Estado al 2026-09-07 · **petición a Posventa para probar el circuito completo (F-012), escrita**
>
> **`progress/peticion_posventa_prueba_F-012.md`** (nuevo): la petición a Ana
> Bello y Alicia Echevarría, redactada para **reenviarse tal cual** por correo,
> calcada de `progress/peticion_posventa_prueba_url_F-023.md`. Sin jerga
> técnica: solo términos del ERP («gráficos», «Importa», «Procesos → 3. Cerrar
> parte», «reclamación», «unidad»).
>
> Lleva lo que hay que preparar **antes** (dos o tres reclamaciones en la obra
> **404**, sus partes impresos, firmados a mano y escaneados, **uno con una
> observación manuscrita** para ver que la aplicación lo aparta en vez de
> cerrarlo), los pasos del front tal y como están hoy en `index.html` y
> `js/app.js` —trocear, revisar, «Archivar los partes aptos», «Ver qué pasaría
> (no cierra nada)», «Cerrar las incidencias»—, los dos avisos que no pueden
> ser sorpresa (el botón cierra **todos** los partes en pantalla; lo confirmado
> se escribe de verdad), las preguntas de vuelta, la **P1/D2** sobre `PV002`
> marcada aparte, lo que no deben hacer y a quién avisar.
>
> **No se envía todavía**: la nota para el humano de la cabecera exige el
> bloque 9 en verde, el alta de los logins de Sigrid de las dos con
> `infra/07_alta_usuario_sigrid.ps1` —el de Alicia es **`aechevarria`**, que no
> coincide con el prefijo de su correo— y las dos dentro de
> `posventa-usuarios`. La dirección del portal va como marcador
> `<la dirección del portal>`: no está en ningún documento versionado.
>
> `bash harness/init.sh` **en verde**. Este encargo solo escribe Markdown en
> `progress/`: no se relanzó la mutación, no se tocó `features.json` ni se marcó
> ninguna tarea de `tasks.md`. **Nada ejecutado** contra Azure, Sigrid,
> `sigrid-api`, el PostgreSQL compartido ni SharePoint —ni lecturas—, y **no se
> ha enviado ningún correo**.

> ## Estado al 2026-09-06 (noche, 6) · **F-024 con spec: `spec_ready`, a la espera de la aprobación del humano**
>
> `specs/F-024-datos-parte-sigrid/` (commit `2ce37d6`, escrita por el
> spec-author sobre la rama de F-012 porque depende de `postventa.graficos`).
> Tres piezas: cinco campos nuevos de extracción con prompt `version: "2"` y
> sin reextraer lo antiguo; `reclamacion_ide` en `cierres`; y la vista
> `postventa.v_partes_sigrid` como contrato de lectura para el datamart, con
> la petición a `datamart-seg-anual` redactada en design §12.
>
> **Seis preguntas para el humano** (design §13), con recomendación: P1
> `observaciones` en la vista (no; `tiene_observaciones`); P2 `obra_ide`/
> `upv_ide` (no); P3 campos nuevos editables en la tarjeta (sí); P4 el
> encuadre del líder decía «sin mutación» pero `harness/rigor.json` la exige
> en `estandar` sin tope de supervivientes: manda `rigor.json`; P5 no
> reextraer partes antiguos; P6 el rol de lectura del datamart como feature
> aparte, porque `CREATE ROLE`/`GRANT` son del humano y fuera del schema.
>
> **F-012 sigue `in_progress`** con el bloque 9 pendiente del humano; F-024 no
> se implementa hasta que F-012 cierre. Nada ejecutado contra Azure ni el ERP.

> ## Estado al 2026-09-06 (noche, 5) · **los 5 supervivientes de mutación de F-012, aceptados por el humano**
>
> «Acepto los 5 supervivientes de mutación». Consta en la cabecera de
> `progress/mutacion_F-012.md` y la precondición documental **D1** del guion
> del bloque 9 queda marcada. Con ello **C4 bis está cerrado para F-012**.
> Queda abierta **D2** (confirmar `PV002` con Posventa) y todo lo técnico del
> bloque 9, que es del humano. F-012 sigue `in_progress`.

> ## Estado al 2026-09-06 (noche, 4) · **guion del bloque 9 de F-012 escrito, y el del bloque 8 de F-009 corregido**
>
> - **`progress/guion_bloque9_F-012.md`** (nuevo): el procedimiento que sigue el
>   humano para T25–T32, calcado del de F-009. Toda escritura sobre
>   **reclamaciones de la obra de prueba 404**, dry-run antes de cada commit y
>   **autorización expresa por incidencia**. Ni un valor sensible: marcadores
>   `<...>`, y la lectura de las App Settings de `sigrid-api` va filtrada con
>   `--query` para no volcar sus credenciales a ninguna consola.
> - **`progress/guion_bloque8_F-009.md`** (corregido, cambios quirúrgicos con
>   fecha): nota arriba explicando que el bloque 9 de F-012 ejecuta de hecho un
>   cierre completo sobre la 404; **P5** pasa de Mirasierra a la obra 404 con el
>   gráfico ya adjuntado; **T22** espera el bloque `grafico` (R49) y no
>   `aviso_sin_grafico` (R48 lo derogó); **T24** exige que el parte conste
>   `adjuntado` (R2) o pasa antes por `/api/adjuntar`.
> - **Diez hallazgos** en §8 del guion nuevo. Los que no estaban escritos:
>   `/api/adjuntar` es `multipart` y **poner `Content-Type` la rompe en
>   silencio**; `filas_afectadas: 0` significa **cosas opuestas** en `adjuntar`
>   y en `cerrar`; el reintento tras un `502` es **seguro en uno y prohibido en
>   el otro**; T28 capa 2 necesita borrar una fila de `postventa.graficos` y no
>   había forma escrita; y **T31 no puede usar la reclamación de T27** porque la
>   idempotencia de capa 1 cortaría antes de llegar a la pasarela.
>
> `bash harness/init.sh` **en verde**, con la puerta de cobertura en las mismas
> **1.079 líneas cambiadas al 99,0 %**: este encargo solo escribe Markdown en
> `progress/`, así que **no se relanzó la mutación** ni cambió el alcance.
>
> **No se ejecutó nada** contra Azure, Sigrid, `sigrid-api`, el PostgreSQL
> compartido ni SharePoint —ni lecturas—: lo que el guion afirma sale del código
> y de los scripts leídos. **No se marcó ninguna tarea** de `tasks.md` ni se
> tocó `harness/features.json`. Detalle en `progress/impl_F-012.md` §12.
>
> **Pendiente para el humano**: **D1** de §2 del guion nuevo, aceptar los 5
> supervivientes de mutación declarados equivalentes; y **D2**, confirmar con
> Posventa que `PV002` (`gratipide` 35) es la clase correcta para un parte
> firmado. Ninguna bloquea T25; las dos se cierran antes de dar el bloque 9 por
> bueno.

> ## Estado al 2026-09-06 (noche, 3) · **post-review de F-012: D1, D2 y S9 hechas**
>
> Las **dos correcciones «debe corregirse»** de `progress/review_F-012.md` §6 y
> la sugerencia **S9**, que además era una mejora genérica del arnés.
>
> - **D1** · `infra/16_grafico_sigrid.ps1`: la casilla «bytes descargados»
>   imprimía `$huella.Length` —la cadena hexadecimal del sha256, siempre 64—.
>   Ahora mide `$respuesta.Content.Length`, **capturado antes** de que el script
>   suelte la respuesta a `$null`. Con test de texto que fija además ese orden.
> - **D2** · los comentarios de `js/api.js` y `js/app.js` dejaban de describir
>   el sistema real: contaban el aviso «quedará cerrada sin el parte» que **R48
>   derogó**. Reescritos con el bloque `grafico` (R49) y con la derogación
>   nombrada. **Sin cambios funcionales.**
> - **S9** · `comando_de()` de `harness/mutacion.py` no emitía `--base`, así que
>   la línea «Generado por» de un informe de mutación no reproducía nada cuando
>   la rama nace de otra feature —el caso de F-012—. Corregido, con seis tests
>   nuevos, y corregidas las dos líneas de `progress/mutacion_F-012.md`.
> - **Propagado a `arnes-base`** por la regla obligatoria: estaba en `main` y
>   limpio, así que se portó pieza a pieza (allí va por la 1.7.9 y aquí por la
>   1.5.2), con **`VERSION` a 1.7.10** y entrada en `GUIA_INSTALACION.md`.
>   Commit local `6aa4335`, sin `push`. Su suite: **347 passed, 1 skipped**.
>
> `bash harness/init.sh` **en verde**: 62 tests del arnés, **2.055** en `api`
> (13 saltados), 130 en `front`, puerta de cobertura **99,0 % de 1.079 líneas
> cambiadas** (idéntica) y `ruff` en **58 avisos, la deuda previa exacta**. El
> analizador de PowerShell da el script 16 **sin errores de sintaxis**.
>
> **No se relanzó la campaña de mutación**: ninguna línea de producción del
> alcance de F-012 cambió (un `.ps1`, comentarios de `.js` y `harness/`, que no
> entra en el alcance). **No se tocó `features.json`**: el estado de F-012 lo
> decide el líder. Detalle en `progress/impl_F-012.md` §11.
>
> **Pendiente**: las ocho sugerencias restantes de la review (S1–S8), que el
> encargo no pedía.

> ## Estado al 2026-09-06 (noche, 2) · **T33 hecha: los 35 supervivientes de la mutación, cazados o justificados**
>
> Se han analizado **uno a uno** los 35 supervivientes de la primera pasada de
> la campaña de mutación de F-012: **30 eran huecos reales de test** y **5 son
> equivalentes** (cuatro valores por omisión que ningún sitio de producción
> llega a usar y un campo que nadie lee aguas abajo), con la justificación
> escrita y comprobable con un `grep`. **Aceptarlas es del humano**: es lo
> que pide, literalmente, la verificación de T33.
>
> **22 tests nuevos y dos ampliados**, sin tocar ni una línea de producción:
> los 30 eran huecos de test, no defectos. Antes de relanzar la campaña se
> comprobó cada mutante por separado, a mano: **los 30 mueren**.
>
> **Segunda pasada**: **101 mutantes, 96 muertos, 5 supervivientes, 0 timeouts** en 922,8 s con 8 workers, y los cinco son exactamente los cinco equivalentes. Informe con las dos pasadas y el análisis
> completo en `progress/mutacion_F-012.md` —**sin ningún `PENDIENTE`**— y la
> tabla resumen en `progress/impl_F-012.md` §7.2.
>
> Los dos hallazgos que valía la pena tener: el `or` de la puerta de R14 en
> `paso_grafico.py:273` (con `and`, un parte **no apto** pasaba si el destino
> decía `archivo_y_cierre`, y el destino llega del formulario) y los cuatro
> `bool(datos.get(..., False))` de `graficos.py` (con `True` por omisión, un
> `200` con un cuerpo que no es el del contrato se leía como gráfico
> adjuntado).
>
> `bash harness/init.sh` **en verde**: 2.054 tests en `api` (13 saltados),
> puerta de cobertura **99,0 % de 1.079 líneas cambiadas**, `ruff` en **58
> avisos, la deuda previa exacta**. **T33 marcada** en `tasks.md`.
>
> **NO se ha ejecutado nada** contra Azure, Sigrid, `sigrid-api`, el PostgreSQL
> compartido ni SharePoint.
>
> Sigue pendiente lo mismo de antes: **T34** (`init.sh`, que el encargo reserva
> al líder) y el **bloque 9** contra el ERP, con su guion sin escribir.

> ## Estado al 2026-09-06 (noche) · **F-012 implementada: T1–T24 hechas, `init.sh` en verde, bloque 9 y mutación sin ejecutar**
>
> El implementer ha ejecutado **T1 a T24** de `specs/F-012-grafico-sigrid/tasks.md`
> en `feature/F-012-grafico-sigrid`, 22 commits locales, sin push.
> **Informe completo: `progress/impl_F-012.md`.**
>
> Lo que hace el código ahora: el PDF del parte se adjunta a la reclamación
> como **gráfico** de Sigrid (`POST /api/sigrid/concepto-grafico`) **antes** del
> cambio de estado, y **el cierre se niega a ejecutarse si el gráfico no consta
> adjuntado** en `postventa.graficos`. Con eso el **riesgo aceptado de
> `docs/ARCHITECTURE.md` queda cerrado por diseño y sin haberse producido ni
> una vez**, porque F-012 se implementa antes del primer cierre real (orden (b)
> que eligió el humano).
>
> **Números medidos, no estimados:** 2.032 tests en verde en `api` (32,9 s) y
> 130 en `front` (con 187 de JavaScript dentro); **464 de ellos son propios de
> F-012**. Puerta de cobertura: **98,7 % de 1.079 líneas cambiadas** (umbral 80,
> nivel `critico`). `ruff` se queda en **58 avisos, exactamente la deuda
> previa**: la feature no añade ni uno.
>
> **NO se ha ejecutado nada** contra Azure, Sigrid, `sigrid-api`, el PostgreSQL
> compartido ni SharePoint. Ni una lectura. Los tres scripts nuevos de `infra/`
> están escritos y validados sintácticamente, pero **sin lanzar**.
>
> **Lo que queda, y es del líder o del humano** (el encargo lo reservó
> explícitamente, por eso no está marcado en `tasks.md`):
>
> - **T33 · la campaña de mutación.** Sin ejecutar. El informe trae ya el
>   **alcance calculado**: 24 ficheros y **224 mutantes**, de los que ~102 son
>   de F-009 —esta rama nace de la suya y el alcance se mide contra `dev`—.
>   Comando y coste estimado (~15 min con 8 workers, ~8 min acotando la base) en
>   `progress/impl_F-012.md` §7.1.
> - **T34 · `bash harness/init.sh`.** Se ha ejecutado y está **en verde**, pero
>   la tarea no se marca.
> - **Bloque 9 (T25–T32) · la verificación contra el ERP**, sobre la **obra de
>   prueba 404**, con dry-run y autorización expresa por incidencia. Su guion
>   (`progress/guion_bloque9_F-012.md`) **todavía no existe**: escribirlo es lo
>   primero.
>
> **AVISO para cuando se abra la ventana**: `CIERRE_HABILITADO` es **una sola**
> para el gráfico y el cierre (decisión D-B). Abrirla para probar el gráfico
> **abre también el cierre**. Y la P0 del bloque 9 —las cinco App Settings
> `SIGRID_DOCUMENT_*` de `sigrid-api`— es **del dueño de la pasarela**: se
> releen antes de abrir nada, no se dan por buenas.
>
> **Fuera de este repositorio**: `azure-apps/postventa_incidencias.md`
> refrescado, commit local `72b8fa3`, **sin push**.
>
> **Sigue abierta la P1** de `design.md` §14: confirmar con Posventa que
> `PV002` (`gratipide` 35) es la clase correcta para un parte firmado. Cambiarla
> exige tocar además la lista blanca de la pasarela: es una decisión de dos
> dueños.

> ## Estado al 2026-09-06 (tarde) · **«Ok a todo»: F-012 va primero, F-023 cancelada, F-009 espera**
>
> El humano aprobó las cuatro recomendaciones de la spec de F-012 (§14):
> **P1** `gratipide` 35 se mantiene (confirmar con Posventa); **P3** orden
> **(b)**, F-012 antes que el bloque 8 de F-009; **P4** F-023 **cancelada**
> (ficha retirada de `features.json`, conservada en `progress/history.md`);
> **P5** hay que preparar un parte de la obra 404 antes de abrir la ventana.
>
> - **F-009 pasa a `blocked`** con motivo explícito en su ficha: no le falta
>   código, le falta ejecutar el bloque 8, y eso va después de desplegar
>   F-012. Al reanudarla: Paso 0 y corregir el guion según design §13(b).
> - **F-012 sigue `spec_ready`**. Se pone `in_progress` al lanzar el
>   implementer, en la rama `feature/F-012-grafico-sigrid` creada **desde
>   `feature/F-009-cierre-sigrid`** (necesita el código del cierre, que no
>   está en `dev`).
> - **Pendiente de aclarar con el humano antes de implementar**: pidió revisar
>   el correo de Alicia del 2026-08-18 con la guía de cierre por si el
>   cierre debe registrar «toda la información pertinente» y no solo el
>   gráfico. Revisado el correo, la guía reconvertida con `markitdown` y sus
>   seis capturas: la guía solo prescribe renombrar, importar el gráfico
>   (Descripción `PARTE FIRMADO`, Tipo `PV002`) y `Procesos → 3. Cerrar
>   parte`; no rellena ningún otro campo de la reclamación. No hay otro
>   correo ni mensaje de Teams con instrucciones. `docs/referencia/01_cierre_incidencia_sigrid.md`
>   es fiel al original. Si hay más información que registrar, no está
>   escrita en ningún sitio: hay que preguntársela al humano.

> ## Estado al 2026-09-06 · **F-012 desbloqueada y con spec: `spec_ready`, a la espera de la aprobación del humano**
>
> El endpoint `POST /api/sigrid/concepto-grafico` existe (`sigrid-api` F-004,
> mergeada en `dev` el 2026-09-06; contrato en `azure-apps/sigrid_api.md`
> §8.8), así que el bloqueo de F-012 cae. El humano lo confirmó hoy y fijó el
> encuadre: **el gráfico se adjunta antes del cambio de estado**, orden más
> idempotencia en vez de atomicidad entre dos llamadas, y **toda escritura de
> prueba contra el ERP va a reclamaciones de la obra de prueba 404**.
>
> - Commit `33fd684`: F-012 `blocked` → `pending`, ficha reescrita.
> - Commit `fe76639`: **`specs/F-012-grafico-sigrid/`** (requirements 70
>   requisitos, design con 12 decisiones D-A…D-L, tasks en 10 bloques). Lo
>   escribió el spec-author sin ejecutar nada contra el ERP; la consulta que
>   localiza las reclamaciones de la obra 404 queda **preparada y sin lanzar**
>   (design §15).
> - Este commit: F-012 → **`spec_ready`**, y los scripts de utillaje de la
>   spec pasan de `14/15/16` a **`15/16/17`** porque `infra/14_paso0_sigrid.ps1`
>   ya existe desde `1223bde`.
>
> **Decisiones que la spec deja al humano** (design §14): P1 la clase
> `gratipide 35` para un parte firmado (recomendación: sí, confirmar con
> Posventa); P3 el **orden** entre el bloque 8 de F-009 y F-012 —el humano
> eligió F-009 primero; la spec recomienda F-012 primero para que el primer
> cierre real lleve ya el gráfico—; P4 si se cancela F-023; P5 preparar un
> parte de la obra 404 que haya pasado el circuito antes de abrir la ventana.
> En cualquier orden, la P5 del guion del bloque 8 debe pasar de Mirasierra a
> la **obra 404**: pendiente de corregir cuando se decida el orden.
>
> **F-009 sigue `in_progress`** con el bloque 8 sin ejecutar; solo cabe una
> `in_progress`, así que F-012 no se implementa hasta que F-009 cierre o el
> humano decida lo contrario. **No se ha ejecutado nada** contra Azure, Sigrid,
> `sigrid-api`, el PostgreSQL compartido ni SharePoint.

> ## Estado al 2026-09-06 · **Dos correcciones más, fuera de feature, aprobadas por el humano**
>
> Detalle completo: **`progress/impl_paso0_sigrid.md`**. Commits `32d40f5`
> (corrección 1), `1223bde` (corrección 2) y este mismo (el rastro). **Sin
> `push`.** **Ningún estado de feature cambia**: F-009 sigue `in_progress`,
> F-023 sigue `blocked`.
>
> **NO se ha ejecutado nada contra Azure, Sigrid, `sigrid-api`, el PostgreSQL
> compartido ni SharePoint. Ni lecturas.** Ninguna casilla del bloque 8 se ha
> marcado.
>
> 1. **La raíz de la pasarela y `PG_HOST` se teclean, no se leen con `az`.** Era
>    la observación que `c3fa55d` dejó anotada y sin corregir, y eran **dos**
>    líneas del Paso 0 de aquí abajo, no una: `SIGRID_API_BASE_URL` y `PG_HOST`
>    son **referencias a Key Vault**, así que `appsettings list` devolvía la
>    cadena `@Microsoft.KeyVault(SecretUri=...)` sin resolver. Las dos pasan a
>    `Read-Host`. `SIGRID_BASE_DATOS` se queda: desde `bed95ea` es plana. El
>    porqué queda escrito en el §3 del guion del bloque 8.
> 2. **`infra/14_paso0_sigrid.ps1`**: el Paso 0 del bloque 8 —dos secretos, ocho
>    App Settings con `-SinPublicar`, y la comprobación de que las **once**
>    referencias a Key Vault se resuelven— en un solo script, con tabla,
>    veredicto (`Paso 0 COMPLETO: 11/11`) y código de salida. Con `-WhatIf` solo
>    lee, y así se comprueba la precondición **P3** sin tocar nada. 18 tests. La
>    vía manual del guion **se conserva** como camino alternativo.
>
> **Lo primero que hace falta del humano** es ejecutarlo, empezando por
> `powershell -ExecutionPolicy Bypass -File .\infra\14_paso0_sigrid.ps1 -WhatIf`.

> ## Estado al 2026-09-03 · **Dos correcciones sobre el trabajo de H1/H2, aprobadas por el humano**
>
> Detalle completo: **sección «Correcciones del 2026-09-03» de
> `progress/impl_H1_H2_despliegue.md`** (§11 a §15). Commits `bed95ea`
> (scripts y test), `a6669c3` (documentación) y `2855955` (spec de F-010);
> en `azure-apps`, `0b31237`. **Sin `push` en ninguno de los dos.**
>
> 1. **`SIGRID_BASE_DATOS` baja de secreto de Key Vault a App Setting plana.**
>    Los tres secretos de `82fbfb8` eran exceso de celo en uno: el nombre de la
>    base de producción del ERP **ya está escrito en el repositorio**
>    (`docs/referencia/03_modelo_posventa_sigrid.md` y
>    `specs/F-009-cierre-sigrid/design.md`), así que el vault no lo protegía de
>    nada y a cambio obligaba a un aprovisionamiento manual más por entorno.
>    **Quedan dos secretos** —`sigrid-api-key`, que es una credencial, y
>    `sigrid-api-base-url`, que es un host interno— y el vault pasa de 12+2 a
>    **11+2**. El test de R28 **no se ha relajado**: que esas dos no aparezcan
>    escritas en `desplegar_backend.ps1` sigue siendo la comprobación, y hay
>    una aserción **nueva** que impide que `sigrid-base-datos` vuelva al vault
>    por inercia y acabe fijado por partida doble.
> 2. **R28 de F-010 ya no miente.** Decía que **ninguna** variable de Sigrid
>    entra en el despliegue, premisa que cayó con la aprobación de hoy. Se
>    corrige el texto en `requirements.md` (requisito y tabla de trazabilidad)
>    y en `tasks.md` (verificación de T5), con un **recuadro fechado** debajo
>    del requisito que cita la premisa original literal, dice qué la invalidó y
>    apunta al hallazgo H1 del §8 del guion. **F-010 sigue `done`**: no se
>    reabre ni se reinterpreta. No aparecía en su `design.md` ni en
>    `CHECKPOINTS.md`; se buscó.
>
> **Una precisión honesta**: el encargo daba seis documentos donde el nombre de
> la base ya estaba escrito, y son **dos**. En los otros cuatro la palabra
> aparece como parte de `swa-postventa-ruesma`, que es la Static Web App. La
> decisión no cambia —dos documentos versionados bastan, y uno es la
> documentación de referencia del sistema origen—, pero el número sí.
>
> **A mano antes de T22 quedan dos valores, no tres.** Lo demás del §6 del
> informe sigue abierto y sin tocar.
>
> **No se ha ejecutado nada** contra Azure, Sigrid, `sigrid-api`, el PostgreSQL
> compartido ni SharePoint —ni lecturas—; no se ha tocado el repositorio
> `sigrid-api`; no se ha marcado ninguna tarea del bloque 8 ni T29, y no se ha
> cambiado el estado de ninguna feature.

> ## Estado al 2026-09-03 · **H1 y H2 arreglados: el despliegue ya aprovisiona Sigrid y rearma el candado del cierre**
>
> Los dos hallazgos de despliegue del §8 de `progress/guion_bloque8_F-009.md`,
> aprobados por el humano hoy. Informe completo, con el cotejo variable a
> variable: **`progress/impl_H1_H2_despliegue.md`**. Commit `82fbfb8` aquí y
> `9bc0518` en `azure-apps`. **Sin `push` en ninguno de los dos.**
>
> - **H1** · El despliegue no traía **ninguna** de las ocho variables de F-009.
>   Ya las trae. **Corregido después** (ver el bloque de arriba): son **dos**
>   por referencia a Key Vault (`sigrid-api-base-url`, `sigrid-api-key`) y
>   **seis** en `$ajustes`. Son dos secretos y no uno porque la raíz de la
>   pasarela es un host interno, igual que `pg-host`.
> - **H2** · `CIERRE_HABILITADO=false` está en `$ajustes`, junto a
>   `ARCHIVO_HABILITADO`. Era el único candado del despliegue que no se rearmaba
>   solo. `docs/DESPLIEGUE.md` §4 bis decía que sí; ahora describe el mecanismo
>   real y deja escrito que antes no lo era.
> - **El cotejo destapó dos variables más** de las tres previstas:
>   `SIGRID_ZONA_HORARIA` —la que decide el huso de `fec`/`hor` en `dbo.log`, y
>   la única que **no da error al faltar**— y `SIGRID_TIP_RECLAMACION`.
>
> ### Dos cosas que el humano tiene que decidir o hacer
>
> 1. **Queda a mano subir los valores al Key Vault** —**dos**, no tres, tras la
>    corrección de arriba—: los da el dueño de
>    `sigrid-api` y no pueden entrar al repositorio. El **Paso 0** del §1 del
>    guion sigue ahí, con los dos caminos (redesplegar, o poner las App Settings
>    sueltas si no se quiere redesplegar el entorno actual).
> 2. **Se tocó un test de F-010**, contra la instrucción de no tocar
>    `services/`, porque era imposible no hacerlo: `test_f010_r28` exigía
>    literalmente que **no** hubiera ninguna variable `SIGRID_*` en el
>    despliegue. Su premisa —«el ERP está fuera del piloto»— cae con la
>    aprobación de hoy; lo que protegía, no, y es lo que comprueba ahora.
>    **RESUELTO** en `2855955`: R28 está enmendado en la spec, con constancia
>    fechada. Detalle en el §5 y el §12 del informe.
>
> **No se ha ejecutado nada** contra Azure, Sigrid, `sigrid-api`, el PostgreSQL
> compartido ni SharePoint —ni lecturas—, no se ha marcado ninguna tarea del
> bloque 8 ni T29, y no se ha cambiado el estado de ninguna feature.

> ## Estado al 2026-09-03 · **Cae la premisa que bloqueaba F-012: la base documental SÍ es escribible**
>
> **El dato lo dio el humano hoy**, y lo respalda el spike **F-002 de
> `sigrid-api`, ya cerrado**: **el usuario de escritura tiene permiso sobre la
> base documental**. Con eso cae el bloqueo que arrastrábamos desde el
> 2026-08-26.
>
> Lo que creíamos —«la documental está cerrada y abrirla es decisión del dueño
> de `sigrid-api`, que afecta a todo el ecosistema»— era **media verdad**. La
> otra media: la base **no es una réplica de solo lectura** (el sufijo es
> «repositorio», no «réplica»), está en la **misma instancia** que la de
> negocio, y **el propio ERP le escribe** cada vez que alguien importa un
> documento desde la UI de Sigrid. Que esté fuera de
> `ALLOWED_WRITE_DATABASES` es una **política de la pasarela**, no un
> impedimento del motor.
>
> Consecuencia técnica, y es la que importa para el diseño: **una transacción
> puede abarcar las dos bases sin MSDTC**, porque entre bases de la misma
> instancia es local. Eso es lo que hace viable adjuntar el parte de forma
> atómica: metadatos y enlace en la de negocio, binario en la documental, las
> tres escrituras o ninguna.
>
> ### Quién hace qué
>
> **El endpoint lo está implementando el humano**, en `sigrid-api` (su backlog:
> **F-004**, «Endpoint de dominio para adjuntar un documento a un concepto de
> Sigrid»). La **especificación de referencia** se escribió ayer y vive en
> `sigrid-api/docs/propuestas/2026-09-03_endpoint_adjuntar_documento.md`, rama
> `docs/propuesta-escritura-documental`.
>
> **Esa spec tiene una sección desmentida y NO se ha corregido, a propósito**:
> su §3 dice que el usuario de escritura «casi con seguridad no tiene ningún
> permiso» sobre la documental y describe una acción de administrador de base de
> datos como pieza que falta. Ya no falta. **La corrige el humano al implementar
> F-004**: lo decidió así porque tiene ese repositorio en otra rama
> (`chore/instalar-arnes`, donde acaba de instalar el arnés v1.7.8) y no tiene
> sentido que un agente le cambie de rama un repositorio en el que está
> trabajando. Queda anotado aquí para que nadie lea esa §3 como vigente.
>
> ### La orden operativa, que es corta
>
> **No se escribe NI SE LEE nada contra el ERP desde este proyecto hasta que el
> humano nos pase el endpoint.** Lo pidió expresamente el 2026-09-03. Eso
> incluye las lecturas de caracterización que había preparadas
> (`infra/13_caracterizacion_grafico_url.ps1`): están listas y **no se lanzan**.
>
> ### Lo que esto NO cambia
>
> - **F-012 sigue `blocked`**, porque el endpoint todavía no existe. Lo que
>   cambia es el motivo: ya no es una decisión pendiente de un tercero, es
>   trabajo en curso del propio humano.
> - **F-023 (el gráfico por URL) sigue `blocked`**, esperando la prueba manual
>   de Posventa. **Con el endpoint del binario en camino, conviene que el humano
>   decida si esa vía sigue interesándole**: evitaría duplicar el PDF dentro del
>   ERP, pero deja de ser la única salida. **Esa decisión no la toma un agente.**
> - **F-009 sigue `in_progress`** y su **bloque 8 sigue entero sin ejecutar**.
>   Antes de T22 hace falta su Paso 0: el entorno desplegado no tiene
>   aprovisionada ninguna configuración de Sigrid.


> ## Estado al 2026-09-02 · **F-012 bloqueada, nace F-023, y falta UNA medida**
>
> ### F-012 pasa a `blocked`, con dos bloqueos y ninguno se resuelve aquí
>
> Subir el PDF del parte a Sigrid como gráfico —incrustar el binario— **no
> tiene hoy por dónde hacerse**:
>
> 1. **`sigrid-api` no sabe escribir documentos.** Haría falta un endpoint de
>    dominio nuevo **en ese repositorio**, porque `sql/write` ni reserva `ide`
>    con applock ni está pensado para BLOBs.
> 2. **El binario vive en la base DOCUMENTAL**, y la configuración desplegada
>    tiene la de negocio como **única escribible** (`ALLOWED_WRITE_DATABASES`).
>    La documental queda fuera **a propósito**: abrirla es decisión del dueño de
>    `sigrid-api` y afecta al ecosistema entero.
>
> El humano lo confirmó el 2026-09-02: **el binario se queda en F-012** hasta
> que su dueño abra esa base.
>
> ### Nace F-023 · el gráfico por URL, la vía que no depende de nadie
>
> Asociar el parte a la reclamación **como referencia** al PDF que ya
> archivamos en SharePoint, en vez de incrustarlo: escribe **solo en la base de
> negocio** (metadatos en `gra` + el enlace `rcg`), así que **el bloqueo de
> F-012 no le aplica**.
>
> **Por qué importa, y no es cosmético.** F-009 cierra con un `UPDATE con.est`
> directo y **sin ningún `COUNT` sobre `rcg`** (R20, deliberado): el proceso
> nativo «Cerrar parte» no nos frena. Pero deja **reclamaciones en `CER` sin
> ninguna fila en `rcg`**, anomalía firmada como **RIESGO ACEPTADO** en
> `design.md` §2 y que **no ha ocurrido ni una vez en los 2.365 cierres desde
> 2023**. F-023 la hace desaparecer.
>
> La investigación que la fundamenta es `progress/explore_grafico_url.md`, y
> trae un **resultado negativo que vale**: los 13.450 gráficos de posventa **NO
> son de tipo URL**. `vin = 3` con `ima` vacío significa «el binario está en la
> otra base», no «esto es un enlace». **No hay ni un precedente en 282.599
> filas**, y en el diccionario de Sigrid la tabla `gra` ni siquiera tiene
> columna `url`.
>
> ### Lo que mide el script nuevo
>
> `infra/13_caracterizacion_grafico_url.ps1` empaqueta **Q1, Q3, Q4, Q5, Q8 y
> Q9** del §5 del informe, en el orden de su §6. **Todas son `SELECT`** por
> `POST /api/sql/read`; **no se ha ejecutado ninguna**.
>
> | | Qué mide | Por qué |
> |---|---|---|
> | **Q1** | Las columnas que tiene **de verdad** la `gra` desplegada, y si ya hay una `url` | El diccionario es de v.20240618 y **ya se sabe que le faltan columnas** de `rcg`. Si `gra` tuviera `url`, cambia el diseño entero |
> | **Q3** | Las **dos** filas huérfanas `vin = 1` y `vin = 4` | Dos filas en 282.599 que nadie ha mirado. La pista más barata que existe |
> | **Q4** | El perfil de cada modo de `vin` | Nadie ha caracterizado `vin = 2` (154) ni `vin = 0` (38) |
> | **Q5** | En qué estado están las reclamaciones cuyos gráficos **no tienen fichero detrás** (los 51) | **El proxy empírico**: si alguno cuelga de una reclamación cerrada, «Cerrar parte» mira **el enlace**, no el contenido |
> | **Q8** | Si `gra.cod` es **único** | El `INSERT` en `rcg` deriva el `ide` por `cod`; con `cod` repetidos crearía enlaces de más |
> | **Q9** | Si esta instalación usa `dog`/`condog`, que **sí** tiene `url` nativa | Es el segundo camino, y el mensaje del ERP dice «gráfico **o Doc. multimedia**» |
>
> Reutiliza `infra/08_lectura_sigrid_comun.ps1`, al que se le añadió el switch
> **`-Tolerante`** (apagado por defecto: los `09`–`12` no cambian de
> comportamiento).
>
> ### Qué falta EXACTAMENTE para desbloquear F-023
>
> **Una sola medida, y ningún documento puede darla**: qué escribe Sigrid al
> usar *Importa → Asociar URL de Internet…*. Es la **Q10** del informe, y no
> hay consulta que la responda **porque esa opción no se ha usado nunca aquí**.
>
> La resuelve **Posventa (Alicia Echevarría) en cinco minutos**, haciéndolo una
> vez a mano sobre una reclamación de prueba y ejecutando después
> *Procesos → 3. Cerrar parte*. Nosotros **solo leemos** la fila resultante.
> La petición, **redactada para reenviarla tal cual**, está en
> **`progress/peticion_posventa_prueba_url_F-023.md`**.
>
> **Hasta entonces F-023 no se diseña ni se escribe su spec**: F-008 ya advirtió
> que la combinación de `vin`/`tex`/`nom` **no se debe diseñar sobre
> suposiciones**.
>
> ### Y F-009 sigue igual: `in_progress`, con el bloque 8 SIN EJECUTAR
>
> Nada de lo anterior lo mueve. **T22–T27 y T29 siguen sin marcar**, el guion
> de `progress/guion_bloque8_F-009.md` sigue escrito y sin ejecutar, y siguen en
> pie sus dos hallazgos: el entorno desplegado **no tiene configuración de
> Sigrid** (H1) y **`CIERRE_HABILITADO` no se rearma solo** (H2).
>
> Se corrigió además una **referencia rota** en su spec: `design.md` §1 (D4),
> §10 y §11, y `requirements.md`, mandaban el gráfico-URL a **F-013**, que es
> «mudar el archivo a la biblioteca de Posventa». Ahora apuntan a **F-023**.
> Solo se cambió el identificador.

> ## Estado al 2026-09-02 · **guion del bloque 8 escrito, sin ejecutar nada**
>
> `progress/guion_bloque8_F-009.md` + cinco scripts en `infra/`
> (`08_lectura_sigrid_comun.ps1`, `09_estado_reclamacion_sigrid.ps1`,
> `10_log_cierre_sigrid.ps1`, `11_trazabilidad_tex_sigrid.ps1`,
> `12_traza_cierre_local.ps1`). **Los cinco son de LECTURA**; la única
> escritura del bloque la hace el servicio desplegado.
>
> **No se ha ejecutado ni una llamada** a Sigrid, `sigrid-api`, la Function
> desplegada, el PostgreSQL compartido ni SharePoint. T22–T27 y T29 siguen sin
> marcar y F-009 sigue `in_progress`: las marca el humano.
>
> **El bloque 8 NO puede arrancar tal cual (hallazgo H1).** El entorno
> desplegado **no tiene ninguna configuración de Sigrid**: `infra/00_vars_postventa.ps1`
> no lista `sigrid-api-key` entre los secretos ni `SIGRID_API_KEY` entre las
> referencias, y `infra/desplegar_backend.ps1` no fija ninguna `SIGRID_*`.
> T22 respondería `503 ConfiguracionSigridIncompleta`. El «Paso 0» del §1 del
> guion lo aprovisiona a mano; arreglarlo en los scripts está **propuesto y no
> hecho**.
>
> **Y `CIERRE_HABILITADO` no se rearma solo (hallazgo H2)**, al contrario que
> `ARCHIVO_HABILITADO=false`: no está en `$ajustes`, así que se apoya en el
> valor por defecto del código, que solo aplica **mientras la App Setting no
> exista**. Encendida una vez, un redespliegue **no** la apaga —y
> `docs/DESPLIEGUE.md` §4 bis dice que sí—. Cerrar la ventana a mano al
> terminar, y comprobarlo.
>
> Los seis hallazgos, con su propuesta, en §8 del guion.

> ## Estado al 2026-09-02 · **T28 CERRADA: 117 muertos, 6 supervivientes, 0 timeouts**
>
> ```
> python -m harness.mutacion --feature F-009 --workers 1
> ```
>
> **123 mutantes evaluados, 117 muertos, 6 supervivientes, 0 timeouts, en
> 6.124,7 s** (102 min). Informe regenerado en `progress/mutacion_F-009.md`,
> con los 26 análisis y **cero `PENDIENTE`**. Con esto el «cero supervivientes
> con veredicto» que exige el rigor `critico` **queda demostrado**, no razonado:
> T28 se marca `[x]` en `specs/F-009-cierre-sigrid/tasks.md`.
>
> **Los 6 supervivientes son exactamente los seis previstos, ni uno más:**
>
> - Los **tres aceptados por escrito como riesgo por el humano** el 2026-08-26:
>   `infrastructure/sigrid/cliente.py:347` (respuesta de escritura sin la clave
>   `ok`), `infrastructure/sigrid/consultas.py:202` y `:207` (los `NULL` de
>   `descripcion` y `estado_destino_res`).
> - Los **tres equivalentes ya justificados**:
>   `infrastructure/sigrid/escrituras.py:217` (texto de un error inalcanzable),
>   `infrastructure/sigrid/fabrica.py:130` (no se caza sin construir el
>   adaptador real, y eso lo prohíbe la guardia de red R39) e
>   `interface_adapters/api/cerrar.py:219` (`confianza_observaciones`, que se
>   rellena para no mandar nada).
>
> ### Por qué en serie: la hipótesis de los reintentos de `tenacity` era FALSA
>
> Lo anotado el 2026-08-27 («al mutar un código de estado la ejecución se desvía
> a un camino con reintentos de `tenacity`») **no se sostiene**. El diagnóstico
> completo está en `progress/explore_F-009_timeouts.md`: los dos mutantes
> sospechosos, reproducidos a mano y en solitario, **mueren limpiamente** en
> 37,0 s y 22,6 s, en el `assert` del código de estado. No hay cuelgue, ni
> reintento, ni espera.
>
> **La causa real es saturación de la máquina.** La suite del servicio `api`
> tarda **38,7 s** ella sola y **131,6 s** ejecutada con los 16 workers que
> usaba la campaña, es decir **por encima del tope de 120 s por mutante**. El
> veredicto `timeout` dependía de la carga del momento, no del mutante: mutantes
> que una campaña daba por muertos salían `timeout` en la siguiente, y al revés.
>
> Se confirmó tres veces. **Con `--workers 8`** (hoy): 123 evaluados, 95
> muertos, 1 superviviente, **27 timeouts**, 1.553,6 s — peor que con 16, y
> sobre **mutantes distintos**. Por eso la campaña buena se lanzó **en serie**
> (`--workers 1`): tarda 102 min, pero **cada veredicto es del mutante y no de
> la máquina**. Su informe no se conserva en `progress/` (quedó en el scratchpad
> de la sesión); `progress/mutacion_F-009.md` se restauró desde git para no
> dejar la feature peor documentada, y luego lo regeneró la campaña en serie.
>
> ### El informe generado NO registra el nº de workers
>
> Carencia del arnés: `progress/mutacion_F-009.md` dice «Generado por `python -m
> harness.mutacion --feature F-009`» **sin el `--workers`**, y sin ese dato el
> tiempo total de una campaña no se puede interpretar (fue justo lo que impidió
> reconstruir a posteriori cómo se lanzó la del 2026-08-27). Por eso **el número
> queda escrito aquí y en la línea de verificación de T28**: la campaña que
> cierra T28 se ejecutó con **1 worker, en serie**.
>
> Hay un arreglo del arnés ya aprobado que va en **un trabajo aparte**, no en
> este: excluir `harness/` del alcance de la mutación y **reevaluar en serie los
> mutantes en `timeout` al final de una campaña paralela**, para que un
> `timeout` deje de ser un veredicto y pase a ser un reintento. Ahí es donde
> toca añadir también la línea de workers al informe. Regla de propagación: va a
> `arnes-base`.
>
> ### Lo que esto NO cierra
>
> - **F-009 sigue `in_progress`.** A `done` la mueve el humano, no un agente.
> - **El bloque 8 (T22–T27) sigue entero sin ejecutar**: es el que toca el ERP
>   de producción, se hace desde el entorno desplegado con dry-run previo y
>   confirmación explícita, y ninguna de sus tareas se ha ejecutado. **T29
>   tampoco se marca.**
> - Lo único que cambia con T28 es que la puerta de mutación del rigor
>   `critico` está satisfecha.


> ## Estado al 2026-08-27 · **T28 ejecutada: cero supervivientes nuevos, 15 timeouts sin veredicto** — SUPERADO por el bloque del 2026-09-02

>
> `python -m harness.mutacion --feature F-009`, campaña completa, **3.623 s**.
> Informe regenerado en `progress/mutacion_F-009.md`, con los análisis de los
> seis conservados (cero `PENDIENTE`). Salida del comando: **123 evaluados,
> 102 muertos, 6 supervivientes, 15 timeouts**; exit code 1.
>
> **Los 6 supervivientes son exactamente los previstos, ni uno más:**
>
> - Los **tres aceptados como riesgo por el humano** el 2026-08-26:
>   `cliente.py:347` (respuesta sin clave `ok`), `consultas.py:202` y `:207`
>   (los `NULL` de `descripcion` y `estado_destino_res`).
> - Los **tres equivalentes ya justificados**: `escrituras.py:217` (texto de un
>   error inalcanzable), `fabrica.py:130` (no se caza sin construir el adaptador
>   real, y eso lo prohíbe la guardia de red R39) y `cerrar.py:219`
>   (`confianza_observaciones`, que se rellena para no mandar nada).
>
> **Los ~19 supervivientes que destapó la primera campaña están muertos**: los
> tests que se escribieron después funcionan.
>
> ### PENDIENTE · los 15 timeouts, que no los había antes
>
> Quince mutantes quedaron **sin veredicto** —ni muertos ni vivos—, y no al
> azar: **7 en `domain/models/cierre.py` y 8 en `function_app.py`**. Los ocho de
> `function_app.py` son **los códigos HTTP** que la primera campaña destapó como
> supervivientes y para los que se escribió el fichero de tests de la ruta.
> La campaña anterior tuvo **0 timeouts** con el mismo límite.
>
> **Hipótesis sin comprobar**: al mutar un código de estado, la ejecución se
> desvía a un camino con reintentos de `tenacity` y el test agota el límite.
>
> **Cómo se cierra cuando se retome**: relanzar acotado a esos dos ficheros con
> `--timeout` más alto (son 15 mutantes, no 123). **T28 no se marca**: la
> campaña se ejecutó, pero el «cero supervivientes con veredicto» que pide
> `critico` no está demostrado mientras haya quince sin evaluar.
>
> **El humano decidió seguir con el bloque 8 y dejar esto anotado.**


> ## Estado al 2026-08-27 · **F-009 APROBADA en segunda review · el ERP sigue sin tocarse**
>
> `progress/review2_F-009.md`: **APROBADO**, con tres condiciones para el humano
> (§7). Los cinco cambios de la primera review están atendidos; el único cambio
> de código de esa tanda fue un reorden de imports, y `ruff` baja de 59 a 58
> avisos, exactamente el efecto esperado. El reviewer añadió una comprobación
> que la primera pasada no hizo: **muestrear que los tests nuevos matan de
> verdad a sus mutantes**, 4 de 4.
>
> `bash harness/init.sh` en verde: cobertura **98,8 %** (565/572), umbral 80 %.
>
> **Las tres condiciones, que no las cierra ningún agente:**
>
> 1. **T28 sin ejecutar**: el cero de supervivientes de `critico` está razonado
>    y muestreado, **no demostrado**. Son ~43 min: `python -m harness.mutacion
>    --feature F-009`.
> 2. **El bloque 8 entero sin ejecutar, y F-009 no está terminada hasta que se
>    ejecute.** Lo aprobado es que el código está listo **para** ese día, no que
>    ese día haya llegado. En T24 el paso 7 incluye mirar la hora de la fila de
>    `dbo.log` (el huso `Europe/Madrid` es la única decisión sin dato). En T26,
>    si `SqlWriteGuard` rechaza el `WITH (UPDLOCK, HOLDLOCK)`: **`blocked` y
>    parar**, no improvisar.
> 3. **Marcar T22–T28 solo según se ejecuten de verdad.**
>
> **El estado de la feature no lo he tocado**: F-009 sigue `in_progress` y a
> `done` la mueve el humano. Sigue anotado, sin hacer y sin bloquear, todo lo
> de la primera review §6.3, incluido llevar al dueño de `sigrid-api` que
> **este servicio es ya el primer escritor genérico por `sql/write`** del
> ecosistema y no figura en su tabla de consumidores.


> ## Estado al 2026-08-26 (review) · **F-009 rechazada y corregida; decisión del humano sobre los tres huecos**
>
> `progress/review_F-009.md` devolvió **CHANGES_REQUESTED** con cinco cambios
> (§7). No discutía la ingeniería —verificó la campaña de mutación por su
> cuenta y le salieron los mismos 3.021 líneas y 124 mutantes en el commit de
> la campaña—: rechazó por **cuatro casillas vacías de `CHECKPOINTS.md`**, y en
> rigor `critico` una casilla vacía es rechazo.
>
> **Hechos por el implementer** (commits `a335706`, `43c822c`, `dee5495`,
> `b831da1`): §7.1 los 26 análisis de supervivientes trasladados a
> `progress/mutacion_F-009.md` —**cero `PENDIENTE` ya**—, §7.3 las
> verificaciones `MANUAL (humano)` de T22–T27 escritas aquí abajo **con el
> comando exacto**, y §7.5 el `I001` de `paso_cierre.py` arreglado y el dato de
> `ruff` corregido.
>
> **Hecho por el líder**: §7.4, la poda de este fichero (lo movido está en
> `progress/history.md`, bloque del 2026-08-26).
>
> ### DECISIÓN DEL HUMANO (2026-08-26) · los tres huecos se aceptan como riesgo
>
> El §7.2 del review pedía un test para cada uno de los tres supervivientes que
> el implementer declaró sin cubrir, **o** que el humano los aceptara por
> escrito. **El humano eligió lo segundo, explícitamente: «salta el 2».** Queda
> escrito aquí porque en rigor `critico` esa decisión no la puede tomar ni el
> implementer ni el reviewer, y es la que cierra esa casilla:
>
> 1. **Superviviente 21** · `infrastructure/sigrid/cliente.py:347` —
>    `respuesta.get("ok", False)`. Ningún test manda una respuesta de la
>    pasarela **sin la clave `ok`**. Riesgo: si `sigrid-api` dejara de mandarla,
>    nada fija por test qué se supone entonces.
> 2. **Supervivientes 22 y 23** · `infrastructure/sigrid/consultas.py:202` y
>    `:207` — el `NULL` de `descripcion` y de `estado_destino_res` en el mapeo
>    del dry-run. La descripción es una de las cinco cosas que **R9** obliga a
>    enseñar antes de confirmar, y su caso `NULL` no está fijado.
>
> **Ninguno de los tres afecta a la escritura en el ERP**: el batch de §7.3 del
> diseño está cubierto y verificado. Si el reviewer quiere reabrirlo en la
> segunda pasada, tiene esta decisión fechada y con nombre.
>
> **Siguiente paso**: segunda review contra `CHECKPOINTS.md`. F-009 sigue
> `in_progress`; a `done` solo la mueve el humano, y el **bloque 8 (T22–T27),
> el que toca el ERP de producción, está entero sin ejecutar**.


> ## Estado al 2026-08-26 (implementación) · **F-009: bloques 1-7 hechos, el ERP sin tocar**
>
> **Ejecutado T1–T21.** El servicio ya sabe cerrar una incidencia en Sigrid:
> `POST /api/cerrar` hace el dry-run, y solo con `commit` **y** confirmación
> mueve `con.est` y escribe la fila de `dbo.log`, las dos en un batch
> transaccional con tope de dos filas. El informe completo, con la fase RED
> pegada y las evidencias, está en **`progress/impl_F-009.md`**.
>
> **Nada se ha ejecutado contra el ERP.** El bloque 8 (T22–T27) queda entero
> para el humano, desde el entorno desplegado y con autorización expresa para
> la incidencia concreta. Ni una casilla suya marcada.
>
> ### Lo que el humano tiene que saber antes de T22
>
> 1. **Para el dry-run también hay que abrir la ventana.** `CIERRE_HABILITADO`
>    apagado hace que la **fábrica se niegue antes de leer**, así que ni el
>    dry-run funciona con ella cerrada. Es consecuencia de la doble puerta;
>    conviene saberlo antes de estar delante del ERP.
> 2. **Mirar la hora de la fila de `dbo.log` en T24, paso 7.** La spec no decía
>    en qué huso se escriben `fec`/`hor`; se decidió **hora local**
>    (`SIGRID_ZONA_HORARIA`, `Europe/Madrid`), porque escribir UTC dejaría
>    nuestras filas con dos horas menos que todas las del ERP. Está razonado en
>    el informe §3.3.a.
> 3. **Hay una propuesta sin hacer**, y es de otro repositorio:
>    `azure-apps/sigrid_api.md` §10 lista quién consume la pasarela y
>    `postventa-incidencias` no está — y desde F-009 es su **primer escritor
>    genérico**. No se ha tocado ese documento porque su dueño es `sigrid-api`.
>
> **T21 hecho en `azure-apps`**: commit local `3c1c588`, **sin push**.


> ## Estado al 2026-08-26 (cierre de jornada) · **el Word leído; §7 en pie**
>
> **El pendiente del Word queda CERRADO, y con una sorpresa: ya estaba dentro.**
> `markitdown` respondió, se convirtió `PASOS CERRAR INCIDENCIA.docx` y su texto
> coincide **1:1** con `docs/referencia/01_cierre_incidencia_sigrid.md`, que se
> incorporó en el commit `8cb6c66` —convertido con `markitdown`, con las
> capturas leídas una a una y volcadas, y el propietario y el servidor
> redactados—. La sesión anterior lo anotó como pendiente sin ver que el
> documento que pedía leer era justo ese. El `.docx` sigue **fuera de git**
> (`.gitignore`, comprobado con `git status --ignored`); **no se ha extraído ni
> versionado ninguna captura**, y no hace falta: su contenido ya está en texto.
>
> **Del Word solo faltaban dos detalles, ninguno de F-009**, y se han añadido al
> `01`: la ruta de origen de los partes (`677 MIRASIERRA\PARTES
> INCIDENCIAS\VILLA 05\PARTES FIRMADOS`, o sea obra → unidad → firmados) y el
> **anexo** en el que la autora duda de cómo nombrar el fichero —solo incidencia
> con carpeta por vivienda, o vivienda + incidencia—. Eso es **pregunta abierta
> del negocio para la feature de archivo en SharePoint**, no para el cierre.
> De paso, el `01` ya remite al `03` para la duda que dejaba abierta sobre qué
> filas toca el proceso.
>
> ### El veredicto que pedía el punto 4: `design.md` §7 NO cambia
>
> El Word describe **el proceso** (renombrar, subir el gráfico, Procesos → 3);
> lo que F-009 replica es **el registro**, y el registro son dos cosas medidas
> por F-008 sobre 6.843 filas: `con.est = 9` y **una fila en `dbo.log`** con
> `tab='con'`, `tip=708`, `cod`/`res` copiados de la reclamación, `ope=5`,
> `est=1`, `ori=0`, `emp` de `con.emp`, `usu` el login y `fec`/`hor`. El §7.3
> escribe exactamente eso, en una transacción, con **una sola desviación
> deliberada**: el `tex` de D1. Ni una sentencia que tocar.
>
> **Siguiente paso**: pasar F-009 a `in_progress` (lo mueve el humano) y lanzar
> al `implementer` contra `specs/F-009-cierre-sigrid/tasks.md`.



## F-009 · Verificaciones `MANUAL (humano)` de T22–T27, con el comando exacto

Checkpoint C4: aquí están **tecleables**, no en prosa. El procedimiento
razonado sigue en `specs/F-009-cierre-sigrid/tasks.md` (bloque 8); lo de aquí
es lo que se copia y se pega, con los `?` del SQL resueltos en su lista de
parámetros. **Ninguna de estas casillas está marcada: nada se ha ejecutado
todavía contra el ERP.**

> **AVISO, y hay que saberlo antes de estar delante del ERP: con
> `CIERRE_HABILITADO` apagado ni siquiera el dry-run de T22 funciona.** La
> fábrica **se niega antes de leer** —la puerta se comprueba al construir el
> adaptador, no al escribir—, así que `/api/cerrar` responde `503` también sin
> `commit`. Hay que **abrir la ventana también para el dry-run** y **cerrarla al
> terminar, salga bien o mal**. Está en `progress/impl_F-009.md` §6.1.

> **REGLA DURA**: todo el bloque se ejecuta **desde el entorno desplegado**, con
> el humano delante y con autorización expresa para esa incidencia concreta.
> Nunca desde local, y nunca «de paso».

### Paso 0 · preparar la consola (una vez; el resto reutiliza estas variables)

```powershell
$grupo   = "rg-postventa-dev"
$funcion = "func-postventa-dev"
$base    = "https://" + (az functionapp show -g $grupo -n $funcion --query defaultHostName -o tsv)

# Los datos de ESTA ejecución. El código sale del parte; el hash, del front.
$incidencia = "PON-AQUI-EL-CODIGO-DE-LA-RECLAMACION"
$hash       = "PON-AQUI-EL-HASH-DEL-PARTE"
$oid        = az ad signed-in-user show --query id -o tsv
$correo     = az ad signed-in-user show --query mail -o tsv

# La pasarela, para las lecturas de comprobación (T22, T24, T25, T27).
# La raíz se TECLEA. NO se lee con `az functionapp config appsettings list`:
# SIGRID_API_BASE_URL es una referencia a Key Vault y ese comando devuelve el
# valor crudo, es decir la cadena @Microsoft.KeyVault(SecretUri=...) sin
# resolver. Azure solo la resuelve al arrancar la Function, no en la API de
# gestión. Es un host interno: se teclea, no se escribe en ningún fichero.
$sigridUrl  = Read-Host "Raiz de la pasarela sigrid-api (sin barra final)"
# Esta SÍ se lee: desde `bed95ea` SIGRID_BASE_DATOS es App Setting plana.
$sigridBase = az functionapp config appsettings list -g $grupo -n $funcion --query "[?name=='SIGRID_BASE_DATOS'].value" -o tsv
$sigridKey  = Read-Host "Clave de funcion de sigrid-api"   # NO se escribe en ningun fichero
$cabSigrid  = @{ "x-functions-key" = $sigridKey }

function Leer-Sigrid($sql, $parametros) {
    $cuerpo = @{ database = $sigridBase; sql = $sql; parameters = $parametros; max_rows = 50 } |
        ConvertTo-Json -Depth 5 -Compress
    (Invoke-RestMethod -Method Post -Uri "$sigridUrl/api/sql/read" -Headers $cabSigrid `
        -ContentType "application/json" -Body ([Text.Encoding]::UTF8.GetBytes($cuerpo))).rows
}

function Llamar-Cerrar($extra) {
    $cuerpo = @{
        hash              = $hash
        numero_incidencia = $incidencia
        veredicto         = "apto"
        destino           = "archivo_y_cierre"
        estado_archivo    = "archivado"
        usuario_oid       = $oid
        correo            = $correo
    }
    foreach ($k in $extra.Keys) { $cuerpo[$k] = $extra[$k] }
    $json = $cuerpo | ConvertTo-Json -Depth 5 -Compress
    try {
        Invoke-RestMethod -Method Post -Uri "$base/api/cerrar" -ContentType "application/json" `
            -Body ([Text.Encoding]::UTF8.GetBytes($json))
    } catch {
        # Sin esto, un 409 o un 503 salen como una excepcion muda (defecto 14 de F-010).
        $r = $_.Exception.Response
        $texto = (New-Object IO.StreamReader($r.GetResponseStream())).ReadToEnd()
        Write-Host ("HTTP {0} -> {1}" -f [int]$r.StatusCode, $texto) -ForegroundColor Yellow
    }
}
```

### Abrir la ventana · **también para el dry-run**

```powershell
az functionapp config appsettings set -g rg-postventa-dev -n func-postventa-dev --settings CIERRE_HABILITADO=true
```

Reinicia la Function: esperar ~30 s antes de la primera llamada.

### Cerrar la ventana · **SIEMPRE al terminar, salga bien o mal**

```powershell
az functionapp config appsettings set -g rg-postventa-dev -n func-postventa-dev --settings CIERRE_HABILITADO=false
az functionapp config appsettings list -g rg-postventa-dev -n func-postventa-dev --query "[?name=='CIERRE_HABILITADO'].value" -o tsv
```

La segunda línea es la comprobación: tiene que imprimir `false`.

### T22 · dry-run real contra Mirasierra, sin escribir

```powershell
Llamar-Cerrar @{} | ConvertTo-Json -Depth 6
```

Se espera, en el `dry_run`: `incidencia`, `descripcion`, el estado de origen
**legible** (código y descripción), el destino con código `CER`, el
`login_sigrid` con el que se firmaría, y en `avisos` **el de que la incidencia
quedará cerrada sin el parte dentro de Sigrid** (R21). `estado` debe ser
`dry_run_ok` y `filas_afectadas` **0**.

Y que **nada ha cambiado en el ERP** — el `est` tiene que seguir siendo el de
antes:

```powershell
Leer-Sigrid "SELECT c.ide, c.est, c.tiemod, e.cod FROM dbo.con c LEFT JOIN dbo.conest e ON e.tip = c.tip AND e.est = c.est WHERE c.tip = ? AND c.cod = ?" @(708, $incidencia)
```

### T23 · la siembra del login contra `dbo.usu` (R30–R33), en tres pasos

**Paso 1** — **con la correspondencia vacía**, el dry-run de T22 deriva el
candidato del correo y lo verifica. Comprobar que ese login existe
**exactamente una vez** (tiene que devolver `1`, ni `0` ni `2`):

```powershell
$login = ($correo -split "@")[0]
Leer-Sigrid "SELECT COUNT(*) FROM dbo.usu WHERE cod = ?" @($login)
```

**Paso 2** — que quedó **guardada y confirmada** en
`postventa.usuarios_sigrid` (R33), y que un segundo dry-run ya no deriva nada.
La lectura de PostgreSQL, con el intérprete del servicio (no hay `psql` en el
PATH) y la contraseña **aparte del DSN**, como avisa el defecto 16. El `'@` de
cierre va **pegado al margen izquierdo**, o PowerShell no parsea el bloque:

```powershell
# PG_HOST también se teclea, y por el mismo motivo que la raíz de la pasarela:
# `pg-host` es un secreto del vault y la App Setting es una referencia, así que
# `appsettings list` devolvería @Microsoft.KeyVault(SecretUri=...) sin resolver.
$env:PG_HOST     = Read-Host "Host de PostgreSQL"
$env:PG_DB       = "postventa"
$env:PG_USER     = "postventa_app"
$env:PG_PASSWORD = Read-Host "Contrasena de postventa_app"
$env:SQL_TEMP    = "SELECT usuario_oid, login_sigrid, alta_at_utc, verificado_at_utc FROM postventa.usuarios_sigrid WHERE usuario_oid = %s"
$env:CLAVE_TEMP  = $oid
$leerPg = @'
import os, psycopg
from config.settings import obtener_ajustes
from infrastructure.persistencia.conexion import dsn_desde_ajustes
ajustes = obtener_ajustes()
with psycopg.connect(dsn_desde_ajustes(ajustes), password=ajustes.pg_password) as cn:
    with cn.cursor() as cur:
        cur.execute(os.environ["SQL_TEMP"], (os.environ["CLAVE_TEMP"],))
        for fila in cur.fetchall():
            print(fila)
'@
Push-Location services\postventa-api
& .\.venv\Scripts\python.exe -c $leerPg
Pop-Location
Remove-Item Env:\PG_PASSWORD, Env:\SQL_TEMP, Env:\CLAVE_TEMP -ErrorAction SilentlyContinue
```

`verificado_at_utc` **no** puede quedarse a `NULL`: eso es lo que R33 exige.

**Paso 3** — con un usuario cuyo candidato **no exista** en `dbo.usu` (uno de
los 2 de 8 que no siguen la convención), la misma llamada de T22 tiene que
responder **409** nombrando el correo y el login intentado, **sin tocar
Sigrid** (R31). `Llamar-Cerrar` ya imprime el código y el cuerpo. Se resuelve
con el alta manual de T12 (R34):

```powershell
powershell -ExecutionPolicy Bypass -File infra\07_alta_usuario_sigrid.ps1 -UsuarioOid $oid -LoginSigrid "EL-LOGIN-REAL-DEL-ERP" -VerificarAhora -SigridBaseUrl $sigridUrl -SigridBaseDatos $sigridBase
```

### T24 · el primer cierre real · los nueve pasos, en este orden

**Paso 1** — anotar el estado de partida (y `tiemod`, que hace falta en el
paso 8):

```powershell
$antes = Leer-Sigrid "SELECT ide, est, tiemod FROM dbo.con WHERE tip = ? AND cod = ?" @(708, $incidencia)
$antes
```

**Paso 2** — anotar el último `ide` del log:

```powershell
$logAntes = (Leer-Sigrid "SELECT MAX(ide) FROM dbo.log" @())[0][0]
$logAntes
```

**Paso 3** — ejecutar el dry-run **y leerlo** (es el comando de T22):

```powershell
Llamar-Cerrar @{} | ConvertTo-Json -Depth 6
```

**Paso 4** — confirmar en el front y ejecutar con `commit`. **Esto escribe en
el ERP de producción**:

```powershell
Llamar-Cerrar @{ commit = $true; confirmado = $true } | ConvertTo-Json -Depth 6
```

**Paso 5** — la respuesta tiene que declarar **`"filas_afectadas": 2`** y
`"estado": "cerrado"` (R22). Ni 1 ni 3: 2.

**Paso 6** — releer `con.est`: tiene que ser el `est` que `conest` da para
`cod = 'CER'`, y las dos lecturas tienen que coincidir:

```powershell
Leer-Sigrid "SELECT c.est, e.cod, e.res FROM dbo.con c LEFT JOIN dbo.conest e ON e.tip = c.tip AND e.est = c.est WHERE c.tip = ? AND c.cod = ?" @(708, $incidencia)
Leer-Sigrid "SELECT est, cod, res FROM dbo.conest WHERE tip = ? AND cod = ?" @(708, "CER")
```

**Paso 7** — la fila nueva de `dbo.log`, **campo a campo** contra `design.md`
§7.3 (R24, R25):

```powershell
Leer-Sigrid "SELECT ide, emp, ori, ope, fec, hor, usu, tab, tip, cod, res, tex, est FROM dbo.log WHERE ide > ? AND tab = ? AND tip = ? AND cod = ?" @($logAntes, "con", 708, $incidencia)
```

Valores esperados, **todos con su número real y ninguno con `?`**:

| Campo | Valor que tiene que salir |
|---|---|
| `ide` | `$logAntes + 1` |
| `emp` | el `emp` **de la reclamación**, no una constante |
| `ori` | `0` |
| `ope` | `5` (proceso ejecutado) |
| `fec` | `AAAAMMDD` como **entero**, hoy, en hora **local** `Europe/Madrid` |
| `hor` | `HHMMSS` como **entero** — **mirar la hora**: es la decisión §3.3.a del informe, la única que no se pudo tomar con un dato. Si sale con dos horas de menos, es que se escribió UTC y hay que arreglarlo |
| `usu` | el login del ERP, sin truncar (máx. 48) |
| `tab` | `con` |
| `tip` | `708` |
| `cod` | el código de la reclamación |
| `res` | el `res` de la reclamación |
| `tex` | exactamente `Cerrar parte (postventa-incidencias)` |
| `est` | `1` |

**Paso 8** — que **`con.tiemod` no se ha movido** (F-008 §2.3): comparar con el
`tiemod` anotado en el paso 1.

```powershell
Leer-Sigrid "SELECT ide, est, tiemod FROM dbo.con WHERE tip = ? AND cod = ?" @(708, $incidencia)
```

**Paso 9** — la traza local: `estado = 'cerrado'`, con sus dos códigos de
estado y su `confirmado_por`, y **sin el login** (R41, R43). Mismo bloque de
PostgreSQL del T23.2, cambiando la consulta:

```powershell
$env:SQL_TEMP   = "SELECT hash_parte, numero_incidencia, estado, estado_origen_sigrid, estado_destino_sigrid, dry_run_at_utc, cerrado_at_utc, confirmado_por, motivo, intentos FROM postventa.cierres WHERE hash_parte = %s"
$env:CLAVE_TEMP = $hash
```

La tabla **no tiene columna de login** a propósito; si apareciera un login en
`motivo`, es un defecto de R43.

### T25 · que el `tex` propio hace lo que se diseñó (R25)

Dos lecturas. La primera tiene que **encontrar** el cierre nuevo (seguimos
apareciendo en los informes de Posventa, que filtran por `Cerrar parte%`); la
segunda tiene que devolver **exactamente los cierres de este servicio** y
ninguno manual:

```powershell
Leer-Sigrid "SELECT COUNT(*) FROM dbo.log WHERE tab = ? AND cod = ? AND tex LIKE ?" @("con", $incidencia, "Cerrar parte%")
Leer-Sigrid "SELECT ide, cod, usu, fec, tex FROM dbo.log WHERE tab = ? AND tex = ? ORDER BY ide DESC" @("con", "Cerrar parte (postventa-incidencias)")
```

### T26 · que el guard de escritura acepta el batch tal cual

**Se comprueba dentro de T24, en el paso 4**: si `SqlWriteGuard` rechazara la
sugerencia de tabla `WITH (UPDLOCK, HOLDLOCK)`, el `commit` devolverá un `502`
con el motivo, y `Llamar-Cerrar` lo imprime. **No se improvisa otra vía**: se
anota el motivo, se marca la feature `blocked` y se para.

### T27 · reintento sobre lo ya cerrado (R18, R42)

Repetir T24 sobre **la misma** incidencia. Tiene que salir `ya_cerrada`, **sin
escribir nada** y sin pisar la traza local:

```powershell
Llamar-Cerrar @{ commit = $true; confirmado = $true } | ConvertTo-Json -Depth 6
(Leer-Sigrid "SELECT MAX(ide) FROM dbo.log" @())[0][0]
```

El segundo comando tiene que devolver **el mismo `ide`** que dejó T24: si ha
subido, se ha escrito una fila que no debía escribirse.

### Al terminar

Cerrar la ventana (comando de arriba), comprobar que imprime `false`, y marcar
T22–T27 en `specs/F-009-cierre-sigrid/tasks.md` **solo lo que se haya
ejecutado de verdad**.

---

## Cómo se mergeó F-005, y por qué importa para la próxima

Se mergeó **con squash** por indicación del reviewer. El árbol de la rama
estaba limpio, pero su historial no: el arreglo del FQDN del servidor
compartido cambió el fichero en `HEAD`, y los 24 commits anteriores seguían
conteniendo el valor. Con squash ese valor **no entró nunca en `dev`**.

Es la lección a repetir cuando una rama corrija un dato que no debió entrar:
el historial de git no suelta lo que entra, y el squash es la salida barata.

- **Con squash, el valor no entra nunca en `dev`.** Es lo que dictó el
  reviewer y lo que hay que hacer.
- Con un merge normal entraría. El reviewer valoró esa gravedad como **baja**
  y por eso no lo convirtió en bloqueo, pero la recomendación es clara.
- **No se reescribe** la historia de una rama de 31 commits: el coste y el
  riesgo superan al beneficio.

## Pendiente del humano (cola de decisiones)

1. ~~El commit en `azure-apps`~~ — **CERRADO el 2026-08-20: el humano no hace
   commits en `azure-apps`.** Es una decisión permanente, no una tarea
   pendiente: **no se vuelve a proponer**. Los dos ficheros
   (`postventa_incidencias.md` y la fila del `README.md`) quedan escritos en
   el árbol de ese repositorio y ahí se quedan. Consecuencia asumida: ese
   documento no tiene fecha comprobable ni historial.
2. ~~D6 de F-006~~ — **RESUELTA el 2026-08-20. F-006 ya NO está bloqueada.**
   La biblioteca, el app registration y los permisos **ya existen**, según el
   humano, y así lo confirmé en Azure: el registro `postventa-incidencias`
   está dado de alta y su service principal tiene consentimiento de
   administrador. **Su D3 sigue resuelta**: F-006 se cierra con la
   verificación de subida real diferida a F-010, lo que exigirá autorización
   expresa ante `CHECKPOINTS.md` C5. Ver «Lo que hay que saber de Graph»,
   abajo.
3. **P1 y P2 del reviewer de F-004** (propuestas de arnés, genéricas): afinar
   `CHECKPOINTS.md` C4 para las verificaciones manuales ya ejecutadas, y
   añadir a C5 el checkpoint de la deuda con dueño citado por identificador.
   Si se aceptan, viajan a `arnes-base` en el mismo trabajo. Texto literal en
   `progress/review_F-004.md`. **El reviewer de F-005 añadió una tercera**,
   sin aplicar, en la sección «Propuesta de mejora del protocolo» de
   `progress/review_F-005.md`.
4. **P4 · la campaña de mutación deja bytecode envenenado** (reviewer de
   F-007, 2026-08-20): con `--workers 1`, la mutación deja `__pycache__`
   alterado que **`git status` no enseña**, así que un árbol aparentemente
   limpio puede tener bytecode que no corresponde al fuente. Es genérica: si
   se acepta el arreglo, viaja a `arnes-base`.
5. **Campo `base` en `harness/features.json`** para que cobertura y mutación
   usen la base real de la rama. Aplazada; robustez para cuando se vuelvan a
   encadenar ramas.
6. **Decisión suelta**: si la regla de `docs/CONVENTIONS.md` sobre ReportLab
   frente a PyMuPDF sube a `arnes-base`. Recomendación del líder: dejarla
   aquí, porque solo sirve a proyectos que manipulen PDF.

## Estado del backlog

**No se duplica aquí.** `BACKLOG.md` se genera desde `harness/features.json` y
lo regenera `bash harness/init.sh`: está siempre al día, y esta sección no.
Copiar el estado a mano ya produjo un defecto —la review de F-007 lo cazó—, así
que la regla es mirar `BACKLOG.md` y no fiarse de ningún resumen escrito aquí.

Lo único que conviene tener a mano, porque no se lee del JSON: **F-010 ·
Despliegue subió de prioridad el 2026-08-20**, por delante de las dos features
de Sigrid, para que negocio pruebe el circuito desplegado sin tocar el ERP.
Además **F-010 desbloquea T18 de F-006**, la subida real a SharePoint.

## ⚠️ Los permisos de Graph son más amplios de lo necesario

Sigue vivo aunque F-006 esté cerrada. El service principal
`postventa-incidencias` tiene **tres** permisos de aplicación consentidos:
`Sites.Selected` (el que pedía la spec), **`Sites.ReadWrite.All`** y
**`Sites.FullControl.All`**. Los dos últimos alcanzan a **todos** los sitios de
SharePoint del inquilino y vuelven irrelevante al primero: nada impide
técnicamente que la aplicación escriba en el sitio de RRHH o de dirección.

**El humano decidió el 2026-08-20** cerrar F-006 con los permisos actuales y
recortarlos después, en **F-018 · Mínimo privilegio en Graph**, para no mezclar
un cambio de configuración del inquilino con una implementación. El riesgo
queda documentado en el `design.md` de F-006 citando a F-018. **La deuda tiene
dueño; no se pierde.**

**Su appId no se escribe en el repositorio**: se consulta con `az ad app list`.
Estuvo escrito aquí un rato y la review de F-006 lo cazó (H1).

**Dato reutilizable**: `partes` ya tiene cliente de SharePoint y proveedor de
token (`services/partes-persistencia/infrastructure/`), sobre **`httpx`**. De
ahí salió el patrón que usa F-006.

## Deuda declarada, con dueño

- **F-015 · control negativo de la firma** (heredado de F-004): la
  clasificación acertó sobre 22 firmas reales, pero **en la remesa no había ni
  un aspa ni una casilla vacía**, así que falta demostrar que no etiqueta
  `humana` lo que no lo es. Ya es criterio de aceptación de su ficha.
- **F-018 · mínimo privilegio en Graph** (nacida el 2026-08-20): recortar los
  permisos del app registration a solo `Sites.Selected`. Ver arriba.

## Observación abierta

**El SDK de Gemini avisa en cada llamada real**: «Direct use of automatic
function calling (AFC) in `Models.generate_content` is not recommended». No
rompe nada, pero sugiere que el schema se pasa de una forma que activa la
llamada automática de funciones. Merece una revisión de
`services/postventa-api/infrastructure/llm/gemini.py`. **No bloquea.**

## Apuntes para features futuras

- **F-014 · Reagrupar el parte de dos hojas.** La remesa de Mirasierra **no
  sirve** para verificarla: sus 22 partes dieron `numero_pagina` «1». Hará
  falta **otro escaneo**, pedido al humano antes de empezar.
- **F-015 · Evaluación del prompt de extracción.** Línea base medida sobre 22
  partes reales: impresos ~99 de confianza media, manuscritos 82-90
  (`dni_cliente` 89,3; `observaciones` 82,5). Sospecha a medir: la **regla 1
  de `config/prompts.yaml`** nombra la fecha de servicio como «casi siempre en
  blanco» y podría estar induciendo falsos negativos. Ojo: el test R4 clava la
  huella `2306ac1d07f1` del prompt, así que quien lo cambie actualiza la
  constante a conciencia y vuelve a medir.
- **F-016 · Interpretación automática de las observaciones manuscritas.**
  Dato de dimensionado: **2 de 22 partes (~9 %)** traen observaciones.

**Hallazgo de dominio que sigue vigente**: «cerrar parte» en Sigrid **exige
documento adjunto**. Está en `docs/ARCHITECTURE.md` y en `docs/referencia/`.

## La base de datos, ya creada

`postventa` existe en `psql-albaranes-rs9k2` desde el 2026-08-19, con su rol
propio `postventa_app`, su esquema `postventa`, seis tablas vacías y 13
índices. **Nada nuestro en `public`.** El DDL se demostró idempotente contra
el motor real, no solo contra un doble.

Somos el **cuarto inquilino** de ese servidor, junto a `albaranes`, `partes` y
`datamart-seg-anual`. Las reglas duras sobre él siguen vigentes: ningún DDL
fuera del esquema propio y nada a nivel de servidor.

**El `.env`** de `services/postventa-api/` ya tiene las variables `PG_*` con la
credencial real. No se versiona y ningún agente lo toca. Los campos de
`config/settings.py` van **en español** (`pg_base`, `pg_usuario`,
`pg_esquema`) y exponen su `validation_alias` **en inglés** (`PG_DB`,
`PG_USER`, `PG_SCHEMA`): eso es deliberado, y es lo que lee el `.env`.

## Los scripts de las verificaciones manuales

Viven **fuera del repositorio**, en el home del humano, porque PowerShell
parte los comandos largos al pegarlos:

- `f3_modelo.py`, `f3_humo.py`, `f3_real.py` — F-003.
- `f4_firma.py` — F-004.
- `f5_ddl_dryrun.py` — el dry-run del DDL de F-005: imprime las 14 sentencias
  sin abrir conexión.
- `f5_comprobar_base.py` — comprobación **de solo lectura** del catálogo de la
  base real: tablas, índices, nada en `public`, recuento de filas.
- `t18_sembrar_parte.py` — F-010, T18: siembra el **parte sintético**,
  comprueba su traza y **la borra** al terminar. Es lo que desatasca el
  `ForeignKeyViolation` del defecto 15 mientras F-019 no exista.
- `t18_consola.js` — el fragmento para la **consola del navegador en el
  front**, que es la vía que sí funciona desde el defecto 13. Su copia
  versionada está en `docs/DESPLIEGUE.md` §5 bis.
- `t18_logs.ps1` y `t18_diagnostico.ps1` — lectura de Application Insights y
  del **cuerpo** de los errores, que es lo que faltaba para leer el 500 mudo.

Ninguno imprime ni escribe valores extraídos de un parte real.

### ⚠️ Defecto 16 · el DSN se compone SIN contraseña, a propósito

Para quien repita esta verificación: `dsn_desde_ajustes` **no** mete la
contraseña en la cadena de conexión, y es **deliberado** —así no acaba en un
log—. Hay que pasarla **aparte** en `psycopg.connect`, exactamente como hace
`services/postventa-api/infrastructure/persistencia/fabrica.py`:

```
conexion = psycopg.connect(dsn, password=ajustes.pg_password)
```

Un script de verificación que use `dsn_desde_ajustes` y no lo sepa **muere con
`fe_sendauth: no password supplied`**, y el mensaje no dice nada de esto.

## Contexto del arnés

- **Arnés 1.5.2**, verificado contra el payload de `arnes-base`. La campaña de
  mutación conserva el análisis de supervivientes al repetirse, **pero no el
  de los timeouts**, que hay que copiar a mano al informe de implementación.
- **`harness/rutas_sensibles.json` no existe**, así que `CHECKPOINTS.md`
  C4 ter sale N/A. Su declaración completa es **F-015**.
- Los agentes del arnés están cargados: **se delega**, el líder orquesta.

## Cinco lecciones operativas vigentes

1. **Dos agentes a la vez en la misma rama se pisan en el índice de git.** Un
   `git add -A` de uno arrastró al commit el trabajo del otro. Si se
   paraleliza: cada agente en su worktree, o `git add` con rutas concretas.
2. **Los subagentes SÍ pueden trabajar en paralelo sin pisarse si cada uno va
   en su propio worktree** (`.claude/worktrees/`, ya ignorado).
3. **El humano trabaja en PowerShell.** No admite `&&`, y al pegar comandos
   multilínea con Python en `-c` los indenta y revientan con
   `IndentationError`. Para cualquier verificación manual: **un script y una
   línea corta para invocarlo**.
4. **Un subagente puede colgarse dejando el trabajo casi hecho.** Pasó tres
   veces con F-005, siempre al escribir el informe final. Antes de relanzar
   nada, **mirar `git log` y `git status`**: la respuesta suele ser un cierre
   de diez minutos, no rehacer la tarea. Y a un agente caído se le puede
   **reanudar con su contexto intacto** en vez de empezar de cero.
5. **Un informe se escribe incremental, no al final.** Es la contrapartida de
   la lección 4: lo que ya está en disco sobrevive a la caída.

---

## 2026-09-15 · Spec de F-028 escrita (spec-author)

Escrita `specs/F-028-rechazo-manual/` con sus tres ficheros: `requirements.md`
(45 requisitos EARS, 5 preguntas abiertas), `design.md` y `tasks.md` (25 tareas
en 9 bloques pequeños, porque los encargos al implementer se dan de uno en uno).
**No se ha tocado ni una línea de código.**

### Lo que la spec propone, en corto

- **Asunto 1 · rechazo manual.** No inventa mecanismo: reutiliza la revocación
  que F-026 ya modeló. Motivo nuevo `MotivoRevocacion.RETIRADA_HUMANA`, dos
  columnas más en `postventa.aprobaciones` (`revocada_por`, `revocada_nota`),
  endpoint propio `POST /api/rechazar` con cuerpo mínimo —`hash_parte`,
  `usuario_oid`, `confirmado: true`, `nota` opcional—, y botón en el detalle
  del parte. El front no necesita tocar `aprobacionVale`: en cuanto el bloque
  dice «revocado», el parte vuelve solo a su color y sale de la tanda.
- **Asunto 2 · espacios.** El arreglo va en `normalizar_codigo`
  (`domain/models/nombrado.py`): elimina los espacios que flanquean a un
  separador, y las dos conversiones pasan a componerse por **tramos**, con lo
  que quedan inversas exactas. `a_codigo_de_sigrid` gana además el caso
  `RS26.09-0149` (guion pegado), que hoy tampoco encontraba la reclamación.

### El riesgo de la huella: contestado, y la respuesta es que no hay riesgo

`huella_de_veredicto` normaliza con `aprobacion.py::_normalizar`, que es **otra
función** —recorta, colapsa y baja a minúsculas, sin tocar separadores— y
`aprobacion.py` **no importa nada de `nombrado.py`**. Además, lo que entra en
la huella son los valores **crudos** de la extracción. Conclusión medida:
**cambiar `normalizar_codigo` no cambia ni una huella**, y no revoca ninguna
aprobación vigente. El bloque 7 de `tasks.md` lo fija con tres controles
negativos, uno de ellos con las huellas escritas literales.

Queda declarado, eso sí, un **defecto latente de F-026 que esta spec NO
arregla**: hoy una relectura que solo cambie los espacios alrededor de la barra
**sí** revoca la aprobación («revocar por nada», contra su R32). Alinear las
dos normalizaciones lo arreglaría, pero cambiaría las huellas ya escritas y
revocaría las aprobaciones que ya hay en la base desde el despliegue. Va como
pregunta abierta **P5**.

### Lo que necesita decidir el humano antes de implementar

| # | Pregunta | Propuesta por defecto |
|---|---|---|
| P1 | ¿Rechazar un parte ya archivado y cerrado? | **No**, y la puerta se pone en el **cierre** (`cierres.estado` en `cerrado`/`ya_cerrada`), no en el archivo: archivado-sin-cerrar sí se puede rechazar, con aviso de que el PDF sigue en SharePoint |
| P2 | ¿Motivo en texto? | Texto libre **opcional**, 500 caracteres, en columna propia y nunca dentro del motivo cerrado |
| P3 | ¿Quién puede rechazar? | Cualquiera que pueda aprobar, con su `oid` registrado |
| P4 | **Nueva** · ¿histórico de decisiones? | **Sí**: tabla append-only `postventa.decisiones_aprobacion`. Sin ella el criterio «la traza conserva las dos decisiones en orden» **no se puede cumplir**: hoy volver a aprobar pone la revocación a `NULL` y borra el rechazo |
| P5 | **Nueva** · ¿alinear `_normalizar` con `normalizar_codigo`? | **No**, por lo dicho arriba |

P1, P2 y P4 **bloquean** el arranque del asunto 1 (cambian el diseño). P3 no
bloquea. El asunto 2 (bloques 6 y 7) se puede arrancar sin ninguna de las
cinco, y es el que desbloquea un cierre que hoy falla en real.

### Un aviso para el implementer que el humano debe conocer

El arreglo de los espacios cambia la expectativa de **un** test ya existente:
`test_f006_r8_los_espacios_interiores_se_colapsan_a_uno`. Va con su enmienda
fechada a R8 de F-006 (T19) y el implementer tiene obligación de decirlo en su
informe. Ningún otro test de F-006 ni de F-009 cambia.

---

## 2026-09-15 · F-028 REPLANTEADA: la spec anterior queda anulada y rehecha

**El bloque anterior de este fichero —«Spec de F-028 escrita»— describe una
feature que ya no es la que se va a hacer.** El humano replanteó F-028 ese
mismo día: no es «rechazar un parte aprobado», es **un modelo de estado
explícito del parte**. La ficha de `harness/features.json` está reescrita con
todo, la rama pasa a `feature/F-028-estado-del-parte` y la carpeta
`specs/F-028-rechazo-manual/` se ha **borrado** y sustituida por
`specs/F-028-estado-del-parte/`. Lo que sigue valiendo del bloque anterior: las
mediciones, el apartado de los espacios y la respuesta sobre la huella.

### Qué pide ahora, en sus palabras

*«los partes pueden estar pendientes, rechazados, aprobados o cerrados; lo que
quiero es poder cambiar el estado desde donde esté a aprobado o rechazado, y
que se guarde un histórico del estado».*

Nueve decisiones **ya tomadas** por él (D1–D9 en `requirements.md`): cuatro
estados; el apto **nace aprobado** y el histórico dice que lo decidió la
máquina; el no apto nace `pendiente`; una persona mueve a `aprobado` o
`rechazado` desde los otros tres; `cerrado` es **terminal** y la web lo explica;
motivo **obligatorio** al rechazar y opcional al aprobar; puede cambiarlo
cualquiera que entre, con su `oid` opaco; histórico **append-only**; y las dos
normalizaciones **no se alinean**. **No hay preguntas abiertas.**

### La decisión de diseño, que es la que el humano debe mirar

**El estado se DERIVA, no se guarda.** No hay columna `estado` en ninguna
tabla. Sale de una sola función de dominio puro sobre tres hechos que ya tienen
dueño: el veredicto (`validaciones`), la última decisión humana (el histórico
nuevo) y la traza de cierre (`cierres`). El argumento decisivo: `cerrado`
**pertenece al ERP**, y guardar una copia nuestra es la forma de acabar diciendo
que un parte está cerrado cuando no lo está. La comparación completa, con lo que
cuesta cada opción, está en `design.md` §3.

Consecuencias que conviene que vea antes de aprobar:

1. **Se retira el atajo del parte apto** en las tres puertas del backend. Hoy un
   parte verde no consulta nada antes de archivar («22 consultas por paso» dice
   su propia docstring), y **mientras eso siga así, rechazar un parte verde es
   un botón que no hace nada**. Coste declarado: 66 consultas por tanda de 22
   partes contra el PostgreSQL compartido.
2. **`POST /api/aprobar` se retira** y lo sustituye `POST /api/estado`. Dos
   endpoints que escriben la misma decisión divergen. Es la parte que más código
   de F-026 toca, y F-026 se cerró ayer.
3. **`postventa.aprobaciones` se congela y se siembra**: no se borra —tiene la
   aprobación real del despliegue— y sus filas vigentes pasan al histórico con
   un `INSERT … SELECT … WHERE NOT EXISTS` idempotente dentro del DDL.
4. **La aprobación puede revivir**: si el veredicto cambia y luego vuelve a ser
   el que se aprobó, la aprobación vuelve a contar. Es coherente con F-026 R32
   —se aprobó *ese* veredicto— y sale gratis al derivar. Declarado en
   `design.md` §11.3 por si prefiere lo contrario.

### Lo que no cambia respecto a la versión anterior

El asunto 2 (los espacios de los códigos) va tal cual: arreglo en
`normalizar_codigo`, las dos conversiones por **tramos**, tabla de
equivalencias, y **un solo test existente cambia de expectativa**
(`test_f006_r8_los_espacios_interiores_se_colapsan_a_uno`), con su enmienda
fechada a R8 de F-006. Y la respuesta sobre la huella sigue siendo que **no hay
riesgo**: `huella_de_veredicto` normaliza con otra función y el módulo no
importa `nombrado`; el bloque 8 de `tasks.md` lo fija con tres controles
negativos.

### Cómo queda la spec

`specs/F-028-estado-del-parte/` con `requirements.md` (59 requisitos EARS y las
nueve decisiones listadas para que nadie las reabra), `design.md` y `tasks.md`
(28 tareas en 11 bloques pequeños, uno por encargo). **Ni una línea de código
tocada.**

---

## F-028 · bloques 0 y 1 hechos (2026-09-15, implementer)

Rama `feature/F-028-estado-del-parte`, 5 commits locales sobre `ed46181`,
arnés en verde. **T1, T2, T3 y T4 cerradas**; el bloque 2 (persistencia, T5–T7)
es el siguiente encargo.

Lo entregado es **dominio puro**: `domain/models/estado.py` con los cuatro
estados, `DecisionEstado`, `SituacionParte` y la derivación
`estado_del_parte`; dos errores nuevos en `errores.py`; y el bloque 0, la red
de seguridad de las tres puertas, que salió **verde antes de tocar nada**
—ninguna puerta está floja hoy—.

Ni una línea fuera de `domain/`: `application/`, `infrastructure/`,
`interface_adapters/` y el front siguen exactamente como los dejó F-026.

Cobertura de líneas cambiadas 100,0 % (59/59); mutación 11/11 muertos, 0
supervivientes (los 2 de la primera campaña eran huecos reales y se cerraron
con un test cada uno). **Sin desviaciones respecto a la spec.**

Detalle completo, trazas de la fase RED y evidencias: `progress/impl_F-028.md`.

---

## F-028 · bloque 3 hecho (2026-09-15, implementer)

Rama `feature/F-028-estado-del-parte`, **2 commits locales** sobre `7cab1cb`
(`4c0934a` T8, `117421e` T9), arnés en verde. **T8 y T9 cerradas**; el bloque 4
—las tres puertas, T10 y T11— es el siguiente encargo, y es el primero que
**afloja** algo que hoy funciona.

Lo entregado es la **regla de constancia** de `design.md` §4: si el estado
derivado no es el de la última fila, se añade una fila. `paso_persistencia` la
aplica tras guardar el veredicto y `paso_cierre` tras el cierre. La regla vive
en `application/pipelines/constancia.py` —fichero nuevo, y la **única
desviación** de la spec, que no lo listaba— por lo mismo que `confianza.py` en
F-004: dos copias divergen, y en una campaña de mutación cada copia se cuenta
aparte.

**Las tres puertas no se han tocado** y `tests/test_f028_puertas.py` sigue en
verde sin editarlo (16 pasados). Tampoco se ha retirado nada de F-026: eso es
T15.

**El caso que hay que conocer**: si la base falla al apuntar la fila
`→ cerrado`, el error **se traga**. La incidencia ya está cerrada en el ERP de
producción y su traza —de donde se deriva el estado— ya está guardada; dejarlo
salir convertiría un cierre que ocurrió en un 503 «vuelve a intentarlo». La
fila la recupera el siguiente reproceso.

Cobertura de líneas cambiadas 100,0 % (158/158). Mutación: 18/18 muertos, 0
supervivientes, **pero ni un mutante del código de este bloque** —la
herramienta no muta comparaciones de identidad y aquí no hay otra cosa—, así
que se mutaron **a mano los nueve puntos** del bloque: **9 de 9 muertos**.
Queda anotado para el líder que `harness/mutacion.py` debería avisar de los
ficheros en alcance que no producen ningún mutante (propagable a `arnes-base`).

Detalle completo, trazas de la fase RED, los nueve mutantes a mano y las
decisiones: `progress/impl_F-028.md` §19 a §26.

---

## F-028 · bloque 4 hecho (2026-09-15, implementer)

Rama `feature/F-028-estado-del-parte`, **2 commits locales** sobre `2393fa2`
(`4130495` T10, `51fbe77` T11), arnés en verde. **T10 y T11 cerradas**; el
bloque 5 —el borde HTTP, T12 a T15— es el siguiente encargo.

**Lo que este bloque hace posible, que era medio encargo de la feature: un
parte apto que una persona rechaza ya no se archiva, ni se adjunta, ni cierra
su incidencia.** Hasta `51fbe77` eso era imposible por construcción —la puerta
devolvía «pasa» en cuanto el veredicto era apto, sin consultar nada—, y la
traza del test en rojo que lo demuestra («DID NOT RAISE ParteNoApto», tres
veces, una por puerta) está pegada en el informe.

Las tres puertas exigen ahora `estado_del_parte(...) is EstadoParte.APROBADO`
con la situación leída **del repositorio y nunca del cuerpo**, y **se retira el
atajo del apto**: todos los partes pagan una consulta por paso. El coste está
declarado en `design.md` §6 (66 consultas por tanda de 22) y **se añade una
verificación MANUAL** para medirlo en la primera tanda real contra el
PostgreSQL compartido.

La puerta vive en `application/pipelines/puerta_de_estado.py` —fichero nuevo, y
la **única desviación** de la spec, que listaba los tres pasos— por lo mismo
que `constancia.py` en el bloque 3: es la única decisión que separa un parte
sin revisar de un cierre en el ERP, y tres copias son tres sitios donde puede
aflojarse.

**`tests/test_f028_puertas.py` pasa de 16 a 48 casos y los 16 de T1 siguen
intactos** (el diff solo borra imports y dos firmas de ayudante). Siete tests
de antes cambian, todos justificados uno a uno en el informe: **cinco
retirados de F-026** —su mecanismo desaparece y su sustituto de F-028 está
escrito y verde, incluido el que fijaba el atajo del apto—, uno de F-028 que
ahora falla antes y mejor, y el control de campos del contexto de F-003.

**Para el bloque 5**: el único sitio de producción que todavía lee
`consultar_aprobacion` es `interface_adapters/api/parte.py:131`, que es justo
lo que T14 sustituye. Y quedan **dos casos inertes** en
`tests/test_f026_puertas.py` que T15 debería retirar con `Aprobacion`.

Cobertura de líneas cambiadas 100,0 % (183/183). Mutación: 19/19 muertos en la
campaña automática —que **solo genera un mutante de este bloque**, porque la
herramienta no muta comparaciones de identidad— más **13 mutados a mano, 13
muertos**, entre ellos los tres que reabren la puerta al `rechazado`, al
`cerrado` y al que no consulta el almacén.

Detalle completo, trazas de la fase RED, los tests cambiados y las decisiones:
`progress/impl_F-028.md` §27 a §35.

---

## 2026-09-16 · Spec de F-030 escrita (spec-author)

`specs/F-030-veredicto-persistido/` con sus tres ficheros. **No se ha tocado ni
una línea de código**, ni de `services/`, ni de `sql/`, ni de `infra/`. Ninguna
llamada a SharePoint, a Sigrid ni a la base de datos.

### El diagnóstico, confirmado con ficheros y líneas

`POST /api/estado` apunta la huella del veredicto completo
(`interface_adapters/api/estado.py:162,198`). Los tres endpoints del circuito no
reciben la extracción y fabrican un `ResultadoValidacion` de pega —`motivos=()`,
`clasificacion_firma=HUMANA` fija, `observaciones=None`, y por omisión del
dataclass `codigo_obra=""` y `numero_incidencia=""`—: `archivar.py:190-198`,
`adjuntar.py:244-249`, `cerrar.py:212-217`. La puerta recomputa la huella sobre
ese objeto (`puerta_de_estado.py:112` → `domain/models/estado.py:325-328,355-357`)
y no coincide.

**Medido hoy, y confirma la medición del humano**: la huella del stub **no
depende del parte**, solo del destino que venga en el cuerpo. Solo hay **tres
huellas posibles** en todo el sistema — `archivo_y_cierre` → `371a85e5…`,
`cola_validacion_humana` → `9d8596a0…`, `revision_manual` → `e647e345…`. La
segunda es exactamente la que midió el humano sobre RS26.09/0178.

**El contrato ya llevaba la deuda anotada**: `archivar.py:23-29` dice literal
*«Leerlo de la base sería más fuerte, pero exige un método nuevo en
`RepositorioPartesPort`, que es de F-005, y F-006 no cambia specs ajenas»*.

### Lo que la spec resuelve, y que el humano preguntará

1. **No hace falta ninguna columna nueva.** Los seis campos de la cadena
   canónica están persistidos: tres en `postventa.validaciones` (destino,
   motivos, clasificación) y tres en `postventa.partes` (observaciones, código
   de obra, número de incidencia). **[MEDIDO]** — la huella del objeto original
   y la del recompuesto desde columnas coinciden, incluidos los casos borde
   (`None` frente a `"   "`, motivos desordenados, aviso recortado a 240).
2. **Sin viaje nuevo a la base compartida.** La lectura del veredicto sustituye
   a la sentencia del estado de cierre dentro de `consultar_situacion`: una sola
   consulta anclada en `partes` con dos `LEFT JOIN`. Siguen siendo **dos
   sentencias por llamada**, como hoy. Un `consultar_validacion` aparte habrían
   sido tres viajes más por parte, seis en total: descartado y por escrito.
3. **La aprobación de RS26.09/0178 REVALIDA SOLA.** No hay que volver a decidir
   nada y no hay migración: la huella no cambia, y la que se apuntó salió del
   veredicto que esa misma llamada acababa de guardar. En cuanto se despliegue,
   el parte `b7e9b037` se archiva. Es la verificación manual **V1**, y **escribe
   en SharePoint: exige autorización expresa del humano para esa incidencia**.
4. **El defecto tiene una segunda cara, de seguridad, que la spec cierra de
   paso**: hoy un cuerpo que diga `veredicto=apto` y `destino=archivo_y_cierre`
   pasa las tres puertas **aunque la validación guardada mandara el parte a
   revisión manual**. Lo único que lo impide es que el front mande la verdad.

### Decisiones abiertas que necesita validar el humano

- **Aprobar la spec** (PARADA 1) antes de que el implementer toque nada.
- **§10.7 · riesgo declarado y fuera de alcance**: `/api/archivar` sigue
  nombrando la carpeta y el fichero con el `codigo_obra` y el
  `numero_incidencia` **del cuerpo**, no con los guardados. Como esos dos campos
  entran en la huella, la puerta aprueba unos y el PDF se nombra con otros. Hoy
  no pasa porque el front manda lo que leyó. **¿Se da de alta como feature
  propia?**
- **§10.2 · endurecimiento posterior**: guardar la huella en
  `postventa.validaciones` haría imposible por construcción la deriva de la
  recomposición y sacaría el texto manuscrito del circuito. Se descarta **para
  hoy** porque dejaría a `NULL` las filas ya escritas —y con ellas la aprobación
  de RS26.09/0178— hasta revalidar. **¿Se da de alta para más adelante?**
- **El contrato HTTP se conserva** (D6): `veredicto` y `destino` se siguen
  exigiendo y validando en los tres endpoints, y dejan de decidir. Quitarlos
  obligaría a tocar el front en la misma sesión que arregla una regresión de
  producción. **¿Conforme?**

### Aviso al implementer

Varios tests de `/api/archivar`, `/api/adjuntar` y `/api/cerrar` **se pondrán
rojos**: pasaban la puerta gracias al `veredicto=apto` del cuerpo. Es el efecto
buscado. Se arreglan preparando el veredicto en el doble, **nunca relajando la
puerta**. Y ni un aserto de `test_f028_puertas.py` puede cambiar: solo sus dos
ayudantes.
