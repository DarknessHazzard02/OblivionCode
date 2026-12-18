# Windows Device Maintenance Suite — Quick Setup Guide

Automated daily (on restart / 1:00 PM fallback) and weekly (Sunday 3:00 AM) maintenance scripts for Windows PCs.

---

## 1. Choose Your Version

| Version | Folder | Use When | Deployed Location |
| :--- | :--- | :--- | :--- |
| **Admin** | `Admin\` | You have local Administrator rights (full OS, DISM/SFC, Defender, OEM tuning, Winget). | `Desktop\DeviceMaintenance\` |
| **Non-Admin** | `Non-Admin\` | Standard user account / corporate PC without Admin rights (user temp, caches, user Winget, battery & RAM audit). | `Desktop\DeviceMaintenanceUser\` |

> **Tip:** Only install **one** version per PC so both schedules don't run at the same time.

---

## 2. Setup — Admin Version

1. Copy the `Admin` folder to your PC (e.g., to your Desktop or a local folder).
2. Open **Windows PowerShell as Administrator**.
3. Navigate to the `Admin` folder, unblock the scripts, and run the installer:

```powershell
Set-Location "<path-to-Admin-folder>"
Get-ChildItem -Filter "*.ps1" | Unblock-File
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\Deploy-FleetMaintenance.ps1
```

*Optional:* Add `-InstallPSWindowsUpdate` at the end if you want full Windows Update KB logging.

### Verify Admin Setup
```powershell
Get-ScheduledTask -TaskName "Device-Maintenance-*" |
    Select-Object TaskName, State, @{N='NextRunTime';E={($_ | Get-ScheduledTaskInfo).NextRunTime}} |
    Format-Table -AutoSize
```
You should see `Device-Maintenance-OnRestart` and `Device-Maintenance-Weekly` with State `Ready`.

---

## 3. Setup — Non-Admin Version

1. Copy the `Non-Admin` folder to your PC (e.g., to your Desktop or a local folder).
2. Open a standard (non-admin) **Windows PowerShell** window.
3. Allow local scripts for your user, unblock the files, and run the installer:

```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser -Force
Set-Location "<path-to-Non-Admin-folder>"
Get-ChildItem -Filter "*.ps1" | Unblock-File
.\Deploy-FleetMaintenance.ps1
```

### Verify Non-Admin Setup
```powershell
Get-ScheduledTask -TaskName "User-Device-Maintenance-*" |
    Select-Object TaskName, State, @{N='NextRunTime';E={($_ | Get-ScheduledTaskInfo).NextRunTime}} |
    Format-Table -AutoSize
```
You should see `User-Device-Maintenance-OnRestart` and `User-Device-Maintenance-Weekly` with State `Ready`.
*(If corporate GPO blocks Task Scheduler for standard users, the installer automatically creates a fallback shortcut `DailyUserMaintenance.lnk` in `shell:startup`.)*

---

## 4. Manual Force-Run Launchers (`.cmd`)

After running `Deploy-FleetMaintenance.ps1` once, you can double-click any of the `.cmd` launchers from anywhere:

* **Admin (`Admin\`):** Auto-elevates via UAC.
  * `Force-Daily.cmd` — Runs daily maintenance immediately (bypasses the 12-hour cooldown).
  * `Force-Weekly.cmd` — Runs full weekly maintenance.
  * `Force-All.cmd` — Runs Daily (`-Force`) followed by Weekly.
* **Non-Admin (`Non-Admin\`):** No UAC prompt.
  * `Force-Daily-User.cmd` — Runs user daily maintenance immediately (`-Force`).
  * `Force-Weekly-User.cmd` — Runs user weekly maintenance.
  * `Force-All-User.cmd` — Runs both back-to-back.

---

## 5. Logs & Cooldown Notes

* **Logs:** Saved under `Desktop\DeviceMaintenance\Logs\` (Admin) or `Desktop\DeviceMaintenanceUser\Logs\` (Non-Admin).
* **12-hour cooldown:** The daily script skips execution if it already ran within the last 12 hours (tracked in `LastDailyRun.txt` / `LastDailyUserRun.txt`). Use the `Force-Daily*.cmd` launcher to bypass this.
* **2-minute logon delay:** The `OnRestart` task waits 2 minutes (`PT2M`) after sign-in and runs hidden. Note that Windows **Restart** triggers `AtLogOn`, whereas **Shut down** with Fast Startup enabled may skip it.

---

## 6. Uninstall / Clean Wipe

**Non-Admin:**
```powershell
Unregister-ScheduledTask -TaskName "User-Device-Maintenance-OnRestart" -Confirm:$false -ErrorAction SilentlyContinue
Unregister-ScheduledTask -TaskName "User-Device-Maintenance-Weekly" -Confirm:$false -ErrorAction SilentlyContinue
$lnk = Join-Path ([Environment]::GetFolderPath('Startup')) "DailyUserMaintenance.lnk"
if (Test-Path $lnk) { Remove-Item $lnk -Force }
$dir = Join-Path ([Environment]::GetFolderPath('Desktop')) "DeviceMaintenanceUser"
if (Test-Path $dir) { Remove-Item $dir -Recurse -Force }
```

**Admin (run in elevated PowerShell):**
```powershell
Unregister-ScheduledTask -TaskName "Device-Maintenance-OnRestart" -Confirm:$false -ErrorAction SilentlyContinue
Unregister-ScheduledTask -TaskName "Device-Maintenance-Weekly" -Confirm:$false -ErrorAction SilentlyContinue
$dir = Join-Path ([Environment]::GetFolderPath('Desktop')) "DeviceMaintenance"
if (Test-Path $dir) { Remove-Item $dir -Recurse -Force }
```

---

Made by: Hazzard
