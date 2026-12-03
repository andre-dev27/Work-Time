<p align="center">
  <img src="banner.png" alt="Work Time" width="100%">
</p>

**Work Time** ist eine kostenlose Zeiterfassung fürs Handy: Arbeitszeit mit einem Tipp stempeln, Überstunden, Urlaub und Krankheitstage im Blick behalten und am Monatsende einen Stundenzettel als PDF exportieren. Die App läuft komplett im Browser, funktioniert offline und lässt sich wie eine normale App auf den Home-Bildschirm legen.

Kein Konto, keine Werbung, kein Abo. Alle Daten bleiben auf deinem Gerät.

<p align="center">
  <img src="screenshots.png" alt="Screenshots" width="100%">
</p>

## Funktionen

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

## Auf GitHub Pages veröffentlichen

1. Auf GitHub ein neues Repository anlegen, z. B. `work-time` (Sichtbarkeit: **Public**).
2. **Add file → Upload files** und alle Dateien aus diesem Ordner auswählen (auf dem iPhone: in der Dateiauswahl oben auf „Auswählen“ tippen und alle markieren). `index.html` muss direkt im Hauptverzeichnis liegen.
3. **Commit changes** drücken.
4. **Settings → Pages**: Bei *Branch* `main` und `/ (root)` wählen und **Save**.
5. Nach ein bis zwei Minuten ist die App erreichbar unter
   `https://DEIN-BENUTZERNAME.github.io/work-time/`

## Auf dem iPhone installieren

1. Die Adresse in **Safari** öffnen.
2. Unten auf **Teilen** tippen und **„Zum Home-Bildschirm“** wählen.
3. Ab jetzt Work Time immer über das neue App-Symbol öffnen.

> Die App auf dem Home-Bildschirm hat auf dem iPhone ihren eigenen Speicher, getrennt von Safari. Benutze deshalb immer dieselbe (am besten die installierte App). Daten kannst du jederzeit über **Einstellungen → Backup speichern** übertragen.

Auf Android: Adresse in Chrome öffnen, Menü (⋮) → **App installieren** bzw. **Zum Startbildschirm hinzufügen**.

## Updates

Für ein Update einfach die neuen Dateien im Repository hochladen (die alten ersetzen). Bei kleinen Updates reicht `index.html`. Deine Einträge bleiben dabei erhalten, weil sie auf dem Gerät gespeichert sind und nicht in der Datei. GitHub braucht manchmal ein paar Minuten, bis die neue Version ankommt; danach die App einmal schließen und neu öffnen.

## So wird gerechnet

- **Netto** = Ende − Beginn − Pause
- **Pause automatisch**: über 6 Std. Anwesenheit 30 min, über 9 Std. 45 min. Machst du beim Stempeln eine längere Pause, zählt deine echte Pause.
- **Differenz pro Tag** = Netto − Soll des Wochentags. Tage ohne Eintrag zählen nicht (optional einschaltbar unter Einstellungen → Überstunden).
- **Urlaub, Krank, Feiertag und Schule ohne Uhrzeit** werden mit dem Soll des Tages angerechnet, Differenz 0.
- **Zeitausgleich** zieht das Soll des Tages vom Überstundenkonto ab.
- **An gesetzlichen Feiertagen** ist das Soll 0, jede gearbeitete Minute zählt als Überstunde.
- **Überstunden gesamt** = Startsaldo + Summe aller Tagesdifferenzen bis heute. Eine laufende Stempelung zählt erst nach dem Ausstempeln.

## Datenschutz

Work Time speichert alles nur lokal im Browser-Speicher deines Geräts. Es gibt keinen Server, kein Konto und kein Tracking. Ohne Backup sind die Daten weg, wenn du die App löschst oder die Website-Daten zurücksetzt, also ab und zu ein Backup speichern.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Die komplette App |
| `manifest.webmanifest` | Name, Symbol und Farben für „Zum Home-Bildschirm“ |
| `sw.js` | Offline-Modus |
| `icon.svg` | Logo (Vektor) |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | App-Symbole für Android und Browser |
| `apple-touch-icon.png` | App-Symbol für iPhone und iPad |
| `favicon-32.png` | Symbol im Browser-Tab |
| `banner.png`, `screenshots.png` | Bilder für diese Seite |

## Lizenz

MIT, siehe [LICENSE](LICENSE).
