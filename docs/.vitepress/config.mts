import {defineConfig, type DefaultTheme} from 'vitepress';

// Published on GitHub Pages under the repository name, e.g. https://<user>.github.io/perfectsync-studio-docs/.
// DOCS_BASE can override it (for example "/" for a custom domain).
const base = process.env.DOCS_BASE || '/perfectsync-studio-docs/';

// The same pages in every language: Japanese at the root, the others under /en/, /ko/, /zh/, /ru/, /de/.
// The language menu also has 自動 / Auto (theme/language.ts picks the reader's language and remembers a choice).
type Words = {
  groups: [string, string, string, string, string];
  pages: Record<string, string>;
  nav: [string, string, string];
  outline: string; prev: string; next: string; updated: string; mode: string; light: string; dark: string;
  menu: string; top: string; lang: string; notFound: [string, string, string];
  search: [string, string, string, string, string, string, string];
  footer: string;
};
const PAGES = [['first', 'install', 'screens'], ['load', 'create', 'patterns', 'special-effects', 'custom-effects', 'generic'], ['edit', 'look', 'quality', 'mocap'], ['export', 'sheet'], ['settings', 'faq', 'changelog']];
const words: Record<string, Words> = {
  ja: {
    groups: ['はじめに', '表情を作る', '調整と確認', '保存と書き出し', 'その他'],
    pages: {first: 'PerfectSync PreStar とは', install: '動作環境と起動', screens: '画面の見かた', load: 'モデルを読み込む', create: '表情を作成する', patterns: '表情タイプ A / B / C', 'special-effects': '特殊効果', 'custom-effects': '特殊効果に自分の画像を使う', generic: 'VRoid 以外のモデルの準備', edit: '表情を調整する', look: 'ルック（見た目の補正）', quality: '品質診断', mocap: 'iFacialMocap・VMC', export: '保存と書き出し', sheet: '表情シート', settings: 'アプリ設定', faq: 'よくある質問', changelog: '更新履歴'},
    nav: ['ガイド', 'よくある質問', '更新履歴'],
    outline: 'このページの内容', prev: '前のページ', next: '次のページ', updated: '最終更新', mode: '表示モード', light: 'ライトモードにする', dark: 'ダークモードにする',
    menu: 'メニュー', top: 'ページの先頭へ', lang: '言語', notFound: ['ページが見つかりません', 'URL が変わったか、ページが移動した可能性があります。', 'トップへ戻る'],
    search: ['検索', '検索', '見つかりませんでした', 'クリア', '詳しく表示', '選択', '移動'],
    footer: 'PerfectSync PreStar マニュアル'
  },
  en: {
    groups: ['Getting started', 'Create expressions', 'Adjust and check', 'Save and export', 'Other'],
    pages: {first: 'What is PerfectSync PreStar', install: 'Requirements and launch', screens: 'Screen layout', load: 'Load a model', create: 'Create expressions', patterns: 'Expression types A / B / C', 'special-effects': 'Special effects', 'custom-effects': 'Your own images for effects', generic: 'Preparing non-VRoid models', edit: 'Adjust expressions', look: 'Look (appearance)', quality: 'Quality check', mocap: 'iFacialMocap & VMC', export: 'Save and export', sheet: 'Expression sheet', settings: 'App settings', faq: 'FAQ', changelog: 'Changelog'},
    nav: ['Guide', 'FAQ', 'Changelog'],
    outline: 'On this page', prev: 'Previous page', next: 'Next page', updated: 'Last updated', mode: 'Appearance', light: 'Switch to light mode', dark: 'Switch to dark mode',
    menu: 'Menu', top: 'Back to top', lang: 'Language', notFound: ['Page not found', 'The address may have changed, or the page has moved.', 'Back to the top'],
    search: ['Search', 'Search', 'No results', 'Clear', 'Show details', 'Select', 'Navigate'],
    footer: 'PerfectSync PreStar manual'
  },
  ko: {
    groups: ['시작하기', '표정 만들기', '조정과 확인', '저장과 내보내기', '기타'],
    pages: {first: 'PerfectSync PreStar란', install: '동작 환경과 실행', screens: '화면 구성', load: '모델 불러오기', create: '표정 생성하기', patterns: '표정 타입 A / B / C', 'special-effects': '특수 효과', 'custom-effects': '특수 효과에 내 이미지 사용', generic: 'VRoid 이외 모델 준비', edit: '표정 조정하기', look: '룩(외형 보정)', quality: '품질 진단', mocap: 'iFacialMocap·VMC', export: '저장과 내보내기', sheet: '표정 시트', settings: '앱 설정', faq: '자주 묻는 질문', changelog: '업데이트 내역'},
    nav: ['가이드', '자주 묻는 질문', '업데이트 내역'],
    outline: '이 페이지의 내용', prev: '이전 페이지', next: '다음 페이지', updated: '최종 업데이트', mode: '표시 모드', light: '라이트 모드로', dark: '다크 모드로',
    menu: '메뉴', top: '맨 위로', lang: '언어', notFound: ['페이지를 찾을 수 없습니다', '주소가 바뀌었거나 페이지가 이동했을 수 있습니다.', '처음으로 돌아가기'],
    search: ['검색', '검색', '결과가 없습니다', '지우기', '자세히 표시', '선택', '이동'],
    footer: 'PerfectSync PreStar 설명서'
  },
  zh: {
    groups: ['入门', '创建表情', '调整与确认', '保存与导出', '其他'],
    pages: {first: '什么是 PerfectSync PreStar', install: '运行环境与启动', screens: '界面说明', load: '读取模型', create: '创建表情', patterns: '表情类型 A / B / C', 'special-effects': '特殊效果', 'custom-effects': '在特殊效果中使用自己的图片', generic: '准备 VRoid 以外的模型', edit: '调整表情', look: '外观（外观修正）', quality: '质量检查', mocap: 'iFacialMocap・VMC', export: '保存与导出', sheet: '表情表', settings: '应用设置', faq: '常见问题', changelog: '更新记录'},
    nav: ['指南', '常见问题', '更新记录'],
    outline: '本页内容', prev: '上一页', next: '下一页', updated: '最后更新', mode: '显示模式', light: '切换到浅色模式', dark: '切换到深色模式',
    menu: '菜单', top: '返回顶部', lang: '语言', notFound: ['找不到页面', '网址可能已更改，或页面已移动。', '返回首页'],
    search: ['搜索', '搜索', '没有找到结果', '清除', '显示详细', '选择', '移动'],
    footer: 'PerfectSync PreStar 手册'
  },
  ru: {
    groups: ['Начало работы', 'Создание выражений', 'Настройка и проверка', 'Сохранение и экспорт', 'Прочее'],
    pages: {first: 'Что такое PerfectSync PreStar', install: 'Требования и запуск', screens: 'Интерфейс', load: 'Загрузка модели', create: 'Создание выражений', patterns: 'Типы выражений A / B / C', 'special-effects': 'Спецэффекты', 'custom-effects': 'Свои изображения для эффектов', generic: 'Подготовка моделей не из VRoid', edit: 'Настройка выражений', look: 'Облик (внешний вид)', quality: 'Проверка качества', mocap: 'iFacialMocap и VMC', export: 'Сохранение и экспорт', sheet: 'Лист выражений', settings: 'Настройки приложения', faq: 'Частые вопросы', changelog: 'История изменений'},
    nav: ['Руководство', 'Частые вопросы', 'История изменений'],
    outline: 'На этой странице', prev: 'Предыдущая', next: 'Следующая', updated: 'Обновлено', mode: 'Оформление', light: 'Светлая тема', dark: 'Тёмная тема',
    menu: 'Меню', top: 'Наверх', lang: 'Язык', notFound: ['Страница не найдена', 'Адрес мог измениться, или страница переехала.', 'На главную'],
    search: ['Поиск', 'Поиск', 'Ничего не найдено', 'Очистить', 'Подробнее', 'Выбрать', 'Перейти'],
    footer: 'Руководство PerfectSync PreStar'
  },
  de: {
    groups: ['Erste Schritte', 'Ausdrücke erstellen', 'Anpassen und prüfen', 'Speichern und exportieren', 'Sonstiges'],
    pages: {first: 'Was ist PerfectSync PreStar', install: 'Systemanforderungen und Start', screens: 'Bildschirmaufbau', load: 'Modell laden', create: 'Ausdrücke erstellen', patterns: 'Ausdruckstypen A / B / C', 'special-effects': 'Spezialeffekte', 'custom-effects': 'Eigene Bilder für Effekte', generic: 'Nicht-VRoid-Modelle vorbereiten', edit: 'Ausdrücke anpassen', look: 'Look (Aussehen)', quality: 'Qualitätsprüfung', mocap: 'iFacialMocap und VMC', export: 'Speichern und exportieren', sheet: 'Ausdrucksbogen', settings: 'App-Einstellungen', faq: 'Häufige Fragen', changelog: 'Änderungsprotokoll'},
    nav: ['Anleitung', 'Häufige Fragen', 'Änderungsprotokoll'],
    outline: 'Auf dieser Seite', prev: 'Vorherige Seite', next: 'Nächste Seite', updated: 'Zuletzt aktualisiert', mode: 'Darstellung', light: 'Zum hellen Modus', dark: 'Zum dunklen Modus',
    menu: 'Menü', top: 'Nach oben', lang: 'Sprache', notFound: ['Seite nicht gefunden', 'Die Adresse hat sich geändert oder die Seite wurde verschoben.', 'Zur Startseite'],
    search: ['Suchen', 'Suchen', 'Keine Ergebnisse', 'Leeren', 'Details anzeigen', 'Auswählen', 'Navigieren'],
    footer: 'Handbuch zu PerfectSync PreStar'
  }
};
const href = (code: string, page: string) => `${code === 'ja' ? '' : '/' + code}${page === 'faq' || page === 'changelog' ? '/' + page : '/guide/' + page}`;
function theme(code: string): DefaultTheme.Config {
  const w = words[code];
  return {
    nav: [
      {text: w.nav[0], link: href(code, 'first')},
      {text: w.nav[1], link: href(code, 'faq')},
      {text: w.nav[2], link: href(code, 'changelog')},
      {text: 'BOOTH', link: 'https://furukaworks.booth.pm/'}
    ],
    sidebar: {[code === 'ja' ? '/' : `/${code}/`]: PAGES.map((group, i) => ({text: w.groups[i], items: group.map(page => ({text: w.pages[page], link: href(code, page)}))}))},
    outline: {level: [2, 3], label: w.outline},
    docFooter: {prev: w.prev, next: w.next},
    lastUpdated: {text: w.updated, formatOptions: {dateStyle: 'medium'}},
    darkModeSwitchLabel: w.mode, lightModeSwitchTitle: w.light, darkModeSwitchTitle: w.dark,
    sidebarMenuLabel: w.menu, returnToTopLabel: w.top, langMenuLabel: w.lang,
    notFound: {title: w.notFound[0], quote: w.notFound[1], linkText: w.notFound[2]},
    footer: {message: w.footer, copyright: '© FURUKAWORKS'}
  };
}
const searchLocale = (code: string) => {
  const s = words[code].search;
  return {translations: {button: {buttonText: s[0], buttonAriaLabel: s[1]}, modal: {noResultsText: s[2], resetButtonTitle: s[3], displayDetails: s[4], footer: {selectText: s[5], navigateText: s[6], closeText: 'Esc'}}}};
};
const CODES = ['ja', 'en', 'ko', 'zh', 'ru', 'de'];

export default defineConfig({
  base,
  title: 'PerfectSync PreStar',
  cleanUrls: false,
  lastUpdated: true,
  head: [['link', {rel: 'icon', href: `${base}logo-eye.png`}]],
  locales: {
    root: {label: '日本語', lang: 'ja-JP', description: 'VRM モデルにパーフェクトシンクの表情を作るアプリ「PerfectSync PreStar」の使い方', themeConfig: theme('ja')},
    en: {label: 'English', lang: 'en-US', link: '/en/', description: 'How to use PerfectSync PreStar, an app that makes Perfect Sync expressions for VRM models', themeConfig: theme('en')},
    ko: {label: '한국어', lang: 'ko-KR', link: '/ko/', description: 'VRM 모델에 퍼펙트 싱크 표정을 만드는 앱 PerfectSync PreStar 사용법', themeConfig: theme('ko')},
    zh: {label: '简体中文', lang: 'zh-CN', link: '/zh/', description: '为 VRM 模型创建 Perfect Sync 表情的应用 PerfectSync PreStar 使用说明', themeConfig: theme('zh')},
    ru: {label: 'Русский', lang: 'ru-RU', link: '/ru/', description: 'Руководство по PerfectSync PreStar — приложению для создания выражений Perfect Sync для моделей VRM', themeConfig: theme('ru')},
    de: {label: 'Deutsch', lang: 'de-DE', link: '/de/', description: 'Anleitung zu PerfectSync PreStar, einer App für Perfect-Sync-Ausdrücke an VRM-Modellen', themeConfig: theme('de')},
    // Not a language: the menu entry that goes back to automatic choice (theme/language.ts handles it).
    auto: {label: '自動 / Auto', lang: 'ja-JP', link: '/?lang=auto'}
  },
  themeConfig: {
    logo: '/logo-eye.png',
    search: {
      provider: 'local',
      options: {...searchLocale('ja'), locales: Object.fromEntries(CODES.filter(c => c !== 'ja').map(c => [c, searchLocale(c)]))}
    }
  }
});
