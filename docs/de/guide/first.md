# Was ist PerfectSync PreStar

Eine Windows-App, die für ein VRM-Modell **Perfect-Sync**-Ausdrücke erstellt und es als VRM exportiert.

Perfect Sync überträgt die 52 Gesichtsbewegungen, die ein iPhone erfasst (Mund, Augen, Brauen usw.), direkt auf das Modell. Apps wie Warudo und VSeeFace nutzen es.

::: info Zu den Bildschirmfotos
Die Bilder in diesem Handbuch zeigen die App auf Japanisch. Die Schaltflächennamen im Text folgen der deutschen Anzeige der App.
:::

## Was die App kann

- **52 Ausdrücke automatisch**: bei VRoid-Modellen aus der Form des Gesichts.
- **Ausdruckstypen**: drei Arten, wie sich das Gesicht bewegt. → [Ausdruckstypen A / B / C](./patterns)
- **Spezialeffekte**: Erröten, Herzaugen, Tränen und mehr. → [Spezialeffekte](./special-effects)
- **Ausdrücke anpassen**: jeden Ausdruck mit Reglern feinjustieren. → [Ausdrücke anpassen](./edit)
- **Look**: Linien, Licht und Schatten aufräumen. → [Look](./look)
- **Qualitätsprüfung**: findet verzerrte Ausdrücke auf einmal. → [Qualitätsprüfung](./quality)
- **Mit Bewegung testen, aufnehmen, VMC senden**: mit Bewegungen vom iPhone oder per VMC prüfen, oder den aktuellen Ausdruck an eine andere App senden. → [iFacialMocap und VMC](./mocap)
- **Ausdrucksbogen**: eine Übersicht der Ausdrücke als Bild. → [Ausdrucksbogen](./sheet)
- **Einstellungen übernehmen**: Ausdruckseinstellungen von einem anderen Modell kopieren. → [Modell laden](./load)

### Unterstützung nach Modell {#model-support}

Hauptziel sind Modelle aus VRoid Studio. „VRM 0.x / 1.x“ sind Modelle aus VRoid Studio 1.x oder neuer, „VRoid Beta“ sind Modelle aus der VRoid Studio Beta (0.x).

| Funktion | VRM 0.x | VRM 1.x | VRoid Beta | Andere VRM |
|---|:---:|:---:|:---:|:---:|
| 52 Ausdrücke erstellen | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> *4 | <span class="mark-part">△</span> *1 |
| Ausdruckstypen A / B / C | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-no">×</span> | <span class="mark-no">×</span> |
| Spezialeffekte | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> *2 | <span class="mark-part">△</span> *2 |
| Blinzelform (geschlossenes / lächelndes Auge) | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-no">×</span> | <span class="mark-no">×</span> |
| Anpassen, Look, Qualitätsprüfung | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |
| Mit Bewegung testen, aufnehmen | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |
| Einstellungen übernehmen | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-part">△</span> *3 | <span class="mark-part">△</span> *3 |
| VRM exportieren | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> | <span class="mark-ok">○</span> |

*1 Weist vorhandene Formen des Modells zu. Neue Formen werden nicht erstellt.<br>
*2 Verfügbar, sobald die Materialien für Gesichtshaut und Iris gewählt sind (experimentell).<br>
*3 Nur Ausdrücke, deren Formen gleich heißen, werden übernommen.<br>
*4 Das Gesicht ist anders aufgebaut als beim heutigen VRoid, daher können die Ausdrücke nicht automatisch erstellt werden. Stattdessen werden die eigenen Formen des Modells (Blinzeln, Mund, Brauen usw.) zugeordnet (experimentell).

::: details Bearbeitete VRoid-Modelle – Richtwerte
| Zustand des Modells | Unterstützung |
|---|:---:|
| Mit „Transparente Meshes löschen“ exportiert | <span class="mark-ok">○</span> |
| Perfect Sync oder Schwingteile mit HANA APP o. Ä. eingerichtet | <span class="mark-ok">○</span> (im Ladebildschirm „Ja (VRoid)“ wählen) |
| Stark in Blender, Unity usw. bearbeitet | <span class="mark-part">△</span> (bei stark veränderten Gesichtsvertices oder UVs können die Ausdrücke evtl. nicht erstellt werden) |

Nur ein Richtwert. Je nach Aufbau des Modells funktioniert es möglicherweise nicht richtig.
:::

## Ablauf

Gehen Sie die drei Schritte oben im Bildschirm der Reihe nach durch.

1. **Laden**: ein Modell laden. → [Modell laden](./load)
2. **Erstellen**: die Perfect-Sync-Ausdrücke erstellen. → [Ausdrücke erstellen](./create)
3. **Anpassen**: die Ausdrücke prüfen und bei Bedarf korrigieren. → [Ausdrücke anpassen](./edit)

Zum Schluss **Speichern** und mit **VRM exportieren** exportieren. → [Speichern und exportieren](./export)

::: tip Beim ersten Mal
Drücken Sie beim ersten Start „Anleitung starten“, dann führt die App Sie durch die echten Bildschirme. Später finden Sie sie in den App-Einstellungen.
:::
