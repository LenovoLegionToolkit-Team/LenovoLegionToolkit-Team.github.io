---
title: Actions & triggers
---

## Switch to Quiet on battery {#battery}

1. Open **Actions** and enable automation. Add an Action with the **AC adapter disconnected** trigger.
2. Add a **Power Mode** step and select **Quiet**. Save the Action.
3. With LLT running, disconnect the adapter and verify the dashboard changes to Quiet.
4. If you want Balance back on AC, create a second Action for **AC adapter connected**. Disable both rules to stop the automation.

A low-wattage adapter can report a separate state. Test with the original charger before troubleshooting the trigger.

## Use a Quick Action instead {#quick-action}

Create a Quick Action when you want to run the steps manually. Try it from the tray menu before assigning it to a [Smart Key](/en/docs/macros/). For automatic game triggers, check **Settings → App Behavior → Game Detection**.

[An Action did not run](/en/docs/troubleshooting/#actions)

[![Actions & triggers](/assets/Actions.png)](/assets/Actions.png)
