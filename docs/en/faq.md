# FAQ

## Can I use models not made with VRoid?

Yes. Choose "No (other)" on the Load screen to assign the model's own shapes to the expressions. → [Preparing non-VRoid models](./guide/generic)

Expression types A / B / C and the blink shape are not available. Special effects can be tried (experimental).

## Special effects cannot be added

Depending on how a model is built — for example when no iris material is found — they cannot be added. For non-VRoid models, try choosing the skin and iris materials again on the Create screen.

## The expression type A / B / C buttons do not appear

They do not appear when:

- "No (other)" was chosen on the Load screen
- the expressions have not been made yet
- the comparison is showing the model the settings were copied from

## Does it work with VRoid models exported with "Delete transparent meshes"?

Yes. The expressions can be made even if vertices were removed or reordered.

## An edited face shows "Some vertices do not match the reference shape"

For models whose face vertices or UVs were changed a lot, the right shapes cannot be made, so creation stops. Create the expressions with the model from before the edits.

## "Windows protected your PC" appears at startup

Press "More info", then "Run anyway" to start the app. → [Requirements and launch](./guide/install)

## "Already open" appears

"Cancel" goes back to the open window. To open another one, choose "Open anyway".

## A VRM with special expressions does not load in VRM Posing Desktop and similar apps

This can happen with VRMs exported with v0.3.0 or earlier. Export again with v0.3.1 or later.

## A VRM with special effects shows a black face in Blender

This can happen with VRMs exported with v0.3.0 or earlier. Export again with v0.3.1 or later.

## The shadows at the mouth corners look strong when the mouth opens

Shadows painted in the original texture stretch with the shape of the mouth. If it bothers you, make the shadow lighter in the texture.

## What is recording and playing back face tracking good for?

It is mainly meant for modelers making or adjusting Perfect Sync for a client.

**How people move their facial muscles, and how far their eyes, mouth and brows move, differs from person to person.**

So an expression a modeler tuned with face tracking of their own face may not turn out as intended for the performer who actually uses the model.

With PerfectSync PreStar, the performer can record face tracking data with iFacialMocap beforehand, and the modeler can load and play back that data.

This makes it possible to **adjust Perfect Sync based on the performer's own facial movement and range of motion**.

Because the same expression data can be replayed again and again, comparing before and after adjustments is easy, and **fewer rounds of handing the model back and forth are needed**.

Being able to adjust expressions close to real use, even without the performer present, is the main benefit of this feature.

## What are the limits of the trial?

These are features of the full version:

- Exporting VRM
- VMC output

Expression sheets and photo images get a "体験版" (trial) watermark.

Everything else works: saving your work, saving and loading settings data (`.psprofile` / `.psclip`) and motion data (`.psmotion`), and receiving from iFacialMocap. Data saved in the trial opens as it is in the full version.
