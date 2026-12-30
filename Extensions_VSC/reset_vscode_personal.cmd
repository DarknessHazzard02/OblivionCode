@echo off
rem Made by: Hazzard
rem Wipes ALL currently installed VS Code extensions and reinstalls latest versions from extensions_personal.txt.

setlocal EnableExtensions EnableDelayedExpansion

set "PROFILE=Personal"
set "EXT_FILE=%~dp0extensions_personal.txt"
set "TMP_INSTALLED=%TEMP%\vscode_ext_installed_%RANDOM%.txt"

echo ============================================================
echo   VS Code Extensions Reset - %PROFILE%
echo   List: %EXT_FILE%
echo ============================================================
echo.

where code >nul 2>&1
if errorlevel 1 (
    echo [ERROR] VS Code CLI 'code' is not in PATH.
    echo         In VS Code: Ctrl+Shift+P -^> "Shell Command: Install 'code' command in PATH".
    pause
    exit /b 1
)

if not exist "%EXT_FILE%" (
    echo [ERROR] Extension list not found: %EXT_FILE%
    pause
    exit /b 1
)

echo [1/3] Wiping all currently installed VS Code extensions...
for /L %%P in (1,1,3) do (
    set "FOUND_ANY=0"
    for /f "usebackq delims=" %%E in (`code --list-extensions 2^>nul`) do (
        set "FOUND_ANY=1"
        echo   [Pass %%P] Uninstalling %%E ...
        call code --uninstall-extension %%E >nul 2>&1
    )
    if "!FOUND_ANY!"=="0" goto :wipe_done
)

:wipe_done
set "REMAINING=0"
for /f "usebackq delims=" %%E in (`code --list-extensions 2^>nul`) do (
    set /a REMAINING+=1
)
if %REMAINING% GTR 0 (
    echo [WARN] %REMAINING% extension^(s^) could not be uninstalled. Continuing with install...
) else (
    echo   All existing extensions removed.
)
echo.

echo [2/3] Installing latest extensions from %EXT_FILE%...
set "TOTAL=0"
for /f "usebackq eol=# tokens=*" %%E in ("%EXT_FILE%") do (
    set "LINE=%%E"
    if not "!LINE!"=="" set /a TOTAL+=1
)

set "IDX=0"
set "INSTALL_ERR=0"
for /f "usebackq eol=# tokens=*" %%E in ("%EXT_FILE%") do (
    set "EXT_ID=%%E"
    if not "!EXT_ID!"=="" (
        set /a IDX+=1
        echo   [!IDX!/!TOTAL!] Installing !EXT_ID! ...
        call code --install-extension !EXT_ID! --force >nul 2>&1
        if errorlevel 1 (
            echo     [FAIL] !EXT_ID!
            set /a INSTALL_ERR+=1
        )
    )
)
echo.

echo [3/3] Verifying installed extensions...
call code --list-extensions > "%TMP_INSTALLED%" 2>nul

set "OK=0"
set "MISSING=0"
set "MISSING_LIST="
for /f "usebackq eol=# tokens=*" %%E in ("%EXT_FILE%") do (
    set "EXT_ID=%%E"
    if not "!EXT_ID!"=="" (
        findstr /i /x /c:"!EXT_ID!" "%TMP_INSTALLED%" >nul 2>&1
        if errorlevel 1 (
            set /a MISSING+=1
            set "MISSING_LIST=!MISSING_LIST! !EXT_ID!"
        ) else (
            set /a OK+=1
        )
    )
)

if exist "%TMP_INSTALLED%" del /f /q "%TMP_INSTALLED%" >nul 2>&1

echo ============================================================
echo   Done ^(%PROFILE%^): %OK% of %TOTAL% target extensions verified.
if %MISSING% GTR 0 (
    echo   [WARN] Missing ^(%MISSING%^):%MISSING_LIST%
    echo ============================================================
    pause
    exit /b 1
)
echo ============================================================
pause
exit /b 0
