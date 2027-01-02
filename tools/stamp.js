// Перед публикацией: node tools/stamp.js
// Ставит в sw.js номер версии и сумму файлов, которые хранятся офлайн. Без нового номера сайт у пользователей не обновится,
// а с чужой суммой новая версия не установится.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..'), sw = path.join(root, 'sw.js'), line = /const VERSION = '([^']*)';/, sumLine = /const SUM = '([^']*)';/;
const list = d => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap(f => f.isDirectory() ? list(d + '/' + f.name) : [d + '/' + f.name]).sort();
const old = fs.readFileSync(sw, 'utf8'), files = new Function(`return ${old.match(/const FILES = (\[[\s\S]*?\)\]);/)[1]}`)(), s = crypto.createHash('sha1');
for (const f of files) s.update(f).update(fs.readFileSync(path.join(root, f)).filter(x => x !== 13));
const text = old.replace(sumLine, `const SUM = '${s.digest('hex')}';`), h = crypto.createHash('sha1').update(text.replace(line, ''));
for (const f of ['index.html', 'manifest.webmanifest', ...['css', 'icons', 'js'].flatMap(list)]) h.update(f).update(fs.readFileSync(path.join(root, f)));
const now = h.digest('hex').slice(0, 10), was = text.match(line)[1];
if (process.argv.includes('--check')) { console.log(now === was && text === old ? 'Версия свежая: ' + now : 'Файлы менялись. Запусти: node tools/stamp.js'); process.exit(now === was && text === old ? 0 : 1); }
if (now !== was || text !== old) fs.writeFileSync(sw, text.replace(line, `const VERSION = '${now}';`));
console.log(now === was ? 'Без изменений: ' + now : `Новая версия: ${now}`);
