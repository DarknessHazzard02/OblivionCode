# Made by: Hazzard
$repos = if ($env:REPOS_GITHUB) { $env:REPOS_GITHUB } else { Join-Path ([Environment]::GetFolderPath('MyDocuments')) 'GitHub' }
Get-ChildItem $repos -Directory | Where-Object { Test-Path (Join-Path $_.FullName '.git') } | ForEach-Object {
    $p = $_.FullName
    $b = git -C $p branch --show-current
    if (-not $b) { Write-Host ('== {0} [detached HEAD - skipped]' -f $_.Name) -ForegroundColor Yellow; return }
    $up = git -C $p rev-parse --abbrev-ref '@{u}' 2>$null
    if (-not $up) { Write-Host ('== {0} [{1}] (no upstream - skipped)' -f $_.Name, $b) -ForegroundColor DarkGray; return }
    Write-Host ('== {0} [{1}]' -f $_.Name, $b) -ForegroundColor Cyan
    git -C $p pull --ff-only --prune
    if ($LASTEXITCODE -ne 0) { Write-Host ('   FAILED: {0}' -f $_.Name) -ForegroundColor Red }
}
