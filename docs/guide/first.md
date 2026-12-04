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
- **動かして確認・録画**：iPhone や VMC の動きで確かめられます。→ [iFacialMocap・VMC で動かす・録画](./mocap)
- **VMC 送信**：今の表情を別のアプリに送ります。→ [VMC で送信する](./vmc)
- **表情シート**：表情の一覧画像を作ります。→ [表情シート](./sheet)
- **設定の引き継ぎ**：別のモデルから表情の設定をコピーできます。→ [モデルを読み込む](./load)

### モデルごとの対応表

VRoid Studio で作ったモデルが主な対象です。

| 機能 | VRoid（VRM 0.x） | VRoid（VRM 1.x） | VRoid 以外の VRM |
|---|:---:|:---:|:---:|
| 52 表情の作成 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> ※1 |
| 表情タイプ A / B / C | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-no">×</span> |
| 特殊効果 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> ※2 |
| まばたきの形（閉じ目／にっこり目） | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-no">×</span> |
| 表情の調整・ルック・品質診断 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |
| 動かして確認・録画 | <span class="mark-ok">○</span>  | <span class="mark-ok">○</span>  | <span class="mark-ok">○</span>  |
| 設定の引き継ぎ | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> ※3 |
| VRM の書き出し | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |

※1 モデルにある形状を割り当てます。新しい形状は作りません。<br>
※2 顔の肌と瞳のマテリアルを選ぶと使えます（実験的）。<br>
※3 同じ名前の形状がある表情だけ引き継げます。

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
