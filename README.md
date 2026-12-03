<p align="center">
  <img src="banner.png" alt="Work Time" width="100%">
</p>

<p align="center">
    <a href="#english"><b>English</b></a> · <a href="#deutsch"><b>Deutsch</b></a> · <a href="https://andre-dev27.github.io/Work-Time/"><b>Open the app / App öffnen</b></a>
</p>

---

## English

**Work Time** is a free time tracker for your phone. Clock in and out with one tap, keep track of overtime, vacation and sick days, and export a timesheet as a PDF at the end of the month. The app runs entirely in the browser, works offline and can be added to your home screen like a regular app.

No account, no ads, no subscription. All data stays on your device.

<p align="center">
  <img src="screenshots-en.png" alt="Screenshots" width="100%">
</p>

### Features

- **Time clock**: clock in and out with one tap, start and end breaks, live ring and the time you reach your daily target
- **12 languages**: English, German, French, Italian, Spanish, Dutch, Danish, Portuguese, Polish, Turkish, Russian and Chinese. Pick one on first launch or later under **Settings → Language**. "Automatic" follows your iPhone's language
- **Overtime**: week, month, year and total
- **Automatic breaks** as in German working-time law (over 6 h: 30 min, over 9 h: 45 min), limits adjustable, or a fixed break, or none
- **Entries**: work, school, vacation (also half days), sick, holiday, time off in lieu; vacation and sick days also as a date range
- **Public holidays** for all 16 German states, automatically days off and skipped for vacation
- **Target hours per weekday**, starting balance for overtime from another app
- **Vacation account**: entitlement, taken, planned, remaining days and carry-over from last year
- **Statistics**: weekly and monthly chart, monthly table, average start, finish and working time
- **Export**: timesheet as PDF (with signature lines), CSV for Excel/Numbers
- **Backup**: save all data to a file and restore it on a new phone
- **Multiple profiles**, e.g. for a second job or another person
- **Feels like iOS**: floating tab bar (press and hold, then slide to switch quickly), swipe back from the left edge, sheets you can swipe down
- Dark and light design, works offline on iPhone, Android, tablet and PC

### Publish on GitHub Pages

1. Create a new repository on GitHub, e.g. `Work-Time` (visibility: **Public**).
2. **Add file → Upload files** and select all files from this folder (on iPhone: tap "Select" in the file picker and mark all). `index.html` must be in the root folder.
3. Tap **Commit changes**.
4. **Settings → Pages**: choose branch `main` and `/ (root)`, then **Save**.
5. After a minute or two the app is live at
   `https://YOUR-USERNAME.github.io/Work-Time/`

### Install on iPhone

1. Open the address in **Safari**.
2. Tap **Share** and choose **"Add to Home Screen"**.
3. From now on, always open Work Time from the new app icon.

> On iPhone, the home screen app has its own storage, separate from Safari. Always use the same one (preferably the installed app). You can move your data any time via **Settings → Save Backup**.

On Android: open the address in Chrome, menu (⋮) → **Install app** or **Add to Home screen**.

### Updates

To update, upload the new files to the repository (replace the old ones). For small updates `index.html` is enough. Your entries are kept because they are stored on the device, not in the file. GitHub sometimes needs a few minutes; then close the app once and reopen it.

### How it calculates

- **Net** = end − start − break
- **Automatic break**: over 6 h present 30 min, over 9 h 45 min. If you clock a longer break, your actual break counts.
- **Daily difference** = net − target for that weekday. Days without an entry don't count (can be turned on under Settings → Overtime).
- **Vacation, sick, holiday and school without times** are credited with the day's target, difference 0.
- **Time off in lieu** deducts the day's target from your overtime balance.
- **On public holidays** the target is 0, every minute worked counts as overtime.
- **Total overtime** = starting balance + all daily differences up to today. A running clock-in only counts after you clock out.

### Privacy

Work Time stores everything locally in your device's browser storage. There is no server, no account and no tracking. Without a backup your data is gone if you delete the app or clear website data, so save a backup now and then.

---

## Deutsch

**Work Time** ist eine kostenlose Zeiterfassung fürs Handy: Arbeitszeit mit einem Tipp stempeln, Überstunden, Urlaub und Krankheitstage im Blick behalten und am Monatsende einen Stundenzettel als PDF exportieren. Die App läuft komplett im Browser, funktioniert offline und lässt sich wie eine normale App auf den Home-Bildschirm legen.

Kein Konto, keine Werbung, kein Abo. Alle Daten bleiben auf deinem Gerät.

<p align="center">
  <img src="screenshots.png" alt="Screenshots" width="100%">
</p>

### Funktionen

- **Stempeluhr**: Ein- und Ausstempeln mit einem Tipp, Pausen starten und beenden, Live-Ring und Anzeige, wann dein Soll erreicht ist
- **12 Sprachen**: Deutsch, Englisch, Französisch, Italienisch, Spanisch, Niederländisch, Dänisch, Portugiesisch, Polnisch, Türkisch, Russisch und Chinesisch. Beim ersten Start wählbar, später unter **Einstellungen → Sprache**. „Automatisch“ folgt der Sprache des iPhones
- **Überstunden**: Woche, Monat, Jahr und Gesamt
- **Automatische Pause** wie im Arbeitszeitgesetz (über 6 Std. 30 min, über 9 Std. 45 min), Grenzen frei einstellbar, alternativ feste oder keine Pause
- **Einträge**: Arbeit, Schule, Urlaub (auch halbe Tage), Krank, Feiertag, Zeitausgleich; Urlaub und Krankheit auch als Zeitraum
- **Gesetzliche Feiertage** für alle 16 Bundesländer, automatisch frei und beim Urlaub übersprungen
- **Sollzeit pro Wochentag**, Startsaldo für Überstunden aus einer anderen App
- **Urlaubskonto**: Anspruch, genommen, geplant, Resturlaub und Übertrag aus dem Vorjahr
- **Statistik**: Wochen- und Monatsdiagramm, Monatstabelle, Ø Beginn, Ø Feierabend, Ø Arbeitszeit
- **Export**: Stundenzettel als PDF (mit Unterschriftszeile), CSV für Excel/Numbers
- **Backup**: alle Daten als Datei sichern und auf einem neuen Handy wieder laden
- **Mehrere Profile**, z. B. für einen zweiten Job oder eine weitere Person
- **Bedienung wie bei iOS**: schwebende Tab-Leiste (gedrückt halten und ziehen zum schnellen Wechseln), Wisch-zurück vom linken Rand, Sheets zum Runterwischen
- Dunkles und helles Design, läuft offline, auf iPhone, Android, Tablet und PC

### Auf GitHub Pages veröffentlichen

1. Auf GitHub ein neues Repository anlegen, z. B. `Work-Time` (Sichtbarkeit: **Public**).
2. **Add file → Upload files** und alle Dateien aus diesem Ordner auswählen (auf dem iPhone: in der Dateiauswahl oben auf „Auswählen“ tippen und alle markieren). `index.html` muss direkt im Hauptverzeichnis liegen.
3. **Commit changes** drücken.
4. **Settings → Pages**: Bei *Branch* `main` und `/ (root)` wählen und **Save**.
5. Nach ein bis zwei Minuten ist die App erreichbar unter
   `https://DEIN-BENUTZERNAME.github.io/Work-Time/`

### Auf dem iPhone installieren

1. Die Adresse in **Safari** öffnen.
2. Unten auf **Teilen** tippen und **„Zum Home-Bildschirm“** wählen.
3. Ab jetzt Work Time immer über das neue App-Symbol öffnen.

> Die App auf dem Home-Bildschirm hat auf dem iPhone ihren eigenen Speicher, getrennt von Safari. Benutze deshalb immer dieselbe (am besten die installierte App). Daten kannst du jederzeit über **Einstellungen → Backup speichern** übertragen.

Auf Android: Adresse in Chrome öffnen, Menü (⋮) → **App installieren** bzw. **Zum Startbildschirm hinzufügen**.

### Updates

Für ein Update einfach die neuen Dateien im Repository hochladen (die alten ersetzen). Bei kleinen Updates reicht `index.html`. Deine Einträge bleiben dabei erhalten, weil sie auf dem Gerät gespeichert sind und nicht in der Datei. GitHub braucht manchmal ein paar Minuten, bis die neue Version ankommt; danach die App einmal schließen und neu öffnen.

### So wird gerechnet

- **Netto** = Ende − Beginn − Pause
- **Pause automatisch**: über 6 Std. Anwesenheit 30 min, über 9 Std. 45 min. Machst du beim Stempeln eine längere Pause, zählt deine echte Pause.
- **Differenz pro Tag** = Netto − Soll des Wochentags. Tage ohne Eintrag zählen nicht (optional einschaltbar unter Einstellungen → Überstunden).
- **Urlaub, Krank, Feiertag und Schule ohne Uhrzeit** werden mit dem Soll des Tages angerechnet, Differenz 0.
- **Zeitausgleich** zieht das Soll des Tages vom Überstundenkonto ab.
- **An gesetzlichen Feiertagen** ist das Soll 0, jede gearbeitete Minute zählt als Überstunde.
- **Überstunden gesamt** = Startsaldo + Summe aller Tagesdifferenzen bis heute. Eine laufende Stempelung zählt erst nach dem Ausstempeln.

### Datenschutz

Work Time speichert alles nur lokal im Browser-Speicher deines Geräts. Es gibt keinen Server, kein Konto und kein Tracking. Ohne Backup sind die Daten weg, wenn du die App löschst oder die Website-Daten zurücksetzt, also ab und zu ein Backup speichern.

---

## Files / Dateien

| File / Datei | Purpose / Zweck |
|---|---|
| `index.html` | The complete app / Die komplette App |
| `manifest.webmanifest` | Name, icon and colors for the home screen / Name, Symbol und Farben für den Home-Bildschirm |
| `sw.js` | Offline mode / Offline-Modus |
| `icon.svg` | Logo (vector / Vektor) |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | App icons for Android and browsers / App-Symbole für Android und Browser |
| `apple-touch-icon.png` | App icon for iPhone and iPad / App-Symbol für iPhone und iPad |
| `favicon-32.png` | Browser tab icon / Symbol im Browser-Tab |
| `banner.png`, `screenshots.png`, `screenshots-en.png` | Images for this page / Bilder für diese Seite |

## License / Lizenz

MIT, see / siehe [LICENSE](LICENSE).
