// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Englisch, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Schilder in der Stadt", kind: "Schilder", lines: [
    ["Open", null, "Geöffnet"],
    ["Closed today", null, "Heute geschlossen"],
    ["Exit", null, "Ausgang"],
    ["Bathroom", null, "Toilette"],
    ["Pharmacy", null, "Apotheke"],
  ], questions: [
    ["Welches Schild zeigt, wo es hinausgeht?", 2, 0, 4],
    ["Du hast Kopfschmerzen. Welches Schild suchst du?", 4, 3, 2],
    ["Welches sagt dir, dass du morgen wiederkommen sollst?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Sarah stellt sich vor", kind: "Eine Vorstellung", lines: [
    ["Hello! My name is Sarah.", null, "Hallo! Ich heiße Sarah."],
    ["I live in Boston.", null, "Ich wohne in Boston."],
    ["I'm thirty, and I'm a teacher.", null, "Ich bin dreißig und Lehrerin."],
    ["I'm married, and I have two children.", null, "Ich bin verheiratet und habe zwei Kinder."],
    ["I like music.", null, "Ich mag Musik."],
  ], questions: [
    ["Wie alt ist Sarah?", "Dreißig", "Zwanzig", "Fünfzig"],
    ["Was ist sie von Beruf?", "Lehrerin", "Ärztin", "Studentin"],
    ["Wie viele Kinder hat sie?", "Zwei", "Eins", "Drei"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Ein Freund kommt zu spät", kind: "Eine Nachricht", lines: [
    ["Hi! Sorry, I'm late.", null, "Hallo! Entschuldige, ich bin spät dran."],
    ["It's raining a lot.", null, "Es regnet sehr."],
    ["I'm on the bus.", null, "Ich bin im Bus."],
    ["I'll be at the cafe in ten minutes.", null, "In zehn Minuten bin ich im Café."],
    ["I'm very hungry! See you soon!", null, "Ich habe großen Hunger! Bis gleich!"],
  ], questions: [
    ["Wie ist das Wetter?", "Es regnet", "Die Sonne scheint", "Es schneit"],
    ["Wie kommt dein Freund?", "Mit dem Bus", "Mit dem Zug", "Zu Fuß"],
    ["Wo trefft ihr euch?", "Im Café", "Am Bahnhof", "Im Hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "Die Einkaufsliste", kind: "Ein Zettel", lines: [
    ["Please go to the market.", null, "Geh bitte zum Markt."],
    ["We need bread, milk, and eggs.", null, "Wir brauchen Brot, Milch und Eier."],
    ["And a kilo of tomatoes.", null, "Und ein Kilo Tomaten."],
    ["Don't buy fish. It's too expensive.", null, "Kauf keinen Fisch: Er ist zu teuer."],
    ["Thank you! See you tonight.", null, "Danke! Bis heute Abend."],
  ], questions: [
    ["Wie viele Tomaten sollst du kaufen?", "Ein Kilo", "Ein halbes Kilo", "Zwei Kilo"],
    ["Was sollst du nicht kaufen?", "Fisch", "Eier", "Brot"],
    ["Wann seht ihr euch?", "Heute Abend", "Morgen", "Am Sonntag"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "Eine Nachricht aus Chicago", kind: "Eine Nachricht", lines: [
    ["Hi! I'm in Chicago now.", null, "Hallo! Ich bin jetzt in Chicago."],
    ["It's my first time here, and it's very beautiful.", null, "Ich bin zum ersten Mal hier, und es ist sehr schön."],
    ["Yesterday I went to the museum.", null, "Gestern war ich im Museum."],
    ["The food is very good, and it's cheap.", null, "Das Essen ist sehr gut, und es ist billig."],
    ["It's going to rain tomorrow, so I'm staying at the hotel.", null, "Morgen wird es regnen, also bleibe ich im Hotel."],
    ["I miss you!", null, "Ich vermisse dich!"],
  ], questions: [
    ["Was hat deine Freundin gestern gemacht?", "Sie war im Museum", "Sie war auf dem Markt", "Sie war am Strand"],
    ["Wie ist das Essen?", "Gut und billig", "Gut, aber teuer", "Nicht sehr gut"],
    ["Warum bleibt sie morgen im Hotel?", "Es wird regnen", "Es wird zu heiß", "Das Museum ist geschlossen"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Eine Nachricht von Oma", kind: "Eine Nachricht", lines: [
    ["Hello, my dear! How are you today?", null, "Hallo, mein Schatz! Wie geht es dir heute?"],
    ["Your mom says you have a fever.", null, "Deine Mama sagt, du hast Fieber."],
    ["Drink tea and sleep a lot.", null, "Trink Tee und schlaf viel."],
    ["Don't go to work tomorrow.", null, "Geh morgen nicht zur Arbeit."],
    ["I'm praying for you.", null, "Ich bete für dich."],
    ["Get well soon. God bless you!", null, "Gute Besserung. Gott segne dich!"],
  ], questions: [
    ["Was sagt Mama?", "Du hast Fieber", "Du hast Kopfschmerzen", "Du kommst zu spät"],
    ["Was sollst du trinken?", "Tee", "Kaffee", "Milch"],
    ["Was sollst du morgen nicht tun?", "Zur Arbeit gehen", "Viel schlafen", "Tee trinken"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "Das verlorene Portemonnaie", kind: "Eine Geschichte", lines: [
    ["One day, Emma went to the market.", null, "Eines Tages ging Emma zum Markt."],
    ["Suddenly she said, \"Where is my wallet?\"", null, "Plötzlich sagte sie: „Wo ist mein Portemonnaie?“"],
    ["She was very worried.", null, "Sie war sehr besorgt."],
    ["A man said, \"Is this your wallet?\"", null, "Ein Mann sagte: „Ist das Ihr Portemonnaie?“"],
    ["\"Yes! Thank you!\" said Emma.", null, "„Ja! Danke!“, sagte Emma."],
    ["In the end, she was happy. \"Thank God!\"", null, "Am Ende war sie glücklich. „Gott sei Dank!“"],
  ], questions: [
    ["Wohin ging Emma?", "Zum Markt", "Zur Bank", "Zum Hotel"],
    ["Was war weg?", "Ihr Portemonnaie", "Ihr Handy", "Ihr Schlüssel"],
    ["Wer hatte es?", "Ein Mann", "Eine Freundin", "Ihr Mann"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
