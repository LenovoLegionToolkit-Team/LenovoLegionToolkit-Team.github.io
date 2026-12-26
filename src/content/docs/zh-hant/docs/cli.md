---
title: 命令列
---

保持 LLT 執行。在 **設定 → 整合** 中啟用 **命令列介面 (CLI)**，把 `llt.exe` 加入使用者 PATH，然後開啟新的終端機。

## 檢視本機功能 {#inspect}

```powershell
llt feature --list
llt feature get power-mode
llt feature set power-mode --list
llt quickAction --list
```

這些命令只列出本機支援的功能和讀取設定。第三條命令列出允許的引數值。寫入指令碼前請先核對輸出。

## 執行已儲存的快速操作 {#run}

將名稱替換為清單中的實際名稱。命令會立即執行已儲存的步驟。

```powershell
llt quickAction "My Quick Action"
```

[完整命令參考](/wiki/#cli) · [應用啟動引數](/wiki/#arguments)
