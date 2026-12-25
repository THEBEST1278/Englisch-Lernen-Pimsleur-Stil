// English stress and tricky sounds, for the Stress page (Sounds › Stress), Listen › Hear the stress and
// Listen › Tricky sounds.
// 
// Every English word of two syllables or more has a strong syllable: longer, higher and clearer. The others
// shrink, and their vowel becomes a short weak sound. Sometimes the stress changes the meaning: a RE-cord, to re-CORD.
// 
//   check(word)        a word's stress: its syllables, which is strong, and how it is said
//   CHART              words of two, three and four syllables, by strong syllable
//   CONTRASTS          words that differ only in stress
//   CHANGES            sounds not said the way they are written, with examples
//   SOUNDS, KINDS      pairs of words that differ in one sound, chosen for German ears
// 
// Syllables and stress come from the CMU Pronouncing Dictionary (tools/pron.py). A native speaker should check
// every word (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'erste', 2: 'zweite', 3: 'dritte', 4: 'vierte', 5: 'fünfte', 6: 'sechste' };
  const LABEL = { 1: 'Betont: die 1.', 2: 'Betont: die 2.', 3: 'Betont: die 3.', 4: 'Betont: die 4.' };
  const SHORT = { 1: '1.', 2: '2.', 3: '3.', 4: '4.' };
  const TONE_NAMES = { 1: 'erste Silbe', 2: 'zweite Silbe', 3: 'dritte Silbe', 4: 'vierte Silbe' };
  const TONE_HOW = { 1: 'die erste Silbe ist betont', 2: 'die zweite Silbe ist betont', 3: 'die dritte Silbe ist betont', 4: 'die vierte Silbe ist betont' };
  const peak = x => `M2 13 L${x - 3} 13 L${x} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(5), 2: peak(10), 3: peak(15), 4: peak(19) };

  // The stress of a word, or of a word after a, an, the or to (a record, to record: the verb has the verb's
  // stress). Null for anything that is not one word.
  function check(word) {
    const t = String(word || '').trim().replace(/[.!?,]+$/, '');
    const m = t.match(/^(a|an|the|to)\s+(\S+)$/i);
    const verb = !!m && /^to$/i.test(m[1]);
    const w = (m ? m[2] : t).replace(LANG.notLetters, '');
    if (!w || /\s/.test(m ? m[2] : t)) return null;
    const parts = LANG.syllables(w, verb);
    if (!parts.length) return null;
    const n = parts.length;
    let k = parts.findIndex(s => s.stressed);
    if (k < 0) k = 0;
    const syls = parts.map((s, i) => ({ ch: s.ch, text: s.text, tone: i === k ? 'hi' : 'lo', stressed: i === k, drop: false }));
    const tone = String(Math.min(k + 1, 4));
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = syls.map(s => (s.stressed && n > 1 ? LANG.caps(s.text) : s.text)).join('-');
    a.why = n < 2
      ? "Eine Silbe: nichts zu wählen, sie ist betont."
      : `${n} Silben (${parts.map(s => s.ch).join('·')}): Betont ist die ${ORD[k + 1]}, ${parts[k].ch}. Man sagt etwa ${a.sound}: Nur die betonte Silbe klingt voll.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 Silben', '3 Silben', '4 Silben'],
    cols: [
      { key: '1', label: '1.', sub: 'betont: die erste' },
      { key: '2', label: '2.', sub: 'betont: die zweite' },
      { key: '3', label: '3.', sub: 'betont: die dritte' },
      { key: '4', label: '4.', sub: 'betont: die vierte' },
    ],
    rows: {
      '2 Silben': { 1: [W('water', null, 'Wasser'), W('coffee', null, 'Kaffee')], 2: [W('hotel', null, 'Hotel'), W('guitar', null, 'Gitarre')], 3: [], 4: [] },
      '3 Silben': { 1: [W('family', null, 'Familie'), W('yesterday', null, 'gestern')], 2: [W('tomorrow', null, 'morgen'), W('computer', null, 'Computer')], 3: [W('afternoon', null, 'Nachmittag'), W('Japanese', null, 'japanisch')], 4: [] },
      '4 Silben': { 1: [W('television', null, 'Fernsehen')], 2: [W('photographer', null, 'Fotograf')], 3: [W('education', null, 'Bildung'), W('information', null, 'Information')], 4: [W('misunderstand', null, 'missverstehen')] },
    },
  };

  // Words that differ only in stress: the noun is strong at the start, the verb at the end. And the numbers in
  // -teen and -ty.
  const CONTRASTS = [
    { key: 'record', title: 'a RE-cord oder to re-CORD', note: 'Eine Schallplatte, ein Rekord: RE-kerd. Aufnehmen: ri-KORD.', words: [W('a record', null, 'eine Schallplatte; ein Rekord'), W('to record', LANG.word('to') + ' ' + LANG.word('record', true), 'aufnehmen')] },
    { key: 'present', title: 'a PRE-sent oder to pre-SENT', note: 'Ein Geschenk: PRE-sent. Präsentieren: pri-SENT.', words: [W('a present', null, 'ein Geschenk'), W('to present', LANG.word('to') + ' ' + LANG.word('present', true), 'präsentieren')] },
    { key: 'object', title: 'an OB-ject oder to ob-JECT', note: 'Ein Gegenstand: AHB-dschekt. Widersprechen: eb-DSCHEKT.', words: [W('an object', null, 'ein Gegenstand'), W('to object', LANG.word('to') + ' ' + LANG.word('object', true), 'widersprechen')] },
    { key: 'desert', title: 'a DE-sert oder to de-SERT', note: 'Eine Wüste: DE-sert. Verlassen: di-SÖRT. (Der Nachtisch, dessert, klingt auch di-SÖRT.)', words: [W('a desert', null, 'eine Wüste'), W('to desert', LANG.word('to') + ' ' + LANG.word('desert', true), 'verlassen, im Stich lassen')] },
    { key: 'project', title: 'a PRO-ject oder to pro-JECT', note: 'Ein Projekt: PRAH-dschekt. Projizieren: pre-DSCHEKT.', words: [W('a project', null, 'ein Projekt'), W('to project', LANG.word('to') + ' ' + LANG.word('project', true), 'projizieren')] },
    { key: 'increase', title: 'an IN-crease oder to in-CREASE', note: 'Eine Zunahme: IN-krieß. Zunehmen: in-KRIEß.', words: [W('an increase', null, 'eine Zunahme'), W('to increase', LANG.word('to') + ' ' + LANG.word('increase', true), 'zunehmen')] },
    { key: 'permit', title: 'a PER-mit oder to per-MIT', note: 'Eine Genehmigung: PÖR-mit. Erlauben: per-MIT.', words: [W('a permit', null, 'eine Genehmigung'), W('to permit', LANG.word('to') + ' ' + LANG.word('permit', true), 'erlauben')] },
    { key: 'thirteen', title: 'thir-TEEN oder THIR-ty', note: 'Dreizehn ist hinten betont, dreißig vorn. So hält man sie auseinander, vor allem bei Preisen und Uhrzeiten.', words: [W('thirteen', null, 'dreizehn'), W('thirty', null, 'dreißig')] },
    { key: 'fourteen', title: 'four-TEEN oder FOR-ty', note: 'Vierzehn: for-TIEN. Vierzig: FOR-ti.', words: [W('fourteen', null, 'vierzehn'), W('forty', null, 'vierzig')] },
    { key: 'fifteen', title: 'fif-TEEN oder FIF-ty', note: 'Fünfzehn: fif-TIEN. Fünfzig: FIF-ti.', words: [W('fifteen', null, 'fünfzehn'), W('fifty', null, 'fünfzig')] },
    { key: 'sixteen', title: 'six-TEEN oder SIX-ty', note: 'Sechzehn: ßik-ßTIEN. Sechzig: ßIK-ßti.', words: [W('sixteen', null, 'sechzehn'), W('sixty', null, 'sechzig')] },
  ];

  // Sounds not said the way they are written: one card each on the Stress page.
  const CHANGES = [
    { key: 'schwa', title: 'Unbetonte Vokale schrumpfen', note: 'Außerhalb der betonten Silbe wird fast jeder Vokal zu einem kurzen e, wie in bitte: banana ist be-NÄ-ne, about ist e-BAUT. Nichts verändert deinen Akzent so sehr: Sprich nicht jeden Vokal voll aus.',
      words: [W('banana', null, 'eine Banane'), W('about', null, 'über, ungefähr'), W('today', null, 'heute'), W('problem', null, 'Problem')] },
    { key: 'flap', title: 'Das t zwischen Vokalen wird weich', note: 'Im amerikanischen Englisch wird ein t zwischen zwei Vokalen ganz kurz und weich, fast ein d: water, better, city.',
      words: [W('water', null, 'Wasser'), W('better', null, 'besser'), W('city', null, 'Stadt'), W('party', null, 'Party')] },
    { key: 'gonna', title: 'going to, want to: gonna, wanna', note: 'Schnell gesprochen wird going to zu gonna und want to zu wanna. Man schreibt es nicht so, aber man hört es ständig.',
      words: [W('I\'m going to go.', null, 'ich werde gehen'), W('I want to eat.', null, 'ich will essen')] },
    { key: 'can', title: 'can und can\'t', note: 'Im Satz ist can kurz und schwach, fast nur kn; can\'t ist lang und stark, und das t hört man kaum. Achte auf den Vokal.',
      words: [W('I can go.', null, 'ich kann gehen'), W('I can\'t go.', null, 'ich kann nicht gehen')] },
    { key: 'linking', title: 'Die Wörter hängen zusammen', note: 'Ein Konsonant am Ende hängt sich an den Vokal des nächsten Wortes. Anders als im Deutschen gibt es dazwischen keinen Knacks: an apple, turn it off, come in.',
      words: [W('an apple', null, 'ein Apfel'), W('Turn it off.', null, 'mach es aus'), W('Come in.', null, 'komm rein')] },
    { key: 'ed', title: 'Das -ed ist fast nie eine Silbe', note: 'worked ist eine Silbe, wörkt; played auch, pleyd. Nur nach t oder d hört man eine Silbe: WON-tid.',
      words: [W('worked', null, 'arbeitete'), W('played', null, 'spielte'), W('wanted', null, 'wollte')] },
    { key: 'silent', title: 'Stumme Buchstaben', note: 'Viele Wörter haben stumme Buchstaben: das gh in night, das k in know, das w in write, das l in walk, das b in climb.',
      words: [W('night', null, 'Nacht'), W('know', null, 'wissen'), W('write', null, 'schreiben'), W('walk', null, 'gehen')] },
    { key: 'th', title: 'the vor einem Vokal', note: 'the spricht man vor einem Konsonanten mit kurzem e (the car) und vor einem Vokal mit i (the apple).',
      words: [W('the car', null, 'das Auto'), W('the apple', null, 'der Apfel')] },
  ];

  // Pairs that differ in one sound, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'full', kind: 'u', title: 'full oder fool', words: [W('full', null, 'voll'), W('fool', null, 'Dummkopf')] },
    { key: 'think', kind: 'th', title: 'think oder sink', words: [W('think', null, 'denken'), W('sink', null, 'Spüle')] },
    { key: 'three', kind: 'th', title: 'three oder tree', words: [W('three', null, 'drei'), W('tree', null, 'Baum')] },
    { key: 'thank', kind: 'th', title: 'thank oder tank', words: [W('thank', null, 'danken'), W('tank', null, 'Tank')] },
    { key: 'they', kind: 'th', title: 'they oder day', words: [W('they', null, 'sie (mehrere)'), W('day', null, 'Tag')] },
    { key: 'mouth', kind: 'th', title: 'mouth oder mouse', words: [W('mouth', null, 'Mund'), W('mouse', null, 'Maus')] },
    { key: 'vest', kind: 'vw', title: 'vest oder west', words: [W('vest', null, 'Weste'), W('west', null, 'Westen')] },
    { key: 'vine', kind: 'vw', title: 'vine oder wine', words: [W('vine', null, 'Rebe'), W('wine', null, 'Wein')] },
    { key: 'verse', kind: 'vw', title: 'verse oder worse', words: [W('verse', null, 'Vers'), W('worse', null, 'schlechter')] },
    { key: 'cat', kind: 'a', title: 'cat oder cut', words: [W('cat', null, 'Katze'), W('cut', null, 'schneiden')] },
    { key: 'hat', kind: 'a', title: 'hat oder hot', words: [W('hat', null, 'Hut'), W('hot', null, 'heiß')] },
    { key: 'bad', kind: 'a', title: 'bad oder bed', words: [W('bad', null, 'schlecht'), W('bed', null, 'Bett')] },
    { key: 'man', kind: 'a', title: 'man oder men', words: [W('man', null, 'Mann'), W('men', null, 'Männer')] },
    { key: 'bat', kind: 'voice', title: 'bad oder bat', words: [W('bad', null, 'schlecht'), W('bat', null, 'Fledermaus')] },
    { key: 'bag', kind: 'voice', title: 'bag oder back', words: [W('bag', null, 'Tasche'), W('back', null, 'Rücken')] },
    { key: 'dog', kind: 'voice', title: 'dog oder dock', words: [W('dog', null, 'Hund'), W('dock', null, 'Dock')] },
    { key: 'leaf', kind: 'voice', title: 'leave oder leaf', words: [W('leave', null, 'weggehen'), W('leaf', null, 'Blatt')] },
    { key: 'eyes', kind: 'voice', title: 'eyes oder ice', words: [W('eyes', null, 'Augen'), W('ice', null, 'Eis')] },
    { key: 'rise', kind: 'z', title: 'rise oder rice', words: [W('rise', null, 'aufsteigen'), W('rice', null, 'Reis')] },
    { key: 'zip', kind: 'z', title: 'zip oder sip', words: [W('zip', null, 'Reißverschluss'), W('sip', null, 'Schluck')] },
    { key: 'chjeep', kind: 'j', title: 'cheap oder jeep', words: [W('cheap', null, 'billig'), W('jeep', null, 'Jeep')] },
    { key: 'joke', kind: 'j', title: 'joke oder choke', words: [W('joke', null, 'Witz'), W('choke', null, 'ersticken')] },
  ];
  const KINDS = { u: 'langes oder kurzes u', th: 'th oder s, t, d', vw: 'v oder w', a: 'a, e, o, u', voice: 'Wortende: weich oder hart', z: 'z oder s', j: 'j oder ch' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
