---
layout: page

hero:
  name: PerfectSync PreStar
  text: 轻松设置 Perfect Sync。
  tagline: 专为 VRoid 模型优化的 Perfect Sync 制作工具。也支持 VRoid 以外的 VRM 模型，在一个应用中完成表情的创建、调整、动作确认和导出。
  actions:
    - theme: brand
      text: 开始使用
      link: /zh/guide/first
    - theme: alt
      text: 常见问题
      link: /zh/faq
    - theme: alt
      text: BOOTH
      link: https://furukaworks.booth.pm/
    - theme: alt
      text: 最新：v1.2.1（2026/12/21）
      link: /zh/changelog
    - theme: alt
      text: 在 YouTube 观看教程（准备中）
      link: hettps://kari.com

features:
  - title: 自动创建 52 个表情
    details: 如果是 VRoid 模型，会根据脸部形状自动创建 Perfect Sync 的 52 个表情。
    link: /zh/guide/create
  - title: 表情类型 A / B / C
    details: 可从自然、动态、平衡 3 种类型中选择。创建后也能按表情逐个切换。
    link: /zh/guide/patterns
  - title: 特殊效果
    details: 可添加脸红、てへ、爱心眼、眼泪、紧闭眼（><）等 12 个示例表情和效果滑块。自己画的图片也能作为效果使用。
    link: /zh/guide/special-effects
  - title: 外观
    details: 以与 VRoid Studio 相同的刻度调整轮廓线、边缘光、阴影和眼睛活动范围。还能修整脸部法线和嘴部的线条。
    link: /zh/guide/look
  - title: 表情表
    details: 制作表情一览图。可加入三视图或照片风格的边框，并导出为 PNG 和 PDF。
    link: /zh/guide/sheet
  - title: 用 iPhone 或 VMC 驱动确认、发送
    details: 直接显示来自 iFacialMocap 或 VMC Protocol（其他应用）的动作。可录制并反复播放，也能通过 VMC 把当前表情发送到其他应用。
    link: /zh/guide/mocap
---

<script setup>
import {VPButton, VPHomeFeatures} from 'vitepress/theme';
</script>

<div class="home-top">
<section class="ps-hero">
<div class="ps-hero-glow" aria-hidden="true"></div>
<img class="ps-lockup ps-lockup-light" src="/prestar-logo.png" :alt="$frontmatter.hero.name" width="1312" height="330">
<img class="ps-lockup ps-lockup-dark" src="/prestar-logo-dark.png" :alt="$frontmatter.hero.name" width="1312" height="330">
<h1 class="ps-title">{{ $frontmatter.hero.text }}</h1>
<p class="ps-tagline">{{ $frontmatter.hero.tagline }}</p>
<div class="ps-actions">
<VPButton v-for="a in $frontmatter.hero.actions" :key="a.text" tag="a" size="medium" :theme="a.theme" :text="a.text" :href="a.link" />
</div>
</section>
<VPHomeFeatures />
<div class="home-news vp-doc">

## 最新更新

**v1.2.1（2026/12/21）**

- 现在可以删除添加的表情（右键 → 删除按钮）

**v1.2.0（2026/12/18）**

- 修复在其他应用中特殊效果显示为黑色的问题
- 表情的日文名保存到 VRM；经 Unity（UniVRM）重新保存后设置也会保留

**v1.0.1（2026/12/12）**

- 修复自制特殊效果数值变回 0、眼白穿出皮肤等问题

**v1.0.0（2026/12/05）**

- 成为正式版 v1.0.0

**v0.4.10（2026/12/05）**

- VMC 发送也发送全身骨骼（应对 Warudo 中的 T 姿势）

**v0.4.9（2026/12/05）**

- iFacialMocap 和网络摄像头的视线会转动眼睛

**v0.4.8（2026/12/05）**

- 修正 VRM 1.0 头部上下相反的问题
- 外观按钮移到 iFacialMocap / VMC 旁边

**v0.4.7（2026/12/05）**

- 能识别 VRoid Studio 测试版的模型

**v0.4.6（2026/12/05）**

- 退出对话框新增“保存并退出”

**v0.4.4（2026/12/05）**

- iFacialMocap / VMC 面板移到右侧边栏

**v0.4.2（2026/12/05）**

- 同时使用 iFacialMocap 和网络摄像头（试作）

以往的更改请见[更新记录](./changelog)。

</div>
</div>
