# 表情类型 A / B / C

嘴、眉等动作方式的差异。适用于 VRoid 模型。

| 类型 | 特点 |
|---|---|
| A：自然 | 收敛自然 |
| B：动态 | 幅度大而清晰 |
| C：平衡 | 介于 A 和 B 之间（较小的嘴，带笑意的眼周） |

<figure class="abc-compare">
<video src="/images/abc-types.mp4" poster="/images/abc-types.webp" autoplay loop muted playsinline width="1200" height="416" aria-label="从左到右：A 自然、B 动态、C 平衡的表情对比"></video>
<div class="abc-labels"><span>A：自然</span><span>B：动态</span><span>C：平衡</span></div>
<figcaption>同一个表情从 0% 到 100% 的差异（与应用创建界面中的示例相同）</figcaption>
</figure>

::: details 可切换的形状（19 个）
- 嘴：左右移动、嘟起、横向拉伸、抿紧、下唇内卷、闭合
- 下巴：张开、左右
- 笑容：左右
- 脸颊：鼓起
- 眉毛：内侧上扬、下压（左右）
- 伸舌头

眨眼不在此列。想改变眨眼的感觉时，请使用“眨眼形状”。
:::

## 切换方法

- **创建时**：在创建界面选择。
- **全部一起**：在调整界面右侧的“批量更改表情类型”中按 A・B・C。
- **逐个表情**：按 BlendShape 列表行上显示的 A・B・C。

“左右同步”开启时，左右会一起切换。

## 并排比较 3 种类型 {#compare}

按模型下方的比较按钮，会打开比较菜单。

![比较菜单](/images/compare-menu.webp)

- **不对比**
- **按表情类型对比**：并排显示 A・B・C 3 个模型。
- **与对比用模型并排**：与读取界面中选择的模型并排。
- **添加·更换对比用模型**：可从这里读取用于比较的模型。

![按表情类型对比](/images/abc-compare.webp)

::: warning
用其他工具加入 Perfect Sync 的模型，有时也会显示这些按钮。按下后，那些形状会被替换为本应用的形状。
:::
