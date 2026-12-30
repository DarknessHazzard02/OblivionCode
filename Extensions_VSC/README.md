# Extensions_VSC

Curated VS Code extension profiles (Work and Personal) with one-click Windows `.cmd` scripts that wipe all installed extensions and reinstall the latest versions from scratch.

## Files

| File | Purpose | Count |
|---|---|---:|
| `extensions_work.txt` | Work stack (Python/PySpark, Fabric, SQL Server, Power BI, Flask/JS, Git/Productivity) | 31 |
| `reset_vscode_work.cmd` | Wipes all installed extensions and installs `extensions_work.txt` | — |
| `extensions_personal.txt` | Full personal stack (all Work extensions + VBA, Ruby, ShellCheck, Java, C#, Copilot Chat) | 38 |
| `reset_vscode_personal.cmd` | Wipes all installed extensions and installs `extensions_personal.txt` | — |

> Bundled sub-extensions (`ms-python.vscode-pylance`, `ms-python.debugpy`, `ms-python.vscode-python-envs`, Jupyter add-ons, and Java Pack sub-extensions) are installed automatically by their parent packs.

## Usage

1. Close open VS Code windows (recommended so uninstalls don't lock files).
2. Double-click `reset_vscode_work.cmd` or `reset_vscode_personal.cmd` (or run from Command Prompt / PowerShell).
3. Wait for the verification summary: `Done (<Profile>): X of X target extensions verified.`

## Export Current Extensions

```powershell
code --list-extensions > extensions_current.txt
```
