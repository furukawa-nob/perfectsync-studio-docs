---
layout: page

hero:
  name: PerfectSync PreStar
  text: Perfect Sync — просто.
  tagline: "Инструмент для создания Perfect Sync, настроенный под модели VRoid. Работает и с другими моделями VRM: создание, настройка, проверка и экспорт выражений — в одном приложении."
  actions:
    - theme: brand
      text: Начать
      link: /ru/guide/first
    - theme: alt
      text: Частые вопросы
      link: /ru/faq
    - theme: alt
      text: BOOTH
      link: https://furukaworks.booth.pm/
    - theme: alt
      text: "Последняя: v0.3.12 (2026/12/04)"
      link: /ru/changelog
    - theme: alt
      text: Видео на YouTube (скоро)
      link: hettps://kari.com

features:
  - title: 52 выражения автоматически
    details: Для моделей VRoid 52 выражения Perfect Sync создаются по форме лица.
    link: /ru/guide/create
  - title: Типы выражений A / B / C
    details: Три типа на выбор — естественный, динамичный и сбалансированный. Потом можно переключать каждое выражение отдельно.
    link: /ru/guide/patterns
  - title: Спецэффекты
    details: Румянец, «тэхэ», глаза-сердечки, слёзы, зажмуренные глаза (><) и другое — 13 выражений-образцов и ползунки эффектов. Свои рисунки тоже можно сделать эффектами.
    link: /ru/guide/special-effects
  - title: Облик
    details: Контур, контровой свет, тени и диапазон движения глаз — в той же шкале, что и в VRoid Studio. Можно также выровнять нормали лица и линии у рта.
    link: /ru/guide/look
  - title: Лист выражений
    details: Обзорное изображение выражений с разворотом или рамками в стиле фото, экспорт в PNG и PDF.
    link: /ru/guide/sheet
  - title: Проверка с iPhone или VMC и отправка
    details: Показывает движения из iFacialMocap или VMC Protocol (других приложений). Записывайте и воспроизводите сколько угодно, отправляйте текущее выражение в другое приложение по VMC.
    link: /ru/guide/mocap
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

## Последние изменения

**v0.3.12 (2026/12/04)**

- Новый источник «Веб-камера» (проба): выражения, голова и руки

**v0.3.11 (2026/12/04)**

- «Слегка двигать телом»: тело немного следует за головой
- Исправлены разлетающиеся волосы на миниатюрах списка данных

**v0.3.10 (2026/12/04)**

- Тур показывает, где нажимать, а где только смотреть
- Сравнение типов выражений быстрее

**v0.3.9 (2026/12/04)**

- При открытии старых данных автоматически добавляется «Рот ω (обе губы)»

**v0.3.8 (2026/12/04)**

- Кнопка «Руководство» в настройках приложения теперь открывает это руководство

**v0.3.7 (2026/12/04)**

- «Выйти из приложения?» показывается только при несохранённых изменениях
- У рта ω появился «Рот ω (обе губы)», который двигает обе губы сразу

**v0.3.6 (2026/12/04)**

- iFacialMocap и VMC объединены в одну кнопку, панель можно перемещать
- Движения тела из VMC тоже записываются и воспроизводятся
- Записи можно экспортировать в BVH и VRM Animation (экспериментально)
- Новый спецэффект «Румянец — светлая штриховка», глаза-сердечки крупнее
- Исправлено появление «Несохранённые изменения» сразу после сохранения

Прежние изменения — в [истории изменений](./changelog).

</div>
</div>
