// Перед публикацией: node tools/stamp.js
// Ставит в sw.js номер версии по содержимому файлов. Без нового номера сайт у пользователей не обновится.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..'), sw = path.join(root, 'sw.js'), line = /const VERSION = '([^']*)';/;
const list = d => fs.readdirSync(path.join(root, d), { withFileTypes: true }).flatMap(f => f.isDirectory() ? list(d + '/' + f.name) : [d + '/' + f.name]).sort();
const text = fs.readFileSync(sw, 'utf8'), h = crypto.createHash('sha1').update(text.replace(line, ''));
for (const f of ['index.html', 'manifest.webmanifest', ...['css', 'icons', 'js'].flatMap(list)]) h.update(f).update(fs.readFileSync(path.join(root, f)));
const now = h.digest('hex').slice(0, 10), was = text.match(line)[1];
if (process.argv.includes('--check')) { console.log(now === was ? 'Версия свежая: ' + now : 'Файлы менялись. Запусти: node tools/stamp.js'); process.exit(now === was ? 0 : 1); }
if (now !== was) fs.writeFileSync(sw, text.replace(line, `const VERSION = '${now}';`));
console.log(now === was ? 'Без изменений: ' + now : `Новая версия: ${now}`);
