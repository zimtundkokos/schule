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
B_ume|äu|eu|Suche ein verwandtes Wort: der Baum.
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

// HSU: Frage|richtig|falsch|falsch|Erklärung, je Stufe eine Liste. Solange alle leer sind, bleibt das Fach in der App ausgeblendet.
const HSU = [[], [], []];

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
„Kommst du mit?“, fragt Ben.|„Kommst du mit“?, fragt Ben.|„Kommst du mit“ fragt Ben?|Das Fragezeichen gehört in die Rede, danach folgt ein Komma.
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
['Pfannkuchen zu zweit', 'Ben und Opa backen Pfannkuchen. Ben rührt Mehl, Milch und Eier zusammen. Der erste Pfannkuchen bleibt in der Pfanne kleben, denn Opa hat das Öl vergessen. Beim zweiten klappt es. Den ersten bekommt der Hund.',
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

const NAMEN = ['Emma', 'Jonas', 'Nura', 'Ben', 'Mia', 'Karim', 'Lea', 'Paul'];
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
  if (l === 1) { const s = next(SACH, k)(r); return [{ ...pickAll(r, s.re, s.fa), story: s.story, q: s.frage + ' Welche Rechnung passt?', hint: 'Überlege: Wird es mehr, weniger oder wird gerecht verteilt?', loes: `Es passt ${s.re}.` }, { ...num(s.z, { nach: s.e }), story: s.story, q: 'Rechne aus.', big: s.re + ' =', hint: 'Zerlege die Zahlen in Hunderter, Zehner und Einer und rechne in Schritten.', loes: `${s.re} = ${s.z}` }, { ...pickAll(r, s.satz(s.z), s.fs(s.z)), story: s.story, lang: 1, q: s.frage + ' Welcher Antwortsatz passt?', hint: 'Lies noch einmal genau, wonach gefragt wird.', loes: s.satz(s.z) }]; }
  if (l === 2) { const s = next(SACH2, k)(r); return [{ ...pickAll(r, s.s1, s.f1), story: s.story, q: s.frage + ' Was rechnest du zuerst?', hint: `Zuerst brauchst du: ${s.w1}.`, loes: `Zuerst ${s.s1}: ${s.w1}.` }, { ...num(s.z1), story: s.story, q: `Rechne aus: ${s.w1}.`, big: s.s1 + ' =', hint: 'Zerlege in Zehner und Einer.', loes: `${s.s1} = ${s.z1}` }, { ...num(s.z, { nach: s.e }), story: s.story, q: s.frage, hint: `Rechne jetzt mit ${s.z1} weiter: ${s.re2}.`, loes: `${s.re2} = ${s.z}` }, { ...pickAll(r, s.satz(s.z), s.fs(s.z)), story: s.story, lang: 1, q: 'Welcher Antwortsatz passt zur Frage?', hint: s.frage, loes: s.satz(s.z) }]; }
  const s = next(SACH3, k)(r); return [...s.s.map(([q, z, e, re]) => ({ ...num(z, { nach: e }), story: s.story, q, hint: `Rechne ${re}.`, loes: `${re} = ${z}` })), { ...pickAll(r, s.satz(s.s[2][1]), s.fs(s.s[2][1])), story: s.story, lang: 1, q: s.frage + ' Welcher Antwortsatz passt?', hint: 'Lies die Frage noch einmal genau.', loes: s.satz(s.s[2][1]) }];
 },
 rs(r, l, k) { const [w, a, b, h] = next(RS[l - 1], k); return [{ ...pick(r, a, [b]), q: a === '–' || b === '–' ? 'Was gehört in die Lücke? „–“ heißt: nichts.' : 'Was gehört in die Lücke?', big: w.replace('_', '\u2009__\u2009'), hint: h, loes: w.replace('_', a) + '. ' + h }]; },
 blitz(r, l, k) { const w = next(BLITZ[l - 1], k); return [{ t: 'blitz', q: 'Merk dir das Wort. Gleich fliegt es davon!', w, ms: [3500, 3000, 2600][l - 1], hint: 'Schau das Wort noch einmal an. Sprich es in Silben mit.', loes: `So schreibt man es: ${w}` }]; },
 diktat(r, l, k) { const w = next(DIKTAT[l - 1], k); return [{ t: 'blitz', q: 'Merk dir den Satz und schreib ihn auf. Denk an große Anfangsbuchstaben und den Punkt.', w, knopf: 'Satz zeigen', ms: [6000, 7500, 9000][l - 1], hint: 'Schau dir den Satz noch einmal an und verbessere dann.', loes: `So schreibt man es: ${w}` }]; },
 gross(r, l, k) { const s = next(GROSS[l - 1], k)[0]; const w = s.split(' '); return [{ t: 'gross', q: 'Tippe alle Wörter an, die großgeschrieben werden.', w, hint: l === 3 ? 'Auch Verben und Adjektive können zu Nomen werden, zum Beispiel nach „beim“, „zum“, „das“ oder „etwas“.' : 'Groß schreibt man den Satzanfang, Namen und alle Nomen. Vor Nomen passt der, die oder das.', loes: s }]; },
 zeichen(r, l, k) { if (l === 3) { const [a, b, c, h] = next(ZEICHEN[2], k); return [{ ...pick(r, a, [b, c]), lang: 1, q: 'Welcher Satz hat die richtigen Zeichen?', hint: h, loes: a }]; } const [s, h] = next(ZEICHEN[l - 1], k); return [{ t: 'zeichen', q: 'Setze fehlende Kommas zwischen die Wörter und wähle das Satzzeichen am Ende.', s, hint: h, loes: s }]; },
 satz(r, l, k) { const t = next(SATZ[l - 1], k); let m; do m = mix(r, t); while (m.join() === t.join()); return [{ t: 'order', q: 'Baue einen richtigen Satz.', tiles: m, a: t.join(' '), sep: ' ', hint: `Der Satz beginnt mit „${t[0]}“. Das letzte Teil endet mit dem Punkt.`, loes: t.join(' ') }]; },
 wort(r, l, k) { const [w, a, b, c, bsp] = next(WORT[l - 1], k); return [{ ...pick(r, a, [b, c]), lang: 1, q: 'Was bedeutet das Wort?', big: w, hint: `Im Satz: ${bsp}`, loes: `${w}: ${a}` }]; },
 lesen(r, l, k) { const pool = l > 1 ? LESEN[l - 1].concat(LESEN[l - 2]) : LESEN[0], [ti, tx, ...f] = next(pool, k); return f.map(([q, a, ...w]) => ({ ...pick(r, a, w), lang: 1, titel: ti, story: tx, q, hint: 'Suche die Stelle im Text und lies sie noch einmal langsam.', loes: a })); },
 form(r, l, k) { const [q, a, b, c, h] = next(FORM[l - 1], k); return [{ ...pick(r, a, [b, c]), q, hint: h, loes: `${a}. ${h}` }]; },
 hsu(r, l, k) { const voll = [HSU[l - 1], HSU[0], HSU[1], HSU[2]].find(x => x.length), [q, a, b, c, h] = next(voll, k); return [{ ...pick(r, a, [b, c]), lang: 1, q, hint: 'Lies die Frage noch einmal genau. Was weißt du sicher?', loes: `${a}. ${h}` }]; },
 silben(r, l, k) { const w = next(SILBEN[l - 1], k); return [{ t: 'silben', q: 'Trenne das Wort in Silben. Tippe zwischen die Buchstaben.', w, hint: `Klatsche mit: Es sind ${w.split('-').length} Silben.`, loes: w }]; },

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
 lesen2(r, l, k) { const [s, a, b, c] = next(SAETZE1[l - 1], k); return [{ ...pick(r, a, [b, c]), bild: 1, big: s, q: 'Lies den Satz. Welches Bild passt?', say: 'Lies den Satz. Welches Bild passt?', hint: 'Lies Wort für Wort. Zeig mit dem Finger mit.', loes: s }]; },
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
hsu|Heimat- und Sachunterricht|h|Forscherpfad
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

// Startwerte je Kind stehen in kinder.js als "Bereich:Gewicht:Stufe". Höheres Gewicht = kommt öfter dran.
const start = s => Object.fromEntries(s.split(' ').map(x => { const [i, g, l] = x.split(':'); return [i, { g: +g, l: +l }]; }));
const PLAN = {};
for (const k of (typeof KINDER === 'undefined' ? [] : KINDER)) {
 PLAN[k.id] = { ...k, s: start(k.start) };
 if (k.klasse === 4 && HSU.some(x => x.length)) PLAN[k.id].s.hsu = { g: 2, l: k.hsuStufe || 1 };
}

const api = { gen: it => G[it.s](rng(it.seed), it.l, it.k), B, PLAN, fmt, bank: { RS, BLITZ, DIKTAT, GROSS, ZEICHEN, SATZ, WORT, FORM, SILBEN, LESEN, BILD } };
if (typeof module !== 'undefined') module.exports = api; else root.Inhalt = api;
})(this);
