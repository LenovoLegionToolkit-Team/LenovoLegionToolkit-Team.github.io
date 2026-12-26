---
title: Logs & bug reports
---

## If LLT opens {#enable}

1. Open **Settings → App Behavior → Enable Logging**.
2. Reproduce the issue once and note the time.
3. Press **Win + R** and open `%LOCALAPPDATA%\LenovoLegionToolkit\log`. Keep the files covering that time. Turn logging off after the test.

## If LLT fails at startup {#startup}

Exit LLT from the tray. Press **Win + R** and run the following command, adjusting the path to your installation folder.

```text
"C:\Program Files\LenovoLegionToolkit\Lenovo Legion Toolkit.exe" --trace
```

If the window opens, look for `[LOGGING ENABLED]` in the title bar. Reproduce the error and check the same log folder. If no log was created, include the Windows error message.

## Submit a useful report {#report}

[Search existing issues](https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit/issues) before opening a [new issue](https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit/issues/new/choose). Include your model, BIOS version, Windows build, LLT version, steps, expected result and actual result. Review attachments for serial numbers, account names and personal paths before posting publicly.

[![Logs & bug reports](/assets/Setting_AppBehavior.png)](/assets/Setting_AppBehavior.png)
