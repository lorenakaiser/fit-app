# Fit & Definiert

Persönliche Fitness- & Ernährungs-App. Läuft komplett offline im Browser, alle Daten
bleiben per LocalStorage auf diesem Gerät. Kein Server, kein Konto, kein Build.

## Starten

**Variante 1 — Doppelklick (Standard)**

Doppelklick auf `index.html`. Fertig.

**Variante 2 — als lokale Website (nur falls du willst)**

```powershell
cd <projektordner>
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

Der Plan wird aus dem Profil abgeleitet — Ziel und Trainingstage entscheiden:

| Ziel | Tage | Plan | Umfang |
|---|---|---|---|
| Fett abbauen / halten | egal | **Ganzkörper A/B** | 5 Übungen, 3 Sätze, 45 Min |
| Muskeln aufbauen | 2–3× | **Aufbau A/B** | 6 Übungen, 4 Sätze, 60 Min |
| Muskeln aufbauen | 4–5× | **Ober-/Unterkörper-Split** | 5 Übungen, 4 Sätze, 50–55 Min |

Dazu immer verfügbar: **Express** (3 rotierende Varianten, je 2 Übungen, 15 Min)
für Tage ohne Motivation. Express unterbricht die Rotation der Hauptpläne nicht.

Die Pläne rotieren automatisch. Die App zeigt oben in der Trainingsansicht, welche
Einheit dran ist — beim Split also der Reihe nach Oberkörper A, Unterkörper A,
Oberkörper B, Unterkörper B. Der Button "Wie funktioniert mein Plan?" erklärt den
jeweiligen Aufbau in der App.

Ändert sich das Ziel im Profil, wechselt der Plan automatisch mit. Alte Trainings
bleiben in der Historie erhalten.

**Gewichte** werden beim nächsten Training vorausgefüllt. Hast du dieselbe Übung
zweimal hintereinander mit demselben Gewicht komplett durchgezogen, schlägt die App
eine Steigerung vor (+1 / +2,5 / +5 kg je nach Gewicht) und trägt sie gleich ein.
Das ist progressive Überlastung — beim Muskelaufbau der entscheidende Punkt.

**Neue Übungen** liegen in `js/data.js` unter `EXERCISES`, die Zusammenstellung in
`PLANS` und `PLAN_SETS`.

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
