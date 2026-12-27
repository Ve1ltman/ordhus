/* Слух и речь в тесте уровня. ear: [что прочитает голос, вопрос, верно, [неверно]]; talk: [вопрос вслух, перевод] */
const ORAL = {
  a: { ear: [
    ['Jeg kommer litt senere i dag. Bussen er forsinket.', 'Почему человек опоздает?', 'Задерживается автобус', ['Он проспал', 'Он болеет', 'Он забыл о встрече']],
    ['Kan du kjøpe melk og egg på vei hjem?', 'О чём просят?', 'Купить продукты по дороге домой', ['Приготовить завтрак', 'Отвезти кого-то домой', 'Вернуть покупку в магазин']],
    ['Vi møtes foran kinoen klokka halv åtte.', 'Во сколько встреча?', 'В 19:30', ['В 20:30', 'В 18:30', 'В 20:00']],
    ['Gå rett fram og ta til venstre ved kirka.', 'Где повернуть налево?', 'У церкви', ['У магазина', 'У вокзала', 'У школы']],
    ['Broren min bor i Bergen, men han jobber i Oslo.', 'Где живёт брат?', 'В Бергене', ['В Осло', 'За границей', 'В деревне']],
    ['Jeg liker te, men jeg drikker ikke kaffe.', 'Что говорит человек?', 'Чай любит, кофе не пьёт', ['Кофе любит, чай не пьёт', 'Любит и чай, и кофе', 'Не любит ни чай, ни кофе']],
    ['Det regner i dag, men i morgen blir det sol.', 'Какая погода будет завтра?', 'Солнечная', ['Дождливая', 'Снежная', 'Ветреная']],
    ['Den blå jakka er fin, men den er for liten.', 'Что не так с курткой?', 'Она мала', ['Она дорогая', 'Она велика', 'Не нравится цвет']]
  ], talk: [
    ['Hva heter du, og hvor bor du?', 'Как тебя зовут и где ты живёшь?'],
    ['Hva liker du å gjøre på fritiden?', 'Чем ты любишь заниматься в свободное время?'],
    ['Hva spiser du til frokost?', 'Что ты ешь на завтрак?']
  ] },
  b1: { ear: [
    ['Jeg skulle egentlig trene i kveld, men jeg er så trøtt at jeg blir hjemme.', 'Что человек будет делать вечером?', 'Останется дома', ['Пойдёт на тренировку', 'Ляжет в больницу', 'Поедет к друзьям']],
    ['Husk å levere nøklene før du reiser. Du kan legge dem i postkassa.', 'Что сделать с ключами?', 'Положить в почтовый ящик', ['Отдать соседу', 'Взять с собой в поездку', 'Отправить по почте']],
    ['Vi har dessverre ingen ledige rom i helgen, men du kan få et rom fra mandag.', 'Когда есть свободный номер?', 'С понедельника', ['На выходных', 'Со вторника', 'Только через неделю']],
    ['Hun søkte på jobben fordi hun ville bruke språkene sine mer.', 'Почему она подала заявку?', 'Хотела чаще использовать языки', ['Там больше платят', 'Хотела работать ближе к дому', 'Её уволили']],
    ['Toget som skulle gått klokka ti, er innstilt. Neste avgang er klokka elleve.', 'Что случилось с десятичасовым поездом?', 'Его отменили', ['Он опаздывает на минуту', 'Он уже ушёл', 'Он отправится с другого пути']],
    ['Hvis du ikke blir frisk innen fredag, må du ringe legen igjen.', 'Когда нужно снова позвонить врачу?', 'Если к пятнице не станет лучше', ['Сегодня же', 'В пятницу в любом случае', 'Когда закончатся лекарства']],
    ['Filmen var bedre enn jeg trodde, selv om slutten var litt kjedelig.', 'Что человек думает о фильме?', 'Лучше, чем ожидал, но конец скучноват', ['Хуже, чем ожидал', 'Понравился только конец', 'Весь фильм был скучным']],
    ['Vi flyttet hit for tre år siden, og nå vil vi ikke bo noe annet sted.', 'Как им живётся на новом месте?', 'Нравится, уезжать не хотят', ['Хотят вернуться обратно', 'Собираются переехать через три года', 'Ещё не решили, где жить']]
  ], talk: [
    ['Hva gjorde du i helgen?', 'Что ты делал на выходных?'],
    ['Fortell om en reise du husker godt.', 'Расскажи о поездке, которую хорошо помнишь.'],
    ['Hvorfor lærer du norsk?', 'Почему ты учишь норвежский?']
  ] },
  b2: { ear: [
    ['Kommunen har utsatt byggingen av den nye skolen fordi prosjektet ble dyrere enn beregnet.', 'Почему стройку отложили?', 'Проект вышел дороже расчётов', ['Жители были против', 'Не нашли подрядчика', 'Школа больше не нужна']],
    ['Jeg er enig i at vi må spare, men ikke i at det er de yngste som skal betale for det.', 'С чем говорящий не согласен?', 'Что платить за экономию будут младшие', ['Что вообще нужно экономить', 'Что расходы выросли', 'Что решают старшие']],
    ['Selv om de fleste passasjerene var rolige, tok det nesten to timer før alle var ute av toget.', 'Как прошла эвакуация из поезда?', 'Спокойно, но долго', ['Быстро и спокойно', 'Быстро, но с паникой', 'Никого не выпустили']],
    ['Forskerne ble overrasket over at de som sov lengst, ikke var de som følte seg mest uthvilt.', 'Что удивило исследователей?', 'Кто спал дольше всех, не был самым отдохнувшим', ['Люди стали спать меньше', 'Кто спал мало, чаще болел', 'Долгий сон всем пошёл на пользу']],
    ['Kunden trakk klagen tilbake etter at butikken hadde beklaget og byttet varen.', 'Чем закончилась история с жалобой?', 'Покупатель её отозвал', ['Магазин её отклонил', 'Дело дошло до суда', 'Покупателю вернули деньги']],
    ['Hadde jeg visst at møtet ble så langt, ville jeg spist før jeg dro.', 'Что произошло на самом деле?', 'Человек не поел, а встреча затянулась', ['Человек поел перед встречей', 'Встречу отменили', 'Человек ушёл со встречи раньше']],
    ['Det er ikke mangel på søkere som er problemet, men at de slutter etter kort tid.', 'В чём трудность?', 'Люди быстро увольняются', ['Мало кто подаёт заявки', 'У заявителей нет опыта', 'Не хватает вакансий']],
    ['Boka har fått gode anmeldelser, men salget har foreløpig ikke tatt seg opp.', 'Как дела у книги?', 'Критикам нравится, но продаётся слабо', ['Хорошо продаётся, но критикам не нравится', 'Её пока не выпустили', 'Её сняли с продажи']]
  ], talk: [
    ['Bør sentrum være uten biler? Hvorfor?', 'Должен ли центр быть без машин? Почему?'],
    ['Hva er fordelene og ulempene med hjemmekontor?', 'Каковы плюсы и минусы работы из дома?'],
    ['Fortell om noe du har ombestemt deg om.', 'Расскажи, о чём ты изменил мнение.']
  ] },
  c1: { ear: [
    ['Det er forståelig at saken vekker sterke følelser, men det fritar oss ikke fra å undersøke hva som faktisk har skjedd.', 'К чему призывает говорящий?', 'Разобраться в фактах, несмотря на эмоции', ['Не обсуждать дело вовсе', 'Довериться чувствам', 'Признать дело закрытым']],
    ['Statsråden avviste ikke kritikken, men unnlot å nevne at rapporten hadde ligget på bordet hennes siden mai.', 'О чём министр умолчала?', 'Что отчёт давно у неё', ['Что она не согласна с критикой', 'Что отчёт ещё не готов', 'Что подаёт в отставку']],
    ['Ordningen var ment som et midlertidig tiltak, men ingen har siden tatt seg bryet med å avvikle den.', 'Что стало с временной мерой?', 'Действует до сих пор', ['Её отменили в срок', 'Её так и не ввели', 'Её заменили другой']],
    ['Jeg skal ikke påstå at planen er dårlig, men jeg har til gode å høre et godt argument for den.', 'Как говорящий относится к плану?', 'Сомневается в нём', ['Полностью поддерживает', 'Не знает о нём', 'Считает его лучшим из возможных']],
    ['At prisene faller, er ikke nødvendigvis godt nytt for dem som nettopp har kjøpt bolig.', 'Для кого падение цен может быть плохой новостью?', 'Для недавних покупателей жилья', ['Для тех, кто снимает жильё', 'Для тех, кто ищет первое жильё', 'Для всех одинаково']],
    ['Han fikk til slutt medhold, om enn av helt andre grunner enn dem han selv hadde anført.', 'Чем закончился спор?', 'Его признали правым, но по другим причинам', ['Он проиграл', 'Он отказался от своих доводов', 'Его доводы полностью приняли']],
    ['Det er snarere tidspunktet enn innholdet i forslaget som har skapt motstand.', 'Что вызвало сопротивление?', 'Время, когда предложение внесли', ['Содержание предложения', 'Автор предложения', 'Цена предложения']],
    ['Utstillingen er gjennomført ned til minste detalj, og kanskje er det nettopp derfor den etterlater meg uberørt.', 'Какое впечатление произвела выставка?', 'Безупречна, но не тронула', ['Небрежна, но трогает', 'Восхитила до слёз', 'Показалась незаконченной']]
  ], talk: [
    ['Hvor går grensen mellom ytringsfrihet og krenkelse?', 'Где граница между свободой слова и оскорблением?'],
    ['Kan man forstå en kultur uten å kunne språket?', 'Можно ли понять культуру, не зная языка?'],
    ['Er det alltid riktig å si sannheten?', 'Всегда ли правильно говорить правду?']
  ] }
};
