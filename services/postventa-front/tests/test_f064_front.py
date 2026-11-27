# services/postventa-front/tests/test_f064_front.py
"""F-064 · Bloque B2 · el panel de Sigrid de `bandeja.html`, como texto.

`specs/F-064-bandeja-con-sigrid/` (requirements R50–R67; design §1–§3; tasks
T3). Lo que se ve leyendo los ficheros, con el mismo `html.parser` de
`test_f035_portal.py`:

- **R63**: `js/sigrid_bandeja.js` se carga detrás de `js/volcado.js`; el panel
  (`section#sigrid`) va dentro del único `x-data`, en `<main>`, entre el
  resumen de la obra y el panel de volcado, sin `x-data` propio.
- **R53–R57, R60**: el selector de las tres vistas, «Ya en Sigrid» con sus
  filtros y «Conflictos», y la ficha con su aviso de datos personales.
- **R66**: ningún `x-html` en la página.
- **R62, R65**: `js/sigrid_bandeja.js` entra en las guardas de F-038/F-040: ni
  consola ni almacenamiento ni URL, ninguna ruta propia, ni la normalización;
  solo `api.revisionSigrid`; lo del panel que sale a la red, solo desde un
  `@click`.

El comportamiento (qué se lee y cuándo, el segundo clic, la marca de R59, cada
expresión evaluada), con el componente de verdad, en
`tests_js/sigrid_bandeja.test.js`.

Todo sin red, sin BBDD y sin IA; ningún dato real (R67).
"""

from __future__ import annotations

import re

import pytest
from test_f007_estaticos import _sin_comentarios
from test_f035_paginas import _seccion_md, palabras_que_faltan
from test_f035_portal import RAIZ_FRONT, leer_html_texto
from test_f036_front import datos_reales, problemas_de_carga

BANDEJA = RAIZ_FRONT / "bandeja.html"
SIGRID_JS = RAIZ_FRONT / "js" / "sigrid_bandeja.js"
REVISION_JS = RAIZ_FRONT / "js" / "revision.js"

#: Los scripts propios de la página, en orden de dependencia: el panel de Sigrid, detrás del de volcado.
SCRIPTS_CON_LOS_DOS_PANELES = [
    "js/config.js",
    "js/traza.js",
    "js/api.js",
    "js/revision.js",
    "js/volcado.js",
    "js/sigrid_bandeja.js",
]

#: Las tres vistas del selector (R53) y el id de lo que pinta cada una.
VISTAS = {"bandeja": "bandeja-lista", "sigrid": "sigrid-reclamaciones", "conflictos": "sigrid-conflictos"}

#: Los filtros de «Ya en Sigrid» (R55): las claves de `filtrosVacios()`.
FILTROS = (
    "estados",
    "fechaDesde",
    "fechaHasta",
    "unidad",
    "oficio",
    "tipo",
    "persona",
    "telefono",
    "correo",
    "texto",
    "soloVolcadas",
    "soloConHallazgo",
)

AVISO_DE_DATOS_PERSONALES = "Datos personales: no los copies fuera de Sigrid"

#: Lo que el HTML no llama nunca: la maquinaria del panel y la función de `js/api.js`.
_LLAMADAS_INTERNAS = ("sigridAlCargar", "sigridLeer", "sigridAntesDeAprobar", "leerSigrid", "revisionSigrid", "conPanel")
_LLAMADA_INTERNA = re.compile(r"(?<![\w.$])(" + "|".join(_LLAMADAS_INTERNAS) + r")\s*\(")
#: Lo único del panel que sale a la red: «Volver a mirar Sigrid».
_LLAMADA_A_LA_RED = re.compile(r"(?<![\w.$])sigridReleer\s*\(")
_ATRIBUTO_CON_VALOR = re.compile(r"""([@:\w.-]+)\s*=\s*"([^"]*)\"""")


def _bandeja() -> str:
    return BANDEJA.read_text(encoding="utf-8")


def _sigrid_js() -> str:
    return SIGRID_JS.read_text(encoding="utf-8")


def _sin_comentarios_html(html: str) -> str:
    return re.sub(r"<!--.*?-->", " ", html, flags=re.DOTALL)


def _por_id(doc, ident: str):
    encontrados = [e for e in doc.elementos() if e.atributos.get("id") == ident]
    assert len(encontrados) == 1, f"{len(encontrados)} elementos con id={ident}; tiene que haber uno"
    return encontrados[0]


def _metodo_del_clic(elemento) -> str | None:
    clic = next((v for a, v in elemento.atributos.items() if a.split(".")[0] == "@click"), "")
    llamada = re.match(r"\s*(\w+)\s*\(", clic)
    return llamada.group(1) if llamada else None


# --- Cabecera de ruta y datos ficticios -------------------------------------------------------


def test_f064_la_primera_linea_de_sigrid_bandeja_js_es_su_ruta():
    assert _sigrid_js().splitlines()[0] == "// services/postventa-front/js/sigrid_bandeja.js"


def test_f064_r67_sin_datos_reales_en_el_modulo_ni_en_la_pagina():
    assert datos_reales(_sigrid_js()) == []
    assert datos_reales(_bandeja()) == []


def test_f064_r67_este_fichero_solo_trae_correos_del_dominio_reservado():
    texto = (RAIZ_FRONT / "tests" / "test_f064_front.py").read_text(encoding="utf-8")
    correos = re.findall(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+", texto)

    assert all(c.lower().endswith("@ejemplo.invalid") for c in correos), correos


# --- R63 · La carga y el sitio del panel --------------------------------------------------------


def test_f064_r63_carga_js_sigrid_bandeja_detras_de_js_volcado():
    assert problemas_de_carga(_bandeja(), SCRIPTS_CON_LOS_DOS_PANELES, "appRevision()") == []


def test_f064_r63_control_el_modulo_antes_del_volcado_salta():
    real = _bandeja()
    viejo = '<script src="js/volcado.js"></script>\n  <script src="js/sigrid_bandeja.js"></script>'
    assert real.count(viejo) == 1, "el control no encuentra los dos scripts seguidos"
    copia = real.replace(viejo, '<script src="js/sigrid_bandeja.js"></script>\n  <script src="js/volcado.js"></script>')

    assert problemas_de_carga(copia, SCRIPTS_CON_LOS_DOS_PANELES, "appRevision()") != []


def problemas_del_sitio(html: str) -> list[str]:
    """`section#sigrid`: en `<main>`, dentro del único x-data, sin x-data propio, entre el resumen y el volcado."""
    doc = leer_html_texto(html)
    paneles = [e for e in doc.elementos() if e.atributos.get("id") == "sigrid"]
    if len(paneles) != 1:
        return [f"{len(paneles)} elementos con id=sigrid; tiene que haber uno"]
    panel = paneles[0]
    problemas = []
    if panel.nombre != "section" or "rs-panel" not in panel.atributos.get("class", "").split():
        problemas.append('el panel es una <section class="rs-panel">')
    if "x-data" in panel.atributos or any("x-data" in e.atributos for e in panel.elementos()):
        problemas.append("el panel no lleva un x-data propio (R70 de F-035)")
    componentes = [e for e in doc.elementos() if "x-data" in e.atributos]
    if [e.atributos["x-data"] for e in componentes] != ["appRevision()"]:
        problemas.append("la página lleva un único x-data, appRevision()")
    elif not panel.dentro_de(componentes[0]):
        problemas.append("el panel no está dentro del x-data de appRevision()")
    principal = next((e for e in panel.ancestros() if e.nombre == "main"), None)
    if principal is None:
        return [*problemas, "el panel no está en <main>"]
    hijos = [e for e in principal.elementos() if e.padre is principal]
    propio = next((h for h in hijos if h is panel or panel.dentro_de(h)), None)
    resumen = next((h for h in hijos if h.atributos.get("x-if") == "resumen"), None)
    volcado = next((h for h in hijos if h.atributos.get("id") == "volcado"), None)
    if propio is None or resumen is None or volcado is None:
        problemas.append("no se encuentran el resumen, el panel de Sigrid y el de volcado en <main>")
    elif not hijos.index(resumen) < hijos.index(propio) < hijos.index(volcado):
        problemas.append("el panel de Sigrid va entre el resumen de la obra y el panel de volcado (design.md §2)")
    return problemas


def test_f064_r63_el_panel_dentro_del_unico_x_data_entre_el_resumen_y_el_volcado():
    problemas = problemas_del_sitio(_bandeja())

    assert problemas == [], "\n".join(problemas)


def test_f064_r63_control_el_panel_debajo_del_volcado_salta():
    real = _bandeja()
    doc = leer_html_texto(real)
    assert _por_id(doc, "sigrid") is not None
    inicio = real.index("<!-- F-064 · El panel de Sigrid")
    fin = real.index("<!-- FIN F-064 · El panel de Sigrid -->") + len("<!-- FIN F-064 · El panel de Sigrid -->")
    trozo = real[inicio:fin]
    copia = real.replace(trozo, "", 1).replace("<!-- ── La lista (R4)", trozo + "\n      <!-- ── La lista (R4)", 1)

    assert any("entre el resumen" in p for p in problemas_del_sitio(copia))


# --- R53–R57, R60 · El selector, las vistas, los filtros y la ficha -----------------------------


def test_f064_r53_el_selector_ofrece_las_tres_vistas():
    doc = leer_html_texto(_bandeja())
    selector = [e for e in doc.elementos() if e.nombre == "button" and _metodo_del_clic(e) == "sigridVer"]
    vistas = sorted(re.search(r"sigridVer\('(\w+)'\)", e.atributos["@click"]).group(1) for e in selector)

    assert vistas == sorted(VISTAS), vistas


def test_f064_r53_cada_vista_pinta_lo_suyo_y_la_lista_de_f038_es_la_de_bandeja():
    doc = leer_html_texto(_bandeja())
    lista = _por_id(doc, VISTAS["bandeja"])
    assert "sigrid.vista === 'bandeja'" in lista.atributos.get("x-show", "")
    for vista in ("sigrid", "conflictos"):
        elemento = _por_id(doc, VISTAS[vista])
        condiciones = " ".join(n.atributos.get("x-if", "") + " " + n.atributos.get("x-show", "") for n in [elemento, *elemento.ancestros()])
        assert f"sigrid.vista === '{vista}'" in condiciones, vista


def test_f064_r55_ya_en_sigrid_tiene_cada_filtro_y_quitar_filtros():
    doc = leer_html_texto(_bandeja())
    vista = _por_id(doc, VISTAS["sigrid"])
    modelos = {e.atributos.get("x-model", "") for e in vista.elementos() if e.nombre in ("input", "select")}

    for filtro in FILTROS:
        assert f"sigrid.filtros.{filtro}" in modelos, f"falta el filtro {filtro}"
    assert any(_metodo_del_clic(e) == "sigridQuitarFiltros" for e in vista.elementos() if e.nombre == "button")
    assert any(e.atributos.get("x-text") == "sigridNDeM()" for e in vista.elementos()), "el recuento «N de M»"
    assert any(_metodo_del_clic(e) == "sigridVerMas" for e in vista.elementos() if e.nombre == "button"), "«Ver más»"


def test_f064_r57_conflictos_con_su_filtro_por_severidad():
    doc = leer_html_texto(_bandeja())
    vista = _por_id(doc, VISTAS["conflictos"])
    severidades = sorted(
        re.search(r"sigridSeveridad\('(\w+)'\)", e.atributos["@click"]).group(1)
        for e in vista.elementos()
        if e.nombre == "button" and _metodo_del_clic(e) == "sigridSeveridad"
    )

    assert severidades == ["aviso", "conflicto", "todos"]
    assert any(_metodo_del_clic(e) == "sigridIrA" for e in vista.elementos() if e.nombre == "button"), "«Ir a la incidencia»"


@pytest.mark.parametrize("vista", ["sigrid", "conflictos"])
def test_f064_r60_la_ficha_se_despliega_con_su_aviso_en_cada_vista(vista):
    doc = leer_html_texto(_bandeja())
    elemento = _por_id(doc, VISTAS[vista])
    botones = [e for e in elemento.elementos() if e.nombre == "button" and _metodo_del_clic(e) == "sigridAbrirFicha"]
    campos = [e for e in elemento.elementos() if "x-for" in e.atributos and "sigridCamposFicha(" in e.atributos["x-for"]]

    assert botones, "el botón de la ficha"
    assert campos, "los campos salen de sigridCamposFicha (camposDeFicha, R60)"
    assert AVISO_DE_DATOS_PERSONALES in " ".join(e.texto() for e in elemento.elementos())


# --- R66 · Todo como texto ----------------------------------------------------------------------


def x_html_en(html: str) -> list[str]:
    return [f"<{e.nombre}>" for e in leer_html_texto(html).elementos() if any(a == "x-html" or a.startswith("x-html.") for a in e.atributos)]


def test_f064_r66_ningun_x_html_en_la_pagina():
    assert x_html_en(_bandeja()) == []
    assert "innerHTML" not in _sin_comentarios(_sigrid_js()) and "outerHTML" not in _sin_comentarios(_sigrid_js())


def test_f064_r66_control_un_x_html_salta():
    copia = _bandeja().replace('x-text="sigridNDeM()"', 'x-html="sigridNDeM()"', 1)
    assert copia != _bandeja()

    assert x_html_en(copia) != []


# --- R62, R65 · js/sigrid_bandeja.js dentro de las guardas de F-038/F-040 ------------------------


def test_f064_r62_ni_consola_ni_almacenamiento_ni_url():
    codigo = _sin_comentarios(_sigrid_js())

    for prohibido in ("console.", "localStorage", "sessionStorage", "indexedDB", "document.cookie", "location", "history.", "URLSearchParams"):
        assert prohibido not in codigo, f"js/sigrid_bandeja.js usa {prohibido}"


def test_f064_r65_el_modulo_no_habla_con_nadie_por_su_cuenta():
    codigo = _sin_comentarios(_sigrid_js())

    for prohibido in ("/api/", "/.auth/", "fetch(", "XMLHttpRequest", "sendBeacon", "sharepoint", "WebSocket"):
        assert prohibido.lower() not in codigo.lower(), f"js/sigrid_bandeja.js nombra {prohibido}"
    assert "revision/normalizar" not in _sigrid_js(), "R65: nada de la normalización"


def test_f064_r64_r65_solo_usa_revision_sigrid_de_js_api():
    usadas = set(re.findall(r"\bapi\.(\w+)\s*\(", _sin_comentarios(_sigrid_js())))

    assert usadas == {"revisionSigrid"}


def llamadas_de_sigrid_fuera_de_un_clic(html: str) -> list[str]:
    """Lo interno del panel nombrado en el HTML, o «Volver a mirar Sigrid» fuera de un `@click`. Vacío = correcto."""
    limpio = re.sub(r"<script(?![^>]*\bsrc=)[^>]*>.*?</script>", " ", _sin_comentarios_html(html), flags=re.DOTALL)
    fuera: list[str] = []
    en_clics = 0
    for nombre, valor in _ATRIBUTO_CON_VALOR.findall(limpio):
        if _LLAMADA_INTERNA.search(valor):
            fuera.append(f'{nombre}="{valor}"')
            continue
        veces = len(_LLAMADA_A_LA_RED.findall(valor))
        if not veces:
            continue
        if nombre.split(".")[0] == "@click":
            en_clics += veces
        else:
            fuera.append(f'{nombre}="{valor}"')
    sueltos = len(_LLAMADA_A_LA_RED.findall(limpio)) - en_clics - sum(len(_LLAMADA_A_LA_RED.findall(f)) for f in fuera)
    if sueltos:
        fuera.append(f"{sueltos} llamadas a sigridReleer fuera de cualquier atributo")
    if _LLAMADA_INTERNA.search(re.sub(_ATRIBUTO_CON_VALOR, " ", limpio)):
        fuera.append("lo interno del panel, nombrado fuera de un atributo")
    return fuera


def test_f064_r52_r65_volver_a_mirar_sigrid_solo_desde_un_clic_y_nada_interno_en_el_html():
    assert llamadas_de_sigrid_fuera_de_un_clic(_bandeja()) == []


@pytest.mark.parametrize(
    ("viejo", "nuevo"),
    [
        ('x-init="iniciar()"', 'x-init="iniciar(); sigridReleer()"'),
        ('@click="sigridReleer()"', '@click="revisionSigrid(obra)"'),
        ("</main>", '<span x-effect="sigridAlCargar(obra)"></span></main>'),
    ],
    ids=["releer-al-iniciar", "la-api-desde-el-html", "cargar-en-un-efecto"],
)
def test_f064_r52_control_una_lectura_fuera_de_un_clic_salta(viejo, nuevo):
    real = _bandeja()
    assert real.count(viejo) == 1, f"el control ya no encuentra una sola vez: {viejo!r}"

    assert llamadas_de_sigrid_fuera_de_un_clic(real.replace(viejo, nuevo)) != []


def test_f064_r63_el_html_no_lee_la_respuesta_cruda():
    """El panel de Sigrid pinta lo presentado por el módulo, nunca las claves crudas de F-065 R20–R22.

    Se miran las expresiones del panel (las de dentro de sus tres secciones y las
    que nombran `sigrid…` en las tarjetas); el panel de volcado de F-040 tiene
    sus propias claves presentadas (`fila.sigrid_cods`), que no son de aquí.
    """
    doc = leer_html_texto(_bandeja())
    ids = {"sigrid", VISTAS["sigrid"], VISTAS["conflictos"]}
    del_panel = re.compile(r"(?<![\w.$])sigrid(?:\.|[A-Z])")
    expresiones = [
        valor
        for e in doc.elementos()
        for valor in e.atributos.values()
        if e.atributos.get("id") in ids or any(a.atributos.get("id") in ids for a in e.ancestros()) or del_panel.search(valor)
    ]
    assert len(expresiones) > 20, "¿se han encontrado las expresiones del panel?"
    for crudo in ("leido_at_utc", "incidencias_con_conflicto", "sigrid_cods", "coincidencias_total", "por_estado", "hallazgos"):
        assert not [x for x in expresiones if crudo in x], f"el panel de Sigrid lee {crudo} de la respuesta"


def test_f064_r58_aprobar_sigue_siendo_uno_y_su_texto_sale_del_panel():
    doc = leer_html_texto(_bandeja())
    aprobar = [e for e in doc.elementos() if _metodo_del_clic(e) == "aprobar"]

    assert len(aprobar) == 1, "un solo botón de aprobar: el de F-038"
    assert "sigridTextoAprobar(fila.incidencia_id)" in aprobar[0].atributos.get("x-text", "")
    assert "cuerpoDeAccion" not in _sin_comentarios_html(_bandeja())


def test_f064_r50_los_dos_enganches_de_revision_js_sin_nombrar_la_ruta():
    codigo = _sin_comentarios(REVISION_JS.read_text(encoding="utf-8"))

    assert "revisionSigrid" not in codigo, "revision.js no llama a la ruta (F-040 R56)"
    assert codigo.count("this.sigridAlCargar(") == 1
    assert codigo.count("this.sigridAntesDeAprobar(") == 1
    cargar = re.search(r"async cargar\(\) \{(.*?)\n      \},", codigo, flags=re.DOTALL)
    assert cargar, "no se encuentra cargar()"
    cuerpo = cargar.group(1)
    assert cuerpo.index("this.sigridAlCargar(") < cuerpo.index("await api.revision("), "antes de esperar a la bandeja (R50)"
    assert "await this.sigridAlCargar(" not in cuerpo, "sin await (R50)"


# --- R68 · La documentación: README, arquitectura, INTEGRACION.md y su copia de azure-apps (T5) -----------

README = RAIZ_FRONT / "README.md"
ARCHITECTURE = RAIZ_FRONT.parents[1] / "docs" / "ARCHITECTURE.md"
INTEGRACION = RAIZ_FRONT.parents[1] / "docs" / "INTEGRACION.md"
#: El repositorio del ecosistema, hermano de este (o del worktree): se salta si no está en la máquina.
COPIA_AZURE_APPS = RAIZ_FRONT.parents[2] / "azure-apps" / "postventa_incidencias.md"

TITULO_README = "Las reclamaciones de Sigrid en la bandeja (F-064)"
TITULO_ARQUITECTURA = "### El panel de Sigrid (F-064)"

#: Lo que cuenta el README del front (R68: el panel, los filtros, la ficha y dónde no van los datos personales).
PALABRAS_DEL_README = (
    "bandeja.html",
    "js/sigrid_bandeja.js",
    "SigridBandeja.conPanel",
    "GET /api/revision/sigrid",
    "revisionSigrid",
    "sin reintento",
    "Volver a mirar Sigrid",
    "Ya en Sigrid",
    "Conflictos",
    "Quitar filtros",
    "teléfono",
    "Aprobar a pesar del conflicto",
    "Los conflictos pueden haber cambiado",
    "Registrar",
    "ficha",
    AVISO_DE_DATOS_PERSONALES,
    "consola",
    "almacenamiento",
    "URL",
    "innerHTML",
    "volcado",
)

#: Lo que cuenta `docs/ARCHITECTURE.md` (R68 y C-B2-3 de la review del B2): los dos enganches y los cuatro
#: envoltorios de `conPanel`, y que acoplan **por nombre** con F-038 y F-040.
PALABRAS_DE_LA_ARQUITECTURA = (
    "js/sigrid_bandeja.js",
    "SigridBandeja.conPanel",
    "GET /api/revision/sigrid",
    "sigridAlCargar",
    "sigridAntesDeAprobar",
    "abrirDetalle",
    "cerrarDetalle",
    "actuar",
    "volcadoReleer",
    "cuerpoDeAccion",
    "por nombre",
    "F-038",
    "F-040",
    "R58",
    "R59",
    "ficha",
)

#: El párrafo de §8 de `INTEGRACION.md` y la viñeta de §7: lo que exponemos y consumimos no cambia, y los datos
#: personales se quedan en la memoria de la página.
PALABRAS_DE_INTEGRACION_8 = (
    "bandeja.html",
    "js/sigrid_bandeja.js",
    "GET /api/revision/sigrid",
    "F-065",
    "ninguna ruta",
    "Volver a mirar Sigrid",
    "ficha",
)
PALABRAS_DE_INTEGRACION_7 = ("bandeja.html", "ficha", "memoria", "consola", "almacenamiento", "URL")


def _parrafo_que_empieza(texto: str, principio: str) -> str | None:
    """El párrafo (o la viñeta) de Markdown que empieza por `principio`, normalizado; `None` si no hay uno solo.

    Una viñeta va hasta la siguiente viñeta o el siguiente blanco."""
    trozos = re.split(r"\n\s*\n|\n(?=- )", texto.replace("\r\n", "\n"))
    bloques = [b for b in trozos if b.lstrip().startswith(principio)]
    if len(bloques) != 1:
        return None
    return " ".join(bloques[0].replace("*", "").split())


def problemas_de_la_documentacion_f064(readme: str, arquitectura: str, integracion: str) -> list[str]:
    """Lo que la documentación de F-064 no dice. Vacío = correcto."""
    problemas = palabras_que_faltan(readme, TITULO_README, PALABRAS_DEL_README)
    problemas += palabras_que_faltan(arquitectura, TITULO_ARQUITECTURA, PALABRAS_DE_LA_ARQUITECTURA)
    if TITULO_ARQUITECTURA in arquitectura:
        f038 = arquitectura.index("## La página de revisión (F-038)")
        siguiente = arquitectura.find("\n## ", f038 + 1)
        if not f038 < arquitectura.index(TITULO_ARQUITECTURA) < siguiente:
            problemas.append("el panel de Sigrid no va dentro de «La página de revisión (F-038)»")
    f065 = _seccion_md(arquitectura, "## Las reclamaciones de Sigrid en la revisión (F-065)") or ""
    if "El panel de Sigrid (F-064)" not in f065 or "bandeja.html" not in f065:
        problemas.append("la sección de F-065 no lleva a «El panel de Sigrid (F-064)» de bandeja.html")
    for principio, palabras in (("**Desde F-064**", PALABRAS_DE_INTEGRACION_8), ("- Desde **F-064**", PALABRAS_DE_INTEGRACION_7)):
        parrafo = _parrafo_que_empieza(integracion, principio)
        if parrafo is None:
            problemas.append(f"INTEGRACION.md no tiene un solo párrafo «{principio}…»")
            continue
        problemas += [f"«{principio}» no dice «{p}»" for p in palabras if p not in parrafo]
    return problemas


def test_f064_r68_la_documentacion_cuenta_el_panel_de_sigrid():
    problemas = problemas_de_la_documentacion_f064(
        README.read_text(encoding="utf-8"),
        ARCHITECTURE.read_text(encoding="utf-8"),
        INTEGRACION.read_text(encoding="utf-8"),
    )
    assert problemas == [], "; ".join(problemas)


@pytest.mark.parametrize("quitar", ["volcadoReleer", "cerrarDetalle", "por nombre"])
def test_f064_r68_control_la_arquitectura_sin_un_envoltorio_salta(quitar):
    arquitectura = ARCHITECTURE.read_text(encoding="utf-8")
    assert quitar in arquitectura, "el control no encuentra la palabra"
    inicio = arquitectura.index(TITULO_ARQUITECTURA)
    fin = arquitectura.find("\n## ", inicio)
    mutada = arquitectura[:inicio] + arquitectura[inicio:fin].replace(quitar, "x") + arquitectura[fin:]
    problemas = problemas_de_la_documentacion_f064(
        README.read_text(encoding="utf-8"), mutada, INTEGRACION.read_text(encoding="utf-8")
    )
    assert any(quitar in p for p in problemas)


sin_azure_apps = pytest.mark.skipif(not COPIA_AZURE_APPS.exists(), reason="azure-apps no esta en esta maquina")


@sin_azure_apps
@pytest.mark.parametrize("principio", ["**Desde F-064**", "- Desde **F-064**"])
def test_f064_r68_la_copia_de_azure_apps_lleva_los_mismos_parrafos(principio):
    """`azure-apps/postventa_incidencias.md` es copia de `INTEGRACION.md` (su fuente): sin divergir."""
    copia = _parrafo_que_empieza(COPIA_AZURE_APPS.read_text(encoding="utf-8"), principio)
    assert copia is not None, f"la copia no tiene un solo párrafo «{principio}…»"
    assert copia == _parrafo_que_empieza(INTEGRACION.read_text(encoding="utf-8"), principio)
