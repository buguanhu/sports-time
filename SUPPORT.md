# 开发者支持

> 双语版本见 [support.html](support.html)。

感谢使用「随练 · Anyworkout」。这是一个开源的个人项目，支持以 GitHub Issues 为主。

## 获取帮助

1. 先阅读 [README](../README.md)，尤其是「运行环境与签名能力」「已知限制」「计数原理」章节。
2. 到 [GitHub Issues](https://github.com/buguanhu/sports-time/issues) 搜索是否已有相同问题。
3. 没有找到答案时，新建一个 Issue，并按下方模板填写信息。

### 问题反馈模板

```text
【问题类型】Bug / 功能建议 / 使用咨询
【设备与系统】例如 iPhone 18 Pro, iOS 18.0；Apple Watch 46mm, watchOS 11.0
【App 版本 / 构建方式】例如 Xcode 27 模拟器构建，或已签名真机构建
【复现步骤】
1.
2.
3.
【预期结果】
【实际结果】
【截图或录屏】（可选，请确认画面中不含敏感信息）
【授权状态】HealthKit / 运动与健身权限是否已开启
```

提供设备型号、系统版本和复现步骤能显著加快定位速度。对于计数不准的问题，最好同时说明佩戴方式（手表松紧、手腕位置）和灵敏度设置。

## 常见问题

### 真机运行失败，提示签名或能力错误

在 Xcode 中给 `SitUp`、`SitUpWatch`、`SitUpWidgets`、`SitUpWatchWidgets` 四个 Target 选择同一个 Team，并开启 HealthKit 与 App Groups。若修改了 Bundle ID 或 App Group ID，需要同步修改 entitlements、`WidgetShared/WidgetSnapshot.swift` 以及 `SitUpWatch-Info.plist`。具体步骤见 [README](../README.md#运行环境与签名能力)。

### 计数不准或漏计

- 先躺好再点「开始」，手表戴紧，底部稍作停顿。
- 在设置中调整灵敏度；动作识别原理见 [README](../README.md#计数原理)。
- 计数结束后可在总结/记录页手动加减修正次数。

### 记录没有同步到 iPhone

iPhone 与 Watch 在彼此靠近且连接可用时通过 WatchConnectivity 同步；设备分开时记录先保存在本机，回到附近后会自动合并。删除记录不会自动删除另一台设备上的副本，请在每台设备上分别删除。

### 小组件或表盘组件显示占位数据

组件依赖 App Group 读取快照。未签名模拟器中 App Group 权限不生效，需要真机签名后验证；同时确认小组件/表盘已经正确添加到主屏或表盘。

### 为什么不能写入「健康」App

确认 iOS「设置 → 隐私与安全性 → 健康」中已授予本 App 写入权限，并在 App 设置页完成健康授权、打开「写入健康数据」。演示数据不会写入健康 App，也不会同步到另一台设备。

### 删除的训练会不会从另一台设备消失

当前同步逻辑是“合并”，逐条删除或按范围批量删除，都不会自动清除另一台设备已有的副本。请在每台设备上分别删除；已写入「健康」App 的记录需要在「健康」App 中单独删除。详见 [隐私政策](PRIVACY.md#数据保留与删除)。

## 功能建议与代码贡献

- 功能建议：在 Issue 中描述使用场景和期望行为，而不只是结论。
- Pull Request 欢迎提交。修改 Swift 文件后，可按 README 中的说明用 `python3 Tools/gen_project.py` 重新生成 Xcode 工程；提交前请运行单元测试。
- 隐私或安全问题：不要公开贴出敏感数据。可以提交一个标题含「隐私/安全」的 Issue，说明大致情况，开发者会回复并协商私密沟通方式。

## 响应说明

本项目由个人在业余时间维护，没有固定的支持 SLA。开发者会尽力定期查看 Issue，但复杂问题可能无法立即回复。对于影响数据安全的严重问题，请优先在 Issue 标题中标注「安全」，以便优先处理。
