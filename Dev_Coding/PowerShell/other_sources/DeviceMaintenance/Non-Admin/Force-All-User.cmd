@echo off
rem Made by: Hazzard
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "$root = Join-Path ([Environment]::GetFolderPath('Desktop')) 'DeviceMaintenanceUser'; & (Join-Path $root 'Run-DailyOnRestart-User.ps1') -Force; & (Join-Path $root 'Run-WeeklyMaintenance-User.ps1')"
pause
