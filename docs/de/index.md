---
layout: page

hero:
  name: PerfectSync PreStar
  text: Perfect Sync – ganz einfach.
  tagline: Ein Perfect-Sync-Werkzeug, abgestimmt auf VRoid-Modelle. Es funktioniert auch mit anderen VRM-Modellen – Ausdrücke erstellen, anpassen, testen und exportieren in einer App.
  actions:
    - theme: brand
      text: Loslegen
      link: /de/guide/first
    - theme: alt
      text: Häufige Fragen
      link: /de/faq
    - theme: alt
      text: BOOTH
      link: https://furukaworks.booth.pm/
    - theme: alt
      text: "Neueste: v1.2.1 (2026/12/21)"
      link: /de/changelog
    - theme: alt
      text: Videoanleitungen auf YouTube (in Arbeit)
      link: hettps://kari.com

features:
  - title: 52 Ausdrücke automatisch
    details: Bei VRoid-Modellen entstehen die 52 Perfect-Sync-Ausdrücke aus der Form des Gesichts.
    link: /de/guide/create
  - title: Ausdruckstypen A / B / C
    details: Drei Typen zur Wahl – natürlich, dynamisch und ausgewogen. Auch danach lässt sich jeder Ausdruck einzeln umschalten.
    link: /de/guide/patterns
  - title: Spezialeffekte
    details: Erröten, Tehe, Herzaugen, Tränen, zugekniffene Augen (><) und mehr – 12 Beispielausdrücke und Effektregler. Eigene Zeichnungen werden ebenfalls zu Effekten.
    link: /de/guide/special-effects
  - title: Look
    details: Kontur, Randlicht, Schattierung und Augenbewegungsbereich auf derselben Skala wie in VRoid Studio. Auch Gesichtsnormalen und Linien am Mund lassen sich glätten.
    link: /de/guide/look
  - title: Ausdrucksbogen
    details: Eine Übersicht der Ausdrücke als Bild, mit Turnaround oder Fotorahmen, Export als PNG und PDF.
    link: /de/guide/sheet
  - title: Mit iPhone oder VMC testen und senden
    details: Zeigt Bewegungen aus iFacialMocap oder VMC Protocol (anderen Apps) direkt an. Aufnehmen und beliebig oft abspielen, oder den aktuellen Ausdruck per VMC an eine andere App senden.
    link: /de/guide/mocap
---

<script setup>
import {VPButton, VPHomeFeatures} from 'vitepress/theme';
</script>

<div class="home-top">
<section class="ps-hero">
<div class="ps-hero-glow" aria-hidden="true"></div>
<img class="ps-lockup ps-lockup-light" src="/prestar-logo.png" :alt="$frontmatter.hero.name" width="1312" height="330">
<img class="ps-lockup ps-lockup-dark" src="/prestar-logo-dark.png" :alt="$frontmatter.hero.name" width="1312" height="330">
<h1 class="ps-title">{{ $frontmatter.hero.text }}</h1>
<p class="ps-tagline">{{ $frontmatter.hero.tagline }}</p>
<div class="ps-actions">
<VPButton v-for="a in $frontmatter.hero.actions" :key="a.text" tag="a" size="medium" :theme="a.theme" :text="a.text" :href="a.link" />
</div>
</section>
<VPHomeFeatures />
<div class="home-news vp-doc">

## Neueste Änderungen

**v1.2.1 (2026/12/21)**

- Hinzugefügte Ausdrücke können jetzt gelöscht werden (Rechtsklick → Löschen-Schaltfläche)

**v1.2.0 (2026/12/18)**

- Behoben: Spezialeffekte sahen in anderen Apps schwarz aus
- Japanische Ausdrucksnamen werden im VRM gespeichert; Einstellungen überstehen das Neuspeichern in Unity (UniVRM)

**v1.0.1 (2026/12/12)**

- Behoben: eigene Effektwerte sprangen auf 0, Augenweiß schien durch die Haut, und mehr

**v1.0.0 (2026/12/05)**

- Vollversion v1.0.0

**v0.4.10 (2026/12/05)**

- VMC senden schickt alle Knochen (keine T-Pose mehr in Warudo)

**v0.4.9 (2026/12/05)**

- Die Augen folgen dem Blick von iFacialMocap und Webcam

**v0.4.8 (2026/12/05)**

- Kopf auf/ab bei VRM 1.0 behoben
- Look-Schaltfläche neben iFacialMocap / VMC

**v0.4.7 (2026/12/05)**

- Modelle aus der VRoid Studio Beta werden erkannt

**v0.4.6 (2026/12/05)**

- „Speichern und beenden“ im Schließen-Dialog

**v0.4.4 (2026/12/05)**

- Panel iFacialMocap / VMC in der rechten Seitenleiste

**v0.4.2 (2026/12/05)**

- iFacialMocap und Webcam zusammen (Prototyp)

Ältere Änderungen stehen im [Änderungsprotokoll](./changelog).

</div>
</div>
