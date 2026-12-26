---
title: Frequently asked questions
---

## Is LLT an official Lenovo app? {#project}

No. LLT is an independent, open-source Windows utility. The [current team](https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit) maintains the project after the original repository was archived. Use the team's releases for new versions.

## Which laptops work? {#models}

[Check your generation and drivers](/en/docs/compatibility/). Even laptops sold under the same family name can have different keyboards, cooling systems and firmware.

## Do I need to uninstall Vantage? {#vantage}

No. LLT can disable conflicting services from **Settings → Software Control**. [Follow the migration steps](/en/docs/setup/) to switch back later. Removing the Vantage app alone can leave ImController installed.

## Can I close the window? {#tray}

Yes. Enable **Minimize on Close** first. LLT installs no background service. Exiting from the tray stops Actions, macros, the OSD and power plan synchronization.

## Does LLT collect telemetry? {#telemetry}

The project reports no telemetry. Online features such as checking releases, looking up drivers and fetching warranty information still contact external services.

## Will updating remove my settings? {#update}

An in-place upgrade keeps settings, presets, Actions and macros. [Choose the Stable channel](/en/docs/updates/) for routine updates.

## Why won't my battery charge past 60% or 80%? {#battery}

Check [Battery Mode](/en/docs/battery/) and overnight charging first. The Conservation limit is set by firmware. Only some machines also offer separate adjustable thresholds.

## Why is Performance unavailable on battery? {#performance}

Performance, Extreme and Custom normally need a suitable adapter. Try the original charger and verify LLT shows AC power. Quiet and Balance are intended for battery use.

## Can I edit fans in Quiet or Balance? {#fans}

Those modes use preset fan behavior. Check [Custom Mode](/en/docs/power/) while connected to AC. A Custom option alone does not guarantee editable fan curves.

## Does Hybrid mean the discrete GPU is off? {#hybrid}

No. Hybrid lets the GPU wake for workloads and external monitors. [Check what's using it](/en/docs/troubleshooting/#gpu) if it stays awake after unplugging.

## Can I run other RGB software? {#rgb}

Use a single controller for each lighting device. Check [keyboard support](/en/docs/lighting/) before using another app. Corsair iCUE-only keyboards are outside LLT's lighting support.

## What if Windows warns about the installer? {#security}

Pause installation. Check the download against the [team release](https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit/releases/latest) and inspect the file's digital signature. A reputation warning alone cannot establish safety. Keep protection enabled and share the exact alert with maintainers if in doubt.
