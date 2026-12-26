---
title: 显卡与显示
---

## 选择显卡工作模式 {#gpu}

打开 **控制台 → 图形 → 显卡工作模式（GPU Working Mode）**。切换前保存工作，按提示重启。以本机显示的选项为准。

| 模式 | 适用场景 |
| --- | --- |
| 混合模式（Hybrid） | 日常使用。两块显卡都可用，独显空闲时可以休眠。 |
| 混合核显模式（Hybrid-iGPU Only） | 外出使用。应用和显示器停止占用后，独显可以断开。 |
| 混合自动模式（Hybrid-Auto） | 根据电池供电或合适的外接电源自动切换。 |
| 独显直连（dGPU） | 独显直接驱动屏幕，电池消耗通常更快。 |

NVIDIA Advanced Optimus 单独控制显示输出路径。选择监控数据的首选 GPU 也不会改变硬件工作模式。

## 切换刷新率 {#display}

按 **Fn + R** 循环切换支持的刷新率。在 **设置 → Smart Keys** 中排除不用的刷新率。分辨率、OverDrive（响应时间加速）和 HDR 取决于屏幕支持情况。显示异常时恢复原来的刷新率。

[独显不休眠或消失](/zh-hans/docs/troubleshooting/#gpu)

[![显卡与显示](/assets/Settings_Display.png)](/assets/Settings_Display.png)
