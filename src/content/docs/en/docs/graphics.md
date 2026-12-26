---
title: Graphics & display
---

## Pick a GPU working mode {#gpu}

Open **Dashboard → Graphics → GPU Working Mode**. Save your work before a change and restart if prompted. Use the modes available on your machine.

| Mode | Best use |
| --- | --- |
| Hybrid | Everyday work. Both GPUs are available and the discrete GPU can sleep when idle. |
| Hybrid-iGPU Only | Travel. The discrete GPU can disconnect once applications and displays release it. |
| Hybrid-Auto | Switch automatically between battery and suitable AC power. |
| dGPU | Drive the panel directly from the discrete GPU. Expect higher battery use. |

NVIDIA Advanced Optimus controls display routing separately. Choosing a GPU for monitoring also leaves the hardware mode unchanged.

## Change the refresh rate {#display}

Use **Fn + R** to cycle supported rates. In **Settings → Smart Keys**, exclude rates you never use. Resolution, Over Drive and HDR depend on panel support. Restore the original rate if a display behaves unexpectedly.

[Discrete GPU stays awake or disappears](/en/docs/troubleshooting/#gpu)

[![Graphics & display](/assets/Settings_Display.png)](/assets/Settings_Display.png)
