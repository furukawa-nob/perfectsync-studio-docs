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
      text: 最新：v0.3.19（2026/12/05）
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
    details: 頬染め・てへ・ハート目・涙・ぎゅっと目（><）など、見本の表情 13 個と効果のスライダーを追加できます。自分で描いた画像も効果として使えます。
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

**v0.3.19（2026/12/05）**

- Webカメラの手首の向きを修正、ジト目のプリセットを更新

**v0.3.18（2026/12/05）**

- 起動時のファイアウォールの確認をなくしました

**v0.3.17（2026/12/05）**

- Webカメラに「トラッキングを線で表示」を追加

**v0.3.16（2026/12/04）**

- iFacialMocap / VMC パネルが最初から別ウィンドウで開くように

**v0.3.15（2026/12/04）**

- Webカメラを鏡の動きに、「キャリブレーション」を追加
- モーションデータ一覧をアイコンのボタンに

**v0.3.14（2026/12/04）**

- 基本ツアーのステップ1の表示を修正

**v0.3.13（2026/12/04）**

- 上のバーを「1 読込 › 2 作成 › 3 調整」のステップ表示に
- iFacialMocap / VMC パネルを別ウィンドウにできるように

**v0.3.12（2026/12/04）**

- 受信元に「Webカメラ」を追加（試作）。表情・頭・手を読み取ります

**v0.3.11（2026/12/04）**

- 頭の動きに合わせて体も少し動く「体も少し動かす」
- データ一覧のサムネイルで髪が暴れる不具合を修正

**v0.3.10（2026/12/04）**

- ガイドツアーで「押す場所」と「見るだけ」が分かるように
- 表情タイプの比較表示を早く

**v0.3.9（2026/12/04）**

- 古いデータを開くと「ω口（上下）」を自動で追加

**v0.3.8（2026/12/04）**

- アプリ設定の「マニュアル」ボタンから、このマニュアルを開けるように

**v0.3.7（2026/12/04）**

- 「アプリを終了しますか？」は、保存していない変更があるときだけ出るように
- ω口（猫口）に、上下一緒に動く「ω口（上下）」を追加

**v0.3.6（2026/12/04）**

- iFacialMocap と VMC を 1 つのボタンにまとめ、パネルを動かせるように
- VMC の体の動きも録画・再生できるように
- 録画を BVH・VRMアニメーションでも書き出せるように（実験的）
- 特殊効果「頬染め・斜線薄め」、ハート目を大きく
- 保存後に「未保存の変更があります」と出る不具合を修正

これまでの変更は [更新履歴](./changelog) にまとめています。

</div>
</div>
