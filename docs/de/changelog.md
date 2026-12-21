# Änderungsprotokoll

Änderungen der Vollversion (Betatestversion), neueste zuerst.

## v1.2.1 (2026/12/21)

- Hinzugefügte Ausdrücke können jetzt gelöscht werden. Der Dialog mit den Ausdruckseinstellungen (Rechtsklick auf einen Ausdruck) hat eine Löschen-Schaltfläche, angezeigt als 「この表情を削除」. Rückgängig (Strg+Z) stellt den Ausdruck wieder her. → [Ausdrücke anpassen](./guide/edit)
- Die Standardausdrücke von VRM und die 52 Perfect-Sync-Ausdrücke können nicht gelöscht werden (es wird keine Schaltfläche angezeigt). Kopien davon können gelöscht werden.
- Neue und umbenannte Ausdrücke können die Standardnamen von VRM 0.x (joy, fun, sorrow, a, i, u, e, o) nicht mehr verwenden.

## v1.2.0 (2026/12/18)

- Behoben: Spezialeffekte (zugekniffene Augen, Tränen beim Weinen und andere) konnten wie schwarze Blöcke oder eckige Streifen aussehen, wenn das exportierte VRM in anderen Apps wie VRM Posing Desktop geöffnet wurde. Mit v1.2.0 erneut exportieren, um ein Modell zu korrigieren.
- Der japanische Name eines Ausdrucks wird jetzt im exportierten VRM gespeichert. Er kommt zurück, wenn dieses VRM erneut geöffnet oder als Quelle zum Übernehmen gewählt wird (VRMs, die mit v1.2.0 oder neuer exportiert wurden).
- Mit „Eigenes Bild verwenden“ hinzugefügte Effekte verschwinden nicht mehr, wenn ein von Unity (UniVRM) oder einem anderen Werkzeug neu gespeichertes VRM geöffnet wird (sie heißen dann „カスタム1“ usw.).
- Beim Öffnen eines von Unity (UniVRM) oder einem anderen Werkzeug neu gespeicherten VRM werden Einstellungen wie japanische Namen, Ausdruckstypen und Augentiefe wiederhergestellt, wenn das Modell auf demselben PC exportiert wurde (Modelle, die mit v1.2.0 oder neuer exportiert wurden; dabei erscheint ein Hinweis).
- Behoben: Die Datei wurde bei jedem Export eines von Unity (UniVRM) oder einem anderen Werkzeug neu gespeicherten VRM größer.

## v1.0.1 (2026/12/12)

- Behoben: Die Werte von Effekten, die mit „Eigenes Bild verwenden“ hinzugefügt wurden, sprangen auf 0 zurück, wenn aus gespeicherten Daten weitergearbeitet wurde.
- Bei Modellen, deren Augenweiß durch die Haut scheint, bleibt das Augenweiß jetzt innerhalb der Haut (wird beim Öffnen des Modells automatisch korrigiert).
- Behoben: Bei exportierten VRoid-Modellen erschien an der Halsnaht eine Umrisslinie, wenn der Kopf nach hinten geneigt wurde.
- Zugekniffene Augen: eine dünne Linie über den Augen und die Überlagerung der Haare neben den Augen behoben. Lidschatten oberhalb des Lids wird ebenfalls verdeckt.
- Behoben: eine Spaltlinie an der Halsnaht bei den Ausdruckstypen B und C, wenn sich der Kiefer seitwärts bewegt (jawLeft / jawRight).

## v1.0.0 (2026/12/05)

- Vollversion v1.0.0. Einige Bezeichnungen geändert.

## v0.4.10 (2026/12/05)

- Weniger Flackern beim Blick von der Webcam.
- VMC senden schickt jetzt neben dem Ausdruck alle Knochen und die Hüftposition mit, damit der Avatar in Warudo u. Ä. nicht mehr in T-Pose im Boden steckt. → [Per VMC senden](./guide/mocap#vmc-send)

## v0.4.9 (2026/12/05)

- Der Blick von iFacialMocap und der Webcam dreht jetzt die Augen (die Augenknochen), im Augenbereich des Looks. „In die Kamera schauen“ in der Vorschau hat Vorrang, wenn eingeschaltet.
- Der Rahmen der Look-Schaltfläche leuchtet, solange der Look offen ist.

## v0.4.8 (2026/12/05)

- Behoben: Bei VRM-1.0-Modellen waren Kopf auf/ab und Neigung vertauscht.
- Kopfbewegung sowie Gesicht und Hände von der Webcam folgen schneller.
- Die Schaltfläche **Look** steht jetzt einzeln links neben iFacialMocap / VMC (nur im Bearbeitungsbildschirm). → [Look](./guide/look)
- Das Panel iFacialMocap / VMC bleibt oben in der rechten Seitenleiste, auch bei offenem Look.

## v0.4.7 (2026/12/05)

- Modelle aus der VRoid Studio Beta (0.x) werden erkannt und so angezeigt. Die 52 Ausdrücke können nicht automatisch erstellt werden, aber die eigenen Formen des Modells lassen sich nutzen. → [Unterstützung je Modell](./guide/first)
- Behoben: falscher Hinweis, Spezialeffekte seien für Nicht-VRoid-Modelle mit VRM 1.0 nicht verfügbar.
- Das Panel iFacialMocap / VMC und das Look-Panel sind leicht eingefärbt.

## v0.4.6 (2026/12/05)

- Der Schließen-Dialog bietet jetzt „Speichern und beenden“, „Ohne Speichern beenden“ und „Abbrechen“.
- Die geführte Tour folgt den aktuellen Bildschirmen.

## v0.4.5 (2026/12/05)

- Das Panel iFacialMocap / VMC in der rechten Seitenleiste zeigt alles ohne Scrollen und gleitet auf und zu.

## v0.4.4 (2026/12/05)

- Im Bearbeitungsbildschirm öffnet sich das Panel iFacialMocap / VMC oben in der rechten Seitenleiste (kein eigenes Fenster mehr).
- Die Blick-BlendShapes (eyeLook) bewegen sich doppelt so weit (bei neu erstellten Ausdrücken).
- Der Spezialausdruck Pokan (leere Augen) wird neuen Ausdrücken nicht mehr hinzugefügt (vorhandene bleiben).

## v0.4.3 (2026/12/05)

- Werden Hand- und Armposen empfangen, dreht „Körper leicht mitbewegen“ die Arme nicht mehr.
- Bei iFacialMocap und Webcam zusammen wird der Zustand der Webcam angezeigt.

## v0.4.2 (2026/12/05)

- Webcam: Der Handrücken kann zur Kamera zeigen.
- iFacialMocap und Webcam zusammen (Prototyp): Gesicht und Kopf von iFacialMocap, Hände und Arme von der Webcam. → [Von der Webcam empfangen](./guide/mocap#webcam)

## v0.4.1 (2026/12/05)

- Webcam: Handrichtung mit Handrücken zur Kamera und mit eingeklapptem Daumen (Peace-Zeichen) behoben.

## v0.4.0 (2026/12/05)

- Die Form „Jito“ (halb geschlossene Augen) wurde neu gemacht; die Vorlage hat jetzt Brauen, ein leichtes Lächeln und Erröten.
- In Unity u. Ä. bearbeitete VRoid-Modelle können mit „Aktuelle Ausdrücke anpassen“ die VRoid-Funktionen (Mundkontur, Augentiefe, Spezialeffekte …) nutzen.
- Behoben: Während der versteckten Effekte hielten empfangene Ausdrücke und Kopfbewegung an.

## v0.3.23 (2026/12/05)

- Webcam: Behoben, dass sich die Arme kreuzten, wenn nur eine Hand im Bild ist.
- Webcam: Die Hände werden 3 Sekunden weiterverfolgt, wenn das Gesicht verdeckt ist.

## v0.3.22 (2026/12/05)

- Behoben: Das Fenster iFacialMocap / VMC füllte manchmal den Bildschirm.

## v0.3.21 (2026/12/05)

- Webcam-Hände: Behoben, dass Finger sich nicht streckten, der Daumen falsch knickte und das Tracking vor dem Gesicht abbrach.
- Webcam-Hände: Der Abstand der Hand wird aus ihrer Größe im Bild geschätzt.

## v0.3.20 (2026/12/05)

- Die Karten unter „Mit einem zuletzt verwendeten Modell weitermachen“ füllen die Zeile bis zum rechten Rand.

## v0.3.19 (2026/12/05)

- Behoben: Mit der Webcam drehte sich das Handgelenk falsch.
- Das Fenster iFacialMocap / VMC hat jetzt eine feste Größe (die Höhe folgt dem Inhalt).
- Behoben: Die Lampe der Schaltfläche in der oberen Leiste leuchtete nicht, wenn das Panel ein eigenes Fenster war.
- Die Vorlage „Jito“ (halb geschlossene Augen) hat jetzt Brauen, ein leichtes Lächeln und Erröten.
- Behoben: Nach dem erneuten Öffnen einer exportierten VRM fehlten die Anzeigenamen der Spezialausdrücke (Erröten, Herzaugen …) in der Liste.

## v0.3.18 (2026/12/05)

- Behoben: Die Windows-Firewall fragte bei jedem Start der App nach.

## v0.3.17 (2026/12/05)

- Neu für die Webcam: „Tracking als Linien zeigen“ – gelesenes Gesicht und Hände als Linien (das Kamerabild wird nicht gezeigt). → [Von der Webcam empfangen](./guide/mocap#webcam)
- „Kalibrieren“ nimmt jetzt auch das jetzige Gesicht als neutrales Gesicht.
- Die Höhe des Fensters iFacialMocap / VMC folgt dem Inhalt.

## v0.3.16 (2026/12/04)

- „iFacialMocap / VMC“ in der oberen Leiste öffnet das Panel jetzt gleich in einem eigenen Fenster, immer nahe der oberen rechten Ecke des App-Fensters. Die Schaltfläche „eigenes Fenster“ im Panel entfällt. → [iFacialMocap / VMC](./guide/mocap)
- Behoben: In einem kleinen Fenster ragte das Panel manchmal über den Rand.

## v0.3.15 (2026/12/04)

- Die Webcam bewegt das Modell jetzt wie ein Spiegelbild: Kopfrichtung, Hände und links/rechts in Ausdrücken (Zwinkern usw.). → [Von der Webcam empfangen](./guide/mocap#webcam)
- Neue Schaltfläche „Kalibrieren“ für die Webcam: macht die jetzige Kopfrichtung zur Geradeausrichtung.
- Mit der Webcam wirkt „Körper leicht mitbewegen“ jetzt auch zusammen mit „Körperpose übernehmen“.
- Der Dialog „Datenliste“ heißt jetzt „Bewegungsdatenliste“: Klick auf eine Karte lädt sie; Umbenennen, Exportieren und Löschen sind Symbole.
- In der BlendShape-Liste zeigen Zeilen wie Overdrive_88_150 das ursprüngliche BlendShape und den Faktor (z. B. mouthFrownLeft ×150%).

## v0.3.14 (2026/12/04)

- Behoben: Die Karte in Schritt 1 der Grundtour verdeckte die Schaltfläche „Andere VRM laden“.

## v0.3.13 (2026/12/04)

- „Laden · Erstellen · Anpassen“ in der oberen Leiste sind jetzt nummerierte Schritte: „1 Laden › 2 Erstellen › 3 Anpassen“. Der aktuelle Schritt ist blau, erledigte sind grün.
- Das Panel iFacialMocap / VMC kann ein eigenes Fenster werden (Schaltfläche oben rechts) und außerhalb des App-Fensters liegen. → [iFacialMocap und VMC](./guide/mocap)
- Flackern beim Wechsel der Quelle behoben.
- In der Datenliste tragen Webcam-Aufnahmen den Chip „WebCam“.
- Im Look-Bereich lassen sich „Look“, „Normalen- und Mundkorrektur“, „Schatten prüfen“ und „Einfache Normalenanpassung“ mit ▼ einklappen; „Mundkontur“ liegt jetzt in der einfachen Normalenanpassung.

## v0.3.12 (2026/12/04)

- Neue Quelle „Webcam“ im Panel iFacialMocap / VMC (Probe): liest Ausdrücke (alle 52) und Kopfrichtung von der PC-Webcam. → [Von der Webcam empfangen](./guide/mocap#webcam)
- Mit der Webcam liest „Körperpose übernehmen“ auch Hände und Arme (mit Handgelenken und Fingern) (Probe).

## v0.3.11 (2026/12/04)

- Neu im Panel iFacialMocap / VMC: „Körper leicht mitbewegen“ (standardmäßig an, 50%). Der Körper dreht sich etwas mit dem Kopf und neigt sich etwas zur anderen Seite, wenn der Kopf sich neigt.
- „iPhone-IP“ und „Körperpose übernehmen“ sind im Panel immer sichtbar (ausgegraut, wenn nicht nutzbar), daher ändert sich die Panelgröße beim Wechsel der Quelle nicht mehr.
- Behoben: Haare und andere Schwingteile flogen in den Vorschaubildern der Datenliste umher.
- Während der Funktionstour geladene Daten werden sofort abgespielt.
- Schritt 1 der Grundtour geht nach dem Laden eines Modells nicht mehr von selbst weiter; bei Bedarf neu laden und „Weiter“ drücken.

## v0.3.10 (2026/12/04)

- Karten der geführten Tour zeigen jetzt „Drücke im Rahmen“, „Nur ansehen“ usw. Zu drückende Stellen bekommen einen leuchtenden Rahmen, reine Ansichtsstellen einen gestrichelten; wer etwas drückt, das die Anleitung nicht erlaubt, bekommt einen Hinweis.
- Die Schritte „iFacialMocap / VMC“ und „VMC senden“ der Funktionstour an das zusammengelegte Panel angepasst („Ziel nicht gefunden“).
- Wird in der Grundtour unter „Zuletzt verwendete Modelle“ ein anderes Modell geöffnet, kehrt „Weiter“ zum zuerst geladenen Modell zurück.
- Der Vergleich der Ausdruckstypen öffnet schneller; während der Vorbereitung erscheint in der Bildschirmmitte eine Ladeanzeige.

## v0.3.9 (2026/12/04)

- Beim Öffnen von Daten aus v0.3.6 oder älter (mit nur Ober- und Unterlippe beim ω-Mund) wird „ω-Mund (beide Lippen)“ automatisch hinzugefügt. Andere BlendShapes werden nicht umnummeriert.

## v0.3.8 (2026/12/04)

- Die Schaltfläche **Handbuch** unter „Support“ in den App-Einstellungen öffnet jetzt dieses Handbuch.

## v0.3.7 (2026/12/04)

- „App beenden?“ beim Schließen erscheint nur noch bei ungespeicherten Änderungen. Ist kein Modell geöffnet, wurde seit dem Öffnen nichts geändert oder gerade gespeichert, schließt die App einfach.
- Der ω-Mund (Katzenmund) bekommt „ω-Mund (beide Lippen)“, der beide Lippen zusammen bewegt. → [Ausdrücke erstellen](./guide/create)

## v0.3.6 (2026/12/04)

### iFacialMocap und VMC

- iFacialMocap und VMC senden in der oberen Leiste sind jetzt eine Schaltfläche „iFacialMocap / VMC“. Das Panel lässt sich beliebig verschieben. → [iFacialMocap und VMC](./guide/mocap)
- Lampe der Schaltfläche: grün beim Empfangen, rot beim Senden per VMC, abwechselnd blinkend bei beidem.
- Ist bei VMC „Körperpose übernehmen“ an, lassen sich auch Körperbewegungen aufnehmen und abspielen.
- Aufnahmen lassen sich auch als BVH (Körper und Kopf) und VRM-Animation `.vrma` (Körper, Kopf, Ausdrücke) exportieren (experimentell). → [Exportformate](./guide/mocap#export-formats)
- Aufnahmen in der Datenliste zeigen ihre Quelle (iFacialMocap / VMC).

### Spezialeffekte und Anpassen-Bildschirm

- Neuer Spezialeffekt „Erröten – leichte Schraffur“.
- Die Herzen in den Herzaugen sind 1,35-mal größer.
- Beim Umsortieren von Ausdrücken per Ziehen zeigt eine Linie die Zielposition.
- Die Überschrift im Vergleichsmenü heißt jetzt „Referenzmodell hinzufügen/ändern“.
- Auch die BlendShape-Liste scrollt sanft.
- Position und Abstände von Schaltflächen und Rahmen im Anpassen- und Ladebildschirm überarbeitet.

### Fehlerbehebungen

- „Ungespeicherte Änderungen“ nach der Rückkehr aus „Speichern unter“ behoben.
- Einige ruckelnde Effekte entlastet.

## v0.3.5 (2026/12/03)

- Bei aktivem L/R synchron stimmen die Ausdruckstypen (A / B / C) zwischen linken und rechten BlendShapes überein (auch bei Formen, deren Namen kein Links/Rechts-Paar bilden).
- Bei aktivem L/R synchron zeigt die BlendShape-Liste die Formen der rechten Seite in der linken Zeile. Unterscheiden sich die Typen, hat die Auswahl rechts einen gestrichelten Rahmen.
- Behoben: Beim Blick von unten auf den halbgeschlossenen Blick wirkte die Iris hinter dem Lid abgeschnitten.
- Gespeicherte Daten: Ein Klick auf eine Karte lädt die Daten (die Schaltfläche „Diese Daten laden“ entfällt).
- Referenzmodelle lassen sich über das Menü „Vergleich“ im Anpassen-Bildschirm laden (aus einer VRM-Datei oder aus gespeicherten Daten). → [Ausdruckstypen A / B / C](./guide/patterns#compare)

## v0.3.4 (2026/12/03)

- Halbgeschlossenen Blick neu gemacht (VRoid-Modelle). Das Oberlid wird eine gerade Linie von Ende zu Ende, die Iris ist oben flach abgeschnitten. Das Unterlid behält die übliche Form des Modells.
- Die Lidhöhe des halbgeschlossenen Blicks richtet sich jetzt danach, wie weit das Auge offen ist, nicht nach der Irisgröße (für weiter geöffnet die Ausdrucksstärke auf etwa 80% setzen).

## v0.3.3 (2026/12/02)

### VMC-Empfang

- Empfang per VMC Protocol. Stellen Sie im iFacialMocap-Panel die Quelle auf „VMC Protocol“, um Perfect-Sync-Ausdrücke sowie Kopf- und Blickrichtung aus anderen Apps zu empfangen (Empfangsport standardmäßig 39539). → [iFacialMocap und VMC](./guide/mocap)
- Auch die Körperpose (Arme, Hände, Beine usw.) lässt sich übernehmen („Körperpose übernehmen“ an/aus; wird nicht aufgenommen).
- Per VMC empfangene Ausdrücke und Kopf-/Augenbewegungen lassen sich wie bei iFacialMocap aufnehmen und abspielen.
- Kein Empfang auf demselben Port wie VMC senden (Sie würden Ihre eigenen Werte empfangen).

### Blick, Pause, Datenliste

- Modelle ohne Blick-BlendShapes (eyeLook) bewegen ihre Augen jetzt mit dem Blick aus iFacialMocap oder VMC. Augenbewegungen werden auch in Aufnahmen gespeichert.
- Die Schaltfläche „Pause“ steht immer neben „Abspielen“ (nutzbar beim Empfangen und beim Abspielen einer Aufnahme).
- Die Wahl einer Aufnahme in der Datenliste lädt und spielt sie sofort ab.

### Laden, Spezialeffekte

- Auch „Vorhandene Ausdrücke anpassen“ fragt, ob Spezialeffekte hinzugefügt werden. So lassen sich Modellen mit Perfect Sync aus einer anderen App nur Spezialeffekte hinzufügen.
- Behoben: Bei zugekniffenen Augen (><) blieben außerhalb der Augenwinkel manchmal Enden von Wimpern und Lidstrich sichtbar.

### Look, Ausdrucksbogen

- Der Look ist jetzt in der Reihenfolge „Augentiefe → Look → Normalen- und Mundkorrektur“, jeweils in einem eigenen Rahmen (Augentiefe anfangs zugeklappt).
- Der Regler „Gesamte Augentiefe“ zeigt Änderungen schon beim Ziehen.
- Behoben: Bei einfacher Normalenanpassung um 80% blieb in der Kinnmitte oft ein Schatten (die Korrektur ist nur in der Kinnmitte stärker).
- Wird der Ausdrucksbogen während Wiedergabe oder Empfang geöffnet, entsteht er mit einem frontalen Gesicht ohne Kopf-, Augen- und Körperbewegung.
- Das Fenster des Ausdrucksbogens ist breiter.

### Sonstiges

- „Jetzt prüfen“ in den App-Einstellungen zeigt das Ergebnis (etwa „Dies ist die neueste Version“) neben der Schaltfläche.
- „Für diese Version nicht mehr erinnern“ im Update-Hinweis ist eine größere Schaltfläche.
- Behoben: Aufklapplisten in den App-Einstellungen zogen sich über die ganze Bildschirmbreite.

## v0.3.2 (2026/12/02)

### Augentiefe

- In VRoid Studio in Ausdrücken eingestellte Augentiefe erscheint als Wert des BlendShapes „Augentiefe“ (das Aussehen ändert sich nicht). Sie lässt sich je Ausdruck anpassen und wird beim Übernehmen mitkopiert.
- Der Look erhält „Gesamte Augentiefe“ (in jedem Ausdruck gleich weit nach hinten) und „Augentiefe je Ausdruck auf 0 setzen“. → [Look](./guide/look)

### Spezialausdrücke, BlendShapes

- Neue Spezialausdrücke „Zugekniffene Augen (><)“, „Starrer Blick“ und „Halbgeschlossener Blick“ (Probe; insgesamt 13 Spezialausdrücke).
- Beim Öffnen eines VRoid-Modells kommt der Hilfs-BlendShape „Augenlinien ausblenden (Wimpern, Lidstrich)“ hinzu (von den obigen Spezialausdrücken genutzt).
- BlendShape-Zahlenfelder akzeptieren -1000 bis 1000% (negative Werte und Werte über 100% werden beim VRM-Export in die Formen eingebacken).
- Bei „Nur gleiche Kategorie“ wird, solange ein Grundausdruck wie Freude oder Ärger gewählt ist, nach der Kategorie des zuletzt berührten BlendShapes gefiltert.

### Verbesserungen und Fehlerbehebungen

- Der Hinweis auf eine neue Version erscheint beim Start in der Bildschirmmitte.
- In Bestätigungsdialogen steht die Aktionsschaltfläche immer links, Abbrechen / Zurück / Später rechts.
- Spezialeffekte liegen wieder im Gesichtsmesh, damit die BlendShape-Liste in VRM Posing Desktop u. Ä. nicht stark anwächst.
- Behoben: „Overdrive_…“-Einträge vermehrten sich in der BlendShape-Liste mit jedem Export.
- Verständlichere Erklärung, wenn bei in Unity u. Ä. bearbeiteten Modellen „Materialien fehlen“ erscheint.
- Einige Texte im Ladebildschirm geändert.
- Behoben: Die Modellansicht wurde nach der Qualitätsprüfung schwarz.
- Behoben: Bei Modellen mit runden Wangen franste der untere Teil der Schluchztränen aus.
- Behoben: Für Modelle aus VRoid Studio von etwa 2021 ließen sich keine Perfect-Sync-Ausdrücke erstellen.

## v0.3.1 (2026/11/28)

### Spezialeffekte

- Neu „Eigenes Bild verwenden“: Bilder der Spezialeffekte ersetzen und eigene Zeichnungen als neue Effekte hinzufügen (mit exportierbarer Ausrichtungstextur).
- Selbst gezeichnete Hautbilder werden automatisch auch auf die Lider (Lidstrichbereich) gelegt.
- Bilder der Spezialeffekte werden im VRM und in Ihren Arbeitsdaten gespeichert und kehren beim erneuten Öffnen zurück.
- „Blass“ färbt jetzt auch Lider, Wimpern, Lidstrich und Brauen blaugrau. Ungefärbte Stellen und Kanten an den Lidern behoben.
- Behoben: Gestaute Tränen am inneren Augenwinkel wurden gezackt.
- Lassen sich Spezialeffekte nicht hinzufügen, erscheint ein Dialog (Abbrechen / Zurück zum Ladebildschirm).
- Behoben: Das Gesicht eines VRM mit Spezialeffekten wurde in Blender (VRM-Add-on) schwarz.
- Behoben: VRMs mit Spezialausdrücken ließen sich in VRM Posing Desktop u. Ä. (VRM-1.0-Laden von UniVRM) nicht laden.
- Behoben: In exportierten VRMs fehlten die Formen von Spezialausdrücken (etwa Vorfreude), sodass der Mund geschlossen blieb.
- Behoben: Ein Spezialausdruck (tränende Augen) erschien direkt nach dem Erstellen als „Bearbeitet“.

### Ausdrücke erstellen und anpassen

- Neuer BlendShape „ω-Mund (Katzenmund)“.
- BlendShape-Zeilen erhalten eine ↩-Schaltfläche zum Zurücksetzen dieses Eintrags und einen Hinweis zu Strg+Klick.
- Beim Umschalten des Ausdruckstyps mit L/R synchron wechselt auch die andere Seite.
- Aus Einstellungsdaten geladene Ausdrücke erscheinen blau (bearbeitet).
- Behoben: Beim Öffnen gespeicherter Daten über „Fortsetzen“ fielen Spezialausdrücke und angepasste Ausdrücke auf ihre Erstellungswerte zurück.
- „Verformungsmuster“ heißt überall „Ausdruckstyp“ (Bildschirm „Ausdrücke laden“, Vergleichsmenü, Vergleichsansicht).

### Look

- Behoben: Linien kehrten nach „Mundkontur abschwächen“ auf 0% oder „Korrektur zurücksetzen“ nicht zurück.
- Die Einträge der Mundkorrektur heißen jetzt „Mundkontur abschwächen (Maskenstärke)“ und „Breite / Höhe / vertikale Position des Maskenbereichs“, dazu kam „Maskenbereich hervorheben“.

### Ausdrucksbogen

- Der Turnaround kann A-Pose oder T-Pose nutzen, und die Ansichten (vorn, links, rechts, hinten) sind wählbar.
- Die Turnaround-Einträge sind gruppiert und ausgegraut, bis „Turnaround hinzufügen“ an ist.
- Unpassende Felder sind ausgegraut, wenn kein Rahmen gewählt ist oder „Alles auf einer Seite“ aktiv ist.
- Listen wie „Rahmen“ werden am unteren Bildschirmrand nicht mehr abgeschnitten.
- Der Standardtitel folgt der Spracheinstellung.
- Zoom ist jetzt ein Zahlenfeld. Eingabefelder in Dialogen haben dieselbe Textgröße und Höhe wie der Rest.

### Sonstiges

- Bei allgemeinen VRMs zeigt der Erstellen-Bildschirm einen Hinweis, wenn kein Iris-Material gefunden wird.
- „材質“ heißt überall „マテリアル“ (Material).
- Im Ladebildschirm heißt „Exportierte Einstellungsdatei“ jetzt „Einstellungsdaten laden“, beim Speichern „Ausdrucksdaten exportieren“ jetzt „Einstellungsdaten exportieren“.
- Erklärungen der geführten Touren ergänzt und überarbeitet (Mundkorrektur, Strg+Klick, Vergleichsmenü u. a.).

## v0.3.0 (2026/11/27)

- Die App heißt jetzt „PerfectSync PreStar“. Starten mit „PerfectSync PreStar.exe“; die App selbst liegt in app-files.
- Tränen sind etwas größer und auffälliger (auf dem Unterlid gestaute Tränen kamen hinzu).
- Nicht-VRoid-VRMs können Spezialeffekte erhalten, sobald Gesichtshaut- und Iris-Material gewählt sind (experimentell).
- Rechtsklick auf ein zuletzt verwendetes Modell: „Im Explorer anzeigen“, „Umbenennen“, „Aus dem Verlauf löschen“. Ein nicht mehr auffindbares VRM lässt sich öffnen, indem Sie den neuen Ort angeben.
- Behoben: Von manchen Werkzeugen exportierte VRMs ließen sich mit „Ungültige GLB-Chunk-Länge“ nicht öffnen.
- Ausdrucksbogen: Fotorahmen zeigen das Foto größer. Einstellungsgruppen sind von Anfang an geöffnet.
- Einstellungsdateien für einen einzelnen Ausdruck haben die Endung `.psclip` (eine ganze Figur `.psprofile`).
- Ein erneuter Start bei geöffneter App zeigt die Bestätigung „Bereits geöffnet“.
