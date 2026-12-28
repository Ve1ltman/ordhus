/* Справочник. Разметка текста:
   ## заголовок;  | ячейка | ячейка |  строка таблицы (первая строка: шапка);
   - норвежский = перевод  пример;  ! типичная ошибка;  *слово* норвежское слово внутри русского текста.
   quiz: [вопрос с ___ , верный ответ, [неверные], пояснение] */
const GRAMMAR = [
{ id: 'lyder', group: 'Звуки', title: 'Алфавит и произношение', about: 'Буквы æ, ø, å и звуки, которых нет в русском', body: `
В норвежском алфавите 29 букв: латинские и три свои в самом конце, *æ*, *ø*, *å*. Поэтому в словаре слово *øre* стоит после *z*.
## Гласные
| Буква | Как звучит | Пример |
| å | закрытое «о», губы вытянуты | språk |
| o | часто почти «у» | bok, sol |
| u | между «у» и «ю», губы вытянуты вперёд | hus |
| y | как «и», но с округлёнными губами | by, ny |
| ø | как «ё» в слове «мёд» | brød |
| æ | широкое «э» | lære |
## Согласные, где легко ошибиться
| Написание | Звук | Пример |
| kj, ki, ky | мягкий шипящий, близко к «хь» | kjøpe, kino |
| skj, ski, sky | «ш» | skjorte, ski |
| sj | «ш» | sjef |
| gj, gi, gy | «й» | gjerne, gi |
| hv | «в», буква h молчит | hva, hvor |
| rs | в восточной Норвегии «ш» | norsk |
## Долгота
Гласная долгая перед одной согласной и краткая перед двойной. Это меняет смысл.
- tak = крыша, гласная долгая
- takk = спасибо, гласная краткая
! В словах *det* и *og* последняя буква не звучит: «де», «о». В *jeg* слышно «йяй».`, quiz: [
['В каком слове первый звук «ш»?', 'sjef', ['kino', 'gjerne', 'hva'], 'sj читается как «ш»'],
['Какая буква стоит в алфавите последней?', 'å', ['ø', 'æ', 'z'], 'Порядок в конце алфавита: æ, ø, å'],
['В каком слове буква h не звучит?', 'hvor', ['hus', 'hei', 'hode'], 'В сочетании hv буква h молчит'],
['В каком слове гласная краткая?', 'takk', ['tak', 'hus', 'by'], 'Перед двойной согласной гласная краткая']] },
{ id: 'kjonn', group: 'Существительные', title: 'Род и артикли en, ei, et', about: 'Почему слово лучше сразу учить с артиклем', body: `
У норвежских существительных три рода. Род видно по артиклю, а по самому слову его обычно не угадать. Поэтому новое слово стоит учить сразу с артиклем.
| Род | Артикль | Примеры |
| мужской | en | en gutt, en bil |
| женский | ei | ei jente, ei bok |
| средний | et | et hus, et barn |
Слова женского рода можно ставить и с *en*: *ei bok* и *en bok* одинаково правильны. Со средним родом так нельзя.
## Когда артикль не нужен
Перед профессией после *være* и *bli* артикль не ставят. Не нужен он и перед веществами: *kaffe*, *melk*, *vann*.
- Hun er lege. = Она врач.
- Jeg drikker kaffe. = Я пью кофе.
! *Hun er en lege* звучит неестественно. Артикль вернётся, если добавить описание: *Hun er en flink lege.*`, quiz: [
['Jeg har ___ hus.', 'et', ['en', 'ei'], 'Hus среднего рода: et hus'],
['Han er ___.', 'lærer', ['en lærer', 'et lærer'], 'Перед профессией артикль не ставят'],
['Какой вариант тоже верен для ei bok?', 'en bok', ['et bok', 'bok en'], 'Женский род допускает en'],
['Vi har ___ bil.', 'en', ['et', 'ei'], 'Bil мужского рода: en bil']] },
{ id: 'bestemt', group: 'Существительные', title: 'Определённая форма', about: 'Артикль, который приклеивается к концу слова', body: `
Когда ясно, о каком предмете речь, артикль переезжает в конец слова и пишется слитно.
| Любой, какой-то | Тот самый |
| en bil | bilen |
| ei jente | jenta |
| et hus | huset |
| et eple | eplet |
- Jeg ser en bil. Bilen er rød. = Я вижу машину. Машина красная.
Буква *t* в окончании *-et* не произносится: *huset* звучит как «хюсе».
## С прилагательным
Если перед словом стоит прилагательное, нужны сразу два показателя: *den*, *det* или *de* впереди и окончание в конце.
| den store bilen | большая машина |
| det store huset | большой дом |
| de store husene | большие дома |
! После *min*, *din* и других притяжательных впереди слова окончания нет: *min bil*, а не «min bilen».`, quiz: [
['Jeg har et hus. ___ er gammelt.', 'Huset', ['Husen', 'Et hus', 'Husa'], 'Средний род, известный предмет: huset'],
['Det store ___ er dyrt.', 'huset', ['hus', 'husen'], 'После det с прилагательным окончание сохраняется'],
['Hvor er ___? Jeg må lese den.', 'boka', ['bok', 'ei bok', 'boket'], 'Ei bok, известная книга: boka'],
['Dette er min ___.', 'bil', ['bilen', 'biler'], 'После min впереди слова окончания нет']] },
{ id: 'flertall', group: 'Существительные', title: 'Множественное число', about: 'Biler, epler, hus и слова-исключения', body: `
Чаще всего достаточно добавить *-er*, а в определённой форме *-ene*.
| Один | Несколько | Те самые |
| en bil | biler | bilene |
| ei jente | jenter | jentene |
| et eple | epler | eplene |
## Короткие слова среднего рода
Односложные слова с *et* обычно не меняются.
| et hus | hus | husene |
| et barn | barn | barna |
## Меняется гласная
| en mann | menn | mennene |
| en bror | brødre | brødrene |
| ei bok | bøker | bøkene |
| en fot | føtter | føttene |
| ei natt | netter | nettene |
## Слова на -er
Люди по профессии и занятию получают *-e*: *en lærer*, *lærere*, *lærerne*.
! После числа тоже нужно множественное: *to biler*, *fem epler*. Но *to hus*, потому что *hus* не меняется.`, quiz: [
['Vi har to ___.', 'biler', ['bil', 'bilene', 'bilen'], 'После числа множественное: to biler'],
['Det er mange ___ i gata.', 'hus', ['huser', 'huset', 'huse'], 'Короткое слово среднего рода не меняется'],
['Hun leser tre ___.', 'bøker', ['boker', 'bok', 'boka'], 'Ei bok, bøker: меняется гласная'],
['Skolen har ti ___.', 'lærere', ['lærerer', 'lærer', 'læreren'], 'Слова на -er получают -e: lærere']] },
{ id: 'adjektiv', group: 'Прилагательные', title: 'Прилагательные', about: 'Stor, stort, store', body: `
Прилагательное подстраивается под существительное. Форм обычно три.
| Форма | Когда | Пример |
| stor | с en и ei | en stor bil |
| stort | с et | et stort hus |
| store | множественное число и определённая форма | store hus, den store bilen |
Согласование нужно и после *er*: *Huset er stort.* *Bilene er store.*
## Без -t в среднем роде
Не получают *-t* слова на *-ig*, длинные слова на *-isk* и слова на *-sk* о странах и народах, а также слова, у которых перед последней *t* уже стоит согласная: *et viktig møte*, *et praktisk problem*, *et norsk pass*, *et svart skap*. Но *ferskt*, *falskt*. Если перед *t* гласная, буква *t* обычно удваивается: *hvit*, *hvitt*.
## Особые слова
| en | et | много |
| liten | lite | små |
| god | godt | gode |
| ny | nytt | nye |
| gammel | gammelt | gamle |
! *Bra* не меняется никогда: *en bra bil*, *et bra hus*, *bra filmer*.`, quiz: [
['Vi bor i et ___ hus.', 'stort', ['stor', 'store'], 'Et hus требует формы на -t'],
['Bilene er ___.', 'nye', ['ny', 'nytt'], 'Множественное число: nye'],
['Det er et ___ møte.', 'viktig', ['viktigt', 'viktige'], 'Слова на -ig не получают -t'],
['De har to ___ barn.', 'små', ['liten', 'lite'], 'Liten во множественном числе: små']] },
{ id: 'gradering', group: 'Прилагательные', title: 'Сравнение', about: 'Большой, больше, самый большой', body: `
| | Сравнительная | Превосходная |
| billig | billigere | billigst |
| pen | penere | penest |
| varm | varmere | varmest |
## Нерегулярные
| god | bedre | best |
| stor | større | størst |
| liten | mindre | minst |
| gammel | eldre | eldst |
| ung | yngre | yngst |
| lang | lengre | lengst |
| mange | flere | flest |
| mye | mer | mest |
## Mer и mest
С длинными словами и словами на *-sk* ставят *mer* и *mest*: *mer spennende*, *mest praktisk*.
- Bussen er billigere enn toget. = Автобус дешевле поезда.
- Hun er den eldste i klassen. = Она самая старшая в классе.
! Союз при сравнении пишется *enn*. Слово *en* с одной *n* означает артикль или «один».`, quiz: [
['Toget er raskere ___ bussen.', 'enn', ['en', 'som', 'og'], 'При сравнении нужен союз enn'],
['Min bror er ___ enn meg.', 'eldre', ['gamlere', 'eldst', 'gammel'], 'Gammel, eldre, eldst'],
['Dette er den ___ filmen jeg har sett.', 'beste', ['bedre', 'godeste'], 'God, bedre, best; с den получается beste'],
['Boka er ___ spennende enn filmen.', 'mer', ['mest', 'mye', 'flere'], 'С длинными словами ставят mer']] },
{ id: 'pronomen', group: 'Местоимения', title: 'Личные местоимения', about: 'Jeg и meg, han и ham, den и det', body: `
| Кто | Кого, кому |
| jeg | meg |
| du | deg |
| han | ham или han |
| hun | henne |
| den, det | den, det |
| vi | oss |
| dere | dere |
| de | dem |
- Jeg ser henne. = Я её вижу.
- Hun ringer meg. = Она мне звонит.
## Den или det
О предметах говорят *den*, если слово с *en* или *ei*, и *det*, если слово с *et*.
- Hvor er bilen? Den er her. = Где машина? Она здесь.
- Hvor er huset? Det er her. = Где дом? Он здесь.
## Det без перевода
*Det* начинает предложения о погоде, времени и о том, что где-то есть.
- Det regner. = Идёт дождь.
- Det er en bank her. = Здесь есть банк.
! К незнакомым взрослым в Норвегии обращаются на *du*. Вежливое *De* почти не встречается.`, quiz: [
['Kan du hjelpe ___?', 'meg', ['jeg', 'min', 'mitt'], 'После глагола нужна форма meg'],
['Hvor er boka? ___ ligger på bordet.', 'Den', ['Det', 'Hun', 'De'], 'Ei bok: о предмете с en или ei говорят den'],
['___ snør i dag.', 'Det', ['Den', 'Han', 'Der'], 'О погоде: det'],
['Vi venter på ___.', 'dem', ['de', 'deres', 'vi'], 'После предлога: dem']] },
{ id: 'eiendom', group: 'Местоимения', title: 'Мой, твой, свой', about: 'Bilen min и когда нужно sin', body: `
Притяжательное слово чаще стоит после существительного, а существительное получает окончание.
| en | ei | et | много |
| bilen min | boka mi | huset mitt | bilene mine |
| bilen din | boka di | huset ditt | bilene dine |
| bilen vår | boka vår | huset vårt | bilene våre |
*Hans*, *hennes*, *dens*, *dets*, *deres* не меняются: *bilen hans*, *huset hans*.
Впереди слова тоже можно, это звучит с нажимом: *min bil*. Тогда окончания нет.
## Sin, si, sitt, sine
Это русское «свой» для *han*, *hun* и *de*. Без него выйдет, что вещь чужая.
- Han vasker bilen sin. = Он моет свою машину.
- Han vasker bilen hans. = Он моет его машину, то есть чужую.
! *Sin* не ставят в подлежащее: *Broren hennes bor i Oslo*, а не «Broren sin».`, quiz: [
['Dette er huset ___.', 'mitt', ['min', 'mi', 'mine'], 'Et hus: huset mitt'],
['Hun ringer moren ___. (своей маме)', 'sin', ['hennes', 'hun', 'sitt'], 'Своей: moren sin. С формой mora было бы mora si'],
['Kona ___ er lege. (его жена)', 'hans', ['sin', 'si', 'han'], 'В подлежащем sin не ставят'],
['Hvor er nøklene ___?', 'mine', ['min', 'mitt', 'mi'], 'Множественное число: mine']] },
{ id: 'presens', group: 'Глаголы', title: 'Настоящее время', about: 'Одна форма на все лица', body: `
Глагол не меняется по лицам. К основе добавляют *-r*, и форма готова для всех.
| å snakke | jeg snakker, du snakker, vi snakker |
| å bo | jeg bor, hun bor, de bor |
## Исключения, которые нужны каждый день
| å være | er |
| å gjøre | gjør |
| å si | sier |
| å spørre | spør |
| å vite | vet |
Настоящее время говорит и о том, что происходит сейчас, и о привычке, и часто о будущем.
- Jeg leser. = Я читаю, сейчас или вообще.
- Vi reiser i morgen. = Мы едем завтра.
! Слово «есть» в русском пропускают, а *er* в норвежском нужно всегда: *Hun er lærer*, *Jeg er trøtt*.`, quiz: [
['Hun ___ i Bergen.', 'bor', ['bo', 'bodd', 'å bo'], 'Настоящее время: bor'],
['Jeg ___ trøtt.', 'er', ['være', 'har', 'bli'], 'Глагол er пропускать нельзя'],
['Hva ___ du?', 'gjør', ['gjører', 'gjøre', 'gjort'], 'Å gjøre в настоящем: gjør'],
['De ___ norsk hver dag.', 'snakker', ['snakke', 'snakket er', 'å snakker'], 'Форма на -r одна для всех лиц']] },
{ id: 'fortid', group: 'Глаголы', title: 'Прошедшее и перфект', about: 'Jeg spiste и jeg har spist', body: `
## Когда что
Прошедшее время нужно, когда названо или понятно, когда это было. Перфект с *har* нужен, когда важен результат или дело продолжается до сих пор.
- Jeg spiste klokka ett. = Я поел в час.
- Jeg har spist. = Я уже поел, не голоден.
- Jeg har bodd her i to år. = Я живу здесь два года.
## Правильные глаголы
| Инфинитив | Прошедшее | Перфект |
| snakke | snakket | har snakket |
| spise | spiste | har spist |
| bo | bodde | har bodd |
| prøve | prøvde | har prøvd |
## Частые неправильные
| være | var | har vært |
| ha | hadde | har hatt |
| gå | gikk | har gått |
| komme | kom | har kommet |
| se | så | har sett |
| få | fikk | har fått |
| ta | tok | har tatt |
| gjøre | gjorde | har gjort |
! Со словом *i går* перфект невозможен: *Jeg så ham i går*, а не «har sett ham i går».`, quiz: [
['I går ___ vi på kino.', 'gikk', ['har gått', 'går', 'gått'], 'I går называет время: нужно прошедшее'],
['Jeg har ___ her i tre år.', 'bodd', ['bodde', 'bor', 'bo'], 'После har нужна третья форма: bodd'],
['Har du ___ middag?', 'spist', ['spiste', 'spiser', 'spise'], 'После har: spist'],
['Vi ___ i Oslo i fjor.', 'var', ['har vært', 'er', 'vært'], 'I fjor (в прошлом году) требует прошедшего']] },
{ id: 'modal', group: 'Глаголы', title: 'Kan, må, vil, skal, bør', about: 'Модальные глаголы и будущее время', body: `
После этих глаголов стоит инфинитив без *å*.
| Глагол | Смысл | Прошедшее |
| kan | могу, умею, можно | kunne |
| må | нужно, придётся | måtte |
| vil | хочу | ville |
| skal | собираюсь, договорились | skulle |
| bør | следует, стоит | burde |
- Jeg kan svømme. = Я умею плавать.
- Du må vente. = Тебе придётся подождать.
- Du bør gå til legen. = Тебе стоит сходить к врачу.
## Будущее время
Отдельной формы нет. План выражают через *skal*, прогноз через *kommer til å* или *blir*.
- Jeg skal reise i morgen. = Я завтра уезжаю.
- Det kommer til å regne. = Будет дождь.
## Вежливая просьба
*Jeg vil ha* звучит резко. Мягче: *Jeg vil gjerne ha* или *Kan jeg få*.
! Не ставь *å* после модального глагола: *Jeg må gå*, а не «må å gå». После других глаголов *å* нужно: *Jeg liker å lese*.`, quiz: [
['Jeg må ___ nå.', 'gå', ['å gå', 'går', 'gikk'], 'После må инфинитив без å'],
['Hun liker ___ lese.', 'å', ['og', 'til', 'at'], 'После liker нужна частица å'],
['Hva ___ du gjøre i morgen? (какие планы)', 'skal', ['var', 'har', 'er'], 'План на будущее: skal'],
['Du ___ ikke røyke her. (нельзя)', 'må', ['vil', 'er', 'har'], 'Må ikke означает запрет']] },
{ id: 'v2', group: 'Предложение', title: 'Порядок слов', about: 'Глагол всегда на втором месте', body: `
В обычном предложении глагол стоит вторым. Не вторым словом, а вторым по счёту членом предложения.
| Первое место | Глагол | Дальше |
| Jeg | drikker | kaffe om morgenen. |
| Om morgenen | drikker | jeg kaffe. |
| I dag | er | det kaldt. |
Если начать не с подлежащего, оно уходит за глагол. Русские фразы вроде «Сегодня я работаю» хочется переводить слово в слово, но выйдет ошибка.
- I dag jobber jeg. = Сегодня я работаю.
## После og, men, eller, for
Эти союзы место не занимают, порядок остаётся прежним.
- Jeg er trøtt, men jeg må jobbe. = Я устал, но мне надо работать.
! «I dag jeg jobber» звучит для норвежца так же странно, как «я сегодня работать».`, quiz: [
['I morgen ___ til Bergen.', 'reiser vi', ['vi reiser', 'reise vi', 'vi reise'], 'Глагол на втором месте, подлежащее за ним'],
['Nå ___ norsk.', 'lærer jeg', ['jeg lærer', 'lære jeg', 'jeg lære'], 'После nå сразу глагол'],
['Jeg er sulten, men ___ ikke mat.', 'jeg har', ['har jeg', 'jeg ha'], 'Men места не занимает, порядок обычный'],
['Om sommeren ___ vi i sjøen.', 'bader', ['vi bader', 'bade', 'å bade'], 'Второе место занимает глагол']] },
{ id: 'sporsmal', group: 'Предложение', title: 'Вопрос и отрицание', about: 'Hva, hvem, hvor и место слова ikke', body: `
## Вопрос на «да» и «нет»
Глагол выходит на первое место.
- Bor du i Oslo? = Ты живёшь в Осло?
- Kan du hjelpe meg? = Можешь мне помочь?
На вопрос с отрицанием отвечают *jo*, а не *ja*: *Kommer du ikke? Jo!*
## Вопросительные слова
| hva | что |
| hvem | кто |
| hvor | где, куда |
| når | когда |
| hvorfor | почему |
| hvordan | как |
| hvilken, hvilket, hvilke | какой, какое, какие |
| hvor mye, hvor mange | сколько |
*Hvor mye* говорят о том, что не считают поштучно, *hvor mange* о том, что можно посчитать.
## Ikke
В обычном предложении *ikke* стоит после глагола. Если глаголов два, то между ними.
- Jeg forstår ikke. = Я не понимаю.
- Jeg kan ikke komme. = Я не могу прийти.
! Дополнительное слово для вопроса не нужно, хватает порядка слов: *Snakker du norsk?*`, quiz: [
['___ mange barn har du?', 'Hvor', ['Hva', 'Hvordan', 'Når'], 'Сколько (поштучно): hvor mange'],
['Jeg kan ___ i dag.', 'ikke komme', ['komme ikke', 'ikke å komme'], 'Ikke стоит между двумя глаголами'],
['Liker du ikke kaffe? ___, det gjør jeg.', 'Jo', ['Ja', 'Nei', 'Ikke'], 'Возражая на отрицание, говорят jo'],
['___ bor du her? Fordi jeg jobber her.', 'Hvorfor', ['Hvem', 'Hvor', 'Når'], 'Ответ с fordi значит, что спросили hvorfor']] },
{ id: 'leddsetning', group: 'Предложение', title: 'Сложные предложения', about: 'Fordi, at, hvis, som и место ikke', body: `
| at | что |
| fordi | потому что |
| hvis | если |
| når | когда (сейчас, обычно, в будущем) |
| da | когда (один раз в прошлом) |
| som | который |
| selv om | хотя |
- Jeg tror at han kommer. = Я думаю, что он придёт.
- Mannen som bor her, er lege. = Мужчина, который здесь живёт, врач.
## Ikke прыгает вперёд
В придаточном предложении *ikke* стоит перед глаголом.
| Главное | Han kommer ikke. |
| Придаточное | Jeg vet at han ikke kommer. |
## Если придаточное впереди
Оно целиком занимает первое место, поэтому дальше сразу глагол.
- Hvis det regner, blir vi hjemme. = Если пойдёт дождь, мы останемся дома.
## Når или da
- Da jeg var barn, bodde vi i Tromsø. = Когда я был ребёнком, мы жили в Тромсё.
- Når jeg er trøtt, drikker jeg kaffe. = Когда я устаю, я пью кофе.
! *Fordi* отвечает на «почему», а *derfor* значит «поэтому». После *derfor* сразу глагол: *Derfor kom han ikke.*`, quiz: [
['Jeg vet at hun ___.', 'ikke kommer', ['kommer ikke', 'ikke komme'], 'В придаточном ikke стоит перед глаголом'],
['___ jeg var liten, hadde vi hund.', 'Da', ['Når', 'Hvis', 'Som'], 'Один период в прошлом: da'],
['Hvis du vil, ___ gå nå.', 'kan vi', ['vi kan', 'vi'], 'После придаточного сразу глагол'],
['Boka ___ ligger der, er min.', 'som', ['at', 'hvem', 'hva'], 'Который: som']] },
{ id: 'preposisjoner', group: 'Мелочи, которые мешают', title: 'Предлоги i, på, til', about: 'Места, время и устойчивые сочетания', body: `
Предлоги редко совпадают с русскими, их учат вместе со словом.
## Место
| i | внутри, страны и города | i Norge, i Oslo, i huset |
| på | на поверхности и многие заведения | på bordet, på jobb, på kino |
| hos | у человека | hos legen |
| ved | рядом, у | ved vinduet |
| til | куда | til Bergen |
| fra | откуда | fra Polen |
## Время
| på mandag | в понедельник |
| om sommeren | летом, каждое лето |
| i dag, i går, i morgen | сегодня, вчера, завтра |
| i to år | в течение двух лет |
| om to år | через два года |
| for to år siden | два года назад |
## Устойчивые сочетания
- vente på bussen = ждать автобус
- se på TV = смотреть телевизор
- være glad i = любить, дорожить
- lete etter nøklene = искать ключи
! *Hjemme* значит «дома», *hjem* «домой»: *Jeg er hjemme*, но *Jeg går hjem*. То же с *ute* и *ut*, *her* и *hit*.`, quiz: [
['Hun er ___ jobb.', 'på', ['av', 'til', 'ved'], 'Устойчиво: på jobb'],
['Vi reiser ___ to uker. (через две недели)', 'om', ['i', 'for', 'på'], 'Через какое-то время: om'],
['Jeg venter ___ deg.', 'på', ['for', 'til', 'etter'], 'Vente på: ждать кого-то'],
['Klokka er ti, jeg går ___.', 'hjem', ['hjemme', 'i hjem', 'til hjemme'], 'Домой: hjem, дома: hjemme']] },
{ id: 'tall', group: 'Мелочи, которые мешают', title: 'Числа, время и даты', about: 'Почему halv tre означает 14:30', body: `
## Числа
| 1–6 | en (ett), to, tre, fire, fem, seks |
| 7–12 | sju, åtte, ni, ti, elleve, tolv |
| 13–19 | tretten, fjorten, femten, seksten, sytten, atten, nitten |
| 20–50 | tjue, tretti, førti, femti |
| 60–90 | seksti, sytti, åtti, nitti |
| 100, 1000 | hundre, tusen |
Сначала десятки, потом единицы, слитно: *tjuefem*, *åttini*.
## Который час
| 14.00 | Klokka er to. |
| 14.05 | fem over to |
| 14.15 | kvart over to |
| 14.30 | halv tre |
| 14.45 | kvart på tre |
*Halv tre* означает половину третьего, как и в русском.
От двадцати минут до сорока норвежцы часто считают от половины: *fem på halv tre* это 14:25.
## Дни и даты
| mandag, tirsdag, onsdag | понедельник, вторник, среда |
| torsdag, fredag | четверг, пятница |
| lørdag, søndag | суббота, воскресенье |
Дни недели и месяцы пишут со строчной буквы. Дату называют порядковым числом: *den syttende mai*.
! С временем суток слово *klokka* обычно не пропускают, зато предлог не нужен: *Møtet begynner klokka ni.*`, quiz: [
['14:30 по-норвежски', 'halv tre', ['halv to', 'kvart over to', 'tretti to'], 'Половина третьего: halv tre'],
['25', 'tjuefem', ['femtito', 'femten', 'tjuefire'], 'Сначала десятки, потом единицы'],
['Vi møtes ___ sju.', 'klokka', ['i', 'på', 'om'], 'О времени: klokka sju, без предлога'],
['Какой день идёт после onsdag?', 'torsdag', ['tirsdag', 'fredag', 'mandag'], 'Onsdag среда, torsdag четверг']] }
];
