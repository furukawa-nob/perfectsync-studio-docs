# iFacialMocap & VMC

Receive motion from the iPhone app "iFacialMocap" or from other apps over VMC Protocol to check your expressions. You can record it and play it back as often as you like, and send the current expression to another app over VMC.

## Opening the panel

On the edit screen, press **iFacialMocap / VMC** in the top bar to open the panel at the top of the right side bar (on other screens it opens just below the button). Receiving and recording are at the top, VMC output at the bottom.

![The iFacialMocap / VMC panel](/images/mocap-panel.webp)

- The button's lamp: green while receiving, red while sending over VMC, and blinking green and red when doing both.
- The BlendShape list continues below the panel. The panel stays at the top also while the Look is open.
- Press **iFacialMocap / VMC** again to close it.
- You can keep working on the edit screen with the panel open.

## Receiving from iFacialMocap

1. Connect the PC and the iPhone to the same Wi-Fi.
2. Choose **iFacialMocap** as the source.
3. Enter the panel's **PC IP** as the destination in iFacialMocap.
4. Set the **Receive port** to the same port as iFacialMocap (49983 by default).
5. Press **Test expressions** to start receiving. Press **Stop test** to stop.

- **iPhone IP (optional)**: if entered, data is accepted only from that iPhone. Usually you can leave it empty.
- The first time a new version receives, Windows Firewall may ask about it. Allow **private networks**.
- **Apply head motion**: moves the head's direction too.
- **Move the body a little**: the body follows the head slightly (it turns a little the same way when the head turns, and leans a little the other way when the head tilts). Change the strength with the slider. A full-body pose (spine included) received over VMC is used instead when present; it works together with the webcam's hands and arms.
- **Gaze**: the received gaze turns the model's eyes (the eye bones), within the Look's eye range. The preview's "Look at camera" takes priority when on.
- **With the webcam (prototype)**: with iFacialMocap as the source, turn on **Apply body pose** to take face and head from iFacialMocap and hands and arms from the webcam. Keep your face in the webcam's view too.

::: warning The port is used by another app
If a red warning appears, close the app using that port (VSeeFace, Warudo, etc.) or change the receive port.
:::

## Receiving over VMC {#vmc-receive}

1. In the sending app, set the destination to this PC (`127.0.0.1` if it is the same PC).
2. Choose **VMC** as the source and match the receive port to the sending app.
3. Press **Test expressions**.

The expressions (Perfect Sync) and the head and eye directions are received. Turn on **Apply body pose** to move the arms, hands and legs too.

::: warning You cannot receive on the port VMC output uses
When receiving and sending on the same PC, change one of the ports.
:::

## Receiving from the webcam (trial) {#webcam}

Even without an iPhone, the PC's webcam can read expressions and the head's direction. It is less precise than an iPhone (iFacialMocap).

1. Choose **Webcam** as the source.
2. Choose the camera under **Camera** (usually "Default camera" is fine).
3. Press **Test expressions**. The first time takes a moment to prepare.

- When your face is in view the status says "receiving"; otherwise it says that no face is found.
- Turn on **Apply body pose** to read the hands and arms too (wrists and fingers included). Arms rest at the sides while a hand is out of view.
- The model moves like a mirror image: turn right and it turns to the right of the screen; raise your left hand and it raises its right hand (on the same side of the screen). Left and right in expressions (winks and so on) follow the same rule.
- Press **Calibrate** (right of **Stop test**) to make the current head direction straight ahead and the current face the neutral face. Face the camera with a neutral face when you press it. It can be pressed only while receiving from the webcam.
- Turn on **Show tracking as lines** to see the face and hands that were read, drawn as lines. The camera image is not shown.
- Recording, playback, export and VMC output work as with iFacialMocap.

::: details More details
- The image never leaves the PC; it is read inside the app.
- It uses Google's MediaPipe (Apache-2.0).
- How near the hand is is estimated from its size in the image.
- If the camera cannot be used, check in Windows Settings (Privacy & security → Camera) that desktop apps may use it.
:::

## Sending over VMC {#vmc-send}

Send the current expression over VMC Protocol to another app, to see how it looks there.

1. Under **VMC output** at the bottom of the panel, set **Destination** and **Port** to match the receiving app (`127.0.0.1` and `39539` by default).
2. Press **Start sending**. Press it again to stop.

The lamp turns red while sending. Motion you receive and recordings you play back are sent along as well.

So that the avatar moves in the receiving app (Warudo and the like), every bone and the hips position are sent along with the expression (as VSeeFace does). Without hand tracking the arms are sent in the same T-pose as the preview.

::: tip If the expression does not move in the receiving app
In Warudo, match the received expression names to the model's expressions under "BlendShapes mapping" of the VMC receiver.
:::

::: info Trial
VMC output is a feature of the full version.
:::

## Recording and playback

- **Record**: records the incoming motion for up to 60 seconds and saves it to the motion data list. Press again to stop.
- **Play** / **Pause**: plays back what you recorded (or imported). **Loop playback** repeats it.
- **Import**: imports a `.psmotion` file.
- **Export**: exports the current recording to a file. → [Export formats](#export-formats)

What is recorded is motion data, not a video. Data recorded with another model plays on the current model too. With "Apply body pose" on for VMC, body motion is recorded as well.

## Motion data list

Press **Data list** in the panel to open the "Motion data list" with your saved recordings.

![Motion data list](/images/recordings-list.webp)

- Thumbnails use the current model. The source (iFacialMocap / VMC) is shown at the top left.
- Click a card to load that recording and play it.
- The icons at the card's bottom right **Rename** (pencil), **Export to file** (arrow up) and **Delete** (bin).
- With **Select** you can pick several and export or delete them together.

<figure>
<video src="/images/recordings-hover.mp4" autoplay loop muted playsinline width="254" height="254" aria-label="Hovering plays the recording inside the thumbnail"></video>
<figcaption>Hover over a thumbnail and the recording plays inside it</figcaption>
</figure>

## Export formats {#export-formats}

| Format | Contains | Use |
|---|---|---|
| PreStar (`.psmotion`) | Expressions, head, eyes, body | Playback in PreStar |
| BVH (`.bvh`) *experimental | Body and head | Blender and others |
| VRM Animation (`.vrma`) *experimental | Body, head, expressions | Software that reads VRMA |

::: warning BVH and VRM Animation are experimental
We cannot promise that other software reads them correctly. Between PreStar installs, use `.psmotion`.
:::

- The skeleton of the model being edited is used.
- iFacialMocap recordings have no body motion, so only the head moves in BVH.
- Expressions in VRM Animation move only if the reading side has expressions with the same names.

::: details More details
- Movement of the hip position is not included.
- In the Blender VRM add-on, the model has to be handled as VRM 1.0.
- Exporting several at once uses `.psmotion`.
:::
