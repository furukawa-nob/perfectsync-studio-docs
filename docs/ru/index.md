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
      text: "Последняя: v1.2.1 (2026/12/21)"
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
    details: Румянец, «тэхэ», глаза-сердечки, слёзы, зажмуренные глаза (><) и другое — 12 выражений-образцов и ползунки эффектов. Свои рисунки тоже можно сделать эффектами.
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

**v1.2.1 (2026/12/21)**

- Добавленные выражения теперь можно удалять (правый щелчок → кнопка удаления)

**v1.2.0 (2026/12/18)**

- Исправлено: спецэффекты выглядели чёрными в других приложениях
- Японские названия выражений сохраняются в VRM; настройки переживают пересохранение в Unity (UniVRM)

**v1.0.1 (2026/12/12)**

- Исправлены сброс значений своих эффектов в 0, белки глаз сквозь кожу и другое

**v1.0.0 (2026/12/05)**

- Полная версия v1.0.0

**v0.4.10 (2026/12/05)**

- Отправка VMC передаёт все кости (без T-позы в Warudo)

**v0.4.9 (2026/12/05)**

- Глаза следуют за взглядом из iFacialMocap и с веб-камеры

**v0.4.8 (2026/12/05)**

- Исправлен перевёрнутый наклон головы на VRM 1.0
- Кнопка облика рядом с iFacialMocap / VMC

**v0.4.7 (2026/12/05)**

- Распознаются модели из бета-версии VRoid Studio

**v0.4.6 (2026/12/05)**

- «Сохранить и выйти» в диалоге закрытия

**v0.4.4 (2026/12/05)**

- Панель iFacialMocap / VMC в правой боковой панели

**v0.4.2 (2026/12/05)**

- iFacialMocap и веб-камера вместе (прототип)

Прежние изменения — в [истории изменений](./changelog).

</div>
</div>
