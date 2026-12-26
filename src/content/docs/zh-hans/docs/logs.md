---
title: 日志与问题反馈
---

## 可以打开 LLT {#enable}

1. 打开 **设置 → 应用行为 → 启用日志**。
2. 复现一次问题，记下时间。
3. 按 **Win + R**，打开 `%LOCALAPPDATA%\LenovoLegionToolkit\log`，保留对应时间的文件。测试后关闭日志。

## 启动时崩溃 {#startup}

从托盘完全退出 LLT。按 **Win + R**，运行以下命令。如果安装目录不同，请替换为实际路径。

```text
"C:\Program Files\LenovoLegionToolkit\Lenovo Legion Toolkit.exe" --trace
```

如果能打开窗口，检查标题栏是否有 `[LOGGING ENABLED]`。复现问题，再检查上面的日志目录。如果没有生成日志，请提供 Windows 的完整错误提示。

## 提交问题 {#report}

先[搜索已有问题](https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit/issues)，再[提交新问题](https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit/issues/new/choose)。附上机型、BIOS 版本、Windows 内部版本、LLT 版本、复现步骤、预期和实际结果。公开上传前，请检查附件并遮盖序列号、账户名和个人路径。

[![日志与问题反馈](/assets/Setting_AppBehavior.png)](/assets/Setting_AppBehavior.png)
