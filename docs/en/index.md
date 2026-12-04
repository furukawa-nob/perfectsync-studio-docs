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
      text: "Latest: v0.3.19 (2026/12/05)"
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
    details: Add blushes, tehe, heart eyes, tears, squeezed eyes (><) and more — 13 sample expressions and effect sliders. Your own drawings can be effects too.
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

**v0.3.19 (2026/12/05)**

- Webcam wrist fixed; new Jito preset

**v0.3.18 (2026/12/05)**

- No more firewall question at start

**v0.3.17 (2026/12/05)**

- Webcam: "Show tracking as lines"

**v0.3.16 (2026/12/04)**

- The iFacialMocap / VMC panel opens in a window of its own

**v0.3.15 (2026/12/04)**

- Webcam moves like a mirror; new "Calibrate"
- Motion data list with icon buttons

**v0.3.14 (2026/12/04)**

- Fixed the basic tour's step 1

**v0.3.13 (2026/12/04)**

- The top bar shows numbered steps: "1 Load › 2 Create › 3 Adjust"
- The iFacialMocap / VMC panel can become a separate window

**v0.3.12 (2026/12/04)**

- New source "Webcam" (trial): reads expressions, head and hands

**v0.3.11 (2026/12/04)**

- "Move the body a little": the body follows the head slightly
- Fixed hair flying about in the data list thumbnails

**v0.3.10 (2026/12/04)**

- The guided tour shows what to press and what is only to look at
- Faster expression type comparison

**v0.3.9 (2026/12/04)**

- Opening older data adds "ω mouth (both lips)" automatically

**v0.3.8 (2026/12/04)**

- The Manual button in the app settings now opens this manual

**v0.3.7 (2026/12/04)**

- "Quit the app?" now appears only when there are unsaved changes
- ω mouth gets "ω mouth (both lips)", which moves both lips together

**v0.3.6 (2026/12/04)**

- iFacialMocap and VMC are now one button, and the panel can be moved
- Body motion from VMC can be recorded and played back too
- Recordings can also be exported as BVH and VRM Animation (experimental)
- New special effect "Blush – light hatching"; bigger heart eyes
- Fixed "Unsaved changes" appearing right after saving

Earlier changes are in the [Changelog](./changelog).

</div>
</div>
