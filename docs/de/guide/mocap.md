# iFacialMocap und VMC

Empfangen Sie Bewegungen aus der iPhone-App „iFacialMocap“ oder aus anderen Apps per VMC Protocol und prüfen Sie damit Ihre Ausdrücke. Sie können aufnehmen und beliebig oft abspielen und den aktuellen Ausdruck per VMC an eine andere App senden.

## Panel öffnen

Drücken Sie **iFacialMocap / VMC** in der oberen Leiste. Oben Empfang und Aufnahme, unten VMC senden.

![Das Panel iFacialMocap / VMC](/images/mocap-panel.webp)

- Lampe der Schaltfläche: grün beim Empfangen, rot beim Senden per VMC, abwechselnd grün und rot blinkend bei beidem.
- Ziehen Sie das Panel an einer Stelle, die keine Bedienelement ist (etwa am Griff oben), an den gewünschten Ort.
- Bei geöffnetem Panel können Sie im Anpassen-Bildschirm weiterarbeiten.

## Von iFacialMocap empfangen

1. Verbinden Sie PC und iPhone mit demselben WLAN.
2. Wählen Sie **iFacialMocap** als Quelle.
3. Tragen Sie die **PC IP** aus dem Panel in iFacialMocap als Ziel ein.
4. Stellen Sie den **Empfangsport** wie in iFacialMocap ein (Standard 49983).
5. Drücken Sie **Ausdrücke testen**, um zu empfangen. Mit **Test beenden** stoppen.

- **iPhone-IP (optional)**: wenn eingetragen, werden nur Daten von diesem iPhone angenommen. Meist kann das Feld leer bleiben.
- **Kopfbewegung übernehmen**: bewegt auch die Kopfrichtung.
- **Körper leicht mitbewegen**: der Körper folgt dem Kopf ein wenig (er dreht sich etwas mit und neigt sich etwas zur anderen Seite, wenn der Kopf sich neigt). Die Stärke stellt der Regler ein. Kommt eine Körperpose per VMC, wird diese verwendet.

::: warning Der Port wird von einer anderen App verwendet
Erscheint eine rote Warnung, schließen Sie die App, die den Port nutzt (VSeeFace, Warudo usw.), oder ändern Sie den Empfangsport.
:::

## Per VMC empfangen {#vmc-receive}

1. Stellen Sie in der sendenden App diesen PC als Ziel ein (`127.0.0.1`, wenn es derselbe PC ist).
2. Wählen Sie **VMC Protocol** als Quelle und passen Sie den Empfangsport an die sendende App an.
3. Drücken Sie **Ausdrücke testen**.

Empfangen werden die Ausdrücke (Perfect Sync) sowie Kopf- und Blickrichtung. Mit **Körperpose übernehmen** bewegen sich auch Arme, Hände und Beine.

::: warning Empfang nicht auf dem Port von VMC senden
Wenn auf demselben PC empfangen und gesendet wird, ändern Sie einen der Ports.
:::

## Von der Webcam empfangen (Probe) {#webcam}

Auch ohne iPhone kann die Webcam des PCs Ausdrücke und Kopfrichtung lesen. Sie ist ungenauer als ein iPhone (iFacialMocap).

1. Wählen Sie **Webcam** als Quelle.
2. Wählen Sie unter **Kamera** die Kamera (meist passt „Standardkamera“).
3. Drücken Sie **Ausdrücke testen**. Beim ersten Mal dauert die Vorbereitung einen Moment.

- Ist Ihr Gesicht im Bild, läuft der Empfang; sonst erscheint, dass kein Gesicht gefunden wurde.
- Schalten Sie **Körperpose übernehmen** ein, um auch Hände und Arme (mit Handgelenken und Fingern) zu lesen. Ist eine Hand nicht im Bild, bleibt der Arm unten.
- Aufnahme, Wiedergabe, Export und VMC senden funktionieren wie bei iFacialMocap.

::: details Mehr Details
- Das Bild verlässt den PC nicht; es wird in der App ausgewertet.
- Verwendet wird MediaPipe von Google (Apache-2.0).
- Eine Kamera sieht keine Tiefe, daher werden die Hände in festem Abstand vor dem Körper angenommen.
- Funktioniert die Kamera nicht, prüfen Sie in den Windows-Einstellungen (Datenschutz und Sicherheit → Kamera), ob Desktop-Apps die Kamera verwenden dürfen.
:::

## Per VMC senden {#vmc-send}

Senden Sie den aktuellen Ausdruck per VMC Protocol an eine andere App, um zu sehen, wie er dort aussieht.

1. Stellen Sie unter **VMC senden** unten im Panel **Zieladresse** und **Port** der empfangenden App ein (Standard `127.0.0.1` und `39539`).
2. Drücken Sie **Senden starten**. Erneut drücken zum Stoppen.

Beim Senden leuchtet die Lampe rot. Empfangene Bewegungen und abgespielte Aufnahmen werden mitgesendet.

::: info Testversion
VMC senden ist eine Funktion der Vollversion.
:::

## Aufnehmen und abspielen

- **Aufnehmen**: nimmt die eingehende Bewegung bis zu 60 Sekunden auf und speichert sie in der Datenliste. Erneut drücken zum Stoppen.
- **Abspielen** / **Pause**: spielt Aufgenommenes (oder Importiertes) ab. **Endlos abspielen** wiederholt.
- **Importieren**: importiert eine `.psmotion`-Datei.
- **Exportieren**: exportiert die aktuelle Aufnahme in eine Datei. → [Exportformate](#export-formats)

Aufgenommen werden Bewegungsdaten, kein Video. Mit einem anderen Modell aufgenommene Daten lassen sich auch am aktuellen Modell abspielen. Ist bei VMC „Körperpose übernehmen“ an, wird auch die Körperbewegung aufgenommen.

## Datenliste

Drücken Sie **Datenliste** im Panel, um die gespeicherten Aufnahmen zu sehen.

![Datenliste](/images/recordings-list.webp)

- Vorschaubilder zeigen das aktuelle Modell. Die Quelle (iFacialMocap / VMC) steht oben links.
- Über die Schaltfläche auf der Karte laden Sie eine Aufnahme zum Abspielen.
- Sie können **Umbenennen**, **In Datei exportieren** und **Löschen**.
- Mit **Auswählen** markieren Sie mehrere und exportieren oder löschen sie gemeinsam.

<figure>
<video src="/images/recordings-hover.mp4" autoplay loop muted playsinline width="254" height="254" aria-label="Beim Darüberfahren läuft die Aufnahme im Vorschaubild"></video>
<figcaption>Fahren Sie über ein Vorschaubild, läuft die Aufnahme darin ab</figcaption>
</figure>

## Exportformate {#export-formats}

| Format | Enthält | Verwendung |
|---|---|---|
| PreStar (`.psmotion`) | Ausdrücke, Kopf, Augen, Körper | Abspielen in PreStar |
| BVH (`.bvh`) *experimentell | Körper und Kopf | Blender u. a. |
| VRM-Animation (`.vrma`) *experimentell | Körper, Kopf, Ausdrücke | Software, die VRMA liest |

::: warning BVH und VRM-Animation sind experimentell
Wir können nicht garantieren, dass andere Software sie korrekt liest. Zwischen PreStar-Installationen verwenden Sie `.psmotion`.
:::

- Es wird das Skelett des bearbeiteten Modells verwendet.
- iFacialMocap-Aufnahmen enthalten keine Körperbewegung, daher bewegt sich in BVH nur der Kopf.
- Ausdrücke in der VRM-Animation bewegen sich nur, wenn die lesende Seite gleichnamige Ausdrücke hat.

::: details Mehr Details
- Bewegungen der Hüftposition sind nicht enthalten.
- Im VRM-Add-on für Blender muss das Modell als VRM 1.0 behandelt werden.
- Beim gemeinsamen Export mehrerer Aufnahmen wird `.psmotion` verwendet.
:::
