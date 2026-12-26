---
title: Troubleshooting
---

Start with the symptom you see. Change one thing at a time and record the result. If a check fails, [collect logs](/en/docs/logs/) before changing more settings.

## Installer Error 5 or startup failure {#startup}

1. If **Access is denied** mentions an `is-*.tmp` directory, save the installer to a local Downloads folder. Press **Win + R**, enter `%TEMP%` and check whether your account can create a folder there. Consult your administrator if access is blocked.
2. If Windows requests .NET, run `dotnet --list-runtimes`. For a build requesting .NET 9, look for `Microsoft.WindowsDesktop.App 9.x`. Install the matching [Windows Desktop Runtime x64](https://dotnet.microsoft.com/download/dotnet/9.0) if missing.
3. If setup succeeds but the window never opens, check the tray. Capture the exact message and [start with logging](/en/docs/logs/).

## A control is missing or greyed out {#missing}

Confirm the [model and drivers](/en/docs/compatibility/). Check Software Control for another Lenovo utility, then test with the original AC adapter. If Custom Mode appears but the fan curve does not, check whether your firmware supports an editable fan table. Include the BIOS version in your report.

## The discrete GPU stays awake or disappears {#gpu}

1. Check [GPU Working Mode](/en/docs/graphics/). Hybrid can keep the dGPU available. Hybrid-iGPU Only can disconnect it.
2. Save work and disconnect external monitors and docks. On supported NVIDIA systems, hover over **Deactivate** to identify processes using the GPU. Close those apps normally.
3. Wait for the state to settle. If reconnecting, select Hybrid once and follow any restart prompt. Avoid rapid mode changes. Disabling the adapter in Device Manager can increase power use.
4. If the GPU still does not return, record the mode, power source and attached displays before and after the switch.

## Sensors show dashes or the OSD shows the wrong GPU {#osd}

Enable [Hardware Sensors](/en/docs/monitoring/), wait for initialization and compare the same item on the dashboard and overlay. A sleeping GPU or unsupported sensor may show a dash. On a multi-GPU system, confirm the preferred GPU and repeat with that GPU active. Note whether one field or the entire overlay is empty.

## Keyboard lighting is missing or unresponsive {#rgb}

Check the physical keyboard type. Exit competing lighting apps and inspect the [Dynamic Lighting setting](/en/docs/lighting/). On GKCN54WW and earlier, some controls are deliberately unavailable due to firmware stability issues. Record the keyboard type and BIOS version.

## An Action does not run {#actions}

Check the tray icon and the Actions switch. Compare **AC connected** with **low-wattage adapter** in LLT. Test a simple notification with the same trigger. If that works, check the order of your steps and whether a launched program is still running. For game detection, try the actual game executable instead of the launcher.

## Charging stops below 100% {#charging}

Check [Conservation, overnight charging and custom thresholds](/en/docs/battery/). If the battery keeps draining on AC under light load, note the adapter wattage and whether LLT reports a low-wattage connection. Report these observations separately from the configured limit.
