---
layout: page

hero:
  name: PerfectSync PreStar
  text: Perfect Sync, made easy.
  tagline: A Perfect Sync maker tuned for VRoid models. It also works with other VRM models, and lets you create, adjust, test and export expressions in one app.
  actions:
    - theme: brand
      text: Get started
      link: /en/guide/first
    - theme: alt
      text: FAQ
      link: /en/faq
    - theme: alt
      text: BOOTH
      link: https://furukaworks.booth.pm/
    - theme: alt
      text: "Latest: v1.2.1 (2026/12/21)"
      link: /en/changelog
    - theme: alt
      text: How-to videos on YouTube (coming soon)
      link: hettps://kari.com

features:
  - title: 52 expressions, made automatically
    details: For VRoid models, the 52 Perfect Sync expressions are made from the shape of the face.
    link: /en/guide/create
  - title: Expression types A / B / C
    details: Choose from three types — Natural, Dynamic and Balanced. You can still switch each expression afterwards.
    link: /en/guide/patterns
  - title: Special effects
    details: Add blushes, tehe, heart eyes, tears, squeezed eyes (><) and more — 12 sample expressions and effect sliders. Your own drawings can be effects too.
    link: /en/guide/special-effects
  - title: Look
    details: Adjust outline, rim light, shading and eye movement range on the same scale as VRoid Studio. You can also smooth the face normals and the lines around the mouth.
    link: /en/guide/look
  - title: Expression sheet
    details: Make an overview image of the expressions, with a turnaround or photo-style frames, and export it as PNG or PDF.
    link: /en/guide/sheet
  - title: Test with iPhone or VMC, and send
    details: Shows the motion from iFacialMocap or VMC Protocol (other apps) as it comes. Record it and replay it as often as you like, or send the current expression to another app over VMC.
    link: /en/guide/mocap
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

## Latest updates

**v1.2.1 (2026/12/21)**

- Added expressions can now be deleted (right-click → delete button)

**v1.2.0 (2026/12/18)**

- Fixed special effects looking black in other apps
- Japanese expression names are saved in the VRM; settings survive a re-save by Unity (UniVRM)

**v1.0.1 (2026/12/12)**

- Fixed custom effect values going back to 0, eye whites showing through the skin, and more

**v1.0.0 (2026/12/05)**

- Full version v1.0.0

**v0.4.10 (2026/12/05)**

- VMC output sends every bone (no more T-pose in Warudo)

**v0.4.9 (2026/12/05)**

- The eyes follow the gaze from iFacialMocap and the webcam

**v0.4.8 (2026/12/05)**

- Fixed reversed head up/down on VRM 1.0
- Look button next to iFacialMocap / VMC

**v0.4.7 (2026/12/05)**

- VRoid Studio beta models recognized

**v0.4.6 (2026/12/05)**

- "Save and quit" in the closing dialog

**v0.4.4 (2026/12/05)**

- iFacialMocap / VMC panel in the right side bar

**v0.4.2 (2026/12/05)**

- iFacialMocap and the webcam together (prototype)

Earlier changes are in the [Changelog](./changelog).

</div>
</div>
