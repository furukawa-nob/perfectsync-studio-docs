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
      text: 最新：v0.3.19（2026/12/05）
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
    details: 可添加脸红、てへ、爱心眼、眼泪、紧闭眼（><）等 13 个示例表情和效果滑块。自己画的图片也能作为效果使用。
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

**v0.3.19（2026/12/05）**

- 修正网络摄像头的手腕朝向，更新半眯眼预设

**v0.3.18（2026/12/05）**

- 启动时不再出现防火墙确认

**v0.3.17（2026/12/05）**

- 网络摄像头新增“以线条显示跟踪”

**v0.3.16（2026/12/04）**

- iFacialMocap / VMC 面板从一开始就以独立窗口打开

**v0.3.15（2026/12/04）**

- 网络摄像头改为镜像动作，新增“校准”
- 动作数据列表改为图标按钮

**v0.3.14（2026/12/04）**

- 修正基础导览第 1 步的显示

**v0.3.13（2026/12/04）**

- 上方栏改为“1 导入 › 2 创建 › 3 调整”的步骤显示
- iFacialMocap / VMC 面板可以变成独立窗口

**v0.3.12（2026/12/04）**

- 接收来源新增“网络摄像头”（试用），读取表情、头部和手

**v0.3.11（2026/12/04）**

- “身体也稍微动”：身体随头部稍微动
- 修正了数据列表缩略图中头发乱飞的问题

**v0.3.10（2026/12/04）**

- 引导教程中能分清“要按的位置”和“仅查看”
- 表情类型对比更快

**v0.3.9（2026/12/04）**

- 打开旧数据时自动添加“ω嘴（上下）”

**v0.3.8（2026/12/04）**

- 可从应用设置的“手册”按钮打开本手册

**v0.3.7（2026/12/04）**

- “要退出应用吗？”只在有未保存的更改时显示
- ω嘴（猫嘴）新增上下唇一起动的“ω嘴（上下）”

**v0.3.6（2026/12/04）**

- iFacialMocap 和 VMC 合并为一个按钮，面板可以移动
- VMC 的身体动作也能录制和播放
- 录制内容也能导出为 BVH 和 VRM 动画（实验性）
- 特殊效果新增“脸红・淡斜线”，爱心眼变大
- 修正了保存后仍显示“有未保存的更改”的问题

以往的更改请见[更新记录](./changelog)。

</div>
</div>
