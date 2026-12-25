# Checking the English (and the German): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js).

## What to look for

1. **Would an American actually say it this way?** The course teaches everyday American English, not
   textbook English. If people would say it differently, change it.
2. **The German meanings and notes.** They are in everyday German, with *du*. Change anything that sounds wrong or stiff.
3. **The pronunciation guide** (*he-LOU*, *WO-ter*). It is made by `tools/pron.py` from the CMU
   dictionary. Where a word comes out wrong, add it to `EXTRA` in `tools/pron.py` in ARPAbet (the file
   explains how), then run `python3 tools/pron.py`.
4. **The computer voice.** Listen in the app: if a voice says something wrong, note it. Your recording
   (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `hello`) and the fix. After
changing a phrase, run `python3 tools/pron.py`, `node tools/check_course.js` and
`python3 tools/generate_audio.py`.

Also worth a look: the sounds in [app/letters.js](../app/letters.js), the stress page and sound pairs in
[app/tones.js](../app/tones.js), the new sentences in [app/drills.js](../app/drills.js), the word stories
in [app/etymology.js](../app/etymology.js), the songs in [app/songs.js](../app/songs.js) and the word
meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `good-evening` | Is *Good evening!* natural as a greeting in the US, or too formal? |
| `hello-phone` | Is the German what people really say when they pick up the phone? |
| `under-name` | *Under the name …*: natural at a hotel desk? |
| `cool` | Does the German sound like something people say today? |
| `cold-sick` | Is the German for *I have a cold* the everyday one? |
| `stress` (song) | The stress chant: are *a record / to record*, *a present / to present* said as taught? |
| `psalm` | Psalm 23:1–3 in the King James Version: is the German close to how the psalm is known? |
