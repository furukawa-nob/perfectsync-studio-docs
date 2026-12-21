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
      text: 최신：v1.2.1 (2026/12/21)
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
    details: 볼 홍조·테헤·하트 눈·눈물·꼭 감은 눈(><) 등 12개의 예시 표정과 효과 슬라이더를 추가할 수 있습니다. 직접 그린 이미지도 효과로 쓸 수 있습니다.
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

**v1.2.1 (2026/12/21)**

- 추가한 표정을 삭제할 수 있게 되었습니다(오른쪽 클릭 → 삭제 버튼)

**v1.2.0 (2026/12/18)**

- 다른 앱에서 특수 효과가 검게 보이는 문제를 수정
- 표정의 일본어 이름을 VRM에 저장. Unity(UniVRM)에서 다시 저장해도 설정이 남도록

**v1.0.1 (2026/12/12)**

- 직접 만든 특수 효과의 값이 0으로 돌아가는 문제, 흰자위가 피부를 뚫는 문제 등을 수정

**v1.0.0 (2026/12/05)**

- 정식판 v1.0.0이 되었습니다

**v0.4.10 (2026/12/05)**

- VMC 송신에서 전신 뼈도 보내도록(Warudo T 포즈 대응)

**v0.4.9 (2026/12/05)**

- iFacialMocap·웹캠 시선으로 눈이 움직이도록

**v0.4.8 (2026/12/05)**

- VRM 1.0 머리 위아래 반대 문제 수정
- 룩 버튼을 iFacialMocap / VMC 옆으로

**v0.4.7 (2026/12/05)**

- VRoid Studio 베타판 모델 구별

**v0.4.6 (2026/12/05)**

- 종료 대화 상자에 "저장하고 종료"

**v0.4.4 (2026/12/05)**

- iFacialMocap / VMC 패널을 오른쪽 사이드바에

**v0.4.2 (2026/12/05)**

- iFacialMocap과 웹캠 함께 사용(시험판)

이전 변경 사항은 [업데이트 내역](./changelog)에 정리되어 있습니다.

</div>
</div>
