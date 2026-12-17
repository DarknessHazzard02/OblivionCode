@echo off
rem Made by: Hazzard
net session >nul 2>&1
if %errorlevel% neq 0 (
    powershell.exe -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
    exit /b
)
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "& (Join-Path ([Environment]::GetFolderPath('Desktop')) 'DeviceMaintenance\Run-DailyOnRestart.ps1') -Force"
pause
