// The sounds of English, for the Sounds tab: those German lacks, those it writes another way, and silent letters.
// 
// Each item is one sound.
//   th      – how it is written (shown large)
//   name    – a key word that has it, said by the English voice
//   rom     – the word in the pronunciation guide (from app/lang.js)
//   kind    – 'vowel', 'cons' or 'spell'
//   sound   – the sound in the guide, short: shown large on the card
//   say     – what the narrator explains
//   example – a sentence with the sound {th, en}
//   spell   – the letters that write it, to light them in the example
// A native speaker should check every example (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [th.toLowerCase()] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'long-short', title: 'Laute 1 · Lange und kurze Vokale',
        items: [
          S('ee', 'vowel', 'ee', 'see', 'ie', 'Das lange i, wie in Liebe: Zieh die Lippen breit und halte es. Man schreibt es ee, ea oder nur e', ex('Nice to meet you.', 'Freut mich.'), ['ee', 'ea']),
          S('i', 'vowel', 'i', 'sit', 'i', 'Das kurze i, wie in Mitte. Ziehst du es lang, wird aus sit das Wort seat, ein Sitz', ex('This is it.', 'Das ist es.'), ['i']),
          S('oo', 'vowel', 'oo', 'food', 'uh', 'Das lange u, wie in gut: runde Lippen, und halte es', ex('Food for you, too.', 'Essen auch für dich.'), ['oo', 'ou']),
          S('u-good', 'vowel', 'oo', 'good', 'u', 'Das kurze u, wie in Mutter. Good, book, would', ex('Good book.', 'Gutes Buch.'), ['oo', 'ou']),
          S('a-cat', 'vowel', 'a', 'cat', 'ä', 'Das a von cat: ein ä mit weit offenem Mund. Offener als in Bett, sonst wird aus bad, schlecht, das Wort bed, Bett', ex('That black cat.', 'Diese schwarze Katze.'), ['a']),
          S('u-cup', 'vowel', 'u', 'cup', 'a', 'Das u von cup ist ein kurzes a, wie in Katze. So klingen auch bus, much und love', ex('A cup of love.', 'Eine Tasse Liebe.'), ['u', 'o']),
          S('o-hot', 'vowel', 'o', 'hot', 'ah', 'Das o von hot ist in den USA ein offenes a, wie in Vater', ex('A hot dog.', 'Ein Hotdog.'), ['o']),
          S('e-bed', 'vowel', 'e', 'bed', 'e', 'Das e von bed: wie das e in Bett', ex('Get some rest.', 'Ruh dich etwas aus.'), ['e']),
        ],
      },
      {
        key: 'glides', title: 'Laute 2 · Gleitende Vokale',
        items: [
          S('ay', 'vowel', 'ay', 'day', 'ey', 'Das lange a gleitet von e nach i: day, name, great. Es ist kein langes deutsches e wie in Tee', ex('Have a great day.', 'Einen schönen Tag noch.'), ['ay', 'a', 'ea']),
          S('o-go', 'vowel', 'o', 'go', 'ou', 'Das lange o gleitet am Ende zu u: Die Lippen schließen sich. Go, no, home. Kein deutsches o wie in Boot', ex('No, go home.', 'Nein, geh nach Hause.'), ['o']),
          S('i-my', 'vowel', 'i', 'my', 'ai', 'Das lange i klingt wie ei in mein: my, I, time, nice', ex('I like my time.', 'Ich mag meine Zeit.'), ['i', 'y']),
          S('ow', 'vowel', 'ow', 'now', 'au', 'ow und ou klingen oft wie au in Haus: now, how, house', ex('How about now?', 'Wie wär\'s mit jetzt?'), ['ow', 'ou']),
          S('oy', 'vowel', 'oy', 'boy', 'oi', 'oy und oi klingen wie eu in heute: boy, toy, coin', ex('A boy with a toy.', 'Ein Junge mit einem Spielzeug.'), ['oy', 'oi']),
          S('er', 'vowel', 'er', 'her', 'ör', 'er, ir, ur klingen gleich: etwa ein ö, bei dem die Zunge nach hinten geht. Her, first, turn', ex('Her first word.', 'Ihr erstes Wort.'), ['er', 'ir', 'ur', 'or']),
          S('schwa', 'vowel', 'a', 'about', 'e', 'Der schwache Vokal: Außerhalb der betonten Silbe wird fast jeder Vokal zu einem kurzen e, wie am Ende von bitte. About, banana, the', ex('A banana for the baby.', 'Eine Banane für das Baby.'), ['a']),
        ],
      },
      {
        key: 'consonants', title: 'Laute 3 · Neue Konsonanten',
        items: [
          S('th', 'cons', 'th', 'think', 'th', 'Das stimmlose th: die Zungenspitze zwischen die Zähne und blasen. Kein s, kein f, kein t', ex('Thank you, I think so.', 'Danke, ich glaube schon.'), ['th']),
          S('dh', 'cons', 'th', 'this', 'dh', 'Das stimmhafte th: Die Zunge liegt gleich, aber es summt. This, the, mother. Kein s und kein d', ex('This is my mother.', 'Das ist meine Mutter.'), ['th']),
          S('v', 'cons', 'v', 'very', 'v', 'Das englische v ist ein deutsches w wie in Wasser: Zähne auf die Unterlippe, und es summt. Es ist nie ein f', ex('Very good.', 'Sehr gut.'), ['v']),
          S('z', 'cons', 'z', 'zoo', 'z', 'Das z ist kein ts: Es summt wie das s in Sonne. Auch viele s klingen so: is, was, easy, please', ex('It\'s easy.', 'Es ist einfach.'), ['z', 's']),
          S('sh', 'cons', 'sh', 'she', 'sch', 'sh ist das deutsche sch: she, shop, fish', ex('She\'s in the shop.', 'Sie ist im Laden.'), ['sh']),
          S('ch', 'cons', 'ch', 'chair', 'tsch', 'ch klingt wie tsch in deutsch: chair, check. Es ist nie das ch von ich oder ach', ex('Check, please.', 'Die Rechnung, bitte.'), ['ch']),
          S('j', 'cons', 'j', 'job', 'dsch', 'j klingt wie dsch in Dschungel, weich und mit Stimme: job, just, George. Nie wie tsch und nie wie ja', ex('Just a job.', 'Nur ein Job.'), ['j', 'g']),
          S('h', 'cons', 'h', 'hello', 'h', 'Das h ist wie im Deutschen in Haus. Einfach!', ex('Hello! How are you?', 'Hallo! Wie geht\'s dir?'), ['h']),
          S('y', 'cons', 'y', 'yes', 'j', 'Das y ist das deutsche j: yes, you, year', ex('Yes, you can.', 'Ja, du kannst.'), ['y']),
          S('w', 'cons', 'w', 'we', 'w', 'Das w ist kein deutsches w! Mach die Lippen rund wie für u, und die Zähne berühren nichts. We, water, what', ex('We want water.', 'Wir wollen Wasser.'), ['w', 'wh']),
          S('r', 'cons', 'r', 'red', 'r', 'Das englische r kommt nicht aus dem Rachen: Die Zunge biegt sich nach hinten und berührt nichts', ex('Red or green?', 'Rot oder grün?'), ['r']),
        ],
      },
      {
        key: 'endings', title: 'Laute 4 · Anfänge und Enden',
        items: [
          S('s-start', 'spell', 'st', 'street', 's', 'Am Wortanfang ist st nie scht und sp nie schp: street, school, Spanish beginnen mit einem scharfen s', ex('Spanish school.', 'Eine spanische Schule.'), ['st', 'sc', 'sp', 'sm', 'sn']),
          S('ed-t', 'spell', '-ed', 'worked', 't', 'Das -ed der Vergangenheit klingt wie t nach p, k, s, sh, ch, f: worked, helped, washed. Ohne Vokal', ex('I worked and walked.', 'Ich habe gearbeitet und bin gelaufen.'), ['ed']),
          S('ed-d', 'spell', '-ed', 'played', 'd', 'Nach den anderen Lauten klingt -ed wie ein weiches d, ohne Vokal: played, called, lived', ex('I called and played.', 'Ich habe angerufen und gespielt.'), ['ed']),
          S('ed-id', 'spell', '-ed', 'wanted', 'id', 'Nur nach t oder d ist -ed eine eigene Silbe, id: wanted, needed', ex('I wanted and needed it.', 'Ich wollte und brauchte es.'), ['ed']),
          S('s-z', 'spell', '-s', 'dogs', 'z', 'Das Mehrzahl-s summt nach einem stimmhaften Laut: dogs, kids, days. Nach p, t, k, f ist es scharf: cats', ex('Dogs and cats.', 'Hunde und Katzen.'), ['s']),
          S('es', 'spell', '-es', 'buses', 'iz', 'Nach s, z, sh, ch, j ist -es eine eigene Silbe: buses, watches, pages', ex('Two buses.', 'Zwei Busse.'), ['es']),
          S('ng', 'cons', 'ng', 'sing', 'ng', 'ng ist ein einziger Laut wie in singen. Das g hört man nicht einzeln', ex('Sing a song.', 'Sing ein Lied.'), ['ng']),
          S('final', 'spell', 'd', 'bad', 'd', 'Im Deutschen wird d am Wortende zu t, g zu k, b zu p. Im Englischen nicht! Bad bleibt weich, sonst hört man bat, die Fledermaus', ex('The bread is good.', 'Das Brot ist gut.'), ['d']),
        ],
      },
      {
        key: 'silent', title: 'Laute 5 · Stumme Buchstaben',
        items: [
          S('silent-e', 'spell', 'e', 'make', 'ey', 'Das e am Ende ist stumm, verändert aber den Vokal davor: mad ist verrückt, made ist gemacht; hat ist Hut, hate ist hassen', ex('I made a cake.', 'Ich habe einen Kuchen gebacken.'), ['e']),
          S('gh', 'spell', 'gh', 'night', 'ai', 'gh ist fast immer stumm. Im Deutschen steht dort oft ch: night, Nacht; light, Licht; eight, acht', ex('Good night.', 'Gute Nacht.'), ['gh']),
          S('kn', 'spell', 'kn', 'know', 'n', 'kn am Anfang ist nur n, anders als in Knie: know, knife, knee', ex('I know.', 'Ich weiß.'), ['kn']),
          S('wr', 'spell', 'wr', 'write', 'r', 'wr am Anfang ist nur r: write, wrong', ex('Write it down.', 'Schreib es auf.'), ['wr']),
          S('mb', 'spell', 'mb', 'climb', 'm', 'mb am Ende ist nur m: climb, thumb, comb', ex('Climb the tree.', 'Klettere auf den Baum.'), ['mb']),
          S('alk', 'spell', 'l', 'walk', 'o', 'In walk, talk und could, should, would ist das l stumm', ex('Let\'s talk and walk.', 'Lass uns reden und laufen.'), ['l']),
          S('h-silent', 'spell', 'h', 'hour', 'au', 'Nur wenige Wörter haben ein stummes h: hour, honest', ex('In one hour.', 'In einer Stunde.'), ['h']),
        ],
      },
    ],
  };

  // The guide for key words and examples comes from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
