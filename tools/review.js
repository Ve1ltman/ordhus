// Лист для проверки носителем языка: node tools/review.js, получится review.html (в git не попадает)
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, 'js', f), 'utf8');
global.TOPICS = []; for (const f of fs.readdirSync(path.join(root, 'js/data')).sort()) (0, eval)(read('data/' + f));
const [PH, PL, OR, GR] = (0, eval)(['phrases', 'phrases2', 'place', 'ear', 'grammar', 'grammar2'].map(f => read('more/' + f + '.js')).join('\n') + ';[PHRASES, PLACE, ORAL, GRAMMAR]');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), NAME = { a: 'A1–A2', b1: 'B1', b2: 'B2', c1: 'C1' }; let n = 0;
const li = s => '<li id="n' + ++n + '">' + esc(s) + '</li>', ol = l => '<ol start="' + (n + 1) + '">' + l.map(li).join('') + '</ol>', fill = q => q[0].replace('___', '[' + q[1] + ']') + '   (feil: ' + q[2].join(' / ') + ')';
let out = '';
for (const l of ['c1', 'b2', 'b1', 'a']) {
  out += '<h1>' + NAME[l] + '</h1>';
  for (const t of TOPICS.filter(t => (t.lvl || 'a') === l)) out += '<h2>' + esc(t.no || t.id) + '</h2><h3>Tekster</h3>' + ol(t.texts.map(x => x.no + '. ' + x.text.replace(/\{([^|/]+)[^|]*\|[^|]*\|([^|]*)\|[^}]*\}/g, '[$1]'))) + '<h3>Eksempler</h3>' + ol(t.words.trim().split('\n').map(w => w.split('|')[4]).filter(Boolean)) + '<h3>Uttrykk</h3>' + ol((PH[t.id] || []).map(p => p.no));
  out += '<h2>Nivåtest</h2>' + ol(PL[l].gap.map(fill)) + ol(PL[l].read.map(r => r[0])) + ol(OR[l].ear.map(r => r[0])) + ol(OR[l].talk.map(r => r[0]));
}
out += '<h1>Grammatikkspørsmål</h1>' + ol(GR.flatMap(g => g.quiz).filter(q => q[0].includes('___')).map(fill));
fs.writeFileSync(path.join(root, 'review.html'), '<!doctype html><html lang="nb"><meta charset="utf-8"><title>Ordhus: språkvask</title><style>body{font:17px/1.6 Georgia,serif;max-width:44em;margin:2em auto;padding:0 1em}h1{margin-top:2em}li{margin:.35em 0}</style><p>Hei! Dette er setningene i Ordhus, en app for folk som lærer norsk bokmål. Noter nummeret på alt som er feil eller høres unaturlig ut, og skriv gjerne hvordan du selv ville sagt det. Ordet i [klammer] er riktig svar i en oppgave. Si også fra hvis et av de «feile» svarene egentlig passer.</p>' + out + '</html>');
console.log('review.html, setninger:', n);
