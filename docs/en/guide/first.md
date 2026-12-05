# What is PerfectSync PreStar

A Windows app that makes **Perfect Sync** expressions for a VRM model and exports it as VRM.

Perfect Sync passes the 52 kinds of face movement an iPhone tracks (mouth, eyes, brows and so on) straight to the model. Apps such as Warudo and VSeeFace use it.

::: info About the screenshots
The pictures in this manual show the app in Japanese. Button names in the text follow the app's English display.
:::

## What the app can do

- **52 expressions made automatically**: for VRoid models, made from the shape of the face.
- **Expression types**: choose how the face moves from three types. → [Expression types A / B / C](./patterns)
- **Special effects**: add blushes, heart eyes, tears and more. → [Special effects](./special-effects)
- **Adjusting expressions**: fine-tune each expression with sliders. → [Adjust expressions](./edit)
- **Look**: tidy up lines, light and shading. → [Look](./look)
- **Quality check**: finds broken expressions in one go. → [Quality check](./quality)
- **Testing with motion, recording, VMC output**: check with motion from an iPhone or VMC, or send the current expression to another app. → [iFacialMocap & VMC](./mocap)
- **Expression sheet**: makes an overview image of the expressions. → [Expression sheet](./sheet)
- **Carrying settings over**: copy expression settings from another model. → [Load a model](./load)

### Support by model {#model-support}

Models made with VRoid Studio are the main target. “VRM 0.x / 1.x” are models made with VRoid Studio 1.x or later; “VRoid beta” are models made with the VRoid Studio beta (0.x).

| Feature | VRM 0.x | VRM 1.x | VRoid beta | Other VRM |
|---|:---:|:---:|:---:|:---:|
| Making the 52 expressions | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> *4 | <span class="mark-part">△</span> *1 |
| Expression types A / B / C | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-no">×</span> | <span class="mark-no">×</span> |
| Special effects | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> *2 | <span class="mark-part">△</span> *2 |
| Blink shape (closed eye / smiling eye) | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-no">×</span> | <span class="mark-no">×</span> |
| Adjusting, Look, quality check | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |
| Testing with motion, recording | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |
| Carrying settings over | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> *3 | <span class="mark-part">△</span> *3 |
| Exporting VRM | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |

*1 Assigns shapes the model already has. No new shapes are made.<br>
*2 Available once you choose the face skin and iris materials (experimental).<br>
*3 Only expressions whose shapes have the same names are carried over.<br>
*4 The face is built differently from today’s VRoid, so the expressions cannot be made automatically. The model’s own shapes (blinks, mouth, brows and so on) are assigned instead (experimental).

::: details Edited VRoid models — a rough guide
| State of the model | Support |
|---|:---:|
| Exported with "Delete transparent meshes" | <span class="mark-ok">○</span> |
| Perfect Sync or swaying parts set up with HANA APP or similar | <span class="mark-ok">○</span> (choose "Yes (VRoid)" on the Load screen) |
| Heavily edited in Blender, Unity, etc. | <span class="mark-part">△</span> (if the face vertices or UVs changed a lot, the expressions may not be made) |

This is only a guide. Depending on how a model is built, it may not work correctly.
:::

## Workflow

Go through the three steps at the top of the screen in order.

1. **Load**: load a model. → [Load a model](./load)
2. **Create**: make the Perfect Sync expressions. → [Create expressions](./create)
3. **Adjust**: check the expressions and fix them where needed. → [Adjust expressions](./edit)

Finally **Save**, then export with **Export VRM**. → [Save and export](./export)

::: tip The first time
Press "Start guide" when the app starts for the first time, and it walks you through the real screens. You can see it again later from the app settings.
:::
