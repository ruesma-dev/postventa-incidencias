<!-- progress/spec_F-064.md -->
# Spec de F-064 · informe del spec-author (2026-10-21)

Worktree `postventa-f064`, rama `feature/F-064-bandeja-con-sigrid`, base `dev`
`383bfd5`. Escrita `specs/F-064-bandeja-con-sigrid/` (requirements, design,
tasks). **PENDIENTE DE APROBACIÓN (PARADA 1).** No se ha ejecutado nada contra
Sigrid ni contra la base, ni `init.sh` ni pytest (P-4). No se ha tocado
`harness/features.json` ni `progress/current.md` (este último lo edita el
árbol principal con F-038 en curso: el líder anota allí esta spec al
recogerla, para no provocar un conflicto de merge).

## Qué propone, en cinco líneas

1. Una ruta nueva de **solo lectura**, `GET /api/revision/sigrid?obra=`:
   lee la bandeja (PostgreSQL) y **una** consulta `sql/read` con las
   reclamaciones 708 de la obra —`SAT`/`PTE` todas, `TER`/`CER` de 12 meses y
   todas las `PVI-`—, las empareja con la bandeja por la referencia y cruza el
   resto con dos criterios. Devuelve reclamaciones y **hallazgos**.
2. **Aparte del listado**: `GET /api/revision` no cambia (ni tiempo, ni
   contrato, ni lecturas); si Sigrid falla, la bandeja sigue y el panel lo dice.
3. Criterios: **misma unidad + oficio + ubicación** (el del humano), **misma
   unidad + descripción** (propuesto), el **emparejamiento `PVI-`** y cuatro
   avisos de coherencia (`ya_en_sigrid`, `volcada_no_encontrada`,
   `codigo_distinto`, `anulada_en_sigrid`, `referencia_desconocida`,
   `varias_en_sigrid`). Conflicto si la reclamación está abierta; aviso
   (reincidencia) si está cerrada. 13 ejemplos en `design.md` §5.1.
4. **Un conflicto avisa, no bloquea**: sin motivo nuevo de no aprobable; la
   página pide un segundo clic «Aprobar a pesar del conflicto».
5. **Partida en dos tramos**: A backend (ficha nueva, número del líder:
   «F-0NN» en la spec) y B página (F-064). Orden: F-038 → A → F-064 → F-040.

## Decisiones que tiene que validar el humano (`design.md` §14)

| Q | Recomendación |
|---|---|
| Q-1 Partición | A backend con ficha nueva; B página con F-064; F-038 → A → F-064 → F-040 |
| Q-2 Qué se lee | `SAT`/`PTE` todas; `TER`/`CER` 12 meses; `NPR` solo `PVI-`; techo 1.000 → 409 |
| Q-3 Criterios | los de arriba; confirmar la lectura (a)+(b) de «la fila que ya se volcó desde el portal» |
| Q-4 ¿Impide aprobar? | No: aviso + segundo clic en la página |
| Q-5 ¿Ruta aparte? | Sí, pedida a la vez que el listado |
| Q-6 Campos | código, estado, fecha, unidad, ubicación, oficio, descripción corta; nunca personas, teléfonos, correos ni la larga |
| Q-7 Vista | selector Bandeja / Ya en Sigrid / Conflictos + marcas en las tarjetas |
| Q-8 Tras una acción | no relee; marca «pueden haber cambiado» y botón |
| Q-9 Obras | 0677 (volumen) y 0626 (partes `PVI-` reales) |
| Q-10 Bandeja contra bandeja | fuera de esta ficha |

## Lo que queda para el líder

- Dar número a la ficha del tramo A, darla de alta en `features.json` (rigor
  `critico`, bloquea a F-064) y, al aprobarse, mover el tramo A a su carpeta
  conservando R1–R31 (como F-059).
- Anotar en `progress/current.md` esta spec y sus Q.
- **T-A0** (MANUAL, solo lectura) va dentro del tramo A, tras el Bloque A1:
  el script 29 se escribe primero y sus números cierran Q-2/Q-3 (volumen frente
  al techo, ruido de R14, `con.fec` o `rcp.fec`, si la pasarela admite el
  `OUTER APPLY`) **antes** del dominio. Si el humano quiere un número ya, el
  script 24 existente da una cota (`tasks.md`, nota bajo T-A0).

## Riesgos que conviene que el humano vea

- El criterio del humano puede dar **falsos positivos** (dos defectos
  distintos de un oficio en la misma estancia): por eso avisa y no bloquea, y
  T-A0 lo mide dentro de Sigrid.
- `conext` no tiene índice documentado por `conide`: el tiempo de la consulta
  se mide en T-A0, con la alternativa escrita (`design.md` §3.1, D-8).
- Una obra con más de 1.000 filas daría 409 (claro, no conflictos a medias);
  la contingencia es paginar, solo si T-A0 lo pide.
