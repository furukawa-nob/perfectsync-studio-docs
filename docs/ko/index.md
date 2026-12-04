---
layout: page

hero:
  name: PerfectSync PreStar
  text: 퍼펙트 싱크를 간단하게.
  tagline: VRoid 모델에 최적화된 퍼펙트 싱크 제작 도구. VRoid 이외의 VRM 모델도 지원하며, 표정 생성·조정·동작 확인·내보내기를 하나의 앱에서 할 수 있습니다.
  actions:
    - theme: brand
      text: 시작하기
      link: /ko/guide/first
    - theme: alt
      text: 자주 묻는 질문
      link: /ko/faq
    - theme: alt
      text: BOOTH
      link: https://furukaworks.booth.pm/
    - theme: alt
      text: 최신：v0.3.19 (2026/12/05)
      link: /ko/changelog
    - theme: alt
      text: YouTube에서 사용법 보기(준비 중)
      link: hettps://kari.com

features:
  - title: 52개 표정을 자동 생성
    details: VRoid 모델이라면 얼굴 형태를 바탕으로 퍼펙트 싱크 52개 표정을 자동으로 만듭니다.
    link: /ko/guide/create
  - title: 표정 타입 A / B / C
    details: 내추럴·다이내믹·밸런스 3가지 타입 중에서 고를 수 있습니다. 만든 뒤에도 표정마다 바꿀 수 있습니다.
    link: /ko/guide/patterns
  - title: 특수 효과
    details: 볼 홍조·테헤·하트 눈·눈물·꼭 감은 눈(><) 등 13개의 예시 표정과 효과 슬라이더를 추가할 수 있습니다. 직접 그린 이미지도 효과로 쓸 수 있습니다.
    link: /ko/guide/special-effects
  - title: 룩
    details: 아웃라인·림 라이트·음영·눈의 가동 범위를 VRoid Studio와 같은 눈금으로 조정합니다. 얼굴 노멀과 입가의 선도 다듬을 수 있습니다.
    link: /ko/guide/look
  - title: 표정 시트
    details: 표정 목록 이미지를 만듭니다. 삼면도나 사진풍 프레임을 붙여 PNG와 PDF로 내보낼 수 있습니다.
    link: /ko/guide/sheet
  - title: iPhone이나 VMC로 움직여 확인·송신
    details: iFacialMocap이나 VMC Protocol(다른 앱)의 움직임을 그대로 표시합니다. 녹화해서 몇 번이든 재생할 수 있고, 현재 표정을 VMC로 다른 앱에 보낼 수도 있습니다.
    link: /ko/guide/mocap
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

## 최신 업데이트

**v0.3.19 (2026/12/05)**

- 웹캠 손목 방향 수정, 지토 눈 프리셋 갱신

**v0.3.18 (2026/12/05)**

- 시작할 때의 방화벽 확인을 없앴습니다

**v0.3.17 (2026/12/05)**

- 웹캠에 '트래킹을 선으로 표시' 추가

**v0.3.16 (2026/12/04)**

- iFacialMocap / VMC 패널이 처음부터 별도 창으로 열리도록

**v0.3.15 (2026/12/04)**

- 웹캠을 거울 움직임으로, '캘리브레이션' 추가
- 모션 데이터 목록을 아이콘 버튼으로

**v0.3.14 (2026/12/04)**

- 기본 투어 1단계 표시 수정

**v0.3.13 (2026/12/04)**

- 위쪽 바를 '1 불러오기 › 2 생성 › 3 조정'의 단계 표시로
- iFacialMocap / VMC 패널을 별도 창으로 만들 수 있도록

**v0.3.12 (2026/12/04)**

- 수신 소스에 '웹캠' 추가(시험판). 표정·머리·손을 읽습니다

**v0.3.11 (2026/12/04)**

- '몸도 조금 움직이기': 머리에 맞춰 몸도 조금 움직임
- 데이터 목록 썸네일에서 머리카락이 날뛰던 문제 수정

**v0.3.10 (2026/12/04)**

- 가이드 투어에서 '누를 곳'과 '보기만'을 구분할 수 있게
- 표정 타입 비교를 빠르게

**v0.3.9 (2026/12/04)**

- 오래된 데이터를 열면 'ω 입 (위아래)'를 자동 추가

**v0.3.8 (2026/12/04)**

- 앱 설정의 '설명서' 버튼으로 이 설명서를 열 수 있게 됨

**v0.3.7 (2026/12/04)**

- '앱을 종료하시겠습니까?'는 저장하지 않은 변경 사항이 있을 때만 표시
- ω 입(고양이 입)에 위아래 입술이 함께 움직이는 'ω 입 (위아래)' 추가

**v0.3.6 (2026/12/04)**

- iFacialMocap과 VMC를 하나의 버튼으로 합치고, 패널을 옮길 수 있게 함
- VMC의 몸 움직임도 녹화·재생 가능
- 녹화를 BVH·VRM 애니메이션으로도 내보내기(실험적)
- 특수 효과 '볼 홍조·옅은 사선' 추가, 하트 눈을 크게
- 저장 후 '저장하지 않은 변경 사항'이 표시되던 문제 수정

이전 변경 사항은 [업데이트 내역](./changelog)에 정리되어 있습니다.

</div>
</div>
