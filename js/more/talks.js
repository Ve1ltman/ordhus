/* Разговоры: один на тему. Первая строка: название | где и с кем | имя собеседника | рисунок.
   < реплика собеседника | перевод
   > верный ответ | перевод | неверный | неверный | почему */
const TALKS = {};
const talk = (id, s) => {
  const [head, ...lines] = s.trim().split('\n'), [ru, about, who, pic] = head.split('|');
  TALKS[id] = { id, ru, about, who, pic, lines: lines.map(l => { const p = l.slice(2).split('|'); return l[0] === '<' ? { no: p[0], ru: p[1] } : { me: true, no: p[0], ru: p[1], wrong: [p[2], p[3]], note: p[4] }; }) };
};
talk('hilsen', `Новая соседка|Ты встречаешь на лестнице соседку. Её зовут Kari.|Kari|dame
< Hei! Er du den nye naboen?|Привет! Это ты въезжаешь к нам?
> Ja, det er meg. Jeg flyttet inn i går.|Да, я. Переезд был вчера.|Ja, det er deg. Du flyttet inn i går.|Nei, jeg er ikke sulten.|О себе говорят jeg и meg, а du и deg это «ты» и «тебя».
< Så hyggelig! Jeg heter Kari. Hva heter du?|Как приятно! Меня зовут Кари. А тебя?
> Jeg heter Alex. Hyggelig å møte deg!|Меня зовут Алекс. Приятно познакомиться!|Jeg er heter Alex.|Jeg har Alex.|Глагол å hete значит «зваться», поэтому er рядом с ним не нужен.
< I like måte! Hvor kommer du fra?|Взаимно! Откуда ты?
> Jeg kommer fra Polen.|Я из Польши.|Jeg kommer til Polen.|Jeg bor ikke langt unna.|Hvor … fra спрашивает, откуда ты. В ответе тоже нужен предлог fra.
< Du snakker godt norsk allerede!|Ты уже хорошо говоришь по-норвежски!
> Tusen takk! Jeg lærer litt hver dag.|Большое спасибо! Я учу понемногу каждый день.|Vær så god! Jeg lærer litt hver dag.|Nei takk, jeg er mett.|На похвалу отвечают takk. Vær så god говорит тот, кто что-то даёт.
< Så flott! Bare ring på hvis du trenger noe.|Здорово! Просто позвони в дверь, если что-то понадобится.`);
talk('familie', `Фотография на столе|Коллега Jonas рассматривает твою семейную фотографию.|Jonas|mann
< For et fint bilde! Er dette familien din?|Какая красивая фотография! Это твоя семья?
> Ja, det er foreldrene mine og søstera mi.|Да, это мои родители и сестра.|Ja, det er foreldrene min og søstera mitt.|Ja, jeg liker å ta bilder.|Foreldrene это много людей, поэтому mine. Слово ei søster женского рода: søstera mi.
< Hun ligner på deg! Hvor gammel er hun?|Она на тебя похожа! Сколько ей лет?
> Hun er tjuefem år.|Ей двадцать пять лет.|Hun har tjuefem år.|Hun er fra Bergen.|О возрасте говорят с глаголом å være: hun er tjuefem år.
< Bor hun i Norge?|Она живёт в Норвегии?
> Nei, men hun kommer på besøk til sommeren.|Нет, но летом она приедет в гости.|Nei, men hun kom på besøk til sommeren.|Ja, hun er veldig snill.|Til sommeren это будущее лето. О будущем можно говорить в настоящем времени: hun kommer.
< Så koselig! Har dere mye kontakt?|Как здорово! Вы много общаетесь?
> Ja, vi ringer hverandre hver søndag.|Да, мы созваниваемся каждое воскресенье.|Ja, vi ringer seg hver søndag.|Ja, vi har en bil.|Hverandre значит «друг друга».
< Hils henne fra meg neste gang!|Передавай ей привет от меня в следующий раз!`);
talk('hus', `Квартира внаём|Ты смотришь квартиру. Хозяйка Berit показывает комнаты.|Berit|bestemor
< Velkommen! Her er leiligheten.|Добро пожаловать! Вот квартира.
> Takk! Skal jeg ta av meg skoene?|Спасибо! Мне снять обувь?|Takk! Skal jeg ta på meg skoene?|Takk! Er skoene dine nye?|Ta av seg значит снять, ta på seg надеть. В норвежских домах обувь снимают.
< Ja takk, det er fint. Dette er stua.|Да, пожалуйста. Это гостиная.
> Så lys og koselig! Hvor mange rom er det?|Какая светлая и уютная! Сколько здесь комнат?|Så lys og koselig! Hvor mye rom er det?|Så lys og koselig! Hvor er det rom?|Комнаты можно сосчитать, поэтому hvor mange. Hvor mye говорят о том, что не считают: о деньгах, воде, времени.
< Det er to soverom, kjøkken og bad.|Две спальни, кухня и ванная.
> Hvor mye koster leia i måneden?|Сколько стоит аренда в месяц?|Hvor gammel er leia?|Når koster leia i måneden?|О цене спрашивают hvor mye koster.
< Tolv tusen kroner, og strøm er inkludert.|Двенадцать тысяч крон, электричество включено.
> Det høres bra ut. Når kan jeg flytte inn?|Звучит хорошо. Когда можно въехать?|Det høres bra ut. Når jeg kan flytte inn?|Det høres bra ut. Når kan jeg flytte ut?|В вопросе глагол стоит сразу после вопросительного слова: når kan jeg. Въехать это flytte inn.
< Leiligheten er ledig fra første mars.|Квартира свободна с первого марта.`);
talk('mat', `Заказ в кафе|Ты заказываешь обед. За стойкой Ola.|Ola|kokk
< Hei! Hva vil du ha?|Привет! Что будешь?
> Hei! Jeg vil gjerne ha fiskesuppe.|Привет! Мне, пожалуйста, рыбный суп.|Hei! Jeg vil gjerne fiskesuppe ha.|Hei! Jeg er fiskesuppe.|Jeg vil gjerne ha это вежливая просьба, глагол ha стоит перед едой.
< Vil du ha noe å drikke?|Что-нибудь попить?
> Ja takk, et glass vann.|Да, пожалуйста, стакан воды.|Ja takk, en vann glass.|Nei takk, et glass vann.|Glass среднего рода: et glass. Предлог «чего» не нужен: et glass vann.
< Er du allergisk mot noe?|У тебя есть на что-нибудь аллергия?
> Ja, jeg tåler ikke nøtter.|Да, мне нельзя орехи.|Ja, jeg liker nøtter veldig godt.|Ja, jeg ikke tåler nøtter.|Tåle значит переносить. Ikke стоит после глагола: jeg tåler ikke.
< Det går bra, det er ingen nøtter i suppa. Spiser du her?|Всё в порядке, орехов в супе нет. Поешь здесь?
> Ja, jeg spiser her. Kan jeg betale med kort?|Да, здесь. Можно заплатить картой?|Ja, jeg spiser her. Kan jeg betale på kart?|Nei, jeg tar den med. Kan jeg sitte her?|Платят med kort. Et kart это географическая карта.
< Selvfølgelig. Det blir hundre og førti kroner.|Конечно. С тебя сто сорок крон.`);
talk('skole', `На курсе норвежского|На перемене с тобой заговаривает Sofie. Она тоже учит норвежский.|Sofie|jente
< Synes du at norsk er vanskelig?|Тебе кажется, что норвежский трудный?
> Litt, men det er gøy også.|Немного, но ещё и весело.|Litt, men det er vanskelig også.|Litt, men jeg er ferdig med skolen.|Men противопоставляет: сначала трудность, потом что-то хорошее.
< Enig! Har du gjort leksene til i dag?|Согласна! Уроки на сегодня готовы?
> Ja, men jeg forsto ikke oppgave tre.|Да, но третье задание осталось непонятным.|Ja, men jeg forstår ikke i går.|Ja, men jeg ikke forsto oppgave tre.|Ikke стоит после глагола. Forsto это прошедшее время от å forstå.
< Ikke jeg heller. Skal vi spørre læreren?|Я тоже. Спросим учителя?
> God idé! Skal vi øve sammen etterpå?|Хорошая идея! Позанимаемся потом вместе?|God idé! Skal vi øvde sammen etterpå?|God idé! Jeg har ikke tid til å lære.|После skal нужен инфинитив без å: skal vi øve.
< Gjerne! Jeg har tid til klokka fire.|С удовольствием! У меня есть время до четырёх.
> Supert, da møtes vi på biblioteket.|Отлично, тогда встретимся в библиотеке.|Supert, da vi møtes på biblioteket.|Supert, da møtes vi i går.|После da в начале предложения глагол идёт раньше подлежащего: da møtes vi.
< Fint! Vi sees der.|Хорошо! Увидимся там.`);
talk('jobb', `Собеседование|Ты хочешь работать в кафе. Разговор ведёт начальница Anne.|Anne|sjef
< Velkommen! Fortell litt om deg selv.|Добро пожаловать! Расскажи немного о себе.
> Jeg har jobbet på kafé i to år.|У меня два года работы в кафе.|Jeg har jobbe på kafé i to år.|Jeg har vondt i ryggen.|После har нужна третья форма глагола: har jobbet.
< Så bra! Hvorfor vil du jobbe hos oss?|Отлично! Почему ты хочешь работать у нас?
> Fordi jeg liker å snakke med folk.|Потому что мне нравится общаться с людьми.|Fordi jeg like snakker med folk.|Fordi jeg trenger ferie.|После liker второй глагол ставят с å: liker å snakke.
< Kan du jobbe i helgene?|Ты можешь работать по выходным?
> Ja, men ikke hver helg.|Да, но не каждые выходные.|Ja, men ikke alle helg.|Ja, jeg sover i helgene.|Hver helg это «каждые выходные». После alle нужно множественное число: alle helger.
< Det er helt i orden. Har du noen spørsmål?|Это совершенно нормально. Есть вопросы?
> Ja. Når kan jeg begynne?|Да. Когда можно начать?|Ja. Når kan jeg slutte?|Ja. Hvor mange er klokka?|Begynne значит начинать, slutte заканчивать или увольняться.
< Gjerne på mandag. Vi ringer deg i morgen.|Лучше в понедельник. Мы позвоним тебе завтра.`);
talk('fritid', `Планы на выходные|Друг Emil зовёт тебя провести субботу вместе.|Emil|gutt
< Hva skal du gjøre på lørdag?|Что делаешь в субботу?
> Jeg har ingen planer ennå.|Пока никаких планов.|Jeg har ikke planer noen ennå.|Jeg gjorde ingenting i går.|Ingen planer значит «никаких планов».
< Vil du bli med på skitur?|Пойдёшь с нами на лыжах?
> Gjerne, men jeg er ikke så flink til å gå på ski.|С радостью, но я не очень хорошо катаюсь.|Gjerne, men jeg er ikke så flink å gå på ski.|Nei takk, jeg elsker å gå på ski.|Говорят flink til å и дальше глагол.
< Det gjør ingenting. Vi går sakte.|Ничего страшного. Мы пойдём медленно.
> Så fint! Hva må jeg ta med?|Отлично! Что взять с собой?|Så fint! Hva må jeg å ta med?|Så fint! Når må jeg ta med?|После må нет å. Hva это «что», når «когда».
< Varme klær og litt mat. Vi møtes klokka ti.|Тёплую одежду и немного еды. Встречаемся в десять.
> Den er grei! Vi sees på lørdag.|Договорились! Увидимся в субботу.|Den er grei! Vi sees i lørdag.|Den er dyr! Vi sees på lørdag.|О будущем дне говорят på lørdag. Den er grei это разговорное «договорились».
< Gleder meg!|Жду с нетерпением!`);
talk('by', `Как пройти в музей|Ты в чужом городе и останавливаешь прохожую.|Forbipasserende|bestemor
> Unnskyld, hvor er museet?|Извините, где музей?|Takk, hvor er museet?|Unnskyld, hvem er museet?|Чтобы обратиться к незнакомому человеку, говорят unnskyld.
< Gå rett fram og ta til venstre ved kirka.|Иди прямо и поверни налево у церкви.
> Til venstre ved kirka. Er det langt?|Налево у церкви. Это далеко?|Til høyre ved kirka. Er det langt?|Til venstre ved kirka. Er det dyrt?|Venstre это лево, høyre право. Повторить дорогу вслух полезно: сразу видно, всё ли понято.
< Nei, det tar ti minutter å gå.|Нет, пешком десять минут.
> Går det buss dit også?|А автобус туда ходит?|Går det buss der også?|Hvor bor bussen?|Dit это «туда», der «там». Автобус идёт куда? Dit.
< Ja, buss nummer tolv. Holdeplassen er der borte.|Да, двенадцатый. Остановка вон там.
> Tusen takk for hjelpen!|Большое спасибо за помощь!|Tusen takk til hjelpen!|Hjelp! Hjelp!|Благодарят takk for.
< Bare hyggelig! God tur!|Не за что! Хорошей дороги!`);
talk('butikk', `Куртка не подошла|Ты хочешь обменять куртку. Тебе помогает продавщица Linn.|Linn|dame
< Hei! Kan jeg hjelpe deg?|Здравствуй! Могу помочь?
> Ja, jeg vil gjerne bytte denne jakka.|Да, я хочу обменять эту куртку.|Ja, jeg vil gjerne kjøpe denne jakka igjen.|Ja, jeg vil gjerne bytte dette jakka.|Bytte значит обменять. Слово jakke женского или мужского рода, поэтому denne.
< Hva er galt med den?|Что с ней не так?
> Den er for liten. Har dere en større?|Она мала. Есть побольше?|Den er for liten. Har dere en mindre?|Den er for stor. Har dere en større?|Liten это маленький, større больше, mindre меньше.
< Vi har den i large. Vil du prøve?|Есть размер L. Примеришь?
> Ja takk. Hvor er prøverommet?|Да, спасибо. Где примерочная?|Ja takk. Hvor er kassa?|Nei takk. Hvor er prøverommet?|Примеряют одежду в prøverommet, а kassa это касса.
< Rett bak deg. Har du kvitteringen?|Прямо за тобой. Чек есть?
> Ja, her er den.|Да, вот он.|Ja, her er det.|Nei, jeg betaler kontant.|Kvitteringen мужского рода, вместо него говорят den.
< Flott, da ordner vi det.|Отлично, сейчас всё оформим.`);
talk('helse', `Запись к врачу|Ты звонишь в поликлинику. Отвечает секретарь.|Legekontoret|dame
< Legekontoret, hei. Hva gjelder det?|Врачебный кабинет, здравствуйте. Что случилось?
> Hei! Jeg vil gjerne bestille time.|Здравствуйте! Я хочу записаться на приём.|Hei! Jeg vil gjerne bestille klokke.|Hei! Jeg vil gjerne bestille pizza.|Приём у врача это en time, а записаться å bestille time.
< Hva er problemet?|Что беспокоит?
> Jeg har vondt i halsen og feber.|Болит горло, и температура.|Jeg er vondt i halsen og feber.|Jeg har hatt en fin helg.|О боли говорят ha vondt i: jeg har vondt i halsen.
< Hvor lenge har du vært syk?|Как давно болеешь?
> Jeg har vært syk i fire dager.|Я болею четыре дня.|Jeg har vært syk for fire dager.|Jeg er syk på fire dager.|Сколько это длится, показывает i: i fire dager. For fire dager siden значит «четыре дня назад».
< Du kan komme i dag klokka halv tre. Passer det?|Можно прийти сегодня в половине третьего. Подходит?
> Ja, det passer fint. Takk!|Да, подходит. Спасибо!|Ja, det passer på deg. Takk!|Ja, klokka er tre.|Det passer fint отвечают, когда время удобно. Halv tre это 14:30.
< Fint, da sees vi. God bedring!|Хорошо, до встречи. Поправляйся!`);
talk('natur', `Поход в горы|Ты идёшь в горы с Ingrid. Утром она смотрит прогноз.|Ingrid|jente
< Har du sjekket været?|Прогноз уже известен?
> Ja, det skal bli sol, men kaldt.|Да, будет солнце, но холодно.|Ja, det skal blir sol, men kaldt.|Ja, jeg liker været.|После skal нужен инфинитив: skal bli.
< Da må vi kle oss godt. Har du med mat?|Тогда надо хорошо одеться. Еда с собой?
> Ja, jeg har smurt noen brødskiver.|Да, бутерброды уже готовы.|Ja, jeg har spist alt allerede.|Ja, jeg smører i morgen.|Har smurt значит, что бутерброды уже готовы.
< Flott! Turen tar omtrent fem timer.|Отлично! Поход займёт около пяти часов.
> Er stien bratt?|Тропа крутая?|Er stien sulten?|Hvor bratt stien er?|Bratt это «крутой», так говорят о склоне и тропе.
< Litt på slutten. Vi tar mange pauser.|Немного в конце. Будем часто отдыхать.
> Og hvis været blir dårlig, snur vi.|А если погода испортится, повернём назад.|Og hvis været blir dårlig, vi snur.|Og hvis været blir dårlig, går vi høyere.|Когда предложение начинается с hvis, в главной части сначала глагол: snur vi.
< Akkurat! Det er ingen skam å snu.|Точно! Повернуть назад не стыдно.`);
talk('verden', `Регистрация на рейс|Ты в аэропорту у стойки регистрации.|Ansatt|sjef
< Hei! Kan jeg få se passet ditt?|Здравствуйте! Можно ваш паспорт?
> Ja, vær så god.|Да, пожалуйста.|Ja, takk for sist.|Ja, ha det bra.|Когда что-то передают, говорят vær så god.
< Takk. Har du bagasje å sjekke inn?|Спасибо. Багаж сдаёте?
> Ja, én koffert. Sekken tar jeg med om bord.|Да, один чемодан. Рюкзак беру с собой.|Ja, et koffert. Sekken tar jeg med om bord.|Ja, én koffert. Sekken jeg tar med om bord.|Слово koffert мужского рода: en koffert. После sekken в начале идёт глагол: sekken tar jeg.
< Vil du sitte ved vinduet eller midtgangen?|Место у окна или у прохода?
> Ved vinduet, takk.|У окна, пожалуйста.|På vinduet, takk.|Under vinduet, takk.|Ved значит «у, рядом с».
< Flyet går fra gate tjueto.|Вылет от выхода двадцать два.
> Når må jeg være der?|Когда надо там быть?|Hvor må jeg være der?|Når må jeg å være der?|О времени спрашивают når. После må нет å.
< Senest klokka kvart på åtte. God tur!|Не позже без четверти восемь. Счастливого пути!`);
talk('folelser', `Подруга расстроена|Nora грустная, и ты хочешь её поддержать.|Nora|jente
> Du virker litt lei deg. Har det skjedd noe?|Ты какая-то грустная. Что-то случилось?|Du virker litt lei deg. Har det skjer noe?|Du er lei av meg. Har det skjedd noe?|Lei seg значит расстроенный, а lei av то, что надоело. После har третья форма: har skjedd.
< Ja, jeg kranglet med søstera mi i går.|Да, я вчера поссорилась с сестрой.
> Så kjedelig. Vil du snakke om det?|Как жаль. Хочешь поговорить об этом?|Så kjedelig. Vil du snakke på det?|Så morsomt. Vil du snakke om det?|Så kjedelig говорят не только о скуке, но и в знак сочувствия. Говорить о чём-то: snakke om.
< Hun sa at jeg aldri hører på henne.|Она сказала, что я никогда её не слушаю.
> Jeg forstår at du ble såret.|Понимаю, что тебе стало обидно.|Jeg forstår at ble du såret.|Jeg forstår at du aldri hører på henne.|После at порядок слов прямой: at du ble.
< Kanskje hun har litt rett også.|Может, она отчасти и права.
> Kanskje du kan ringe henne og si unnskyld?|Может, позвонишь ей и извинишься?|Kanskje du kan ringe til hun og si unnskyld?|Kanskje du burde krangle mer?|После глагола говорят henne, а hun бывает только подлежащим.
< Ja, det skal jeg gjøre. Takk for at du lyttet.|Да, так и сделаю. Спасибо за поддержку.`);
talk('okonomi', `Звонок хозяину квартиры|В квартире нет горячей воды. Ты звонишь хозяину.|Huseieren|mann
< Hallo, det er Berg.|Алло, Берг слушает.
> Hei, det er leietakeren din. Varmtvannet virker ikke.|Здравствуйте, это ваш жилец. Нет горячей воды.|Hei, det er leietakeren din. Varmtvannet arbeider ikke.|Hei, jeg er varmt vann.|О технике говорят virke или fungere. Arbeide это о людях.
< Å nei. Siden når har det vært borte?|О нет. С какого времени её нет?
> Siden i går kveld.|Со вчерашнего вечера.|For i går kveld.|I to dager siden.|Siden указывает начало: siden i går. Длительность показывает i: i to dager.
< Jeg kan sende noen på torsdag.|Я могу прислать мастера в четверг.
> Det er for lenge å vente. Er det mulig før?|Это слишком долго. Можно раньше?|Det er for lang å vente. Er det mulig før?|Det er fint. Er det mulig etter neste uke?|О времени говорят lenge, о длине lang. Før значит раньше.
< Jeg skal se hva jeg kan gjøre.|Посмотрю, что можно сделать.
> Takk. Ifølge kontrakten er det jo du som har ansvaret.|Спасибо. По договору ведь отвечаете вы.|Takk. Ifølge kontrakten er det jo jeg som har ansvaret.|Takk. Jeg vil ha kontrakten tilbake.|Конструкция det er du som выделяет, кто именно отвечает. Jo смягчает: «ведь».
< Det stemmer. Rørleggeren kommer i morgen tidlig.|Верно. Сантехник придёт завтра утром.`);
talk('ferie', `Бронь пропала|Ты приезжаешь в гостиницу, а номера нет.|Resepsjonisten|sjef
< God kveld! Hva kan jeg hjelpe med?|Добрый вечер! Чем могу помочь?
> Jeg har bestilt et rom for to netter.|У меня забронирован номер на две ночи.|Jeg har bestilt et rom i to netter siden.|Jeg har bestilte et rom for to netter.|После har третья форма: har bestilt. Срок брони: for to netter.
< Jeg finner dessverre ikke navnet ditt.|К сожалению, не нахожу вашего имени.
> Det var rart. Jeg fikk en bekreftelse på e-post.|Странно. Мне пришло подтверждение по почте.|Det var rart. Jeg får en bekreftelse i går på e-post.|Det var hyggelig. Da går jeg hjem.|О том, что уже случилось: fikk. На странную новость отвечают det var rart.
< Kan du vise meg den?|Можете показать?
> Ja, et øyeblikk, så skal jeg finne den fram.|Да, минутку, сейчас найду.|Ja, et øyeblikk, så skal jeg finner den fram.|Ja, et øye, så skal jeg finne den fram.|Et øyeblikk это мгновение, et øye глаз. После skal инфинитив: finne.
< Å, beklager! Vi har skrevet feil dato.|О, извините! Мы записали не ту дату.
> Det går bra. Har dere et ledig rom likevel?|Ничего страшного. Свободный номер всё-таки есть?|Det går bra. Har dere et ledig rom fordi?|Det går bra. Har dere et opptatt rom likevel?|Likevel значит «всё-таки». Ledig это свободный, opptatt занятый.
< Ja, og frokosten spanderer vi.|Да, и завтрак за наш счёт.`);
talk('medier', `Правда или выдумка|Друг Henrik прислал тебе странную новость.|Henrik|gutt
< Har du sett saken jeg delte?|Тебе попалась новость, которой я поделился?
> Ja, men jeg tviler på at den er sann.|Да, но я сомневаюсь, что это правда.|Ja, men jeg tviler at den er sann på.|Ja, men jeg tror at den er sann.|Сомневаться: tvile på at. Men требует противоположной мысли.
< Hvorfor det? Alle skriver om den.|Почему? Все об этом пишут.
> Fordi det ikke står hvem som er kilden.|Потому что не указано, кто источник.|Fordi det står ikke hvem som er kilden.|Fordi kilden er vann.|После fordi слово ikke встаёт перед глаголом: fordi det ikke står.
< Hm, det la jeg ikke merke til.|Хм, этого я не заметил.
> Overskriften er laget for at folk skal klikke.|Заголовок сделан, чтобы люди нажимали.|Overskriften er laget for å folk skal klikke.|Overskriften er klikket for at folk skal lage.|Для того, чтобы кто-то другой что-то сделал: for at. For å ставят перед инфинитивом.
< Du har nok rett. Burde jeg slette den?|Пожалуй, так и есть. Мне её удалить?
> Ja, eller i hvert fall skrive at den er usikker.|Да, или хотя бы напиши, что она не проверена.|Ja, eller i hvert fall skrive at den usikker er.|Nei, del den med enda flere.|I hvert fall значит «по крайней мере».
< God idé. Jeg gjør det med en gang.|Хорошая мысль. Сделаю сразу.`);
talk('miljo', `Сортировка мусора|Ты впервые выносишь мусор. Соседка Tone объясняет порядок.|Tone|dame
< Oi, plasten skal ikke i den dunken.|Ой, пластик не в этот бак.
> Beklager! Hvor skal den være?|Извините! А куда его?|Beklager! Hvem skal den være?|Beklager! Hvor skal det var?|Hvor спрашивает о месте. После skal инфинитив være.
< I den blå posen. Matavfall går i den grønne.|В синий пакет. Пищевые отходы в зелёный.
> Og hva gjør jeg med glass?|А что делать со стеклом?|Og hva gjør jeg på glass?|Og hvem gjør jeg med glass?|Gjøre med значит «делать с чем-то».
< Glass leverer du nede ved butikken.|Стекло сдают внизу у магазина.
> Kan jeg levere batterier der også?|Батарейки там тоже принимают?|Kan jeg levere batterier dit også?|Kan jeg lever batterier der også?|Сдают где? Der. После kan инфинитив: levere.
< Nei, batterier leverer du inne i butikken.|Нет, батарейки сдают внутри, в самом магазине.
> Takk, nå har jeg lært noe nytt.|Спасибо, теперь буду знать.|Takk, nå har jeg lærer noe nytt.|Takk, nå kaster jeg alt sammen.|После har третья форма: har lært.
< Det tar litt tid, men det blir fort en vane.|Нужно немного времени, но быстро входит в привычку.`);
talk('arbeidsliv', `Разговор о нагрузке|У тебя слишком много работы, и ты говоришь об этом с начальником.|Lederen|sjef
< Du ville snakke med meg?|У тебя ко мне разговор?
> Ja, jeg har hatt veldig mye å gjøre i det siste.|Да, в последнее время у меня очень много работы.|Ja, jeg har hatt veldig mange å gjøre i det siste.|Ja, jeg hadde veldig mye å gjøre i morgen.|I det siste значит «в последнее время» и требует перфекта: har hatt.
< Hva tar mest tid?|Что отнимает больше всего времени?
> Rapportene. Jeg rekker ikke å bli ferdig før fristen.|Отчёты. Я не успеваю к сроку.|Rapportene. Jeg rekker ikke bli ferdig før fristen å.|Rapportene. De er alltid korte og lette.|Rekke å значит «успевать что-то сделать».
< Ville det hjelpe om noen andre tok noen av dem?|Поможет, если часть возьмёт кто-то другой?
> Ja, det ville vært til stor hjelp.|Да, это бы очень помогло.|Ja, det vil var til stor hjelp.|Nei, jeg vil ha flere rapporter.|Вежливое предположение: det ville vært.
< Da snakker jeg med Mona. Noe mer?|Тогда я поговорю с Моной. Что-то ещё?
> Kunne jeg jobbe hjemmefra på fredager?|Можно мне по пятницам работать из дома?|Kunne jeg jobber hjemmefra på fredager?|Kunne jeg slutte å jobbe på mandager?|Kunne звучит мягче, чем kan. После него инфинитив: jobbe.
< Ja, vi kan prøve det i en måned.|Да, попробуем месяц.`);
talk('samfunn', `Спор о выборах|Коллега Silje спрашивает, идёшь ли ты голосовать.|Silje|dame
< Skal du stemme ved lokalvalget?|Будешь голосовать на местных выборах?
> Ja, jeg har bodd her lenge nok til å ha stemmerett.|Да, я живу здесь достаточно давно, чтобы иметь право голоса.|Ja, jeg har bodd her nok lenge for å ha stemmerett.|Ja, jeg bodde her i morgen.|Nok стоит после прилагательного или наречия: lenge nok til å.
< Så bra! Mange unge lar være å stemme.|Здорово! Многие молодые не голосуют.
> De tror kanskje at det ikke nytter.|Возможно, они думают, что это ничего не даёт.|De tror kanskje at det nytter ikke.|De nytter kanskje at det ikke tror.|После at слово ikke идёт перед глаголом: at det ikke nytter.
< Hva er viktigst for deg?|Что для тебя важнее всего?
> Skolen, og at folk har råd til å bo her.|Школы и чтобы людям было по карману здесь жить.|Skolen, og at folk har råd å bo her.|Skolen, og at folk har lov til å fryse.|Ha råd til å значит «иметь средства на что-то».
< Partiene lover jo det samme hele gjengen.|Партии ведь все обещают одно и то же.
> Derfor leser jeg hva de faktisk har stemt for.|Поэтому я читаю, за что они на самом деле голосовали.|Derfor jeg leser hva de faktisk har stemt for.|Derfor leser jeg hva de har spist.|После derfor сначала глагол: derfor leser jeg.
< Det burde flere gjøre.|Так стоило бы делать многим.`);
talk('vitenskap', `Можно ли верить исследованию|Вы с Amir обсуждаете статью про кофе.|Amir|mann
< Ny forskning viser at kaffe forlenger livet!|Новое исследование показывает, что кофе продлевает жизнь!
> Hvor mange deltok i undersøkelsen?|Сколько человек участвовало?|Hvor mye deltok i undersøkelsen?|Hvor mange drakk du i går?|Людей считают: hvor mange. Участвовать: delta i.
< Bare førti personer, tror jeg.|Всего сорок, кажется.
> Det er altfor få til å trekke en sikker konklusjon.|Это слишком мало для уверенного вывода.|Det er altfor lite til å trekke en sikker konklusjon på.|Det er mer enn nok til å være helt sikker.|Få говорят о том, что считают, lite об остальном. Делать вывод: trekke en konklusjon.
< Men resultatet var tydelig.|Но результат был явный.
> Det kan likevel skyldes andre forhold.|Он всё же может объясняться другими причинами.|Det kan likevel skylder andre forhold.|Det kan likevel drikke andre forhold.|Skyldes значит «объясняться чем-то», после kan инфинитив не меняется.
< Som for eksempel hva?|Например, какими?
> At de som drikker kaffe, kanskje også beveger seg mer.|Тем, что любители кофе, может быть, и двигаются больше.|At de som drikker kaffe, kanskje også beveger hun mer.|At kaffe er svart.|Å bevege seg возвратный глагол: de beveger seg.
< Godt poeng. Jeg skal lese hele artikkelen.|Хорошая мысль. Прочитаю статью целиком.`);
talk('kunst', `После выставки|Вы с Live выходите из галереи.|Live|jente
< Nå, hva syntes du?|Ну, как тебе?
> Jeg ble overrasket over hvor sterke fargene var.|Меня удивило, какими яркими были краски.|Jeg ble overrasket av hvor sterke var fargene.|Jeg ble overrasket over prisen på kaffe.|Overrasket over, а в придаточном прямой порядок: hvor sterke fargene var.
< Jeg skjønte ikke det store bildet i midten.|Я не поняла большую картину в середине.
> Kanskje det ikke er meningen at vi skal forstå alt.|Может, и не предполагается, что мы всё поймём.|Kanskje det er ikke meningen at vi skal forstå alt.|Kanskje det er meningen at vi skal sove.|После kanskje в начале порядок как в придаточном: det ikke er.
< Sant nok. Hva likte du best?|И то правда. Что понравилось больше всего?
> Portrettene. De uttrykker så mye med få strøk.|Портреты. В них так много выражено несколькими мазками.|Portrettene. De uttrykker så mye med lite strøk.|Portrettene. De henger på veggen hjemme hos meg.|Мазки можно сосчитать, поэтому få strøk.
< Enig! Skal vi ta en kaffe og diskutere videre?|Согласна! Возьмём кофе и поговорим ещё?
> Gjerne, så lenge du ikke analyserer koppen.|С удовольствием, если ты не начнёшь анализировать чашку.|Gjerne, så lenge du analyserer ikke koppen.|Gjerne, jeg hater kaffe.|Så lenge вводит придаточное, ikke стоит перед глаголом.
< Det kan jeg ikke love!|Этого не обещаю!`);
talk('rett', `Заявление о краже|У тебя украли велосипед. Ты в полиции.|Politibetjenten|politi
< Hva har skjedd?|Что случилось?
> Jeg vil anmelde et tyveri. Sykkelen min er stjålet.|Я хочу заявить о краже. У меня украли велосипед.|Jeg vil anmelde et tyveri. Sykkelen min er stjeler.|Jeg vil anbefale et tyveri. Sykkelen min er stjålet.|Anmelde значит подать заявление, anbefale советовать. Страдательный залог: er stjålet.
< Når oppdaget du at den var borte?|Когда обнаружилась пропажа?
> Da jeg kom ut fra jobben, rundt klokka fem.|По дороге с работы, около пяти.|Når jeg kom ut fra jobben, rundt klokka fem.|Hvis jeg kommer ut fra jobben, rundt klokka fem.|О событии, которое было один раз, говорят da, о повторяющемся når.
< Var den låst?|Он был пристёгнут?
> Ja, låsen var kuttet over.|Да, замок перекусили.|Ja, låsen hadde kuttet over.|Nei, nøkkelen er i kjøleskapet.|С замком что-то сделали, поэтому страдательный залог: var kuttet.
< Har du noen mistanke om hvem det kan være?|Есть подозрения, кто это мог быть?
> Nei, men det henger et kamera over døra.|Нет, но над дверью висит камера.|Nei, men det et kamera henger over døra.|Ja, det var nok et uhell.|Det henger et kamera: после det сразу глагол.
< Bra, da ber vi om å få se opptakene.|Хорошо, мы запросим записи.`);
talk('livsstil', `Совет врача|Ты плохо спишь и идёшь к врачу.|Legen|lege
< Hva kan jeg hjelpe deg med?|Чем могу помочь?
> Jeg har slitt med å sove de siste ukene.|Последние недели я плохо сплю.|Jeg har slitt å sove de siste ukene.|Jeg har sovet godt de siste ukene.|Slite med å значит «мучиться с чем-то».
< Har du endret noen vaner i det siste?|Привычки в последнее время менялись?
> Jeg har begynt å jobbe sent om kvelden.|Теперь я работаю допоздна.|Jeg har begynt jobbe sent i kvelden.|Jeg har begynt å jobbe sent i morgen.|Begynne å и инфинитив. По вечерам: om kvelden.
< Det kan forklare en del. Drikker du mye kaffe?|Это многое объясняет. Много кофе пьёшь?
> Ja, dessverre. Jeg burde nok kutte ned.|Да, к сожалению. Наверное, стоит сократить.|Ja, dessverre. Jeg burde nok kutte opp.|Ja, dessverre. Jeg burde nok drikke mer.|Kutte ned значит сократить, kutte opp нарезать.
< Prøv det, og legg bort telefonen en time før du sover.|Попробуй, и убирай телефон за час до сна.
> Skal jeg komme tilbake hvis det ikke blir bedre?|Прийти снова, если лучше не станет?|Skal jeg komme tilbake hvis det blir ikke bedre?|Skal jeg komme tilbake hvis jeg blir frisk?|После hvis слово ikke идёт перед глаголом: hvis det ikke blir.
< Ja, bestill en ny time om tre uker.|Да, запишись снова через три недели.`);
talk('meninger', `Вежливый спор|Mats считает, что всем надо вернуться в офис. Ты не согласен.|Mats|mann
< Jeg mener at alle bør være på kontoret hver dag.|Я считаю, что все должны быть в офисе каждый день.
> Jeg skjønner hva du mener, men jeg er ikke helt enig.|Понимаю твою мысль, но думаю немного иначе.|Jeg skjønner hva mener du, men jeg er ikke helt enig.|Du tar helt feil, og det vet alle.|В косвенном вопросе прямой порядок: hva du mener. Резкое du tar feil в Норвегии звучит грубо.
< Hvorfor ikke? Samarbeidet blir jo bedre.|Почему? Работа вместе ведь идёт лучше.
> Det kommer an på hva slags arbeid man gjør.|Это зависит от того, какая работа.|Det kommer fra hva slags arbeid man gjør.|Det kommer an til hva slags arbeid man gjør.|Komme an på значит «зависеть от».
< Kan du gi et eksempel?|Можешь привести пример?
> Når jeg skriver rapporter, trenger jeg ro.|Когда я пишу отчёты, мне нужна тишина.|Når jeg skriver rapporter, jeg trenger ro.|Da jeg skriver rapporter, trenger jeg ro.|Повторяющееся действие: når. Дальше сначала глагол: trenger jeg.
< Det har du for så vidt rett i.|Пожалуй, в этом что-то есть.
> Kanskje vi kan møtes på midten: tre dager i uka?|Может, сойдёмся посередине: три дня в неделю?|Kanskje kan vi møtes i halv: tre dager i uka?|Kanskje du kan gi deg med en gang?|Møtes på midten значит пойти на компромисс.
< Det kunne jeg leve med.|Меня бы это устроило.`);
talk('akademisk', `Встреча с научным руководителем|Ты показываешь план работы. Руководитель задаёт вопросы.|Veilederen|professor
< Problemstillingen din er interessant, men vid.|Твоя постановка вопроса интересная, но широкая.
> Jeg har vurdert å avgrense den til perioden etter 2000.|Я думаю ограничить её временем после 2000 года.|Jeg har vurdert avgrense den på perioden etter 2000.|Jeg har vurdert å utvide den til hele verdenshistorien.|Vurdere å и инфинитив. Ограничить чем-то: avgrense til.
< Det høres fornuftig ut. Hvilken metode tenker du å bruke?|Звучит разумно. Какой метод хочешь использовать?
> Jeg heller mot intervjuer framfor en spørreundersøkelse.|Я склоняюсь к интервью, а не к анкетам.|Jeg heller på intervjuer framfor en spørreundersøkelse av.|Jeg heller kaffe i koppen.|Helle mot значит склоняться к чему-то. Framfor: вместо, предпочтительнее чем.
< Hvordan vil du sikre at funnene er gyldige?|Как ты обеспечишь достоверность результатов?
> Ved å sammenholde dem med tidligere forskning.|Сопоставлю их с прежними исследованиями.|Ved sammenholde dem med tidligere forskning.|Ved å la være å lese tidligere forskning.|Ved å и инфинитив отвечает на вопрос «каким способом».
< Bra. Vær også åpen om svakhetene ved studien.|Хорошо. Говори открыто и о слабых местах работы.
> Ja, utvalget er lite, og det må jeg ta forbehold om.|Да, выборка мала, и это надо оговорить.|Ja, utvalget er lite, og det må jeg ta forhold til.|Ja, utvalget er lite, men det sier jeg ikke til noen.|Ta forbehold om значит сделать оговорку.
< Utmerket. Send meg et utkast innen fredag.|Превосходно. Пришли черновик до пятницы.`);
talk('sprak', `Что значит это выражение|Ты слышишь незнакомое выражение и спрашиваешь Guro.|Guro|dame
< Sjefen var visst på bærtur igjen i dag.|Начальник, похоже, сегодня опять «ходил по ягоды».
> Plukket han bær i arbeidstiden?|Он собирал ягоды в рабочее время?|Plukker han bær i går i arbeidstiden?|Plukket han bær i arbeidstiden siden?|О прошлом спрашиваем plukket. Сейчас Guro объяснит, что дело не в ягодах.
< Nei, det betyr at han var helt på villspor!|Нет, это значит, что он совершенно не туда зашёл в рассуждениях!
> Å, så det er ikke bokstavelig ment.|А, значит, это не в прямом смысле.|Å, så det ikke er bokstavelig ment.|Å, så han er bokstavelig talt en bokstav.|Så в значении «значит» не меняет порядок слов: det er ikke.
< Nettopp. Har dere noe lignende på språket ditt?|Именно. В твоём языке есть похожее?
> Ja, men det lar seg ikke oversette ordrett.|Да, но дословно это не перевести.|Ja, men det lar ikke seg oversette ordrett.|Ja, men det lar meg ikke oversette ordrett.|Det lar seg ikke oversette: «это не поддаётся переводу», seg стоит перед ikke.
< Sånn er det ofte med de beste uttrykkene.|С лучшими выражениями часто так.
> Det er nettopp derfor jeg samler på dem.|Именно поэтому я их собираю.|Det er nettopp derfor samler jeg på dem.|Det er nettopp derfor jeg samler på de.|После det er derfor порядок прямой: jeg samler. После предлога dem, а не de.
< Da får du komme på bærtur med meg en dag!|Тогда как-нибудь пойдём «по ягоды» вместе!`);
talk('naringsliv', `Переговоры о цене|Ты покупаешь партию товара. Поставщик Vegard называет цену.|Vegard|mann
< Vi kan tilby dere fire hundre kroner per enhet.|Можем предложить четыреста крон за штуку.
> Det ligger dessverre over det vi hadde sett for oss.|К сожалению, это выше, чем мы рассчитывали.|Det ligger dessverre over det hadde vi sett for oss.|Det er altfor billig, vi betaler gjerne mer.|Se for seg значит представлять себе. В придаточном прямой порядок: det vi hadde sett.
< Hva hadde dere tenkt dere?|А на что вы рассчитывали?
> Hadde vi bestilt tusen enheter, hva ville prisen vært da?|Закажи мы тысячу штук, какой была бы цена?|Hadde vi bestille tusen enheter, hva ville prisen var da?|Hvis hadde vi bestilt tusen enheter, hva ville prisen vært da?|Условие без hvis: глагол встаёт первым, hadde vi bestilt.
< Da kunne vi gått ned til tre hundre og seksti.|Тогда мы могли бы снизить до трёхсот шестидесяти.
> Det begynner å ligne noe. Hva med leveringstiden?|Это уже на что-то похоже. А сроки поставки?|Det begynner å ligne på noen. Hva med leveringstiden?|Det er uaktuelt. Hva heter du?|Det begynner å ligne noe говорят, когда предложение становится приемлемым.
< Fire uker fra kontrakten er undertegnet.|Четыре недели с подписания договора.
> Forutsatt at dere holder fristen, har vi en avtale.|При условии, что вы уложитесь в срок, мы договорились.|Forutsatt at dere holder fristen, vi har en avtale.|Forutsett at dere holder fristen, har vi en avtale.|Forutsatt at значит «при условии, что». Дальше сначала глагол: har vi.
< Det kan dere stole på. Jeg sender utkastet i dag.|На это можно положиться. Черновик пришлю сегодня.`);
talk('historie', `Рассказ деда|Дед твоего друга, Olav, вспоминает детство.|Olav|bestefar
< Da jeg var liten, hadde vi ikke strøm på gården.|Когда я был маленьким, на хуторе не было электричества.
> Hvordan klarte dere dere om vinteren?|Как же вы справлялись зимой?|Hvordan klarte dere seg om vinteren?|Hvordan klarte dere dere på sommeren?|Å klare seg возвратный глагол: jeg klarer meg, dere klarer dere.
< Vi fyrte med ved og la oss tidlig.|Топили дровами и рано ложились.
> Det må ha vært et hardt liv.|Должно быть, жизнь была тяжёлая.|Det må var et hardt liv.|Det må være et hardt liv i morgen.|Предположение о прошлом: må ha vært.
< Vi tenkte ikke over det. Alle hadde det likt.|Мы об этом не задумывались. Все жили одинаково.
> Er det noe du savner fra den tiden?|Вам чего-то не хватает из того времени?|Er det noe savner du fra den tiden?|Er det noen du savner å glemme?|В придаточном прямой порядок: noe du savner.
< Ja, at folk hadde tid til hverandre.|Да, того, что у людей было время друг для друга.
> Det burde vi ta vare på, uansett hvor travle vi er.|Это стоило бы сохранить, как бы мы ни были заняты.|Det burde vi ta vare på, uansett hvor travle er vi.|Det vi burde ta vare på, uansett hvor travle vi er.|Uansett hvor и прямой порядок: uansett hvor travle vi er.
< Klokt sagt. Ta en kopp kaffe til!|Мудро сказано. Выпей ещё чашку!`);
talk('sinn', `Разговор о стрессе|Твой друг Sander устал и всё откладывает.|Sander|gutt
< Jeg får ikke gjort noen ting for tiden.|В последнее время у меня ничего не получается сделать.
> Det kjenner jeg meg igjen i.|Мне это знакомо.|Det kjenner jeg igjen meg i.|Det kjenner jeg ikke til deg.|Kjenne seg igjen i значит узнать себя в чём-то, meg стоит сразу после подлежащего.
< Jo mer jeg utsetter, desto verre blir det.|Чем больше я откладываю, тем хуже становится.
> Hva er det som gjør at du kvier deg?|Из-за чего ты не решаешься?|Hva er det som gjør at kvier du deg?|Hva er det som gjør at du gleder deg?|Å kvie seg значит не решаться, оттягивать неприятное.
< Jeg er vel redd for at det ikke blir bra nok.|Наверное, боюсь, что выйдет недостаточно хорошо.
> Det trenger ikke å være perfekt for å være godt.|Чтобы быть хорошим, не обязательно быть идеальным.|Det trenger å ikke være perfekt for å være godt.|Det må være perfekt, ellers kan du la være.|Trenger ikke å значит «не обязательно».
< Det er lettere sagt enn gjort.|Легче сказать, чем сделать.
> Hva om du bare setter av ti minutter i dag?|Что если выделить сегодня всего десять минут?|Hva om setter du bare av ti minutter i dag?|Hva om du bare setter på ti minutter i dag?|Sette av tid значит выделить время. После hva om порядок прямой.
< Ti minutter skal jeg vel klare.|Десять минут я, пожалуй, смогу.`);
talk('etikk', `Сказать или промолчать|Коллега Ida нашла ошибку в отчёте компании.|Ida|dame
< Tallene i rapporten er pyntet på. Hva gjør jeg?|Цифры в отчёте приукрашены. Что мне делать?
> Er du helt sikker, eller kan det være en misforståelse?|Ты совсем уверена или это может быть недоразумение?|Er du helt sikker, eller kan det er en misforståelse?|Er du helt sikker, eller kan det være en bursdag?|После kan инфинитив: kan det være.
< Jeg har sjekket tre ganger.|Я проверила три раза.
> Da bør du ta det opp med lederen din først.|Тогда сначала стоит поднять это перед начальником.|Da du bør ta det opp med lederen din først.|Da bør du ta det ned med lederen din først.|Ta opp значит поднять вопрос. После da сначала глагол: da bør du.
< Og hvis hun ber meg om å tie?|А если она попросит меня молчать?
> Loven gir deg rett til å varsle, uansett hva hun sier.|Закон даёт право сообщить, что бы она ни говорила.|Loven gir deg rett å varsle, uansett hva sier hun.|Loven gir deg plikt til å tie, uansett hva hun sier.|Rett til å и инфинитив. После uansett hva порядок прямой.
< Jeg er redd for å miste jobben.|Я боюсь потерять работу.
> Det forstår jeg. Skriv ned alt, så står du sterkere.|Понимаю. Запиши всё, так твоя позиция будет прочнее.|Det forstår jeg. Skriver ned alt, så står du sterkere.|Det forstår jeg. Glem alt, så står du sterkere.|Skriv это повелительная форма, у неё нет окончания. После så в значении «тогда» сначала глагол: så står du.
< Takk. Det var godt å få snakket om det.|Спасибо. Хорошо, что мы об этом поговорили.`);
