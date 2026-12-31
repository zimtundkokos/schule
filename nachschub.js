// Nachschub: Hier kommen laufend neue Aufgaben dazu. Jede Lieferung ist ein eigener Aufruf, neue immer unten anhängen, alte nie ändern oder löschen.
// Aufbau der Zeilen wie in inhalt.js (siehe dort „Vorrat“). Je Bereich drei Texte für Stufe 1, 2 und 3. Keine Namen der eigenen Kinder verwenden.
(function (root) {
'use strict';
const { nachschub } = typeof module !== 'undefined' ? require('./inhalt.js') : root.Inhalt;

/* ===== Lieferung 1, 31.12.2026 ===== */
nachschub({
rs: [`
Schil_|d|t|Verlängere das Wort: viele Schilder.
Zwer_|g|k|Verlängere das Wort: viele Zwerge.
Sta_|b|p|Verlängere das Wort: viele Stäbe.
Ran_|d|t|Verlängere das Wort: viele Ränder.
Z_ne|äh|eh|Suche ein verwandtes Wort: der Zahn.
G_rten|ä|e|Suche ein verwandtes Wort: der Garten.
Tr_me|äu|eu|Suche ein verwandtes Wort: der Traum.
Fr_nde|eu|äu|Es gibt kein verwandtes Wort mit au, also eu.
Wie_e|s|ß|Das s klingt weich und summt, also s.
Flü_e|ss|ß|Das ü klingt kurz. Nach kurzem Vokal steht ss.
Kor_|n|m|Sprich deutlich: das Korn, die Körner.
Bre_e|z|tz|Das e klingt lang. Danach steht nur z.
Spa_|ß|ss|Das a klingt lang. Nach langem Vokal steht ß.
Zie_e|g|k|Sprich deutlich: Du hörst ein weiches g.
Bä_er|ck|k|Das ä klingt kurz. Danach steht ck.
Bla_|tt|t|Das a klingt kurz. Der Mitlaut danach wird verdoppelt.
So_er|mm|m|Das o klingt kurz. Der Mitlaut danach wird verdoppelt.
Ka_ee|ff|f|Das a klingt kurz. Der Mitlaut danach wird verdoppelt.
St_l|uh|u|Merkwort: Stuhl schreibt man mit Dehnungs-h.`, `
Aben_teuer|–|d|Merkwort: Abenteuer schreibt man ohne d.
der Beru_|f|v|Verlängere das Wort: die Berufe.
er h_lt|ä|e|Bilde die Grundform: halten.
sie f_ngt|ä|e|Bilde die Grundform: fangen.
er tr_gt|ä|e|Bilde die Grundform: tragen.
sie l_bt|ie|i|Bilde die Grundform: lieben. Das i klingt lang.
das Gep_ck|ä|e|Suche ein verwandtes Wort: packen.
s_bern|äu|eu|Suche ein verwandtes Wort: sauber.
aufr_men|äu|eu|Suche ein verwandtes Wort: der Raum.
st_rker|ä|e|Suche ein verwandtes Wort: stark.
der Gesan_|g|k|Verlängere das Wort: die Gesänge.
der Urlau_|b|p|Verlängere das Wort: die Urlaube.
er sprin_t|g|k|Bilde die Grundform: springen.
du schrei_st|b|p|Bilde die Grundform: schreiben.
sie grü_t|ß|ss|Nach dem langen ü steht ß.
er mu_|ss|ß|Das u klingt kurz. Nach kurzem Vokal steht ss.
die Bewegun_|g|k|Nomen mit der Nachsilbe -ung enden mit g.
farbi_|g|ch|Verlängere das Wort: farbige Stifte.
freundli_|ch|g|Verlängere das Wort: freundliche Leute.
die Pf_tze|ü|i|Merkwort: Pfütze schreibt man mit ü.`, `
das Erge_nis|b|p|Suche ein verwandtes Wort: ergeben.
die Erlau_nis|b|p|Suche ein verwandtes Wort: erlauben.
sel_stverständlich|b|p|Merkwort: selbst schreibt man mit b.
hoffen_lich|t|d|Merkwort: Bei hoffentlich steht ein t in der Mitte.
eigen_lich|t|d|Merkwort: Bei eigentlich steht ein t in der Mitte.
der Sch_del|ä|e|Merkwort mit ä: der Schädel.
sich r_uspern|ä|e|Merkwort mit äu: sich räuspern.
die S_le|äu|eu|Merkwort mit äu: die Säule.
das Kn_el|äu|eu|Merkwort mit äu: das Knäuel.
er ri_|ss|ß|Das i klingt kurz. Nach kurzem Vokal steht ss.
sie a_en|ß|ss|Das a klingt lang: sie aßen, aber sie essen.
das Ma_band|ß|ss|Das a klingt lang. Nach langem Vokal steht ß.
das Kr_kodil|o|a|Merkwort: Krokodil schreibt man mit zwei o.
die Masch_ne|i|ie|Merkwort: Bei Maschine klingt das i lang, man schreibt aber nur i.
der T_ger|i|ie|Merkwort: Bei Tiger klingt das i lang, man schreibt aber nur i.
der Det_ktiv|e|ä|Merkwort: Detektiv schreibt man mit e.
die Pol_zei|i|ie|Merkwort: Polizei schreibt man nur mit i.
der Vul_an|k|ck|Merkwort: In Fremdwörtern wie Vulkan steht nur k.
die Bak_erien|t|d|Merkwort: Bakterien schreibt man mit t.`],
blitz: [`Löffel Tasche Vater Kinder Garten Regen Wolke Stuhl Decke Butter Kanne Brille Mantel Hammer Koffer Sessel Spiegel Treppe Zwiebel Birne Kirsche Kuchen Zimmer Gabel lernen singen trinken fragen`,
`Handschuh Gemüse Kreuzung Nachbar Schublade Teppich Taschentuch Kissen Gespenst Rucksack Bleistift Geschenk Spielplatz Flugzeug Hubschrauber Mannschaft Geschwister Gesicht erzählen vergessen verstecken glücklich nützlich ängstlich hungrig schwierig`,
`Erfindung Experiment Mikroskop Verspätung Entscheidung Ernährung Gesellschaft Gleichgewicht Rechtschreibung Unterschied Zusammenfassung Wettervorhersage Schifffahrt Umgebung Vergangenheit Zeugnis entdecken verabschieden erschrecken zuverlässig selbstständig ausgezeichnet`],
diktat: [`
Die Ente schwimmt im Teich.
Mein Bruder sucht seine Schuhe.
Am Himmel leuchten viele Sterne.
Der Bäcker backt frisches Brot.
Wir bauen einen hohen Turm.
Die Tür ist noch offen.
Papa holt Holz für den Ofen.
Das Schiff fährt über den See.
Ein Käfer krabbelt über den Stein.
Im Herbst ernten wir Äpfel.
Die Kuh frisst grünes Gras.
Tante Ida trinkt gerne Tee.
Der Zug hält am Bahnhof.
Mia malt eine gelbe Blume.`, `
In der Nacht hörte ich ein seltsames Geräusch.
Der Hund versteckte den Knochen unter der Decke.
Heute schmeckt das Mittagessen besonders gut.
Unsere Nachbarn haben einen neuen Zaun gebaut.
Auf dem Spielplatz klettern die Kinder um die Wette.
Der Bus hatte zehn Minuten Verspätung.
Im Rucksack stecken Brot, Käse und ein Apfel.
Meine Tante schickt mir eine Postkarte vom Meer.
Der Zauberer zieht ein Kaninchen aus dem Hut.
Am Wochenende übernachten wir in einem Zelt.
Die Gärtnerin gießt jeden Morgen die Pflanzen.
Nach dem Sturm lagen viele Äste auf dem Weg.`, `
Obwohl es schon dunkel war, spielten sie weiter.
Die Polizistin fragte, wer den Unfall gesehen hat.
Beim Wandern entdeckten wir einen kleinen Wasserfall.
Der Fuchs schlich lautlos um den Hühnerstall.
Nach dem Lesen stellte sie das Buch ins Regal zurück.
Niemand wusste, warum das Licht plötzlich ausging.
Der Tierarzt untersuchte vorsichtig die verletzte Pfote.
Auf dem Dachboden fanden wir etwas Geheimnisvolles.
Sobald die Ampel grün wird, gehen wir hinüber.
Die Ausstellung über Ritter war wirklich spannend.`],
gross: [`
Der Bauer melkt am Morgen die Kühe.
Auf dem Tisch steht eine Vase mit Blumen.
Im Kühlschrank liegen Käse und Butter.
Die Feuerwehr löscht den Brand in der Scheune.
Unser Nachbar füttert die Vögel im Winter.
Ein bunter Drachen fliegt über das Feld.
Die Schnecke kriecht langsam über den Weg.
Am Nachmittag spielt Karim im Hof.
Mama kauft auf dem Markt frische Eier.
Der Pilot landet das Flugzeug sicher.
In der Tasche steckt ein roter Apfel.
Die Ampel zeigt den Autos grünes Licht.`, `
Mit großer Vorsicht öffnete Nura die alte Truhe.
Die Hitze machte den Tieren im Zoo zu schaffen.
Aus Neugier schaute der Junge durch das Schlüsselloch.
Ihre Meinung ist für unsere Entscheidung wichtig.
Der Lärm auf der Straße störte die Kinder beim Lesen.
Vor Freude sprang der Torwart in die Luft.
Die Erfindung des Rades veränderte das Leben der Menschen.
Nach dem Gewitter glänzten die Pfützen in der Sonne.
Seine Geduld wurde auf eine harte Probe gestellt.
Im Urlaub schrieb Paul seiner Tante eine Karte.
Das Geheimnis kennt nur meine beste Freundin.
Zur Belohnung bekam die Mannschaft einen Pokal.`, `
Im Radio hörten wir heute etwas Trauriges.
Das Bellen des Hundes weckte die Nachbarn.
Beim Kochen hat Opa immer gute Laune.
Zum Lernen brauche ich vor allem Ruhe.
Mein Bruder wünscht sich nichts Teures.
Das Schönste am Ausflug war die Bootsfahrt.
Vom vielen Rennen war Lea ganz außer Atem.
Im Großen und Ganzen war der Tag gelungen.
Die Kranken bekommen am Nachmittag Besuch.
Nach langem Suchen fand er endlich den Ring.
Alles Gute wünscht dir deine Klasse!
Das Rauschen des Baches beruhigt mich.`],
zeichen: [`
Kannst du mir bitte helfen?|Das ist eine Frage.
Auf dem Markt gibt es Birnen, Trauben und Nüsse.|In Aufzählungen trennt ein Komma, vor „und“ steht keines.
Komm sofort her!|Das ist eine Aufforderung.
Der Clown ist lustig, laut und bunt.|Auch Adjektive in einer Aufzählung trennt ein Komma.
Warum weint das Baby?|Das ist eine Frage.
Die Katze schläft auf dem Sofa.|Das ist ein Aussagesatz.
Im Federmäppchen sind Stifte, Kleber, Schere und Lineal.|In Aufzählungen trennt ein Komma, vor „und“ steht keines.
Welche Farbe magst du am liebsten?|Das ist eine Frage.
Vorsicht, das Eis ist dünn!|Nach dem Ausruf „Vorsicht“ steht ein Komma, am Ende ein Ausrufezeichen.
Wir singen, tanzen und lachen.|Auch Verben in einer Aufzählung trennt ein Komma.
Am Freitag beginnt das Wochenende.|Das ist ein Aussagesatz.
Hast du Hunger oder Durst?|Das ist eine Frage. Vor „oder“ steht hier kein Komma.`, `
Wir gehen schwimmen, wenn die Sonne scheint.|Vor „wenn“ steht hier ein Komma.
Paul hat Halsweh, weil er zu laut geschrien hat.|Vor „weil“ steht ein Komma.
Ich wusste nicht, dass du Gitarre spielst.|Vor „dass“ steht ein Komma.
Der Film war kurz, aber sehr spannend.|Vor „aber“ steht ein Komma.
Während Mama kocht, decke ich den Tisch.|Zwischen den beiden Satzteilen mit Verb steht ein Komma.
Kannst du mir sagen, wo der Bahnhof ist?|Vor dem Fragewort „wo“ steht ein Komma. Es ist eine Frage.
Nicht Tom, sondern Lea hat gewonnen.|Vor „sondern“ steht ein Komma.
Bis der Bus kommt, spielen wir ein Ratespiel.|Zwischen den beiden Satzteilen mit Verb steht ein Komma.
Er zieht die Jacke an, damit er nicht friert.|Vor „damit“ steht ein Komma.
Nachdem es geschneit hatte, holten wir den Schlitten.|Zwischen den beiden Satzteilen mit Verb steht ein Komma.
Frag Oma, ob sie mitkommen will!|Vor „ob“ steht ein Komma. Es ist eine Aufforderung.
Ich finde den Schlüssel nicht, obwohl ich überall gesucht habe.|Vor „obwohl“ steht ein Komma.`, `
Tom ruft: „Das Essen ist fertig!“|Tom ruft „Das Essen ist fertig!“|Tom ruft: Das Essen ist fertig!|Nach dem Begleitsatz steht ein Doppelpunkt, die Rede steht in Anführungszeichen.
„Wann kommt der Zug?“, fragt Nura.|„Wann kommt der Zug“?, fragt Nura.|„Wann kommt der Zug?“ fragt Nura.|Das Fragezeichen gehört in die Rede, danach folgt ein Komma.
„Es regnet“, stellt Paul fest.|„Es regnet.“, stellt Paul fest.|„Es regnet“ stellt Paul fest.|Steht der Begleitsatz hinten, fällt der Punkt in der Rede weg. Danach folgt ein Komma.
Der Mann, dem der Hut gehört, winkt.|Der Mann, dem der Hut gehört winkt.|Der Mann dem der Hut gehört, winkt.|Der eingeschobene Satz bekommt vorne und hinten ein Komma.
Die Ärztin fragt: „Wo tut es weh?“|Die Ärztin fragt, „Wo tut es weh?“|Die Ärztin fragt: „Wo tut es weh“?|Nach dem Begleitsatz steht ein Doppelpunkt. Das Fragezeichen gehört in die Rede.
„Leise!“, flüstert Karim.|„Leise“! flüstert Karim.|„Leise!“ flüstert Karim.|Das Ausrufezeichen bleibt in der Rede, danach folgt ein Komma.
Die Torte, die Opa gebacken hat, schmeckt allen.|Die Torte die Opa gebacken hat, schmeckt allen.|Die Torte, die Opa gebacken hat schmeckt allen.|Der eingeschobene Satz bekommt vorne und hinten ein Komma.
„Wenn du willst“, sagt Lea, „helfe ich dir.“|„Wenn du willst“ sagt Lea, „helfe ich dir.“|„Wenn du willst“, sagt Lea „helfe ich dir.“|Ein Begleitsatz in der Mitte steht zwischen zwei Kommas.
Weil es spät ist, gehe ich, ohne zu warten.|Weil es spät ist gehe ich, ohne zu warten.|Weil es, spät ist gehe ich ohne zu warten.|Zwischen den Satzteilen steht ein Komma, auch vor „ohne zu“.
Er sagt, dass er müde ist, und geht ins Bett.|Er sagt, dass er müde ist und geht ins Bett.|Er sagt dass er müde ist, und geht ins Bett.|Der eingeschobene Satz mit „dass“ bekommt vorne und hinten ein Komma.`],
satz: [`
Der Bäcker|backt|jeden Morgen|frisches Brot.
Im Zoo|füttert|die Pflegerin|die Affen.
Meine Tante|kommt|am Sonntag|zu Besuch.
Auf dem See|schwimmen|zwei|weiße Schwäne.
Nach dem Training|trinke|ich|viel Wasser.
Der Briefträger|bringt|heute|ein Paket.
Im Keller|steht|ein|altes Fahrrad.
Die Lehrerin|liest|uns|ein Märchen vor.
Am Montag|gehen|wir|in die Bücherei.
Der Igel|schläft|im Winter|unter dem Laub.
Vor dem Schlafen|putze|ich|meine Zähne.`, `
Weil|der Bus|zu spät kam,|mussten|wir|laufen.
Als|es|klingelte,|öffnete|Paul|die Tür.
Heute|hat|der Tierarzt|unserem Hund|geholfen.
Wenn|du|magst,|zeige|ich dir|meine Sammlung.
Unter dem alten Baum|haben|wir|einen Schatz|vergraben.
Ich|hoffe,|dass|du|bald|gesund wirst.
Während|ich|koche,|deckt|Nura|den Tisch.
Mit dem Fernglas|beobachtet|Karim|die Vögel am See.
Bevor|der Film|anfängt,|holen|wir|Popcorn.
Der Torwart|fängt|auch|die schwierigsten|Bälle.`, `
Nachdem|der Regen|aufgehört hatte,|spannte sich|ein Regenbogen|über das Tal.
Die Forscherin,|die|den Fund|machte,|wurde|berühmt.
Weil|die Brücke|gesperrt war,|mussten|alle Autos|einen Umweg fahren.
Er|fragte,|ob|er|das Fenster|öffnen dürfe.
Sobald|der Schnee|schmilzt,|blühen|die ersten|Schneeglöckchen.
Das Haus,|in dem|meine Oma|wohnt,|ist|sehr alt.
Obwohl|niemand|daran glaubte,|gewann|das kleinste Team|den Pokal.
Damit|keiner|verloren geht,|zählt|die Lehrerin|alle Kinder.
Wir|wissen nicht,|warum|er|plötzlich|bellt.`],
wort: [`
schleichen|leise und langsam gehen|schnell rennen|laut singen|Die Katze schleicht durch das Gras.
der Lehrling|jemand, der einen Beruf lernt|ein alter Lehrer|ein Schulbuch|Der Lehrling hilft in der Werkstatt.
prächtig|wunderschön und großartig|schmutzig|ganz klein|Der Pfau hat prächtige Federn.
der Pfad|ein schmaler Weg|eine breite Straße|ein hoher Berg|Der Pfad führt durch den Wald.
plaudern|sich gemütlich unterhalten|streiten|schweigen|Oma plaudert mit der Nachbarin.
frech|nicht brav|sehr müde|sauber|Der freche Affe klaut eine Banane.
die Ernte|das Einsammeln von Obst und Getreide|das Säen im Frühling|ein Gewitter|Bei der Ernte helfen alle mit.
schüchtern|zurückhaltend und ein wenig ängstlich|wild und laut|sehr reich|Am ersten Tag war sie noch schüchtern.
flüstern|sehr leise sprechen|laut rufen|undeutlich schreiben|In der Bücherei flüstern wir.
der Schwarm|viele Tiere, die zusammen fliegen oder schwimmen|ein einzelnes Tier|ein Vogelnest|Ein Schwarm Fische zieht vorbei.
steil|stark ansteigend|ganz flach|kurvig|Der Weg zur Burg ist steil.`, `
verblüfft|sehr überrascht|sehr gelangweilt|sehr satt|Verblüfft starrte er auf das leere Glas.
das Gerücht|etwas, das alle erzählen und keiner sicher weiß|ein Essen|eine geprüfte Nachricht|Das Gerücht verbreitete sich schnell.
sich erkundigen|nachfragen|sich verlaufen|sich entschuldigen|Ich erkundige mich, wann der Zug fährt.
mühsam|anstrengend|kinderleicht|lustig|Der Aufstieg war mühsam.
die Rast|eine Pause unterwegs|große Eile|ein Rasen|Nach zwei Stunden machten wir Rast.
verschwenden|zu viel verbrauchen|sorgsam sparen|verstecken|Wir wollen kein Wasser verschwenden.
gewissenhaft|sehr genau und verantwortungsvoll|schlampig|vergesslich|Gewissenhaft gießt er jeden Tag die Blumen.
der Beweis|etwas, das zeigt, dass es stimmt|eine Vermutung|eine Lüge|Der Fußabdruck war der Beweis.
eintönig|langweilig, weil immer gleich|bunt gemischt|sehr laut|Die Fahrt auf der Autobahn war eintönig.
sich verabreden|ausmachen, sich zu treffen|sich verstecken|sich streiten|Wir verabreden uns für Samstag.
die Rarität|etwas Seltenes|etwas Alltägliches|ein Tier im Zoo|Diese Münze ist eine Rarität.`, `
zuversichtlich|voller Hoffnung, dass es gut wird|voller Zweifel|ohne Gefühl|Zuversichtlich ging sie in die Prüfung.
entbehren|ohne etwas auskommen|etwas doppelt besitzen|etwas finden|Mein altes Rad kann ich entbehren.
beharrlich|ausdauernd, ohne aufzugeben|schnell gelangweilt|sehr leise|Beharrlich übte er, bis es klappte.
die Folge|was durch etwas anderes entsteht|der Grund für etwas|der Anfang|Die Folge des Regens war ein Hochwasser.
nachahmen|genauso machen wie jemand anders|etwas Neues erfinden|jemanden verfolgen|Papageien können Stimmen nachahmen.
gelegentlich|ab und zu|jeden Tag|nie|Gelegentlich essen wir im Garten.
der Fortschritt|eine Entwicklung zum Besseren|ein Rückschritt|ein großer Schritt beim Gehen|Beim Schwimmen macht sie Fortschritte.
heucheln|ein Gefühl nur vorspielen|die Wahrheit sagen|laut weinen|Er heuchelte Freude über das Geschenk.
unermüdlich|ohne müde zu werden|völlig erschöpft|unfreundlich|Unermüdlich trugen die Ameisen Nadeln herbei.
der Vorwand|ein vorgeschobener Grund|eine Hauswand|der echte Grund|Unter einem Vorwand verließ er das Zimmer.
veranschaulichen|etwas mit Beispielen oder Bildern klar machen|etwas verstecken|etwas auswendig lernen|Die Zeichnung veranschaulicht den Wasserkreislauf.`],
form: [`
Gestern ___ Mia einen Brief. (schreiben)|schrieb|schreibt|schreibte|„schreiben“ ändert den Stamm: sie schrieb.
Letzte Woche ___ es viel. (regnen)|regnete|regnet|wird regnen|„Letzte Woche“ zeigt Vergangenheit.
Nächstes Jahr ___ wir in die fünfte Klasse ___. (gehen, Futur)|werden … gehen|gingen|sind … gegangen|Das Futur bildet man mit „werden“.
Opa hat Suppe ___. (kochen)|gekocht|kochte|kochen|Das Perfekt braucht „hat“ und das Partizip mit ge-.
Wir haben ein Lied ___. (singen)|gesungen|gesingt|sangen|Perfekt: wir haben gesungen.
Welches Wort ist ein Adjektiv? „Das kleine Boot schaukelt.“|kleine|Boot|schaukelt|Ein Adjektiv sagt, wie etwas ist.
Welches Wort ist ein Verb? „Die Suppe kocht lange.“|kocht|Suppe|lange|Ein Verb sagt, was jemand tut oder was geschieht.
Welches Wort ist ein Nomen? „Leise fällt der Schnee.“|Schnee|fällt|Leise|Vor ein Nomen passt der, die oder das.
Welches Wort ist ein Pronomen? „Wir bauen eine Hütte.“|Wir|bauen|Hütte|Ein Pronomen steht für ein Nomen.
Die Mehrzahl von „das Blatt“ heißt …|die Blätter|die Blatts|die Blatten|ein Blatt, viele Blätter
Die Mehrzahl von „die Kuh“ heißt …|die Kühe|die Kuhen|die Kuhs|eine Kuh, viele Kühe
Steigere „schnell“ um eine Stufe.|schneller|am schnellsten|schnellst|schnell – schneller – am schnellsten`, `
Präteritum von „er findet“|er fand|er findete|er hat gefunden|finden – fand – gefunden
Präteritum von „wir trinken“|wir tranken|wir trinkten|wir haben getrunken|trinken – trank – getrunken
Perfekt von „ich lese“|ich habe gelesen|ich las|ich habe gelest|lesen – las – gelesen
Perfekt von „sie fällt“|sie ist gefallen|sie hat gefallt|sie fiel|„fallen“ bildet das Perfekt mit „sein“.
Futur von „wir gewinnen“|wir werden gewinnen|wir gewannen|wir haben gewonnen|Futur: werden + Grundform.
In welcher Zeit steht: „Er hat sein Zimmer aufgeräumt.“|Perfekt|Präteritum|Futur|„hat“ + Partizip
In welcher Zeit steht: „Wir werden pünktlich sein.“|Futur|Präsens|Perfekt|„werden“ + Grundform
In welcher Zeit steht: „Die Kinder rannten los.“|Präteritum|Präsens|Futur|rennen – rannte
Welche Wortart ist „leise“ in „eine leise Stimme“?|Adjektiv|Nomen|Verb|Es sagt, wie die Stimme ist.
Welche Wortart ist „über“ in „über dem Dach“?|Präposition|Pronomen|Verb|Es sagt, wo etwas ist.
Steigere „gut“ zur höchsten Stufe.|am besten|am gutesten|besser|gut – besser – am besten
Welche Grundform passt zu „er half“?|helfen|halfen|holen|helfen – half – geholfen`, `
Präteritum von „er schließt“|er schloss|er schließte|er hat geschlossen|schließen – schloss – geschlossen
Präteritum von „sie bringt“|sie brachte|sie bringte|sie hat gebracht|bringen – brachte – gebracht
Präteritum von „ihr ruft“|ihr rieft|ihr ruftet|ihr habt gerufen|rufen – rief – gerufen
Perfekt von „es geschieht“|es ist geschehen|es hat geschehen|es geschah|„geschehen“ bildet das Perfekt mit „sein“.
Perfekt von „wir verlieren“|wir haben verloren|wir haben geverliert|wir verloren|verlieren – verlor – verloren
Was ist das Subjekt? „Im Garten gräbt der Maulwurf einen Gang.“|der Maulwurf|einen Gang|Im Garten|Frage: Wer oder was gräbt?
Was ist das Prädikat? „Nach der Pause räumt Nura auf.“|räumt … auf|räumt|Nach der Pause|Das Verb „aufräumen“ besteht hier aus zwei Teilen.
Was ist das Akkusativobjekt? „Der Koch zeigt dem Lehrling das Rezept.“|das Rezept|dem Lehrling|Der Koch|Frage: Wen oder was zeigt der Koch?
Was ist das Dativobjekt? „Lea leiht ihrer Schwester den Roller.“|ihrer Schwester|den Roller|Lea|Frage: Wem leiht Lea den Roller?
Welche Ortsangabe steht in „Am Abend grillt Papa auf der Terrasse Würstchen.“?|auf der Terrasse|Am Abend|Würstchen|Frage: Wo?
In welcher Zeit steht: „Der Zug wird bald ankommen.“|Futur|Präsens|Präteritum|„wird“ + Grundform`],
silben: [`Löf-fel Kin-der Wol-ke Mor-gen Ku-chen Kof-fer Zim-mer Ga-bel Spie-gel Trep-pe Mut-ter Va-ter Schwes-ter Na-del Pin-sel Eu-le`,
`Pa-pa-gei Li-mo-na-de Son-nen-blu-me Ge-schich-te Wasch-lap-pen Hand-schu-he Sei-fen-bla-se Tisch-ten-nis Gum-mi-stie-fel Spin-nen-netz Te-le-fon Kän-gu-ru Ad-vents-kranz`,
`Hub-schrau-ber Ge-burts-tags-ku-chen Ta-schen-lam-pe Un-ter-was-ser-welt Mee-res-schild-krö-te Feu-er-wehr-lei-ter Ap-fel-ku-chen Kran-ken-schwes-ter Schreib-tisch-stuhl Auf-merk-sam-keit Ver-ab-re-dung Ma-the-ma-tik Ge-mü-se-sup-pe Schmet-ter-lings-flü-gel`],
lesen: [`
# Der Schneemann ohne Nase
Lea und Paul bauen im Hof einen Schneemann. Als Nase stecken sie eine Karotte in den Kopf. Am nächsten Morgen ist die Karotte verschwunden. Im Schnee sehen sie kleine Spuren. Sie führen zum Busch, und dort sitzt ein Hase und kaut.
? Woher wissen die Kinder, wo sie suchen müssen? | von den Spuren im Schnee | von Oma | aus einem Brief
? Welche Antwort ist vollständig und passt: Warum hat der Schneemann keine Nase mehr? | Er hat keine Nase mehr, weil der Hase die Karotte frisst. | Weil Hase. | Der Schneemann steht im Hof.
# So schlafen Fledermäuse
Fledermäuse schlafen mit dem Kopf nach unten. Dabei halten sie sich mit den Krallen an der Decke fest. Das kostet sie keine Kraft. Wenn sie losfliegen wollen, lassen sie sich einfach fallen und breiten die Flügel aus.
? Womit halten sich Fledermäuse fest? | mit den Krallen | mit den Flügeln | mit den Zähnen
? Welche Antwort ist vollständig und passt: Wie starten Fledermäuse? | Sie lassen sich fallen und breiten die Flügel aus. | Fallen lassen. | Sie schlafen mit dem Kopf nach unten.
# Das leere Glas
Oma hat Plätzchen gebacken und in ein Glas gelegt. Am Abend ist das Glas leer. Tom sagt: „Ich war es nicht!“ Doch auf seinem Pullover kleben viele Krümel. Oma lacht und gibt ihm ein Tuch.
? Was verrät Tom? | die Krümel auf dem Pullover | sein rotes Gesicht | das offene Fenster
? Welche Antwort ist vollständig und passt: Warum gibt Oma Tom ein Tuch? | Oma gibt es ihm, damit er die Krümel wegwischen kann. | Wegen Krümel. | Oma hat Plätzchen gebacken.
# Ein Baum mit weißer Rinde
Die Birke erkennt man leicht an ihrer weißen Rinde mit den schwarzen Streifen. Die helle Farbe schützt den Stamm im Winter vor der Sonne. So wird er nicht zu warm und bekommt keine Risse. Birken wachsen schnell und brauchen viel Licht.
? Woran erkennt man die Birke? | an der weißen Rinde | an den roten Blüten | an den langen Nadeln
? Welche Antwort ist vollständig und passt: Warum ist die helle Rinde nützlich? | Sie ist nützlich, weil sie den Stamm vor der Sonne schützt. | Weil hell. | Birken brauchen viel Licht.`, `
# Die Flaschenpost
Am Strand findet Mia eine grüne Flasche. Darin steckt ein zusammengerollter Zettel. Die Schrift ist verwischt, nur ein paar Wörter kann man noch lesen: „Insel“, „August“ und „bitte antworten“. Ganz unten steht eine Adresse in Dänemark. Mia schreibt noch am selben Tag eine Postkarte. Drei Wochen lang hört sie nichts. Dann liegt ein Brief im Kasten, und auf der Briefmarke ist ein Leuchtturm.
? Warum kann Mia nicht alles lesen? | Die Schrift ist verwischt. | Der Zettel ist zerrissen. | Es ist zu dunkel.
? Woher kommt der Brief am Ende wohl? | aus Dänemark | aus der Schule | von Mias Oma
? Welche Antwort ist vollständig und begründet: Warum konnte Mia überhaupt antworten? | Mia konnte antworten, weil unten auf dem Zettel eine Adresse stand. | Wegen der Adresse. | Mia findet eine grüne Flasche.
# Kleine Baumeister
Ein Ameisenhaufen im Wald sieht aus wie ein unordentlicher Berg aus Nadeln. In Wirklichkeit ist er ein genau geplantes Haus. Die Nadeln liegen so, dass der Regen außen abläuft. Morgens öffnen die Ameisen Löcher, damit frische Luft hineinkommt. Abends verschließen sie die Eingänge wieder. Der größte Teil des Baus liegt unsichtbar unter der Erde. Dort ist es auch im Winter nicht zu kalt.
? Was machen die Ameisen am Abend? | Sie verschließen die Eingänge. | Sie bauen den Haufen ab. | Sie sammeln Regenwasser.
? Wo liegt der größte Teil des Baus? | unter der Erde | in den Bäumen | in der Sonne
? Welche Antwort ist vollständig und begründet: Warum bleibt der Haufen innen trocken? | Er bleibt trocken, weil der Regen außen an den Nadeln abläuft. | Weil Nadeln. | Der Haufen sieht unordentlich aus.
# Der letzte Platz
Beim Schulfest gab es einen Wettlauf mit Sackhüpfen. Karim lag vorne, als er hinter sich einen Schrei hörte. Nura war gestürzt und hielt sich das Knie. Karim blieb stehen, sah zum Ziel und drehte dann um. Er half ihr auf, und sie hüpften gemeinsam weiter. Als Letzte kamen sie an. Trotzdem klatschten alle am lautesten für die beiden.
? Was tat Karim, als er den Schrei hörte? | Er drehte um. | Er hüpfte schneller. | Er rief die Lehrerin.
? Warum sah Karim wohl zuerst zum Ziel? | Er hätte gewinnen können. | Er hatte sich verlaufen. | Er suchte seine Schuhe.
? Welche Antwort ist vollständig und begründet: Warum klatschten alle so laut? | Alle klatschten, weil Karim auf den Sieg verzichtet und Nura geholfen hat. | Weil sie Letzte waren. | Beim Schulfest gab es Sackhüpfen.
# Warum Zebras Streifen haben
Lange dachte man, Zebras tragen Streifen, um sich vor Löwen zu verstecken. Forscher haben aber etwas anderes beobachtet: Stechfliegen landen viel seltener auf gestreiftem Fell. Das Muster verwirrt offenbar ihre Augen, und sie fliegen vorbei. Das ist für Zebras wichtig, denn die Fliegen können Krankheiten übertragen. Außerdem hat jedes Zebra ein eigenes Muster, so wie jeder Mensch einen eigenen Fingerabdruck hat.
? Was haben Forscher beobachtet? | Fliegen landen seltener auf Streifen. | Löwen mögen keine Zebras. | Alle Zebras sehen gleich aus.
? Womit wird das Streifenmuster verglichen? | mit einem Fingerabdruck | mit einem Zaun | mit einer Landkarte
? Welche Antwort ist vollständig und begründet: Warum sind weniger Fliegen gut für das Zebra? | Es ist gut, weil Fliegen Krankheiten übertragen können. | Wegen Krankheiten. | Zebras leben in Afrika.
# Das Baumhaus
Drei Tage lang hämmerten und sägten Emma und ihr Vater. Dann war das Baumhaus fertig. Nur eine Leiter fehlte noch, denn das Holz war aufgebraucht. „Dann warten wir bis Samstag“, meinte der Vater. Emma schaute sich um und entdeckte im Schuppen ein altes Seil. Sie knüpfte dicke Knoten hinein, einen über dem anderen. Kurz darauf saß sie oben und ließ die Beine baumeln.
? Warum gab es keine Leiter? | Das Holz war aufgebraucht. | Der Vater wollte keine. | Der Hammer war kaputt.
? Wozu dienen die Knoten im Seil? | zum Hochklettern | zum Schmücken | zum Messen
? Welche Antwort ist vollständig und passt: Wie löste Emma das Problem? | Sie knüpfte Knoten in ein altes Seil und kletterte daran hinauf. | Mit Knoten. | Sie wartete bis Samstag auf neues Holz.`, `
# Der Zettel im Ranzen
In Pauls Ranzen steckte ein Zettel: „Du hast eine schöne Stimme. Sing doch im Chor mit!“ Ein Name stand nicht darunter. Paul spürte, wie seine Ohren heiß wurden. Wer hatte ihn auf dem Heimweg singen hören? Den ganzen Vormittag musterte er die anderen. Nur Lea schaute jedes Mal schnell in ihr Heft, wenn sein Blick sie traf. Am Donnerstag stand Paul vor dem Musikraum. Er zögerte, drückte die Klinke hinunter, und in der zweiten Reihe rutschte jemand lächelnd ein Stück zur Seite.
? Wie fühlt sich Paul, als er den Zettel liest? | verlegen | wütend | gelangweilt
? Was verrät, dass Lea den Zettel geschrieben hat? | Sie weicht seinem Blick aus. | Ihr Name steht darauf. | Sie singt laut vor.
? Welche Antwort ist am besten begründet: Wozu hat sich Paul am Ende entschieden? | Er singt im Chor mit, denn er geht am Donnerstag in den Musikraum. | Er bleibt weg, denn er zögert vor der Tür. | Chor, weil Zettel.
# Wie die Jeans blau wurde
Vor rund 150 Jahren arbeiteten in Amerika viele Goldgräber. Ihre Hosen rissen ständig, besonders an den Taschen, in die sie schwere Steine steckten. Der Schneider Jacob Davis kam auf die Idee, die Nähte mit kleinen Nieten aus Metall zu verstärken. Weil ihm das Geld fehlte, um die Erfindung schützen zu lassen, schrieb er an seinen Stoffhändler Levi Strauss. Der stammte aus dem fränkischen Dorf Buttenheim. Gemeinsam ließen sie die Hose schützen. Der Stoff wurde mit Indigo gefärbt, denn auf dem dunklen Blau sah man den Schmutz kaum.
? Wo rissen die Hosen besonders oft? | an den Taschen | an den Knien | am Bund
? Warum schrieb Jacob Davis an Levi Strauss? | Er hatte nicht genug Geld für den Schutz seiner Erfindung. | Er suchte einen neuen Beruf. | Er wollte nach Buttenheim reisen.
? Welche Antwort ist vollständig und begründet: Warum war die blaue Farbe praktisch? | Sie war praktisch, weil man auf dem dunklen Blau den Schmutz kaum sah. | Weil Blau schön ist. | Der Stoff wurde mit Indigo gefärbt.
# Das Echo
„Du bist dumm!“, brüllte der Junge zornig ins Tal, denn seine Schwester hatte ihn beim Kartenspiel besiegt. „Dumm!“, schallte es zurück. Er erschrak und schimpfte noch lauter, und jedes Mal kam das böse Wort wieder. Da setzte sich der alte Hirte neben ihn. „Versuch es doch einmal anders“, riet er. Der Junge holte tief Luft. „Guter Freund!“, rief er nach einer Weile. „Freund!“, antwortete der Berg. Als er heimkam, mischte er die Karten und fragte seine Schwester, ob sie noch eine Runde spielen wolle.
? Warum war der Junge zornig? | Er hatte beim Kartenspiel verloren. | Er hatte sich verlaufen. | Der Hirte hatte ihn geärgert.
? Wer antwortete dem Jungen aus dem Tal? | das Echo seiner eigenen Stimme | seine Schwester | ein anderer Junge
? Welche Antwort ist am besten begründet: Was hat der Junge gelernt? | Er hat gelernt, dass man zurückbekommt, was man anderen sagt, denn das Echo war erst böse und dann freundlich. | Er hat gelernt, wie man Karten mischt. | Freundlich sein, weil Berg.
# Baumeister am Bach
Wenn Biber in ein Tal einziehen, verändert sich die Landschaft. Mit ihren scharfen Zähnen fällen sie Bäume und stauen damit den Bach. Hinter dem Damm entsteht ein Teich. Er schützt den Eingang ihrer Burg, der immer unter Wasser liegen muss. In dem flachen Wasser siedeln sich bald Libellen, Frösche und seltene Vögel an. Manche Bauern ärgern sich allerdings, wenn ihre Wiesen überschwemmt werden. Deshalb gibt es in Bayern Biberberater. Sie suchen nach Lösungen, mit denen Menschen und Tiere zurechtkommen.
? Wozu brauchen Biber den Teich? | damit der Eingang der Burg unter Wasser liegt | damit sie Fische fangen können | damit die Bäume schneller wachsen
? Warum ärgern sich manche Bauern? | Ihre Wiesen werden überschwemmt. | Die Biber fressen ihre Kühe. | Der Bach trocknet aus.
? Welche Antwort ist vollständig und begründet: Warum ist der Biber für andere Tiere nützlich? | Er ist nützlich, weil in seinem Teich Libellen, Frösche und seltene Vögel leben können. | Wegen dem Teich. | Er hat scharfe Zähne und fällt Bäume.`],
sach: [`
n=4..9 p=6..9 | {N} klebt Fotos in ein Album. Auf jede der {n} Seiten passen {p} Fotos. | Wie viele Fotos passen auf alle Seiten? | {n} · {p} | Fotos | Es passen {x} Fotos auf alle Seiten. | Auf eine Seite passen {x} Fotos. | Das Album hat {x} Seiten.
k=3..9 q=4..9 t=k*q | {N} verteilt {t} Karten gleichmäßig an {k} Kinder. | Wie viele Karten bekommt jedes Kind? | {t} : {k} | Karten | Jedes Kind bekommt {x} Karten. | Es spielen {x} Kinder mit. | {N} verteilt {x} Karten.
a=410..780 b=130..290 | Ein Turm ist {a} Stufen hoch. {N} hat schon {b} Stufen geschafft. | Wie viele Stufen sind es noch? | {a} − {b} | Stufen | Es sind noch {x} Stufen. | Der Turm hat {x} Stufen. | {N} hat {x} Stufen geschafft.
a=160..420 b=120..340 | Im Tierpark leben {a} Vögel und {b} Säugetiere. | Wie viele Tiere sind das zusammen? | {a} + {b} | Tiere | Zusammen sind es {x} Tiere. | Es sind {x} Vögel. | Es sind {x} Säugetiere.
n=5..9 p=11..19 | In der Turnhalle stehen {n} Bänke. Auf jede Bank passen {p} Kinder. | Wie viele Kinder können sitzen? | {n} · {p} | Kinder | Es können {x} Kinder sitzen. | Auf einer Bank sitzen {x} Kinder. | Es stehen {x} Bänke in der Halle.
a=230..460 b=110..190 | Ein Skateboard kostet {a} €. {N} hat {b} € gespart. | Wie viel Geld fehlt noch? | {a} − {b} | € | Es fehlen noch {x} €. | {N} hat {x} € gespart. | Das Skateboard kostet {x} €.`, `
n=3..8 p=12..24 d=11..19 | Ein Gärtner pflanzt {n} Reihen mit je {p} Tulpen. Dazu kommen {d} Rosen. | Wie viele Blumen pflanzt er insgesamt? | Zahl der Tulpen > {n} · {p} § {1} + {d} | Blumen | Er pflanzt insgesamt {x} Blumen. | In jeder Reihe stehen {x} Tulpen. | Er pflanzt {x} Rosen.
k=3..6 q=12..30 t=k*q b=20..40 a=t+b | {N} hat {a} Perlen. {b} Perlen sind kaputt. Aus den guten Perlen entstehen {k} gleich lange Ketten. | Wie viele Perlen hat jede Kette? | gute Perlen > {a} − {b} § {1} : {k} | Perlen | Jede Kette hat {x} Perlen. | Es entstehen {x} Ketten. | {x} Perlen sind kaputt.
n=4..9 p=3..6 g=100..150 | {N} hat {g} € im Sparschwein und kauft {n} Bücher für je {p} €. | Wie viel Geld bleibt übrig? | Preis der Bücher > {n} · {p} § {g} − {1} | € | Es bleiben {x} € übrig. | Ein Buch kostet {x} €. | {N} gibt {x} € aus.
a=120..260 b=110..240 c=510..700 | Im Kino gibt es {c} Plätze. Am Nachmittag kommen {a} Kinder und {b} Erwachsene. | Wie viele Plätze bleiben frei? | Gäste zusammen > {a} + {b} § {c} − {1} | Plätze | Es bleiben {x} Plätze frei. | Es kommen {x} Gäste. | Das Kino hat {x} Plätze.
n=6..9 p=14..25 m=2..4 | Eine Bäckerei backt jeden Tag {n} Bleche mit je {p} Brezen. | Wie viele Brezen sind es in {m} Tagen? | Brezen an einem Tag > {n} · {p} § {m} · {1} | Brezen | Es sind {x} Brezen. | Auf jedem Blech liegen {x} Brezen. | An einem Tag sind es {x} Brezen.
h=2..4 v=12..18 r=5..20 | Eine Radgruppe fährt {h} Stunden lang {v} km in jeder Stunde. Nach der Pause fährt sie noch {r} km. | Wie viele Kilometer fährt sie insgesamt? | Strecke vor der Pause > {h} · {v} § {1} + {r} | km | Sie fährt insgesamt {x} km. | Nach der Pause fährt sie {x} km. | In einer Stunde fährt sie {x} km.`, `
n=3..6 p=14..22 m=2..5 q=8..13 | Für das Schulfest kauft die Klasse {n} Kästen Saft zu je {p} € und {m} Pakete Becher zu je {q} €. | Wie viel bezahlt die Klasse insgesamt? | Wie viel kostet der Saft? / € > {n} · {p} § Wie viel kosten die Becher? / € > {m} · {q} § {1} + {2} | € | Die Klasse bezahlt insgesamt {x} €. | Der Saft kostet {x} €. | Ein Paket Becher kostet {x} €.
k=4..8 q=13..24 t=k*q a=20..45 b=10..40 s=t+a+b | Eine Schule sammelt {s} Bücher. {a} Bücher sind beschädigt, {b} Bücher bekommt die Bücherei. Den Rest teilen sich {k} Klassen gleichmäßig. | Wie viele Bücher bekommt jede Klasse? | Wie viele Bücher sind nicht beschädigt? / Bücher > {s} − {a} § Wie viele Bücher bleiben für die Klassen? / Bücher > {1} − {b} § {2} : {k} | Bücher | Jede Klasse bekommt {x} Bücher. | Die Bücherei bekommt {x} Bücher. | Es gibt {x} Klassen.
n=3..7 p=25..48 e=20..60 g=500..900 | {N} spart {n} Monate lang jeden Monat {p} €. Oma gibt noch {e} € dazu. Ein Fahrrad kostet {g} €. | Wie viel Geld fehlt noch? | Wie viel hat {N} selbst gespart? / € > {n} · {p} § Wie viel Geld ist es mit Omas Geld? / € > {1} + {e} § {g} − {2} | € | Es fehlen noch {x} €. | {N} hat {x} € gespart. | Das Fahrrad kostet {x} €.
r=12..24 s=15..28 v=60..140 w=7..9 | In einem Theater gibt es {r} Reihen mit je {s} Plätzen. {v} Karten sind schon verkauft. Eine Karte kostet {w} €. | Wie viel Geld bringen die übrigen Karten, wenn alle verkauft werden? | Wie viele Plätze gibt es? / Plätze > {r} · {s} § Wie viele Karten sind noch übrig? / Karten > {1} − {v} § {2} · {w} | € | Die übrigen Karten bringen {x} €. | Eine Karte kostet {x} €. | Es sind {x} Karten übrig.`],
lesen2: [`
Das ist ein Igel.|🦔|🐟|🍎
Das ist eine Nase.|👃|🌳|🚗
Da ist ein Baum.|🌳|🐶|🍋
Das ist eine Katze.|🐱|🚲|🍌
Das ist ein Schuh.|👟|🐸|🌙
Das ist ein Pferd.|🐴|⚽|🍕
Da ist eine Maus.|🐭|🏠|🥕
Das ist ein Buch.|📕|🐘|🍦`, `
Der Elefant ist sehr dick.|🐘|🐭|🐟
Das Boot ist auf dem See.|⛵|🚲|🚗
Der Igel hat Stacheln.|🦔|🐱|🐸
Die Pizza ist rund.|🍕|🥕|🍌
Die Maus ist klein und grau.|🐭|🐻|🐷
Das Schwein ist rosa.|🐷|🐸|🐺
Der Mond ist am Himmel.|🌙|⚽|🏠
Die Erdbeere ist rot und lecker.|🍓|🍋|🥒`, `
Es hat Stacheln und schläft im Winter.|🦔|🐴|🐟
Es quakt am Teich und kann weit springen.|🐸|🐘|🐔
Damit kann man schreiben und malen.|✏️|🔑|🍴
Es hat ein Segel und fährt auf dem Wasser.|⛵|🚗|🚲
Man isst es im Sommer, und es ist sehr kalt.|🍦|🥕|🍕
Man zieht sie im Winter über die Hände.|🧤|🧦|👟
Es hat Blätter, Äste und einen Stamm.|🌳|🌹|🍇
Man kann darin wohnen, und es hat ein Dach.|🏠|⛵|🎩`],
h1: [`
Wozu gibt es Verkehrsregeln?|damit alle sicher ankommen|damit Autos schöner aussehen|damit niemand mehr fährt|Regeln schützen alle, die unterwegs sind, besonders Kinder.|Was würde ohne Regeln an der Kreuzung geschehen?
Was machst du, wenn ein Kind ausgegrenzt wird?|es einladen mitzuspielen|mitlachen|weggehen und schweigen|Wer dazugehört, fühlt sich wohl. Hol dir Hilfe bei einem Erwachsenen, wenn es nicht aufhört.|Wie würdest du dich an seiner Stelle fühlen?
Wer sorgt dafür, dass Feuer im Ort gelöscht wird?|die Feuerwehr|die Post|die Bücherei|In vielen Orten arbeiten dort Menschen freiwillig und ohne Lohn.|Sie kommt mit einem roten Auto.`, `
Was ist ein Ehrenamt?|eine Aufgabe, die man freiwillig und ohne Lohn übernimmt|ein Raum im Rathaus|ein Preis für gute Noten|Viele Trainerinnen im Sportverein und viele Feuerwehrleute arbeiten ehrenamtlich.|Man macht es nicht für Geld.
Was macht der Klassenrat?|Er bespricht Wünsche und Probleme der Klasse|Er schreibt die Zeugnisse|Er kauft das Schulhaus|Im Klassenrat hören sich alle zu und suchen gemeinsam nach Lösungen.|Alle Kinder der Klasse dürfen mitreden.
Woher bekommt die Gemeinde Geld für Straßen und Schulen?|vor allem aus Steuern|aus Lotto-Gewinnen|von den Kindern der Schule|Menschen und Firmen zahlen Steuern. Davon wird bezahlt, was alle brauchen.|Viele Menschen und Firmen zahlen etwas ein.`, `
Wie heißt die Hauptstadt von Bayern, in der der Landtag arbeitet?|München|Berlin|Nürnberg|Im Landtag beraten gewählte Frauen und Männer über Gesetze für Bayern.|Dort gibt es auch das Oktoberfest.
Warum darf man fremde Bilder nicht einfach ins Internet stellen?|weil jeder über sein eigenes Bild bestimmen darf|weil das Internet voll ist|weil Bilder zu schwer sind|Man muss die Menschen auf dem Bild vorher fragen. Das heißt Recht am eigenen Bild.|Wem gehört das Gesicht auf dem Foto?
Was bedeutet Fairer Handel?|Die Bauern bekommen einen gerechten Preis|Alles kostet nichts|Es wird nur getauscht|Mit einem gerechten Lohn können die Familien leben und ihre Kinder zur Schule schicken.|Denk an die Menschen, die Kakao oder Bananen ernten.`],
h2: [`
Welches Getränk ist für jeden Tag am besten?|Wasser|Cola|Energydrink|Wasser löscht den Durst ganz ohne Zucker.|Es kommt aus der Leitung.
Welches Sinnesorgan brauchst du zum Riechen?|die Nase|die Zunge|die Haut|Mit der Nase riechst du, mit der Zunge schmeckst du und mit der Haut fühlst du.|Bei Schnupfen klappt es schlecht.
Warum wäschst du dir vor dem Essen die Hände?|damit keine Krankheitserreger in den Mund kommen|damit das Essen warm bleibt|damit die Finger länger werden|An den Händen kleben oft winzige Keime. Seife löst sie ab.|Was klebt vielleicht an deinen Fingern?`, `
Warum brauchst du beim Radfahren einen Helm?|Er schützt den Kopf bei einem Sturz|Er macht schneller|Er hält die Haare trocken|Der Helm muss gerade sitzen und fest geschlossen sein.|Welcher Körperteil ist besonders wichtig und empfindlich?
Welche Lebensmittel sollst du reichlich essen?|Gemüse und Obst|Chips und Süßes|Wurst und Butter|Fünf Portionen Gemüse und Obst am Tag sind gut für dich.|Vieles davon wächst im Garten.
Was macht dein Herz?|Es pumpt das Blut durch den Körper|Es verdaut das Essen|Es speichert die Luft|Das Blut bringt Sauerstoff und Nährstoffe zu allen Teilen des Körpers.|Du kannst es klopfen hören.`, `
Welchen Weg nimmt das Essen im Körper?|Mund, Speiseröhre, Magen, Darm|Mund, Lunge, Magen, Herz|Mund, Darm, Magen, Speiseröhre|Im Darm nimmt der Körper die Nährstoffe auf.|Der Magen kommt vor dem Darm.
Was passiert beim Einatmen in der Lunge?|Sauerstoff geht ins Blut über|Blut wird zu Luft|Essen wird zerkleinert|Beim Ausatmen gibt der Körper Kohlenstoffdioxid ab.|Diesen Stoff aus der Luft braucht dein Körper.
Wie schützt eine Impfung?|Der Körper lernt, einen Krankheitserreger abzuwehren|Sie macht die Haut dicker|Sie ersetzt das Essen|Kommt der Erreger später wirklich, kennt ihn der Körper schon und kann schneller reagieren.|Der Körper übt sozusagen vorher.`],
h3: [`
Welches Tier hält Winterschlaf?|der Igel|das Reh|die Amsel|Der Igel frisst sich im Herbst eine Fettschicht an und schläft in einem Laubhaufen.|Es hat Stacheln.
Was brauchen Pflanzen zum Wachsen?|Licht, Wasser und Luft|Milch und Zucker|nur Dunkelheit|Auch Nährstoffe aus der Erde gehören dazu.|Was gibst du einer Blume auf der Fensterbank?
Welches Tier baut Waben aus Wachs?|die Honigbiene|die Spinne|der Regenwurm|In den Waben lagern Bienen Honig und ziehen ihre Larven groß.|Von ihr kommt der Honig.
Was gehört in die Biotonne?|Apfelschalen|Glasflaschen|Batterien|Aus Bioabfall wird Kompost, also gute Erde. Batterien müssen zur Sammelstelle.|Was verrottet zu Erde?`, `
Wie hilft die Biene den Obstbäumen?|Sie bestäubt die Blüten|Sie frisst die Blätter|Sie gießt die Wurzeln|Nur aus bestäubten Blüten können Äpfel und Kirschen werden.|Sie fliegt von Blüte zu Blüte.
Welcher Teil der Pflanze nimmt Wasser aus der Erde auf?|die Wurzel|die Blüte|das Blatt|Die Wurzel gibt der Pflanze auch Halt im Boden.|Dieser Teil ist meistens nicht zu sehen.
Was wird von einem Magneten angezogen?|ein Nagel aus Eisen|ein Radiergummi|ein Holzlöffel|Magnete ziehen Eisen, Nickel und Kobalt an, aber zum Beispiel kein Kupfer.|Achte auf das Material.
Wie entsteht Schatten?|Ein Gegenstand hält das Licht auf|Das Licht wird kalt|Die Luft wird schwarz|Auf der Seite, die vom Licht abgewandt ist, bleibt es dunkel.|Was steht zwischen Sonne und Boden?`, `
Was machen Pflanzen mit dem Sonnenlicht?|Sie stellen damit Zucker als Nahrung her|Sie kühlen sich damit|Sie locken damit Regen an|Dabei geben die Pflanzen Sauerstoff ab, den Menschen und Tiere atmen.|Pflanzen essen nicht wie wir, sie machen es selbst.
Was passiert, wenn man zwei Nordpole von Magneten zusammenhält?|Sie stoßen sich ab|Sie ziehen sich an|Sie werden warm|Nur ungleiche Pole, also Nordpol und Südpol, ziehen sich an.|Gleiche Pole mögen sich nicht.
Warum sind Hecken zwischen Feldern wichtig?|Sie bieten vielen Tieren Schutz und Nahrung|Sie machen die Felder größer|Sie verbrauchen den ganzen Regen|Vögel, Igel und Insekten leben dort. Außerdem bremst die Hecke den Wind.|Wer könnte darin wohnen?`],
h4: [`
Welcher Monat kommt nach dem September?|Oktober|August|November|Danach folgen noch November und Dezember.|Sag die Monate der Reihe nach auf.
Wie viele Tage hat ein normales Jahr?|365|300|400|Ein Schaltjahr hat einen Tag mehr, nämlich 366.|Es sind etwas mehr als 52 Wochen.
Womit beleuchtete man Zimmer, bevor es elektrisches Licht gab?|mit Kerzen und Öllampen|mit Taschenlampen|mit Bildschirmen|Elektrisches Licht haben die meisten Häuser erst seit ungefähr hundert Jahren.|Es brannte mit einer Flamme.`, `
Was ist eine Quelle, wenn man über früher forscht?|etwas aus der Zeit, zum Beispiel ein Brief oder ein Foto|nur ein Wasserlauf|ein Buch über die Zukunft|Auch alte Gegenstände und Erzählungen von Großeltern sind Quellen.|Was ist aus der alten Zeit übrig geblieben?
In welcher Reihenfolge stimmt es von alt zu neu?|Kutsche, Dampfzug, Elektroauto|Elektroauto, Kutsche, Dampfzug|Dampfzug, Elektroauto, Kutsche|Mit der Erfindung der Eisenbahn konnten Menschen viel schneller reisen.|Womit fuhr man, als es noch keine Motoren gab?
Wer lebte im Mittelalter auf einer Burg?|Ritter und ihre Familien|Astronauten|Fabrikarbeiter|Auf der Burg lebten auch Mägde, Knechte und Handwerker.|Sie trugen Rüstungen.`, `
Wer baute vor fast 2000 Jahren den Limes durch Bayern?|die Römer|die Ritter|die Wikinger|Der Limes war eine Grenze mit Wachtürmen, Zäunen und zum Teil mit einer Mauer.|Sie kamen aus dem Süden, aus Italien.
Wer erfand um 1450 den Buchdruck mit beweglichen Buchstaben?|Johannes Gutenberg|Levi Strauss|Carl Benz|Vorher schrieb man Bücher in Europa meist mit der Hand ab. Das dauerte Monate.|Sein Nachname beginnt mit Guten.
Woher weiß man, wie Kinder vor 100 Jahren in der Schule saßen?|aus alten Fotos und Berichten|aus Filmen über die Zukunft|aus dem Wetterbericht|Auf alten Fotos sieht man lange Holzbänke und oft sehr viele Kinder in einer Klasse.|Was ist aus dieser Zeit erhalten geblieben?`],
h5: [`
Was machst du, wenn die Ampel für Fußgänger rot ist?|stehen bleiben und warten|schnell hinüberlaufen|die Autos anhalten|Auch wenn kein Auto zu sehen ist, wartest du auf Grün.|Rot hat an jeder Ampel dieselbe Bedeutung.
Was trägst du im Dunkeln am besten, damit man dich sieht?|helle Kleidung mit Reflektoren|ganz dunkle Kleidung|eine Sonnenbrille|Reflektoren werfen das Licht der Autos zurück.|Was leuchtet im Licht der Scheinwerfer?
In welcher Himmelsrichtung steht die Sonne am Mittag?|im Süden|im Norden|im Westen|Morgens steht sie im Osten, mittags im Süden und abends im Westen.|Denk an den Weg der Sonne von Osten nach Westen.`, `
Welches Verkehrsmittel fährt auf Schienen?|die Straßenbahn|der Bus|das Fahrrad|Auch Züge und U-Bahnen fahren auf Schienen. Der Bus braucht nur eine Straße.|Es kann nicht einfach ausweichen.
Welcher Weg zur Schule ist der beste?|der sicherste, auch wenn er etwas länger ist|immer der kürzeste|der mit den meisten Autos|Ein Zebrastreifen oder eine Ampel lohnt einen kleinen Umweg.|Es kommt nicht nur auf die Zeit an.
Was musst du beim Linksabbiegen mit dem Rad zuerst tun?|umschauen und Handzeichen geben|die Augen schließen|schneller treten|Danach ordnest du dich ein, lässt den Gegenverkehr durch und achtest auf Fußgänger.|Die anderen müssen wissen, was du vorhast.
Durch welche Stadt fließt die Isar?|München|Würzburg|Augsburg|Die Isar entspringt in den Alpen und mündet bei Deggendorf in die Donau.|Es ist die größte Stadt in Bayern.`, `
Ein Plan hat den Maßstab 1:100. Wie lang ist 1 cm auf dem Plan in Wirklichkeit?|1 m|10 m|1 km|1 cm auf dem Plan sind 100 cm in Wirklichkeit, also 1 m.|Rechne: 100 Zentimeter sind …
Welcher Fluss fließt durch Würzburg?|der Main|die Donau|der Inn|Der Main fließt durch Franken und mündet bei Mainz in den Rhein.|Er hat nur vier Buchstaben.
In welchem Regierungsbezirk liegt Augsburg?|Schwaben|Oberbayern|Unterfranken|Augsburg ist die größte Stadt im Regierungsbezirk Schwaben.|Der Bezirk heißt genauso wie eine Landschaft im Südwesten.`],
h6: [`
Welches Werkzeug brauchst du, um einen Nagel in ein Brett zu schlagen?|einen Hammer|eine Säge|eine Zange|Mit der Zange kannst du ihn wieder herausziehen.|Es hat einen schweren Kopf aus Metall.
Aus welchem Material ist ein Fenster, durch das man schaut?|aus Glas|aus Holz|aus Stein|Glas wird aus Sand gemacht, der sehr stark erhitzt wird.|Es ist durchsichtig und kann zerbrechen.
Was dreht ein Windrad?|der Wind|das Wasser|ein Pferd|Aus der Drehung macht ein Generator elektrischen Strom.|Lies das Wort genau.`, `
Wozu dient eine schiefe Ebene, zum Beispiel eine Rampe?|Schwere Dinge lassen sich leichter hinaufbringen|Schwere Dinge werden größer|Schwere Dinge werden wärmer|Der Weg ist länger, dafür braucht man weniger Kraft.|Denk an die Rampe für einen Rollstuhl.
Wie kann man einen schweren Schrank leichter verschieben?|auf Rollen|auf Sand|auf Schmirgelpapier|Rollen verringern die Reibung zwischen Schrank und Boden.|Was haben Koffer für die Reise oft unten?
Welche Aufgabe hatte eine Wassermühle früher?|Sie mahlte Korn zu Mehl|Sie reinigte Trinkwasser|Sie fing Fische|Der Bach drehte das Wasserrad, und das Rad drehte die Mühlsteine.|Am Ende konnte der Bäcker damit backen.`, `
Was macht eine feste Rolle an einem Seil?|Sie ändert die Richtung, in die man ziehen muss|Sie macht die Last leichter|Sie verlängert das Seil|Man zieht nach unten und die Last geht nach oben. Leichter wird sie erst mit einer losen Rolle.|Wohin ziehst du, und wohin bewegt sich der Eimer?
Woher kommt die Energie bei einem Wasserkraftwerk?|von fließendem Wasser|von verbrannter Kohle|von Batterien|Das Wasser treibt eine Turbine an, und ein Generator macht daraus Strom.|Der Name verrät es.
Warum hat ein Fahrrad Reifen mit Profil?|damit es auf nassem Boden nicht rutscht|damit es leichter wird|damit man die Klingel hört|Das Profil greift in den Boden und leitet Wasser zur Seite. Das nennt man gute Haftung.|Denk an die Sohlen deiner Turnschuhe.`]
});
})(this);
