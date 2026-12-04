# Häufige Fragen

## Kann ich Modelle verwenden, die nicht aus VRoid stammen?

Ja. Wählen Sie im Ladebildschirm „Nein (anderes)“, um den Ausdrücken die eigenen Formen des Modells zuzuweisen. → [Nicht-VRoid-Modelle vorbereiten](./guide/generic)

Ausdruckstypen A / B / C und die Blinzelform sind nicht verfügbar. Spezialeffekte lassen sich ausprobieren (experimentell).

## Spezialeffekte lassen sich nicht hinzufügen

Je nach Aufbau des Modells – etwa wenn kein Iris-Material gefunden wird – geht es nicht. Bei Nicht-VRoid-Modellen wählen Sie im Erstellen-Bildschirm Haut- und Iris-Material neu.

## Die Schaltflächen für Ausdruckstyp A / B / C erscheinen nicht

Sie erscheinen nicht, wenn:

- im Ladebildschirm „Nein (anderes)“ gewählt wurde
- die Ausdrücke noch nicht erstellt sind
- im Vergleich das Modell angezeigt wird, von dem kopiert wurde

## Funktioniert es mit VRoid-Modellen, die mit „Transparente Meshes löschen“ exportiert wurden?

Ja. Die Ausdrücke lassen sich auch erstellen, wenn Vertices entfernt oder umsortiert wurden.

## Bei einem bearbeiteten Gesicht erscheint „Einige Vertices passen nicht zur Referenzform“

Bei Modellen mit stark veränderten Gesichtsvertices oder UVs lassen sich keine korrekten Formen erstellen, daher wird abgebrochen. Erstellen Sie die Ausdrücke mit dem Modell vor der Bearbeitung.

## Beim Start erscheint „Der Computer wurde durch Windows geschützt“

Drücken Sie „Weitere Informationen“ und dann „Trotzdem ausführen“. → [Systemanforderungen und Start](./guide/install)

## „Bereits geöffnet“ erscheint

„Abbrechen“ führt zum geöffneten Fenster zurück. Für ein weiteres Fenster wählen Sie „Trotzdem öffnen“.

## Ein VRM mit Spezialausdrücken lädt nicht in VRM Posing Desktop o. Ä.

Das kann bei VRMs passieren, die mit v0.3.0 oder älter exportiert wurden. Exportieren Sie erneut mit v0.3.1 oder neuer.

## Ein VRM mit Spezialeffekten zeigt in Blender ein schwarzes Gesicht

Das kann bei VRMs passieren, die mit v0.3.0 oder älter exportiert wurden. Exportieren Sie erneut mit v0.3.1 oder neuer.

## Die Schatten in den Mundwinkeln wirken bei geöffnetem Mund stark

In der ursprünglichen Textur gemalte Schatten dehnen sich mit der Mundform. Wenn es stört, machen Sie den Schatten in der Textur heller.

## Wofür eignen sich Aufnahme und Wiedergabe des Face-Trackings?

Gedacht ist es vor allem für Modellierer, die Perfect Sync für Kunden erstellen oder anpassen.

**Wie Menschen ihre Gesichtsmuskeln bewegen und wie weit sich Augen, Mund und Brauen bewegen, ist von Person zu Person verschieden.**

Ein Ausdruck, den ein Modellierer mit dem Face-Tracking des eigenen Gesichts abgestimmt hat, wirkt beim Darsteller, der das Modell tatsächlich nutzt, daher womöglich nicht wie gedacht.

Mit PerfectSync PreStar kann der Darsteller vorab Face-Tracking-Daten mit iFacialMocap aufnehmen, und der Modellierer lädt und spielt diese Daten ab.

So lässt sich **Perfect Sync anhand der eigenen Gesichtsbewegungen und des Bewegungsumfangs des Darstellers anpassen**.

Da dieselben Ausdrucksdaten immer wieder abgespielt werden können, ist der Vergleich vor und nach der Anpassung einfach, und **es braucht weniger Hin und Her bei Übergabe und Abstimmung des Modells**.

Ausdrücke nah an der echten Nutzung anpassen zu können, auch ohne dass der Darsteller anwesend ist, ist der große Vorteil dieser Funktion.

## Welche Einschränkungen hat die Testversion?

Diese Funktionen gehören zur Vollversion:

- VRM exportieren
- VMC senden

Ausdrucksbögen und Fotos erhalten das Wasserzeichen „体験版“ (Testversion).

Alles andere funktioniert: Arbeit speichern, Einstellungsdaten (`.psprofile` / `.psclip`) und Bewegungsdaten (`.psmotion`) speichern und laden sowie iFacialMocap empfangen. In der Testversion gespeicherte Daten öffnen sich in der Vollversion unverändert.
