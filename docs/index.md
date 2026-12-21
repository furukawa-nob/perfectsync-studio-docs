---
layout: page

hero:
  name: PerfectSync PreStar
  text: パーフェクトシンクを簡単設定。
  tagline: VRoidモデルに最適化されたパーフェクトシンク制作ツール。VRoid以外のVRMモデルにも対応し、表情の作成・調整・動作確認・書き出しをひとつのアプリで行えます。
  actions:
    - theme: brand
      text: はじめる
      link: /guide/first
    - theme: alt
      text: よくある質問
      link: /faq
    - theme: alt
      text: BOOTH
      link: https://furukaworks.booth.pm/
    - theme: alt
      text: 最新：v1.2.1（2026/12/21）
      link: /changelog
    - theme: alt
      text: YouTubeで使い方を見る（準備中）
      link: hettps://kari.com

  

features:
  - title: 52 表情を自動で作成
    details: VRoid のモデルなら、顔の形からパーフェクトシンクの 52 表情を自動で作ります。
    link: /guide/create
  - title: 表情タイプ A / B / C
    details: ナチュラル・ダイナミック・バランスの 3 タイプから選べます。作ったあとも、表情ごとに切り替えられます。
    link: /guide/patterns
  - title: 特殊効果
    details: 頬染め・てへ・ハート目・涙・ぎゅっと目（><）など、見本の表情 12 個と効果のスライダーを追加できます。自分で描いた画像も効果として使えます。
    link: /guide/special-effects
  - title: ルック
    details: アウトライン・リムライト・陰影・目の可動域を、VRoid Studio と同じ目盛りで調整できます。顔の法線や口元の線も整えられます。
    link: /guide/look
  - title: 表情シート
    details: 表情の一覧画像を作れます。三面図や写真風のフレームも付けられ、PNG と PDF で書き出せます。
    link: /guide/sheet
  - title: iPhone や VMC で動かして確認・送信
    details: iFacialMocap や VMC Protocol（ほかのアプリ）の動きをそのまま表示。録画して何度でも再生でき、今の表情を VMC で別のアプリへ送ることもできます。
    link: /guide/mocap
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

## 最新の更新

**v1.2.1（2026/12/21）**

- 追加した表情を削除できるように（右クリック →「この表情を削除」）

**v1.2.0（2026/12/18）**

- 他のアプリで特殊効果が黒く見える不具合を修正
- 表情の日本語名をVRMに保存。Unity（UniVRM）で保存し直しても設定が残るように

**v1.0.1（2026/12/12）**

- 自作の特殊効果の値が 0 に戻る不具合、白目が肌を突き抜ける不具合などを修正

**v1.0.0（2026/12/05）**

- 製品版 v1.0.0 になりました

**v0.4.10（2026/12/05）**

- VMC 送信で全身の骨も送るように（Warudo などで T ポーズになる不具合の対応）

**v0.4.9（2026/12/05）**

- iFacialMocap・Webカメラの目線で目が動くように

**v0.4.8（2026/12/05）**

- VRM 1.0 の頭の上下が逆になる不具合を修正
- ルックのボタンを iFacialMocap / VMC の隣に

**v0.4.7（2026/12/05）**

- VRoid Studio ベータ版のモデルを見分けるように

**v0.4.6（2026/12/05）**

- 終了のダイアログに「保存して終了」

**v0.4.4（2026/12/05）**

- iFacialMocap / VMC パネルを右サイドバーに

**v0.4.2（2026/12/05）**

- iFacialMocap と Webカメラの併用（試作）

これまでの変更は [更新履歴](./changelog) にまとめています。

</div>
</div>
