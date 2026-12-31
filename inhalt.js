// Aufgaben für alle Kinder. Jede Aufgabe entsteht aus {s: Bereich, l: Stufe 1-3, seed, k: laufende Nummer}.
// Neue Wörter, Sätze und Texte einfach in den Listen ergänzen.
(function (root) {
'use strict';

const rng = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const one = (r, a) => a[Math.floor(r() * a.length)];
const mix = (r, a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');
const lines = s => s.trim().split('\n').map(x => x.split('|').map(y => y.trim()));
// Liste der Reihe nach durchgehen, damit sich nichts zu früh wiederholt
const next = (list, k) => { const n = list.length; let step = Math.max(1, Math.floor(n * 0.38)); const g = (a, b) => b ? g(b, a % b) : a; while (g(step, n) !== 1) step++; return list[(k * step) % n]; };
const pick = (r, right, wrong, n = 4) => { const w = [...new Set(wrong.map(String))].filter(x => x !== String(right)); const opts = mix(r, [String(right), ...mix(r, w).slice(0, n - 1)]); return { t: 'pick', opts, a: opts.indexOf(String(right)) }; };
const pickAll = (r, right, wrong) => pick(r, right, wrong, 9);

/* ---------- Deutsch, 4. Klasse ---------- */
const RS = [lines(`
Wal_|d|t|Verlängere das Wort: viele Wälder.
Hun_|d|t|Verlängere das Wort: viele Hunde.
Ber_|g|k|Verlängere das Wort: viele Berge.
Kor_|b|p|Verlängere das Wort: viele Körbe.
B_me|äu|eu|Suche ein verwandtes Wort: der Baum.
H_nde|ä|e|Suche ein verwandtes Wort: die Hand.
Sp_l|ie|i|Sprich langsam: Das i klingt lang.
B_ne|ie|i|Sprich langsam: Das i klingt lang.
Schlü_el|ss|ß|Das ü klingt kurz. Nach kurzem Vokal steht ss.
Stra_e|ß|ss|Das a klingt lang. Nach langem Vokal steht ß.
Ka_e|tz|z|Das a klingt kurz. Danach steht tz.
Rü_en|ck|k|Das ü klingt kurz. Danach steht ck.
So_e|nn|n|Das o klingt kurz. Der Mitlaut danach wird verdoppelt.
Wa_er|ss|ß|Das a klingt kurz. Nach kurzem Vokal steht ss.
Fa_ne|h|–|Merkwort: Fahne schreibt man mit Dehnungs-h.
gel_|b|p|Verlängere das Wort: die gelbe Blume.
Kin_|d|t|Verlängere das Wort: viele Kinder.
Zu_|g|k|Verlängere das Wort: viele Züge.
Bro_|t|d|Verlängere das Wort: viele Brote.
Hef_|t|d|Verlängere das Wort: viele Hefte.
Ta_|g|k|Verlängere das Wort: viele Tage.
M_se|äu|eu|Suche ein verwandtes Wort: die Maus.
_pfel|Ä|E|Suche ein verwandtes Wort: der Apfel.
L_te|eu|äu|Es gibt kein verwandtes Wort mit au, also eu.
Br_f|ie|i|Sprich langsam: Das i klingt lang.
Bri_e|ll|l|Das i klingt kurz. Der Mitlaut danach wird verdoppelt.
Hi_el|mm|m|Das i klingt kurz. Der Mitlaut danach wird verdoppelt.
Fü_e|ß|ss|Das ü klingt lang. Nach langem Vokal steht ß.
Ta_e|ss|ß|Das a klingt kurz. Nach kurzem Vokal steht ss.
De_e|ck|k|Das e klingt kurz. Danach steht ck.
Ha_en|k|ck|Das a in Haken klingt lang. Danach steht nur k.
Hi_e|tz|z|Das i klingt kurz. Danach steht tz.
Za_n|h|–|Merkwort: Zahn schreibt man mit Dehnungs-h.
_ogel|V|F|Merkwort: Vogel schreibt man mit V.`), lines(`
aben_s|d|t|Suche ein verwandtes Wort: der Abend, die Abende.
tr_men|äu|eu|Suche ein verwandtes Wort: der Traum.
gef_rlich|äh|eh|Suche ein verwandtes Wort: die Gefahr.
schlie_lich|ß|ss|Nach dem langen ie steht ß.
er fl_gt|ie|i|Bilde die Grundform: fliegen. Das i klingt lang.
sie l_st|ie|i|Lesen – sie liest: Das i klingt lang.
Verle_ung|tz|z|Das e klingt kurz: verletzen, also tz.
Gesch_ft|ä|e|Suche ein verwandtes Wort: schaffen.
er blei_t|b|p|Bilde die Grundform: bleiben.
sie sa_t|g|k|Bilde die Grundform: sagen.
gem_tlich|ü|üh|Verwandt mit dem Wort Gemüt: ohne h.
Erl_bnis|e|ä|Es kommt von erleben.
Geh_mnis|ei|ai|Verwandt mit geheim.
Fr_ling|üh|ü|Verwandt mit früh.
_ielleicht|v|f|Merkwort: vielleicht mit v.
er wei_|ß|ss|Nach dem Zwielaut ei steht ß.
H_ser|äu|eu|Suche ein verwandtes Wort: das Haus.
Spa_iergang|z|tz|Das a klingt lang gesprochen, danach steht nur z.`), lines(`
Verständ_is|n|nn|Die Nachsilbe heißt -nis.
en_lich|d|t|Suche ein verwandtes Wort: das Ende, enden.
morgen_|s|ß|Tageszeiten mit s am Ende: morgens, abends.
w_rend|äh|eh|Merkwort: während mit äh.
R_thmus|hy|y|Merkwort: Rhythmus, nach dem R kommt hy.
Tempera_ur|t|d|Sprich in Silben: Tem-pe-ra-tur.
Atmos_äre|ph|f|Merkwort: Hier klingt ph wie f.
ungef_r|äh|eh|Merkwort: ungefähr mit äh.
Verg_nglichkeit|ä|e|Es kommt von vergangen.
zun_chst|ä|e|Verwandt mit nah und nächste.
er verga_|ß|ss|Das a klingt lang: er vergaß, aber vergessen.
sie mu_te|ss|ß|Das u klingt kurz. Nach kurzem Vokal steht ss.
Bibliot_ek|h|–|Merkwort: Bibliothek mit th.
Interes_e|s|ß|Das e klingt kurz: Interesse mit ss.
W_derholung|ie|i|Wieder im Sinn von noch einmal schreibt man mit ie.
W_derstand|i|ie|Wider im Sinn von gegen schreibt man nur mit i.
Entt_schung|äu|eu|Merkwort: enttäuschen mit äu.
nä_lich|m|hm|Merkwort: „Wer nämlich mit h schreibt, ist dämlich.“`)];

const BLITZ = [`Schlüssel Fahrrad Straße Mutter Katze Himmel Brücke Wasser Wiese Blätter Zucker Fenster Apfel Sommer Lehrer spielen Hände Bäume Freund Mädchen Woche Herbst Winter Schnee Teller Nacht Brief Tier Stück Zahn kommen rennen fallen schwimmen`.split(' '),
`plötzlich Spaziergang vielleicht Geburtstag Verletzung Geschichte ziemlich Schwester Gewitter gefährlich Erlebnis Verkäufer fröhlich beobachten überqueren Schmetterling`.split(' '),
`Aufmerksamkeit ungefähr Temperatur Geheimnis Bibliothek Überraschung Enttäuschung verschwinden Wissenschaft Verständnis schließlich Entfernung Gedächtnis Geschwindigkeit Vorbereitung Verantwortung`.split(' ')];

// HSU nach den sechs Bereichen im LehrplanPLUS Bayern (Heimat- und Sachunterricht 3/4), alle Texte selbst geschrieben.
// Je Bereich: n = Name, w = Grundwissen [Überschrift, Text], f = drei Stufen mit Frage|richtig|falsch|falsch|Erklärung|Tipp. Stoff der eigenen Klasse einfach als Zeile ergänzen.
const HSU = {
 h1: { n: "Demokratie und Gesellschaft", w: [["Zusammenleben", "In der Klasse, in der Familie und im Ort leben viele Menschen zusammen. Damit das klappt, gibt es Regeln. Bei einem Streit hilft ein Kompromiss: Jeder gibt ein Stück nach."], ["Wählen und mitbestimmen", "In einer Demokratie bestimmen alle mit. Bei einer Wahl gewinnt, wer die meisten Stimmen bekommt. Wahlen sind geheim, damit jeder frei entscheiden kann."], ["Die Gemeinde", "Bürgermeister und Gemeinderat werden von den Bürgern für sechs Jahre gewählt. Die Gemeinde kümmert sich um Feuerwehr, Trinkwasser, Schulhäuser, Straßen und Spielplätze."], ["Medien und Werbung", "Zeitung, Radio, Fernsehen und Internet heißen Medien. Werbung will, dass du etwas kaufst. Frag immer: Woher kommt das, und stimmt es?"]], f: [lines(`
Wer leitet eine Gemeinde?|die Bürgermeisterin oder der Bürgermeister|die Bundeskanzlerin oder der Bundeskanzler|die Schulleiterin oder der Schulleiter|Bürgermeister und Gemeinderat entscheiden, was in der Gemeinde geschieht.|Diese Person arbeitet im Rathaus.
Wer wird Klassensprecherin oder Klassensprecher?|wer die meisten Stimmen bekommt|wer am lautesten ruft|wer am ältesten ist|Bei einer Wahl entscheidet die Mehrheit der Stimmen.|In der Klasse wird dazu gewählt.
Welches Recht haben alle Kinder?|das Recht, zur Schule zu gehen|das Recht, Auto zu fahren|das Recht, nie aufzuräumen|Bildung ist ein Kinderrecht. Es gilt für alle Kinder auf der Welt.|Was hilft jedem Kind, Lesen und Schreiben zu lernen?
Was will Werbung meistens erreichen?|dass du etwas kaufst|dass du gut schläfst|dass du Geld sparst|Werbung zeigt Dinge besonders schön, damit viele sie kaufen.|Wer bezahlt die Werbung und warum?
Zwei Kinder streiten um den Ball. Was hilft am besten?|miteinander reden und eine Lösung suchen|den Ball kaputt machen|sich gegenseitig schubsen|Wer zuhört und Vorschläge macht, findet leichter eine Lösung für beide.|Am Ende sollen beide zufrieden sein.
Was ist eine Klassenregel?|eine Abmachung, die für alle gilt|ein Geheimnis|eine Strafe für ein Kind|Regeln helfen, dass sich alle wohlfühlen und gut lernen können.|Für wen gilt sie?
Womit kannst du dich über Nachrichten informieren?|mit einer Zeitung|mit einem Hammer|mit einem Kissen|Auch Radio, Fernsehen und Internet bringen Nachrichten. Man nennt sie Medien.|Man kann darin lesen.`), lines(`
Welche Aufgabe hat die Gemeinde?|Sie kümmert sich um die Feuerwehr|Sie bestimmt das Wetter|Sie leitet die Bundeswehr|Auch um Trinkwasser, Müll, Schulhäuser, Spielplätze und Ortsstraßen kümmert sie sich.|Es muss etwas sein, das jeder Ort braucht.
Was bedeutet „regional einkaufen“?|Lebensmittel aus der Umgebung kaufen|nur im größten Laden kaufen|Lebensmittel aus Übersee kaufen|Kurze Wege sparen Treibstoff und schonen die Umwelt.|Eine Region ist die Gegend, in der du wohnst.
Wer wählt in Bayern den Gemeinderat?|die Bürgerinnen und Bürger der Gemeinde|die Polizei|der König|Gewählt wird bei der Kommunalwahl. Der Gemeinderat entscheidet zum Beispiel über Spielplätze.|Die Menschen, die dort wohnen, dürfen mitentscheiden.
Wo arbeiten Bürgermeister und Gemeindeverwaltung?|im Rathaus|im Bahnhof|im Museum|Im Rathaus bekommt man zum Beispiel einen Ausweis.|In diesem Haus wird beraten. Früher sagte man dazu: Rat halten.
Welche Regel im Internet ist richtig?|keine Adresse an Fremde weitergeben|jedem das Passwort sagen|allen Bildern sofort glauben|Name, Adresse, Telefonnummer und Passwort gehen Fremde nichts an.|Was würdest du einem Fremden auf der Straße nicht verraten?
Was bedeutet Mehrheit bei einer Abstimmung?|mehr als die Hälfte der Stimmen|alle Stimmen|genau eine Stimme|Bei 25 Kindern sind 13 Stimmen eine Mehrheit.|Es müssen nicht alle dafür sein.
Welches Fest feiern viele Muslime am Ende des Ramadan?|das Zuckerfest|Ostern|Weihnachten|Nach dem Fastenmonat Ramadan feiern Familien zusammen mit gutem Essen und Süßem.|Es gibt dabei viele Süßigkeiten.`), lines(`
Für wie viele Jahre wird der Gemeinderat in Bayern gewählt?|6|1|10|Wählen darf man bei der Gemeindewahl in Bayern ab 18 Jahren.|Es ist länger als eine Grundschulzeit und kürzer als zehn Jahre.
Was ist ein Kompromiss?|Beide geben ein Stück nach|Der Stärkere gewinnt|Niemand redet mehr|So finden alle eine Lösung, mit der sie leben können.|Bei einem Streit sollen am Ende beide zufrieden sein.
Warum sind Wahlen geheim?|damit jeder frei entscheiden kann|damit es schneller geht|damit niemand gewinnt|Niemand kann dich dann wegen deiner Stimme ärgern oder unter Druck setzen.|Stell dir vor, alle schauen dir beim Ankreuzen zu.
Was heißt Mitbestimmung in der Schule?|Kinder dürfen bei Entscheidungen mitreden|Kinder machen, was sie wollen|nur Erwachsene entscheiden|Zum Beispiel im Klassenrat. Kinder haben ein Recht darauf, gehört zu werden.|Das Wort hat zwei Teile: mit und bestimmen.
Woran erkennst du eine verlässliche Nachricht?|Es steht dabei, woher sie kommt|Sie hat viele Ausrufezeichen|Sie klingt besonders aufregend|Vergleiche immer mehrere Quellen. So merkst du, ob etwas stimmt.|Kannst du nachprüfen, wer das geschrieben hat?
Was ist beim Einkaufen gut für die Umwelt?|nur kaufen, was man wirklich braucht|jeden Monat ein neues Handy|alles einzeln in Plastik verpackt|Jedes Ding braucht Rohstoffe und Energie. Lange nutzen und reparieren spart beides.|Was macht am wenigsten Müll?
Was bedeutet Gemeinwohl?|was für alle Menschen im Ort gut ist|was nur mir gefällt|was am wenigsten kostet|Ein neuer Radweg kann dem Gemeinwohl dienen, auch wenn nicht jeder ihn benutzt.|Es geht nicht nur um einen einzelnen Menschen.`)] },
 h2: { n: "Körper und Gesundheit", w: [["Das Auge", "Licht kommt durch die Pupille ins Auge. Die Linse bündelt es, und auf der Netzhaut entsteht das Bild. Der Sehnerv leitet es zum Gehirn. Lider und Wimpern schützen das Auge."], ["Erste Hilfe", "Der Notruf ist 112. Sag, wo du bist und was passiert ist. Bei Nasenbluten beugst du den Kopf nach vorn. Wer bewusstlos ist und atmet, kommt in die stabile Seitenlage."], ["Mein Körper gehört mir", "Du bestimmst, wer dich anfassen darf. Sag Nein, wenn du etwas nicht magst, und erzähle es einem Erwachsenen, dem du vertraust."], ["Gefühle", "Wut, Angst, Freude und Trauer gehören zu jedem Menschen. Es hilft, darüber zu reden."]], f: [lines(`
Es brennt! Welche Nummer rufst du an?|112|111|118|Unter der 112 erreichst du Feuerwehr und Rettungsdienst, überall kostenlos.|Die Nummer beginnt mit zwei Einsen.
Was machst du bei Nasenbluten?|Kopf nach vorn beugen und Nasenflügel zudrücken|Kopf weit nach hinten legen|kräftig die Nase putzen|So läuft das Blut nicht in den Hals. Ein kühles Tuch im Nacken tut auch gut.|Das Blut soll nicht in den Hals laufen.
Durch welchen Teil des Auges kommt das Licht hinein?|durch die Pupille|durch die Augenbraue|durch die Wimpern|Die Pupille ist das schwarze Loch in der Mitte des Auges.|Es ist der schwarze Punkt in der Mitte.
Was schützt dein Auge vor Staub?|Lider und Wimpern|die Pupille|die Ohren|Die Lider schließen sich blitzschnell und die Wimpern halten Staub ab.|Was bewegt sich, wenn du blinzelst?
Was ist gesund für deine Zähne?|zweimal am Tag putzen|abends Limo trinken|nur sonntags putzen|Am wichtigsten ist das Putzen abends vor dem Schlafen.|Denk an morgens und abends.
Was macht deinen Körper fit?|draußen spielen und rennen|den ganzen Tag sitzen|sehr wenig schlafen|Bewegung ist gut für Muskeln, Herz und Laune.|Wobei klopft dein Herz schneller?`), lines(`
Jemand ist bewusstlos, atmet aber. Was hilft?|stabile Seitenlage und 112 rufen|etwas zu trinken geben|kräftig schütteln|In der Seitenlage bleibt der Mund frei und die Person kann gut atmen.|Die Person muss gut weiteratmen können.
Du hast dich leicht verbrannt. Was hilft zuerst?|mit kühlem Wasser kühlen|Butter daraufstreichen|die Blase aufstechen|Butter und Mehl schaden der Haut. Bei großen oder schlimmen Verbrennungen sofort die 112 rufen.|Die Haut ist heiß. Was braucht sie?
Was musst du beim Notruf unbedingt sagen?|wo etwas passiert ist|was du heute gegessen hast|wie alt dein Hund ist|Sag, wo du bist und was passiert ist. Leg erst auf, wenn man es dir sagt.|Die Retter müssen dich finden.
Jemand umarmt dich und du magst das nicht. Was ist richtig?|Du darfst laut Nein sagen|Du musst es aushalten|Du darfst es keinem erzählen|Dein Körper gehört dir. Erzähle es einem Erwachsenen, dem du vertraust.|Wer bestimmt über deinen Körper?
Was machst du bei einer kleinen Schürfwunde?|sauber machen und ein Pflaster darauf|Erde daraufstreuen|gar nichts, auch wenn Schmutz darin ist|Schmutz in der Wunde kann eine Entzündung machen.|Es soll kein Schmutz hineinkommen.
Welche Aufgabe hat das Augenlid?|Es schützt das Auge und hält es feucht|Es lässt uns Farben sehen|Es macht das Auge größer|Beim Blinzeln verteilt das Lid Tränenflüssigkeit über das Auge.|Was passiert beim Blinzeln?
Du bist sehr wütend. Was hilft?|tief durchatmen und darüber reden|jemanden schlagen|alles kaputt machen|Alle Gefühle sind erlaubt. Verletzen darf man andere aber nicht.|Was tut niemandem weh?`), lines(`
Wo im Auge entsteht das Bild?|auf der Netzhaut|auf der Iris|auf dem Augenlid|Die Linse bündelt das Licht. Der Sehnerv leitet das Bild von der Netzhaut ans Gehirn weiter.|Dieser Teil liegt ganz hinten im Auge.
Was macht die Pupille bei hellem Licht?|Sie wird kleiner|Sie wird größer|Sie wechselt die Farbe|So kommt nicht zu viel Licht ins Auge. Im Dunkeln wird sie groß.|Es soll weniger Licht ins Auge kommen.
Was leitet das Bild vom Auge zum Gehirn?|der Sehnerv|die Pupille|die Wimpern|Erst das Gehirn versteht, was du siehst.|Es ist ein Nerv.
Warum haben wir zwei Augen nach vorne gerichtet?|damit wir Entfernungen gut schätzen können|damit wir nach hinten sehen|damit wir im Schlaf sehen|Jedes Auge sieht ein etwas anderes Bild. Das Gehirn setzt sie zusammen.|Halte ein Auge zu und versuche, einen Ball zu fangen.
Jemand ist nach einem Unfall blass, zittert und schwitzt kalt. Was kann das sein?|ein Schock|ein Schnupfen|ein Sonnenbrand|Ein Schock ist gefährlich. Ruf die 112, halte die Person warm und bleib bei ihr.|Der Körper reagiert auf den schlimmen Schreck oder auf Blutverlust.
In der Werbung sehen alle Menschen perfekt aus. Was stimmt?|Viele Bilder sind am Computer verändert|So sehen alle Menschen aus|Nur solche Menschen sind schön|Menschen sehen sehr verschieden aus, und das ist gut so.|Was kann man mit einem Foto am Computer machen?
Was gehört in der Pubertät dazu?|Der Körper verändert sich und wird erwachsen|Man schrumpft wieder|Die Milchzähne wachsen|Das ist bei jedem Menschen ein wenig anders und beginnt nicht bei allen gleich früh.|Aus Kindern werden in dieser Zeit Jugendliche.`)] },
 h3: { n: "Natur und Umwelt", w: [["Wald", "Der Wald hat Stockwerke: Boden, Kräuter, Sträucher und Bäume. Laubbäume werfen im Herbst ihre Blätter ab, Nadelbäume meist nicht. Eine Ausnahme ist die Lärche."], ["Frosch und Marienkäfer", "Aus dem Laich schlüpfen Kaulquappen. Sie atmen mit Kiemen und bekommen zuerst Hinterbeine, dann Vorderbeine. Der Marienkäfer entwickelt sich vom Ei zur Larve, dann zur Puppe und zum Käfer."], ["Wasser", "Wasser kann fest, flüssig oder gasförmig sein. Bei 0 Grad gefriert es, bei etwa 100 Grad kocht es. Im Kreislauf verdunstet es, bildet Wolken, fällt als Regen und versickert."], ["Strom und Feuer", "Eine Lampe leuchtet nur im geschlossenen Stromkreis. Metall leitet Strom, Plastik nicht. Feuer braucht Brennstoff, Luft und Hitze. Strom aus der Steckdose ist lebensgefährlich."]], f: [lines(`
Bei welcher Temperatur gefriert Wasser?|bei 0 Grad|bei 10 Grad|bei 100 Grad|Bei 0 Grad Celsius wird flüssiges Wasser zu Eis.|Im Winter gibt es Eis, sobald das Thermometer unter diesen Wert sinkt.
Bei welcher Temperatur kocht Wasser ungefähr?|bei 100 Grad|bei 50 Grad|bei 20 Grad|Bei etwa 100 Grad Celsius sprudelt das Wasser und wird zu Wasserdampf.|Badewasser hat etwa 37 Grad. Kochendes Wasser ist viel heißer.
Eis ist Wasser. In welchem Zustand ist es?|fest|flüssig|gasförmig|Wasser kann fest, flüssig oder gasförmig sein. Eis ist fest.|Kannst du einen Eiswürfel in die Hand nehmen?
Wie heißt das Froschkind, das im Wasser schwimmt?|Kaulquappe|Raupe|Küken|Aus dem Laich schlüpfen Kaulquappen. Sie werden später zu Fröschen.|Es hat einen dicken Kopf und einen Ruderschwanz.
Wo legt der Grasfrosch seine Eier ab?|im Wasser|im Vogelnest|auf einem Baum|Die Eier heißen Laich und liegen in einer glibberigen Hülle im Wasser.|Wo leben die Kaulquappen?
Welcher Baum hat Nadeln?|die Fichte|die Buche|die Eiche|Fichte, Tanne und Kiefer sind Nadelbäume. Buche und Eiche haben Blätter.|Zwei dieser Bäume haben breite Blätter.
Wie heißt die Frucht der Eiche?|Eichel|Kastanie|Haselnuss|Eicheln sitzen in kleinen Bechern. Eichhörnchen und Eichelhäher mögen sie.|Du hörst den Namen des Baumes in der Frucht.
Womit atmen Fische?|mit Kiemen|mit Flossen|mit Schuppen|Kiemen holen den Sauerstoff aus dem Wasser.|Sie sitzen seitlich hinter dem Kopf.
Welches Tier jagt nachts?|der Waldkauz|die Honigbiene|das Eichhörnchen|Der Waldkauz ist eine Eule. Er sieht im Dunkeln gut und hört sehr genau.|Welches Tier ist eine Eule?
Wann leuchtet das Lämpchen an der Batterie?|wenn der Stromkreis geschlossen ist|wenn ein Kabel lose ist|wenn der Stromkreis offen ist|Der Strom fließt nur, wenn der Weg ohne Lücke im Kreis herumführt.|Der Strom braucht einen Weg ohne Lücke.
Welcher Gegenstand leitet elektrischen Strom?|eine Büroklammer aus Metall|ein Lineal aus Plastik|ein Stab aus Holz|Metalle leiten Strom gut. Plastik und trockenes Holz leiten ihn nicht.|Achte auf das Material.
Warum geht eine Kerze unter einem Glas aus?|weil ihr frische Luft fehlt|weil das Glas zu kalt ist|weil es zu dunkel ist|Feuer braucht Sauerstoff aus der Luft. Ist er fast verbraucht, geht die Flamme aus.|Was kommt nicht mehr an die Flamme heran?
Welches Obst wächst in Bayern auf Bäumen?|Äpfel|Bananen|Ananas|Bananen und Ananas brauchen es das ganze Jahr warm und kommen von weit her.|Zwei dieser Früchte brauchen es immer sehr warm.
Du kommst dazu, wie es im Zimmer brennt. Was ist richtig?|rausgehen, Tür schließen, 112 rufen|im Schrank verstecken|das Fenster weit öffnen und warten|Bring dich zuerst in Sicherheit. Die geschlossene Tür hält Feuer und Rauch auf.|Zuerst musst du selbst in Sicherheit sein.
Was gehört nicht in den Wald?|Müll|Moos|Pilze|Müll schadet Tieren und Pflanzen. Nimm ihn immer wieder mit nach Hause.|Was haben Menschen dort liegen gelassen?
Welches Tier lebt im Teich?|der Teichmolch|der Feldhase|der Maulwurf|Teichmolche leben im Frühling und Sommer im Wasser. Sie gehören wie Frösche zu den Lurchen.|Der Name verrät es dir.
Was fressen Marienkäfer besonders gern?|Blattläuse|Fichtennadeln|Pilze|Marienkäfer sind nützlich, weil sie viele Blattläuse fressen.|Es sind winzige Tiere, die an Pflanzen saugen.`), lines(`
Eine Pfütze verschwindet in der Sonne. Was ist passiert?|Das Wasser ist verdunstet|Das Wasser ist gefroren|Das Wasser ist geschmolzen|Wasser wird beim Verdunsten zu unsichtbarem Wasserdampf und steigt in die Luft.|Das Wasser ist jetzt als Gas in der Luft.
Woraus bestehen Wolken?|aus winzigen Wassertropfen und Eiskristallen|aus Rauch|aus Watte|Wasserdampf kühlt oben ab und wird zu feinen Tröpfchen oder Eiskristallen.|Was fällt aus einer Wolke heraus?
Was passiert mit Salz, das du in Wasser rührst?|Es löst sich auf|Es schwimmt oben|Es wird zu Eis|Du siehst das Salz nicht mehr, aber du schmeckst es noch.|Denk an das Nudelwasser: Siehst du das Salz noch?
Du gießt Öl in Wasser. Was siehst du?|Das Öl schwimmt oben|Das Öl sinkt nach unten|Das Öl löst sich auf|Öl ist leichter als gleich viel Wasser und mischt sich nicht damit.|Denk an die Fettaugen auf der Suppe.
Was passiert in einer Kläranlage?|Schmutziges Wasser wird gereinigt|Regenwasser wird erhitzt|Trinkwasser wird verkauft|Das gereinigte Wasser fließt danach in einen Bach oder Fluss.|Dorthin fließt das Wasser aus Dusche, Spüle und Toilette.
Wofür brauchen wir zu Hause am meisten Trinkwasser?|für Baden, Duschen und Waschen am Körper|zum Trinken|zum Kochen|Jeder Mensch in Deutschland verbraucht etwa 125 Liter am Tag. Nur ein kleiner Teil davon ist zum Essen und Trinken.|Wobei läuft das Wasser besonders lange?
Womit atmen junge Kaulquappen?|mit Kiemen|mit einer Nase|mit einem Rüssel|Kaulquappen atmen wie Fische. Erst später bekommen sie eine Lunge.|Sie leben ganz im Wasser, so wie Fische.
Welche Beine wachsen der Kaulquappe zuerst?|die Hinterbeine|die Vorderbeine|alle vier gleichzeitig|Zuerst kommen die Hinterbeine, dann die Vorderbeine. Der Schwanz bildet sich zurück.|Mit diesen Beinen springt der Frosch später.
Wie entwickelt sich ein Marienkäfer?|Ei, Larve, Puppe, Käfer|Ei, Puppe, Larve, Käfer|Larve, Ei, Käfer, Puppe|Die Larve frisst viel, in der Puppe verwandelt sie sich zum Käfer.|Vor der Verwandlung in der Puppe muss sich das Tier satt fressen.
Welcher Nadelbaum wirft im Herbst seine Nadeln ab?|die Lärche|die Tanne|die Fichte|Die Nadeln der Lärche werden im Herbst goldgelb und fallen ab.|Seine Nadeln werden im Herbst goldgelb.
In welcher Schicht des Waldes wachsen Moose und viele Pilze?|ganz unten in der Bodenschicht|oben in der Baumschicht|in der Mitte in der Strauchschicht|Der Wald hat Stockwerke: Boden, Kräuter, Sträucher und Bäume.|Musst du dich bücken oder hochschauen?
Welche Nahrungskette stimmt?|Blatt, Raupe, Meise, Sperber|Sperber, Blatt, Meise, Raupe|Meise, Blatt, Sperber, Raupe|Die Raupe frisst das Blatt, die Meise die Raupe und der Sperber die Meise.|Am Anfang steht eine Pflanze, am Ende ein Raubvogel.
Warum werfen Laubbäume im Herbst ihre Blätter ab?|damit sie im Winter nicht austrocknen|damit sie schneller wachsen|damit Vögel darin schlafen|Über Blätter verdunstet Wasser. Aus gefrorenem Boden kommt aber kaum Wasser nach.|Es hat mit Wasser zu tun.
Was verraten die Jahresringe eines Baumstamms?|wie alt der Baum ist|wie hoch der Baum ist|wem der Baum gehört|Bei uns kommt jedes Jahr ein Ring dazu. Du musst die Ringe nur zählen.|Lies das Wort genau: Jahres-Ringe.
Was macht ein Schalter im Stromkreis?|Er schließt und öffnet den Stromkreis|Er stellt Strom her|Er speichert Strom|Ist der Schalter aus, hat der Kreis eine Lücke und es fließt kein Strom.|Denk daran, was mit dem Licht passiert.
Warum ist um ein Kabel eine Hülle aus Plastik?|weil Plastik Strom nicht leitet|weil Plastik Strom besonders gut leitet|weil das Kabel sonst zu leicht ist|Die Hülle schützt dich davor, den Draht mit Strom zu berühren.|Die Hülle soll dich schützen.
Warum darfst du nie mit Strom aus der Steckdose experimentieren?|weil er lebensgefährlich ist|weil er zu schwach ist|weil er zu langsam ist|Zum Experimentieren nimmst du nur Batterien. Strom aus der Steckdose kann töten.|Denk daran, was mit einem Menschen passieren kann.
In der Pfanne brennt Fett. Was darf man auf keinen Fall tun?|Wasser hineinschütten|den Herd ausschalten|einen Deckel darauflegen|Das Wasser würde sofort verdampfen und brennendes Fett herausschleudern. Hol einen Erwachsenen.|Zwei Dinge davon helfen gegen das Feuer.
Was braucht jedes Feuer?|Brennstoff, Luft und Hitze|Holz, Wasser und Licht|Papier, Wind und Regen|Fehlt eines der drei Dinge, geht das Feuer aus.|Womit nährst du ein Lagerfeuer, und was pustest du hinein?
Welcher Strom kommt aus erneuerbarer Energie?|Strom aus Windrädern|Strom aus Kohle|Strom aus Erdöl|Wind, Sonne und Wasser gehen nicht zur Neige. Kohle und Erdöl schon.|Zwei Stoffe holt man aus der Erde, und sie gehen einmal aus.
Warum können Seerosenblätter schwimmen?|weil in ihnen Luft ist|weil sie aus Holz sind|weil Fische sie tragen|Kleine Lufträume im Blatt halten es oben, so wie ein Schwimmring dich.|Was ist in einem Schwimmring?`), lines(`
Welche Reihenfolge passt zum Wasserkreislauf?|verdunsten, Wolken bilden, regnen, versickern|regnen, verdunsten, versickern, Wolken bilden|Wolken bilden, versickern, verdunsten, regnen|Danach fließt das Wasser über Quellen, Bäche und Flüsse zurück ins Meer.|Die Sonne macht den Anfang und erwärmt das Meer.
Warum platzt eine volle Glasflasche im Gefrierfach?|weil Wasser beim Gefrieren mehr Platz braucht|weil Glas in der Kälte schmilzt|weil Wasser beim Gefrieren schrumpft|Eis braucht mehr Platz als das flüssige Wasser vorher. Der Druck sprengt das Glas.|Was macht das Wasser mit seinem Platz, wenn es zu Eis wird?
Wann trocknet Wäsche am schnellsten?|bei Sonne und Wind|bei Nebel ohne Wind|bei Kälte und Regen|Wärme und bewegte Luft lassen das Wasser schneller verdunsten.|Wann verdunstet Wasser besonders schnell?
Warum schwimmt ein schweres Schiff aus Stahl?|weil sein hohler Rumpf viel Wasser verdrängt|weil Stahl leichter als Wasser ist|weil der Motor es hochhält|Das verdrängte Wasser drückt das Schiff nach oben. Das heißt Auftrieb.|Eine Stahlkugel sinkt. Beim Schiff kommt es auf die Form an.
Wie entsteht Grundwasser?|Regen versickert und sammelt sich unter der Erde|Flüsse fließen bergauf|Schnee verdunstet im Boden|Sand und Kies filtern das Wasser auf dem Weg nach unten.|Wohin geht der Regen, wenn er in die Erde sickert?
Welches Wasser gibt es auf der Erde am meisten?|Salzwasser in den Meeren|Süßwasser in Flüssen|Süßwasser in Seen|Nur ein kleiner Teil ist Süßwasser, und davon ist viel als Eis gefroren.|Auf dem Globus ist fast alles Blaue davon.
Wie atmet ein erwachsener Frosch an Land?|mit der Lunge und durch die Haut|mit Kiemen|nur mit den Füßen|Deshalb muss die Haut eines Frosches immer feucht bleiben.|Die Kiemen hat er als Kaulquappe schon verloren.
Was passiert mit dem Schwanz der Kaulquappe?|Er bildet sich zurück|Er fällt plötzlich ab|Er wird zu einem Bein|Der Körper baut den Schwanz nach und nach ab, wenn die Beine da sind.|Es geschieht nach und nach.
Wie überwintert der Igel?|Er hält Winterschlaf|Er fliegt in den Süden|Er bleibt den ganzen Winter wach|Sein Herz schlägt dann ganz langsam. Er lebt von seinem Fett.|Im Herbst frisst er sich dick und sucht einen Laubhaufen.
Wie überwintert das Eichhörnchen?|Es hält Winterruhe und frisst Vorräte|Es fällt in Winterstarre|Es zieht nach Afrika|Es schläft viel, wacht aber immer wieder auf und sucht seine Vorräte.|Wozu versteckt es im Herbst Nüsse?
Was passiert mit Fröschen, wenn es sehr kalt wird?|Sie fallen in Winterstarre|Sie bekommen ein Winterfell|Sie fressen besonders viel|Ihr Körper wird so kalt wie die Umgebung. Darum bewegen sie sich fast nicht mehr.|Frösche können sich nicht selbst warm halten.
Was steht am Anfang fast jeder Nahrungskette?|eine grüne Pflanze|ein Raubtier|ein Pilz|Pflanzen stellen mit Sonnenlicht ihre Nahrung selbst her.|Wer braucht niemanden zu fressen, sondern nur Licht, Luft und Wasser?
Wie schützt ein Bergwald das Dorf im Tal?|Er hält Lawinen und Erdrutsche auf|Er macht das Tal dunkel|Er hält die Sonne ab|Die Stämme bremsen den Schnee und die Wurzeln halten den Boden fest.|Denk an Schnee und lockere Erde am Hang.
Viele Insekten verschwinden. Was ist die Folge?|Vögel finden weniger Futter|Fische lernen fliegen|Blumen werden öfter bestäubt|Viele Vögel füttern ihre Jungen mit Insekten. Auch Blüten werden seltener bestäubt.|Wer frisst Insekten?
Warum ist Schilf am Ufer wichtig?|Es bietet Tieren Schutz und Nistplätze|Es macht das Wasser salzig|Es hält Regen ab|Vögel brüten dort, und Jungfische verstecken sich zwischen den Halmen.|Stell dir vor, du bist ein kleiner Vogel am See.
Zwei Lämpchen hängen hintereinander in einem Stromkreis. Eines wird herausgedreht. Was passiert?|Das andere geht auch aus|Das andere leuchtet heller|Beim anderen ändert sich nichts|Durch die Lücke kann im ganzen Kreis kein Strom mehr fließen.|Hat der Stromkreis jetzt eine Lücke?
In was verwandelt eine Glühlampe den Strom?|in Licht und Wärme|in Licht und Wasser|in Kälte und Luft|Glühlampen werden sehr heiß. LED-Lampen brauchen für das gleiche Licht viel weniger Strom.|Wie fühlt sich eine Glühlampe an, die lange brennt?
Warum erstickt eine Löschdecke das Feuer?|weil keine Luft mehr an die Flammen kommt|weil sie das Feuer nass macht|weil sie das Feuer verbrennt|Ohne Sauerstoff aus der Luft kann nichts brennen.|Welches der drei Dinge, die Feuer braucht, fehlt dann?`)] },
 h4: { n: "Zeit und Wandel", w: [["Zeit einteilen", "Ein Jahrzehnt hat 10 Jahre, ein Jahrhundert 100 und ein Jahrtausend 1000. Auf einer Zeitleiste siehst du, was früher und was später war."], ["Quellen", "Woher wissen wir, wie es früher war? Aus Quellen. Ein Brief ist eine Textquelle, ein Foto eine Bildquelle, ein alter Topf eine Sachquelle. Zeitzeugen erzählen, was sie selbst erlebt haben."], ["Dinge verändern sich", "Das Laufrad von 1817 hatte noch keine Pedale. Daraus wurde nach und nach das Fahrrad. Früher leuchteten Kerzen in den Häusern, heute sind es LED-Lampen."], ["Wahr oder erfunden?", "In Sagen und Filmen mischt sich oft Wahres mit Erfundenem. Die Burg kann es wirklich geben, den Drachen nicht."]], f: [lines(`
Wie viele Jahre hat ein Jahrhundert?|100|10|1000|Ein Jahrzehnt hat 10 Jahre, ein Jahrhundert 100 und ein Jahrtausend 1000.|Das Wort verrät dir die Zahl.
Wo kannst du sehen, wie Menschen früher gelebt haben?|im Heimatmuseum|im Schwimmbad|im Supermarkt|Im Museum stehen Dinge aus früherer Zeit, zum Beispiel alte Werkzeuge.|Dort werden alte Dinge aufbewahrt und gezeigt.
Wie viele Jahre hat ein Jahrzehnt?|10|100|1000|In dem Wort Jahrzehnt steckt die Zahl zehn.|Schau dir das Ende des Wortes genau an.
Was war zuerst da?|die Kutsche|das Auto|das Flugzeug|Kutschen wurden von Pferden gezogen, lange bevor es Motoren gab.|Was braucht keinen Motor?
Welches Wort passt zu gestern?|Vergangenheit|Zukunft|Gegenwart|Gestern ist vorbei, heute ist Gegenwart und morgen ist Zukunft.|Gestern ist schon vorbei.
Womit schrieben Kinder früher in der Schule?|mit Griffel auf einer Schiefertafel|mit dem Tablet|mit dem Filzstift am Fenster|Die Tafel konnte man abwischen und immer wieder benutzen.|Man konnte es wieder abwischen.
Wer kann dir erzählen, wie es war, als Oma klein war?|Oma selbst|ein Baby|dein Haustier|Wer etwas selbst erlebt hat, heißt Zeitzeuge.|Wer war damals dabei?`), lines(`
Oma erzählt dir von ihrer Schulzeit. Was ist sie für dich?|eine Zeitzeugin|eine Bildquelle|eine Sagenfigur|Zeitzeugen haben die Zeit selbst erlebt und können davon berichten.|Sie war damals selbst dabei.
Was zeigt eine Zeitleiste?|was wann nacheinander geschah|wie viel Uhr es ist|wie weit ein Ort weg ist|Links steht meistens, was am längsten her ist, rechts das Neueste.|Es geht um früher und später.
Welche Reihenfolge stimmt von früher nach später?|Kerze, Glühlampe, LED-Lampe|LED-Lampe, Kerze, Glühlampe|Glühlampe, Kerze, LED-Lampe|Kerzen gab es lange vor dem elektrischen Strom. LED-Lampen sind am neuesten.|Welches Licht braucht keinen Strom?
Was ist eine Sachquelle?|ein alter Topf|ein alter Brief|ein altes Foto|Sachquellen sind Gegenstände. Ein Brief ist eine Textquelle, ein Foto eine Bildquelle.|Du kannst sie anfassen und benutzen.
Wo bewahrt eine Stadt alte Urkunden und Briefe auf?|im Archiv|im Kiosk|im Klärwerk|Im Archiv kann man nachforschen, wie es früher im Ort war.|Das Wort beginnt mit A.
Warum hatten viele alte Städte eine Mauer?|zum Schutz vor Angreifern|damit der Wind nicht weht|als Sportplatz|Durch die Stadttore kam man hinein. Nachts wurden sie geschlossen.|Wovor hatten die Menschen damals Angst?
Ein Film spielt im Mittelalter und zeigt einen Drachen. Was stimmt?|Der Drache ist erfunden|Drachen lebten im Mittelalter|Der ganze Film ist wahr|Filme mischen oft Wahres mit Erfundenem. Burgen und Ritter gab es wirklich.|Was davon hat es nie gegeben?`), lines(`
Welche Quelle ist eine Textquelle?|ein alter Brief|ein alter Krug|ein altes Foto|Ein Krug ist eine Sachquelle, ein Foto eine Bildquelle.|Was kannst du lesen?
Was ist typisch für eine Sage?|Sie mischt Wahres mit Erfundenem|Sie ist immer ganz wahr|Sie steht nur im Lexikon|Oft gibt es den Ort wirklich, aber Riesen oder Drachen sind erfunden.|Kommen darin Drachen vor? Und gibt es die Burg wirklich?
In welchem Jahrhundert liegt das Jahr 1850?|im 19. Jahrhundert|im 18. Jahrhundert|im 20. Jahrhundert|Das 19. Jahrhundert ging von 1801 bis 1900.|Das 1. Jahrhundert ging von 1 bis 100. Das 20. Jahrhundert begann 1901.
Was hatte das Laufrad von Karl Drais aus dem Jahr 1817 noch nicht?|Pedale|Räder|einen Lenker|Man stieß sich mit den Füßen am Boden ab. Pedale kamen erst später dazu.|Wie kam man damit vorwärts?
Was ist eine Epoche?|ein langer Zeitabschnitt der Geschichte|ein einzelner Tag|eine Uhr aus Holz|Das Mittelalter ist zum Beispiel eine Epoche.|Das Mittelalter ist eine davon.
Zwei alte Berichte erzählen dasselbe Ereignis verschieden. Was tust du?|noch weitere Quellen vergleichen|den längeren Bericht glauben|beide wegwerfen|Jeder schreibt aus seiner Sicht. Mit mehreren Quellen kommt man der Wahrheit näher.|Zwei reichen hier nicht aus.
Welche Reihenfolge stimmt, vom Längsten zum Kürzesten?|Jahrtausend, Jahrhundert, Jahrzehnt|Jahrzehnt, Jahrhundert, Jahrtausend|Jahrhundert, Jahrtausend, Jahrzehnt|1000 Jahre, 100 Jahre, 10 Jahre.|Welche Zahl steckt in jedem Wort?`)] },
 h5: { n: "Raum und Mobilität", w: [["Himmelsrichtungen und Karten", "Im Osten geht die Sonne auf, im Westen unter. Auf Karten ist Norden oben. Die Legende erklärt die Zeichen, und der Maßstab sagt, wie stark verkleinert wurde."], ["Bayern", "Bayern ist eines von 16 Bundesländern und hat sieben Regierungsbezirke. Die Hauptstadt ist München. Die Donau fließt ins Schwarze Meer, der Main in den Rhein. Die Zugspitze ist mit 2962 Metern der höchste Berg Deutschlands."], ["Sicher mit dem Rad", "Vorne leuchtet das Rad weiß, hinten rot. Du brauchst zwei Bremsen, eine Klingel und Rückstrahler. Ohne Schild und Ampel gilt rechts vor links."], ["Der tote Winkel", "Neben und vor einem Lastwagen sieht dich der Fahrer oft nicht. Halte Abstand und warte lieber."]], f: [lines(`
Wo geht die Sonne auf?|im Osten|im Westen|im Norden|Im Osten geht die Sonne auf, im Süden steht sie mittags, im Westen geht sie unter.|Denk an den Merkspruch: Im … geht die Sonne auf.
Welche Himmelsrichtung ist auf Landkarten fast immer oben?|Norden|Süden|Osten|Norden ist oben, Süden unten, rechts ist Osten und links Westen.|Unten auf der Karte ist Süden.
Wohin zeigt die Nadel eines Kompasses?|nach Norden|zur Sonne|zum nächsten Berg|Die Nadel ist ein kleiner Magnet und richtet sich nach Norden aus.|Die Nadel zeigt immer in dieselbe Himmelsrichtung, auch nachts.
Wie heißt die Landeshauptstadt von Bayern?|München|Nürnberg|Augsburg|In München arbeiten der Landtag und die Staatsregierung.|Durch die Stadt fließt die Isar.
Wie heißt die Hauptstadt von Deutschland?|Berlin|München|Hamburg|In Berlin tagt der Deutsche Bundestag.|Dort steht das Brandenburger Tor.
Auf welchem Kontinent liegt Deutschland?|Europa|Asien|Afrika|Deutschland liegt mitten in Europa.|Frankreich, Österreich und Italien liegen auf demselben Kontinent.
Wie heißt der höchste Berg Deutschlands?|Zugspitze|Watzmann|Großer Arber|Die Zugspitze ist 2962 Meter hoch und liegt in Bayern.|Man kann mit einem Zug und mit Seilbahnen hinauffahren.
Welche Farbe hat das Rücklicht am Fahrrad?|Rot|Weiß|Grün|Hinten leuchtet es rot, vorne weiß. So sehen andere, wohin du fährst.|Es ist die gleiche Farbe wie beim Rücklicht am Auto.
Welche Farbe hat das Licht vorne am Fahrrad?|Weiß|Rot|Blau|Vorne weiß, hinten rot. So ist es vorgeschrieben.|Hinten ist das Licht rot.
Wie viele Bremsen braucht ein sicheres Fahrrad mindestens?|zwei|eine|keine|Fällt eine Bremse aus, kannst du noch mit der anderen anhalten.|Denk an das Vorderrad und das Hinterrad.
Was musst du an einem Stoppschild tun?|immer anhalten|nur klingeln|schneller fahren|Du hältst an, schaust und fährst erst, wenn frei ist.|Das Wort auf dem Schild verrät es.`), lines(`
Wie viele Regierungsbezirke hat Bayern?|7|5|16|Oberbayern, Niederbayern, Oberpfalz, Oberfranken, Mittelfranken, Unterfranken und Schwaben.|Zähle: drei Franken, zwei Bayern, eine Pfalz und Schwaben.
Wie viele Bundesländer hat Deutschland?|16|7|12|Bayern ist eines davon und hat die größte Fläche.|Es sind mehr als 12.
Welcher Name ist kein Regierungsbezirk von Bayern?|Allgäu|Schwaben|Oberpfalz|Das Allgäu ist eine Landschaft. Der größte Teil liegt im Regierungsbezirk Schwaben.|Ein Name steht für eine Landschaft mit Bergen und Wiesen.
In welches Meer fließt die Donau?|ins Schwarze Meer|in die Nordsee|in die Ostsee|Die Donau fließt durch Bayern nach Osten und mündet weit weg ins Schwarze Meer.|Die Donau fließt nach Osten, nicht nach Norden.
Welches Land grenzt im Süden an Bayern?|Österreich|Tschechien|Dänemark|Im Süden liegt Österreich, im Osten Tschechien.|Dort liegen die Städte Salzburg und Innsbruck.
Welches Land grenzt im Osten an Bayern?|Tschechien|Frankreich|Italien|An der Grenze zu Tschechien liegt der Bayerische Wald.|Die Hauptstadt heißt Prag.
Wie heißt der größte See, der ganz in Bayern liegt?|Chiemsee|Tegernsee|Starnberger See|Der Chiemsee wird auch „Bayerisches Meer“ genannt.|Auf einer seiner Inseln steht ein Schloss von König Ludwig II.
Was erklärt dir die Legende einer Karte?|was die Zeichen und Farben bedeuten|wer die Karte gekauft hat|wie das Wetter wird|In der Legende steht zum Beispiel, welches Zeichen eine Kirche oder ein Parkplatz ist.|Du brauchst sie, wenn du ein Zeichen nicht kennst.
Was ist auf Landkarten blau eingezeichnet?|Flüsse und Seen|Berge|Straßen|Blau steht für Gewässer.|Welche Farbe malst du für Wasser?
Welche Richtung liegt zwischen Norden und Osten?|Nordosten|Südwesten|Nordwesten|Man setzt die beiden Namen zusammen, Norden kommt zuerst.|Setze die zwei Wörter zusammen.
Du bist mit dem Rad auf dem Gehweg und willst über die Straße. Was tust du?|absteigen und schieben|schnell hinüberfahren|klingeln und losfahren|So steht es in den Verkehrsregeln. Zu Fuß siehst du auch besser, ob frei ist.|Es dauert ein wenig länger, ist aber sicherer.
Welche Farbe haben die Rückstrahler an den Fahrradpedalen?|Gelb|Rot|Blau|An jedem Pedal sind zwei gelbe Rückstrahler. Sie bewegen sich beim Treten und fallen gut auf.|Rot ist hinten, weiß ist vorne. Hier ist es eine andere Farbe.
An der Kreuzung steht kein Schild und keine Ampel. Was gilt?|rechts vor links|links vor rechts|wer schneller ist, fährt zuerst|Wer von rechts kommt, darf zuerst fahren.|Schau zuerst auf die Seite deiner rechten Hand.`), lines(`
In welchen Fluss mündet der Main?|in den Rhein|in die Donau|in die Elbe|Der Main fließt durch Franken nach Westen und mündet bei Mainz in den Rhein.|Dieser Fluss fließt weiter bis in die Nordsee.
Welcher Fluss mündet in die Donau?|die Isar|der Main|die Elbe|Iller, Lech, Isar und Inn kommen aus dem Süden und fließen in die Donau.|Er fließt vorher durch München.
Welche Reihenfolge geht von klein nach groß?|Gemeinde, Landkreis, Regierungsbezirk, Bundesland|Landkreis, Gemeinde, Bundesland, Regierungsbezirk|Gemeinde, Regierungsbezirk, Landkreis, Bundesland|Mehrere Gemeinden bilden einen Landkreis. Bayern ist das Bundesland.|Mehrere Landkreise liegen zusammen in einem Regierungsbezirk.
In welchem Regierungsbezirk liegt Nürnberg?|Mittelfranken|Oberfranken|Niederbayern|Nürnberg ist die größte Stadt in Mittelfranken. Die Regierung sitzt in Ansbach.|Die Stadt liegt in Franken, aber nicht im oberen Teil.
Welche drei Flüsse treffen sich in Passau?|Donau, Inn und Ilz|Donau, Main und Lech|Isar, Rhein und Inn|Deshalb heißt Passau auch Dreiflüssestadt.|Der größte davon fließt weiter nach Österreich bis ins Schwarze Meer.
Auf der Karte liegen Höhenlinien eng beieinander. Wie ist das Gelände?|steil|flach|sumpfig|Jede Linie verbindet Orte gleicher Höhe. Liegen sie eng, geht es schnell bergauf.|Auf kurzem Weg änderst du deine Höhe stark.
Maßstab 1 : 1000. Wie lang ist 1 cm auf der Karte in Wirklichkeit?|10 m|1 m|100 m|1 cm steht für 1000 cm, und 1000 cm sind 10 m.|1 cm steht für 1000 cm. Rechne in Meter um.
Was zeigt eine thematische Karte?|ein bestimmtes Thema, zum Beispiel das Wetter|immer nur Straßen|immer nur Berge|Wetterkarten, Radwegekarten und Waldkarten sind thematische Karten.|Lies das Wort genau.
Welche Richtung liegt genau gegenüber von Nordosten?|Südwesten|Südosten|Nordwesten|Gegenüber von Norden liegt Süden, gegenüber von Osten Westen.|Drehe beide Teile des Wortes um.
Was ist der tote Winkel?|der Bereich, den der Fahrer nicht sehen kann|eine Straße ohne Ausgang|eine kaputte Ampel|Neben und vor einem Lastwagen sieht dich der Fahrer oft nicht. Halte viel Abstand.|Es geht um das, was man auch in den Spiegeln nicht sieht.
Du willst mit dem Rad links abbiegen. Was machst du zuerst?|nach hinten umschauen|sofort nach links lenken|beide Hände loslassen|Erst umschauen, dann Handzeichen geben und dich einordnen. Vor dem Abbiegen schaust du noch einmal.|Bevor du etwas tust, musst du wissen, ob jemand kommt.
Wann wird dein Bremsweg länger?|auf nasser Straße|auf trockener Straße|beim langsamen Fahren|Auf Nässe, Laub und Schnee rutschen die Reifen. Auch hohes Tempo macht den Weg länger.|Wo rutschen Reifen leichter?`)] },
 h6: { n: "Technik und Kultur", w: [["Werkzeuge und Maschinen", "Maschinen sparen Kraft und Zeit. Aus dem Waschbrett wurde die Waschmaschine, aus dem Handbohrer die Bohrmaschine."], ["Hebel und Zahnrad", "Mit einem langen Hebel hebst du schwere Dinge leichter. Treibt ein großes Zahnrad ein kleines an, dreht sich das kleine schneller."], ["Handwerk und Industrie", "Im Handwerk entstehen oft einzelne Stücke. In der Fabrik stellen Maschinen viele gleiche Teile her."], ["Brücken", "Es gibt Balkenbrücken, Bogenbrücken, Fachwerkbrücken und Hängebrücken. Dreiecke machen ein Bauwerk stabil, denn sie verschieben sich nicht."]], f: [lines(`
Woran hängt die Fahrbahn einer Hängebrücke?|an Seilen|an Ästen|an Luftballons|Dicke Seile tragen die Fahrbahn. Sie sind an hohen Türmen befestigt.|Sie sind lang, stark und oft aus Stahl.
Was hat die Waschmaschine ersetzt?|das Waschbrett|die Bratpfanne|den Besen|Früher rieb man die Wäsche von Hand auf einem Waschbrett. Das war sehr anstrengend.|Womit hat man früher Wäsche sauber gerieben?
Womit drehst du eine Schraube fest?|mit einem Schraubendreher|mit einem Pinsel|mit einer Säge|Jedes Werkzeug ist für eine bestimmte Arbeit gemacht.|Der Name sagt, wofür das Werkzeug da ist.
Welches Material nimmt man für ein Haus, das lange stehen soll?|Ziegelsteine|Pappe|Watte|Ziegel sind fest und halten Regen, Wind und Kälte aus.|Es muss Regen und Sturm aushalten.
Wer backt Brot als Beruf?|die Bäckerin|die Schreinerin|die Ärztin|Bäcker ist ein Handwerk. Schreiner bauen Möbel aus Holz.|Wo kaufst du Semmeln?
Womit kann man schwere Dinge leichter bewegen?|mit einem Karren auf Rädern|mit einem Lineal|mit einem Teppich ohne Rollen|Rollen und Räder verringern die Reibung am Boden.|Was rollt?`), lines(`
Wann ist eine Balkenwaage im Gleichgewicht?|wenn beide Seiten gleich schwer sind|wenn eine Seite leer ist|wenn beide Schalen gleich groß sind|Dann steht der Balken waagrecht. Ist eine Seite schwerer, sinkt sie.|Denk an eine Wippe.
Welche Form macht Brücken und Gerüste besonders stabil?|das Dreieck|das Viereck|der Kreis|Ein Dreieck aus Stäben lässt sich nicht verschieben. Ein Viereck schon.|Diese Form hat die wenigsten Ecken.
Welche Brücke hat einen runden Bogen aus Steinen?|die Bogenbrücke|die Hängebrücke|die Balkenbrücke|Der Bogen leitet das Gewicht zur Seite an die Ufer. Schon die Römer bauten so.|Achte auf den ersten Teil des Wortes.
Wie wird ein Blatt Papier als Brücke stabiler?|wenn du es wie eine Ziehharmonika faltest|wenn du es nass machst|wenn du es zerknüllst|Durch die Falten biegt sich das Papier nicht mehr so leicht durch.|Wellpappe hat innen auch so eine Form.
Das schwere Kind sitzt auf der Wippe ganz außen. Wohin muss es für das Gleichgewicht?|näher zur Mitte|noch weiter nach außen|unter die Wippe|Je näher an der Mitte, desto weniger drückt sein Gewicht die Wippe hinunter.|Außen wirkt das Gewicht besonders stark.
Was hat den Handbohrer oft ersetzt?|die Bohrmaschine|die Waschmaschine|der Staubsauger|Der Motor dreht den Bohrer. Das spart Kraft und Zeit.|Mit beiden macht man Löcher.
Welches Bauwerk ist für seine Kultur berühmt und steht in Bayern?|Schloss Neuschwanstein|der Eiffelturm|das Kolosseum|König Ludwig II. ließ es im 19. Jahrhundert bauen. Der Eiffelturm steht in Paris, das Kolosseum in Rom.|Ein bayerischer König ließ es bauen.`), lines(`
Ein großes Zahnrad treibt ein kleines an. Wie dreht sich das kleine?|schneller als das große|langsamer als das große|genauso schnell wie das große|Das kleine hat weniger Zähne und muss sich deshalb öfter drehen.|Welches Rad hat weniger Zähne?
Wie hebst du einen schweren Stein am leichtesten?|mit einem langen Hebel|mit einem kurzen Hebel|ohne Hebel|Je länger der Hebel auf deiner Seite ist, desto weniger Kraft brauchst du.|Denk an die Wippe: Ganz außen brauchst du am wenigsten Kraft.
Was ist typisch für die Arbeit in einer Fabrik?|Maschinen stellen viele gleiche Teile her|Jedes Stück ist ein Einzelstück|Alles wird von Hand genäht|Im Handwerk entstehen oft einzelne Stücke. In der Fabrik geht es schneller und in großer Menge.|Denk an tausend gleiche T-Shirts.
Was macht eine Fachwerkbrücke so stabil?|viele Dreiecke aus Stäben|viele Kreise aus Draht|eine besonders glatte Farbe|Dreiecke verformen sich nicht. So trägt die Brücke viel und bleibt trotzdem leicht.|Suche die Form, die sich nicht verschieben lässt.
In der Schleuder wird Wäsche fast trocken. Welche Kraft hilft?|die Fliehkraft|die Magnetkraft|die Muskelkraft|Beim schnellen Drehen wird das Wasser nach außen durch die Löcher gedrückt.|Denk an das Karussell: Wohin zieht es dich?
Wozu hat ein Fahrrad eine Gangschaltung?|damit das Treten am Berg leichter wird|damit das Licht heller wird|damit die Reifen länger halten|Die Kette läuft über verschieden große Zahnräder.|Wann schaltest du?
Was hat die Industrie bei der Kleidung verändert?|Maschinen nähen große Mengen in kurzer Zeit|Jedes Hemd wird von Hand gewebt|Kleidung gibt es nur noch vom Schneider|Früher nähte der Schneider jedes Stück einzeln.|Denk an schnell und viel.`)] },
};

// Schleichdiktat: Satz einprägen und aus dem Gedächtnis schreiben
const DIKTAT = [`
Der Hund bellt laut.
Die Katze sitzt am Fenster.
Im Sommer ist es warm.
Meine Mutter kocht Suppe.
Wir spielen im Garten.
Der Ball rollt weg.
Das Kind isst einen Apfel.
Die Sonne scheint hell.
Opa liest ein Buch.
Im Wald steht ein Haus.
Der Vogel hat ein Nest.
Heute kommt mein Freund.
Die Straße ist nass.
Das Pferd läuft schnell.
Wir gehen in die Schule.
Der Fisch schwimmt im See.`, `
Am Abend erzählt Oma eine Geschichte.
Der kleine Junge fährt mit dem Fahrrad.
Plötzlich fing es an zu regnen.
Im Frühling blühen die bunten Blumen.
Meine Schwester hat heute Geburtstag.
Die Schüler schreiben einen langen Text.
Vor dem Haus parkt ein rotes Auto.
Vielleicht besuchen wir morgen den Zoo.
Der Lehrer erklärt die schwierige Aufgabe.
Nach dem Essen räumen wir den Tisch ab.
Das Mädchen trägt eine grüne Mütze.
Die Blätter fallen langsam auf die Wiese.`, `
Weil es regnete, blieben wir zu Hause.
Beim Spielen verlor Tim seinen Schlüssel.
Die Überraschung für Papa ist uns gelungen.
Wir hoffen, dass das Gewitter bald vorbei ist.
In der Bibliothek muss man leise sprechen.
Während der Ferien besuchten wir ein Schloss.
Zum Frühstück gab es etwas Süßes.
Der Verkäufer packte das Geschenk vorsichtig ein.
Als wir ankamen, war niemand mehr da.
Die Temperatur sinkt in der Nacht deutlich.`].map(x => x.trim().split('\n'));

const GROSS = [lines(`
Der Hund schläft im Korb.
Meine Schwester malt ein Bild.
Im Garten blühen viele Blumen.
Opa repariert das alte Fahrrad.
Die Kinder spielen auf der Wiese.
Am Montag schreibt die Klasse eine Probe.
Ein kleiner Igel raschelt im Laub.
Mein Bruder isst gerne Nudeln mit Soße.
Der Zug fährt langsam in den Bahnhof.
Im Winter tragen wir warme Mützen.
Die Lehrerin erklärt uns die Aufgabe.
Unsere Katze jagt eine graue Maus.`), lines(`
Gestern besuchten wir das Museum in München.
Die Freude über das Geschenk war groß.
Nach der Pause lesen die Kinder ein spannendes Buch.
Mit viel Geduld löste Emma das schwierige Rätsel.
Vor dem Gewitter hatte der kleine Hund große Angst.
In den Ferien fahren wir mit dem Schiff über den See.
Die Mannschaft feiert ihren ersten Sieg im Regen.
Seine Hilfe war für die alte Nachbarin ein Glück.
Zum Frühstück gibt es frische Brötchen vom Bäcker.
Der Mut des Mädchens beeindruckte die ganze Klasse.
Am Abend erzählt Papa eine lustige Geschichte.
Die Wanderung auf den Berg dauerte drei Stunden.`), lines(`
Beim Schwimmen muss man auf die anderen achten.
Zum Geburtstag wünsche ich mir etwas Schönes.
Das Lesen macht ihr abends am meisten Spaß.
Im Dunkeln sieht der Wald unheimlich aus.
Die Kleinen dürfen heute zuerst auf das Karussell.
Beim Aufräumen fand Jonas nichts Wichtiges.
Vor lauter Lachen konnte Mia nicht mehr sprechen.
Das Betreten der Baustelle ist streng verboten.
Oma hat uns zum Essen eingeladen.
Wir haben auf der Reise viel Neues gelernt.
Ihr Zögern dauerte nur einen kurzen Augenblick.
Durch ständiges Üben wurde sein Schreiben sicherer.`)];

const ZEICHEN = [lines(`
Wann beginnt morgen die Schule?|Das ist eine Frage.
Ich packe Äpfel, Brot und Käse ein.|In Aufzählungen trennt ein Komma, vor „und“ steht keines.
Pass gut auf!|Das ist eine Aufforderung.
Im Zoo sehen wir Affen, Löwen, Zebras und Bären.|In Aufzählungen trennt ein Komma, vor „und“ steht keines.
Wo hast du deine Jacke gelassen?|Das ist eine Frage.
Mein Hund ist klein, braun und sehr frech.|Auch Adjektive in einer Aufzählung trennt ein Komma.
Heute scheint endlich wieder die Sonne.|Das ist ein Aussagesatz.
Hilf mir bitte sofort!|Das ist ein Ausruf mit Aufforderung.
Mia malt mit Rot, Blau, Gelb und Grün.|In Aufzählungen trennt ein Komma, vor „und“ steht keines.
Kommst du heute Nachmittag zu mir?|Das ist eine Frage.
Wir brauchen Mehl, Eier und Milch.|In Aufzählungen trennt ein Komma, vor „und“ steht keines.
Der Bus kommt um acht Uhr.|Das ist ein Aussagesatz.`), lines(`
Ich bleibe zu Hause, weil es stark regnet.|Vor „weil“ steht ein Komma.
Wir hoffen, dass die Mannschaft gewinnt.|Vor „dass“ steht ein Komma.
Wenn die Glocke läutet, rennen alle hinaus.|Zwischen den beiden Satzteilen mit Verb steht ein Komma.
Er wollte lesen, aber das Licht war kaputt.|Vor „aber“ steht ein Komma.
Weißt du, ob Lena heute kommt?|Vor „ob“ steht ein Komma. Es ist eine Frage.
Als der Film zu Ende war, gingen wir heim.|Zwischen den beiden Satzteilen mit Verb steht ein Komma.
Oma freut sich, wenn wir sie besuchen.|Vor „wenn“ steht hier ein Komma.
Ich glaube, dass du recht hast.|Vor „dass“ steht ein Komma.
Der Kuchen ist klein, aber sehr lecker.|Vor „aber“ steht ein Komma.
Tim lacht, obwohl er müde ist.|Vor „obwohl“ steht ein Komma.
Bevor wir essen, waschen wir uns die Hände.|Zwischen den beiden Satzteilen mit Verb steht ein Komma.
Sag mir bitte, wann der Zug fährt!|Vor dem Fragewort „wann“ steht ein Komma.`), lines(`
Papa fragt: „Wo ist mein Schlüssel?“|Papa fragt „Wo ist mein Schlüssel?“|Papa fragt: Wo ist mein Schlüssel?|Nach dem Begleitsatz steht ein Doppelpunkt, die Rede steht in Anführungszeichen.
„Ich habe Hunger“, sagt Mia.|„Ich habe Hunger.“ sagt Mia.|„Ich habe Hunger“ sagt Mia.|Steht der Begleitsatz hinten, trennt ihn ein Komma. Der Punkt in der Rede fällt weg.
„Kommst du mit?“, fragt Tom.|„Kommst du mit“?, fragt Tom.|„Kommst du mit“ fragt Tom?|Das Fragezeichen gehört in die Rede, danach folgt ein Komma.
Lena ruft: „Pass auf!“|Lena ruft „Pass auf“!|Lena ruft, „Pass auf!“|Nach dem Begleitsatz steht ein Doppelpunkt.
Der Hund, der dort sitzt, gehört uns.|Der Hund, der dort sitzt gehört uns.|Der Hund der dort sitzt, gehört uns.|Der eingeschobene Satz bekommt vorne und hinten ein Komma.
„Hurra!“, jubelt das Team.|„Hurra“!, jubelt das Team.|„Hurra!“ jubelt das Team.|Das Ausrufezeichen bleibt in der Rede, danach folgt ein Komma.
Das Buch, das ich lese, ist spannend.|Das Buch das ich lese, ist spannend.|Das Buch, das ich lese ist spannend.|Der eingeschobene Satz bekommt vorne und hinten ein Komma.
Die Lehrerin sagt: „Öffnet eure Hefte.“|Die Lehrerin sagt „Öffnet eure Hefte.“|Die Lehrerin sagt, öffnet eure Hefte.|Nach dem Begleitsatz steht ein Doppelpunkt.
„Morgen“, sagt Opa, „gehen wir angeln.“|„Morgen“ sagt Opa „gehen wir angeln.“|„Morgen“, sagt Opa „gehen wir angeln.“|Ein Begleitsatz in der Mitte steht zwischen zwei Kommas.
Ich weiß, dass er kommt, wenn er Zeit hat.|Ich weiß dass er kommt, wenn er Zeit hat.|Ich weiß, dass er kommt wenn er Zeit hat.|Vor „dass“ und vor „wenn“ steht ein Komma.`)];

const SATZ = [lines(`
Der Hund|bellt|laut|im Garten.
Meine Oma|backt|heute|einen Kuchen.
Die Kinder|laufen|schnell|nach Hause.
Im Herbst|fallen|die Blätter|von den Bäumen.
Nach der Schule|esse|ich|einen Apfel.
Am Abend|liest|Papa|eine Geschichte vor.
Die Katze|schläft|gerne|auf dem Sofa.
Morgen|schreiben|wir|ein Diktat.
Im Winter|bauen|die Kinder|einen Schneemann.
Mein Bruder|spielt|oft|mit dem Ball.
In der Pause|tauschen|wir|Sticker.
Auf dem Dach|sitzt|ein|schwarzer Vogel.`), lines(`
Weil|es|regnet,|bleiben|wir|zu Hause.
Wenn|ich|fertig bin,|darf|ich|spielen.
Gestern|hat|Lena|ihrer Freundin|geholfen.
Der Igel|sucht|sich|ein Versteck|für den Winter.
Als|die Sonne|aufging,|sangen|die Vögel.
Nach dem Essen|räumen|wir|gemeinsam|den Tisch ab.
Ich|freue|mich,|weil|du|kommst.
Obwohl|er|müde ist,|liest|Tom|weiter.
Bevor|wir|losfahren,|packt|Mama|die Taschen.
Mit einer Lupe|untersucht|Emma|den kleinen|Käfer.`), lines(`
Weil|der Bach|zugefroren war,|konnten|die Enten|nicht|schwimmen.
Nachdem|sie|geübt hatte,|gelang|ihr|die Aufgabe|sofort.
Der Junge,|der|neben mir|sitzt,|kommt|aus Bamberg.
Ich|glaube,|dass|wir|das Spiel|gewinnen.
Während|die anderen|schliefen,|las|Mia|heimlich|weiter.
Damit|die Pflanze|wächst,|braucht|sie|Licht und Wasser.
Das Buch,|das|ich|gerade lese,|handelt|von Piraten.
Obwohl|der Weg|steil war,|gaben|die Wanderer|nicht|auf.`)];

const WORT = [lines(`
flink|schnell und geschickt|sehr müde|ziemlich laut|Das flinke Eichhörnchen ist im Nu auf dem Baum.
der Proviant|Essen für unterwegs|ein Werkzeug|ein warmer Mantel|Auf die Wanderung nehmen wir Proviant mit.
geduldig|ruhig abwartend|sofort wütend|besonders hungrig|Sie wartet geduldig, bis sie an der Reihe ist.
der Gipfel|die Spitze eines Berges|ein kleiner See|ein tiefes Loch|Vom Gipfel aus sieht man weit ins Land.
hastig|in großer Eile|mit viel Ruhe|sehr freundlich|Hastig stopfte er die Hefte in die Tasche.
sich wundern|erstaunt sein|sich verstecken|sich ausruhen|Ich wundere mich, dass es schon dunkel ist.
winzig|sehr klein|sehr alt|sehr nass|Der Käfer ist winzig, man sieht ihn kaum.
das Ufer|der Rand eines Gewässers|ein kleines Boot|eine Brücke|Die Enten sitzen am Ufer.
murmeln|leise und undeutlich sprechen|laut lachen|schnell rennen|Er murmelte etwas, das niemand verstand.
knapp|gerade noch genug|viel zu viel|besonders schön|Die Zeit ist knapp, wir müssen los.
tapfer|mutig|traurig|vergesslich|Tapfer ging sie als Erste in die Höhle.
der Vorrat|etwas, das man für später aufhebt|ein Ratschlag|ein kaputtes Gerät|Das Eichhörnchen legt einen Vorrat an.`), lines(`
zögern|abwarten, weil man unsicher ist|sich beeilen|jemanden loben|Sie zögerte kurz und sprang dann doch.
behutsam|vorsichtig und sanft|grob und laut|lustig|Behutsam hob er das Küken hoch.
die Dämmerung|die Zeit zwischen Tag und Nacht|ein starkes Gewitter|die Mittagspause|In der Dämmerung kommen die Rehe heraus.
neugierig|voller Lust, etwas zu erfahren|voller Angst|ohne Interesse|Neugierig schaute sie in die Kiste.
vermuten|etwas annehmen, ohne es sicher zu wissen|etwas genau messen|etwas verbieten|Ich vermute, dass er noch schläft.
gründlich|sehr sorgfältig|nur kurz|heimlich|Wasch dir gründlich die Hände.
die Gewohnheit|etwas, das man regelmäßig tut|eine Wohnung|ein Verbot|Es ist seine Gewohnheit, früh aufzustehen.
mürrisch|schlecht gelaunt|gut erholt|sehr stolz|Mürrisch brummte er: „Lass mich in Ruhe.“
ausreichend|genug|zu wenig|besonders teuer|Wir haben ausreichend Stühle für alle.
beobachten|genau und länger anschauen|schnell vergessen|laut rufen|Wir beobachten die Vögel mit dem Fernglas.
der Umweg|ein längerer Weg als nötig|eine Abkürzung|ein Verkehrsschild|Wegen der Baustelle fahren wir einen Umweg.
sich sträuben|sich gegen etwas wehren|sich freuen|sich kämmen|Der Esel sträubte sich und ging keinen Schritt.`), lines(`
erstaunlich|so, dass man sich wundert|ganz gewöhnlich|völlig falsch|Es ist erstaunlich, wie weit ein Floh springt.
die Voraussetzung|etwas, das vorher erfüllt sein muss|eine Belohnung danach|ein Versehen|Mut ist eine Voraussetzung für diesen Sprung.
allmählich|nach und nach|ganz plötzlich|niemals|Allmählich wurde es heller.
unverzüglich|sofort|irgendwann|ungern|Bei Feuer verlässt man unverzüglich das Haus.
bescheiden|ohne anzugeben|sehr eingebildet|ziemlich unordentlich|Bescheiden sprach sie nicht über ihren Sieg.
widersprechen|eine andere Meinung sagen|zustimmen|wiederholen|Ich muss dir widersprechen, so war es nicht.
die Ursache|der Grund für etwas|die Folge von etwas|ein altes Gerät|Die Ursache für den Brand war ein Blitz.
vergeblich|ohne Erfolg|mit viel Glück|kostenlos|Er suchte vergeblich nach dem Schlüssel.
überwiegend|zum größten Teil|überhaupt nicht|genau zur Hälfte|Das Wetter war überwiegend sonnig.
der Zeitgenosse|jemand, der zur selben Zeit lebt|ein Uhrmacher|ein Vorfahre|Mozart und Goethe waren Zeitgenossen.
ermutigen|jemandem Mut machen|jemanden auslachen|jemanden wecken|Die Trainerin ermutigte das Team.
kostbar|sehr wertvoll|sehr lecker|völlig wertlos|Sauberes Wasser ist kostbar.`)];

const FORM = [lines(`
Gestern ___ wir Fußball. (spielen)|spielten|spielen|werden spielen|„Gestern“ zeigt Vergangenheit.
Morgen ___ ich dich. (besuchen, Futur)|werde … besuchen|besuchte|habe … besucht|Das Futur bildet man mit „werden“.
Lena hat ein Bild ___. (malen)|gemalt|malte|malen|Das Perfekt braucht „hat“ und das Partizip mit ge-.
Welches Wort ist ein Adjektiv? „Der schnelle Hase hüpft.“|schnelle|Hase|hüpft|Ein Adjektiv sagt, wie etwas ist.
Welches Wort ist ein Verb? „Die Vögel singen laut.“|singen|Vögel|laut|Ein Verb sagt, was jemand tut.
Welches Wort ist ein Nomen? „Heute scheint die Sonne.“|Sonne|scheint|Heute|Vor ein Nomen passt der, die oder das.
Wir ___ gestern ins Kino. (gehen)|gingen|gehen|gehten|„gehen“ ändert den Stamm: ich ging.
Ich habe einen Apfel ___. (essen)|gegessen|geesst|aß|Perfekt: ich habe gegessen.
Welches Wort ist ein Pronomen? „Er liest ein Buch.“|Er|liest|Buch|Ein Pronomen steht für ein Nomen.
Tom ___ immer früh auf. (stehen, Präsens)|steht|stand|gestanden|„Immer“ und Präsens: er steht.`), lines(`
Präteritum von „ich laufe“|ich lief|ich laufte|ich bin gelaufen|Das Präteritum ist die Erzählzeit: ich lief.
Perfekt von „sie schreibt“|sie hat geschrieben|sie schrieb|sie wird schreiben|Perfekt: haben oder sein + Partizip.
Futur von „er kommt“|er wird kommen|er kam|er ist gekommen|Futur: werden + Grundform.
Perfekt von „wir fahren“|wir sind gefahren|wir haben gefahrt|wir fuhren|Bei Bewegung steht meist „sein“.
Präteritum von „du nimmst“|du nahmst|du nehmtest|du hast genommen|nehmen – nahm – genommen
In welcher Zeit steht: „Ich werde dir helfen.“|Futur|Präsens|Perfekt|„werde“ + Grundform
In welcher Zeit steht: „Sie hat gelacht.“|Perfekt|Präteritum|Futur|„hat“ + Partizip
In welcher Zeit steht: „Er schwieg.“|Präteritum|Präsens|Perfekt|schweigen – schwieg
Welche Wortart ist „unter“ in „unter dem Tisch“?|Präposition|Adjektiv|Verb|Es sagt, wo etwas ist.
Steigere „hoch“ zur höchsten Stufe.|am höchsten|am hochsten|höher|hoch – höher – am höchsten`), lines(`
Präteritum von „sie reitet“|sie ritt|sie reitete|sie ist geritten|reiten – ritt – geritten
Präteritum von „es brennt“|es brannte|es brennte|es hat gebrannt|brennen – brannte – gebrannt
Perfekt von „er bleibt“|er ist geblieben|er hat geblieben|er blieb|„bleiben“ bildet das Perfekt mit „sein“.
Was ist das Subjekt? „Am Abend füttert Paul den Hasen.“|Paul|den Hasen|Am Abend|Frage: Wer oder was füttert?
Was ist das Prädikat? „Morgen besuchen wir Oma.“|besuchen|wir|Morgen|Frage: Was wird getan?
Was ist das Akkusativobjekt? „Mia schenkt ihrem Bruder ein Buch.“|ein Buch|ihrem Bruder|Mia|Frage: Wen oder was schenkt Mia?
Was ist das Dativobjekt? „Tom hilft seiner Oma.“|seiner Oma|Tom|hilft|Frage: Wem hilft Tom?
Welche Zeitangabe steht in „Nach dem Regen spielen die Kinder draußen.“?|Nach dem Regen|die Kinder|draußen|Frage: Wann?
Präteritum von „wir denken“|wir dachten|wir denkten|wir haben gedacht|denken – dachte – gedacht
Präteritum von „ich weiß“|ich wusste|ich weißte|ich habe gewusst|wissen – wusste – gewusst`)];

const SILBEN = [`Kat-ze Son-ne Blu-me Was-ser Gar-ten Him-mel Hun-de Ta-sche Fens-ter Schu-le Ap-fel Lam-pe Bir-ne Fin-ger`.split(' '),
`Ba-na-ne Zu-cker Brü-cke Re-gen-schirm To-ma-te Kin-der-gar-ten Ge-burts-tag Erd-bee-re Kas-ta-nie Lam-pen-schirm Kar-tof-fel Schmet-ter-ling Un-ter-richt Ra-ke-te`.split(' '),
`Haus-auf-ga-be Spa-zier-gang Wol-ken-krat-zer Scho-ko-la-de Win-ter-schlaf Fahr-rad-hel-m Com-pu-ter Klas-sen-zim-mer Ge-heim-nis Leh-re-rin Ver-kehrs-am-pel Sommer`.replace('Fahr-rad-hel-m', 'Fahr-rad-helm').replace(' Sommer', ' Som-mer-fe-ri-en').split(' ')];

// Lesetexte: [Titel, Text, [Frage, richtig, falsch, falsch], …]. Die letzte Frage trainiert die vollständige Antwort.
const LESEN = [[
['Das Eichhörnchen im Schnee', 'Im Herbst vergräbt das Eichhörnchen Nüsse und Samen im Boden. Im Winter findet es sie mit seiner feinen Nase wieder, sogar unter dem Schnee. Doch nicht jede Nuss wird gefunden. Aus manchen vergessenen Nüssen wachsen im Frühling kleine Bäume.',
 ['Womit findet das Eichhörnchen die Nüsse?', 'mit der Nase', 'mit den Ohren', 'mit den Augen'],
 ['Welche Antwort ist ein vollständiger Satz und passt zur Frage: Warum wachsen im Frühling kleine Bäume?', 'Sie wachsen, weil manche Nüsse im Boden vergessen wurden.', 'Weil vergessen.', 'Das Eichhörnchen hat eine feine Nase.']],
['Der verlorene Handschuh', 'Auf dem Schulweg entdeckt Sara einen roten Handschuh. Er liegt nass am Zaun vor dem Haus Nummer sieben. Sara hängt ihn an die Zaunspitze, damit man ihn gut sieht. Am nächsten Tag ist der Handschuh weg. Dafür klebt ein Zettel am Zaun: „Danke!“',
 ['Wohin hängt Sara den Handschuh?', 'an die Zaunspitze', 'an die Haustür', 'an ihren Ranzen'],
 ['Welche Antwort ist vollständig und passt: Warum hängt Sara den Handschuh auf?', 'Sara hängt ihn auf, damit man ihn gut sehen kann.', 'Damit sehen.', 'Der Handschuh ist rot und nass.']],
['Pfannkuchen zu zweit', 'Tom und Opa backen Pfannkuchen. Tom rührt Mehl, Milch und Eier zusammen. Der erste Pfannkuchen bleibt in der Pfanne kleben, denn Opa hat das Öl vergessen. Beim zweiten klappt es. Den ersten bekommt der Hund.',
 ['Was hat Opa vergessen?', 'das Öl', 'die Milch', 'die Eier'],
 ['Welche Antwort ist vollständig und passt: Was passiert mit dem ersten Pfannkuchen?', 'Der erste Pfannkuchen klebt fest und der Hund bekommt ihn.', 'Der Hund.', 'Beim zweiten Pfannkuchen klappt es.']],
['Eine Spinne arbeitet', 'Eine Kreuzspinne baut ihr Netz meist in der Nacht. Zuerst spannt sie einen langen Faden wie eine Brücke. Danach zieht sie Fäden von der Mitte nach außen. Zum Schluss legt sie eine klebrige Spirale. Daran bleiben Mücken und Fliegen hängen.',
 ['Was macht die Spinne zuerst?', 'Sie spannt einen langen Faden.', 'Sie legt eine Spirale.', 'Sie fängt eine Fliege.'],
 ['Welche Antwort ist vollständig und passt: Warum bleiben Mücken im Netz hängen?', 'Sie bleiben hängen, weil die Spirale klebrig ist.', 'Weil klebrig.', 'Die Spinne baut das Netz nachts.']]
],[
['Der Leuchtturm', 'Früher lebte auf vielen Leuchttürmen ein Wärter. Jeden Abend stieg er die steilen Stufen hinauf und zündete die Lampe an. Bei Nebel läutete er zusätzlich eine Glocke, denn dann sahen die Seeleute das Licht kaum. Heute schalten Computer die Lampen ein. Die Türme stehen aber noch, und in manchen kann man sogar übernachten.',
 ['Warum läutete der Wärter bei Nebel eine Glocke?', 'Das Licht war kaum zu sehen.', 'Es war Zeit für das Essen.', 'Die Lampe war kaputt.'],
 ['Was hat sich bis heute verändert?', 'Computer schalten die Lampen ein.', 'Alle Türme wurden abgerissen.', 'Es gibt mehr Wärter.'],
 ['Welche Antwort ist vollständig und begründet: Braucht man heute noch Leuchtturmwärter?', 'Nein, man braucht sie kaum noch, weil Computer die Lampen einschalten.', 'Nein, weil Computer.', 'Der Wärter stieg jeden Abend hinauf.']],
['Emils Plan', 'Emil wollte seiner Schwester zum Geburtstag ein Vogelhaus bauen. Er zeichnete einen Plan, sägte die Bretter und merkte dann: Das Dach war zu kurz. Zuerst ärgerte er sich. Dann legte er zwei Rindenstücke über die Lücke. „Das sieht ja aus wie im Wald!“, rief seine Schwester begeistert. Emil verriet ihr erst am Abend, dass das gar nicht geplant war.',
 ['Welches Problem hatte Emil?', 'Das Dach war zu kurz.', 'Die Säge war weg.', 'Der Plan war nass.'],
 ['Wie fühlte sich Emil zuerst?', 'verärgert', 'gelangweilt', 'ängstlich'],
 ['Welche Antwort ist vollständig und passt: Wie löste Emil sein Problem?', 'Emil löste es, indem er zwei Rindenstücke über die Lücke legte.', 'Mit Rinde.', 'Seine Schwester war begeistert.']],
['Warum Zugvögel reisen', 'Viele Vögel fliegen im Herbst in den Süden. Oft hört man, sie täten das wegen der Kälte. Das stimmt nur zum Teil, denn Federn halten sehr warm. Wichtiger ist das Futter: Im Winter gibt es bei uns kaum Insekten. Meisen bleiben trotzdem hier, weil sie auch Körner fressen. Schwalben dagegen brauchen Insekten und müssen deshalb fort.',
 ['Was ist der wichtigere Grund für die Reise?', 'Es fehlt an Futter.', 'Die Federn frieren ein.', 'Die Tage sind zu lang.'],
 ['Was fressen Meisen im Winter?', 'Körner', 'nur Insekten', 'gar nichts'],
 ['Welche Antwort ist vollständig und begründet: Warum müssen Schwalben fortfliegen?', 'Schwalben müssen fort, weil sie Insekten brauchen und es im Winter kaum welche gibt.', 'Weil Insekten.', 'Meisen fressen auch Körner.']],
['Die Bücherkiste', 'Am Spielplatz steht seit Mai eine bunte Kiste mit Büchern. Jeder darf eines mitnehmen, wenn er dafür ein anderes hineinlegt. Anfangs war die Kiste nach einer Woche leer. Da schrieb Nura ein Schild: „Nimm eins, gib eins.“ Seitdem ist die Kiste fast immer voll. Letzte Woche fand Nura darin sogar ein Buch, das sie sich lange gewünscht hatte.',
 ['Welche Regel gilt an der Kiste?', 'Wer eines nimmt, legt eines hinein.', 'Jeder darf nur schauen.', 'Bücher kosten einen Euro.'],
 ['Was änderte sich durch das Schild?', 'Die Kiste blieb fast immer voll.', 'Die Kiste wurde abgebaut.', 'Niemand kam mehr.'],
 ['Welche Antwort ist vollständig und passt: Warum schrieb Nura das Schild?', 'Nura schrieb es, weil die Kiste nach einer Woche leer war.', 'Weil leer.', 'Nura fand ein Buch.']],
['Der Regenwurm', 'Regenwürmer haben keine Augen, trotzdem spüren sie Licht mit ihrer Haut. Sie graben Gänge durch die Erde. Durch diese Gänge gelangt Luft in den Boden, und das Regenwasser kann besser ablaufen. Außerdem ziehen die Würmer Blätter nach unten und verwandeln sie in guten Dünger. Gärtner freuen sich deshalb über jeden Regenwurm.',
 ['Womit spürt der Regenwurm Licht?', 'mit der Haut', 'mit den Augen', 'mit den Ohren'],
 ['Was gelangt durch die Gänge in den Boden?', 'Luft', 'Steine', 'Schnee'],
 ['Welche Antwort ist vollständig und begründet: Warum freuen sich Gärtner über Regenwürmer?', 'Gärtner freuen sich, weil Regenwürmer den Boden lockern und Dünger herstellen.', 'Wegen Dünger.', 'Regenwürmer haben keine Augen.']]
],[
['Die stille Heldin', 'Als der Bus im Schneetreiben stehen blieb, wurde es laut. Einige schimpften, andere tippten nervös auf ihren Telefonen. Nur Frau Demir in der letzten Reihe sagte nichts. Sie öffnete ihre Tasche, holte eine Thermoskanne heraus und reichte dem frierenden Jungen vor ihr einen Becher Tee. Bald wanderte der Becher von Platz zu Platz. Jemand verteilte Kekse, jemand anderes begann zu summen. Als der Schneepflug endlich kam, stiegen manche fast ein wenig ungern aus.',
 ['Was löste die Veränderung im Bus aus?', 'Frau Demir teilte ihren Tee.', 'Der Schneepflug kam.', 'Der Fahrer schimpfte.'],
 ['Was bedeutet „fast ein wenig ungern“ hier?', 'Es war gemütlich geworden.', 'Sie hatten Angst vor dem Schnee.', 'Sie wollten Geld zurück.'],
 ['Welche Antwort ist am besten begründet: Warum passt die Überschrift?', 'Sie passt, weil Frau Demir ohne viele Worte allen geholfen hat.', 'Sie passt, weil es im Bus sehr laut war.', 'Weil sie still ist.']],
['Eis, das Felsen sprengt', 'Wasser hat eine besondere Eigenschaft: Wenn es gefriert, dehnt es sich aus. Fast alle anderen Stoffe werden beim Abkühlen kleiner. Dringt Regenwasser in den Riss eines Felsens und gefriert dort, drückt das Eis den Riss auseinander. Taut es, sickert das Wasser tiefer hinein. Wiederholt sich das viele Winter lang, bricht schließlich sogar harter Stein. Deshalb soll man auch keine volle Glasflasche ins Gefrierfach legen.',
 ['Was geschieht mit Wasser beim Gefrieren?', 'Es dehnt sich aus.', 'Es wird kleiner.', 'Es verdunstet.'],
 ['Warum reicht ein einziger Winter meist nicht?', 'Der Riss wächst nur nach und nach.', 'Der Fels ist zu warm.', 'Es regnet zu wenig.'],
 ['Welche Antwort ist vollständig und begründet: Warum kann eine volle Glasflasche im Gefrierfach platzen?', 'Sie kann platzen, weil sich das Wasser beim Gefrieren ausdehnt und gegen das Glas drückt.', 'Weil es im Gefrierfach kalt ist und Glas durchsichtig ist.', 'Wegen dem Eis.']],
['Der Rat der Tiere', 'Der See wurde von Jahr zu Jahr kleiner. „Der Biber ist schuld“, behauptete der Fuchs, „sein Damm hält das Wasser auf!“ Der Reiher widersprach nicht, obwohl er es besser wusste: Hinter dem Damm lag ein neuer Teich voller Fische, und dort hatte er täglich gefrühstückt. Erst als der Biber fortgehen sollte, räusperte sich der Reiher. „Der Bach selbst führt weniger Wasser“, sagte er leise. „Ich hätte das früher sagen müssen.“',
 ['Wen beschuldigt der Fuchs?', 'den Biber', 'den Reiher', 'den Bach'],
 ['Warum schwieg der Reiher wohl zuerst?', 'Er wollte seinen guten Fischplatz nicht verraten.', 'Er konnte nicht sprechen.', 'Er war nicht dabei.'],
 ['Welche Antwort ist vollständig und begründet: Wie fühlt sich der Reiher am Ende?', 'Er hat wohl ein schlechtes Gewissen, denn er sagt, er hätte früher sprechen müssen.', 'Er ist stolz, denn er hat viele Fische.', 'Schlecht, weil früher.']],
['Schrift aus Punkten', 'Louis Braille verlor als kleines Kind sein Augenlicht. In der Schule gab es für ihn nur wenige, riesige Bücher mit erhabenen Buchstaben, die man mühsam ertasten musste. Louis hörte von einer Punkteschrift, mit der Soldaten im Dunkeln Nachrichten lesen sollten. Sie war kompliziert, doch die Idee ließ ihn nicht los. Er vereinfachte sie auf höchstens sechs Punkte pro Zeichen, sodass jedes unter eine Fingerkuppe passt. Noch heute lesen blinde Menschen auf der ganzen Welt mit dieser Schrift.',
 ['Woher kam die Idee mit den Punkten?', 'aus einer Schrift für Soldaten', 'aus einem Märchen', 'von einem Uhrmacher'],
 ['Was war der Vorteil von Brailles Schrift?', 'Ein Zeichen passt unter eine Fingerkuppe.', 'Die Bücher wurden riesig.', 'Man konnte sie hören.'],
 ['Welche Antwort ist vollständig und passt: Was hat Braille an der Punkteschrift verändert?', 'Er hat sie vereinfacht und auf höchstens sechs Punkte pro Zeichen begrenzt.', 'Sechs Punkte.', 'Er verlor als Kind sein Augenlicht.']],
['Der Apfel vom Nachbarn', 'Ein Ast des Apfelbaums ragte über den Zaun in Karims Garten. „Was bei uns hängt, gehört uns“, meinte sein kleiner Bruder und streckte schon die Hand aus. Karim hielt ihn zurück und klingelte beim Nachbarn. Herr Vogl runzelte erst die Stirn, dann lachte er. „Du bist der Erste, der fragt“, sagte er. „Die anderen haben immer nur gewartet, bis ich weg war.“ Am Abend stand ein ganzer Korb Äpfel vor der Tür.',
 ['Was wollte der kleine Bruder tun?', 'einen Apfel pflücken', 'den Ast absägen', 'beim Nachbarn klingeln'],
 ['Was erfährt man über „die anderen“?', 'Sie nahmen heimlich Äpfel.', 'Sie halfen beim Ernten.', 'Sie mochten keine Äpfel.'],
 ['Welche Antwort ist vollständig und begründet: Warum schenkte Herr Vogl ihnen einen Korb Äpfel?', 'Er schenkte ihn wohl, weil er sich über Karims Ehrlichkeit freute.', 'Er hatte einen Korb und einen Apfelbaum.', 'Weil Karim gefragt.']]
]];

/* ---------- 1. Klasse ---------- */
// Wort in Silben | Bild | Anlaut | Endlaut (– = nicht verwenden)
// Kurze Sätze für die 1. Klasse: Satz|richtiges Bild|falsch|falsch
const SAETZE1 = [lines(`
Oma ist da.|👵|🐶|🚗
Opa ist da.|👴|🐟|🌳
Das ist rot.|🍎|🍋|🥒
Das ist gelb.|🍋|🍓|🐸
Das ist ein Ball.|⚽|🚗|🐱
Das ist ein Hut.|🎩|🐶|🍎
Das ist ein Auto.|🚗|🐟|🌹
Das ist ein Hase.|🐰|🐟|🐘
Das ist eine Rose.|🌹|🌳|⚽
Es ist Nacht.|🌙|☀️|🍎`), lines(`
Der Hund ist braun.|🐶|🐸|🐟
Der Frosch ist grün.|🐸|🐷|🐻
Im Wasser ist ein Fisch.|🐟|🐱|🐔
Es regnet heute.|🌧️|☀️|⛄
Die Sonne ist warm.|☀️|🌧️|⛄
Der Mann ist aus Schnee.|⛄|🌳|🐻
Das Haus hat ein Dach.|🏠|🚲|🍌
Die Banane ist krumm.|🍌|🍎|🥕
Ich esse ein Eis.|🍦|🍕|🥕
Das Rad hat zwei Reifen.|🚲|⛵|🐴`), lines(`
Es ist grau und hat einen langen Rüssel.|🐘|🐭|🐺
Es hat vier Reifen und fährt auf der Straße.|🚗|⛵|🚲
Es gibt Milch und frisst Gras.|🐄|🐱|🐔
Es ist orange und der Hase mag es.|🥕|🍌|🍇
Man kann darin Tee trinken.|☕|📕|👟
Man kann es lesen.|📕|⚽|🔑
Damit kann man die Tür aufmachen.|🔑|✏️|🍴
Es fliegt am Himmel und hat Flügel aus Metall.|✈️|🐦|🚗
Es legt Eier und sagt „Gack“.|🐔|🐶|🐴
Man zieht sie an den Fuß.|🧦|🧤|🎩`)].map(l => l.map(x => Array.isArray(x) ? x : x.split('|')));
const BILD = lines(`
O-ma|👵|O|a
O-pa|👴|O|a
Ha-se|🐰|H|e
Na-se|👃|N|e
I-gel|🦔|I|l
Ro-se|🌹|R|e
Au-to|🚗|Au|o
Eis|🍦|Ei|s
Ei|🥚|Ei|–
Haus|🏠|H|s
Maus|🐭|M|s
Hut|🎩|H|t
Bus|🚌|B|s
Ball|⚽|B|l
Fisch|🐟|F|sch
Ap-fel|🍎|A|l
Son-ne|☀️|S|e
Mond|🌙|M|–
Baum|🌳|B|m
Blu-me|🌷|B|e
Lö-we|🦁|L|e
Hund|🐶|H|–
Kat-ze|🐱|K|e
Ba-na-ne|🍌|B|e
To-ma-te|🍅|T|e
A-na-nas|🍍|A|s
Me-lo-ne|🍉|M|e
A-mei-se|🐜|A|e
Ze-bra|🦓|Z|a
Ti-ger|🐯|T|–
Ka-mel|🐫|K|l
Ra-ke-te|🚀|R|e
Te-le-fon|☎️|T|n
Zi-tro-ne|🍋|Z|e
E-le-fant|🐘|E|t
Kro-ko-dil|🐊|K|l
Gi-tar-re|🎸|G|e
Pin-gu-in|🐧|P|n
Frosch|🐸|F|sch
Schne-cke|🐌|Sch|e
Schild-krö-te|🐢|Sch|e
Schmet-ter-ling|🦋|Sch|–
Re-gen-schirm|☂️|R|m`).map(([s, p, an, en]) => ({ w: s.replace(/-/g, ''), sil: s.split('-'), p, an, en }));
const STIMMT = lines(`
Die Maus ist klein.|1
Der Hase kann fliegen.|0
Das Eis ist kalt.|1
Die Sonne ist blau.|0
Ein Auto hat Reifen.|1
Der Fisch lebt im Wasser.|1
Opa ist ein Baby.|0
Die Tomate ist rot.|1
Der Baum kann laufen.|0
Die Banane ist gelb.|1
Ein Hund hat zwei Beine.|0
Im Winter ist es kalt.|1
Der Elefant ist klein.|0
Die Rose ist eine Blume.|1`);

/* ---------- Schriftliches Rechnen ---------- */
// Entbündeln: zeigt die veränderten Ziffern des Minuenden
function entbuendeln(a, b) {
  const m = String(a).split('').map(Number), s = String(b).padStart(m.length, '0').split('').map(Number), ch = m.map(() => false);
  for (let i = m.length - 1; i >= 0; i--) if (m[i] < s[i]) {
    let j = i - 1; while (m[j] === 0) { m[j] = 9; ch[j] = true; j--; }
    m[j]--; ch[j] = true; m[i] += 10; ch[i] = true;
  }
  return m.map((d, i) => ch[i] ? String(d) : '');
}
const uebertraege = (a, b) => { let n = 0, c = 0; while (b > 0 || c) { const x = a % 10 - c, y = b % 10; c = x < y ? 1 : 0; n += c; a = Math.floor(a / 10); b = Math.floor(b / 10); if (!a && !b) break; } return n; };

const num = (a, o = {}) => ({ t: 'num', f: [{ a: String(a), nach: o.nach || '', vor: o.vor || '' }], ...o });
const near = (r, n, ds) => ds.map(d => n + d).filter(x => x >= 0);

const NAMEN = ['Emma', 'Jonas', 'Nura', 'Tom', 'Mia', 'Karim', 'Lea', 'Paul'];
const SACH = [
 r => { const n = ri(r, 3, 9), p = ri(r, 4, 9), N = one(r, NAMEN); return { story: `${N} kauft ${n} Hefte. Jedes Heft kostet ${p} €.`, frage: 'Wie viel kosten alle Hefte zusammen?', re: `${n} · ${p}`, fa: [`${n} + ${p}`, `${n + p} − ${p}`], z: n * p, e: '€', satz: x => `Alle Hefte kosten zusammen ${x} €.`, fs: x => [`${N} kauft ${x} Hefte.`, `Ein Heft kostet ${x} €.`] }; },
 r => { const k = ri(r, 3, 9), g = ri(r, 4, 9), t = k * g; return { story: `${t} Kinder bilden Gruppen. In jeder Gruppe sind ${k} Kinder.`, frage: 'Wie viele Gruppen gibt es?', re: `${t} : ${k}`, fa: [`${t} − ${k}`, `${t} · ${k}`], z: g, e: 'Gruppen', satz: x => `Es gibt ${x} Gruppen.`, fs: x => [`In jeder Gruppe sind ${x} Kinder.`, `Es sind ${x} Kinder.`] }; },
 r => { const a = ri(r, 320, 640), b = ri(r, 120, 290); return { story: `Im Buch sind ${a} Seiten. ${b} Seiten sind schon gelesen.`, frage: 'Wie viele Seiten fehlen noch?', re: `${a} − ${b}`, fa: [`${a} + ${b}`, `${a} · ${b}`], z: a - b, e: 'Seiten', satz: x => `Es fehlen noch ${x} Seiten.`, fs: x => [`Das Buch hat ${x} Seiten.`, `Es sind ${x} Seiten gelesen.`] }; },
 r => { const a = ri(r, 140, 380), b = ri(r, 130, 290); return { story: `Am Samstag besuchen ${a} Gäste den Zirkus, am Sonntag ${b} Gäste.`, frage: 'Wie viele Gäste kommen insgesamt?', re: `${a} + ${b}`, fa: [`${a} − ${b}`, `${a} · ${b}`], z: a + b, e: 'Gäste', satz: x => `Insgesamt kommen ${x} Gäste.`, fs: x => [`Am Sonntag kommen ${x} Gäste.`, `Der Zirkus hat ${x} Tiere.`] }; }
];
const SACH2 = [
 r => { const n = ri(r, 3, 8), p = ri(r, 3, 9), g = n * p <= 45 ? 50 : 100, N = one(r, NAMEN); return { story: `${N} kauft ${n} Karten für je ${p} € und bezahlt mit einem ${g}-€-Schein.`, frage: 'Wie viel Geld gibt es zurück?', s1: `${n} · ${p}`, f1: [`${g} − ${p}`, `${n} + ${p}`], z1: n * p, w1: 'Preis aller Karten', re2: `${g} − ${n * p}`, z: g - n * p, e: '€', satz: x => `${N} bekommt ${x} € zurück.`, fs: x => [`Eine Karte kostet ${x} €.`, `${N} bezahlt ${x} €.`] }; },
 r => { const n = ri(r, 4, 9), p = ri(r, 12, 24), w = ri(r, 11, 35); return { story: `Im Lager stehen ${n} Kisten mit je ${p} Flaschen. ${w} Flaschen werden verkauft.`, frage: 'Wie viele Flaschen bleiben übrig?', s1: `${n} · ${p}`, f1: [`${p} − ${n}`, `${n} + ${p}`], z1: n * p, w1: 'Flaschen am Anfang', re2: `${n * p} − ${w}`, z: n * p - w, e: 'Flaschen', satz: x => `Es bleiben ${x} Flaschen übrig.`, fs: x => [`Es werden ${x} Flaschen verkauft.`, `In jeder Kiste sind ${x} Flaschen.`] }; },
 r => { const k = ri(r, 3, 8), q = ri(r, 12, 30), t = k * q, a = ri(r, 21, t - 21); return { story: `${a} Mädchen und ${t - a} Jungen fahren ins Schullandheim. Sie verteilen sich gleichmäßig auf ${k} Busse.`, frage: 'Wie viele Kinder sitzen in jedem Bus?', s1: `${a} + ${t - a}`, f1: [`${a} : ${k}`, `${a} · ${k}`], z1: t, w1: 'Kinder insgesamt', re2: `${t} : ${k}`, z: q, e: 'Kinder', satz: x => `In jedem Bus sitzen ${x} Kinder.`, fs: x => [`Es fahren ${x} Busse.`, `Insgesamt fahren ${x} Kinder mit.`] }; },
 r => { const s = ri(r, 12, 25), d = 6, z = s * d + ri(r, 20, 90), N = one(r, NAMEN); return { story: `${N} liest ein Buch mit ${z} Seiten. ${N} liest ${d} Tage lang jeden Tag ${s} Seiten.`, frage: 'Wie viele Seiten fehlen dann noch?', s1: `${d} · ${s}`, f1: [`${z} : ${d}`, `${z} − ${s}`], z1: d * s, w1: 'gelesene Seiten', re2: `${z} − ${d * s}`, z: z - d * s, e: 'Seiten', satz: x => `Es fehlen noch ${x} Seiten.`, fs: x => [`${N} hat ${x} Seiten gelesen.`, `Das Buch hat ${x} Seiten.`] }; }
];
const SACH3 = [
 r => { const e = ri(r, 2, 4), k = ri(r, 3, 6), pe = ri(r, 11, 16), pk = ri(r, 5, 9), z1 = e * pe, z2 = k * pk; return { story: `Der Eintritt ins Schwimmbad kostet ${pe} € für Erwachsene und ${pk} € für Kinder. Es kommen ${e} Erwachsene und ${k} Kinder.`, frage: 'Wie viel bezahlen alle zusammen?', s: [[`Wie viel kosten die Karten für die Erwachsenen?`, z1, '€', `${e} · ${pe}`], [`Wie viel kosten die Karten für die Kinder?`, z2, '€', `${k} · ${pk}`], ['Wie viel bezahlen alle zusammen?', z1 + z2, '€', `${z1} + ${z2}`]], satz: x => `Alle zusammen bezahlen ${x} €.`, fs: x => [`Die Kinder bezahlen ${x} €.`, `Es kommen ${x} Personen.`] }; },
 r => { const n = ri(r, 4, 8), v = ri(r, 24, 48), kaputt = ri(r, 1, 9), b = 6, tot = n * v; const übrig = tot - kaputt, z = übrig - übrig % b; const w = tot - z; return { story: `Ein Bauer erntet ${n} Körbe mit je ${v} Äpfeln. ${w} Äpfel sind faul. Die guten Äpfel packt er in Tüten zu je ${b} Stück.`, frage: 'Wie viele Tüten werden voll?', s: [['Wie viele Äpfel hat er geerntet?', tot, 'Äpfel', `${n} · ${v}`], ['Wie viele Äpfel sind gut?', z, 'Äpfel', `${tot} − ${w}`], ['Wie viele Tüten werden voll?', z / b, 'Tüten', `${z} : ${b}`]], satz: x => `Es werden ${x} Tüten voll.`, fs: x => [`In jeder Tüte sind ${x} Äpfel.`, `${x} Äpfel sind faul.`] }; },
 r => { const h = ri(r, 2, 4), v = ri(r, 14, 18), p = ri(r, 9, 17), t = h * v * 2, ges = t + p; return { story: `Familie Berger macht eine Radtour. Am Vormittag und am Nachmittag fährt sie jeweils ${h} Stunden und schafft ${v} km pro Stunde. Nach dem Abendessen fährt sie noch ${p} km.`, frage: 'Wie viele Kilometer fährt sie an diesem Tag?', s: [['Wie viele Kilometer fährt sie am Vormittag?', h * v, 'km', `${h} · ${v}`], ['Wie viele Kilometer sind es am Vormittag und Nachmittag zusammen?', t, 'km', `2 · ${h * v}`], ['Wie viele Kilometer sind es am ganzen Tag?', ges, 'km', `${t} + ${p}`]], satz: x => `Familie Berger fährt an diesem Tag ${x} km.`, fs: x => [`Familie Berger fährt ${x} Stunden.`, `Am Vormittag fährt sie ${x} km.`] }; }
];

/* ---------- Vorrat: aus diesen Listen kommen die festen Aufgaben, nachschub.js füllt sie auf ---------- */
const LISTE = { rs: RS, blitz: BLITZ, diktat: DIKTAT, gross: GROSS, zeichen: ZEICHEN, satz: SATZ, wort: WORT, form: FORM, silben: SILBEN, lesen: LESEN, sach: [SACH, SACH2, SACH3], lesen2: SAETZE1 };
const POOL = {};
for (const s in LISTE) POOL[s] = l => LISTE[s][l - 1];
POOL.lesen = l => l > 1 ? LESEN[l - 1].concat(LESEN[l - 2]) : LESEN[0];
// Jede Stufe nimmt die Fragen der Nachbarstufe dazu, damit in einer Runde keine doppelt kommt.
for (const id in HSU) { LISTE[id] = HSU[id].f; POOL[id] = l => { const f = HSU[id].f; return l === 1 ? [...f[0], ...f[1]] : l === 2 ? [...f[1], ...f[0], ...f[2]] : [...f[2], ...f[1]]; }; }
// Sachaufgaben als Text: Zahlen | Geschichte | Frage | Rechenschritte | Einheit | Antwortsatz | falsch | falsch
// Zahlen: „n=3..8 p=12..24 t=n*p“. Schritte mit § getrennt, vor dem Schritt steht mit > was er ausrechnet: „Flaschen am Anfang > {n} · {p} § {t} − {w}“. {1} und {2} sind die Ergebnisse der Schritte davor, {x} im Antwortsatz ist das Ergebnis, {N} ein Name.
const rechne = t => { let [a, op, b, op2, c] = t.replace(/\u202f/g, '').split(' '); const f = (x, o, y) => o === '·' ? x * y : o === ':' ? x / y : o === '−' ? x - y : x + y; const z = f(+a, op, +b); return op2 ? f(z, op2, +c) : z; };
function sachtext(z) {
  const [zahlen, story, frage, schritte, e, satz, ...falsch] = z;
  const f = r => {
    const v = { N: one(r, NAMEN) }, ein = t => t.replace(/\{(\w+)\}/g, (_, n) => v[n]);
    for (const t of zahlen.split(' ')) { const [n, w] = t.split('='), b = w.split('..'); v[n] = b.length > 1 ? ri(r, +b[0], +b[1]) : w.split(/(?=[*+-])/).reduce((a, x) => { const y = x.replace(/^[*+-]/, ''), u = y in v ? v[y] : +y; return x[0] === '*' ? a * u : x[0] === '-' ? a - u : a + u; }, 0); }
    const S = schritte.split('§').map((t, i) => { const [w, re] = t.includes('>') ? t.split('>').map(x => ein(x.trim())) : ['', ein(t.trim())]; v[i + 1] = rechne(re); return { w, re, z: v[i + 1] }; }), x = S.at(-1).z;
    const anders = re => { const [a, op, b] = re.split(' '); return ['+', '−', '·'].filter(o => o !== op).slice(0, 2).map(o => `${a} ${o} ${b}`); }, saetze = { satz: y => ein(satz).replace('§x', y), fs: y => falsch.map(t => ein(t).replace('§x', y)) };
    v.x = '§x'; const g = { story: ein(story), frage: ein(frage), z: x, e, ...saetze };
    if (S.length === 1) return { ...g, re: S[0].re, fa: anders(S[0].re) };
    if (S.length === 2) return { ...g, s1: S[0].re, f1: anders(S[0].re), z1: S[0].z, w1: S[0].w, re2: S[1].re };
    return { ...g, s: S.map((y, i) => [i === 2 ? ein(frage) : y.w.split('/')[0].trim(), y.z, i === 2 ? e : y.w.split('/')[1].trim(), y.re]) };
  };
  f.id = story; return f;
}
const ALTER = new Map(); let LIEFERUNG = 0; const merkeVorrat = {};
const wert = x => typeof x === 'string' ? x : typeof x === 'function' ? x.id || String(x) : JSON.stringify(x);
const kurz = t => { let h = 5381; for (const c of t) h = (h * 33 ^ c.codePointAt(0)) >>> 0; return h.toString(36); };
// Eine Lieferung: { bereich: [Stufe 1, Stufe 2, Stufe 3] } als Text, je Zeile eine Aufgabe im selben Aufbau wie oben. Lesetexte: „# Titel“, Text, dann „? Frage | richtig | falsch | falsch“.
function nachschub(o) {
  LIEFERUNG++; for (const k in merkeVorrat) delete merkeVorrat[k];
  for (const s in o) o[s].forEach((t, i) => {
    if (!t.trim()) return;
    const l = s === 'blitz' || s === 'silben' ? t.trim().split(/\s+/) : s === 'diktat' ? t.trim().split('\n').map(x => x.trim()) : s === 'lesen' ? t.trim().split(/^# /m).filter(Boolean).map(x => { const z = x.trim().split('\n').map(y => y.trim()), f = z.filter(y => y[0] === '?').map(y => y.slice(1).split('|').map(w => w.trim())); return [z[0], z.slice(1).filter(y => y[0] !== '?').join(' '), ...f]; }) : s === 'sach' ? lines(t).map(sachtext) : lines(t);
    for (const x of l) { ALTER.set(wert(x), LIEFERUNG); LISTE[s][i].push(x); }
  });
}
// Alle festen Aufgaben eines Bereichs: v Kennung, k Nummer, b Lieferung (0 = von Anfang an dabei). null = der Bereich erfindet seine Aufgaben immer neu.
const vorrat = (s, l) => !POOL[s] ? null : merkeVorrat[s + l] ??= (p => p.map((_, k) => { const w = wert(next(p, k)); return { v: kurz(w), k, b: ALTER.get(w) || 0 }; }))(POOL[s](l));

/* ---------- Generatoren ---------- */
const G = {
 sub(r, l) {
  const [lo, hi, mn] = [[210, 989, 1], [2100, 9800, 2], [20100, 98000, 3]][l - 1]; let a, b;
  do { a = ri(r, lo, hi); if (l === 3 && r() < .5) a = Math.floor(a / 1000) * 1000 + ri(r, 1, 99); b = ri(r, Math.floor(lo / 2), a - Math.floor(lo / 4)); } while (uebertraege(a, b) < mn || (l === 1 && uebertraege(a, b) > 1));
  const w = String(a).length;
  return [{ t: 'col', q: 'Rechne schriftlich. Beginne rechts bei den Einern.', kopf: [String(a), '− ' + b], w, rows: [String(a - b).padStart(w, '0')], merk: entbuendeln(a, b), hint: 'Reicht die Ziffer oben nicht, tausche beim linken Nachbarn ein Bündel um. Die kleinen Zahlen oben zeigen dir, wie es geht.', loes: `${fmt(a)} − ${fmt(b)} = ${fmt(a - b)}` }];
 },
 mul(r, l) {
  const a = l === 1 ? ri(r, 112, 489) : l === 2 ? ri(r, 1203, 8979) : ri(r, 123, 879), b = l === 1 ? ri(r, 2, 5) : l === 2 ? ri(r, 3, 9) : ri(r, 2, 9) * 10 + ri(r, 2, 9);
  if (l < 3) return [{ t: 'col', q: 'Multipliziere schriftlich. Beginne rechts.', kopf: [`${a} · ${b}`], w: String(a * b).length, rows: [String(a * b)], hint: 'Stelle für Stelle: ' + String(a).split('').reverse().map(d => `${b} · ${d} = ${b * d}`).join(', ') + '. Vergiss den Übertrag nicht.', loes: `${fmt(a)} · ${b} = ${fmt(a * b)}` }];
  const z = Math.floor(b / 10) * 10, e = b % 10, w = String(a * b).length;
  return [{ t: 'col', q: 'Multipliziere schriftlich: erst die Zehner, dann die Einer, dann addieren.', kopf: [`${a} · ${b}`], w, rows: [a * z, a * e, a * b].map(String), lab: [`· ${z}`, `· ${e}`, 'Summe'], hint: `Erste Zeile: ${a} · ${z}, also rechts eine Null und dann ${a} · ${z / 10}. Zweite Zeile: ${a} · ${e}. Dann beide Zeilen addieren.`, loes: `${a} · ${b} = ${fmt(a * z)} + ${fmt(a * e)} = ${fmt(a * b)}` }];
 },
 div(r, l) {
  const d = ri(r, l === 1 ? 2 : 3, l === 1 ? 5 : 9), q = l === 1 ? ri(r, 42, 190) : l === 2 ? ri(r, 134, 980) : ri(r, 305, 1890), rest = l === 3 ? ri(r, 1, d - 1) : 0, a = q * d + rest;
  // Schritt für Schritt wie auf dem Papier, am Ende das ganze Ergebnis
  const out = []; let offen = 0, bis = '';
  [...String(a)].forEach((z, i) => {
   const n = offen * 10 + +z, t = Math.floor(n / d); if (!t && !bis) { offen = n; return; }
   out.push({ t: 'num', q: `${bis ? `Hole die ${z} herunter. ` : ''}Wie oft passt die ${d} in ${n}? Und was bleibt übrig?`, big: `${fmt(a)} : ${d} = ${bis}…`, f: [{ a: String(t), nach: 'mal' }, { a: String(n - t * d), vor: 'Rest' }], hint: `${d}er-Reihe: ${[0, 1, 2].map(x => (Math.max(1, t - 1) + x) * d).join(', ')}. Welche Zahl passt gerade noch in ${n}?`, loes: `${t} · ${d} = ${t * d}, es bleiben ${n - t * d}.` });
   bis += t; offen = n - t * d;
  });
  out.push({ t: 'num', q: 'Schreib das ganze Ergebnis auf.', big: `${fmt(a)} : ${d}`, f: [{ a: String(q), vor: '=' }, ...(rest ? [{ a: String(rest), vor: 'Rest' }] : [])], hint: 'Setze die Ziffern aus den Schritten hintereinander: ' + [...String(q)].join(', ') + '.', loes: `Probe: ${fmt(q)} · ${d}${rest ? ` + ${rest}` : ''} = ${fmt(a)}` });
  return out;
 },
 rund(r, l) {
  const [p, N] = one(r, [[[10, 'Zehner'], [100, 'Hunderter']], [[100, 'Hunderter'], [1000, 'Tausender']], [[1000, 'Tausender'], [10000, 'Zehntausender'], [100000, 'Hunderttausender']]][l - 1]);
  const max = [980, 98000, 940000][l - 1]; let n; do n = ri(r, p * 2, max); while (n % p === 0 || n < p * 2);
  const u = Math.floor(n / p) * p, o = u + p, a = n - u >= p / 2 ? o : u, z = Math.floor(n % p / (p / 10));
  return [{ ...pick(r, fmt(a), [u, o, a + p, p > 10 ? Math.round(n / (p / 10)) * (p / 10) : u - p].filter(x => x !== a).map(fmt)), q: `Runde auf ${N}.`, big: fmt(n), linie: [fmt(u), fmt(o), (n - u) / p], hint: `Schau auf die Ziffer rechts neben der Rundungsstelle: Es ist die ${z}. Bei 0 bis 4 rundest du ab, bei 5 bis 9 auf.`, loes: `${fmt(n)} ≈ ${fmt(a)}, denn die nächste Ziffer ist ${z}.` }];
 },
 stell(r, l) {
  const ST = ['E', 'Z', 'H', 'T', 'ZT', 'HT'], NM = ['Einer', 'Zehner', 'Hunderter', 'Tausender', 'Zehntausender', 'Hunderttausender'];
  if (l === 1) { const zs = mix(r, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5), i = ri(r, 1, 4), n = zs.join(''); return [{ ...pick(r, zs[4 - i], zs), q: `Welche Ziffer steht an der ${NM[i]}stelle?`, big: fmt(n), hint: 'Zähle von rechts: Einer, Zehner, Hunderter, Tausender, Zehntausender.', loes: `Bei ${fmt(n)} steht dort die ${zs[4 - i]}.` }]; }
  if (l === 2) { const len = ri(r, 5, 6); let idx = mix(r, [0, 1, 2, 3, 4].slice(0, len - 1)).slice(0, 3).concat(len - 1); const p = mix(r, idx.map(i => [ri(r, 1, 9), i])), n = p.reduce((s, [d, i]) => s + d * 10 ** i, 0); return [{ t: 'num', q: 'Welche Zahl ist das? Achte auf fehlende Stellen.', big: p.map(([d, i]) => `${d} ${ST[i]}`).join(' + '), f: [{ a: String(n) }], hint: 'Zeichne eine Stellentafel: HT, ZT, T, H, Z, E. In leere Felder kommt eine 0.', loes: `Die Zahl heißt ${fmt(n)}.` }]; }
  if (r() < .5) { const i = ri(r, 2, 4), d = ri(r, 11, 39), e = ri(r, 1, 9), n = d * 10 ** i + e; return [{ t: 'num', q: 'Bündele und schreibe die Zahl.', big: `${d} ${ST[i]} + ${e} E`, f: [{ a: String(n) }], hint: `${d} ${NM[i]} sind ${d} mal ${fmt(10 ** i)}.`, loes: `${d} · ${fmt(10 ** i)} + ${e} = ${fmt(n)}` }]; }
  const i = ri(r, 2, 4), n = ri(r, 210000, 780000), d = ri(r, 2, 6), n2 = n + d * 10 ** i; return [{ t: 'num', q: `Welche Zahl ist um ${d} ${NM[i]} größer?`, big: fmt(n), f: [{ a: String(n2) }], hint: `Du musst ${fmt(d * 10 ** i)} dazuzählen.`, loes: `${fmt(n)} + ${fmt(d * 10 ** i)} = ${fmt(n2)}` }];
 },
 zeit(r, l) {
  if (l === 1) { const n = ri(r, 2, 9), [a, b, f] = one(r, [['min', 's', 60], ['h', 'min', 60], ['Tage', 'h', 24], ['Wochen', 'Tage', 7]]); return [{ ...num(n * f, { nach: b }), q: 'Rechne um.', big: `${n} ${a} =`, hint: `1 ${a.replace('Tage', 'Tag').replace('Wochen', 'Woche')} hat ${f} ${b}.`, loes: `${n} · ${f} = ${n * f} ${b}` }]; }
  if (l === 2) { const [a, b] = one(r, [['h', 'min'], ['min', 's']]), x = ri(r, 1, 5), y = ri(r, 5, 55), t = x * 60 + y; return [r() < .5 ? { t: 'num', q: 'Rechne um.', big: `${t} ${b} =`, f: [{ a: String(x), nach: a }, { a: String(y), nach: b }], hint: `60 ${b} sind 1 ${a}. Wie oft passt 60 in ${t}?`, loes: `${t} ${b} = ${x} ${a} ${y} ${b}` } : { ...num(t, { nach: b }), q: 'Rechne um.', big: `${x} ${a} ${y} ${b} =`, hint: `Rechne zuerst ${x} · 60.`, loes: `${x} · 60 + ${y} = ${t} ${b}` }]; }
  const h = ri(r, 8, 17), m = ri(r, 1, 11) * 5, d = ri(r, 1, 3), dm = ri(r, 3, 11) * 5, e = h * 60 + m + d * 60 + dm, z = x => String(x).padStart(2, '0');
  return r() < .5 ? [{ t: 'num', q: `Die Fahrt beginnt um ${h}:${z(m)} Uhr und dauert ${d} h ${dm} min. Wann ist sie zu Ende?`, f: [{ a: String(Math.floor(e / 60)), nach: ':' }, { a: z(e % 60), nach: 'Uhr' }], hint: `Geh in Schritten: erst ${d} h weiter, dann bis zur vollen Stunde, dann den Rest.`, loes: `Sie endet um ${Math.floor(e / 60)}:${z(e % 60)} Uhr.` }]
   : [{ t: 'num', q: `Der Ausflug beginnt um ${h}:${z(m)} Uhr und endet um ${Math.floor(e / 60)}:${z(e % 60)} Uhr. Wie lange dauert er?`, f: [{ a: String(Math.floor((e - h * 60 - m) / 60)), nach: 'h' }, { a: String((e - h * 60 - m) % 60), nach: 'min' }], hint: 'Zähle zuerst die ganzen Stunden, dann die übrigen Minuten.', loes: `Er dauert ${Math.floor((d * 60 + dm) / 60)} h ${(d * 60 + dm) % 60} min.` }];
 },
 einh(r, l) {
  const [g, k, f] = one(r, [['km', 'm', 1000], ['kg', 'g', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['l', 'ml', 1000], ['€', 'ct', 100]]), x = ri(r, 2, 9), y = l === 1 ? 0 : ri(r, 1, f - 1);
  if (l === 3) return [{ t: 'num', q: 'Rechne in die gemischte Schreibweise um.', big: `${fmt(x * f + y)} ${k} =`, f: [{ a: String(x), nach: g }, { a: String(y), nach: k }], hint: `${fmt(f)} ${k} sind 1 ${g}.`, loes: `${fmt(x * f + y)} ${k} = ${x} ${g} ${y} ${k}` }];
  return [{ ...num(x * f + y, { nach: k }), q: 'Rechne um.', big: `${x} ${g}${y ? ` ${y} ${k}` : ''} =`, hint: `1 ${g} hat ${fmt(f)} ${k}.` + (y ? ` Danach die ${y} ${k} dazuzählen.` : ''), loes: `${x} · ${fmt(f)}${y ? ` + ${y}` : ''} = ${fmt(x * f + y)} ${k}` }];
 },
 kopf(r, l) {
  let a = ri(r, 3, 9), b = ri(r, 3, 9), q, z, w, h;
  if (r() < .5) { const f = [1, 10, 100][l - 1]; z = a * b * f; q = `${fmt(a * f)} · ${b}`; w = [(a + 1) * b * f, a * (b + 1) * f, (a - 1) * b * f, z + 2 * f]; h = `Denke an ${a} · ${b === 9 ? 10 : 5} und rechne von dort weiter.` + (f > 1 ? ' Die Nullen hängst du am Ende an.' : ''); }
  else { const f = [1, 10, 100][l - 1]; z = b * f; q = `${fmt(a * b * f)} : ${a}`; w = [(b + 1) * f, (b - 1) * f, (b + 2) * f, a === b ? (b + 3) * f : a * f]; h = `Umkehraufgabe: Was mal ${a} ergibt ${fmt(a * b * f)}?`; }
  return [{ ...pick(r, fmt(z), w.map(fmt)), fire: 1, q: 'Tippe das richtige Ergebnis an!', big: q, hint: h, loes: `${q} = ${fmt(z)}` }];
 },
 sach(r, l, k) {
  if (l === 1) { const s = next(POOL.sach(1), k)(r); return [{ ...pickAll(r, s.re, s.fa), story: s.story, q: s.frage + ' Welche Rechnung passt?', hint: 'Überlege: Wird es mehr, weniger oder wird gerecht verteilt?', loes: `Es passt ${s.re}.` }, { ...num(s.z, { nach: s.e }), story: s.story, q: 'Rechne aus.', big: s.re + ' =', hint: 'Zerlege die Zahlen in Hunderter, Zehner und Einer und rechne in Schritten.', loes: `${s.re} = ${s.z}` }, { ...pickAll(r, s.satz(s.z), s.fs(s.z)), story: s.story, lang: 1, q: s.frage + ' Welcher Antwortsatz passt?', hint: 'Lies noch einmal genau, wonach gefragt wird.', loes: s.satz(s.z) }]; }
  if (l === 2) { const s = next(POOL.sach(2), k)(r); return [{ ...pickAll(r, s.s1, s.f1), story: s.story, q: s.frage + ' Was rechnest du zuerst?', hint: `Zuerst brauchst du: ${s.w1}.`, loes: `Zuerst ${s.s1}: ${s.w1}.` }, { ...num(s.z1), story: s.story, q: `Rechne aus: ${s.w1}.`, big: s.s1 + ' =', hint: 'Zerlege in Zehner und Einer.', loes: `${s.s1} = ${s.z1}` }, { ...num(s.z, { nach: s.e }), story: s.story, q: s.frage, hint: `Rechne jetzt mit ${s.z1} weiter: ${s.re2}.`, loes: `${s.re2} = ${s.z}` }, { ...pickAll(r, s.satz(s.z), s.fs(s.z)), story: s.story, lang: 1, q: 'Welcher Antwortsatz passt zur Frage?', hint: s.frage, loes: s.satz(s.z) }]; }
  const s = next(POOL.sach(3), k)(r); return [...s.s.map(([q, z, e, re]) => ({ ...num(z, { nach: e }), story: s.story, q, hint: `Rechne ${re}.`, loes: `${re} = ${z}` })), { ...pickAll(r, s.satz(s.s[2][1]), s.fs(s.s[2][1])), story: s.story, lang: 1, q: s.frage + ' Welcher Antwortsatz passt?', hint: 'Lies die Frage noch einmal genau.', loes: s.satz(s.s[2][1]) }];
 },
 rs(r, l, k) { const [w, a, b, h] = next(POOL.rs(l), k); return [{ ...pick(r, a, [b]), q: a === '–' || b === '–' ? 'Was gehört in die Lücke? „–“ heißt: nichts.' : 'Was gehört in die Lücke?', big: w.replace('_', '\u2009__\u2009'), hint: h, loes: w.replace('_', a) + '. ' + h }]; },
 blitz(r, l, k) { const w = next(POOL.blitz(l), k); return [{ t: 'blitz', q: 'Merk dir das Wort. Gleich fliegt es davon!', w, ms: [3500, 3000, 2600][l - 1], hint: 'Schau das Wort noch einmal an. Sprich es in Silben mit.', loes: `So schreibt man es: ${w}` }]; },
 diktat(r, l, k) { const w = next(POOL.diktat(l), k); return [{ t: 'blitz', q: 'Merk dir den Satz und schreib ihn auf. Denk an große Anfangsbuchstaben und den Punkt.', w, knopf: 'Satz zeigen', ms: [6000, 7500, 9000][l - 1], hint: 'Schau dir den Satz noch einmal an und verbessere dann.', loes: `So schreibt man es: ${w}` }]; },
 gross(r, l, k) { const s = next(POOL.gross(l), k)[0]; const w = s.split(' '); return [{ t: 'gross', q: 'Tippe alle Wörter an, die großgeschrieben werden.', w, hint: l === 3 ? 'Auch Verben und Adjektive können zu Nomen werden, zum Beispiel nach „beim“, „zum“, „das“ oder „etwas“.' : 'Groß schreibt man den Satzanfang, Namen und alle Nomen. Vor Nomen passt der, die oder das.', loes: s }]; },
 zeichen(r, l, k) { if (l === 3) { const [a, b, c, h] = next(POOL.zeichen(3), k); return [{ ...pick(r, a, [b, c]), lang: 1, q: 'Welcher Satz hat die richtigen Zeichen?', hint: h, loes: a }]; } const [s, h] = next(POOL.zeichen(l), k); return [{ t: 'zeichen', q: 'Setze fehlende Kommas zwischen die Wörter und wähle das Satzzeichen am Ende.', s, hint: h, loes: s }]; },
 satz(r, l, k) { const t = next(POOL.satz(l), k); let m; do m = mix(r, t); while (m.join() === t.join()); return [{ t: 'order', q: 'Baue einen richtigen Satz.', tiles: m, a: t.join(' '), sep: ' ', hint: `Der Satz beginnt mit „${t[0]}“. Das letzte Teil endet mit dem Punkt.`, loes: t.join(' ') }]; },
 wort(r, l, k) { const [w, a, b, c, bsp] = next(POOL.wort(l), k); return [{ ...pick(r, a, [b, c]), lang: 1, q: 'Was bedeutet das Wort?', big: w, hint: `Im Satz: ${bsp}`, loes: `${w}: ${a}` }]; },
 lesen(r, l, k) { const [ti, tx, ...f] = next(POOL.lesen(l), k); return f.map(([q, a, ...w]) => ({ ...pick(r, a, w), lang: 1, titel: ti, story: tx, q, hint: 'Suche die Stelle im Text und lies sie noch einmal langsam.', loes: a })); },
 form(r, l, k) { const [q, a, b, c, h] = next(POOL.form(l), k); return [{ ...pick(r, a, [b, c]), q, hint: h, loes: `${a}. ${h}` }]; },
 silben(r, l, k) { const w = next(POOL.silben(l), k); return [{ t: 'silben', q: 'Trenne das Wort in Silben. Tippe zwischen die Buchstaben.', w, hint: `Klatsche mit: Es sind ${w.split('-').length} Silben.`, loes: w }]; },

 // 1. Klasse
 anlaut(r, l, k) {
  const leicht = 'OHNIRMBFASLKTZEGP'.split('');
  if (l === 3) { const x = next(BILD.filter(b => b.en !== '–'), k); return [{ ...pick(r, x.en, ['a', 'e', 'o', 'l', 's', 'm', 'n', 't'].filter(y => y !== x.en), 3), pic: x.p, q: 'Was hörst du am Ende?', say: `${x.w}. Was hörst du am Ende von ${x.w}?`, wort: x.w, hint: 'Sprich das Wort ganz langsam.', loes: x.w }]; }
  const x = next(BILD.filter(b => l === 2 || b.an.length === 1), k), w = l === 1 ? leicht : ['Au', 'Ei', 'Sch', 'B', 'D', 'P', 'T', 'G', 'K', 'F', 'W', 'M', 'N', 'S', 'Z'];
  const taub = { K: 'G', G: 'K', B: 'P', P: 'B', Z: 'S', S: 'Z', T: 'D', E: 'Ä' };
  return [{ ...pick(r, x.an, w.filter(y => y !== x.an && (l === 2 || y !== taub[x.an])), l === 1 ? 3 : 4), pic: x.p, q: 'Was hörst du am Anfang?', say: `${x.w}. Was hörst du am Anfang von ${x.w}?`, wort: x.w, hint: 'Sprich das Wort ganz langsam.', loes: x.w }];
 },
 klatsch(r, l, k) { const x = next(BILD.filter(b => l === 1 ? b.sil.length < 3 : l === 2 ? b.sil.length > 1 : b.sil.length > 2 || b.sil.length === 1), k); return [{ t: 'pick', opts: ['1', '2', '3', '4'], a: x.sil.length - 1, pic: x.p, silb: 1, q: 'Wie viele Silben klatschst du?', say: `${x.w}. Wie oft klatschst du bei ${x.w}?`, wort: x.w, hint: 'Klatsche mit und zähle.', loes: x.sil.join(' - ') }]; },
 bauen(r, l, k) { const p = l === 1 ? BILD.filter(b => b.sil.length === 2 && b.w.length < 7) : l === 2 ? BILD.filter(b => b.w.length < 5 && b.w.length > 2) : BILD.filter(b => b.w.length > 4 && b.w.length < 7 && !/sch|ß/i.test(b.w)); const x = next(p, k), t = l === 1 ? x.sil : x.w.split(''); let m; do m = mix(r, t); while (m.join('') === t.join('')); return [{ t: 'order', q: 'Baue das Wort.', say: `Baue das Wort ${x.w}.`, wort: x.w, pic: x.p, tiles: m, a: x.w, sep: '', hint: 'Welcher Laut kommt zuerst? Der erste Buchstabe ist groß.', loes: x.w }]; },
 lesen1(r, l, k) {
  if (l === 3) { const [s, a] = next(STIMMT, k); return [{ t: 'pick', opts: ['Ja', 'Nein'], a: a === '1' ? 0 : 1, big: s, q: 'Lies den Satz. Stimmt das?', say: 'Lies den Satz. Stimmt das?', hint: 'Lies Wort für Wort. Zeig mit dem Finger mit.', loes: a === '1' ? 'Ja, das stimmt.' : 'Nein, das stimmt nicht.' }]; }
  const x = next(BILD.filter(b => l === 1 ? b.w.length < 5 : b.w.length > 4 && b.w.length < 9), k), o = mix(r, BILD.filter(b => b !== x && b.an !== x.an)).slice(0, 1).concat(mix(r, BILD.filter(b => b !== x && b.an === x.an)).slice(0, 1), mix(r, BILD.filter(b => b !== x && b.an !== x.an)).slice(1, 3)).slice(0, 3);
  return [{ ...pick(r, x.p, o.map(b => b.p)), bild: 1, big: x.w, q: 'Lies das Wort. Welches Bild passt?', say: 'Lies das Wort. Welches Bild passt?', hint: 'Lies in Silben: ' + x.sil.join(' - '), loes: x.w }];
 },
 abc(r, l, k) {
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', x = next((l === 1 ? 'AEIMORSTLNUFH' : l === 2 ? 'BDPQGWJKZVYEAM' : 'BCDEFGHIJKLMNOPQRSTUVWXY').split(''), k), nah = { B: 'dph', D: 'bpq', P: 'qbd', Q: 'pgd', G: 'qjd', W: 'vmn', M: 'nwu', J: 'igt', V: 'wuy', Y: 'vgx', K: 'hxt', Z: 'sxn', E: 'aoc', A: 'eod' }[x];
  if (l === 3) { const n = A[A.indexOf(x) + 1]; return [{ ...pick(r, n, A.split('').filter(y => y !== n && y !== x && Math.abs(A.indexOf(y) - A.indexOf(n)) < 5), 3), big: `${x}  __`, q: 'Welcher Buchstabe kommt im ABC danach?', hint: 'Sag das ABC leise auf.', loes: `${x} ${n}` }]; }
  const gern = r() < .5 && l === 1, wahl = l === 2 ? nah.split('') : 'aeimorstlnufh'.split('').filter(y => y !== x.toLowerCase() && !(x === 'I' && y === 'l') && !(x === 'L' && y === 'i'));
  return gern ? [{ ...pick(r, x, wahl.map(y => y.toUpperCase()), 3), big: x.toLowerCase(), q: 'Welcher große Buchstabe gehört dazu?', hint: 'Große und kleine Buchstaben sind Paare.', loes: `${x} ${x.toLowerCase()}` }] : [{ ...pick(r, x.toLowerCase(), wahl, 3), big: x, q: 'Welcher kleine Buchstabe gehört dazu?', hint: 'Große und kleine Buchstaben sind Paare.', loes: `${x} ${x.toLowerCase()}` }];
 },
 fehlt(r, l, k) {
  const vok = /[aeiou]/, p = BILD.filter(b => l === 1 ? b.an.length === 1 && b.w.length < 7 : l === 2 ? b.w.length < 6 && !/ei|au|eu|ie|äu|aa|ee|oo/i.test(b.w) && vok.test(b.w.slice(1)) : b.w.length > 4 && b.w.length < 9 && !/ei|au|eu|ie|äu|aa|ee|oo/i.test(b.w) && vok.test(b.w.slice(1))), x = next(p, k), i = l === 1 ? 0 : x.w.slice(1).search(vok) + 1, a = x.w[i];
  const taub = { K: 'G', G: 'K', B: 'P', P: 'B', Z: 'S', S: 'Z', T: 'D', D: 'T', F: 'V', V: 'F' };
  return [{ ...pick(r, a, (l === 1 ? 'OHNMRBFSLKTPG' : 'aeiou').split('').filter(y => y !== a && y !== taub[a]), l === 1 ? 3 : 4), pic: x.p, big: x.w.slice(0, i) + '_' + x.w.slice(i + 1), q: 'Welcher Buchstabe fehlt?', say: `${x.w}. Welcher Buchstabe fehlt bei ${x.w}?`, wort: x.w, hint: 'Sprich das Wort ganz langsam.', loes: x.w }];
 },
 lesen2(r, l, k) { const [s, a, b, c] = next(POOL.lesen2(l), k); return [{ ...pick(r, a, [b, c]), bild: 1, big: s, q: 'Lies den Satz. Welches Bild passt?', say: 'Lies den Satz. Welches Bild passt?', hint: 'Lies Wort für Wort. Zeig mit dem Finger mit.', loes: s }]; },
 menge(r, l) { const n = l === 1 ? ri(r, 3, 10) : l === 2 ? ri(r, 8, 20) : ri(r, 11, 20); return [{ ...pick(r, n, near(r, n, [-2, -1, 1, 2])), punkte: n, q: 'Wie viele Bälle sind es?', hint: 'Eine halbe Reihe hat 5 Bälle. Eine ganze Reihe hat 10.', loes: `Es sind ${n}.` }]; },
 plus(r, l) { let a, b; if (l === 1) { a = ri(r, 1, 8); b = ri(r, 1, 10 - a); } else if (l === 2) { a = ri(r, 11, 17); b = ri(r, 1, 20 - a); } else { a = ri(r, 4, 9); b = ri(r, 11 - a, 9); } const z = a + b; return [{ ...pick(r, z, near(r, z, [-2, -1, 1, 2])), fire: 1, big: `${a} + ${b}`, q: 'Tippe das richtige Ergebnis an!', say: `Wie viel ist ${a} plus ${b}?`, bilder: [a, b], hint: l === 3 ? `Erst bis zur 10: ${a} + ${10 - a}, dann noch ${b - (10 - a)}.` : 'Zähle die Bälle zusammen.', loes: `${a} + ${b} = ${z}` }]; },
 minus(r, l) { let a, b; if (l === 1) { a = ri(r, 3, 10); b = ri(r, 1, a - 1); } else if (l === 2) { a = ri(r, 12, 19); b = ri(r, 1, a - 10); } else { a = ri(r, 11, 18); b = ri(r, a - 9, 9); } const z = a - b; return [{ ...pick(r, z, near(r, z, [-2, -1, 1, 2])), fire: 1, big: `${a} − ${b}`, q: 'Tippe das richtige Ergebnis an!', say: `Wie viel ist ${a} minus ${b}?`, bilder: [a, -b], hint: l === 3 ? `Erst bis zur 10: ${a} − ${a - 10}, dann noch ${b - (a - 10)} weg.` : 'Die durchgestrichenen Bälle gehen weg.', loes: `${a} − ${b} = ${z}` }]; },
 haus(r, l) { const n = l === 1 ? ri(r, 4, 7) : l === 2 ? 10 : ri(r, 11, 20), a = l === 3 ? ri(r, Math.max(1, n - 10), 10) : ri(r, 1, n - 1); return [{ t: 'num', q: 'Welche Zahl fehlt im Zahlenhaus?', say: `Im Dach steht ${n}. Unten steht ${a}. Welche Zahl fehlt?`, haus: [n, a], f: [{ a: String(n - a) }], hint: `Zähle von ${a} weiter bis ${n}.`, loes: `${a} + ${n - a} = ${n}` }]; },
 reihe(r, l) { const max = l === 1 ? 10 : 20; if (r() < .5) { const s = l === 3 ? 2 : 1, a = ri(r, 0, max - 4 * s), i = ri(r, 1, 3), z = [0, 1, 2, 3, 4].map(x => a + x * s); return [{ t: 'num', q: 'Welche Zahl fehlt?', big: z.map((x, j) => j === i ? '__' : x).join('  '), f: [{ a: String(z[i]) }], hint: s === 2 ? 'Hier wird immer 2 weitergezählt.' : 'Zähle laut mit.', loes: z.join('  ') }]; } let a = ri(r, 0, max), b; do b = ri(r, 0, max); while (r() > .1 && b === a); return [{ t: 'pick', opts: ['<', '=', '>'], a: a < b ? 0 : a === b ? 1 : 2, q: 'Welches Zeichen passt?', big: `${a}  ▢  ${b}`, say: `${a} und ${b}. Was ist größer?`, hint: 'Das Krokodil frisst immer die größere Zahl.', loes: `${a} ${a < b ? '<' : a === b ? '=' : '>'} ${b}` }]; },
 gesch(r, l) {
  const max = l === 1 ? 10 : 20, a = ri(r, 3, max - 3), b = ri(r, 2, Math.max(2, Math.min(a - 1, max - a, l === 1 ? 4 : 8)));
  const [s, z, re] = one(r, [[`Im Tor liegen ${a} Bälle. ${b} rollen weg. Wie viele sind noch da?`, a - b, `${a} − ${b}`], [`Das Team hat ${a} Tore. Dann schießt es noch ${b} dazu. Wie viele sind es jetzt?`, a + b, `${a} + ${b}`], [`Du hast ${a} Bälle. Du verschenkst ${b}. Wie viele hast du noch?`, a - b, `${a} − ${b}`], [`${a} Kinder spielen Fußball. ${b} Kinder kommen dazu. Wie viele spielen jetzt?`, a + b, `${a} + ${b}`]]);
  return [{ t: 'num', q: s, say: s, bilder: [a, re.includes('−') ? -b : b], f: [{ a: String(z) }], hint: re.includes('−') ? 'Es werden weniger.' : 'Es werden mehr.', loes: `${re} = ${z}` }];
 }
};

for (const id in HSU) G[id] = (r, l, k) => { const [q, a, b, c, h, tipp] = next(POOL[id](l), k); return [{ ...pick(r, a, [b, c]), lang: 1, q, hint: tipp || 'Lies die Frage noch einmal genau. Was weißt du sicher?', loes: `${a}. ${h}` }]; };

// Bereiche: Name | Fach | Spielname
const B = {};
for (const [id, n, f, sp] of lines(`
sub|Schriftliche Subtraktion|m|Regal leer räumen
mul|Schriftliche Multiplikation|m|Kissen stapeln
div|Schriftliche Division|m|Gerecht verteilen
rund|Runden|m|Rauf oder runter
stell|Stellenwerte|m|Zahlen-Schließfach
zeit|Zeit|m|Uhrwerk
einh|Einheiten|m|Messen und Wiegen
kopf|Kopfrechnen|m|Kuschel-Rechnen
sach|Sachaufgaben|m|Knobel-Geschichten
rs|Rechtschreibung|d|Lücken-Detektiv
blitz|Wörter aus dem Gedächtnis|d|Blitzwörter
diktat|Sätze aus dem Gedächtnis|d|Schleichdiktat
gross|Groß- und Kleinschreibung|d|Riesen und Zwerge
zeichen|Satzzeichen|d|Punkt, Komma, Strich
satz|Satzbau|d|Satz-Bausteine
wort|Wortschatz|d|Wörterschatz
lesen|Lesen und Antworten|d|Lese-Lichtung
form|Zeitformen und Wortarten|d|Verwandlungskünstler
silben|Silbentrennung|d|Silbensäge
anlaut|Laute hören|b|Buchstaben
abc|Große und kleine Buchstaben|b|Buchstaben
fehlt|Fehlende Buchstaben|b|Buchstaben
klatsch|Silben klatschen|l|Lesen
bauen|Wörter bauen|l|Lesen
lesen1|Wörter lesen|l|Lesen
lesen2|Sätze lesen|l|Lesen
menge|Mengen erkennen|m|Bälle zählen
plus|Plusaufgaben|m|Elfmeter Plus
minus|Minusaufgaben|m|Elfmeter Minus
haus|Zahlen zerlegen|m|Zahlenhaus
reihe|Zahlenreihe und Vergleich|m|Trikotnummern
gesch|Rechengeschichten|m|Spielgeschichten`)) B[id] = { n, f, sp };

for (const id in HSU) B[id] = { n: HSU[id].n, f: 'h', sp: HSU[id].n };
// Fragen aus Übungsproben (probe.js). Sie kommen nur über das Fehlertraining in eine Runde, nie von selbst.
B.pm = { n: 'Aufgaben aus Proben', f: 'm', sp: 'Aufgaben aus Proben', nur: 1 }; B.pd = { n: 'Aufgaben aus Proben', f: 'd', sp: 'Aufgaben aus Proben', nur: 1 };

// Startwerte je Kind stehen in kinder.js als "Bereich:Gewicht:Stufe". Höheres Gewicht = kommt öfter dran.
const start = s => Object.fromEntries(s.split(' ').map(x => { const [i, g, l] = x.split(':'); return [i, { g: +g, l: +l }]; }));
const PLAN = {};
for (const k of (typeof KINDER === 'undefined' ? [] : KINDER)) {
 PLAN[k.id] = { ...k, s: start(k.start) };
 if (k.klasse === 4) { for (const id in HSU) PLAN[k.id].s[id] = { g: 1, l: k.hsuStufe || 1 }; PLAN[k.id].s.pm = PLAN[k.id].s.pd = { g: 0, l: 1 }; }
}

const api = { HSU, G, rng, nachschub, vorrat, gen: it => G[it.s](rng(it.seed), it.l, (it.v && vorrat(it.s, it.l)?.find(x => x.v === it.v)?.k) ?? it.k, it.seed), B, PLAN, fmt, bank: { RS, BLITZ, DIKTAT, GROSS, ZEICHEN, SATZ, WORT, FORM, SILBEN, LESEN, BILD } };
if (typeof module !== 'undefined') module.exports = api; else root.Inhalt = api;
})(this);
