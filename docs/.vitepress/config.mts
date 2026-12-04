import {defineConfig} from 'vitepress';

// Published on GitHub Pages under the repository name, e.g. https://<user>.github.io/perfectsync-studio-docs/.
// DOCS_BASE can override it (for example "/" for a custom domain).
const base = process.env.DOCS_BASE || '/perfectsync-studio-docs/';

const guide = [
  {
    text: 'はじめに',
    items: [
      {text: 'PerfectSync PreStar とは', link: '/guide/first'},
      {text: '動作環境と起動', link: '/guide/install'},
      {text: '画面の見かた', link: '/guide/screens'}
    ]
  },
  {
    text: '表情を作る',
    items: [
      {text: 'モデルを読み込む', link: '/guide/load'},
      {text: '表情を作成する', link: '/guide/create'},
      {text: '表情タイプ A / B / C', link: '/guide/patterns'},
      {text: '特殊効果', link: '/guide/special-effects'},
      {text: '特殊効果に自分の画像を使う', link: '/guide/custom-effects'},
      {text: 'VRoid 以外のモデルの準備', link: '/guide/generic'}
    ]
  },
  {
    text: '調整と確認',
    items: [
      {text: '表情を調整する', link: '/guide/edit'},
      {text: 'ルック（見た目の補正）', link: '/guide/look'},
      {text: '品質診断', link: '/guide/quality'},
      {text: 'iFacialMocap・VMC で動かす・録画', link: '/guide/mocap'},
      {text: 'VMC で送信する', link: '/guide/vmc'}
    ]
  },
  {
    text: '保存と書き出し',
    items: [
      {text: '保存と書き出し', link: '/guide/export'},
      {text: '表情シート', link: '/guide/sheet'}
    ]
  },
  {
    text: 'その他',
    items: [
      {text: 'アプリ設定', link: '/guide/settings'},
      {text: 'よくある質問', link: '/faq'},
      {text: '更新履歴', link: '/changelog'}
    ]
  }
];

export default defineConfig({
  base,
  lang: 'ja-JP',
  title: 'PerfectSync PreStar',
  description: 'VRM モデルにパーフェクトシンクの表情を作るアプリ「PerfectSync PreStar」の使い方',
  cleanUrls: false,
  lastUpdated: true,
  head: [['link', {rel: 'icon', href: `${base}logo-eye.png`}]],
  themeConfig: {
    logo: '/logo-eye.png',
    nav: [
      {text: 'ガイド', link: '/guide/first'},
      {text: 'よくある質問', link: '/faq'},
      {text: '更新履歴', link: '/changelog'},
      {text: 'BOOTH', link: 'https://furukaworks.booth.pm/'}
    ],
    sidebar: {'/': guide},
    outline: {level: [2, 3], label: 'このページの内容'},
    docFooter: {prev: '前のページ', next: '次のページ'},
    lastUpdated: {text: '最終更新', formatOptions: {dateStyle: 'medium'}},
    darkModeSwitchLabel: '表示モード',
    lightModeSwitchTitle: 'ライトモードにする',
    darkModeSwitchTitle: 'ダークモードにする',
    sidebarMenuLabel: 'メニュー',
    returnToTopLabel: 'ページの先頭へ',
    langMenuLabel: '言語',
    notFound: {title: 'ページが見つかりません', quote: 'URL が変わったか、ページが移動した可能性があります。', linkText: 'トップへ戻る'},
    search: {
      provider: 'local',
      options: {
        translations: {
          button: {buttonText: '検索', buttonAriaLabel: '検索'},
          modal: {
            noResultsText: '見つかりませんでした',
            resetButtonTitle: 'クリア',
            displayDetails: '詳しく表示',
            footer: {selectText: '選択', navigateText: '移動', closeText: '閉じる'}
          }
        }
      }
    },
    footer: {message: 'PerfectSync PreStar マニュアル', copyright: '© FURUKAWORKS'}
  }
});
