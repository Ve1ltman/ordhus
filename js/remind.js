/* Тексты напоминаний. Файл общий для страницы и для sw.js, поэтому здесь нет ничего, кроме чистых функций.
   m: { on, last, topic, due: [даты], testDay, passed, told } */
function remindText(m, today) {
  const days = k => { const [y, a, d] = k.split('-').map(Number), [Y, A, D] = today.split('-').map(Number); return Math.round((Date.UTC(Y, A - 1, D) - Date.UTC(y, a - 1, d)) / 864e5); };
  const words = n => n + (n % 10 === 1 && n % 100 !== 11 ? ' слово ждёт' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? ' слова ждут' : ' слов ждут') + ' повторения';
  if (!m.topic && m.last) return { title: 'Лодка ждёт у пристани', body: 'Выбери тему недели, и лодка причалит к её домику.', to: '#/topics' };
  if (!m.topic) return { title: 'Домики на пристани ещё пустые', body: 'Выбери первую тему и зажги в одном из них окно.', to: '#/topics' };
  if (!m.passed && m.last && days(m.last) >= 3) return { title: 'Над пристанью туман', body: 'Зажги фонарь, и он рассеется. Хватит короткого занятия.', to: '#/drill/day' };
  if (!m.passed && m.testDay && days(m.testDay) >= 0) return { title: `Неделя «${m.topic}» подошла к концу`, body: 'Сдай тест, и из трубы домика пойдёт дым.', to: '#/test' };
  const due = m.due.filter(d => d <= today).length;
  if (due) return { title: `Фонарь у домика «${m.topic}» не горит`, body: words(due) + '.', to: '#/' };
  return days(m.last || today) % 2 ? { title: `Фонарь у домика «${m.topic}» не горит`, body: 'Короткое занятие или один текст, и на пристани станет светло.', to: '#/drill/day' }
    : { title: `Лодка стоит у домика «${m.topic}»`, body: 'Есть минутка на норвежский? Начни с занятия дня.', to: '#/drill/day' };
}
