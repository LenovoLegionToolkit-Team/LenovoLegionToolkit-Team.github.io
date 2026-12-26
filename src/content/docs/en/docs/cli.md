---
title: Command line
---

Keep LLT running. Enable **CLI** under **Settings → Integrations**, add `llt.exe` to your user PATH and open a new terminal.

## Inspect this machine {#inspect}

```powershell
llt feature --list
llt feature get power-mode
llt feature set power-mode --list
llt quickAction --list
```

These commands only list capabilities and read settings. The third command lists accepted values. Check the output before using a value in a script.

## Run a saved Quick Action {#run}

Replace the name with one from the list. The steps you saved will run immediately.

```powershell
llt quickAction "My Quick Action"
```

[All CLI commands](/wiki/#cli) · [Application startup arguments](/wiki/#arguments)
