// The language this app teaches: (American) English, for German speakers. Everything the engine
// (app.js) needs to know about English is here. The narrator speaks German; the voices speak English.
(function () {
  const PRON = (typeof window !== 'undefined' && window.PRON) || (typeof require !== 'undefined' ? (() => { try { global.window = global.window || {}; require('./pron.js'); return window.PRON; } catch (e) { return {}; } })() : {});
  const lower = s => s.toLowerCase().replace(/’/g, "'");
  // A word in the pronunciation guide (app/pron.js, from tools/pron.py): the letters as a German reader
  // says them, hyphens between the syllables and the stressed one in capitals. Words that are not in it stay
  // as they are written.
  const entry = w => PRON[lower(w)];
  const guideOf = w => { const e = entry(w); return e ? (Array.isArray(e) ? e[0] : e) : null; };
  const caps = s => s.replace(/ß/g, '\u0001').toUpperCase().replace(/\u0001/g, 'ß');
  function word(w, verb) {
    const e = (verb && PRON[lower(w) + '>']) || entry(w);
    const g = e ? (Array.isArray(e) ? e[0] : e) : null;
    return g ? g.split('·').map(s => (s.startsWith("'") ? caps(s.slice(1)) : s)).join('-') : w;
  }
  // Names and words that always have a capital (kept at the start of a sentence).
  const NAMES = ['i', "i'm", "i'll", "i've", "i'd", 'david', 'sarah', 'emily', 'john', 'mike', 'lisa', 'mary',
    'america', 'american', 'english', 'spanish', 'mexico', 'mexican', 'new', 'york', 'california', 'texas',
    'florida', 'chicago', 'los', 'angeles', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday',
    'sunday', 'january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october',
    'november', 'december', 'god', 'lord', 'jesus', 'christmas', 'christ', 'mr', 'mrs', 'ms', 'dr', 'ok', 'tom', 'anna',
    'peter', 'jim', 'kate', 'spain', 'colombia', 'puerto', 'rico', 'guatemala', 'miami', 'internet', 'french', 'france', 'german', 'germany', 'portuguese', 'brazil', 'brazilian', 'portugal',
    'paris', 'berlin', 'austria', 'canada', 'martin', 'schmidt', 'silva'];
  const WORD = /[A-Za-z]+(?:['’-][A-Za-z]+)*/g;

  const api = {
    code: 'en',
    bcp47: 'en-US',
    // the browser voice that narrates
    narrator: 'de-DE',
    narratorPrefer: ['de-de', 'de'],
    name: 'Englisch',
    dir: 'ltr',
    // The two people in every conversation (Microsoft's voices Andrew and Ava, until a native speaker's
    // recordings replace them).
    speakers: { male: 'David', female: 'Sarah' },
    testPhrase: 'Hello! How are you?',
    notLetters: /[^A-Za-z'’-]/g,
    wordRe: /[A-Za-z]/,
    romUnit: /[^\s—–]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: no capitals, punctuation or apostrophes.
    speechNorm: s => lower(s).replace(/\bokay\b/g, 'ok').replace(/[\s.,!?…'"“”«»:;()—–-]/g, ''),
    syncUrl: 'https://englisch-de-sync.businessempire767.workers.dev',

    // Sounds: which letters of `text` make the sound of the card `it` (it.spell: the ways to write it,
    // e.g. ['th']).
    part(it, text) {
      const on = [...text].map(() => false);
      const low = lower(text);
      for (const s of it.spell || [lower(it.th)]) {
        let i = low.indexOf(s);
        while (i >= 0) { for (let k = i; k < i + s.length; k++) on[k] = true; i = low.indexOf(s, i + 1); }
      }
      return on;
    },

    // The Sounds tab: the sounds of English that German lacks, or writes another way.
    letters: {
      tab: "Laute",
      kinds: { vowel: "Laut", cons: "Laut", spell: "Schreibung" },
      intro: k => "So klingt dieser Laut:",
      ask: k => "Wie sagt man diesen Laut?",
      which: k => "Welche Buchstaben machen diesen Laut? Stell sie dir vor.",
      soundAsk: it => "Wie sagt man es?",
      soundIntro: n => `${n} Laute, in jeder Runde ein paar neue`,
      spoken: true,
      today: "Fünf Minuten mit den Lauten des Englischen.",
    },

    // The pronunciation guide: one unit per word (hello: he-LOU).
    romanize(text) {
      // after to, I, you … it is the verb: to record, reCORD
      return String(text || '').replace(WORD, (w, i, all) => word(w, /(?:^|[^A-Za-z'])(?:to|I|you|we|they|can|will|don't)\s+$/i.test(all.slice(0, i)))).replace(/[“”]/g, '"');
    },
    // The key of a word's recording and meaning: the word itself, in lower case when the capital is only there
    // because the sentence starts (not in names, nor in I).
    wordKey(text, from, to) {
      const w = text.slice(from, to).replace(api.notLetters, '').replace(/’/g, "'").replace(/^[-']+|[-']+$/g, '');
      const at = from + Math.max(0, text.slice(from, to).search(/[A-Za-z]/));
      const before = text.slice(0, at).replace(/[\s"“”'()—–-]+$/, '');
      const starts = !before || /[.!?…:]$/.test(before);
      return starts && /^[A-Z]/.test(w) && !NAMES.includes(lower(w)) && !/^[A-Z]{2,}$/.test(w) ? w.charAt(0).toLowerCase() + w.slice(1) : w;
    },
    // The syllables of a word, for the Stress page: [{ ch, text, stressed }] (ch: as written, text: the
    // guide). `verb`: the form with the other stress (reCORD).
    syllables(w, verb) {
      const e = (verb && PRON[lower(w) + '>']) || entry(w);
      if (!e) return [];
      const [g, s] = Array.isArray(e) ? e : [e, null];
      const gs = g.split('·');
      const ss = s ? s.split('·') : gs.map(x => x.replace("'", ''));
      const one = gs.length < 2;
      return gs.map((t, i) => ({ ch: ss[i], text: t.replace("'", ''), stressed: one || t.startsWith("'"), spelled: !!s }));
    },
    word,
    caps,
    guide: guideOf,

    // English hardly changes with who speaks, but the engine allows it (names: My name is {David|Sarah}).
    //   {m|f}      the speaker's form: a man | a woman
    //   {>m|f}     the listener's form: to a man | to a woman
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
