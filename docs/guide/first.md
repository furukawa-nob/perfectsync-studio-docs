# PerfectSync PreStar とは

VRM モデルに **パーフェクトシンク** の表情を作って、VRM として書き出す Windows アプリです。

パーフェクトシンクは、iPhone の顔の動き 52 種類（口・目・眉など）を、そのままモデルに映す仕組みです。Warudo や VSeeFace などのアプリで使えます。

## このアプリで出来ること

- **52 表情の自動作成**：VRoid のモデルなら、顔の形から自動で作ります。
- **表情タイプ**：動き方を 3 タイプから選べます。→ [表情タイプ A / B / C](./patterns)
- **特殊効果**：頬染め・ハート目・涙などを足せます。→ [特殊効果](./special-effects)
- **表情の調整**：表情ごとにスライダーで調整します。→ [表情を調整する](./edit)
- **ルック**：線・光・かげなどの見た目を整えます。→ [ルック](./look)
- **品質診断**：表情の崩れをまとめて探します。→ [品質診断](./quality)
- **動かして確認・録画・VMC 送信**：iPhone や VMC の動きで確かめたり、今の表情を別のアプリに送ったりできます。→ [iFacialMocap・VMC](./mocap)
- **表情シート**：表情の一覧画像を作ります。→ [表情シート](./sheet)
- **設定の引き継ぎ**：別のモデルから表情の設定をコピーできます。→ [モデルを読み込む](./load)

### モデルごとの対応表

VRoid Studio で作ったモデルが主な対象です。「VRM 0.x / 1.x」は VRoid Studio 1.x 以降で作ったモデル、「VRoid ベータ版」は VRoid Studio ベータ版（0.x）で作ったモデルです。

| 機能 | VRM 0.x | VRM 1.x | VRoid ベータ版 | VRoid 以外 |
|---|:---:|:---:|:---:|:---:|
| 52 表情の作成 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> ※4 | <span class="mark-part">△</span> ※1 |
| 表情タイプ A / B / C | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-no">×</span> | <span class="mark-no">×</span> |
| 特殊効果 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> ※2 | <span class="mark-part">△</span> ※2 |
| まばたきの形（閉じ目／にっこり目） | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-no">×</span> | <span class="mark-no">×</span> |
| 表情の調整・ルック・品質診断 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |
| 動かして確認・録画 | <span class="mark-ok">○</span>  | <span class="mark-ok">○</span>  | <span class="mark-ok">○</span> | <span class="mark-ok">○</span>  |
| 設定の引き継ぎ | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> ※3 | <span class="mark-part">△</span> ※3 |
| VRM の書き出し | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |

※1 モデルにある形状を割り当てます。新しい形状は作りません。<br>
※2 顔の肌と瞳のマテリアルを選ぶと使えます（実験的）。<br>
※3 同じ名前の形状がある表情だけ引き継げます。<br>
※4 顔の作りが今の VRoid と違うため、自動では作れません。モデルにある形状（まばたき・口・眉など）を割り当てます（実験的）。

::: details 加工した VRoid モデルの目安
| モデルの状態 | 対応 |
|---|:---:|
| 「透明メッシュを削除」して書き出した | <span class="mark-ok">○</span> |
| HANA APP などでパーフェクトシンクや揺れものを設定した | <span class="mark-ok">○</span>（読込画面で「はい（VRoid）」を選びます） |
| Blender・Unity などで大きく改変した | <span class="mark-part">△</span>（顔の頂点や UV を大きく変えていると作れないことがあります） |

表は目安です。モデルの作りによっては、正しく動かないことがあります。
:::

## 作業の流れ

画面の上の 3 つのステップを順に進めます。

1. **読込**：モデルを読み込みます。→ [モデルを読み込む](./load)
2. **作成**：パーフェクトシンクの表情を作ります。→ [表情を作成する](./create)
3. **調整**：表情を確かめて、必要なら直します。→ [表情を調整する](./edit)

最後に **保存** し、**VRMを書き出す** で書き出します。→ [保存と書き出し](./export)

::: tip はじめて使うとき
初回の起動で出る「ガイドを開始」を押すと、実際の画面で操作を案内します。あとからはアプリ設定で見られます。
:::
