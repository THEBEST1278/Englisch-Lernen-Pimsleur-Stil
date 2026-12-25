# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** German-speaking beginners. The app, the narrator and the notes are in German, with *du*;
  the course teaches everyday American English.
- **Phrases** (`app/course.js`): `I(id, meaning in German, English, note in German, parts)`. In a
  note, English goes in [square brackets] so the English voice says it.
- **Names:** the learner's name changes with the voice they chose: `My name is {David|Sarah}.`
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it from `app/pron.js`. After adding
  words, run `python3 tools/pron.py`. A word the dictionary lacks goes in `EXTRA` in `tools/pron.py`.
- **Check your work:** `node tools/check_course.js` catches duplicates, words without a pronunciation
  guide, and words without a meaning.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
