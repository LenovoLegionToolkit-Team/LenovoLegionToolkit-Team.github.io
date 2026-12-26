---
title: 常见问题
---

## LLT 是联想官方应用吗？ {#project}

不是。LLT 是独立的开源 Windows 工具。原仓库归档后由[当前团队](https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit)继续维护。请从团队的发布页获取新版。

## 我的笔记本能用吗？ {#models}

先[检查代际和驱动](/zh-hans/docs/compatibility/)。同系列机型的键盘、散热系统和固件也可能不同。

## 必须卸载 Vantage 吗？ {#vantage}

不用。通过 **设置 → 软件控制** 禁用有冲突的服务。以后可以按[迁移指南](/zh-hans/docs/setup/)恢复。仅卸载 Vantage 应用可能会留下 ImController。

## 可以关闭窗口吗？ {#tray}

可以。先开启 **关闭时最小化**。LLT 不安装后台服务，从托盘完全退出会停止自动化、宏、OSD 和电源计划同步。

## LLT 会收集遥测数据吗？ {#telemetry}

项目说明 LLT 不收集遥测数据。检查版本、查询驱动和获取保修信息等联网功能仍会访问外部服务。

## 更新会丢失设置吗？ {#update}

覆盖安装会保留设置、预设、自动化和宏。日常使用可以[选择稳定版通道](/zh-hans/docs/updates/)。

## 为什么电池充到 60% 或 80% 就停了？ {#battery}

先检查[充电模式](/zh-hans/docs/battery/)和隔夜电池充电。养护上限由固件决定，只有部分机型另有可调的充电阈值。

## 为什么拔电后不能选野兽模式？ {#performance}

野兽模式、超能模式和自定义模式通常需要合适的电源。接上原装适配器，确认 LLT 显示已接电。电池供电时可选安静模式或均衡模式。

## 安静和均衡模式下能改风扇曲线吗？ {#fans}

这些模式使用预设曲线。请接电后检查[自定义模式](/zh-hans/docs/power/)。即使能选自定义模式，也不一定能编辑风扇曲线。

## 混合模式意味着独显已关闭吗？ {#hybrid}

不一定。混合模式允许应用和外接显示器唤醒独显。拔电后独显一直运行时，可[检查占用来源](/zh-hans/docs/troubleshooting/#gpu)。

## 可以同时使用其他 RGB 软件吗？ {#rgb}

每个灯光设备尽量只交给一个程序控制。先核对[键盘支持情况](/zh-hans/docs/lighting/)。LLT 不支持只能由 Corsair iCUE 控制的键盘。

## Windows 对安装程序发出警告怎么办？ {#security}

先暂停安装，对照[团队发布页](https://github.com/LenovoLegionToolkit-Team/LenovoLegionToolkit/releases/latest)核对下载来源，检查文件的数字签名。单凭信誉警告无法判断文件是否安全。保持安全防护开启，有疑问时向维护者提供完整警告文本。
