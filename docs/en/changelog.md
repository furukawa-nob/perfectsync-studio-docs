# Changelog

Changes to the full version (beta test version), newest first.

## v1.2.1 (2026/12/21)

- Added expressions can now be deleted. The expression settings dialog (right-click an expression) has a delete button, shown as 「この表情を削除」. Undo (Ctrl+Z) brings the expression back. → [Adjust expressions](./guide/edit)
- The standard VRM expressions and the 52 perfect sync expressions cannot be deleted (no button is shown). Copies made from them can be deleted.
- New and renamed expressions can no longer use the standard VRM 0.x names (joy, fun, sorrow, a, i, u, e, o).

## v1.2.0 (2026/12/18)

- Fixed: special effects (squeezed eyes, tears of crying and others) could look like black blocks or square bands when the exported VRM was opened in other apps such as VRM Posing Desktop. Export again with v1.2.0 to fix a model.
- The Japanese name given to an expression is now saved in the exported VRM. It comes back when that VRM is opened again or chosen as the model to copy from (VRMs exported with v1.2.0 or later).
- Effects added with "Use my own image" no longer disappear when a VRM saved again by Unity (UniVRM) or another tool is opened (they are named "カスタム1" and so on).
- When a VRM saved again by Unity (UniVRM) or another tool is opened, settings such as Japanese names, expression types and eye depth are put back if the model was exported on the same PC (models exported with v1.2.0 or later; a notice is shown when this happens).
- Fixed: the file grew every time a VRM saved again by Unity (UniVRM) or another tool was exported.

## v1.0.1 (2026/12/12)

- Fixed: the values of effects added with "Use my own image" went back to 0 when work was continued from saved data.
- On models whose eye whites show through the skin, the whites are now kept inside the skin (fixed automatically when the model is opened).
- Fixed: an outline appeared at the neck seam of exported VRoid models when the head tilted back.
- Squeezed eyes: fixed a thin line above the eyes and the marks overlapping the hair beside the eyes. Eye shadow painted above the eyelid is hidden as well.
- Fixed: a gap line at the neck seam in expression types B and C when the jaw moves sideways (jawLeft / jawRight).

## v1.0.0 (2026/12/05)

- Full version v1.0.0. Some labels changed.

## v0.4.10 (2026/12/05)

- Less flicker in the webcam gaze.
- VMC output now sends every bone and the hips position as well as the expression, so an avatar in Warudo and similar apps no longer stands in a T-pose sunk into the floor. → [Sending over VMC](./guide/mocap#vmc-send)

## v0.4.9 (2026/12/05)

- The gaze from iFacialMocap and the webcam now turns the eyes (the eye bones), within the Look's eye range. The preview's "Look at camera" takes priority when on.
- The Look button's frame lights up while the Look is open.

## v0.4.8 (2026/12/05)

- Fixed the head's up/down and tilt being reversed on VRM 1.0 models.
- Head motion and the webcam's face and hands follow more quickly.
- The **Look** button now stands on its own left of iFacialMocap / VMC (edit screen only). → [Look](./guide/look)
- The iFacialMocap / VMC panel stays at the top of the right side bar, also while the Look is open.

## v0.4.7 (2026/12/05)

- Models made with the VRoid Studio beta (0.x) are recognized and shown as such. The 52 expressions cannot be made automatically, but the model's own shapes can be used. → [Support by model](./guide/first)
- Fixed a wrong note that special effects were unavailable for non-VRoid VRM 1.0 models.
- The iFacialMocap / VMC panel and the Look panel get a light tint each.

## v0.4.6 (2026/12/05)

- The closing dialog now offers "Save and quit", "Quit without saving" and "Cancel".
- The guided tour follows the current screens.

## v0.4.5 (2026/12/05)

- The iFacialMocap / VMC panel in the right side bar shows everything without scrolling, and slides open and shut.

## v0.4.4 (2026/12/05)

- On the edit screen the iFacialMocap / VMC panel opens at the top of the right side bar (no separate window any more).
- The gaze BlendShapes (eyeLook) move twice as far (for newly made expressions).
- The special expression Pokan (blank eyes) is no longer added to new expressions (models that have it keep it).

## v0.4.3 (2026/12/05)

- When hand and arm poses are received, "Move the body a little" no longer turns the arms.
- With iFacialMocap and the webcam together, the webcam's state is shown.

## v0.4.2 (2026/12/05)

- Webcam: the back of the hand can face the camera.
- iFacialMocap and the webcam can be used together (prototype): face and head from iFacialMocap, hands and arms from the webcam. → [Receiving from the webcam](./guide/mocap#webcam)

## v0.4.1 (2026/12/05)

- Webcam: fixed the hand's direction with the back of the hand to the camera and with the thumb folded (peace sign).

## v0.4.0 (2026/12/05)

- The Jito (half-closed eyes) shape was remade; its preset now has brows, a slight smile and a blush.
- VRoid models edited in Unity and the like can use the VRoid features (mouth outline, eye depth, special effects…) with "Adjust the current expressions".
- Fixed received expressions and head motion stopping during the hidden effects.

## v0.3.23 (2026/12/05)

- Webcam: fixed the arms crossing when only one hand is in view.
- Webcam: the hands keep being tracked for 3 seconds while the face is hidden.

## v0.3.22 (2026/12/05)

- Fixed the iFacialMocap / VMC window sometimes filling the screen.

## v0.3.21 (2026/12/05)

- Webcam hands: fixed fingers not straightening, the thumb bending the wrong way and tracking stopping in front of the face.
- Webcam hands: how near the hand is is estimated from its size in the image.

## v0.3.20 (2026/12/05)

- The cards under "Continue with a recent model" now fill the row to the right edge.

## v0.3.19 (2026/12/05)

- Fixed the wrist turning the wrong way with the webcam.
- The iFacialMocap / VMC window now has a fixed size (its height follows the contents).
- Fixed the lamp on the top-bar button not lighting while the panel is in its own window.
- The Jito (half-closed eyes) preset now has brows, a slight smile and a blush.
- Fixed the display names of special expressions (Blush, Heart eyes…) missing from the list after reopening an exported VRM.

## v0.3.18 (2026/12/05)

- Fixed Windows Firewall asking at every start of the app.

## v0.3.17 (2026/12/05)

- New "Show tracking as lines" for the webcam: the face and hands that were read, drawn as lines (the camera image is not shown). → [Receiving from the webcam](./guide/mocap#webcam)
- "Calibrate" now also takes the current face as the neutral face.
- The iFacialMocap / VMC window's height now follows its contents.

## v0.3.16 (2026/12/04)

- Pressing "iFacialMocap / VMC" in the top bar now opens the panel in a window of its own, always near the top right of the app's window. The "separate window" button inside the panel is gone. → [iFacialMocap / VMC](./guide/mocap)
- Fixed the panel sometimes reaching past the edge of a small window.

## v0.3.15 (2026/12/04)

- The webcam now moves the model like a mirror image: head direction, hands and left/right expressions (winks and so on). → [Receiving from the webcam](./guide/mocap#webcam)
- New "Calibrate" button for the webcam: makes the current head direction straight ahead.
- With the webcam, "Move the body a little" now works together with "Apply body pose".
- The "Data list" dialog is now the "Motion data list": click a card to load it; rename, export and delete are icon buttons.
- In the BlendShape list, rows such as Overdrive_88_150 show the original BlendShape and the factor (e.g. mouthFrownLeft ×150%).

## v0.3.14 (2026/12/04)

- Fixed the basic tour's step 1 card covering the "Load another VRM" button.

## v0.3.13 (2026/12/04)

- The top bar's Load · Create · Adjust are now numbered steps: "1 Load › 2 Create › 3 Adjust". The current step is blue; finished ones are green.
- The iFacialMocap / VMC panel can become a separate window (button at its top right) and go outside the app's window. → [iFacialMocap & VMC](./guide/mocap)
- Fixed the screen flickering when switching the source.
- In the data list, recordings from the webcam get the chip "WebCam".
- In the Look panel, "Look", "Normal and mouth corrections", "Shading check" and "Easy normal adjustment" fold with ▼; "Mouth outline" now sits inside Easy normal adjustment.

## v0.3.12 (2026/12/04)

- New source "Webcam" in the iFacialMocap / VMC panel (trial): reads expressions (all 52) and the head's direction from the PC's webcam. → [Receiving from the webcam](./guide/mocap#webcam)
- With the webcam, "Apply body pose" also reads the hands and arms (wrists and fingers included) (trial).

## v0.3.11 (2026/12/04)

- New "Move the body a little" in the iFacialMocap / VMC panel (on, 50% by default). The body turns slightly with the head and leans slightly the other way when the head tilts.
- "iPhone IP" and "Apply body pose" are always shown in the panel (greyed out when they do not apply), so switching the source no longer resizes the panel.
- Fixed hair and other swaying parts flying about in the data list thumbnails.
- Data loaded during the feature tour now plays right away.
- Step 1 of the basic tour no longer moves on by itself after loading a model; load again if needed, then press "Next".

## v0.3.10 (2026/12/04)

- Guided tour cards now say "Press inside the frame", "Look only" and so on. Places to press get a glowing frame, look-only places a dotted one, and pressing something the guide does not allow says so.
- Fixed the "iFacialMocap / VMC" and "VMC output" steps of the feature tour for the combined panel ("target not found").
- In the basic tour, opening another model from "Recent models" now returns to the model you loaded first when you press "Next".
- The expression type comparison opens faster, with a loading indicator in the middle of the screen while it is being prepared.

## v0.3.9 (2026/12/04)

- Opening data made with v0.3.6 or earlier (with only the upper and lower lip ω mouth) now adds "ω mouth (both lips)" automatically. No other BlendShape is renumbered.

## v0.3.8 (2026/12/04)

- The **Manual** button under "Support" in the app settings now opens this manual.

## v0.3.7 (2026/12/04)

- "Quit the app?" on closing now appears only when there are unsaved changes. With no model open, nothing changed since opening, or right after saving, the app simply closes.
- ω mouth (cat mouth) gets "ω mouth (both lips)", which moves both lips together. → [Create expressions](./guide/create)

## v0.3.6 (2026/12/04)

### iFacialMocap & VMC

- iFacialMocap and VMC output in the top bar are now one button, "iFacialMocap / VMC". The panel can be dragged anywhere. → [iFacialMocap & VMC](./guide/mocap)
- The button's lamp: green while receiving, red while sending over VMC, blinking green and red when doing both.
- With "Apply body pose" on for VMC, body motion can be recorded and played back too.
- Recordings can also be exported as BVH (body and head) and VRM Animation `.vrma` (body, head, expressions) (experimental). → [Export formats](./guide/mocap#export-formats)
- Recordings in the data list show their source (iFacialMocap / VMC).

### Special effects and Adjust screen

- New special effect "Blush – light hatching".
- Hearts in heart eyes are 1.35 times bigger.
- When reordering expressions by dragging, a line shows where it will go.
- The compare menu heading is now "Add or change reference model".
- The BlendShape list scrolls smoothly too.
- Tidied the positions and spacing of buttons and frames on the Adjust and Load screens.

### Fixes

- Fixed "Unsaved changes" appearing after returning from Save as.
- Lightened some effects that stuttered.

## v0.3.5 (2026/12/03)

- With Sync L/R on, expression types (A / B / C) match between left and right BlendShapes (including shapes whose names are not a left/right pair).
- With Sync L/R on, the BlendShape list shows the right-side shapes on the left row. When the types differ, the right side's choice has a dotted frame.
- Fixed the iris looking cut off behind the eyelid when looking up at the half-lidded stare from below.
- Saved data list: clicking a card loads that data (the "Load this data" button is gone).
- Reference models can be loaded from the "Compare" menu on the Adjust screen (from a VRM file or from saved data). → [Expression types A / B / C](./guide/patterns#compare)

## v0.3.4 (2026/12/03)

- Remade the half-lidded stare (VRoid models). The upper eyelid becomes one straight line from end to end, and the iris is cut flat at the top. The lower eyelid keeps the model's usual shape.
- The lid height of the half-lidded stare now follows how open the eye is, not the iris size (to open it more, set the expression strength to 80% or so).

## v0.3.3 (2026/12/02)

### VMC receiving

- Receiving over VMC Protocol. Set the source in the iFacialMocap panel to "VMC Protocol" to receive Perfect Sync expressions and head and eye directions from other apps (receive port 39539 by default). → [iFacialMocap & VMC](./guide/mocap)
- Body pose (arms, hands, legs and so on) can be applied too ("Apply body pose" on/off; not recorded).
- Expressions and head/eye motion received over VMC can be recorded and played back like iFacialMocap.
- You cannot receive on the same port as VMC output (you would receive your own values).

### Gaze, pause, data list

- Models without gaze BlendShapes (eyeLook) now move their eyes with the gaze from iFacialMocap or VMC. Eye movement is saved in recordings too.
- The "Pause" button is always shown next to "Play" (usable while receiving and while playing a recording).
- Choosing a recording in the data list loads and plays it right away.

### Loading, special effects

- "Adjust the current expressions" also asks whether to add special effects. You can add only special effects to models that got Perfect Sync in another app.
- Fixed the ends of eyelashes and eyeline sometimes remaining outside the eye corners with squeezed eyes (><).

### Look, expression sheet

- Look is now ordered "Eye depth → Look → Normal and mouth corrections", each in its own frame (Eye depth starts closed).
- The "Overall eye depth" slider shows changes live while dragging.
- Fixed a shadow tending to stay in the middle of the chin with Easy normal adjustment at 80% or so (the correction is stronger only at the centre of the chin).
- Opening the expression sheet while playing or receiving motion now makes it with a front-facing face without head, eye or body motion.
- The expression sheet window is wider.

### Other

- "Check now" in the app settings shows the result (such as "This version is the latest") next to the button.
- "Don't remind me about this version" in the update notice is a bigger button.
- Fixed drop-down lists in the app settings stretching across the whole screen.

## v0.3.2 (2026/12/02)

### Eye depth

- Eye depth set in expressions in VRoid Studio is shown as the value of the "Eye depth" BlendShape (the look does not change). It can be adjusted per expression and is copied when carrying settings over.
- Look gets "Overall eye depth" (moves the eyes back by the same amount in every expression) and "Set each expression’s eye depth to 0". → [Look](./guide/look)

### Special expressions, BlendShapes

- New special expressions "Squeezed eyes (><)", "Blank stare eyes" and "Half-lidded stare" (trial; 13 special expressions in all).
- Opening a VRoid model adds the helper BlendShape "Hide eye lines (lashes, eyeline)" (used by the special expressions above).
- BlendShape number fields accept -1000 to 1000% (negative values and values over 100% are baked into the shapes when exporting VRM).
- With "Same category only", while a basic expression such as joy or anger is selected, the list is narrowed by the category of the BlendShape you touched last.

### Improvements and fixes

- The new-version notice appears in the middle of the screen at startup.
- Confirmation dialogs now always put the action button on the left and Cancel / Back / Later on the right.
- Special effects went back inside the face mesh, so the BlendShape list does not grow a lot in VRM Posing Desktop and similar apps.
- Fixed "Overdrive_…" entries piling up in the BlendShape list with every export.
- Clearer explanation when "materials are missing" appears for models edited in Unity and similar.
- Changed some wording on the Load screen.
- Fixed the model view turning black after the quality check.
- Fixed the lower part of the sobbing tears getting jagged on models with round cheeks.
- Fixed Perfect Sync expressions failing to be made for models exported from VRoid Studio around 2021.

## v0.3.1 (2026/11/28)

### Special effects

- New "Use your own image": replace special effect images and add your own drawings as new effects (with an alignment texture to export).
- Skin images you draw are also put on the eyelids (the eyeline part) automatically.
- Special effect images are saved in the VRM and in your work data, and come back when you reopen it.
- Pale now also tints the eyelids, eyelashes, eyeline and eyebrows blue-grey. Fixed unpainted spots and edges on the eyelids.
- Fixed the inner-corner side of pooled tears getting jagged.
- A dialog appears when special effects cannot be added (Cancel / Back to the Load screen).
- Fixed the face turning black when a VRM with special effects is opened in Blender (VRM add-on).
- Fixed VRMs with special expressions failing to load in VRM Posing Desktop and similar (UniVRM's VRM 1.0 loading).
- Fixed the shapes of special expressions (such as excited) going missing in exported VRMs, leaving the mouth closed.
- Fixed a special expression (teary eyes) showing as "Edited" right after making the expressions.

### Making and adjusting expressions

- New BlendShape "ω mouth (cat mouth)".
- BlendShape rows get a ↩ button that resets just that item, and a hint about Ctrl+click.
- Switching the expression type with Sync L/R on switches the other side too.
- Expressions loaded from settings data show their names in blue (edited).
- Fixed special expressions and adjusted expressions returning to their created values when saved data was opened with "Continue".
- "Deformation pattern" is now called "Expression type" everywhere (the Load expressions screen, the compare menu, the comparison view).

### Look

- Fixed lines not coming back after setting "Reduce mouth outline" to 0% or pressing "Reset correction".
- The mouth correction items are now "Reduce mouth outline (mask strength)" and "Mask area width / height / vertical position", and "Highlight mask area" was added.

### Expression sheet

- The turnaround can use an A pose or T pose, and the views (front, left side, right side, back) can be chosen.
- The "Turnaround" items are grouped and greyed out until "Add a turnaround" is on.
- Fields that do not apply are greyed out when no frame is chosen or with "All on one page".
- Lists such as "Frame" are no longer cut off at the bottom of the screen.
- The default title follows the language setting.
- Zoom is now a number box. Dialog input fields have the same text size and height as the rest of the screen.

### Other

- For general VRMs, the Create screen shows guidance when no iris material is found.
- "材質" is now called "マテリアル" (material) everywhere.
- On the Load screen, "Exported settings file" is now "Load settings data"; in Save, "Export expression data" is now "Export settings data".
- Added and revised guided tour explanations (mouth correction, Ctrl+click, the compare menu and more).

## v0.3.0 (2026/11/27)

- The app is now called "PerfectSync PreStar". Start it with "PerfectSync PreStar.exe"; the app itself is inside app-files.
- Tears are a little bigger and stand out more (tears pooled on the lower eyelid were added).
- Non-VRoid VRMs can get special effects once you choose the face skin and iris materials (experimental).
- Right-click a recent model to "Show in Explorer", "Rename" or "Delete from history". A VRM that can no longer be found can be opened by pointing to its new place.
- Fixed VRMs exported by some tools failing to open with "GLB chunk length is invalid".
- Expression sheet: photo-style frames show the photo larger. Setting groups start open.
- Settings files for a single expression use the `.psclip` extension (a whole character is `.psprofile`).
- Starting the app again while it is open shows the "Already open" confirmation.
