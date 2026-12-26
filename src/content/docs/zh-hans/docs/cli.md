---
title: 命令行
---

保持 LLT 运行。在 **设置 → 集成** 中启用 **命令行界面（CLI）**，把 `llt.exe` 加入用户 PATH，然后打开新的终端。

## 查看本机功能 {#inspect}

```powershell
llt feature --list
llt feature get power-mode
llt feature set power-mode --list
llt quickAction --list
```

这些命令只列出本机支持的功能和读取设置。第三条命令列出允许的参数值。写入脚本前请先核对输出。

## 运行已保存的快捷操作 {#run}

将名称替换为列表中的实际名称。命令会立即执行已保存的步骤。

```powershell
llt quickAction "My Quick Action"
```

[完整命令参考](/wiki/#cli) · [应用启动参数](/wiki/#arguments)
