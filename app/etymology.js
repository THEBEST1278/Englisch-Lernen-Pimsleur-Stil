// Where words come from: shown when a word in the lit text is tapped (dotted underline).
//   en:    what the whole word means
//   parts: the pieces it is made of: [English, pronunciation guide, meaning of the piece]
//   note:  optional; the story, or other words made the same way
window.ETYMOLOGY = {
  'goodbye': { en: 'auf Wiedersehen', parts: [['God', null, 'Gott'], ['be', null, 'sei'], ['with', null, 'mit'], ['ye', null, 'euch (alt)']], note: 'Aus God be with ye, Gott sei mit euch. Mit der Zeit wurde daraus goodbye.' },
  'breakfast': { en: 'das Frühstück', parts: [['break', null, 'brechen'], ['fast', null, 'das Fasten']], note: 'Das Fasten der Nacht brechen. Fast ist hier dasselbe Wort wie fasten.' },
  'tomorrow': { en: 'morgen', parts: [['to', null, 'zu'], ['morrow', null, 'der Morgen (alt)']], note: 'Wie im Deutschen: Der nächste Tag heißt nach seinem Morgen.' },
  'today': { en: 'heute', parts: [['to', null, 'zu, an'], ['day', null, 'der Tag']], note: 'An diesem Tag.' },
  'monday': { en: 'Montag', parts: [['moon', null, 'der Mond'], ['day', null, 'der Tag']], note: 'Der Tag des Mondes, genau wie Montag.' },
  'sunday': { en: 'Sonntag', parts: [['sun', null, 'die Sonne'], ['day', null, 'der Tag']], note: 'Der Tag der Sonne, wie Sonntag.' },
  'saturday': { en: 'Samstag', parts: [['Saturn', null, 'Saturn'], ['day', null, 'der Tag']], note: 'Der Tag des Saturn.' },
  'weekend': { en: 'das Wochenende', parts: [['week', null, 'die Woche'], ['end', null, 'das Ende']], note: 'Genau wie im Deutschen: Woche und Ende.' },
  'bathroom': { en: 'das Badezimmer, die Toilette', parts: [['bath', null, 'das Bad'], ['room', null, 'das Zimmer']] },
  'bedroom': { en: 'das Schlafzimmer', parts: [['bed', null, 'das Bett'], ['room', null, 'das Zimmer']] },
  'downtown': { en: 'die Innenstadt', parts: [['down', null, 'unten'], ['town', null, 'die Stadt']], note: 'In New York lag das alte Zentrum im Süden, unten auf der Karte: down town.' },
  'airport': { en: 'der Flughafen', parts: [['air', null, 'die Luft'], ['port', null, 'der Hafen']], note: 'Der Hafen der Luft, wie Flug-hafen.' },
  'headache': { en: 'die Kopfschmerzen', parts: [['head', null, 'der Kopf'], ['ache', null, 'der Schmerz']] },
  'stomachache': { en: 'die Bauchschmerzen', parts: [['stomach', null, 'der Magen'], ['ache', null, 'der Schmerz']] },
  'information': { en: 'die Information', parts: [['inform', null, 'informieren'], ['-ation', null, '-ation']], note: 'Wörter auf -tion gibt es meist auch im Deutschen: Nation, Information. Aber das Ende klingt wie schen, und die Betonung liegt davor.' },
  'education': { en: 'die Bildung', parts: [['educate', null, 'erziehen, bilden'], ['-ation', null, '-ation']] },
  'vacation': { en: 'der Urlaub', parts: [['vacate', null, 'leer machen'], ['-ation', null, '-ation']], note: 'Vom lateinischen vacare, leer oder frei sein, wie Vakuum.' },
  'congratulations': { en: 'herzlichen Glückwunsch!', parts: [['con-', null, 'mit'], ['gratulate', null, 'sich freuen'], ['-ations', null, '-ationen']], note: 'Aus dem Lateinischen, wie gratulieren.' },
  'beautiful': { en: 'schön', parts: [['beauty', null, 'die Schönheit'], ['-ful', null, 'voll von']], note: '-ful ist voll: helpful, hilfreich; careful, vorsichtig.' },
  'careful': { en: 'vorsichtig', parts: [['care', null, 'die Sorgfalt'], ['-ful', null, 'voll von']] },
  'teacher': { en: 'Lehrer, Lehrerin', parts: [['teach', null, 'lehren'], ['-er', null, 'wer etwas tut']], note: '-er wie im Deutschen: worker, Arbeiter; driver, Fahrer; singer, Sänger.' },
  'restaurant': { en: 'das Restaurant', parts: [['restaurant', null, 'was stärkt (Französisch)']], note: 'Aus dem Französischen: ein Ort, der wieder zu Kräften bringt.' },
  'okay': { en: 'in Ordnung', parts: [['O.K.', null, 'oll korrect, all correct']], note: '1839 in Boston als Witz entstanden: O.K., oll korrect, alles richtig, absichtlich falsch geschrieben.' },
  'neighborhood': { en: 'die Nachbarschaft', parts: [['neighbor', null, 'der Nachbar'], ['-hood', null, '-schaft, -heit']], note: '-hood ist verwandt mit -heit: childhood, die Kindheit.' },
  'understand': { en: 'verstehen', parts: [['under', null, 'unter'], ['stand', null, 'stehen']], note: 'Wörtlich unter-stehen, so wie im Deutschen ver-stehen.' },
  'everything': { en: 'alles', parts: [['every', null, 'jede'], ['thing', null, 'Sache']], note: 'Jede Sache. Ebenso: everyone, jeder; everywhere, überall.' },
  'something': { en: 'etwas', parts: [['some', null, 'irgendein'], ['thing', null, 'Sache']] },
  'anything': { en: 'irgendetwas', parts: [['any', null, 'irgendein'], ['thing', null, 'Sache']] },
  'cannot': { en: 'nicht können', parts: [['can', null, 'können'], ['not', null, 'nicht']] },
};

// Word families: words that share a root. For Words › Families.
window.ROOTS = [
  { root: 'help', en: 'Hilfe; helfen', note: '-ful ist voll, -less ist -los: helpful, hilfreich; helpless, hilflos.', words: [['help', null, 'Hilfe; helfen'], ['helpful', null, 'hilfreich'], ['helpless', null, 'hilflos'], ['helper', null, 'Helfer']] },
  { root: 'work', en: 'Arbeit; arbeiten', words: [['work', null, 'Arbeit; arbeiten'], ['worker', null, 'Arbeiter'], ['coworker', null, 'Kollege'], ['homework', null, 'die Hausaufgaben']] },
  { root: 'friend', en: 'Freund', words: [['friend', null, 'ein Freund'], ['friendly', null, 'freundlich'], ['friendship', null, 'die Freundschaft'], ['boyfriend', null, 'der feste Freund']] },
  { root: 'happy', en: 'glücklich', note: 'un- ist wie im Deutschen: unhappy, unglücklich. -ness ist -keit: happiness.', words: [['happy', null, 'glücklich'], ['unhappy', null, 'unglücklich'], ['happiness', null, 'das Glück'], ['happily', null, 'glücklich, fröhlich']] },
  { root: 'care', en: 'Sorgfalt, Sorge', words: [['care', null, 'Sorgfalt; sich kümmern'], ['careful', null, 'vorsichtig'], ['careless', null, 'unvorsichtig'], ['take care', null, 'pass auf dich auf']] },
  { root: 'teach', en: 'lehren', words: [['teach', null, 'lehren'], ['teacher', null, 'Lehrer'], ['taught', null, 'lehrte']] },
  { root: '-tion', en: '-tion', note: 'Hunderte Wörter kennst du schon. Aber sie klingen anders, mit der Betonung direkt vor -tion.', words: [['information', null, 'die Information'], ['education', null, 'die Bildung'], ['vacation', null, 'der Urlaub'], ['question', null, 'die Frage']] },
  { root: 'day', en: 'der Tag', words: [['today', null, 'heute'], ['birthday', null, 'der Geburtstag'], ['Monday', null, 'der Montag'], ['daily', null, 'täglich']] },
  { root: 'room', en: 'das Zimmer', words: [['bedroom', null, 'das Schlafzimmer'], ['bathroom', null, 'das Badezimmer'], ['living room', null, 'das Wohnzimmer'], ['classroom', null, 'das Klassenzimmer']] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
