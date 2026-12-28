/* Уровень B2: шесть тем по 30 слов и по два текста */
TOPICS.push({ id: 'samfunn', lvl: 'b2', no: 'Samfunn og politikk', ru: 'Общество и политика', words: `
et samfunn|общество|n|samfunnet, samfunn, samfunnene|Samfunnet har endret seg mye.|Общество сильно изменилось.
en regjering|правительство|n|regjeringen, regjeringer, regjeringene|Regjeringen la fram budsjettet i dag.|Сегодня правительство представило бюджет.
et valg|выборы, выбор|n|valget, valg, valgene|Valget holdes i september.|Выборы проходят в сентябре.
en velger|избиратель|n|velgeren, velgere, velgerne|Mange velgere er fortsatt usikre.|Многие избиратели ещё не определились.
et parti|партия|n|partiet, partier, partiene|Partiet fikk flere stemmer enn ventet.|Партия получила больше голосов, чем ожидалось.
en myndighet|орган власти|n|myndigheten, myndigheter, myndighetene|Myndighetene advarer mot flom.|Власти предупреждают о наводнении.
en lov|закон|n|loven, lover, lovene|Loven gjelder for alle.|Закон действует для всех.
et forslag|предложение (идея)|n|forslaget, forslag, forslagene|Forslaget ble avvist av flertallet.|Предложение было отклонено большинством.
en debatt|дискуссия, дебаты|n|debatten, debatter, debattene|Debatten ble sendt på TV.|Дебаты показали по телевизору.
et flertall|большинство|n|flertallet, flertall, flertallene|Flertallet stemte for loven.|Большинство проголосовало за закон.
et mindretall|меньшинство|n|mindretallet, mindretall, mindretallene|Mindretallet må også bli hørt.|Меньшинство тоже должно быть услышано.
en innvandrer|иммигрант|n|innvandreren, innvandrere, innvandrerne|Kurset er gratis for nye innvandrere.|Для недавно приехавших курс бесплатный.
en velferd|благосостояние|n|velferden|Skattene betaler for velferden.|Налоги идут на социальное благополучие.
et demokrati|демократия|n|demokratiet, demokratier, demokratiene|Et demokrati trenger frie medier.|Демократии нужны свободные СМИ.
en likestilling|равноправие|n|likestillingen|Likestilling er et viktig mål.|Равноправие — важная цель.
en ulikhet|неравенство|n|ulikheten, ulikheter, ulikhetene|Ulikheten i samfunnet øker.|Неравенство в обществе растёт.
et vedtak|постановление, решение властей|n|vedtaket, vedtak, vedtakene|Du kan klage på vedtaket.|Это решение можно обжаловать.
en bistand|помощь, содействие|n|bistanden|Landet mottar bistand fra Norge.|Страна получает помощь от Норвегии.
å vedta|принимать (закон, решение)|v|vedtar, vedtok, har vedtatt|Stortinget vedtok loven i juni.|Стортинг принял закон в июне.
å innføre|вводить|v|innfører, innførte, har innført|Skolen innførte mobilforbud i høst.|Осенью школа ввела запрет на телефоны.
å styre|управлять|v|styrer, styrte, har styrt|Tre partier styrer kommunen sammen.|Коммуной вместе управляют три партии.
å kritisere|критиковать|v|kritiserer, kritiserte, har kritisert|Avisen kritiserte regjeringen hardt.|Газета жёстко раскритиковала правительство.
å foreslå|предлагать (идею)|v|foreslår, foreslo, har foreslått|Hun foreslo en annen løsning.|Она предложила другое решение.
å forhandle|вести переговоры|v|forhandler, forhandlet, har forhandlet|Partene forhandler fortsatt om lønn.|Стороны всё ещё ведут переговоры о зарплате.
å avskaffe|отменять, упразднять|v|avskaffer, avskaffet, har avskaffet|De vil avskaffe denne avgiften.|Они хотят отменить этот сбор.
å representere|представлять|v|representerer, representerte, har representert|Hun representerer et lite parti.|Она представляет небольшую партию.
politisk|политический|a|politisk, politiske|Vi unngår politiske diskusjoner hjemme.|Дома мы избегаем политических споров.
uavhengig|независимый|a|uavhengig, uavhengige|Domstolene skal være uavhengige.|Суды должны быть независимыми.
omstridt|спорный|a|omstridt, omstridte|Vindkraft er et omstridt tema.|Ветроэнергетика — спорная тема.
rettferdig|справедливый|a|rettferdig, rettferdige|Er dette en rettferdig fordeling?|Это справедливое распределение?
`, texts: [
{ no: 'Lokaldemokrati i praksis', ru: 'Местная демократия на деле', level: 2,
  text: `Da kommunen ville legge ned skolen i Vika, {reagerte|v|reagerer,reagere,reagert|~Рассказ в прошедшем времени: reagerte} innbyggerne kraftig. I {løpet|n|gang,tid,midten|i løpet av: в течение} av to uker samlet de over tusen underskrifter. De mente at vedtaket {bygde|v|bygge,bygd,byggende|bygge på: основываться на} på gamle tall, og at det dessuten {ville|v|villet,ville ha,å ville|Будущее в прошлом: ville} føre til lengre skolevei for de minste. På folkemøtet ble ordføreren {stilt|v|stille,stilte,stiller|Пассив с bli + перфектная форма: ble stilt} mange kritiske spørsmål. {Til tross for|p|På tross,Selv om,Trass i at|til tross for + существительное: несмотря на} dårlig økonomi valgte politikerne å utsette saken. {Enten|c|Både,Verken,Såvel|enten … eller: или … или} skolen blir bevart eller ikke, har innbyggerne vist {at|c|om,som,hvorvidt at|vise at: показать, что} det nytter å si fra.`,
  tr: 'Когда коммуна захотела закрыть школу в Вике, жители отреагировали резко. За две недели они собрали больше тысячи подписей. Они считали, что решение основано на старых цифрах и к тому же удлинит дорогу в школу для самых маленьких. На общем собрании мэру задали много критических вопросов. Несмотря на плохое состояние бюджета, политики решили отложить дело. Сохранят школу или нет, жители показали, что заявлять о себе имеет смысл.' },
{ no: 'Hvorfor betaler nordmenn skatten sin?', ru: 'Почему норвежцы платят налоги?', level: 3,
  text: `Sammenlignet {med|p|til,mot,av|sammenlignet med: по сравнению с} mange andre land er skattenivået i Norge høyt. Likevel viser undersøkelser at de fleste er villige {til|p|for,på,om|villig til å: готовый что-то сделать} å betale. En viktig forklaring er tilliten til myndighetene: Folk regner med at pengene {brukes|v|bruker,bruke,brukt|Пассив на -s: brukes, «используются»} til skoler, sykehus og pensjoner. En annen forklaring er åpenheten. {Hvem|pr|Hva,Som,Hvilken|Hvem som helst: кто угодно} som helst kan søke opp hva naboen tjente i fjor, {selv|d|selve,tross,likevel|selv om: хотя} om naboen får beskjed om hvem som har sett. Kritikerne hevder at høye skatter {gjør|v|lager,får,gir|gjøre det + прилагательное: делать каким-то} det mindre lønnsomt å arbeide. Tilhengerne {svarer|v|svarte på,svare,besvarer|svarer at: отвечают, что} at ingen klarer seg alene, og at velferden kommer alle til {gode|a|god,bra,beste|komme til gode: идти на пользу}.`,
  tr: 'По сравнению со многими другими странами уровень налогов в Норвегии высокий. Тем не менее опросы показывают, что большинство готово платить. Важное объяснение — доверие к властям: люди рассчитывают, что деньги идут на школы, больницы и пенсии. Другое объяснение — открытость. Кто угодно может посмотреть, сколько сосед заработал в прошлом году, хотя соседу сообщат, кто смотрел. Критики утверждают, что из-за высоких налогов работать менее выгодно. Сторонники отвечают, что в одиночку не справится никто и что общее благополучие идёт на пользу всем.' }
]});
TOPICS.push({ id: 'vitenskap', lvl: 'b2', no: 'Vitenskap og teknologi', ru: 'Наука и техника', words: `
en vitenskap|наука|n|vitenskapen, vitenskaper, vitenskapene|Vitenskapen gir ikke alltid svar.|Наука не всегда даёт ответы.
en forskning|научные исследования|n|forskningen|Forskningen krever tid og penger.|Научные исследования требуют времени и денег.
en forsker|исследователь, учёный|n|forskeren, forskere, forskerne|Forskeren presenterte nye tall.|Учёный представил новые данные.
et forsøk|попытка, опыт|n|forsøket, forsøk, forsøkene|Forsøket lyktes til slutt.|В конце концов попытка удалась.
en oppfinnelse|изобретение|n|oppfinnelsen, oppfinnelser, oppfinnelsene|Bindersen er ikke en norsk oppfinnelse.|Скрепка не норвежское изобретение.
en oppdagelse|открытие|n|oppdagelsen, oppdagelser, oppdagelsene|Oppdagelsen skjedde ved en tilfeldighet.|Открытие произошло случайно.
et resultat|результат|n|resultatet, resultater, resultatene|Resultatene blir publisert i mai.|Результаты опубликуют в мае.
en metode|метод|n|metoden, metoder, metodene|Metoden er enkel og billig.|Метод простой и дешёвый.
en hypotese|гипотеза|n|hypotesen, hypoteser, hypotesene|Hypotesen viste seg å stemme.|Гипотеза подтвердилась.
et bevis|доказательство|n|beviset, bevis, bevisene|Vi har ingen bevis for det.|У нас нет этому доказательств.
en utvikling|развитие|n|utviklingen|Utviklingen går veldig fort.|Развитие идёт очень быстро.
en egenskap|свойство, качество|n|egenskapen, egenskaper, egenskapene|Stoffet har spesielle egenskaper.|У этого вещества особые свойства.
en maskin|машина, станок|n|maskinen, maskiner, maskinene|Maskinen gjør jobben raskere.|Машина делает эту работу быстрее.
en programvare|программное обеспечение|n|programvaren|Programvaren må oppdateres jevnlig.|Программы нужно регулярно обновлять.
en celle|клетка|n|cellen, celler, cellene|Kroppen består av celler.|Тело состоит из клеток.
et stoff|вещество, ткань|n|stoffet, stoffer, stoffene|Stoffet er farlig å puste inn.|Это вещество опасно вдыхать.
en sammenheng|взаимосвязь|n|sammenhengen, sammenhenger, sammenhengene|Det er en klar sammenheng her.|Здесь есть явная связь.
å forske|вести исследования|v|forsker, forsket, har forsket|Hun forsker på havstrømmer.|Она исследует морские течения.
å undersøke|изучать, обследовать|v|undersøker, undersøkte, har undersøkt|Legen undersøkte kneet nøye.|Врач внимательно осмотрел колено.
å bevise|доказывать|v|beviser, beviste, har bevist|Han kunne ikke bevise påstanden.|Он не смог доказать это утверждение.
å utvikle|разрабатывать, развивать|v|utvikler, utviklet, har utviklet|Firmaet utvikler nye batterier.|Компания разрабатывает новые аккумуляторы.
å måle|измерять|v|måler, målte, har målt|De måler temperaturen hver time.|Температуру измеряют каждый час.
å erstatte|заменять, возмещать|v|erstatter, erstattet, har erstattet|Roboter kan ikke erstatte alle.|Роботы не могут заменить всех.
å beregne|вычислять, рассчитывать|v|beregner, beregnet, har beregnet|Programmet beregner den beste ruten.|Программа рассчитывает лучший маршрут.
å oppstå|возникать|v|oppstår, oppstod, har oppstått|Problemet oppstod i går kveld.|Проблема возникла вчера вечером.
å tyde på|указывать на, говорить о|v|tyder på, tydet på, har tydet på|Alt tyder på en teknisk feil.|Всё указывает на техническую ошибку.
kunstig|искусственный|a|kunstig, kunstige|Blomstene på bordet er kunstige.|Цветы на столе искусственные.
grundig|основательный, тщательный|a|grundig, grundige|Hun gjorde en grundig jobb.|Она проделала основательную работу.
avansert|сложный, продвинутый|a|avansert, avanserte|Utstyret er svært avansert.|Оборудование очень сложное.
betydelig|значительный|a|betydelig, betydelige|Kostnadene har økt betydelig.|Расходы значительно выросли.
`, texts: [
{ no: 'Osthøvelen', ru: 'Сырорезка', level: 2,
  text: `En varm sommerdag på 1920-tallet ergret snekkeren Thor Bjørklund {seg|pr|han,sin,ham|ergre seg over: досадовать на что-то} over matpakka. Osten var skåret i {så|d|slik,for å,veldig at|så … at: настолько … что} tykke skiver at de ikke smakte godt. Han forsøkte først med en kniv, {deretter|d|derfor,ettersom,derimot|deretter: затем} med en sag og til slutt med en høvel. Ideen {viste|v|syntes,så,fant|vise seg å være: оказаться} seg å være genial. I 1925 fikk han patent {på|p|for å,til,av|få patent på: получить патент на} en høvel som {kunne|v|kan å,kunnet,kunne å|~Прошедшее время модального глагола: kunne} brukes på hard ost. Produksjonen gikk tregt {til å begynne med|d|for å begynne,i å begynne,til begynnelse|til å begynne med: поначалу}, men snart fantes osthøvelen i nesten {hvert|pr|alle,hver,ethvert av|Et hjem, средний род: hvert} norsk hjem. I dag blir den brukt langt utenfor landets {grenser|n|grensen,grensene,grensa|После родительного падежа неопределённая форма: landets grenser}.`,
  tr: 'Жарким летним днём в двадцатых годах столяр Тур Бьёрклунн был недоволен своим обедом. Сыр был нарезан такими толстыми ломтями, что было невкусно. Сначала он попробовал нож, затем пилу и наконец рубанок. Идея оказалась гениальной. В 1925 году он получил патент на рубанок, которым можно резать твёрдый сыр. Поначалу производство шло медленно, но скоро сырорезка была почти в каждом норвежском доме. Сегодня ею пользуются далеко за пределами страны.' },
{ no: 'Når maskinen skriver', ru: 'Когда пишет машина', level: 3,
  text: `Dataprogrammer kan i dag skrive tekster som knapt {lar|v|gir,får,er|la seg + инфинитив: поддаваться чему-то} seg skille fra dem et menneske har skrevet. Det {reiser|v|stiger,løfter seg,spør|reise spørsmål: поднимать вопросы} flere spørsmål. {Hvem|pr|Hvilken,Hva,Som|hvem har ansvaret: кто несёт ответственность} har ansvaret når teksten inneholder feil? Skal elever få bruke {slike|a|slik,sånt,slikt|Перед множественным числом: slike} hjelpemidler på skolen? Noen lærere frykter at elevene slutter å tenke {selv|pr|seg,selve,sine|tenke selv: думать самостоятельно}. Andre peker på {at|c|om,hvis,som|peke på at: указывать, что} kalkulatoren ble møtt med den samme skepsisen. {Uansett|d|Dessuten om,Likevel om,Selv|Uansett hva: что бы ни} hva man mener, er det lite som tyder på at utviklingen vil stanse. Spørsmålet er derfor ikke {om|c|hvis,at,når som|Косвенный вопрос «ли»: om} vi skal bruke verktøyene, men hvordan.`,
  tr: 'Компьютерные программы сегодня пишут тексты, которые почти не отличить от написанных человеком. Это вызывает несколько вопросов. Кто отвечает, если в тексте есть ошибки? Можно ли ученикам пользоваться такими инструментами в школе? Некоторые учителя боятся, что ученики перестанут думать сами. Другие напоминают, что калькулятор встретили с таким же недоверием. Что бы кто ни думал, мало что говорит о том, что развитие остановится. Поэтому вопрос не в том, пользоваться ли этими инструментами, а в том, как.' }
]});
TOPICS.push({ id: 'kunst', lvl: 'b2', no: 'Kunst og kultur', ru: 'Искусство и книги', words: `
en forfatter|писатель, автор|n|forfatteren, forfattere, forfatterne|Forfatteren leste fra den nye boka.|Писатель читал отрывок из новой книги.
et verk|произведение|n|verket, verk, verkene|Dette verket er over hundre år gammelt.|Этому произведению больше ста лет.
en utstilling|выставка|n|utstillingen, utstillinger, utstillingene|Utstillingen varer ut august.|Выставка продлится до конца августа.
en forestilling|спектакль, представление|n|forestillingen, forestillinger, forestillingene|Forestillingen var utsolgt.|Все билеты на спектакль были проданы.
en maler|художник, маляр|n|maleren, malere, malerne|Munch er Norges mest kjente maler.|Мунк — самый известный художник Норвегии.
et maleri|картина|n|maleriet, malerier, maleriene|Maleriet henger i Nasjonalmuseet.|Картина висит в Национальном музее.
en skulptur|скульптура|n|skulpturen, skulpturer, skulpturene|Skulpturen står midt i parken.|Скульптура стоит посреди парка.
en roman|роман|n|romanen, romaner, romanene|Romanen er oversatt til mange språk.|Роман переведён на многие языки.
et dikt|стихотворение|n|diktet, dikt, diktene|Hun lærte diktet utenat.|Она выучила стихотворение наизусть.
en novelle|рассказ, новелла|n|novellen, noveller, novellene|Novellen er bare fire sider lang.|В рассказе всего четыре страницы.
en handling|действие, сюжет|n|handlingen, handlinger, handlingene|Handlingen foregår i Bergen.|Действие происходит в Бергене.
en anmeldelse|рецензия, отзыв|n|anmeldelsen, anmeldelser, anmeldelsene|Filmen fikk strålende anmeldelser.|Фильм получил блестящие отзывы.
et publikum|публика|n|publikumet|Publikum klappet i flere minutter.|Публика аплодировала несколько минут.
en scene|сцена|n|scenen, scener, scenene|Hun var nervøs før hun gikk på scenen.|Перед выходом на сцену она волновалась.
en skuespiller|актёр|n|skuespilleren, skuespillere, skuespillerne|Skuespilleren glemte replikken sin.|Актёр забыл свою реплику.
et manus|сценарий, рукопись|n|manuset, manus, manusene|Manuset ble skrevet på to uker.|Сценарий написали за две недели.
en smak|вкус|n|smaken, smaker, smakene|Smaken er som kjent forskjellig.|О вкусах, как известно, не спорят.
et særpreg|своеобразие|n|særpreget, særpreg, særpregene|Byen har mistet noe av særpreget sitt.|Город утратил часть своего своеобразия.
å skildre|описывать, изображать|v|skildrer, skildret, har skildret|Boka skildrer livet på en øy.|Книга описывает жизнь на острове.
å utgi|издавать|v|utgir, utga, har utgitt|Hun har utgitt tre diktsamlinger.|Она издала три сборника стихов.
å skape|создавать|v|skaper, skapte, har skapt|Musikken skaper en egen stemning.|Музыка создаёт особое настроение.
å tolke|толковать, переводить устно|v|tolker, tolket, har tolket|Diktet kan tolkes på flere måter.|Стихотворение можно толковать по-разному.
å fremføre|исполнять|v|fremfører, fremførte, har fremført|Koret fremførte en gammel folkevise.|Хор исполнил старинную народную песню.
å begeistre|восхищать, увлекать|v|begeistrer, begeistret, har begeistret|Konserten begeistret både unge og gamle.|Концерт восхитил и молодых, и пожилых.
å handle om|быть о чём-то|v|handler om, handlet om, har handlet om|Hva handler filmen om?|О чём этот фильм?
å gjenkjenne|узнавать|v|gjenkjenner, gjenkjente, har gjenkjent|Jeg gjenkjente melodien med en gang.|Я сразу узнал мелодию.
original|оригинальный|a|originalt, originale|Ideen er enkel, men original.|Идея простая, но оригинальная.
berømt|знаменитый|a|berømt, berømte|Han ble berømt etter sin død.|Он стал знаменитым после смерти.
gripende|трогательный|a|gripende, gripende|Det var en gripende historie.|Это была трогательная история.
samtidig|одновременно|d||Alle begynte å synge samtidig.|Все запели одновременно.
`, texts: [
{ no: 'Påskekrimmen', ru: 'Пасхальный детектив', level: 2,
  text: `Det finnes en norsk tradisjon som utlendinger ofte {undrer|v|ønsker,spør,lurer|undre seg over: удивляться чему-то} seg over: påskekrimmen. Hver vår fylles bokhandlene {av|p|på,om,til|fylles av: наполняться чем-то} kriminalromaner, og på TV vises den ene serien {etter|p|på,for,bak|den ene etter den andre: один за другим} den andre. Det hele {skal ha|v|skal hatt,skulle å ha,skal å ha|skal ha + перфектная форма: как говорят, было} begynt i 1923. Da stod det «Bergenstoget plyndret {i natt|d|på natt,i nattene,om nattens|i natt: этой ночью}!» på forsiden av en avis. Mange lesere ble skremt, {enda|c|enn,ennå at,derfor|enda: хотя} dette bare var reklame for en ny roman. {Siden|p|Fra da av at,For,Ettersom|Siden den gang: с тех пор} den gang har påske og mord hørt sammen. For mange er det nettopp kontrasten mellom den hvite snøen og den mørke handlingen {som|c|at,hva,hvilket|Усилительный оборот det er … som} frister.`,
  tr: 'Есть норвежская традиция, которая часто удивляет иностранцев: пасхальный детектив. Каждую весну книжные магазины наполняются криминальными романами, а по телевизору один за другим показывают сериалы. Говорят, всё началось в 1923 году. Тогда на первой полосе газеты появилось: «Этой ночью ограблен поезд на Берген!» Многие читатели испугались, хотя это была всего лишь реклама нового романа. С тех пор Пасха и убийства идут рядом. Многих привлекает как раз контраст белого снега и мрачного сюжета.' },
{ no: 'Biblioteket som ventet i hundre år', ru: 'Библиотека, которой ждут сто лет', level: 3,
  text: `I skogen utenfor Oslo ble det i 2014 {plantet|v|plante,plantes av,planter|ble + перфектная форма: ble plantet} tusen grantrær. Etter hundre år skal de felles og bli {til|p|på,av,for|bli til: превратиться в} papir. På dette papiret skal det trykkes bøker {som|c|hvem,at,hvilket|который: som} ingen ennå har fått lese. Hvert år leverer nemlig en forfatter et manus som blir {låst|v|låse,låste,låses av|blir + перфектная форма: låst} inne til 2114. Verken forfatteren {eller|c|og,heller,men|verken … eller: ни … ни} leserne får vite hva andre synes om teksten. {Enkelte|a|Enkelt,Enkel,Enkelten|enkelte: некоторые, отдельные} kaller prosjektet meningsløst. Andre ser det som et uttrykk {for|p|av,på,til|et uttrykk for: выражение чего-то} håp: Man går {ut|d|opp,med,inn|gå ut fra at: исходить из того, что} fra at det fortsatt finnes mennesker som leser.`,
  tr: 'В лесу под Осло в 2014 году посадили тысячу елей. Через сто лет после посадки их срубят и превратят в бумагу. На этой бумаге напечатают книги, которых ещё никто не читал. Дело в том, что каждый год один писатель сдаёт рукопись, и её запирают до 2114 года. Ни автор, ни читатели не узнают, что другие думают о тексте. Некоторые называют проект бессмысленным. Другие видят в нём выражение надежды: ведь он исходит из того, что люди по-прежнему будут читать.' }
]});
TOPICS.push({ id: 'rett', lvl: 'b2', no: 'Lov og rett', ru: 'Закон и безопасность', words: `
en domstol|суд|n|domstolen, domstoler, domstolene|Domstolen behandler saken i mai.|Суд рассмотрит дело в мае.
en dommer|судья|n|dommeren, dommere, dommerne|Dommeren stilte et kort spørsmål.|Судья задал короткий вопрос.
en dom|приговор, решение суда|n|dommen, dommer, dommene|Dommen faller på fredag.|Приговор вынесут в пятницу.
en advokat|адвокат, юрист|n|advokaten, advokater, advokatene|Du har rett til en advokat.|У тебя есть право на адвоката.
et vitne|свидетель|n|vitnet, vitner, vitnene|Politiet søker vitner til ulykken.|Полиция ищет свидетелей аварии.
en forbrytelse|преступление|n|forbrytelsen, forbrytelser, forbrytelsene|Forbrytelsen ble aldri oppklart.|Преступление так и не раскрыли.
en mistanke|подозрение|n|mistanken, mistanker, mistankene|Mistanken falt på naboen.|Подозрение пало на соседа.
et offer|жертва|n|offeret, ofre, ofrene|Offeret kjente ikke gjerningsmannen.|Жертва не знала преступника.
en straff|наказание|n|straffen, straffer, straffene|Straffen ble mildere enn ventet.|Наказание оказалось мягче, чем ожидали.
en bot|штраф|n|boten, bøter, bøtene|Han fikk en bot for råkjøring.|Он получил штраф за превышение скорости.
et fengsel|тюрьма|n|fengselet, fengsler, fengslene|Hun ble dømt til to års fengsel.|Её приговорили к двум годам тюрьмы.
en klage|жалоба|n|klagen, klager, klagene|Klagen må sendes innen tre uker.|Жалобу нужно отправить в течение трёх недель.
en tyv|вор|n|tyven, tyver, tyvene|Tyven kom seg inn gjennom kjelleren.|Вор проник через подвал.
et innbrudd|взлом, кража со взломом|n|innbruddet, innbrudd, innbruddene|Innbruddet skjedde midt på dagen.|Кража произошла средь бела дня.
en svindel|мошенничество|n|svindelen|Banken advarer mot svindel på nett.|Банк предупреждает о мошенничестве в сети.
en rettssak|судебный процесс|n|rettssaken, rettssaker, rettssakene|Rettssaken er åpen for alle.|Судебный процесс открыт для всех.
et unntak|исключение|n|unntaket, unntak, unntakene|Regelen har flere unntak.|У этого правила несколько исключений.
et personvern|защита личных данных|n|personvernet|Appen tar personvern på alvor.|Приложение серьёзно относится к личным данным.
å dømme|судить, приговаривать|v|dømmer, dømte, har dømt|Ikke døm ham for fort.|Не суди его слишком поспешно.
å mistenke|подозревать|v|mistenker, mistenkte, har mistenkt|Politiet mistenker ingen foreløpig.|Полиция пока никого не подозревает.
å straffe|наказывать|v|straffer, straffet, har straffet|Loven straffer slike handlinger strengt.|Закон строго наказывает за такие поступки.
å innrømme|признавать|v|innrømmer, innrømmet, har innrømmet|Han innrømmet at han tok feil.|Он признал, что ошибся.
å nekte|отказываться, отрицать|v|nekter, nektet, har nektet|Hun nektet å svare på spørsmålet.|Она отказалась отвечать на вопрос.
å forby|запрещать|v|forbyr, forbød, har forbudt|Kommunen vil forby fyrverkeri.|Коммуна хочет запретить фейерверки.
å tillate|разрешать|v|tillater, tillot, har tillatt|Huseieren tillater ikke dyr.|Хозяин не разрешает держать животных.
å stjele|красть|v|stjeler, stjal, har stjålet|Noen har stjålet sykkelen min.|Кто-то украл мой велосипед.
å bryte|нарушать, ломать|v|bryter, brøt, har brutt|Firmaet brøt kontrakten.|Компания нарушила договор.
skyldig|виновный|a|skyldig, skyldige|Han ble funnet skyldig.|Его признали виновным.
uskyldig|невиновный|a|uskyldig, uskyldige|Alle er uskyldige til det motsatte er bevist.|Каждый невиновен, пока не доказано обратное.
ulovlig|незаконный|a|ulovlig, ulovlige|Det er ulovlig å parkere her.|Парковаться здесь незаконно.
`, texts: [
{ no: 'Sykkeltyven', ru: 'Похититель велосипедов', level: 2,
  text: `Da Hanna kom ut fra butikken, var sykkelen {borte|d|bort,vekk fra,borti|være borte: исчезнуть, отсутствовать}. Hun anmeldte tyveriet på nettet, men fikk {beskjed|n|beskjeden,råd,svaret|få beskjed om at: получить известие, что} om at saken sannsynligvis ville bli {henlagt|v|henlegge,henla,henlegges av|bli henlagt: быть закрытым (о деле)}. To uker senere så hun sykkelen {til|p|på,for,i|til salgs: на продажу} salgs på nettet. Hun lot {som|c|at,om,til|late som: притворяться} hun ville kjøpe den, og avtalte å møte selgeren. Politiet, {som|c|hvem,det,at|которая: som} hadde fått tips, ventet rundt hjørnet. Selgeren påstod at han {hadde kjøpt|v|har kjøpt,kjøper,å ha kjøpt|Действие раньше другого действия в прошлом: hadde kjøpt} sykkelen i god tro. {Hadde|v|Har,Var,Ville|Условие без hvis: Hadde han hatt … = если бы у него было} han hatt en kvittering, ville saken vært enklere for ham.`,
  tr: 'Когда Ханна вышла из магазина, велосипеда не было. Она заявила о краже через интернет, но ей сообщили, что дело, скорее всего, закроют. Через две недели она увидела свой велосипед среди объявлений в интернете. Она притворилась, что хочет его купить, и договорилась о встрече с продавцом. Полиция, которую предупредили, ждала за углом. Продавец утверждал, что купил велосипед, ничего не подозревая. Будь у него чек, ему было бы проще.' },
{ no: 'Fengsel uten murer', ru: 'Тюрьма без стен', level: 3,
  text: `På ei øy i Oslofjorden ligger et av Norges mest {omtalte|a|omtalt,omtale,omtales|Прилагательное во множественном числе: omtalte} fengsler. Her bor de innsatte i trehus, dyrker grønnsaker og steller dyr. Tanken er at frihetsberøvelsen {i seg selv|pr|av seg selv,for seg selv,i sin selv|i seg selv: сам по себе} er straffen, og at livet inne {bør|v|burde ha,bør å,måtte|~bør: следует, рекомендация} ligne mest mulig på livet utenfor. {Motstanderne|n|Motstanden,Motstand,Motstander|Противники, «те самые»: motstanderne} mener at ordningen er altfor mild, {især|d|særlig at,spesiell,serie|især: особенно} når det gjelder alvorlige forbrytelser. Tilhengerne viser {til|p|på,mot,for|vise til: ссылаться на} at færre begår nye lovbrudd etter løslatelsen. {Før eller senere|d|Før og sent,Tidlig og senere,Snart eller seint|før eller senere: рано или поздно} skal nemlig de fleste {tilbake|d|bak,igjen til bake,bakover|skal tilbake til: должны вернуться в} til samfunnet, og da er spørsmålet hva slags nabo man ønsker seg.`,
  tr: 'На острове в Осло-фьорде находится одна из самых известных тюрем Норвегии. Заключённые живут там в деревянных домах, выращивают овощи и ухаживают за животными. Идея в том, что лишение свободы уже само по себе наказание, а жизнь внутри должна быть как можно больше похожа на жизнь снаружи. Противники считают такой порядок слишком мягким, особенно когда речь идёт о тяжких преступлениях. Сторонники ссылаются на то, что после освобождения меньше людей совершают новые нарушения. Ведь рано или поздно большинство вернётся в общество, и вопрос в том, какого соседа ты хочешь иметь.' }
]});
TOPICS.push({ id: 'livsstil', lvl: 'b2', no: 'Helse og livsstil', ru: 'Медицина и образ жизни', words: `
en behandling|лечение|n|behandlingen, behandlinger, behandlingene|Behandlingen tar omtrent en time.|Процедура занимает примерно час.
en pasient|пациент|n|pasienten, pasienter, pasientene|Pasienten ble skrevet ut i går.|Вчера пациента выписали.
en sykdom|болезнь|n|sykdommen, sykdommer, sykdommene|Sykdommen er ikke smittsom.|Болезнь не заразная.
en smerte|боль|n|smerten, smerter, smertene|Smerten kommer og går.|Боль то появляется, то проходит.
et symptom|симптом|n|symptomet, symptomer, symptomene|Hvor lenge har du hatt disse symptomene?|Как давно у тебя эти симптомы?
en bivirkning|побочное действие|n|bivirkningen, bivirkninger, bivirkningene|Medisinen har få bivirkninger.|У лекарства мало побочных действий.
en henvisning|направление (к врачу)|n|henvisningen, henvisninger, henvisningene|Du trenger henvisning fra legen.|Тебе нужно направление от врача.
en fastlege|постоянный врач|n|fastlegen, fastleger, fastlegene|Fastlegen har ledig time på torsdag.|У постоянного врача есть свободное время в четверг.
en operasjon|операция|n|operasjonen, operasjoner, operasjonene|Operasjonen gikk som planlagt.|Операция прошла по плану.
en diagnose|диагноз|n|diagnosen, diagnoser, diagnosene|Hun ventet lenge på diagnosen.|Она долго ждала диагноза.
en vaksine|вакцина|n|vaksinen, vaksiner, vaksinene|Vaksinen beskytter i ti år.|Вакцина защищает десять лет.
en avhengighet|зависимость|n|avhengigheten, avhengigheter, avhengighetene|Han fikk hjelp mot avhengigheten.|Ему помогли справиться с зависимостью.
en vane|привычка|n|vanen, vaner, vanene|Det er vanskelig å endre en vane.|Изменить привычку трудно.
et kosthold|питание, рацион|n|kostholdet|Et variert kosthold er viktig.|Разнообразное питание важно.
en bevegelse|движение|n|bevegelsen, bevegelser, bevegelsene|Kroppen trenger bevegelse hver dag.|Телу нужно движение каждый день.
en søvn|сон|n|søvnen|For lite søvn gir dårlig humør.|От недосыпа портится настроение.
en påkjenning|нагрузка, напряжение|n|påkjenningen, påkjenninger, påkjenningene|Flyttingen var en stor påkjenning.|Переезд был большим напряжением.
en allergi|аллергия|n|allergien, allergier, allergiene|Allergien er verst om våren.|Весной аллергия сильнее всего.
å behandle|лечить, обращаться|v|behandler, behandlet, har behandlet|Sykdommen kan behandles med medisin.|Болезнь можно лечить лекарством.
å forebygge|предупреждать, предотвращать|v|forebygger, forebygget, har forebygget|Trening forebygger mange sykdommer.|Тренировки предупреждают многие болезни.
å lide|страдать|v|lider, led, har lidd|Hun lider av migrene.|Она страдает мигренью.
å overleve|выживать|v|overlever, overlevde, har overlevd|Alle om bord overlevde ulykken.|Все на борту пережили аварию.
å smitte|заражать|v|smitter, smittet, har smittet|Hold deg hjemme så du ikke smitter andre.|Оставайся дома, чтобы не заразить других.
å kvitte seg med|избавляться от|v|kvitter seg med, kvittet seg med, har kvittet seg med|Han vil kvitte seg med uvanen.|Он хочет избавиться от дурной привычки.
å svekke|ослаблять|v|svekker, svekket, har svekket|Stress kan svekke immunforsvaret.|Стресс может ослабить иммунитет.
å tåle|переносить, выдерживать|v|tåler, tålte, har tålt|Jeg tåler ikke nøtter.|Я не переношу орехи.
alvorlig|серьёзный|a|alvorlig, alvorlige|Heldigvis er det ikke alvorlig.|К счастью, это несерьёзно.
kronisk|хронический|a|kronisk, kroniske|Hun har kroniske smerter i ryggen.|У неё хронические боли в спине.
sunn|полезный, здоровый|a|sunt, sunne|Fisk er både godt og sunt.|Рыба и вкусная, и полезная.
utmattet|измученный|a|utmattet, utmattede|Hun var utmattet etter turen.|После похода она была измучена.
`, texts: [
{ no: 'Søvnløs', ru: 'Без сна', level: 2,
  text: `Nesten hver tredje voksen sliter i perioder {med|p|på,av,om|slite med: мучиться чем-то} å sove. Ofte er det ikke sykdom, men vaner {som|c|hvem,hva,at|который: som} er årsaken. Mange tar med seg telefonen til sengs og blir liggende {og|c|å,med å,for|bli liggende og + глагол: лежать и делать что-то} lese nyheter. Lyset fra skjermen {lurer|v|lure,lurte på,lurt|~Настоящее время: lurer} hjernen til å tro at det fortsatt er dag. Legene anbefaler at man {står|v|stå,å stå,stått|Личная форма в придаточном: står} opp til samme tid hver dag, {uansett|d|uavhengig,likevel,selv|uansett hvor: как бы ни} hvor lite man har sovet. Sovetabletter bør {derimot|d|derfor at,mot,imot|derimot: напротив, а вот} bare brukes i korte perioder. {Jo|d|Enn,Så,Mest|jo … desto: чем … тем} mer man bekymrer seg for søvnen, desto vanskeligere blir det nemlig å sovne.`,
  tr: 'Почти каждый третий взрослый временами плохо спит. Часто причина не в болезни, а в привычках. Многие берут телефон в постель и лежат, читая новости. Свет экрана обманывает мозг, и тот думает, что ещё день. Врачи советуют вставать каждый день в одно и то же время, как бы мало ты ни спал. А вот снотворное стоит принимать только короткое время. Ведь чем больше беспокоишься о сне, тем труднее заснуть.' },
{ no: 'Friluftsliv på resept', ru: 'Прогулка по рецепту', level: 3,
  text: `«Det finnes ikke dårlig vær, bare dårlige klær», sier nordmenn, og {mener|v|menes,synes at,tror det|mene det: говорить это всерьёз} det. Forskning tyder på at opphold i naturen både senker blodtrykket og {demper|v|dempe,dempes,dempet av|~Второе сказуемое в той же форме: demper} stress. {Flere|a|Fler av,Mere,Mest|flere: несколько, многие} leger har derfor begynt å anbefale turer i skogen {framfor|p|foran at,før at,i stedet|framfor: вместо, предпочтительнее чем} piller mot lettere plager. Det betyr {ikke|d|ingen,ikke noe som,nei|~bety ikke at: не значит, что} at en skogstur kan erstatte medisiner {ved|p|av,hos,med å|ved alvorlig sykdom: при тяжёлой болезни} alvorlig sykdom. Poenget er snarere {å|t|og,at å,for|Poenget er å + инфинитив: смысл в том, чтобы} forebygge. En halvtime om dagen er nok, og det {stilles|v|stiller,stille,stilt|det stilles krav: требования предъявляются, пассив} ingen krav til utstyr. Den største hindringen er som {regel|n|regler,regelen,vanen|som regel: как правило} dørstokken.`,
  tr: '«Не бывает плохой погоды, бывает плохая одежда», — говорят норвежцы, и говорят всерьёз. Исследования указывают, что пребывание на природе снижает давление и ослабляет стресс. Поэтому многие врачи стали советовать при лёгких недомоганиях прогулки в лесу вместо таблеток. Это не значит, что прогулка заменит лекарства при тяжёлой болезни. Смысл скорее в том, чтобы предупреждать болезни. Получаса в день достаточно, и особого снаряжения не нужно. Самое большое препятствие, как правило, порог собственного дома.' }
]});
TOPICS.push({ id: 'meninger', lvl: 'b2', no: 'Meninger og argumenter', ru: 'Мнения и споры', words: `
et argument|аргумент, довод|n|argumentet, argumenter, argumentene|Det er et godt argument.|Это хороший аргумент.
en uenighet|разногласие|n|uenigheten, uenigheter, uenighetene|Uenigheten varte i flere år.|Разногласия длились несколько лет.
en enighet|согласие|n|enigheten|Partene kom til enighet i natt.|Ночью стороны пришли к согласию.
et synspunkt|точка зрения|n|synspunktet, synspunkter, synspunktene|Jeg forstår synspunktet ditt.|Я понимаю твою точку зрения.
en holdning|позиция, отношение (к чему-то)|n|holdningen, holdninger, holdningene|Holdningen til røyking har endret seg.|Отношение к курению изменилось.
en fordel|преимущество|n|fordelen, fordeler, fordelene|Det er en fordel å kunne norsk.|Знание норвежского — преимущество.
en ulempe|недостаток|n|ulempen, ulemper, ulempene|Den største ulempen er prisen.|Главный недостаток — цена.
en årsak|причина|n|årsaken, årsaker, årsakene|Årsaken til brannen er ukjent.|Причина пожара неизвестна.
en konsekvens|последствие|n|konsekvensen, konsekvenser, konsekvensene|Valget fikk store konsekvenser.|Этот выбор имел большие последствия.
en hensikt|намерение|n|hensikten, hensikter, hensiktene|Det var ikke min hensikt.|Это не входило в мои намерения.
en betingelse|условие|n|betingelsen, betingelser, betingelsene|Jeg blir med på én betingelse.|Я согласен при одном условии.
en fordom|предрассудок|n|fordommen, fordommer, fordommene|Reiser kan fjerne fordommer.|Путешествия избавляют от предрассудков.
en misforståelse|недоразумение|n|misforståelsen, misforståelser, misforståelsene|Alt var bare en misforståelse.|Всё это было просто недоразумение.
et inntrykk|впечатление (о ком-то)|n|inntrykket, inntrykk, inntrykkene|Han gjorde et godt inntrykk.|Он произвёл хорошее впечатление.
en kritikk|критика|n|kritikken|Hun tar kritikk på en god måte.|Она хорошо воспринимает критику.
et kompromiss|компромисс|n|kompromisset, kompromisser, kompromissene|Til slutt fant de et kompromiss.|В конце концов они нашли компромисс.
en tvil|сомнение|n|tvilen|Det er ingen tvil om det.|В этом нет сомнений.
å hevde|утверждать|v|hevder, hevdet, har hevdet|Han hevder at han er uskyldig.|Он утверждает, что невиновен.
å overbevise|убеждать|v|overbeviser, overbeviste, har overbevist|Du har overbevist meg.|Ты меня убедил.
å innvende|возражать|v|innvender, innvendte, har innvendt|Hun innvendte at det ble for dyrt.|Она возразила, что это слишком дорого.
å vurdere|оценивать, обдумывать|v|vurderer, vurderte, har vurdert|Vi vurderer å flytte til Trondheim.|Мы подумываем о переезде в Тронхейм.
å begrunne|обосновывать|v|begrunner, begrunnet, har begrunnet|Du må begrunne svaret ditt.|Нужно обосновать свой ответ.
å motsi|противоречить|v|motsier, motsa, har motsagt|Tallene motsier hverandre.|Цифры противоречат друг другу.
å ta hensyn til|учитывать|v|tar hensyn til, tok hensyn til, har tatt hensyn til|Vi må ta hensyn til naboene.|Мы должны считаться с соседями.
å understreke|подчёркивать|v|understreker, understreket, har understreket|Hun understreket at det hastet.|Она подчеркнула, что дело срочное.
uenig|несогласный|a|uenig, uenige|Jeg er helt uenig med deg.|Я с тобой совершенно не согласен.
avgjørende|решающий|a|avgjørende, avgjørende|De neste ukene blir avgjørende.|Следующие недели будут решающими.
tvilsom|сомнительный|a|tvilsomt, tvilsomme|Det er en tvilsom påstand.|Это сомнительное утверждение.
imidlertid|однако|d||Planen er god. Den er imidlertid dyr.|План хороший. Однако он дорогой.
derimot|напротив, зато|d||Han liker ski. Hun derimot foretrekker sofaen.|Он любит лыжи. Она, напротив, предпочитает диван.
`, texts: [
{ no: 'Bilfritt sentrum', ru: 'Центр без машин', level: 2,
  text: `Bør sentrum stenges for privatbiler? Tilhengerne trekker {fram|d|til,ned,over|trekke fram: приводить, выделять} flere fordeler: renere luft, færre ulykker og mer plass {til|p|på,av,om|plass til: место для} mennesker. De viser også til {andre|a|annen,annet,den andre|Множественное число: andre byer} byer, der handelen har økt etter at bilene forsvant. Motstanderne innvender {at|c|om,som,hvorvidt|innvende at: возражать, что} ikke alle kan sykle. {For|p|Til,På,Om|For eldre: для пожилых} eldre og funksjonshemmede kan forbudet gjøre hverdagen vanskeligere. Butikkeierne er på sin {side|n|del,hånd,tur|på sin side: со своей стороны} redde for å miste kunder. Begge parter har gode argumenter, og løsningen blir {trolig|d|troende,tro,trolige|trolig: вероятно} et kompromiss. Én mulighet er å tillate varelevering om morgenen, {mens|c|imens at,under,samtidig|mens: в то время как} resten av dagen er forbeholdt gående.`,
  tr: 'Нужно ли закрыть центр для частных машин? Сторонники называют несколько преимуществ: воздух чище, аварий меньше, для людей больше места. Они ссылаются и на другие города, где торговля выросла после того, как исчезли машины. Противники возражают, что не все могут ездить на велосипеде. Пожилым и людям с инвалидностью запрет может усложнить повседневную жизнь. Владельцы магазинов, со своей стороны, боятся потерять клиентов. У обеих сторон хорошие доводы, и решением, вероятно, станет компромисс. Одна из возможностей — разрешить доставку товаров утром, а остаток дня оставить пешеходам.' },
{ no: 'Å være uenig på norsk', ru: 'Не соглашаться по-норвежски', level: 3,
  text: `På norske arbeidsplasser sier man sjelden {rett|d|rette,retten,riktige|rett ut: прямо, напрямик} ut at noen tar feil. I stedet hører man setninger som «Jeg er ikke helt sikker {på|p|om at,av,til|sikker på: уверенный в} det» eller «Det kan man jo {diskutere|v|diskuterer,å diskutere,diskutert|После kan стоит инфинитив без å}». For en utlending kan dette virke uklart, og {følgen|n|følge,følger,følgene av|følgen er: последствие в том, определённая форма} er ofte at uenigheten ikke blir oppfattet. Den som {derimot|d|imot,motsatt,enn|derimot: напротив} hever stemmen, mister fort respekt. Målet er {som oftest|d|oftest som,som ofte,mest som|som oftest: чаще всего} å bli enige, ikke å vinne. {Dette|pr|Denne,Disse,Den|Указание на всё предыдущее: Dette} betyr likevel ikke at nordmenn mangler meninger. Hører man godt {etter|d|på med,til på,om|høre etter: внимательно слушать}, er det lille ordet «jo» ofte det sterkeste {argumentet|n|argumentets,argumenter,argumentene|Det sterkeste argumentet: двойная определённость} i rommet.`,
  tr: 'На норвежской работе редко прямо говорят, что кто-то ошибается. Вместо этого звучат фразы вроде «Я в этом не совсем уверен» или «Об этом ведь можно поспорить». Иностранцу это может показаться неясным, и в итоге он часто не замечает несогласия. А вот тот, кто повышает голос, быстро теряет уважение. Чаще всего цель в том, чтобы договориться, а не победить. Это всё же не значит, что у норвежцев нет своего мнения. Если внимательно прислушаться, маленькое слово «jo» нередко оказывается самым сильным аргументом в комнате.' }
]});
