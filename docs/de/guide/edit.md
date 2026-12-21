# Ausdrücke anpassen

Prüfen Sie im Bildschirm **Anpassen** die Ausdrücke einzeln und passen Sie an, welche BlendShapes sie nutzen und wie stark.

![Anpassen-Bildschirm](/images/edit.webp)

Links die Ausdrucksliste, in der Mitte das Modell, rechts die BlendShapes.

## Ausdrucksliste (links)

- **Ausdrücke suchen**: filtert nach Namen.
- **Ausdrücke laden**: lädt gespeicherte Ausdrücke oder Ausdrücke eines anderen Modells.
- **Ausdruck hinzufügen · Ausdruck duplizieren**: erstellt einen neuen Ausdruck.
- **L/R synchron**: passt linke und rechte Ausdrücke gemeinsam an. Auch die Ausdruckstypen gleichen sich an.
- **Geändert**: zeigt nur Ausdrücke mit geänderten Einstellungen (ihre Namen werden blau).

Mit den Pfeiltasten auswählen, per Ziehen umsortieren. Rechtsklick für Ausdruckseinstellungen oder einzelnes Speichern. Einen hinzugefügten Ausdruck löschen Sie mit der Löschen-Schaltfläche im selben Dialog (angezeigt als 「この表情を削除」; Rückgängig stellt ihn wieder her). Die Standardausdrücke von VRM und die 52 Perfect-Sync-Ausdrücke können nicht gelöscht werden, für sie wird keine Schaltfläche angezeigt.

::: details So funktioniert L/R synchron
- Die Formen der rechten Seite erscheinen gemeinsam in der linken Zeile (Namen beginnen mit L/R).
- Unterscheiden sich die Typen links und rechts, bekommt die rechte Seite einen gestrichelten Rahmen. Ein Klick gleicht an.
:::

## BlendShapes (rechts)

- Stärke per Regler oder Zahl. Zahlen von -1000 bis 1000% sind möglich.
- **Strg + Klick** oder **↩** setzt nur diesen Eintrag zurück.
- **Nur verwendete anzeigen**: nur, was der aktuelle Ausdruck nutzt.
- **Nur gleiche Kategorie**: filtert nach Kategorien wie Augen oder Mund.
- **Auf Standard zurücksetzen / Alle auf 0 setzen**: setzt den aktuellen Ausdruck als Ganzes zurück.
- **Ausdruckstyp für alle ändern**: schaltet A, B oder C auf einmal um. → [Ausdruckstypen A / B / C](./patterns)
- **Blinzelform**: Blinzeln als „Geschlossenes Auge“ oder „Lächelndes Auge“ (VRoid-Modelle).

::: details Mehr Details
- Negative Werte und Werte über 100% werden beim Export in die Formen eingebacken.
- **Augentiefe**: ein BlendShape, der die Iris nach hinten setzt. Negative Werte holen sie nach vorn. Die Gesamtmenge stellen Sie im Look ein. → [Look](./look)
- Die Symbole ↓↓ / ↑↑ oder Alt + Klick auf eine Überschrift öffnen bzw. schließen alle Kategorien.
:::

## Modell bewegen

| Aktion | Funktion |
|---|---|
| Rechts ziehen | Drehen |
| Links ziehen · Mausrad ziehen | Verschieben |
| Mausrad | Zoomen |

## Tastenkürzel

| Taste | Funktion |
|---|---|
| ↑ ↓ | Ausdruck wählen |
| Strg + Z | Rückgängig |
| Strg + Umschalt + Z | Wiederholen |
| Strg + S | Speichern |
| Strg + Umschalt + S | Speichern unter |
| Strg + E | VRM exportieren |
