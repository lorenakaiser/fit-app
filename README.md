# Fit & Definiert

Persönliche Fitness- & Ernährungs-App. Läuft komplett offline im Browser, alle Daten
bleiben per LocalStorage auf diesem Gerät. Kein Server, kein Konto, kein Build.

## Starten

**Variante 1 — Doppelklick (Standard)**

Doppelklick auf `index.html`. Fertig.

**Variante 2 — als lokale Website (nur falls du willst)**

```powershell
cd C:\Users\lkaiser\Fit_Lorena
npx serve .
```

Dann `http://localhost:3000` öffnen. Braucht Node, bringt aber keinen Vorteil —
die App funktioniert per Doppelklick genauso.

**Auf dem Handy nutzen**

Siehe **[HANDY.md](HANDY.md)** — Schritt-für-Schritt-Anleitung. Kurzfassung:
Dateien kostenlos auf GitHub Pages hochladen, Adresse am Handy öffnen, zum
Startbildschirm hinzufügen. Danach eigenes Icon, offline nutzbar, dauerhafter
Speicher. Das Kopieren der Dateien auf das Handy funktioniert **nicht** —
Browser blockieren dabei die Speicherung.

## Beim ersten Start

Die App fragt elf Angaben ab (Name, Alter, Größe, Gewicht, Ziel, Alltag,
Trainingstage, Vorlieben, No-Gos, Schwachstellen). Daraus rechnet sie dein
Kalorien- und Proteinziel und passt Rezepte und Tipps an.

**Für jemand anderen:** Ordner kopieren, auf dessen Gerät `index.html` öffnen —
dort läuft die Abfrage neu und die App ist an diese Person angepasst. Auf dem
gleichen Gerät geht es über *Fortschritt → Profil → Für jemand anderen einrichten*.

## Was drin ist

| Tab | Funktion |
|---|---|
| **Heute** | Kalorien- und Proteinbalken, Streak, Wochenübersicht, klickbare Tages-Checks, Schnellstart |
| **Training** | A/B im Wechsel (App sagt, was dran ist), Sätze abhaken, Gewichte, Timer, Technik pro Übung |
| **Rezepte** | 44 Rezepte, Schwachstellen-Strategien, No-Gos automatisch ausgeblendet |
| **Essen** | Freitext eintippen → App erkennt die Lebensmittel und wertet den Tag aus |
| **Fortschritt** | Profil & Ziele, Monatskalender, Kraftverlauf, Vergleichsfotos, Backup |

## Trainingspläne

- **Training A — an den Maschinen** — Kniebeuge, Latzug, Brustpresse, Rum. Kreuzheben, Plank
- **Training B — freie Gewichte** — Kniebeuge, Rudern, Liegestütze, Rum. Kreuzheben, Plank
- **Express** (3 rotierende Varianten) — je 2 Übungen für den Notfall-Tag

A und B trainieren dieselben Muskeln an anderen Geräten. Du wechselst ab; die App
merkt sich, was dran ist, und zeigt es oben an. Der Button "Was ist der Unterschied
zwischen A und B?" erklärt es in der App.

Gewichte werden beim nächsten Training automatisch vorausgefüllt. Ändern kannst du
sie direkt im Feld — es speichert bei jedem Tastendruck.

## Essens-Auswertung

Du tippst normalen Text: `250 g Magerquark mit Erdbeeren, 2 Brötchen mit Käse`.
Die App erkennt die Lebensmittel über eine eingebaute Liste mit rund 130 Einträgen,
versteht Mengen (`3 Eier`, `200g`, `halbe Pizza`, `zwei Bananen`) und rechnet
Kalorien und Protein hoch.

**Das ist eine Schätzung, keine Messung.** Sie arbeitet mit Durchschnittswerten und
Standardportionen — rechne mit ±15 %. Deshalb zeigt die App eine Spanne statt einer
exakten Zahl. Für die Richtung reicht das; zum Abwiegen ist es nicht gedacht.

Erkennt die App etwas nicht, sagt sie das. Dann Zutaten einzeln schreiben statt
"Reste von gestern".

## Datei-Struktur

```
Fit_Lorena/
├─ index.html          Grundgerüst, Onboarding, alle fünf Views
├─ manifest.json       macht die App installierbar (Name, Icon, Farben)
├─ sw.js               Service Worker — Offline-Betrieb
├─ HANDY.md            Anleitung: App aufs Handy bringen
├─ icons/              App-Icons für Startbildschirm und Browser-Tab
├─ css/styles.css      Farbschema, Layout, Responsive
└─ js/
   ├─ data.js          Übungen, Pläne, 44 Rezepte, Schwachstellen-Tipps
   ├─ foods.js         Lebensmittel-Liste, Text-Parser, Feedback-Texte
   ├─ profile.js       Onboarding-Fragen, Kalorien- und Proteinrechnung
   ├─ store.js         LocalStorage, Streak, Bildkompression
   └─ app.js           Rendering und Events
```

## Selbst anpassen

**Rezept ergänzen** — in `js/data.js` im Array `RECIPES` einen Block nach dem
gleichen Muster einfügen (`cat` ist `breakfast`, `main` oder `canteen`).

**Übung tauschen** — in `js/data.js` bei `EXERCISES` ergänzen, dann in `PLANS`
den Key in die Liste eintragen.

**Lebensmittel ergänzen** — in `js/foods.js` im Array `FOODS` einen Eintrag anlegen:
`keys` sind alle Schreibweisen (klein, ohne Umlaute), `per` die Werte pro 100 g,
`portion` die übliche Portionsgröße in Gramm.

**Strategie ergänzen** — in `js/data.js` bei `WEAKNESS_TIPS` einen Eintrag anlegen
und den gleichen Namen in `js/profile.js` zur `weakness`-Optionsliste hinzufügen.

**Wochenziel** — kommt aus dem Profil (Trainingstage), nichts zu ändern im Code.

## Wichtig

Die Daten liegen nur im Browser-Speicher dieses Profils. Sie sind weg, wenn du
"Browserdaten löschen" inklusive Website-Daten ausführst. Einmal im Monat
Backup exportieren — dauert zwei Sekunden.

Fotos werden vor dem Speichern automatisch verkleinert (Fortschrittsfotos auf
1000 px, Essensfotos auf 700 px). Ohne das wäre der 5-MB-Speicher nach ein paar
Handyfotos voll. Wenn trotzdem "Speicher voll" kommt: alte Essensfotos löschen.
