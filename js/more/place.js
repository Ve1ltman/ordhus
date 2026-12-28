/* Вопросы теста уровня. gap: [предложение с ___, верно, [неверно], пояснение, правило из справочника], от простых к трудным;
   read: [текст, вопрос, верно, [неверно]] */
const PLACE = {
  a: { gap: [
    ['Jeg ___ i Oslo.', 'bor', ['bo', 'bodd', 'å bo'], 'Настоящее время: bor', 'presens'],
    ['Hun har ___ bil.', 'en', ['et', 'den', 'ei'], 'Bil мужского рода: en bil', 'kjonn'],
    ['___ kommer du fra?', 'Hvor', ['Hva', 'Hvem', 'Når'], 'Откуда: hvor … fra', 'sporsmal'],
    ['Jeg forstår ___ spørsmålet.', 'ikke', ['ingen', 'nei', 'uten'], 'Отрицание при глаголе: ikke', 'sporsmal'],
    ['Vi har to ___.', 'barn', ['barnet', 'barna', 'barner'], 'Множественное от et barn: barn', 'flertall'],
    ['Kan du ___ meg?', 'hjelpe', ['hjelper', 'å hjelpe', 'hjalp'], 'После kan инфинитив без å', 'modal'],
    ['I dag ___ hjemme.', 'jobber jeg', ['jeg jobber', 'jobbe jeg', 'jeg jobbe'], 'Глагол на втором месте', 'v2'],
    ['I går ___ vi pizza.', 'spiste', ['spiser', 'spist', 'spise'], 'Прошедшее время: spiste', 'fortid'],
    ['Han bor i et ___ hus.', 'stort', ['stor', 'store', 'størst'], 'Et hus: прилагательное на -t', 'adjektiv'],
    ['Døra er åpen. Kan du lukke ___?', 'den', ['det', 'han', 'dem'], 'Dør мужского или женского рода: den', 'pronomen'],
    ['Boka er ___ enn filmen.', 'bedre', ['god', 'best', 'mer god'], 'Сравнение: bedre enn', 'gradering'],
    ['Jeg har ___ i Norge i to år.', 'bodd', ['bodde', 'bor', 'bo'], 'Har и третья форма: bodd', 'fortid'],
    ['Hvis han ___, går vi uten ham.', 'ikke kommer', ['kommer ikke', 'ikke komme', 'kommer nei'], 'В придаточном ikke перед глаголом', 'leddsetning'],
    ['Per vasker bilen ___. Bilen er hans egen.', 'sin', ['hans', 'sitt', 'seg'], 'Своя машина: bilen sin', 'eiendom'],
    ['___ jeg var liten, bodde vi på landet.', 'Da', ['Når', 'Hvis', 'At'], 'Один период в прошлом: da', 'leddsetning'],
    ['Vi flytter ___ Norge til sommeren.', 'til', ['på', 'i', 'hos'], 'Направление: til', 'preposisjoner']
  ], read: [
    ['Hei, Lise! Jeg er syk i dag og kan ikke komme på jobb. Kan du ta vakten min klokka to? Hilsen Jonas', 'О чём просит Юнас?', 'Выйти вместо него на смену', ['Принести ему лекарство', 'Перенести встречу на два часа', 'Позвонить начальнику']],
    ['Butikken er stengt på søndager. På lørdager har vi åpent fra ti til fire. Velkommen!', 'Когда магазин работает до четырёх?', 'В субботу', ['В воскресенье', 'Каждый день', 'В пятницу']],
    ['Mamma, jeg går en tur med hunden. Middagen står på komfyren. Du må bare varme den. Jeg er hjemme før åtte.', 'Что нужно сделать маме?', 'Разогреть ужин', ['Погулять с собакой', 'Приготовить ужин', 'Прийти домой до восьми']],
    ['Toget til Bergen er tjue minutter forsinket. Det går fra spor fire, ikke spor to.', 'Что изменилось?', 'Время и путь отправления', ['Цена билета и номер поезда', 'Город прибытия', 'Число вагонов']]
  ] },
  b1: { gap: [
    ['Han gikk hjem ___ si ha det.', 'uten å', ['ikke å', 'uten', 'med å'], 'Uten å: не сделав чего-то', 'infinitiv'],
    ['Jeg sparer penger ___ kjøpe hus.', 'for å', ['å', 'til', 'for at'], 'Цель: for å', 'infinitiv'],
    ['Vi gleder ___ til ferien.', 'oss', ['seg', 'vi', 'vår'], 'Vi … oss', 'refleksiv'],
    ['Lyset er på. Kan du slå ___?', 'det av', ['av det', 'av den', 'den av'], 'Местоимение перед частицей: slå det av', 'partikkel'],
    ['Da vi kom fram, ___ butikken allerede stengt.', 'hadde', ['har', 'blir', 'er'], 'Раньше другого события в прошлом: hadde stengt', 'hadde'],
    ['Hun sa at hun ___ ringe neste dag.', 'skulle', ['har', 'skulle å', 'ble'], 'В пересказе прошлого skal становится skulle', 'hadde'],
    ['Selv om det ___, gikk vi ut.', 'regnet', ['regne', 'har å regne', 'regnende'], 'Selv om вводит придаточное с личной формой', 'leddsetning'],
    ['Mannen ___ bor ved siden av, er pilot.', 'som', ['hvem', 'at', 'han'], 'Который: som', 'leddsetning'],
    ['Jo mer jeg øver, ___ bedre blir jeg.', 'jo', ['så', 'enn', 'mer'], 'Чем … тем: jo … jo', 'gradering'],
    ['Han er redd ___ å fly.', 'for', ['av', 'til', 'på'], 'Redd for å: бояться чего-то', 'infinitiv'],
    ['Jeg har bodd her ___ 2019.', 'siden', ['om', 'for', 'i'], 'С какого-то момента и до сих пор: siden', 'preposisjoner'],
    ['Det er den ___ filmen jeg har sett.', 'beste', ['best', 'bedre', 'god'], 'После den превосходная степень на -e', 'gradering']
  ], read: [
    ['Hei! Vi må dessverre avlyse kurset på torsdag fordi læreren er syk. Dere som har betalt, får pengene tilbake eller kan ta kurset i mai i stedet.', 'Что могут выбрать те, кто заплатил?', 'Вернуть деньги или прийти в мае', ['Прийти в четверг к другому учителю', 'Заниматься дома самостоятельно', 'Получить скидку на следующий курс']],
    ['Jeg angrer ikke på at jeg sa opp. Lønnen var god, men jeg så nesten aldri barna mine. Nå tjener jeg mindre og sover bedre.', 'Почему человек уволился?', 'Слишком мало времени проводил с детьми', ['Мало платили', 'Не ладил с начальником', 'Нашёл работу с большей зарплатой']],
    ['Leiligheten ligger ti minutter fra sentrum. Strøm er ikke inkludert i leien, men det er internett. Røyking er ikke tillatt, og huseieren vil helst ha en leietaker uten dyr.', 'За что придётся платить отдельно?', 'За электричество', ['За интернет', 'За уборку', 'За домашних животных']],
    ['Mange tror at isbjørner går i gatene i Norge. Det gjør de ikke. De bor på Svalbard, langt nord for fastlandet, og selv der er det sjelden man møter en.', 'Что говорит автор?', 'В Норвегии белые медведи есть только на Шпицбергене', ['Белых медведей в Норвегии часто видят в городах', 'Белые медведи живут по всему северу материка', 'На Шпицбергене медведей больше нет']]
  ] },
  b2: { gap: [
    ['Huset ___ bygd i 1890.', 'ble', ['har', 'hadde', 'blitt'], 'Событие без исполнителя: ble bygd', 'passiv'],
    ['Søknaden må ___ innen fredag.', 'sendes', ['sender', 'sendt', 'bli sende'], 'После må удобна форма на -s', 'passiv'],
    ['Jeg lurer på ___ han har fått beskjed.', 'om', ['hvis', 'at', 'enn'], '«Ли» это om', 'indirekte'],
    ['Ingen vet ___ skjedde den kvelden.', 'hva som', ['hva', 'som', 'det hva'], 'Вопросительное слово как подлежащее требует som', 'indirekte'],
    ['Hvis jeg ___ visst det, ville jeg ha kommet.', 'hadde', ['har', 'ville', 'var'], 'Условие в прошлом: hadde visst', 'betingelse'],
    ['___ du trenger hjelp, er det bare å ringe.', 'Dersom', ['Derfor', 'Dermed', 'Derimot'], 'Dersom: если', 'betingelse'],
    ['___ dårlig vær kom det mange.', 'Til tross for', ['Selv om', 'Likevel', 'Fordi'], 'Перед существительным: til tross for', 'bindeord'],
    ['Planen er god. Den er ___ dyr.', 'imidlertid', ['selv om', 'fordi', 'enda om'], 'Однако: imidlertid', 'bindeord'],
    ['Møtet ble avlyst ___ streiken.', 'på grunn av', ['fordi', 'derfor', 'ettersom'], 'Перед существительным: på grunn av', 'bindeord'],
    ['Verken læreren ___ elevene visste svaret.', 'eller', ['og', 'men', 'heller'], 'Ни … ни: verken … eller', 'bindeord'],
    ['Det ble ___ mange spørsmål etter foredraget.', 'stilt', ['stille', 'stilte', 'stiller'], 'Ble и форма как после har: stilt', 'passiv'],
    ['Hun spurte hvorfor jeg ___.', 'ikke hadde ringt', ['hadde ikke ringt', 'ikke ringt hadde', 'hadde ringt ikke'], 'В придаточном ikke перед глаголом', 'indirekte']
  ], read: [
    ['Kommunen foreslår å innføre betaling for parkering ved skolen. Hensikten er ikke å tjene penger, men å få flere til å gå eller sykle. Foreldrerådet støtter målet, men mener at bussen først må gå oftere.', 'Какова позиция родительского совета?', 'Цель хорошая, но сначала нужен более частый автобус', ['Парковка должна остаться бесплатной навсегда', 'Коммуна просто хочет заработать', 'Детям надо запретить ездить на велосипеде']],
    ['Undersøkelsen viser at ansatte med hjemmekontor er mer fornøyde, men også at de sjeldnere blir forfremmet. Forskerne understreker at tallene ikke sier noe om årsaken.', 'Что подчёркивают исследователи?', 'Причину по этим данным назвать нельзя', ['Работа из дома мешает карьере', 'Довольных сотрудников чаще повышают', 'Опрос проведён с ошибками']],
    ['Romanen fikk hard kritikk da den kom ut, og forfatteren vurderte å slutte å skrive. I dag er den pensum på skolen. Det sier kanskje mer om kritikerne enn om boka.', 'Как автор заметки относится к той критике?', 'Считает, что критики ошиблись', ['Согласен с критиками', 'Считает, что книгу зря изучают в школе', 'Жалеет, что писатель продолжил писать']],
    ['Selv om avtalen ble undertegnet i mars, trer den ikke i kraft før begge parlamentene har godkjent den. Det kan ta tid, for i det ene landet er det valg til høsten.', 'Почему договор ещё не действует?', 'Его должны одобрить оба парламента', ['Его ещё не подписали', 'Одна из стран отказалась от него', 'Он вступит в силу в марте']]
  ] },
  c1: { gap: [
    ['Det var hun ___ tok ordet først.', 'som', ['der', 'hvem', 'at'], 'Выделено подлежащее: det var … som', 'utbrytning'],
    ['Slike uttrykk lar seg sjelden ___ ordrett.', 'oversette', ['oversettes', 'oversatt', 'å oversette'], 'La seg + инфинитив без å', 'laseg'],
    ['Han fikk endelig ___ avhandlingen.', 'levert', ['leverende', 'leverte', 'å levere'], 'Få + форма как после har: довёл до конца', 'laseg'],
    ['___ markedet falle, vil mange tape penger.', 'Skulle', ['Hvis', 'Dersom', 'Om'], 'Условие без hvis: Skulle … falle', 'betingelse'],
    ['Rapporten tar ikke høyde ___ usikkerheten.', 'for', ['til', 'på', 'av'], 'Ta høyde for: учитывать', 'formell'],
    ['Hun har ord på ___ for å være streng.', 'seg', ['henne', 'sin', 'selv'], 'Ha ord på seg for: иметь репутацию', 'refleksiv'],
    ['Spørsmålet er ___ tiltaket faktisk virker.', 'hvorvidt', ['hvilket', 'hvoretter', 'dersom'], 'Ли, книжное: hvorvidt', 'formell'],
    ['Han ble ___ og stirre ut av vinduet.', 'sittende', ['sitte', 'sittet', 'sittes'], 'Bli + форма на -ende', 'laseg'],
    ['Du har ___ ikke glemt at vi har møte?', 'vel', ['vel om', 'jo at', 'ellers nok'], 'Просим подтвердить: vel', 'smaord'],
    ['Avtalen er bindende, ___ må begge parter følge den.', 'følgelig', ['ettersom', 'hvorvidt', 'enskjønt'], 'Следовательно: følgelig, дальше сразу глагол', 'formell'],
    ['Han nøyde seg ___ å riste på hodet.', 'med', ['av', 'til', 'om'], 'Nøye seg med: ограничиться чем-то', 'refleksiv'],
    ['Forslaget er vel ___ viktig som det forrige.', 'så', ['for', 'enn', 'mer'], 'Vel så … som: не менее, чем', 'gradering']
  ], read: [
    ['Det er fristende å lese dagbøkene som et vitnesbyrd om epoken. Men forfatteren skrev for ettertiden og visste det. Det hun utelater, er derfor minst like talende som det hun forteller.', 'На что обращает внимание автор?', 'Важно и то, о чём в дневниках умолчали', ['Дневники передают эпоху точно, хотя написаны просто', 'Дневники не предназначались для чужих глаз', 'Дневники слишком коротки, чтобы делать выводы']],
    ['Ministeren sa seg lei for at uttalelsen «kunne oppfattes» som nedlatende. Noen beklagelse av selve innholdet kom han derimot ikke med.', 'Что сделал министр?', 'Извинился за впечатление, но не за сами слова', ['Признал вину и попросил прощения за каждое слово', 'Отказался отвечать, но пообещал разобраться', 'Заявил, что таких слов не говорил']],
    ['Tiltaket ble markedsført som en forenkling. For dem som skal fylle ut skjemaene, har det snarere betydd at arbeidet er flyttet enn at det er blitt borte.', 'Какой вывод следует из текста?', 'Работы не стало меньше, её переложили на других', ['Анкеты отменили, и работать стало легче', 'Мера упростила жизнь всем, кто заполняет анкеты', 'Мера хорошая, но о ней почти никто не узнал']],
    ['At få klager, tas gjerne til inntekt for at ordningen fungerer. Det kan like gjerne skyldes at de som rammes, ikke vet at de har klagerett.', 'Что имеет в виду автор?', 'Мало жалоб ещё не значит, что всё хорошо', ['Раз жалоб мало, система работает как надо', 'Люди жалуются часто, но не по делу', 'Права жаловаться у этих людей нет по закону']]
  ] }
};
