@echo off
rem Made by: Hazzard
powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "& (Join-Path ([Environment]::GetFolderPath('Desktop')) 'DeviceMaintenanceUser\Run-DailyOnRestart-User.ps1') -Force"
pause
