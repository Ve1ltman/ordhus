/* Правила уровней B1, B2 и C1. Разметка та же, что в grammar.js */
GRAMMAR.push(
{ id: 'hadde', lvl: 'b1', group: 'Глаголы', title: 'Hadde gjort: раньше прошлого', about: 'Что случилось до другого события', body: `
Рассказ идёт в прошедшем времени: *kom, så, spiste*. Если что-то случилось ещё раньше, нужно *hadde* и форма, которая стоит после *har*.
| Сейчас и до этого | Jeg er trøtt fordi jeg har jobbet. |
| Тогда и до этого | Jeg var trøtt fordi jeg hadde jobbet. |
- Da vi kom, hadde toget gått. = Когда мы пришли, поезд уже ушёл.
- Hun fortalte at hun hadde mistet nøkkelen. = Она рассказала, что потеряла ключ.
## Чужие слова в прошлом
После *sa, trodde, fortalte* время сдвигается назад.
| Он говорит | Jeg er syk. |
| Мы пересказываем | Han sa at han var syk. |
| Он говорит | Jeg skal komme. |
| Мы пересказываем | Han sa at han skulle komme. |
! По-русски мы говорим «он сказал, что болен» в настоящем времени. По-норвежски нужно прошедшее: *Han sa at han var syk.*`, quiz: [
['Da jeg kom hjem, ___ de allerede spist.', 'hadde', ['har', 'er', 'ble'], 'Поели раньше, чем я пришёл: hadde spist'],
['Hun sa at hun ___ trøtt.', 'var', ['er', 'være', 'har'], 'После sa время сдвигается: var'],
['Vi kunne ikke betale fordi vi hadde ___ lommeboka.', 'glemt', ['glemte', 'glemmer', 'glemme'], 'После hadde та же форма, что после har'],
['Han lovet at han ___ ringe.', 'skulle', ['skal', 'har', 'skullet'], 'Skal в пересказе прошлого становится skulle']] },
{ id: 'refleksiv', lvl: 'b1', group: 'Глаголы', title: 'Глаголы с seg', about: 'Føle seg, glede seg, sette seg', body: `
Русское «-ся» прирастает к глаголу и не меняется. В норвежском это отдельное слово, и оно меняется по лицам.
| jeg | gleder meg |
| du | gleder deg |
| han, hun, de | gleder seg |
| vi | gleder oss |
| dere | gleder dere |
- Jeg gleder meg til ferien. = Я жду отпуска с радостью.
- De har giftet seg. = Они поженились.
## Где стоит seg
В вопросе и после обстоятельства подлежащее идёт раньше.
- Føler du deg bedre? = Тебе лучше?
- I går satte vi oss ved vinduet. = Вчера мы сели у окна.
## Не у всех совпадает
| å skynde seg | торопиться |
| å slappe av | расслабляться (без seg) |
| å begynne | начинаться (без seg) |
| å hvile | отдыхать (без seg) |
! *Han vasker seg* значит, что он моется сам. *Han vasker ham* говорит уже о другом человеке.`, quiz: [
['Jeg gleder ___ til helgen.', 'meg', ['seg', 'jeg', 'min'], 'Jeg … meg'],
['Vi må skynde ___!', 'oss', ['seg', 'vi', 'vår'], 'Vi … oss'],
['Hvordan føler du ___ i dag?', 'deg', ['seg', 'du', 'din'], 'Du … deg'],
['De giftet ___ i fjor.', 'seg', ['dem', 'de', 'sin'], 'De … seg']] },
{ id: 'partikkel', lvl: 'b1', group: 'Глаголы', title: 'Глагол и маленькое слово', about: 'Slå på, finne ut, ta med', body: `
Слова *på, av, opp, ut, med* рядом с глаголом меняют его смысл, как русские приставки.
| å slå på | включать |
| å slå av | выключать |
| å finne ut | выяснять |
| å gi opp | сдаваться |
| å ta med | брать с собой |
| å høres ut | звучать (казаться) |
- Kan du slå av lyset? = Можешь выключить свет?
- Vi fant ut at det var stengt. = Мы выяснили, что закрыто.
## Куда ставить местоимение
Короткое местоимение встаёт между глаголом и маленьким словом.
| Предмет назван | Slå på radioen! |
| Местоимение | Slå den på! |
! Ударение падает на маленькое слово: *Jeg tar på jakka*. А в *Jeg tror på deg* ударный глагол, потому что *på* здесь простой предлог.`, quiz: [
['Det er mørkt. Kan du slå ___ lyset?', 'på', ['opp', 'med', 'til'], 'Slå på: включить'],
['Ikke gi ___! Du er snart i mål.', 'opp', ['av', 'ut', 'på'], 'Gi opp: сдаться'],
['Radioen er for høy. Slå ___, er du snill.', 'den av', ['av den', 'av det', 'av denne'], 'Местоимение перед частицей: slå den av'],
['Det blir kaldt på turen. Husk å ta ___ varme klær.', 'med', ['av', 'ut', 'til'], 'Ta med: взять с собой']] },
{ id: 'infinitiv', lvl: 'b1', group: 'Глаголы', title: 'Å, for å или ничего', about: 'Что стоит перед инфинитивом', body: `
| После чего | Что нужно | Пример |
| kan, må, vil, skal, bør | без å | Jeg må gå. |
| la | без å | La meg hjelpe. |
| liker, prøver, begynner, glemmer | å | Jeg prøver å sove. |
| зачем, с какой целью | for å | Jeg ringer for å bestille. |
## For å отвечает на «зачем»
- Hun sparer for å kjøpe hus. = Она копит, чтобы купить дом.
- Vi gikk tidlig for å rekke bussen. = Мы вышли рано, чтобы успеть на автобус.
## После предлога
Там, где в русском «о том, чтобы» или деепричастие, норвежский ставит предлог и *å*.
- Han gikk uten å si noe. = Он ушёл, ничего не сказав.
- Jeg er redd for å fly. = Я боюсь летать.
! *Å* и *og* звучат почти одинаково. Проверка: если второе слово можно поставить в прошедшее время, пиши *og*: *Han satt og leste.*`, quiz: [
['Jeg dro til byen ___ møte en venn.', 'for å', ['å', 'og', 'til'], 'Цель: for å'],
['Kan du ___ meg?', 'hjelpe', ['å hjelpe', 'hjelper', 'for å hjelpe'], 'После kan инфинитив без å'],
['Hun gikk uten ___ si ha det.', 'å', ['og', 'for å', 'at'], 'Uten å: не сделав чего-то'],
['Vi satt ___ snakket hele kvelden.', 'og', ['å', 'for å', 'at'], 'Два действия в прошедшем времени: og']] },
{ id: 'passiv', lvl: 'b2', group: 'Глаголы', title: 'Страдательный залог', about: 'Blir bygd, bygges, er bygd', body: `
Когда важно, что сделано, а не кем, есть три способа.
| Как | Когда | Пример |
| bli + форма как после har | одно событие | Huset ble bygd i 1920. |
| глагол на -s | правило, инструкция, после модальных | Døra åpnes klokka ni. |
| være + форма как после har | готовый результат | Butikken er stengt. |
- Boka ble skrevet på to måneder. = Книгу написали за два месяца.
- Søknaden må sendes innen fredag. = Заявку нужно отправить до пятницы.
## Кто сделал
Если исполнителя всё-таки называют, перед ним стоит *av*.
- Bildet er malt av Munch. = Картину написал Мунк.
## Прошедшее на -s
Встречается редко, обычно только у глаголов вроде *finnes: fantes* и *synes: syntes*. В остальных случаях говорят *ble*.
! *Det snakkes norsk her* и русское «здесь говорят по-норвежски» решают одну задачу: исполнитель не важен. Слово «они» в переводе не нужно.`, quiz: [
['Kirken ___ bygd i 1850.', 'ble', ['har', 'blitt', 'ville'], 'Событие в прошлом: ble bygd'],
['Skjemaet må ___ i dag.', 'sendes', ['sender', 'sendt', 'å sendes'], 'После må удобна форма на -s'],
['Sangen er skrevet ___ en ukjent forfatter.', 'av', ['fra', 'med', 'ved'], 'Исполнитель вводится словом av'],
['Dørene ___ automatisk hver kveld.', 'lukkes', ['lukket seg av', 'lukke', 'er lukke'], 'Повторяется каждый вечер: форма на -s']] },
{ id: 'indirekte', lvl: 'b2', group: 'Предложение', title: 'Косвенный вопрос', about: 'Jeg vet ikke om, hva som, hvor', body: `
Вопрос внутри предложения перестаёт быть вопросом: порядок слов обычный, подлежащее впереди глагола.
| Прямой вопрос | Hvor bor han? |
| Внутри предложения | Jeg vet ikke hvor han bor. |
## Да или нет: om
- Vet du om banken er åpen? = Ты знаешь, открыт ли банк?
- Hun spurte om jeg hadde tid. = Она спросила, есть ли у меня время.
## Когда вопросительное слово само подлежащее
Тогда после него добавляют *som*.
| Прямой вопрос | Hvem ringte? |
| Внутри предложения | Jeg vet ikke hvem som ringte. |
- Ingen forstod hva som skjedde. = Никто не понял, что произошло.
! *Hvis* не годится для «ли». «Не знаю, придёт ли он» будет *Jeg vet ikke om han kommer.*`, quiz: [
['Jeg lurer på ___ han kommer.', 'om', ['hvis', 'at', 'når som'], '«Ли» это om'],
['Vet du hvor ___?', 'toget går fra', ['går toget fra', 'fra toget går', 'går fra toget'], 'Внутри предложения подлежащее впереди глагола'],
['Vi vet ikke ___ tok pengene.', 'hvem som', ['hvem', 'som', 'hvem at'], 'Вопросительное слово как подлежащее требует som'],
['Hun spurte hvorfor jeg ___ hadde ringt.', 'ikke', ['ingen', 'aldri ikke', 'nei'], 'В придаточном ikke стоит перед глаголом']] },
{ id: 'betingelse', lvl: 'b2', group: 'Предложение', title: 'Если бы: hvis и hadde', about: 'Реальное и нереальное условие', body: `
| Что имеем в виду | Условие | Следствие |
| может случиться | Hvis det regner, | blir vi hjemme. |
| сейчас не так | Hvis jeg hadde tid, | ville jeg reise. |
| уже не изменить | Hvis jeg hadde visst det, | ville jeg ha ringt. |
Русское «бы» передают прошедшим временем и словом *ville*.
- Hvis jeg var deg, ville jeg spurt. = На твоём месте я бы спросил.
## Без hvis
В письменной речи *hvis* часто убирают, а глагол ставят первым.
- Hadde jeg visst det, ville jeg ha kommet. = Знай я это, я бы пришёл.
- Får du tid, kan du ringe. = Будет время, позвони.
## Короткая форма
После *ville* слово *ha* можно пропустить: *ville ha kommet* и *ville kommet* равноправны.
! После *hvis* не ставят *ville* там, где по-русски «если бы»: *Hvis jeg hadde penger*, а не *Hvis jeg ville ha penger*.`, quiz: [
['Hvis jeg ___ rik, ville jeg kjøpt en båt.', 'var', ['er', 'ville være', 'blir'], 'Нереальное условие: прошедшее время'],
['___ jeg visst det, ville jeg ha ventet.', 'Hadde', ['Har', 'Ville', 'Hvis'], 'Без hvis глагол выходит вперёд'],
['Hvis du hadde spurt, ___ jeg ha hjulpet deg.', 'ville', ['vil', 'hadde', 'skal'], 'Следствие: ville ha + форма как после har'],
['Hvis det regner i morgen, ___ hjemme.', 'blir vi', ['vi blir', 'ville vi bli', 'vi ble'], 'Реальное условие, после придаточного сразу глагол']] },
{ id: 'bindeord', lvl: 'b2', group: 'Предложение', title: 'Слова, которые связывают мысли', about: 'Derfor, likevel, selv om, til tross for', body: `
Одни слова соединяют предложения и меняют порядок, другие вводят придаточное, третьи требуют существительного.
| Слово | Значение | Что дальше |
| derfor | поэтому | сразу глагол |
| likevel | всё-таки | сразу глагол |
| dessuten | кроме того | сразу глагол |
| selv om | хотя | придаточное: ikke перед глаголом |
| til tross for | несмотря на | существительное |
| på grunn av | из-за | существительное |
- Det regnet. Likevel gikk vi ut. = Шёл дождь. Всё же мы вышли.
- Selv om det regnet, gikk vi ut. = Хотя шёл дождь, мы вышли.
- Til tross for regnet gikk vi ut. = Несмотря на дождь, мы вышли.
## Imidlertid
Книжное «однако». Чаще стоит после глагола: *Prisen er imidlertid høy.*
! *Fordi* и *på grunn av* не взаимозаменяемы: *fordi det regnet*, но *på grunn av regnet*.`, quiz: [
['Han var syk. ___ kom han på jobb.', 'Likevel', ['Selv om', 'Fordi', 'Til tross for'], 'Отдельное предложение, дальше глагол: likevel'],
['___ dårlig vær ble konserten en suksess.', 'Til tross for', ['Selv om', 'Likevel', 'Fordi'], 'Перед существительным: til tross for'],
['Vi ble hjemme ___ stormen.', 'på grunn av', ['fordi', 'derfor', 'selv om'], 'Перед существительным: på grunn av'],
['Billettene var dyre. Derfor ___ ingen.', 'kjøpte vi', ['vi kjøpte', 'å kjøpe vi', 'vi kjøper'], 'После derfor сразу глагол']] },
{ id: 'utbrytning', lvl: 'c1', group: 'Стиль', title: 'Det er … som: выделить главное', about: 'Усилительный оборот вместо ударения', body: `
По-русски главное слово выделяют голосом или переносят в конец. Норвежский вынимает его и ставит в рамку *det er … som*.
| Обычно | Kari ringte i går. |
| Важно, кто | Det var Kari som ringte i går. |
| Важно, когда | Det var i går Kari ringte. |
- Det er deg jeg tenker på. = Именно о тебе я думаю.
- Det var ikke prisen som avgjorde. = Решила вовсе не цена.
## Когда som можно убрать
Если выделено не подлежащее, *som* пропускают: *Det er boka (som) jeg leter etter.* Если выделено подлежащее, *som* обязательно.
## Вопрос
- Hvem var det som ringte? = Кто это звонил?
- Hva er det du mener? = Что именно ты имеешь в виду?
! После обстоятельства времени и места *som* не ставят: *Det var i Bergen vi møttes.*`, quiz: [
['Det var broren min ___ laget maten.', 'som', ['at', 'hvem', 'der'], 'Выделено подлежащее, som обязательно'],
['Det var i Tromsø ___.', 'vi møttes', ['som vi møttes', 'møttes vi', 'hvor møttes vi'], 'После места som не нужно, порядок обычный'],
['Hva er ___ du leter etter?', 'det', ['den', 'som', 'at'], 'Hva er det …: что именно'],
['Det er ikke pengene ___ er problemet.', 'som', ['det', 'hva', 'de'], 'Выделено подлежащее pengene']] },
{ id: 'smaord', lvl: 'c1', group: 'Стиль', title: 'Jo, vel, nok, da', about: 'Маленькие слова, которые меняют тон', body: `
Они стоят там же, где *ikke*, и показывают отношение говорящего. Ударения на них нет.
| Слово | Что добавляет | Пример |
| jo | ты и сам знаешь, ведь | Du kjenner jo ham. |
| vel | наверное, ведь так? | Du kommer vel i kveld? |
| nok | скорее всего | Det går nok bra. |
| visst | кажется, говорят | Han er visst syk. |
| da | ну же, же | Kom igjen, da! |
- Det er jo stengt i dag. = Сегодня же закрыто.
- Hun har nok glemt det. = Она, наверное, забыла.
- De har visst flyttet. = Они вроде бы переехали.
## Чем отличаются nok и vel
*Nok* успокаивает: говорящий почти уверен. *Vel* просит подтвердить.
! С ударением эти слова значат другое: *Jeg har nok* это «мне хватает», а *Jo!* это ответ на вопрос с отрицанием.`, quiz: [
['Ikke bekymre deg. Det går ___ bra.', 'nok', ['visst', 'jo ikke', 'vel ikke'], 'Успокаиваем: nok'],
['Du har ___ ikke glemt nøkkelen?', 'vel', ['visst nok', 'jo', 'da nok'], 'Просим подтвердить: vel'],
['Han er ___ syk, sier de på jobben.', 'visst', ['vel ikke', 'da', 'jo da'], 'Знаем с чужих слов: visst'],
['Vi kan ikke gå inn. Det er ___ stengt på søndager, det vet du.', 'jo', ['vel', 'visst', 'nok ikke'], 'Собеседник и сам это знает: jo']] },
{ id: 'formell', lvl: 'c1', group: 'Стиль', title: 'Книжный и разговорный', about: 'Одна мысль в письме и в речи', body: `
| В разговоре | В документе |
| hvis | dersom |
| men | imidlertid |
| om | vedrørende, angående |
| og | samt |
| fordi | ettersom, da |
| å sette i gang | å iverksette |
| få | motta |
- Dersom du ønsker å klage, må det skje skriftlig. = Если вы хотите подать жалобу, это нужно сделать письменно.
- Vi viser til brev av 3. mai. = Ссылаемся на письмо от 3 мая.
## Существительные вместо глаголов
Канцелярский стиль превращает действие в предмет: *foreta en vurdering* вместо *vurdere*. Норвежские ведомства сами просят писать проще, это называется *klarspråk*.
## Обращение
Почти ко всем обращаются на *du*, даже в письме из банка. *De* осталось в старых текстах.
! *Da* в значении «поскольку» стоит только в письменной речи. В разговоре *da* почти всегда «когда» или «тогда».`, quiz: [
['Какое слово книжнее, чем hvis?', 'dersom', ['når', 'om at', 'enn'], 'Dersom значит то же, что hvis'],
['Søknaden må inneholde navn, adresse ___ fødselsdato.', 'samt', ['også', 'imidlertid', 'ettersom'], 'Samt: а также, соединяет части перечня'],
['Как проще сказать «foreta en vurdering»?', 'vurdere', ['vurderes', 'verdifull', 'vende om'], 'Глагол вместо существительного'],
['Vi viser ___ brevet ditt av 3. mai.', 'til', ['på', 'om', 'for'], 'Vise til: ссылаться на']] },
{ id: 'laseg', lvl: 'c1', group: 'Стиль', title: 'La seg gjøre, få gjort', about: 'Возможность и результат без kan', body: `
| Оборот | Смысл | Пример |
| la seg + инфинитив | поддаваться, быть возможным | Det lar seg gjøre. |
| få + форма как после har | суметь, довести до конца | Jeg fikk ikke sove, men jeg fikk lest boka. |
| bli + причастие на -ende | остаться в состоянии | Han ble stående. |
- Problemet lar seg lett løse. = Проблема легко решается.
- Vi fikk endelig ryddet kjelleren. = Мы наконец-то разобрали подвал.
- Hun ble sittende ved vinduet. = Она так и осталась сидеть у окна.
## Få меняет смысл
| Han fikk reparert bilen. | ему починили или он сумел починить |
| Han fikk bilen reparert. | машину ему починили |
| Du får vente. | придётся подождать |
| Får jeg se? | можно посмотреть? |
! *La seg* не то же самое, что *la*: *La meg være* значит «оставь меня в покое».`, quiz: [
['Dette lar ___ ikke forklare på to minutter.', 'seg', ['det', 'oss', 'sin'], 'La seg + инфинитив: поддаваться'],
['Jeg fikk endelig ___ brevet.', 'skrevet', ['skrive', 'å skrive', 'skrev'], 'Få + форма как после har: довёл до конца'],
['Vi ble ___ og prate til midnatt.', 'sittende', ['sitte', 'sittet', 'å sitte'], 'Bli + форма на -ende'],
['Det er fullt i dag. Du ___ komme tilbake i morgen.', 'får', ['lar', 'blir', 'har'], 'Får с инфинитивом: придётся']] }
);
