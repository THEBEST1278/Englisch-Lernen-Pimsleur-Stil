// What each word the voices say means, for the word card (tap a word in the lit text). One line per word:
//   word|meaning|words of the German meanings that translate it in the course (to light them)|note
// Keys are words as the voices say them (app/lang.js: wordKey); each also works with a capital (Monday, New York).
// tools/check_course.js warns about any word without a meaning.
window.LEXICON = (() => {
const T = `
I|ich|
I'd|ich würde, ich möchte, hätte gern (I would)|
I'll|ich werde: die Zukunft, I will|
I'm|ich bin|
I've|ich habe, ich bin (I have)|
a|ein, eine|eine,ein
about|über, von; etwa|etwa
above|über|über
accident|ein Unfall|unfall
ache|ein Schmerz|
across|gegenüber, auf der anderen Seite|gegenüber,anderen
address|die Adresse|die adresse,adresse
after|nach, danach|danach,nach
afternoon|der Nachmittag|nachmittag
ago|vor (Zeit), her|vor,her
agree|zustimmen|
air|die Luft|
airport|der Flughafen|flughafen
all|alles, alle, ganze|alles,ganze
allergic|allergisch|allergisch
almost|fast|fast
also|auch|auch
am|bin|bin
amazing|erstaunlich|erstaunliche
amen|Amen|amen
american|amerikanisch|
an|ein, eine (vor Vokal)|
and|und|und
angeles|(Los) Angeles|angeles
angry|wütend|wütend
anna|Anna|anna
another|ein anderer, noch ein|anderen,andere
any|irgendein|
anything|irgendetwas, etwas|etwas
anyway|jedenfalls|jedenfalls
apple|ein Apfel|
apply|sich bewerben|bewerben
appointment|ein Termin|termin
are|bist, sind, seid|bist,sind
as|so, wie|wie,so
at|um, an, in|um,an,in
ate|aß, gegessen (von eat)|gegessen
austria|Österreich|
away|weg, entfernt, weiter|weiter
awesome|fantastisch|fantastisch
baby|ein Baby|
back|zurück; der Rücken|zurück
bad|schlecht, schade|schade
bag|eine Tüte, eine Tasche|eine tüte,tüte
banana|eine Banane|
bank|die Bank|die bank,bank
bat|eine Fledermaus|
bath|das Bad|
bathroom|die Toilette, das Badezimmer|die toilette,toilette
battery|der Akku, die Batterie|akku
be|sein|
beach|der Strand|strand
beans|Bohnen|bohnen
beautiful|schön|schönes,schöne,schön
beauty|die Schönheit|
because|weil|weil
become|werden|
bed|das Bett|bett
bedroom|das Schlafzimmer|das schlafzimmer,schlafzimmer
beef|Rindfleisch|rindfleisch
been|gewesen, bin|bin
before|vorher, früher, vor|früher
believe|glauben, glaube|glaube
berlin|Berlin|berlin
beside|neben|
best|der Beste, das beste|der beste,das beste,beste
better|besser|besser
bible|die Bibel|die bibel,bibel
big|groß|großes,groß
bigger|größer|größeres,größer
biggest|der größte|größte
bill|die Rechnung (in England)|
birthday|der Geburtstag|
black|schwarz|
bless|segnen, segne|segne
blessed|gesegnet|gesegnet
blind|blind|blind
blocks|Häuserblocks, Straßen|straßen
boat|ein Boot|ein boot,boot
book|ein Buch|ein buch,buch
bookstore|eine Buchhandlung|
bored|gelangweilt, langweilig|langweilig
boring|langweilig|
boss|der Chef, die Chefin|chefin,chef
boy|ein Junge|
boyfriend|der feste Freund|
brazil|Brasilien|
brazilian|brasilianisch|
bread|das Brot|brot
break|brechen|
breakfast|das Frühstück|das frühstück,frühstück
broken|kaputt|kaputt
brother|der Bruder|bruder
bus|der Bus|der bus,bus
buses|Busse|
business|das Geschäft, geschäftlich|geschäftlich
busy|beschäftigt, zu tun|zu tun,tun
but|aber|aber
buy|kaufen|
by|mit, von|mit
bye|tschüss|tschüss
cake|ein Kuchen|
call|anrufen, rufen; ein Anruf|anrufen,rufen,rufe
called|rief an, angerufen|
calling|am Anrufen|
can|können; kann|können,kannst,kann
can't|kann nicht|kann nicht,kann
canada|Kanada|
car|das Auto|das auto,auto
card|eine Karte|karte
care|die Sorgfalt; sich kümmern|
careful|vorsichtig|vorsichtig
careless|unvorsichtig|
cash|das Bargeld, bar|bar
cat|eine Katze|
cats|Katzen|
cell|die Zelle; cell phone, das Handy|
cents|Cent|cent
chair|ein Stuhl|
change|das Wechselgeld; ändern|das wechselgeld,wechselgeld
cheap|billig|billig
cheaper|billiger|billiger
check|die Rechnung (im Restaurant); prüfen|die rechnung,rechnung
checkout|der Check-out|der check-out,check
chef|ein Koch|
chicago|Chicago|chicago
chicken|das Hähnchen|das hähnchen,hähnchen
chill|sich entspannen|
chip|ein Chip|
choke|ersticken|
christmas|Weihnachten|weihnachten
church|die Kirche|die kirche,kirche
city|die Stadt|die stadt,stadt
classroom|das Klassenzimmer|
clean|putzen; sauber|putzen
climb|klettern|
clock|die Uhr|
closed|geschlossen|geschlossen
cloudy|bewölkt|bewölkt
coffee|der Kaffee|kaffee
coffees|Kaffee (mehrere)|kaffee
cold|kalt; eine Erkältung, erkältet|erkältet,kalt
color|die Farbe|farbe
come|kommen, komm|komm
coming|kommend, komme|kommst,komme
computer|der Computer|
conditioning|(Klima)anlage, Klimaanlage|klimaanlage
congratulations|herzlichen Glückwunsch|herzlichen glückwunsch,glückwunsch,herzlichen
construction|der Bau|bau
cook|kochen|koche
cooking|am Kochen|kocht
cool|cool; kühl|cool
corner|die Ecke|ecke
could|könnte|könnte
course|der Kurs; of course, natürlich|natürlich
coworker|der Kollege|kollege
cup|eine Tasse|
cut|schneiden|
dad|Papa|papa
daily|täglich|
dance|tanzen|tanzen
daughter|die Tochter|tochter
david|David|david
day|der Tag|tag
days|Tage|tagen
deep|tief|
degrees|Grad|grad
delayed|verspätet|verspätung
delicious|köstlich|köstlich
depends|kommt darauf an|kommt darauf an,darauf,kommt
desert|die Wüste|
dessert|der Nachtisch|
diamond|ein Diamant|ein diamant,diamant
did|tat (von do); in Fragen unübersetzt|
didn't|nicht (Vergangenheit)|nicht
different|anders|anders
difficult|schwierig|schwierig
dinner|das Abendessen|das abendessen,abendessen
do|tun, machen; in Fragen unübersetzt|machen,machst,mach
dock|ein Dock|
doctor|der Arzt|der arzt,arzt
does|tut, macht; in Fragen unübersetzt|
doesn't|nicht (bei he, she, it)|nicht
dog|ein Hund|
doggy|ein Hündchen|
dogs|Hunde|
doing|am Tun, machst|machst,macht
dollar|ein Dollar|ein dollar,dollar
dollars|Dollar|dollar
don't|nicht, kein|keinen,nicht,keine,kein
done|fertig, getan|fertig
down|unten, hinunter|hinunter
downtown|die Innenstadt|die innenstadt,innenstadt
dream|ein Traum|ein traum,traum
drink|trinken|trinken
drive|fahren|fahre
drugstore|die Drogerie, Apotheke|
dying|sterbend, fast leer|fast leer,fast,leer
early|früh|früh
easter|Ostern|ostern
easy|einfach|einfach
eat|essen, esse|esse
eating|am Essen, esse gerade|esse gerade,gerade,esse
educate|erziehen, bilden|
education|die Bildung|
eight|acht|acht
eighty|achtzig|achtzig
elevator|der Aufzug|der aufzug,aufzug
eleven|elf|elf
else|sonst|sonst
end|das Ende|ende
english|Englisch|englisch
evening|der Abend|abend
every|jeder, jeden|jeden
exactly|genau|genau
excited|aufgeregt, voller Vorfreude|
excuse|entschuldigen, Entschuldigung|entschuldigung,entschuldigen
exit|der Ausgang|der ausgang,ausgang
expensive|teuer|teuer
experience|die Erfahrung|erfahrung
eyes|die Augen|
faith|der Glaube|der glaube,glaube
family|die Familie|familie
far|weit|weit
fast|schnell; das Fasten|schnell
faster|schneller|schneller
favorite|Lieblings-, Liebling|liebling
feel|fühlen; fühle mich|fühle mich,fühle,mich
fever|das Fieber|fieber
fifteen|fünfzehn|fünfzehn,fünfzig
fifty|fünfzig|fünfzehn,fünfzig
fill|füllen|
finally|endlich, schließlich|schließlich,endlich
find|finden, finde|finde
fine|gut|gut
first|zuerst, erste|zuerst
fish|der Fisch|fisch
five|fünf|fünf
flight|der Flug|flug
flu|die Grippe|
food|das Essen|
fool|ein Dummkopf|
football|American Football|
for|für, zu, seit|seit,für
forty|vierzig|vierzig
found|gefunden|gefunden
four|vier|viertel,vier
fourteen|vierzehn|
france|Frankreich|
free|frei, Zeit; kostenlos|zeit
french|Französisch|
friday|Freitag|freitag
friend|ein Freund|
friendly|freundlich|
friends|Freunde|freunde
friendship|die Freundschaft|
from|von, aus|von,aus
fruit|das Obst|obst
full|voll|
game|ein Spiel|ein spiel,spiel
gas|das Benzin|
gate|das Gate, der Flugsteig|gate
gently|sanft|sanft
german|Deutsch|deutsch
germany|Deutschland|deutschland
get|bekommen, kommen, werden|komme
getting|steige aus (getting off)|steige aus,steige
glass|ein Glas|ein glas,glas
go|gehen, geh, fahren|gehen,gehe
god|Gott|gott
going|gehend; going to, werden|werden,gehen,werde,gehe
gonna|going to, schnell gesprochen: werde|
good|gut, guten, gute|guten,gute,gut
goodbye|auf Wiedersehen|auf wiedersehen,wiedersehen
grace|die Gnade|die gnade,gnade
grandparents|die Großeltern|großeltern
great|toll, großartig|toll
green|grün|grünen,grün
grocery|Lebensmittel(laden)|
guitar|die Gitarre|
had|hatte (von have)|hatte
hair|das Haar|
half|halb|
hands|die Hände|die hände,hände
handy|praktisch, handlich|
happened|passiert|passiert
happily|glücklich|
happiness|das Glück|
happy|glücklich, frohe|glücklich,frohe
hat|ein Hut|
hate|hassen|
have|haben, habe, hast|haben,habe,hast
he|er|er
he's|er ist|er ist,er
head|der Kopf|kopf
headache|Kopfschmerzen|kopfschmerzen
hear|hören|hören
heat|die Hitze|
hello|hallo|hallo
help|Hilfe; helfen|helfen,hilfe,helfe
helper|ein Helfer|
helpful|hilfreich|
helpless|hilflos|
her|sie, ihr; ihr, ihre|sie
here|hier|hier
here's|hier ist|hier ist,hier
hi|hi, hallo|hallo,hi
high|hoch|hoch
hold|halten; hold on, Moment|moment
home|das Zuhause, zu Hause, nach Hause|nach hause,zu hause,hause,nach
homework|die Hausaufgaben|
hood|(-hood) -schaft, -heit|
hope|hoffen, hoffe|hoffe
hospital|das Krankenhaus|krankenhaus
hot|heiß|heiß
hotel|das Hotel|
hour|eine Stunde|stunde
house|das Haus|das haus,haus
how|wie, was für|wie
how's|wie ist|wie ist,wie
hundred|hundert|hundert
hungry|hungrig, Hunger|hunger
hurts|tut weh, weh|tut weh,weh
husband|der Mann, der Ehemann|mann
ice|das Eis|eis
idea|eine Idee|eine idee,idee
if|wenn, falls|falls,wenn
in|in, im, am, auf|auf,in,im,am
included|inklusive|inklusive
increase|eine Zunahme; zunehmen|
inform|informieren|
information|die Information|
injured|verletzt|
insurance|die Versicherung, versichert|versichert
is|ist|ist
isn't|ist nicht|
it|es, das|das,es
it's|es ist, das ist|das ist,es ist
jam|die Marmelade|
japanese|japanisch|
jeep|ein Jeep|
jet|ein Düsenflugzeug|
job|ein Job, eine Stelle|stelle,job
joke|ein Witz|
just|nur, einfach|nur
keep|behalten|
key|der Schlüssel|der schlüssel,schlüssel
kid|ein Kind|ein kind,kind
kids|Kinder|kinder
kitchen|die Küche|die küche,küche
know|wissen, kennen, weiß|weiß
large|groß|großen,groß
last|letzter, letzten, letzte, gestern|letzten,gestern,letzte
late|spät|spät
later|später|später
leadeth|führt (alt)|führet
leaf|ein Blatt|
learn|lernen|lernen
learning|am Lernen, lerne|lerne
leave|weggehen; lassen, hinterlassen|hinterlassen
left|links|links
less|weniger|weniger
let|lassen; let's, lass uns|
let's|lass uns, los, gehen wir|gehen wir,gehen,los
library|die Bibliothek|die bibliothek,bibliothek
lie|sich legen (lie down)|
life|das Leben|das leben,leben
light|das Licht|das licht,licht
like|mögen, mag, gern; wie|gern,mag,wie
listening|am Zuhören, hörst zu|hörst zu,hörst
little|klein; a little, ein bisschen|ein bisschen,bisschen,kleiner,klein
live|wohnen, leben, wohne|wohne
living|lebend; living room, das Wohnzimmer|das wohnzimmer,wohnzimmer,lebe
long|lang, lange|lange
looking|suche (looking for), schaue|schaue,suche
looks|sieht aus|sieht aus,sieht
lord|der Herr|der herr,herr
los|Los (Angeles)|los
lose|verlieren|
lost|verloren, verlaufen|verlaufen,verloren
lot|viel, viele (a lot)|viele,viel
love|lieben, liebe|liebe
luck|das Glück|glück
lucky|glücklich, ein Glückspilz|
luggage|das Gepäck|das gepäck,gepäck
lunch|das Mittagessen|das mittagessen,mittagessen
m|(a.m., p.m.: morgens, abends)|
made|gemacht, machte (von make)|
main|Haupt- (Main Street, Hauptstraße)|
make|machen|
maketh|macht (alt)|
man|ein Mann|
many|viele; how many, wie viele|wie viele,viele
map|die Karte, die Landkarte|karte
married|verheiratet|verheiratet
martin|Martin|
matter|wichtig sein|
may|dürfen, darf|darf
maybe|vielleicht|vielleicht
me|mich, mir|mich,mir
mean|meinen, bedeuten|bedeutet
meat|das Fleisch|fleisch
medicine|die Medizin|medizin
medium|mittel|mittel
meet|treffen, kennenlernen|treffen
meeting|eine Besprechung|eine besprechung,besprechung
men|Männer|
menu|die Speisekarte|die speisekarte,speisekarte
merrily|fröhlich|fröhlich
merry|frohe (Merry Christmas)|frohe
message|eine Nachricht|eine nachricht,nachricht
mike|Mike|mike
milk|die Milch|milch
mind|der Sinn; never mind, schon gut|schon gut,schon
minute|eine Minute, einen Augenblick|einen augenblick,augenblick
minutes|Minuten|minuten
miss|vermissen; verpassen|vermissen,vermisse
missed|verpasst, vermisst|
mistake|ein Fehler|ein fehler,fehler
misunderstand|missverstehen|
mom|Mama|mama
monday|Montag|montag
moon|der Mond|
more|mehr|mehr
morning|der Morgen, guten Morgen|guten morgen,morgens,morgen,guten
morrow|der Morgen (alt)|
mother|die Mutter|
mouse|eine Maus|
mouth|der Mund|
movies|das Kino|kino
much|viel; how much, wie viel|wie viel,vielen,viel
music|die Musik|musik
my|mein, meine, meinen|meinung,meinen,meiner,meine,mein
name|der Name, heiße|heißen,heiße,heißt,namen
narrow|schmal, eng|
near|nahe, in der Nähe|in der nähe,nähe
need|brauchen, brauche|brauchen,brauchst,brauche
needed|brauchte|
neighbor|der Nachbar|nachbarin,nachbar
neighborhood|das Viertel, die Nachbarschaft|die nachbarschaft,nachbarschaft,das viertel,viertel
neither|auch nicht (me neither)|auch nicht,auch
nervous|nervös|nervös
never|nie|
new|neu, neuen|neuen,neuer,neues,neue,neu
next|nächster, nächste; neben (next to)|nächsten,nächstes,nächste,neben
nice|schön, nett|schöner,nett
night|die Nacht|nacht
nights|Nächte|nächte
nine|neun|neun
nineteen|neunzehn|neunzehn
ninety|neunzig|neunzig
no|nein, kein, keine, ohne|keine,nein,kein,ohne
noon|der Mittag|mittag
not|nicht|nicht
now|jetzt, gerade|gerade,jetzt
number|die Nummer, die Zahl|nummer
nuts|Nüsse|nüsse
o'clock|Uhr (volle Stunde)|uhr
object|ein Gegenstand; widersprechen|
of|von|
off|aus; aussteigen (getting off)|aus
office|das Büro|büro
oh|oh|oh
okay|in Ordnung|in ordnung,ordnung
old|alt|alt
on|auf, an, am|auf,an,am
once|einmal; once upon a time, es war einmal|es war einmal,einmal
one|eins, ein|eins,ein
open|offen; öffnen|offen
opinion|die Meinung|meinung,meiner
or|oder|oder
out|draußen, aus|
p|(p.m.: nachmittags oder abends)|
parents|die Eltern|eltern
paris|Paris|
park|der Park; parken|der park,parken,parks,park
part|ein Teil; part time, Teilzeit|teilzeit
party|eine Party|eine party,party
passport|der Reisepass|reisepass
password|das Passwort|das passwort,passwort
past|vergangen; nach (Uhrzeit)|
pastures|Weiden, Auen|weidet
pay|zahlen, bezahlen|zahlen
peace|der Friede|friede
people|Menschen, Leute|menschen
permit|eine Genehmigung; erlauben|
pharmacy|die Apotheke|apotheke
phone|das Telefon, das Handy|handy
photographer|der Fotograf|
plan|planen|planen
plans|Pläne|
played|gespielt, spielte|gespielt
please|bitte|bitte
police|die Polizei|die polizei,polizei
port|der Hafen|
portugal|Portugal|
portuguese|Portugiesisch|
post|die Post (post office)|die post,post
praise|loben, preisen|
pray|beten|beten
prefer|vorziehen, mag lieber|mag lieber,lieber
present|ein Geschenk; präsentieren|ein geschenk,präsentieren,präsentiere,geschenk
problem|ein Problem|ein problem,problem
project|ein Projekt; projizieren|
purpose|der Zweck|der zweck,zweck
quarter|ein Viertel|viertel,vier
question|eine Frage|eine frage,frage
quiet|ruhig|ruhiges
quite|ziemlich|
rain|regnen; der Regen|regnen
raining|am Regnen, regnet|regnet
rains|regnet|regnet
rat|eine Ratte|
read|lesen; las, gelesen (Vergangenheit, klingt wie red)|gelesen,lese
ready|fertig, bereit|fertig
really|wirklich|wirklich
receipt|die Quittung|die quittung,quittung
recipe|ein Rezept|
record|eine Schallplatte; aufnehmen|eine schallplatte,schallplatte,aufnehmen
red|rot|
relatives|die Verwandten|
repeat|wiederholen, wiederhol|wiederholen,wiederhol
reservation|eine Reservierung|eine reservierung,reservierung
rest|sich ausruhen; der Rest|
restaurant|ein Restaurant|ein restaurant,restaurant
restoreth|stellt wieder her (alt)|
restroom|die Toilette (öffentlich)|
rice|der Reis|reis
right|rechts; richtig, recht|rechts,recht
rise|aufsteigen|
room|ein Zimmer|ein zimmer,zimmer
rope|ein Seil|
rot|faulen|
round|rund; round trip, hin und zurück|hin und zurück,zurück
row|rudern|rudere
sad|traurig|traurig
sale|der Verkauf; on sale, im Angebot|im angebot,angebot
same|dasselbe, gleich|dasselbe
sarah|Sarah|sarah
saturday|Samstag|samstag
saturn|Saturn|
saved|rettete|rettete
saw|sah, gesehen (von see)|gesehen
say|sagen, sagt|sagt
scared|verängstigt, Angst|angst
schedule|der Zeitplan|der zeitplan,zeitplan
schmidt|Schmidt|schmidt
school|die Schule|die schule,schule
seat|ein Sitz|
see|sehen, siehst|sehen,sehe
seven|sieben|sieben
shall|(feierliche Zukunft)|
share|teilen|
she|sie|
she's|sie ist|sie ist,sie
sheep|ein Schaf|
shepherd|ein Hirte|ein hirte,hirte
ship|ein Schiff|
shirt|ein Hemd|ein hemd,hemd
shop|ein Laden|
show|zeigen|zeigen
sick|krank|krank
silva|Silva|
sing|singen|
single|Single, ledig|single
sink|eine Spüle|
sip|ein Schluck|
sister|die Schwester|schwester
sit|sitzen, sich setzen|
six|sechs|sechs
sixteen|sechzehn|
sixty|sechzig|
size|die Größe|größe
sky|der Himmel|der himmel,himmel
sleeping|am Schlafen, schläft|schläft
sleepy|schläfrig|schläfrig
slow|langsam|langsam
slowly|langsam, langsamer|langsamer
small|klein|klein
smaller|kleiner, ein kleineres|ein kleineres,kleineres
smells|riecht|riecht
snowing|am Schneien, schneit|schneit
so|also, deshalb; so|deshalb,also,so
soccer|der Fußball|fußball
some|einige, etwas|
someday|irgendwann|irgendwann
something|etwas|etwas
son|der Sohn|sohn
song|ein Lied|
soon|bald|bald
sorry|tut mir leid, Entschuldigung|tut mir leid,leid
soul|die Seele|die seele,seele
sound|ein Klang, ein Laut|ein klang,klang
sounds|klingt|klingt
soup|die Suppe|suppe
spain|Spanien|spanien
spanish|Spanisch|
speak|sprechen, spreche|sprechen,spreche
sports|Sport|sport
stand|stehen|
star|ein Stern|ein stern,stern
start|anfangen, fange|fange
started|fing an|fing an,fing
states|die Staaten|staaten
station|die Station, der Bahnhof|
stay|bleiben, bleibe|bleibe
staying|bleibend, bleiben|bleiben
still|still; noch|
stolen|gestohlen|gestohlen
stomach|der Magen, der Bauch|
stomachache|Bauchschmerzen|bauchschmerzen
stop|die Haltestelle|die haltestelle,haltestelle
store|der Laden|der laden,laden
straight|geradeaus|geradeaus
stream|ein Bach|ein bach,bach
street|die Straße|straße
student|Student, Studentin|studentin,student
subway|die U-Bahn|die u-bahn,bahn
success|der Erfolg|
suddenly|plötzlich|plötzlich
sugar|der Zucker|zucker
suitcase|der Koffer|koffer
summer|der Sommer|sommer
sun|die Sonne|
sunday|Sonntag|sonntags,sonntag
sunny|sonnig|sonnig
supermarket|der Supermarkt|der supermarkt,supermarkt
sure|sicher, klar|sicher,klar
sweet|süß|süß
swim|schwimmen|schwimmen
table|ein Tisch|tisch
take|nehmen, nehme, nimm|nehmen,nehme,nimm
talk|reden, sprechen|
tall|groß|groß
tank|ein Tank|
taught|lehrte|
taxi|ein Taxi|ein taxi,taxi
tea|der Tee|tee
teach|lehren|
teacher|Lehrer, Lehrerin|lehrerin,lehrer
television|das Fernsehen|
tell|erzählen, erzähl, sagen|erzähl
ten|zehn|zehn
texas|Texas|texas
text|eine Nachricht; schreiben (SMS)|eine nachricht,nachricht,schreib
than|als|als
thank|danken; thank you, danke|danke,dank
thanks|danke|danke
that|das, dieser; dass|das
that's|das ist|das ist
the|der, die, das|der,die,das
then|dann|dann
there|da, dort; there is, es gibt|es gibt,gibt,da
there's|es gibt, da ist|es gibt,da ist,gibt,da
these|diese|
they|sie (mehrere)|
they're|sie sind|
thing|eine Sache, ein Ding|
think|denken, glauben, glaube, finde|glaube,finde
thirsty|durstig, Durst|durst
thirteen|dreizehn|dreizehn
thirty|dreißig|dreizehn,dreißig
this|dies, dieser, diese, das|dieser,dieses,diesen,diese,das
thousand|tausend|tausend
three|drei|drei
thursday|Donnerstag|donnerstag
ticket|eine Fahrkarte, ein Ticket|eine fahrkarte,fahrkarte
tickets|Fahrkarten|fahrkarten
till|bis|
time|die Zeit, die Uhrzeit, das Mal|zeit
tip|ein Trinkgeld|
tired|müde|müde
to|zu, nach|nach,zu
today|heute|heute
toilet|die Toilettenschüssel|
tomorrow|morgen|morgen
too|auch; zu|auch,zu
total|insgesamt|insgesamt
towels|Handtücher|handtücher
town|die Stadt|
toy|ein Spielzeug|
train|der Zug|der zug,zug
travel|reisen|reisen
tree|ein Baum|
trip|eine Reise|reise
try|versuchen, probieren|
tuesday|Dienstag|dienstag
turn|abbiegen, biegen; turn off, ausmachen|biegen
twelve|zwölf|zwölf
twenty|zwanzig|zwanzig
twenty-one|einundzwanzig|
twinkle|funkeln, funkel|funkel
two|zwei|zwei
ugly|hässlich|hässlich
umbrella|ein Regenschirm|regenschirm
under|unter; auf (under the name)|auf
understand|verstehen, verstehe|verstehst,verstehe
unhappy|unglücklich|
united|vereinigt, Vereinigten|vereinigten
up|oben, hoch|hoch
upon|auf|
us|uns|
use|benutzen|benutzen
vacate|leer machen, räumen|
vacation|der Urlaub|urlaub
vegetables|das Gemüse|das gemüse,gemüse
verse|ein Vers|
very|sehr|sehr
vest|eine Weste|
vine|eine Rebe|
visit|besuchen|besuchen
visiting|zu Besuch, besuche|besuche
waiting|wartend, warte|warten,warte
wake|wecken|
wake-up|Weck- (wake-up call), wecken|wecken
walk|gehen, laufen|
walked|ging, gelaufen|
walking|zu Fuß|zu fuß,fuß
wallet|das Portemonnaie|portemonnaie
wanna|want to, schnell gesprochen|
want|wollen, will, willst|wollen,willst,will
wanted|wollte|wollte
was|war|war
wash|waschen, wasch|wasch
watch|eine Uhr; schauen|
water|das Wasser|wasser
waters|die Wasser|die wasser,wasser
way|der Weg; die Art; on my way, unterwegs|unterwegs
we|wir|wir
we're|wir sind|
weather|das Wetter|das wetter,wetter
wednesday|Mittwoch|mittwoch
week|die Woche|woche
weekend|das Wochenende|das wochenende,wochenende
weeks|Wochen|wochen
welcome|willkommen; you're welcome, gern geschehen|gern geschehen,willkommen,geschehen,gern
well|gut, wohl|
went|ging, gegangen (von go)|gegangen
were|waren|waren
west|der Westen|
what|was, welcher|welcher,welchen,welche,was
what's|was ist, wie ist|wie ist,wie
when|wann, wenn, als|wann,als
where|wo, woher|woher,wo
whether|ob|
which|welcher|welcher
who|wer|wer
who's|wer ist|wer ist,wer
why|warum|warum
wide|breit, weit|
wife|die Frau, die Ehefrau|frau
wifi|das WLAN|das wlan,wlan
will|(die Zukunft: I will, I'll)|
win|gewinnen|
windy|windig|windig
wine|der Wein|
wing|ein Flügel|
winter|der Winter|winter
with|mit|mit
wonder|sich fragen|frage
word|ein Wort|
work|arbeiten, arbeite; die Arbeit|die arbeit,arbeitest,arbeiten,arbeite,arbeit
worked|arbeitete, gearbeitet|gearbeitet
worker|ein Arbeiter|
working|am Arbeiten, arbeite; funktioniert|funktioniert,arbeite
world|die Welt|die welt,welt
worried|besorgt, Sorgen|sorgen
worry|sich Sorgen machen, Sorgen|sorgen,mach
worse|schlechter, schlimmer|schlechter
worst|der Schlechteste, der schlimmste|der schlechteste,schlechteste
would|würde (I would like, ich hätte gern)|
wow|wow|wow
wretch|ein Elender|elenden
write|schreiben|
wrong|falsch|
yam|eine Yamswurzel|
ye|euch, ihr (alt)|
year|ein Jahr|jahr
years|Jahre|jahren,jahre
yes|ja|ja
yesterday|gestern|gestern
yet|noch, schon|
york|(New) York|york
you|du, Sie, dich, dir, ihr|dich,sie,dir,du
you're|du bist, Sie sind|
your|dein, deine, Ihr|deiner,deine,dein,ihr
yourself|dich, du selbst|dich
zero|null|null
zip|ein Reißverschluss|
zoo|der Zoo|
`;
const out = {};
for (const line of T.trim().split('\n')) {
  const [w, en, match, note] = line.split('|');
  const e = { en, match: match ? match.split(',') : [] };
  if (note) e.note = note;
  out[w] = e;
  const cap = w.charAt(0).toUpperCase() + w.slice(1), low = w.charAt(0).toLowerCase() + w.slice(1);
  if (!out[cap]) out[cap] = e;
  if (!out[low]) out[low] = e;
}
return out;
})();

// Words of the short texts (texts.js).
Object.assign(window.LEXICON, {
  "Boston": { en: "Boston", match: ["boston"] },
  "children": { en: "Kinder", match: ["kinder"] },
  "cafe": { en: "ein Café", match: ["café"] },
  "café": { en: "ein Café", match: [] },
  "market": { en: "ein Markt", match: ["markt"] },
  "eggs": { en: "Eier", match: ["eier"] },
  "kilo": { en: "ein Kilo", match: ["ein kilo"] },
  "tomatoes": { en: "Tomaten", match: ["tomaten"] },
  "tonight": { en: "heute Abend", match: ["heute abend"] },
  "museum": { en: "ein Museum", match: ["museum"] },
  "dear": { en: "Schatz, Liebling", match: ["schatz"] },
  "says": { en: "sagt (er, sie)", match: ["sagt"] },
  "sleep": { en: "schlafen", match: [] },
  "praying": { en: "beten (gerade)", match: [] },
  "Emma": { en: "Emma (ein Name)", match: ["emma"] },
  "said": { en: "sagte", match: ["sagte"] },
});
