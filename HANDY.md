# App aufs Handy bringen

Ziel: eigenes Icon auf dem Startbildschirm, startet ohne Browser-Leiste,
funktioniert offline, speichert deine Daten dauerhaft.

---

## Warum nicht einfach die Dateien kopieren?

Weil es nicht zuverlässig funktioniert. Öffnest du `index.html` per Dateien-App
direkt vom Handy-Speicher, blockieren iOS und Android aus Sicherheitsgründen
Teile davon. Vor allem: der Browser speichert deine Einträge dann nicht dauerhaft
und du kannst die App nicht auf den Startbildschirm legen.

Die Dateien müssen über eine echte Web-Adresse (https) erreichbar sein.
Das ist kostenlos und dauert einmalig etwa 15 Minuten.

**Wichtig zum Datenschutz:** Online liegt nur der Programmcode. Deine Eingaben —
Gewicht, Mahlzeiten, Fotos, Trainings — werden nie irgendwo hochgeladen. Sie
bleiben ausschließlich im Speicher deines Handys.

---

## Weg 1: GitHub Pages (empfohlen)

Kostenlos, dauerhaft, kein Ablaufdatum.

### Einmalig einrichten

1. **Konto anlegen** auf [github.com](https://github.com) — kostenlos, Signup mit E-Mail.

2. **Neues Repository erstellen:** oben rechts auf `+` → *New repository*
   - Name: z. B. `fit-app`
   - **Public** auswählen (bei Private funktioniert Pages im Gratis-Tarif nicht)
   - Haken bei *Add a README file* setzen
   - → *Create repository*

3. **Dateien hochladen:** im neuen Repository auf *Add file* → *Upload files*.
   Jetzt aus dem Windows-Explorer den **Inhalt** von `C:\Users\lkaiser\Fit_Lorena`
   in das Browser-Fenster ziehen — also `index.html`, `manifest.json`, `sw.js`
   und die Ordner `css`, `js`, `icons`. Nicht den Ordner `Fit_Lorena` selbst,
   sondern das, was drin liegt.
   Unten auf *Commit changes*.

4. **Pages aktivieren:** oben im Repository auf *Settings* → links auf *Pages*
   - Unter *Branch*: `main` auswählen, Ordner `/ (root)`, dann *Save*
   - Ein bis zwei Minuten warten, Seite neu laden

5. Oben erscheint deine Adresse, etwa:
   `https://deinname.github.io/fit-app/`

### Auf dem Handy installieren

**iPhone (Safari — Chrome kann das auf iOS nicht):**
1. Adresse in Safari öffnen
2. Teilen-Symbol unten (Quadrat mit Pfeil nach oben)
3. Nach unten scrollen → *Zum Home-Bildschirm*
4. → *Hinzufügen*

**Android (Chrome):**
1. Adresse in Chrome öffnen
2. Es erscheint unten ein Banner *App installieren* — oder im Menü (drei Punkte)
   → *App installieren* / *Zum Startbildschirm hinzufügen*
3. Alternativ: in der App unter *Fortschritt → Daten* auf **Als App installieren**

### ⚠️ Das Installieren ist Pflicht, nicht Kosmetik

Wenn du die Seite nur als Lesezeichen im Browser lässt, **löscht iOS deine Daten
nach 7 Tagen ohne Nutzung**. Apps auf dem Home-Bildschirm sind davon ausgenommen.
Also wirklich hinzufügen und danach nur noch über das Icon starten.

---

## Weg 2: Netlify Drop (schneller, aber Konto nötig)

1. [app.netlify.com/drop](https://app.netlify.com/drop) öffnen
2. Den Ordner `Fit_Lorena` ins Browser-Fenster ziehen
3. Adresse kommt sofort — zum dauerhaften Behalten kostenloses Konto anlegen
4. Installieren wie oben

Geht in zwei Minuten. Ohne Konto ist die Adresse nach kurzer Zeit weg.

---

## Nach dem Installieren

**Daten stehen getrennt.** PC und Handy haben eigene Speicher. Was du am PC
eingetragen hast, ist am Handy nicht da. Zum Umziehen: am PC unter
*Fortschritt → Backup exportieren*, die JSON-Datei aufs Handy schicken
(z. B. per Mail an dich selbst) und dort über *Backup laden* einspielen.

**Backup bleibt wichtig.** Einmal im Monat exportieren. Die Daten liegen nur
auf dem Gerät — bei "Website-Daten löschen" oder einem neuen Handy sind sie weg.

**Offline nutzen** funktioniert ab dem zweiten Start. Beim ersten Aufruf muss
die App einmal komplett geladen werden, danach läuft sie auch ohne Netz —
praktisch im Firmen-Gym, wo oft kein Empfang ist.

---

## Wenn du später etwas am Code änderst

Die App merkt sich die Dateien, damit sie offline läuft. Nach einer Änderung:

1. In `sw.js` die Zeile `const CACHE = 'fit-definiert-v1';` auf `v2` ändern
   (bei der nächsten Änderung `v3` und so weiter)
2. Geänderte Dateien bei GitHub neu hochladen
3. Am Handy die App zweimal schließen und öffnen

Ohne den Versions-Schritt zeigt das Handy weiter die alte Version an. Das ist
der häufigste Stolperstein bei installierten Web-Apps.

---

## Wenn etwas nicht klappt

**"Zum Home-Bildschirm" fehlt im iPhone-Menü**
Du bist nicht in Safari. Chrome und Firefox können das auf iOS nicht.

**Android zeigt kein Installieren-Banner**
Einmal die Seite komplett laden, kurz warten, neu laden. Chrome bietet es erst
an, wenn der Service Worker registriert ist.

**Die App zeigt eine alte Version**
Cache-Version in `sw.js` nicht hochgezählt (siehe oben).

**Nach dem Neuinstallieren sind die Daten weg**
Beim Deinstallieren löscht das Handy den App-Speicher mit. Deshalb Backups.
