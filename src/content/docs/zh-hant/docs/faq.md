---
title: 常見問題
---

## LLT 是聯想官方應用嗎？ {#project}

不是。LLT 是獨立的開放原始碼 Windows 工具。原始存放庫封存後由[目前團隊](https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit)繼續維護。請從團隊的發行頁面取得新版。

## 我的筆記型電腦能用嗎？ {#models}

先[檢查代際和驅動程式](/zh-hant/docs/compatibility/)。同系列機型的鍵盤、散熱系統和韌體也可能不同。

## 必須解除安裝 Vantage 嗎？ {#vantage}

不用。透過 **設定 → 軟體控制** 停用有衝突的服務。以後可以按[遷移指南](/zh-hant/docs/setup/)恢復。僅解除安裝 Vantage 應用可能會留下 ImController。

## 可以關閉視窗嗎？ {#tray}

可以。先開啟 **關閉時最小化**。LLT 不安裝背景服務，從系統匣完全退出會停止自動化、巨集、OSD 和電源計畫同步。

## LLT 會收集遙測資料嗎？ {#telemetry}

專案說明 LLT 不收集遙測資料。檢查版本、查詢驅動程式和取得保固資訊等聯網功能仍會存取外部服務。

## 更新會遺失設定嗎？ {#update}

覆蓋安裝會保留設定、預設、自動化和巨集。日常使用可以[選擇穩定版通道](/zh-hant/docs/updates/)。

## 為什麼電池充到 60% 或 80% 就停了？ {#battery}

先檢查[電池模式](/zh-hant/docs/battery/)和過夜電池充電。保養上限由韌體決定，只有部分機型另有可調的充電臨界值。

## 為什麼拔電後不能選效能模式？ {#performance}

效能模式、超能模式和客製化通常需要合適的電源。接上原廠變壓器，確認 LLT 顯示已接上電源。電池供電時可選靜音模式或平衡模式。

## 安靜和平衡模式下能改風扇曲線嗎？ {#fans}

這些模式使用預設曲線。請接上電源後檢查[客製化模式](/zh-hant/docs/power/)。即使能選客製化，也不一定能編輯風扇曲線。

## 混合模式意味著獨立顯示卡已關閉嗎？ {#hybrid}

不一定。混合模式允許應用和外接螢幕喚醒獨立顯示卡。拔電後獨立顯示卡一直執行時，可[檢查佔用來源](/zh-hant/docs/troubleshooting/#gpu)。

## 可以同時使用其他 RGB 軟體嗎？ {#rgb}

每個燈光裝置盡量只交給一個程式控制。先核對[鍵盤支援情況](/zh-hant/docs/lighting/)。LLT 不支援只能由 Corsair iCUE 控制的鍵盤。

## Windows 對安裝程式發出警告怎麼辦？ {#security}

先暫停安裝，對照[團隊發行頁面](https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit/releases/latest)核對下載來源，檢查檔案的數位簽章。單憑信譽警告無法判斷檔案是否安全。保持安全防護開啟，有疑問時向維護者提供完整警告訊息。
