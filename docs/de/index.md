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
      text: "Neueste: v0.3.19 (2026/12/05)"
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
    details: Erröten, Tehe, Herzaugen, Tränen, zugekniffene Augen (><) und mehr – 13 Beispielausdrücke und Effektregler. Eigene Zeichnungen werden ebenfalls zu Effekten.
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

**v0.3.19 (2026/12/05)**

- Webcam-Handgelenk behoben; neue Jito-Vorlage

**v0.3.18 (2026/12/05)**

- Keine Firewall-Frage mehr beim Start

**v0.3.17 (2026/12/05)**

- Webcam: „Tracking als Linien zeigen“

**v0.3.16 (2026/12/04)**

- Das Panel iFacialMocap / VMC öffnet sich in einem eigenen Fenster

**v0.3.15 (2026/12/04)**

- Webcam als Spiegelbild; neu „Kalibrieren“
- Bewegungsdatenliste mit Symbolen

**v0.3.14 (2026/12/04)**

- Schritt 1 der Grundtour behoben

**v0.3.13 (2026/12/04)**

- Die obere Leiste zeigt nummerierte Schritte: „1 Laden › 2 Erstellen › 3 Anpassen“
- Das Panel iFacialMocap / VMC kann ein eigenes Fenster werden

**v0.3.12 (2026/12/04)**

- Neue Quelle „Webcam“ (Probe): Ausdrücke, Kopf und Hände

**v0.3.11 (2026/12/04)**

- „Körper leicht mitbewegen“: der Körper folgt dem Kopf ein wenig
- Herumfliegende Haare in den Vorschaubildern der Datenliste behoben

**v0.3.10 (2026/12/04)**

- Die Tour zeigt, was zu drücken und was nur anzusehen ist
- Schnellerer Vergleich der Ausdruckstypen

**v0.3.9 (2026/12/04)**

- Beim Öffnen älterer Daten wird „ω-Mund (beide Lippen)“ automatisch hinzugefügt

**v0.3.8 (2026/12/04)**

- Die Schaltfläche „Handbuch“ in den App-Einstellungen öffnet jetzt dieses Handbuch

**v0.3.7 (2026/12/04)**

- „App beenden?“ erscheint nur noch bei ungespeicherten Änderungen
- Der ω-Mund bekommt „ω-Mund (beide Lippen)“, der beide Lippen zusammen bewegt

**v0.3.6 (2026/12/04)**

- iFacialMocap und VMC sind jetzt eine Schaltfläche, das Panel lässt sich verschieben
- Körperbewegungen aus VMC lassen sich ebenfalls aufnehmen und abspielen
- Aufnahmen lassen sich auch als BVH und VRM-Animation exportieren (experimentell)
- Neuer Spezialeffekt „Erröten – leichte Schraffur“, größere Herzaugen
- „Ungespeicherte Änderungen“ direkt nach dem Speichern behoben

Ältere Änderungen stehen im [Änderungsprotokoll](./changelog).

</div>
</div>
