---
title: 日誌與問題回報
---

## 可以開啟 LLT {#enable}

1. 開啟 **設定 → 應用程式行為 → 啟用記錄**。
2. 重現一次問題，記下時間。
3. 按 **Win + R**，開啟 `%LOCALAPPDATA%\LenovoLegionToolkit\log`，保留對應時間的檔案。測試後關閉日誌。

## 啟動時崩潰 {#startup}

從系統匣完全退出 LLT。按 **Win + R**，執行以下命令。如果安裝目錄不同，請替換為實際路徑。

```text
"C:\Program Files\LenovoLegionToolkit\Lenovo Legion Toolkit.exe" --trace
```

如果能開啟視窗，檢查標題列是否有 `[LOGGING ENABLED]`。重現問題，再檢查上面的日誌目錄。如果沒有產生日誌，請提供 Windows 的完整錯誤提示。

## 提交問題 {#report}

先[搜尋已有問題](https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit/issues)，再[提交新問題](https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit/issues/new/choose)。附上機型、BIOS 版本、Windows 內部版本、LLT 版本、重現步驟、預期和實際結果。公開上傳前，請檢查附件並遮蓋序號、帳戶名和個人路徑。

[![日誌與問題回報](/assets/Setting_AppBehavior.png)](/assets/Setting_AppBehavior.png)
