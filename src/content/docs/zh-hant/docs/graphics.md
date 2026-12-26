---
title: 顯示卡與顯示
---

## 選擇 GPU 運作模式 {#gpu}

開啟 **控制面板 → 圖形 → GPU 運作模式（GPU Working Mode）**。切換前儲存工作，按提示重新啟動。以本機顯示的選項為準。

| 模式 | 適用場景 |
| --- | --- |
| 混合模式（Hybrid） | 日常使用。兩塊顯示卡都可用，獨立顯示卡空閒時可以休眠。 |
| 混合內建顯示卡模式（Hybrid-iGPU Only） | 外出使用。應用程式和螢幕停止佔用後，獨立顯示卡可以斷開。 |
| 混合自動模式（Hybrid-Auto） | 根據電池供電或合適的外接電源自動切換。 |
| 獨立顯示卡直連（dGPU） | 獨立顯示卡直接驅動螢幕，電池消耗通常更快。 |

NVIDIA Advanced Optimus 單獨控制顯示輸出路徑。選擇監控資料的首選 GPU 也不會改變硬體工作模式。

## 切換更新率 {#display}

按 **Fn + R** 循環切換支援的更新率。在 **設定 → Smart Key** 中排除不用的更新率。解析度、Over Drive（反應時間加速）和 HDR 取決於螢幕支援情況。顯示異常時恢復原來的更新率。

[獨立顯示卡不休眠或消失](/zh-hant/docs/troubleshooting/#gpu)

[![顯示卡與顯示](/assets/Settings_Display.png)](/assets/Settings_Display.png)
