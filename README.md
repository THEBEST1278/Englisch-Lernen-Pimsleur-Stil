# Englisch lernen nach Gehör

*English by ear*

Ein kostenloser Kurs für **amerikanisches Englisch**, das man **durch Hören und Sprechen lernt, ohne am Anfang lesen
zu müssen**. Wie Pimsleur und Anki in einem. Der Erzähler spricht Deutsch; die Stimmen sprechen Englisch. Weil man
Englisch nicht so sagt, wie man es schreibt, übt der Kurs ab der ersten Woche **die Laute, die das Deutsche nicht
hat** (das *th*, das englische *w*, stimmhafte Enden) und **die Betonung**, die starke Silbe jedes Wortes.

Er ist aus [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) von NewhopeLaw entstanden: dieselbe Methode
und derselbe Motor, mit einer App auf Deutsch und Englisch als Lernsprache.

## So benutzt du ihn

1. **Jeden Tag: Wörter.** Tippe auf Starten. Etwa 15 Minuten.
2. **Nach jeder Einheit: Sprechen.** Ihre Lektion bringt die Wörter in ein Gespräch. Freihändig, 20 bis 30 Minuten.
3. **Ab der zweiten Woche: Laute.** Die Laute des Englischen, ein paar Minuten am Tag.
4. **Ein paar Minuten, wenn du kannst: Hören › Hör die Betonung und Schwierige Laute.**

Die Karte **Heute** unter Wörter sagt immer, was als Nächstes kommt. Siehe [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Die Aussprache

- **Eine Aussprachehilfe mit deutschen Buchstaben,** die betonte Silbe in GROSSBUCHSTABEN: *hello* ist *he-LOU*,
  *water* ist *WO-ter*, *tomorrow* ist *te-MAH-rou*. *th* ist das th von *think*, *dh* das von *this*; *ß* ist das
  scharfe s, *s* das summende; *w* ist das englische w mit runden Lippen, *v* das deutsche w. Sie kommt aus dem
  [CMU Pronouncing Dictionary](https://github.com/cmusphinx/cmudict), mit `tools/pron.py`.
- **Laute:** 41 Karten in 5 Gruppen: lange und kurze Vokale, gleitende Vokale, Konsonanten, wie Wörter anfangen und
  enden (die drei -ed, die drei -s) und stumme Buchstaben.
- **Laute › Betonung:** die starke Silbe, mit Farbe und Zeichnung für jede Stelle; Wörter, die sich nur in der
  Betonung unterscheiden (*a RE-cord*, *to re-CORD*; *thir-TEEN*, *THIR-ty*).
- **Hören › Hör die Betonung** und **Schwierige Laute:** Paare wie *vest / west*, *bag / back*, *bed / bad*.
- **Tippe auf ein beliebiges Wort** im leuchtenden Text: Seine Karte zeigt die Silben, wie man es sagt und was es
  bedeutet.

## Die Methode

- **Wörter** sind Audiokarten mit Wiederholung in wachsenden Abständen. Jeder Satz hat zwei Karten: *Was bedeutet
  das?* (Englisch → Deutsch) und *Wie sagt man…?* (Deutsch → Englisch).
- **Sprechen** ist eine Lektion im Pimsleur-Stil pro Einheit, rund um ein Gespräch zwischen David und Sarah
  ([app/dialogues.js](app/dialogues.js)).
- **Lieder:** ein Betonungs-Sprechgesang, für den Kurs geschrieben, *Twinkle, Twinkle, Little Star* (1806), *Row, Row,
  Row Your Boat* (1852), *Amazing Grace* (1779) und Psalm 23 aus der King-James-Bibel (1611).
- **Wortfamilien:** *help*, *helpful*, *helpless* und andere.

### Die Stimmen

Die Stimmen sind die neuronalen Stimmen von Microsoft für amerikanisches Englisch, Andrew (hier David) und Ava (Sarah),
gemacht mit [edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). Der deutsche Erzähler ist die
Stimme des Browsers. Aufnahmen von Muttersprachlern ersetzen die Computerstimmen Satz für Satz: Man macht sie in
[record.html](record.html), siehe [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Stand

- **A1, Einheiten 1 bis 30** und **A2, Einheiten 31 bis 36**: 508 Sätze, 36 Gespräche, neue Hörsätze in 36 Gruppen,
  5 Lieder.
- Jeden Satz sollte ein Muttersprachler prüfen: [docs/REVIEW.md](docs/REVIEW.md).

## Aufbau

```
index.html              die App
app/lang.js             was der Motor über Englisch wissen muss: Stimmen, Aussprachehilfe, Silben
app/pron.js             die Aussprachehilfe für jedes Wort (tools/pron.py)
app/course.js           der Kurs: Einheiten und Sätze  ← hier ergänzt man
app/dialogues.js        ein Gespräch pro Einheit
app/lexicon.js          die Bedeutung jedes Wortes, für die Wortkarte
app/letters.js          die Laute, für den Bereich Laute
app/tones.js            die Betonungstabelle, die Betonungs- und Lautpaare
app/drills.js           neue Sätze zum Hören
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        woher die Wörter kommen, und die Familien
app/songs.js            die Lieder
app/app.js              der Motor (aus dem Thai-Kurs), auf Deutsch
audio/male, audio/female    die Computerstimmen (tools/generate_audio.py)
audio/native            Aufnahmen von Muttersprachlern (tools/add_native.py)
worker/                 der Abgleich zwischen Geräten (ein Cloudflare Worker)
```

### Sätze ergänzen

Füge einer Einheit in `app/course.js` einen Eintrag hinzu. Die Hinweise sind auf Deutsch; was in [Klammern] steht, sagt
die englische Stimme:

```js
I('want-tea', 'einen Tee, bitte', 'A tea, please.', 'Das lange ie von [tea].'),
```

Und dann:

```sh
pip install edge-tts cmudict pyphen
python3 tools/pron.py               # die Aussprachehilfe der neuen Wörter
node tools/check_course.js          # Fehler: Wörter ohne Hilfe, doppelte, ohne Bedeutung
python3 tools/generate_audio.py     # die Stimmen für jeden neuen Satz
node tools/recording_list.js        # die Listen zum Aufnehmen
sh tools/bump.sh                    # neue Version, damit sich installierte Apps aktualisieren
```

## Anki-Stapel

Der ganze Kurs (außer den Liedern) ist auch ein Anki-Stapel mit denselben Aufnahmen. `.github/workflows/anki.yml` baut
ihn neu, wenn sich der Kurs oder seine Aufnahmen ändern, und hängt ihn an die [Version anki](../../releases/tag/anki); der
Link steht unter Hilfe. Zum Selbermachen: `pip install genanki && python tools/make_anki.py`.

## Veröffentlichen

Die App besteht aus statischen Dateien: Es gibt nichts zu kompilieren. Mit **GitHub Pages**: **Settings › Pages**,
**Deploy from a branch**, Branch `main`, Ordner `/ (root)`. Der Abgleich läuft über einen Cloudflare Worker (`worker/`)
unter der Adresse `syncUrl` in `app/lang.js`.

## Lizenz

CC BY-SA 4.0, wie der Thai-Kurs, aus dem er entstanden ist. Siehe [LICENSE](LICENSE). Die Aussprachehilfe kommt aus dem
CMU Pronouncing Dictionary (BSD-Lizenz mit zwei Klauseln, Carnegie Mellon University).
