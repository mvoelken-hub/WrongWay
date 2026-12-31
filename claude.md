# CLAUDE.md

## Projektbeschreibung

Website des privaten Motorrad-Fun-Race-Teams **Wrong Way** (https://wrongway.bike/). Kein Shop, kein Veranstalter. Besucher sollen sehen, wer wir sind, wo wir fahren und wie sie uns erreichen, und Lust bekommen, das Team kennenzulernen.

Der Name ist einheitlich „Wrong Way“, nicht „Wrong Way Customs“.

## Technik und Hosting

* Statisches HTML, eigenes CSS, Vanilla JS. **Kein Framework, kein Build-Schritt, kein Backend.**
* GitHub Pages: Jeder Push auf `main` lädt das gesamte Repository hoch und ist sofort live (`.github/workflows/static.yml`). Workflow und `CNAME` nicht ändern.
* **Keine Anfragen an fremde Server**: keine CDNs, Tracker, externen Schriften oder Skripte.
* Nur relative Pfade. Ausnahme: `og:url` und `og:image` brauchen absolute Adressen.
* **Groß- und Kleinschreibung zählt** auf GitHub Pages, auf Windows nicht. Maßgeblich ist `git ls-files` (Beispiel: `team_marc.JPG`). Neue Dateien klein schreiben, ohne Leerzeichen und Umlaute.
* Lokal starten: `npx serve -p 3000 .` (auch in `.claude/launch.json`). Die Galerie lädt Daten per `fetch()` und funktioniert nicht über `file://`.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html`, `team.html`, `strecken.html`, `galerie.html`, `kontakt.html` | Die fünf Seiten. Dateinamen nicht ändern, damit Links funktionieren. |
| `impressum.html`, `datenschutz.html` | Noch nicht verlinkt, im Impressum fehlen Angaben (siehe „Rechtliches“) |
| `css/style.css` | Gesamtes CSS für alle Seiten, Custom Properties ganz oben |
| `data/team.js` | **Einzige Stelle für alle Team-Angaben** (Teamseite und Vorschau auf der Startseite) |
| `data/gallery.json` | Fotos der Galerie |
| `js/site.js` | Menü und Teamvideo |
| `js/team.js` | Baut Team-Vorschau und Profile aus `data/team.js` |
| `js/gallery.js` | Fotos, Filter und Großansicht |
| `fonts/` | Lokale Schriften mit Lizenz (`OFL.txt`) |
| `images/web/` | Weboptimierte Bilder. Nur diese werden auf den Seiten eingebunden. |
| `images/gallery/`, `images/team/`, `images/tracks/` | Originale, nicht direkt einbinden |
| `archiv/` | Nicht mehr benötigte Dateien in ihrer alten Ordnerstruktur. Wird mit veröffentlicht, aber nirgends eingebunden. |

Header, Menü und Footer sind in jede Seite kopiert. Änderungen daran immer in allen Seiten machen, auch in `impressum.html` und `datenschutz.html`. Die aktive Seite bekommt `aria-current="page"`, im Menü und im Footer.

**Nichts endgültig löschen.** Was nicht mehr gebraucht wird, kommt nach `archiv/`.

## Inhalte pflegen

### Team
In `data/team.js`. Leere Angaben (`''`) erscheinen nicht auf der Seite. Mitglieder ohne jede Angabe bekommen einen randlosen Willkommens-Auftritt mit „Neu“, ab der ersten Angabe wird daraus automatisch ein normales Profil. Für **Lola** gibt es dort einen markierten Block, Startnummer, Bikes, Lieblingsstrecke, Erfahrung, Fun Fact und Foto fehlen noch. Nichts davon erfinden.

### Galerie
Eintrag in `data/gallery.json`:

```json
{
  "src": "images/web/gallery/img_023-gross.webp",
  "small": "images/web/gallery/img_023-480.webp",
  "medium": "images/web/gallery/img_023-960.webp",
  "width": 1920,
  "height": 1280,
  "alt": "Beschreiben, was zu sehen ist",
  "category": "Pitbike"
}
```

`width` und `height` sind die Maße von `src`. `small` (480 px breit) und `medium` (960 px breit) können fehlen. Eine neue `category` erscheint automatisch als Filter.

### Bilder aufbereiten
WebP, Metadaten entfernt, Ausrichtung übernommen. Beispiel für die 480er-Fassung:

```
npx sharp-cli -i images/gallery/img_023.jpg -o images/web/gallery/img_023-480.webp --quality 75 rotate -- resize 480
```

Große Fassung höchstens 1920 px breit. Im HTML immer `width`, `height` und `alt` angeben. `loading="lazy"` für alles außer Bildern im sichtbaren Startbereich.

Fotos von Teammitgliedern nur zuschneiden, skalieren und komprimieren, nie inhaltlich verändern. Keine neuen KI-generierten Bilder einführen. Ausnahme ist Lolas Platzhalter, bis ihr Foto da ist.

### Rechtliches
`datenschutz.html` ist ausgefüllt. `impressum.html` ist noch ein Entwurf, offene Stellen stehen dort in `<mark>`. Beide Seiten erst zusammen freischalten:

1. Im Impressum den Namen in der `<mark>`-Stelle eintragen, die Anschrift ergänzen (Felder auf Wunsch des Teams vorerst entfernt) und den Entwurfshinweis (`.legal__draft`) löschen. Name und Anschrift stehen nur dort, die Datenschutzseite verweist darauf.
2. In allen Seiten im Footer den Kommentar um die Links „Impressum“ und „Datenschutz“ entfernen.

Kommt etwas dazu, das Daten überträgt (Formular, Karte, eingebettetes Video, Statistik), muss die Datenschutzerklärung angepasst werden.

## Design

Ausgangspunkt ist das Logo: kursiv, kantig, rissig, Gelbgrün auf Schwarz.

* **Farben** (Custom Properties in `css/style.css`): `--black` #0a0b07 (Grund), `--surface` #14160e (abgesetzte Flächen), `--line` #343828 (Linien), `--text` #f2f4e8, `--text-muted` #b6bba6, `--accent` #c1dc40 (aus dem Logo gemessen), `--accent-light` nur für Hover. **Gelbgrün ist die einzige Akzentfarbe.** Auf Gelbgrün steht Text immer in `--black`.
* **Schriften**: Überschriften, Startnummern und Mailadresse in Sofia Sans Extra Condensed Black Italic (`--font-display`), Überschriften in Großbuchstaben und eng gesetzt. Fließtext in Sofia Sans (`--font-body`).
* **Fotos tragen die Seite**: groß, randlos, mit schmaler Fuge (`--seam`) aneinander. Keine abgerundeten Karten, keine Schatten, keine Rahmen um Bilder.
* **Schrägen sparsam**: Buttons und Filter (`skewX(-10deg)`), Video, Profilfotos und der Teamstreifen am Desktop. Nicht auf weitere Elemente ausdehnen.
* **Startnummern** sind das wiederkehrende Element und immer groß in Gelbgrün.
* **Gelbgrüne Fläche** nur für den Kontaktaufruf (`.contact-band`), einmal pro Seite.
* **Tagline im Hero** (`.lockup`): Die Zeilen sind über `cqi` auf gleiche Breite gesetzt. Bei Textänderungen die Teiler in `.lockup__line--1` bis `--3` und `.lockup__wrap` neu bestimmen.
* **Logo**: `images/web/logo-wrongway-480.webp` im Header, `logo-wrongway.webp` im Footer. Zugeschnitten aus `images/logo.png`, Schriftzug unverändert.
* **Bewegung** nur unter `prefers-reduced-motion: no-preference`. Das Teamvideo startet dann nicht von selbst und hat immer einen Pause-Knopf.

### Umbruchpunkte
Mobile zuerst. `48rem` (768 px): Menü ausgeklappt, zweispaltige Abschnitte. `64rem` (1024 px): volle Desktop-Anordnung. Prüfen in 375, 768 und 1440 px, zusätzlich 320 und 1920 px.

## Seiten

* **Startseite**: Hero-Foto mit Tagline und zwei Buttons, Über uns mit Teamvideo (`videos/team-web.mp4`, ohne Ton), Team-Vorschau, Einstieg zu Pitbike / Rennstrecke / Straße, Bildauswahl, Kontaktaufruf.
* **Team**: Gruppenfoto, danach ein Profil pro Person über volle Breite, abwechselnd links und rechts. Dadurch bleibt keine Karte übrig, egal wie viele Mitglieder es sind.
* **Strecken**: Übersicht nach Orten mit Sprungmarken (`#pitbike`, `#rennstrecke`, `#strasse`), danach je Kategorie ein großes Foto und die Orte als Liste. Die Illustrationen der Strecken bewusst klein halten.
* **Galerie**: Filter nach `category`, 2 / 3 / 4 Spalten, Großansicht als `<dialog>` mit Pfeiltasten, Esc und Wischen.
* **Kontakt**: E-Mail an `info.wrongway@gmail.com`, kein Formular.
* **Impressum, Datenschutz**: reine Textseiten (`.legal`), `noindex`.

Jede Seite hat eigenen Titel (`Seitenname | Wrong Way`), Meta-Description, Open-Graph-Angaben, Favicon und genau eine `h1`.

## Barrierefreiheit

Semantisches HTML, sichtbarer Fokus, Skip-Link, Menü per Tastatur bedienbar (Esc schließt), beschreibende Alt-Texte statt Dateinamen, Kontrast mindestens 4,5:1 für Text.

## Inhaltlicher Stil

Freundlich, authentisch, sympathisch und leicht humorvoll, ohne ins Alberne abzurutschen. Kurze Texte, direkte Ansprache mit „du“. Keine Termine, Sponsoren, Erfolge oder Zahlen erfinden. Fakten zu Personen, Bikes, Startnummern und Strecken nur nach Angabe des Teams ändern.
