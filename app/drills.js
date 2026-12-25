// New sentences for listening practice: things the learner has never heard, made only of words they know.
// They are not taught anywhere else and not reviewed. One group per unit, opened when its words are learned;
// the sentences of a group are alike on purpose: the wrong answers offered are the meanings of the others.
//   [English, meaning]   (the pronunciation guide comes from app/lang.js at the end of this file)
// node tools/check_course.js checks them too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['Good evening! How are you?', 'Guten Abend! Wie geht\'s dir?'], ['Fine, thanks.', 'Gut, danke.'], ['Hi! Bye!', 'Hi! Tschüss!'], ['Good night, Mom.', 'Gute Nacht, Mama.']),
  S('getting-by', ['I don\'t speak German.', 'Ich spreche kein Deutsch.'], ['Do you understand?', 'Verstehst du?'], ['Repeat that more slowly.', 'Wiederhol das langsamer.'], ['I don\'t know what this is.', 'Ich weiß nicht, was das ist.']),
  S('numbers', ['I\'m twenty.', 'Ich bin zwanzig.'], ['Three and four is seven.', 'Drei und vier ist sieben.'], ['One hundred and one.', 'Hunderteins.'], ['How many? Five?', 'Wie viele? Fünf?']),
  S('money', ['It\'s ten dollars.', 'Es kostet zehn Dollar.'], ['That\'s very cheap!', 'Das ist sehr billig!'], ['Can I pay in cash?', 'Kann ich bar zahlen?'], ['I don\'t need a bag.', 'Ich brauche keine Tüte.']),
  S('want-have-can', ['I don\'t want coffee.', 'Ich will keinen Kaffee.'], ['Do you have tea?', 'Haben Sie Tee?'], ['I need water.', 'Ich brauche Wasser.'], ['Can I do it here?', 'Kann ich das hier machen?']),
  S('question-words', ['Where are you going?', 'Wohin gehst du?'], ['Who is there?', 'Wer ist da?'], ['Why are you here?', 'Warum bist du hier?'], ['Where is this from?', 'Woher kommt das?']),
  S('cafe', ['Two coffees, please.', 'Zwei Kaffee, bitte.'], ['Tea with milk.', 'Tee mit Milch.'], ['A large coffee to go.', 'Einen großen Kaffee zum Mitnehmen.'], ['A glass of water, no ice.', 'Ein Glas Wasser, ohne Eis.']),
  S('food', ['I love fish.', 'Ich liebe Fisch.'], ['I don\'t eat chicken.', 'Ich esse kein Hähnchen.'], ['This soup is delicious!', 'Diese Suppe ist köstlich!'], ['Bread, please.', 'Brot, bitte.']),
  S('market', ['Do you have another size?', 'Haben Sie eine andere Größe?'], ['Can I see this?', 'Kann ich das sehen?'], ['Where is the store?', 'Wo ist der Laden?'], ['I\'ll take two.', 'Ich nehme zwei.']),
  S('directions', ['The bank is on the right.', 'Die Bank ist rechts.'], ['Turn left, then go straight.', 'Biegen Sie links ab, dann geradeaus.'], ['It\'s very far.', 'Es ist sehr weit.'], ['The subway is near here.', 'Die U-Bahn ist hier in der Nähe.']),
  S('transport', ['I\'m going by bus.', 'Ich fahre mit dem Bus.'], ['Two tickets, please.', 'Zwei Fahrkarten, bitte.'], ['Where is the stop?', 'Wo ist die Haltestelle?'], ['I need a taxi.', 'Ich brauche ein Taxi.']),
  S('airport', ['I\'m from Berlin.', 'Ich komme aus Berlin.'], ['For one week.', 'Für eine Woche.'], ['Where is the exit?', 'Wo ist der Ausgang?'], ['This is my luggage.', 'Das ist mein Gepäck.']),
  S('hotel', ['I don\'t have a key.', 'Ich habe keinen Schlüssel.'], ['Breakfast is at eight.', 'Frühstück ist um acht.'], ['A room for one night.', 'Ein Zimmer für eine Nacht.'], ['The wifi doesn\'t work.', 'Das WLAN funktioniert nicht.']),
  S('about-you', ['I live in Texas.', 'Ich wohne in Texas.'], ['Are you a student?', 'Bist du {>Student|Studentin}?'], ['I\'m forty.', 'Ich bin vierzig.'], ['I\'m learning German.', 'Ich lerne Deutsch.']),
  S('family', ['I have a sister.', 'Ich habe eine Schwester.'], ['My dad is a doctor.', 'Mein Papa ist Arzt.'], ['Is this your son?', 'Ist das dein Sohn?'], ['I don\'t have kids.', 'Ich habe keine Kinder.']),
  S('free-time', ['I love music.', 'Ich liebe Musik.'], ['Do you like sports?', 'Magst du Sport?'], ['Let\'s go to the park.', 'Gehen wir in den Park.'], ['I\'m busy on Saturday.', 'Am Samstag habe ich zu tun.']),
  S('days', ['See you on Monday.', 'Bis Montag.'], ['Today is Friday!', 'Heute ist Freitag!'], ['I work every day.', 'Ich arbeite jeden Tag.'], ['Not today. Tomorrow.', 'Nicht heute. Morgen.']),
  S('telling-time', ['It\'s six thirty.', 'Es ist halb sieben.'], ['At nine in the morning.', 'Um neun Uhr morgens.'], ['I\'m early!', 'Ich bin zu früh!'], ['In ten minutes.', 'In zehn Minuten.']),
  S('weather', ['It\'s cold today.', 'Heute ist es kalt.'], ['Is it raining?', 'Regnet es?'], ['It\'s hot in the summer.', 'Im Sommer ist es heiß.'], ['It\'s windy and cloudy.', 'Es ist windig und bewölkt.']),
  S('feelings', ['Are you tired?', 'Bist du müde?'], ['I\'m very happy today.', 'Ich bin heute sehr glücklich.'], ['Don\'t be sad.', 'Sei nicht traurig.'], ['I miss my mom.', 'Ich vermisse meine Mama.']),
  S('health', ['My head hurts.', 'Mein Kopf tut weh.'], ['I need medicine.', 'Ich brauche Medizin.'], ['Where is the doctor?', 'Wo ist der Arzt?'], ['I don\'t have a fever.', 'Ich habe kein Fieber.']),
  S('phone', ['Call me later.', 'Ruf mich später an.'], ['Who is this?', 'Wer ist da?'], ['I can\'t hear you, Mom.', 'Ich kann dich nicht hören, Mama.'], ['Text me your number.', 'Schick mir deine Nummer.']),
  S('city', ['The school is near the park.', 'Die Schule ist in der Nähe des Parks.'], ['Is there a bank here?', 'Gibt es hier eine Bank?'], ['I live downtown.', 'Ich wohne in der Innenstadt.'], ['What street is it on?', 'In welcher Straße ist es?']),
  S('faith', ['God bless your family.', 'Gott segne deine Familie.'], ['I believe in you.', 'Ich glaube an dich.'], ['We go to church on Sunday.', 'Wir gehen sonntags in die Kirche.'], ['Thank God it\'s Friday!', 'Gott sei Dank ist Freitag!']),
  S('reactions', ['Really? Wow!', 'Wirklich? Wow!'], ['That\'s great!', 'Das ist toll!'], ['Oh no! That\'s too bad.', 'Oh nein! Das ist schade.'], ['Good luck tomorrow!', 'Viel Glück morgen!']),
  S('home', ['Come in, please.', 'Komm rein, bitte.'], ['The kitchen is small.', 'Die Küche ist klein.'], ['Mom is going to bed.', 'Mama geht ins Bett.'], ['Turn on the light.', 'Mach das Licht an.']),
  S('problems', ['I lost my phone.', 'Ich habe mein Handy verloren.'], ['My car is broken.', 'Mein Auto ist kaputt.'], ['Call the doctor!', 'Rufen Sie den Arzt!'], ['Something is wrong with the wifi.', 'Mit dem WLAN stimmt etwas nicht.']),
  S('opinions', ['I think so too.', 'Das glaube ich auch.'], ['Maybe tomorrow.', 'Vielleicht morgen.'], ['I prefer coffee.', 'Ich mag lieber Kaffee.'], ['It doesn\'t matter to me.', 'Mir ist das egal.']),
  S('work', ['I work at a bank.', 'Ich arbeite in einer Bank.'], ['My boss is very nice.', 'Mein Chef ist sehr nett.'], ['I have a meeting at ten.', 'Ich habe um zehn eine Besprechung.'], ['Do you work on Saturday?', 'Arbeitest du am Samstag?']),
  S('describing', ['It\'s a new house.', 'Es ist ein neues Haus.'], ['The city is very old.', 'Die Stadt ist sehr alt.'], ['It\'s too small.', 'Es ist zu klein.'], ['Small, but beautiful.', 'Klein, aber schön.']),
  S('past', ['Yesterday I read a book.', 'Gestern habe ich ein Buch gelesen.'], ['We were at the park.', 'Wir waren im Park.'], ['It was very cold.', 'Es war sehr kalt.'], ['What did you buy?', 'Was hast du gekauft?']),
  S('future', ['Tomorrow I\'ll be home.', 'Morgen bin ich zu Hause.'], ['We\'re going to travel.', 'Wir werden reisen.'], ['I\'m going to learn English.', 'Ich werde Englisch lernen.'], ['What are you going to do?', 'Was wirst du machen?']),
  S('doing-now', ['I\'m going to the store now.', 'Ich gehe jetzt in den Laden.'], ['Mom is cooking dinner.', 'Mama kocht gerade das Abendessen.'], ['What is he doing?', 'Was macht er gerade?'], ['We\'re waiting for the bus.', 'Wir warten auf den Bus.']),
  S('comparing', ['Tea is cheaper than coffee.', 'Tee ist billiger als Kaffee.'], ['Today is better than yesterday.', 'Heute ist es besser als gestern.'], ['It\'s the biggest city.', 'Es ist die größte Stadt.'], ['I need less.', 'Ich brauche weniger.']),
  S('connectors', ['Tea or coffee?', 'Tee oder Kaffee?'], ['I\'m home because it\'s raining.', 'Ich bin zu Hause, weil es regnet.'], ['Tomorrow, if you can.', 'Morgen, wenn du kannst.'], ['He\'s here too.', 'Er ist auch hier.']),
  S('story', ['One day I went to Chicago.', 'Eines Tages bin ich nach Chicago gefahren.'], ['Then we went to the movies.', 'Dann sind wir ins Kino gegangen.'], ['Suddenly it started to rain.', 'Plötzlich fing es an zu regnen.'], ['That was a long time ago.', 'Das ist lange her.']),
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
