# Adjust expressions

On the **Adjust** screen, check the expressions one by one and adjust which BlendShapes they use and how much.

![Adjust screen](/images/edit.webp)

The list of expressions is on the left, the model in the middle and the BlendShapes on the right.

## Expression list (left)

- **Search expressions**: narrows the list by name.
- **Load expressions**: loads saved expressions, or expressions from another model.
- **Add expression · Duplicate expression**: makes a new expression.
- **Sync L/R**: adjusts left and right expressions together. The expression types match on both sides too.
- **Changed**: shows only expressions whose settings you changed (their names turn blue).

Select with the up/down keys and drag to reorder. Right-click for the expression's settings or to save it on its own. An expression you added can be deleted with the delete button in the same dialog (shown as 「この表情を削除」; Undo brings it back). The standard VRM expressions and the 52 perfect sync expressions cannot be deleted, so no button is shown for them.

::: details How Sync L/R works
- The right-side shapes are shown together on the left row (names start with L/R).
- When the types differ between left and right, the right one gets a dotted frame. Press it to match.
:::

## BlendShapes (right)

- Set the amount with the slider or a number. Numbers from -1000 to 1000% are accepted.
- **Ctrl + click** or **↩** resets just that item.
- **Show used only**: shows only what the current expression uses.
- **Same category only**: narrows by category such as eyes or mouth.
- **Reset to defaults / Set all to 0**: resets the current expression as a whole.
- **Change expression type for all**: switches A, B or C at once. → [Expression types A / B / C](./patterns)
- **Blink shape**: makes blinks a "Closed eye" or a "Smiling eye" (VRoid models).

::: details More details
- Negative values and values over 100% are baked into the shapes when exporting.
- **Eye depth**: a BlendShape that moves the irises back. Negative values bring them forward. The overall amount is set in Look. → [Look](./look)
- The ↓↓ / ↑↑ icons, or Alt + click on a heading, open or close all categories.
:::

## Moving the model

| Action | What it does |
|---|---|
| Right-drag | Rotate |
| Left-drag · wheel-drag | Move |
| Wheel | Zoom |

## Shortcuts

| Key | What it does |
|---|---|
| ↑ ↓ | Select an expression |
| Ctrl + Z | Undo |
| Ctrl + Shift + Z | Redo |
| Ctrl + S | Save |
| Ctrl + Shift + S | Save as |
| Ctrl + E | Export VRM |
