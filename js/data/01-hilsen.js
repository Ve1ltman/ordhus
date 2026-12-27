/* Формат слова:  норвежский | перевод | часть речи | формы | пример | перевод примера
   Формат пропуска: {ответ|часть речи|неверные варианты через запятую|пояснение}
   Ответ может иметь вторую верную форму через косую черту: {minutter/minutt|...}
   "~" в начале пояснения: пропуск понятен только из всего текста, в тест он не попадает. */
TOPICS.push({ id: 'hilsen', no: 'Bli kjent', ru: 'Знакомство', words: `
hei|привет, здравствуй|f||Hei, jeg heter Anna.|Привет, меня зовут Анна.
takk|спасибо|f||Takk for hjelpen!|Спасибо за помощь!
ha det|пока, до свидания|f||Ha det, vi sees i morgen!|Пока, увидимся завтра!
unnskyld|извини, извините|f||Unnskyld, hva sa du?|Извини, что ты сказал?
et navn|имя|n|navnet, navn, navnene|Navnet mitt er Anna.|Моё имя — Анна.
et språk|язык|n|språket, språk, språkene|Hvor mange språk snakker du?|На скольких языках ты говоришь?
et land|страна|n|landet, land, landene|Hvilket land kommer du fra?|Из какой ты страны?
en venn|друг|n|vennen, venner, vennene|Han er en god venn.|Он хороший друг.
en nabo|сосед, соседка|n|naboen, naboer, naboene|Naboen min heter Kari.|Мою соседку зовут Кари.
en samtale|разговор|n|samtalen, samtaler, samtalene|Vi hadde en hyggelig samtale.|У нас был приятный разговор.
en adresse|адрес|n|adressen, adresser, adressene|Kan du skrive adressen din her?|Можешь написать здесь свой адрес?
et telefonnummer|номер телефона|n|telefonnummeret, telefonnumre, telefonnumrene|Jeg har fått nytt telefonnummer.|У меня новый номер телефона.
et spørsmål|вопрос|n|spørsmålet, spørsmål, spørsmålene|Kan jeg stille et spørsmål?|Можно задать вопрос?
et svar|ответ|n|svaret, svar, svarene|Takk for svaret.|Спасибо за ответ.
en dag|день|n|dagen, dager, dagene|Ha en fin dag!|Хорошего дня!
å hete|зваться, называться|v|heter, het, har hett|Hva heter du?|Как тебя зовут?
å komme|приходить, приезжать|v|kommer, kom, har kommet|Jeg kommer fra Polen.|Я из Польши.
å bo|жить (где-то)|v|bor, bodde, har bodd|Vi bor i Bergen.|Мы живём в Бергене.
å snakke|говорить, разговаривать|v|snakker, snakket, har snakket|Jeg snakker litt norsk.|Я немного говорю по-норвежски.
å forstå|понимать|v|forstår, forsto, har forstått|Unnskyld, jeg forstår ikke.|Извините, я не понимаю.
å møte|встречать|v|møter, møtte, har møtt|Jeg møter en venn i kveld.|Сегодня вечером я встречаюсь с другом.
å hilse|здороваться, передавать привет|v|hilser, hilste, har hilst|Hils familien din fra meg!|Передай от меня привет своей семье!
å spørre|спрашивать|v|spør, spurte, har spurt|Kan jeg spørre deg om noe?|Можно тебя кое о чём спросить?
hyggelig|приятный, милый|a|hyggelig, hyggelige|Hyggelig å møte deg!|Приятно познакомиться!
ny|новый|a|nytt, nye|Er du ny her?|Ты здесь недавно?
gammel|старый|a|gammelt, gamle|Hvor gammel er du?|Сколько тебе лет?
norsk|норвежский|a|norsk, norske|Jeg liker norsk musikk.|Мне нравится норвежская музыка.
litt|немного|d||Kan du snakke litt saktere?|Можешь говорить немного медленнее?
en hilsen|привет, приветствие|n|hilsenen, hilsener, hilsenene|Hun sender en hilsen fra Oslo.|Она передаёт привет из Осло.
et kurs|курс|n|kurset, kurs, kursene|Kurset begynner på mandag.|Курс начинается в понедельник.
ei uke|неделя|n|uka, uker, ukene|Vi møtes en gang i uka.|Мы встречаемся раз в неделю.
et år|год|n|året, år, årene|Jeg har bodd her i et år.|Я живу здесь год.
en bokstav|буква|n|bokstaven, bokstaver, bokstavene|Det norske alfabetet har 29 bokstaver.|В норвежском алфавите 29 букв.
å si|сказать, говорить (что-то)|v|sier, sa, sagt|Hva sier du?|Что ты говоришь?
å presentere|представлять, знакомить|v|presenterer, presenterte, presentert|Kan du presentere deg?|Можешь представиться?
å like|нравиться|v|liker, likte, likt|Jeg liker å lære språk.|Мне нравится учить языки.
å gjenta|повторять|v|gjentar, gjentok, gjentatt|Kan du gjenta det?|Можешь это повторить?
høflig|вежливый|a|høflig, høflige|Naboen min er alltid høflig.|Мой сосед всегда вежлив.
sakte|медленно|d||Kan du snakke sakte?|Можешь говорить медленно?
alltid|всегда|d||Han hilser alltid.|Он всегда здоровается.
`, texts: [
{ no: 'Den nye naboen', ru: 'Новый сосед', level: 1,
  text: `Hei! Jeg {heter|v|hete,hett,navn|После jeg нужен глагол в настоящем времени: heter} Marta. Jeg kommer {fra|p|av,på,med|komme fra: быть родом из} Polen, men nå {bor|v|bo,bodde,bodd|Nå указывает на настоящее время: bor} jeg i Bergen. Jeg har en {hyggelig|a|hyggelige,hyggeligst|En nabo, единственное число: hyggelig} nabo. Han heter Erik og {snakker|v|snakke,snakket,snakk|Heter и snakker стоят в одном времени} tre språk. Vi drikker ofte {kaffe|n|adresse,navn,språk|Пить можно только кофе} sammen.`,
  tr: 'Привет! Меня зовут Марта. Я из Польши, но сейчас живу в Бергене. У меня приятный сосед. Его зовут Эрик, и он говорит на трёх языках. Мы часто вместе пьём кофе.' },
{ no: 'På språkkurset', ru: 'На языковом курсе', level: 2,
  text: `I går {begynte|v|begynner,begynne,begynt|I går (вчера) требует прошедшего времени} jeg på norskkurs. Læreren spurte: «Hva heter {du|pr|deg,din,ditt|Подлежащее стоит в форме du}?» Jeg {forsto/forstod|v|forstår,forstå,forstått|~Рассказ идёт в прошедшем времени: forsto} ikke alt, {men|c|fordi,eller,at|men: но} alle var veldig {hyggelige|a|hyggelig,hyggeligst|Alle, множественное число: hyggelige}. Etter timen fikk jeg {telefonnummeret|n|språket,landet,dagen|telefonnummeret til: чей-то номер телефона} til en ny venn.`,
  tr: 'Вчера у меня начался курс норвежского. Учитель спросил: «Как тебя зовут?» Мне было понятно не всё, но все были очень приветливые. После урока я получил номер телефона нового друга.' },
{ no: 'En samtale på bussen', ru: 'Разговор в автобусе', level: 3,
  text: `På bussen satte en {gammel|a|gammelt,gamle,eldst|En dame, единственное число: gammel} dame seg ved siden av meg. «Er du {ny|a|nytt,nye|Du, один человек: ny} her?» spurte {hun|pr|henne,hennes,seg|Подлежащее стоит в форме hun}. Jeg fortalte at jeg hadde {bodd|v|bor,bodde,bo|После hadde нужно причастие: bodd} i Norge i to måneder. Hun {snakket/snakka|v|snakker,snakke,snakk|~Forsto стоит в прошедшем времени, snakket тоже} sakte, {så|c|fordi,eller,hvis|så: поэтому, так что} jeg forsto nesten alt. «Hils {familien|n|familie,familier|Перед din, стоящим после слова, нужна определённая форма: familien din} din fra meg!» sa hun da hun gikk av.`,
  tr: 'В автобусе рядом со мной села пожилая женщина. «Ты здесь недавно?» — спросила она. Я рассказал, что живу в Норвегии два месяца. Она говорила медленно, так что я понял почти всё. «Передавай привет своей семье!» — сказала она, выходя.' }
]});
