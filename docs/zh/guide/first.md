# 什么是 PerfectSync PreStar

一款为 VRM 模型创建 **Perfect Sync** 表情并导出为 VRM 的 Windows 应用。

Perfect Sync 是把 iPhone 捕捉的 52 种脸部动作（嘴、眼、眉等）直接映射到模型上的机制。可在 Warudo、VSeeFace 等应用中使用。

::: info 关于截图
本手册的截图是日语界面。正文中的按钮名称按应用的中文显示书写。
:::

## 这个应用能做什么

- **自动创建 52 个表情**：VRoid 模型会根据脸部形状自动创建。
- **表情类型**：从 3 种类型中选择动作方式。→ [表情类型 A / B / C](./patterns)
- **特殊效果**：可添加脸红、爱心眼、眼泪等。→ [特殊效果](./special-effects)
- **调整表情**：用滑块逐个调整表情。→ [调整表情](./edit)
- **外观**：修整线条、光照、阴影等外观。→ [外观](./look)
- **质量检查**：一次性找出变形的表情。→ [质量检查](./quality)
- **驱动确认・录制・VMC 发送**：用 iPhone 或 VMC 的动作确认，或把当前表情发送到其他应用。→ [iFacialMocap・VMC](./mocap)
- **表情表**：制作表情一览图。→ [表情表](./sheet)
- **继承设置**：可从其他模型复制表情设置。→ [读取模型](./load)

### 各类模型的支持情况 {#model-support}

主要对象是用 VRoid Studio 制作的模型。“VRM 0.x / 1.x”是用 VRoid Studio 1.x 及以后版本制作的模型，“VRoid 测试版”是用 VRoid Studio 测试版（0.x）制作的模型。

| 功能 | VRM 0.x | VRM 1.x | VRoid 测试版 | VRoid 以外 |
|---|:---:|:---:|:---:|:---:|
| 创建 52 个表情 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> ※4 | <span class="mark-part">△</span> ※1 |
| 表情类型 A / B / C | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-no">×</span> | <span class="mark-no">×</span> |
| 特殊效果 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> ※2 | <span class="mark-part">△</span> ※2 |
| 眨眼形状（闭眼／笑眼） | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-no">×</span> | <span class="mark-no">×</span> |
| 调整表情・外观・质量检查 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |
| 驱动确认・录制 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |
| 继承设置 | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> ※3 | <span class="mark-part">△</span> ※3 |
| 导出 VRM | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |

※1 分配模型已有的形状，不会创建新形状。<br>
※2 选择脸部皮肤和瞳孔的材质后可用（实验性）。<br>
※3 只能继承具有同名形状的表情。<br>
※4 脸部结构与现在的 VRoid 不同，无法自动创建。会改为分配模型自带的形状（眨眼、嘴、眉毛等）（实验性）。

::: details 经过加工的 VRoid 模型参考
| 模型状态 | 支持 |
|---|:---:|
| 用“删除透明网格”导出 | <span class="mark-ok">○</span> |
| 用 HANA APP 等设置了 Perfect Sync 或摇摆物 | <span class="mark-ok">○</span>（在读取界面选择“是（VRoid）”） |
| 用 Blender、Unity 等大幅修改过 | <span class="mark-part">△</span>（如果脸部顶点或 UV 改动很大，可能无法创建） |

此表仅供参考。根据模型的构造，有时可能无法正常运行。
:::

## 操作流程

按顺序进行界面上方的 3 个步骤。

1. **导入**：读取模型。→ [读取模型](./load)
2. **创建**：创建 Perfect Sync 表情。→ [创建表情](./create)
3. **调整**：确认表情，必要时修改。→ [调整表情](./edit)

最后 **保存**，并用 **导出 VRM** 导出。→ [保存与导出](./export)

::: tip 第一次使用时
首次启动时按“开始指南”，会在实际界面上引导操作。之后也可在应用设置中查看。
:::
