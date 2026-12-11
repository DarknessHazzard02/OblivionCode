---
name: entorno-haz-antigravity
description: >-
  Contexto integrado de Haz para Antigravity (fusiona el repo OblivionCode con
  su memoria de sesiones y preferencias personales): rutas locales y cuenta de
  GitHub (DarknessHazzard02/OblivionCode, gh CLI ante SEC_E_UNTRUSTED_ROOT),
  estructura obligatoria de Dev_Coding (15 lenguajes), restricciones de entorno
  local y estándar visual/funcional para Google Sheets y trackers personales
  (paleta negro/carmesí, dropdowns de 3 niveles, auditoría visual). Úsala al
  trabajar en OblivionCode, ejercicios de aprendizaje, scripts locales, o al
  crear/auditar Google Sheets y proyectos personales de Haz.
---

# Entorno de Haz en Antigravity

> Fusiona las convenciones de `DarknessHazzard02/OblivionCode` con el historial y memoria de sesiones de Haz en Antigravity. Las reglas base siguen en `estandar-hazzard` y `forma-de-trabajo`.

## 1. GitHub y Repo `OblivionCode`

| Campo | Valor / Regla |
|---|---|
| **Repo principal** | `DarknessHazzard02/OblivionCode` (`main`, modo `.candado-modo` = personal) |
| **Copia local** | `"%USERPROFILE%\Documents\Github\OblivionCode"` (usar `BypassSandbox: true` en `run_command` para acceder fuera del sandbox) |
| **GitHub CLI (`gh`)** | Autenticado en host (`HazielAcostaBi` activo, `Dwight-P-Script` secundario). Requiere `BypassSandbox: true`. |
| **Error SSL en `git`** | Si `git clone`/`pull` falla con `schannel: SEC_E_UNTRUSTED_ROOT`, usar `gh api` (con `cmd /c "gh api ... > archivo.zip"` en PowerShell 5.1 para no corromper binarios) o `gh` CLI. |
| **Exclusiones VS Code** | Nunca commitear `.stubs/` ni `.vfsmeta/` (generados por la extensión Synapse). |

## 2. Estructura obligatoria de `Dev_Coding/`

Cada carpeta de lenguaje bajo `Dev_Coding/<Language>/` debe mantener exactamente tres elementos en su raíz:

- `freecodecamp/` — ejercicios del currículo
- `other_sources/` — proyectos personales / otras fuentes
- `blank.<ext>` — archivo en blanco en la raíz del lenguaje

Lenguajes activos (15): `JavaScript` (`.js`), `Python` (`.py`), `SQL` (`.sql`), `Bash` (`.sh`), `HTML` (`.html`), `CSS` (`.css`), `C#` (`.cs`), `TypeScript` (`.ts`), `Java` (`.java`), `DAX` (`.dax`), `PowerQuery` (`.m`), `PowerShell` (`.ps1`), `VBA` (`.vba`), `YAML` (`.yml`), `JSON` (`.json`).

## 3. Restricciones del entorno local

- `dotnet` no está instalado: los archivos C# no se compilan/ejecutan en local.
- `bcrypt` y `mongoose` (Node) pueden no estar instalados: en ejercicios de aprendizaje usar simulaciones en memoria si no hay dependencias.
- `numpy`/`pandas` pueden faltar en Python: incluir fallback en Python puro cuando aplique para stubs educativos.

## 4. Estándar para Google Sheets y Trackers Personales

Cuando Haz trabaje en Google Sheets personales (p. ej. listas de favoritos, inventarios de libros o catálogos):

- **Paleta obligatoria (Negro y Carmesí):**
  - Fila 1 (banner combinado): fondo `#121212`, texto blanco negritas centrado con emoji temático.
  - Fila 2 (encabezados): fondo `#8B0000`, texto blanco negritas con **filtros activos** en todas las columnas.
  - Filas de datos (Fila 3+): alternado limpio `#FFFFFF` / `#F5F5F5` (o `#F8F9F9`).
  - **Regla crítica de Columna A:** texto en negritas sobre el fondo neutro alternado; **nunca** resaltar celdas de la Columna A en rojo.
- **Niveles de favoritismo (3 tiers estandarizados con Data Validation + formato condicional):**
  1. `S-Tier (Top)` → `#8B0000`, texto blanco negritas centrado.
  2. `Top Pick` → `#2C3545`, texto blanco negritas centrado.
  3. `General` → `#5A6577`, texto blanco negritas centrado.
- **Idioma y tono personal:** español neutro/mexicano natural cuando el entregable sea personal.
- **Auditoría antes de cerrar:** verificar 0 duplicados en Columna A, 0 tiers fuera del catálogo de 3 opciones, filtros activos cubriendo el rango completo y 0 celdas rojas en Columna A.
- **Acceso:** usar `gsheets`/`gdrive` si están conectados; si no, operar directamente sobre la pestaña abierta con el subagente `browser`.
