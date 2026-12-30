# Made by: Hazzard
# Instala la configuración de Claude Code en la raíz del repo, copiando desde agents/claude/.
# Lo instalado está en .gitignore: se edita en agents/claude/, nunca en la copia.
param(
    [string]$Repo = (Resolve-Path (Join-Path $PSScriptRoot "..\..")).Path,
    [switch]$Quitar
)
$ErrorActionPreference = "Stop"
$Origen = $PSScriptRoot
$ComunSkills = Join-Path $PSScriptRoot "..\_comun\skills"

$Pares = @(
    @{ Origen = "CLAUDE.md"; Destino = "CLAUDE.md" },
    @{ Origen = "agents"; Destino = ".claude\agents" },
    @{ Origen = "settings.json"; Destino = ".claude\settings.json" }
)

$destSkills = Join-Path $Repo ".claude\skills"
if (Test-Path -LiteralPath $destSkills) { Remove-Item -LiteralPath $destSkills -Recurse -Force }
if ($Quitar) {
    Write-Host "Quitado: .claude\skills"
} else {
    New-Item -ItemType Directory -Force -Path $destSkills | Out-Null
    foreach ($fuente in @($ComunSkills, (Join-Path $Origen "skills"))) {
        if (-not (Test-Path -LiteralPath $fuente)) { continue }
        foreach ($carpeta in Get-ChildItem -LiteralPath $fuente -Directory) {
            $dest = Join-Path $destSkills $carpeta.Name
            if (Test-Path -LiteralPath $dest) { Remove-Item -LiteralPath $dest -Recurse -Force }
            Copy-Item -LiteralPath $carpeta.FullName -Destination $dest -Recurse -Force
        }
    }
    Write-Host "Instalado: .claude\skills"
}

foreach ($p in $Pares) {
    $destino = Join-Path $Repo $p.Destino
    if (Test-Path -LiteralPath $destino) { Remove-Item -LiteralPath $destino -Recurse -Force }
    if ($Quitar) { Write-Host "Quitado: $($p.Destino)"; continue }
    $padre = Split-Path -Parent $destino
    if ($padre -and -not (Test-Path -LiteralPath $padre)) { New-Item -ItemType Directory -Force -Path $padre | Out-Null }
    Copy-Item -LiteralPath (Join-Path $Origen $p.Origen) -Destination $destino -Recurse -Force
    Write-Host "Instalado: $($p.Destino)"
}

if (-not $Quitar) {
    $hook = Join-Path $Repo ".git\hooks\pre-commit"
    if (-not ((Test-Path $hook) -and (Select-String -Path $hook -Pattern "candado-personal" -Quiet))) {
        Write-Warning "El candado de git no está instalado: python agents/_comun/candado/instalar.py"
    }
}
