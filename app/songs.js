// Songs for the Song tab. Only words that are free to use: a chant written for this app, two children's songs
// from the 19th century, a hymn from 1779, and verses of Psalm 23 in the King James Bible (1611). (A modern song
// needs its author's permission.)
//   sections: lines with th (English), en (the meaning in German), gloss: pairs [meaning, English] in the order of
//             the meaning, so it lights up word by word. rom comes from app/lang.js.
//   words: the key vocabulary, taught at the start of the lesson (and added to Words)
// node tools/check_course.js checks them too. A native speaker should check every line.
window.SONGS = [
  {
    id: 'stress',
    title: 'RE-cord, re-CORD',
    titleEn: 'Das Betonungslied',
    artist: 'Ein Lied für die Betonung · für diese App geschrieben',
    source: '',
    video: '',
    about: 'Wörter, die gleich geschrieben, aber anders betont werden, und die Zahlen, die man nur daran unterscheidet. Übertreibe: die betonte Silbe lang und hoch, die anderen klein. Klatsche auf die betonte Silbe.',
    sections: [
      { name: 'Lied', lines: [
        { th: 'A record, to record', en: 'eine Platte, aufnehmen', gloss: [['eine Platte', 'A record'], ['aufnehmen', 'to record']] },
        { th: 'I record a record', en: 'ich nehme eine Platte auf', gloss: [['ich nehme', 'I record'], ['eine Platte', 'a record']] },
        { th: 'A present, to present', en: 'ein Geschenk, präsentieren', gloss: [['ein Geschenk', 'A present'], ['präsentieren', 'to present']] },
        { th: 'I present a present', en: 'ich präsentiere ein Geschenk', gloss: [['ich präsentiere', 'I present'], ['ein Geschenk', 'a present']] },
        { th: 'Thirteen, thirty', en: 'dreizehn, dreißig', gloss: [['dreizehn', 'Thirteen'], ['dreißig', 'thirty']] },
        { th: 'Fifteen, fifty', en: 'fünfzehn, fünfzig', gloss: [['fünfzehn', 'Fifteen'], ['fünfzig', 'fifty']] },
      ] },
    ],
    words: [
      { id: 'song-a-record', en: 'eine Schallplatte, ein Rekord', th: 'A record' },
      { id: 'song-to-record', en: 'aufnehmen', th: 'To record' },
      { id: 'song-a-present', en: 'ein Geschenk', th: 'A present' },
      { id: 'song-to-present', en: 'präsentieren', th: 'To present' },
    ],
    more: [
    ],
  },
  {
    id: 'twinkle',
    title: 'Twinkle, Twinkle, Little Star',
    titleEn: 'Funkel, funkel, kleiner Stern',
    artist: 'Jane Taylor, 1806 · Kinderlied',
    source: 'https://en.wikipedia.org/wiki/Twinkle,_Twinkle,_Little_Star',
    sourceLabel: 'Über das Lied',
    video: '',
    about: 'Das Schlaflied, das alle englischsprachigen Kinder kennen, mit derselben Melodie wie Morgen kommt der Weihnachtsmann. Achte auf das lange i in sky und high: Es klingt wie ei in mein.',
    sections: [
      { name: 'Strophe', lines: [
        { th: 'Twinkle, twinkle, little star,', en: 'funkel, funkel, kleiner Stern,', gloss: [['funkel, funkel', 'Twinkle, twinkle'], ['kleiner Stern', 'little star']] },
        { th: 'How I wonder what you are!', en: 'wie ich mich frage, was du bist!', gloss: [['wie', 'How'], ['ich mich frage', 'I wonder'], ['was', 'what'], ['du bist', 'you are']] },
        { th: 'Up above the world so high,', en: 'hoch über der Welt, so hoch,', gloss: [['hoch', 'Up'], ['über', 'above'], ['der Welt', 'the world'], ['so hoch', 'so high']] },
        { th: 'Like a diamond in the sky.', en: 'wie ein Diamant am Himmel.', gloss: [['wie', 'Like'], ['ein Diamant', 'a diamond'], ['am Himmel', 'in the sky']] },
      ] },
    ],
    words: [
      { id: 'song-star', en: 'ein Stern', th: 'A star' },
      { id: 'song-little', en: 'klein', th: 'Little' },
      { id: 'song-sky', en: 'der Himmel', th: 'The sky' },
      { id: 'song-world', en: 'die Welt', th: 'The world' },
    ],
    more: [
      { id: 'song-high', en: 'hoch', th: 'High' },
      { id: 'song-wonder', en: 'ich frage mich', th: 'I wonder' },
    ],
  },
  {
    id: 'row',
    title: 'Row, Row, Row Your Boat',
    titleEn: 'Rudere, rudere, rudere dein Boot',
    artist: 'Kinderlied, 1852',
    source: 'https://en.wikipedia.org/wiki/Row,_Row,_Row_Your_Boat',
    sourceLabel: 'Über das Lied',
    video: '',
    about: 'Ein Lied mit vier Zeilen, das man im Kanon singt: Jede Stimme beginnt, wenn die vorige bei der zweiten Zeile ist. Übe das englische r, mit der Zunge nach hinten, und das lange i in dream.',
    sections: [
      { name: 'Kanon', lines: [
        { th: 'Row, row, row your boat', en: 'rudere, rudere, rudere dein Boot', gloss: [['rudere, rudere, rudere', 'Row, row, row'], ['dein Boot', 'your boat']] },
        { th: 'Gently down the stream.', en: 'sanft den Bach hinunter.', gloss: [['sanft', 'Gently'], ['den Bach hinunter', 'down the stream']] },
        { th: 'Merrily, merrily, merrily, merrily,', en: 'fröhlich, fröhlich, fröhlich, fröhlich,', gloss: [['fröhlich, fröhlich, fröhlich, fröhlich', 'Merrily, merrily, merrily, merrily']] },
        { th: 'Life is but a dream.', en: 'das Leben ist nur ein Traum.', gloss: [['das Leben', 'Life'], ['ist nur', 'is but'], ['ein Traum', 'a dream']] },
      ] },
    ],
    words: [
      { id: 'song-boat', en: 'ein Boot', th: 'A boat' },
      { id: 'song-life', en: 'das Leben', th: 'Life' },
      { id: 'song-dream', en: 'ein Traum', th: 'A dream' },
    ],
    more: [
      { id: 'song-gently', en: 'sanft', th: 'Gently' },
      { id: 'song-stream', en: 'ein Bach, die Strömung', th: 'A stream' },
    ],
  },
  {
    id: 'grace',
    title: 'Amazing Grace',
    titleEn: 'Erstaunliche Gnade',
    artist: 'John Newton, 1779 · Kirchenlied',
    source: 'https://en.wikipedia.org/wiki/Amazing_Grace',
    sourceLabel: 'Über das Lied',
    video: '',
    about: 'Das bekannteste englische Kirchenlied, geschrieben von einem früheren Kapitän von Sklavenschiffen, der Buße tat. Hier ist die erste Strophe.',
    sections: [
      { name: 'Strophe 1', lines: [
        { th: 'Amazing grace, how sweet the sound', en: 'erstaunliche Gnade, wie süß der Klang,', gloss: [['erstaunliche', 'Amazing'], ['Gnade', 'grace'], ['wie süß', 'how sweet'], ['der Klang', 'the sound']] },
        { th: 'That saved a wretch like me!', en: 'der einen Elenden wie mich rettete!', gloss: [['der', 'That'], ['einen Elenden', 'a wretch'], ['wie mich', 'like me'], ['rettete', 'saved']] },
        { th: 'I once was lost, but now am found,', en: 'einst war ich verloren, doch nun bin ich gefunden,', gloss: [['einst war ich verloren', 'I once was lost'], ['doch nun', 'but now'], ['bin ich gefunden', 'am found']] },
        { th: 'Was blind, but now I see.', en: 'ich war blind, doch nun sehe ich.', gloss: [['ich war blind', 'Was blind'], ['doch nun', 'but now'], ['sehe ich', 'I see']] },
      ] },
    ],
    words: [
      { id: 'song-grace', en: 'die Gnade', th: 'Grace' },
      { id: 'song-sweet', en: 'süß', th: 'Sweet' },
      { id: 'song-sound', en: 'ein Klang', th: 'A sound' },
      { id: 'song-saved', en: 'rettete', th: 'Saved' },
    ],
    more: [
      { id: 'song-blind', en: 'blind', th: 'Blind' },
      { id: 'song-found', en: 'gefunden', th: 'Found' },
    ],
  },
  {
    id: 'psalm',
    title: 'The Lord is my shepherd',
    titleEn: 'Der Herr ist mein Hirte (Psalm 23,1–3)',
    artist: 'Psalm 23,1–3 · King-James-Bibel, 1611',
    source: '',
    video: '',
    about: 'Die ersten Verse von Psalm 23 in der King-James-Bibel, der englischen Bibel der letzten vierhundert Jahre. Ihr Englisch ist alt und feierlich wie bei Luther (die Bedeutung hier ist aus der Lutherbibel von 1912): shall not want heißt mir wird nichts mangeln; maketh und leadeth sind alte Formen von makes und leads.',
    sections: [
      { name: 'Vers 1', lines: [
        { th: 'The Lord is my shepherd;', en: 'Der HERR ist mein Hirte;', gloss: [['Der HERR', 'The Lord'], ['ist', 'is'], ['mein Hirte', 'my shepherd']] },
        { th: 'I shall not want.', en: 'mir wird nichts mangeln.', gloss: [['mir wird nichts mangeln', 'I shall not want']] },
      ] },
      { name: 'Verse 2 und 3', lines: [
        { th: 'He maketh me to lie down in green pastures:', en: 'Er weidet mich auf einer grünen Aue', gloss: [['Er weidet mich', 'He maketh me to lie down'], ['auf einer grünen Aue', 'in green pastures']] },
        { th: 'He leadeth me beside the still waters.', en: 'und führet mich zum frischen Wasser.', gloss: [['und führet mich', 'He leadeth me'], ['zum', 'beside'], ['frischen Wasser', 'the still waters']] },
        { th: 'He restoreth my soul.', en: 'Er erquicket meine Seele.', gloss: [['Er erquicket', 'He restoreth'], ['meine Seele', 'my soul']] },
      ] },
    ],
    words: [
      { id: 'song-lord', en: 'der Herr', th: 'The Lord' },
      { id: 'song-shepherd', en: 'ein Hirte', th: 'A shepherd' },
      { id: 'song-green', en: 'grün', th: 'Green' },
      { id: 'song-soul', en: 'die Seele', th: 'The soul' },
    ],
    more: [
      { id: 'song-waters', en: 'die Wasser', th: 'The waters' },
      { id: 'song-lie-down', en: 'sich hinlegen', th: 'To lie down' },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a unit in Words (the key ones first), with spaced review like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Lied · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
