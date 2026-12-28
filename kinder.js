// Profile ohne echte Namen, weil dieser Code öffentlich lesbar ist. Die Namen trägt man in der App unter „Verwaltung“ ein.
// id nie ändern, darunter liegt der gespeicherte Fortschritt.
const KINDER = [
 { id: 'kind1', name: 'Kind 1', klasse: 4, thema: 'kuschel', konto: 'team', tier: 'fuchs', n: 10, auf: 4, versatz: 0, hsuStufe: 2, probe: 'g',
   start: 'sub:2:2 mul:3:2 div:1:2 rund:3:2 stell:3:2 zeit:3:2 einh:1:2 kopf:1:2 sach:3:2 rs:3:2 blitz:2:2 diktat:2.5:2 gross:3:2 zeichen:3:2 satz:1:2 wort:2:2 lesen:3:2 form:1:2 silben:.6:2' },
 { id: 'kind2', name: 'Kind 2', klasse: 4, thema: 'kuschel', konto: 'team', tier: 'eule', n: 10, auf: 5, versatz: 5, hsuStufe: 1, probe: 'r', immer: ['rs', 'blitz', 'diktat', 'gross'],
   start: 'sub:4:1 mul:3:1 div:2:1 rund:1:1 stell:1:1 zeit:1.5:1 einh:1:1 kopf:2:1 sach:3:1 rs:5:1 blitz:4:1 diktat:4:1 gross:3.5:1 zeichen:2:1 satz:3:1 wort:1:1 lesen:3:1 form:1:1 silben:2:1' },
 { id: 'kind3', name: 'Kind 3', klasse: 1, thema: 'fussball', konto: 'solo', sterne: true, tier: 'baer', n: 8, auf: 5, versatz: 0,
   start: 'anlaut:2:1 abc:2:1 fehlt:2:1 klatsch:2:1 bauen:2:1 lesen1:2:1 lesen2:1.5:1 menge:2:1 plus:3:1 minus:2:1 haus:2:1 reihe:2:1 gesch:1.5:1' }
];
if (typeof module !== 'undefined') module.exports = KINDER;
