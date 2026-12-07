---
title: "iOS 客户端教程：Shadowrocket（小火箭）、Stash 与 sing-box 安装、订阅导入与分流配置"
description: "指导 iPhone 与 iPad 用户使用 Shadowrocket、Stash 与 sing-box 完成机场订阅导入、VPN 描述文件授权、规则模式与多网络切换优化。"
publishedAt: 2026-12-05
updatedAt: 2026-12-07
category: "iOS 教程"
platform: "iOS"
tags: ["Shadowrocket", "Stash", "sing-box", "iOS", "iPhone", "VPN客户端"]
coverImage: "/images/articles/glacier-cover-1200.webp"
coverAlt: "iOS VPN 客户端配置指南"
schemaType: "HowTo"
sourceAttribution: "编辑分析"
readingTime: "9 分钟"
howToSteps:
  - name: "准备海外 Apple ID 并下载官方正版客户端"
    text: "登录非中国区 App Store，搜索下载正版 Shadowrocket、Stash 或 sing-box，切勿安装来路不明的共享描述文件。"
  - name: "复制订阅链接并导入客户端"
    text: "在服务商控制台复制订阅地址，打开 Shadowrocket 点击右上角“+”，类型选择 Subscribe，粘贴 URL 并保存。"
  - name: "允许添加系统 VPN 配置"
    text: "首次打开连接开关时，在系统弹窗中点击“允许”并通过 Face ID / Touch ID 授权写入 VPN 描述文件。"
  - name: "切换为“配置（Config）”规则模式并测速选节点"
    text: "在全局路由中选择“配置（Config）”以实现国内外自动分流，点击“连通性测试”选择低延迟节点。"
---

**适用系统**：iOS 15+ / iPadOS 15+（iPhone / iPad）。
**常见兼容客户端**：**Shadowrocket（小火箭）**、**Stash**（兼容 Clash 规则集）、**sing-box**。

## 一、软件准备与订阅导入

1. **购买/下载正版 App**：Shadowrocket 与 Stash 均需在海外区 App Store 获取正版授权；注意区分仿冒高仿 App。
2. **导入订阅**：在机场官网（如 [边缘节点](/brands/edgenova/)、[神行加速](/brands/shenxing/)）点击「导入 Shadowrocket」或手动复制订阅链接，在 Shadowrocket 首页右上角点击 `+` -> 类型选 `Subscribe` -> 粘贴 URL 后点击完成。

## 二、规则模式与按需连接

- **全局路由 -> 配置（Config）**：推荐日常使用“配置”模式，自动按规则分流国内直连与海外代理流量。
- **按需连接（On Demand）**：可在 Shadowrocket「设置 -> 按需连接」中配置 Wi-Fi 与蜂窝网络切换时自动重连。

## 三、常见问题与故障排查（FAQ）

- **添加 VPN 配置时弹出失败或反复跳转设置？** 检查系统是否安装了其他冲突的企业级描述文件，或重启手机后重新触发 Face ID 授权。
- **Wi-Fi 切到 5G 后短暂断流怎么办？** 可测试开启客户端“按需连接”，或优先选用对移动网络切换友好的协议（参见 [代理协议解析](/knowledge/vpn-protocols-explained/)）。
