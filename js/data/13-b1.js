/* Уровень B1: шесть тем по 30 слов и по два текста */
TOPICS.push({ id: 'folelser', lvl: 'b1', no: 'Følelser og forhold', ru: 'Чувства и отношения', words: `
et forhold|отношения|n|forholdet, forhold, forholdene|De har et godt forhold.|У них хорошие отношения.
en følelse|чувство|n|følelsen, følelser, følelsene|Det er en rar følelse.|Это странное чувство.
et ekteskap|брак|n|ekteskapet, ekteskap, ekteskapene|Ekteskapet varte i ti år.|Брак продлился десять лет.
en tillit|доверие|n|tilliten|Vennskap bygger på tillit.|Дружба строится на доверии.
en krangel|ссора|n|krangelen, krangler, kranglene|Krangelen handlet om penger.|Ссора была из-за денег.
en frykt|страх|n|frykten|Han skjulte frykten sin godt.|Он хорошо скрывал свой страх.
en glede|радость|n|gleden, gleder, gledene|Barna hoppet av glede.|Дети прыгали от радости.
en sorg|горе, печаль|n|sorgen, sorger, sorgene|Sorgen ble lettere med tiden.|Со временем горе стало легче.
et håp|надежда|n|håpet, håp, håpene|Det er fortsatt håp.|Надежда ещё есть.
en løgn|ложь|n|løgnen, løgner, løgnene|Alle forstod at det var en løgn.|Все поняли, что это ложь.
en barndom|детство|n|barndommen|Hun hadde en trygg barndom.|У неё было спокойное детство.
å angre|жалеть, раскаиваться|v|angrer, angret, har angret|Jeg angrer på det jeg sa.|Я жалею о том, что сказал.
å stole på|доверять|v|stoler på, stolte på, har stolt på|Du kan stole på meg.|Ты можешь мне доверять.
å krangle|ссориться|v|krangler, kranglet, har kranglet|De krangler nesten hver dag.|Они ссорятся почти каждый день.
å tilgi|прощать|v|tilgir, tilga, har tilgitt|Kan du noen gang tilgi meg?|Ты когда-нибудь сможешь меня простить?
å overraske|удивлять, делать сюрприз|v|overrasker, overrasket, har overrasket|Vi vil overraske henne på bursdagen.|Мы хотим сделать ей сюрприз на день рождения.
å støtte|поддерживать|v|støtter, støttet, har støttet|Foreldrene har alltid støttet meg.|Родители всегда меня поддерживали.
å gråte|плакать|v|gråter, gråt, har grått|Hun gråt da filmen var slutt.|Она плакала, когда фильм закончился.
å le|смеяться|v|ler, lo, har ledd|Vi lo hele kvelden.|Мы смеялись весь вечер.
å skille seg|разводиться|v|skiller seg, skilte seg, har skilt seg|Foreldrene hans skilte seg i fjor.|Его родители развелись в прошлом году.
å forelske seg|влюбляться|v|forelsker seg, forelsket seg, har forelsket seg|Han forelsket seg i naboen.|Он влюбился в соседку.
skuffet|разочарованный|a|skuffet, skuffede|Hun var skuffet over resultatet.|Она была разочарована результатом.
stolt|гордый|a|stolt, stolte|Jeg er stolt av deg.|Я горжусь тобой.
sjenert|застенчивый|a|sjenert, sjenerte|Han er litt sjenert blant fremmede.|Среди незнакомых он немного стесняется.
ærlig|честный|a|ærlig, ærlige|Vær ærlig med meg.|Будь со мной честен.
redd|испуганный|a|redd, redde|Barnet er redd for hunder.|Ребёнок боится собак.
ensom|одинокий|a|ensomt, ensomme|Mange eldre føler seg ensomme.|Многие пожилые люди чувствуют себя одинокими.
tålmodig|терпеливый|a|tålmodig, tålmodige|Du må være tålmodig med ham.|С ним нужно быть терпеливым.
sint|сердитый, злой|a|sint, sinte|Hvorfor er du sint på meg?|Почему ты на меня злишься?
nylig|недавно|d||De har nylig giftet seg.|Они недавно поженились.
`, texts: [
{ no: 'To gamle venner', ru: 'Два старых друга', level: 2,
  text: `Erik og Lars har kjent hverandre {siden|p|under,for,i|siden: с какого-то момента в прошлом и до сих пор} barndommen. For to år siden begynte de {å|t|og,at,til|Перед инфинитивом krangle стоит å} krangle om penger. Lars hadde lånt fem tusen kroner og glemt å betale dem {tilbake|d|bak,igjennom,bort|betale tilbake: вернуть деньги}. Erik ble så skuffet {at|c|som,for,enn|så … at: настолько … что} han sluttet å svare på telefonen. I høst møttes de tilfeldig på en konsert. Lars {sa|v|sier,sagt,si|~Рассказ идёт в прошедшем времени: sa} at han angret, og Erik forstod at han {savnet|v|savner,savne,å savne|~Согласование времён: рассказ в прошлом, поэтому savnet} vennen sin. Nå stoler de {på|p|til,for,av|stole på: доверять кому-то} hverandre igjen, men de låner {aldri|d|alltid,ofte,gjerne|~По смыслу: больше никогда} bort penger.`,
  tr: 'Эрик и Ларс знают друг друга с детства. Два года назад они начали ссориться из-за денег. Ларс занял пять тысяч крон и забыл их вернуть. Эрик был так разочарован, что перестал отвечать на звонки. Осенью они случайно встретились на концерте. Ларс сказал, что жалеет, и Эрик понял, что скучал по другу. Теперь они снова доверяют друг другу, но денег в долг никогда не дают.' },
{ no: 'Alene i en ny by', ru: 'Одна в новом городе', level: 3,
  text: `Da Maria flyttet til Bergen, kjente hun {ingen|pr|noen,alle,ikke|~kjenne ingen: никого не знать}. Hun er sjenert, og det tok lang tid {før|c|etter,siden,mens|det tok tid før: прошло время, прежде чем} hun turte å snakke med kollegene. De første månedene følte hun {seg|pr|henne,hun,sin|føle seg: чувствовать себя} ensom, særlig {i|p|på,av,til|i helgene: по выходным} helgene. Moren sa at hun måtte være tålmodig. En dag spurte en kollega {om|c|at,hvis,som|Косвенный вопрос «ли» вводит om} hun ville bli med på tur. Maria hadde mest lyst {til|p|på,for,av|ha lyst til: хотеть} å si nei, men hun ble med {likevel|d|derfor,fordi,heller|~likevel: всё-таки}. Etter turen lo de av at begge {hadde vært|v|har vært,er,blir|Действие раньше другого действия в прошлом: hadde vært} redde for å ta kontakt.`,
  tr: 'Когда Мария переехала в Берген, она никого не знала. Она застенчива, и прошло много времени, прежде чем она решилась заговорить с коллегами. Первые месяцы ей было одиноко, особенно по выходным. Мама говорила, что нужно набраться терпения. Однажды коллега спросила, не хочет ли она пойти в поход. Марии больше хотелось отказаться, но она всё-таки пошла. После похода они смеялись над тем, что обе боялись заговорить первыми.' }
]});
TOPICS.push({ id: 'okonomi', lvl: 'b1', no: 'Penger og bolig', ru: 'Деньги и жильё', words: `
en husleie|арендная плата|n|husleien, husleier, husleiene|Husleien øker fra januar.|С января арендная плата растёт.
et lån|кредит, заём|n|lånet, lån, lånene|Vi tok opp et lån i banken.|Мы взяли кредит в банке.
en gjeld|долг|n|gjelden|Han har mye gjeld.|У него большие долги.
en skatt|налог|n|skatten, skatter, skattene|Alle som jobber, betaler skatt.|Все, кто работает, платят налог.
en konto|банковский счёт|n|kontoen, kontoer, kontoene|Lønnen går rett inn på kontoen.|Зарплата приходит прямо на счёт.
et beløp|сумма|n|beløpet, beløp, beløpene|Beløpet står på regningen.|Сумма указана в счёте.
en utgift|расход|n|utgiften, utgifter, utgiftene|Vi må kutte noen utgifter.|Нам нужно урезать некоторые расходы.
en inntekt|доход|n|inntekten, inntekter, inntektene|Hun har en god inntekt.|У неё хороший доход.
et budsjett|бюджет|n|budsjettet, budsjetter, budsjettene|Lag et budsjett for hver måned.|Составляй бюджет на каждый месяц.
en bolig|жильё|n|boligen, boliger, boligene|De leter etter en større bolig.|Они ищут жильё побольше.
en huseier|домовладелец|n|huseieren, huseiere, huseierne|Huseieren bor i første etasje.|Хозяин дома живёт на первом этаже.
en leietaker|арендатор, съёмщик|n|leietakeren, leietakere, leietakerne|Den nye leietakeren flytter inn i dag.|Новый съёмщик въезжает сегодня.
en forsikring|страховка|n|forsikringen, forsikringer, forsikringene|Forsikringen dekker skaden.|Страховка покрывает ущерб.
en strøm|электричество, ток|n|strømmen|Strømmen er dyr om vinteren.|Зимой электричество дорогое.
en garanti|гарантия|n|garantien, garantier, garantiene|Maskinen har fem års garanti.|На машину гарантия пять лет.
et møbel|предмет мебели|n|møbelet, møbler, møblene|Møblene følger med leiligheten.|Мебель остаётся в квартире.
å spare|копить, экономить|v|sparer, sparte, har spart|Vi sparer til et eget hus.|Мы копим на собственный дом.
å låne|одалживать, брать взаймы|v|låner, lånte, har lånt|Kan jeg låne sykkelen din?|Можно взять твой велосипед?
å skylde|быть должным|v|skylder, skyldte, har skyldt|Jeg skylder deg hundre kroner.|Я должен тебе сто крон.
å eie|владеть|v|eier, eide, har eid|Hvem eier denne bilen?|Кому принадлежит эта машина?
å reparere|чинить|v|reparerer, reparerte, har reparert|Han reparerte taket selv.|Он сам починил крышу.
å pusse opp|делать ремонт|v|pusser opp, pusset opp, har pusset opp|De pusser opp badet.|Они делают ремонт в ванной.
å klage|жаловаться|v|klager, klaget, har klaget|Naboen klaget på bråket.|Сосед пожаловался на шум.
å kreve|требовать|v|krever, krevde, har krevd|Jobben krever god norsk.|Эта работа требует хорошего норвежского.
å dele|делить, делиться|v|deler, delte, har delt|Vi deler utgiftene likt.|Мы делим расходы поровну.
månedlig|ежемесячный|a|månedlig, månedlige|Den månedlige regningen er høy.|Ежемесячный счёт большой.
romslig|просторный|a|romslig, romslige|Stua er lys og romslig.|Гостиная светлая и просторная.
moderne|современный|a|moderne, moderne|De har et moderne kjøkken.|У них современная кухня.
ødelagt|сломанный, испорченный|a|ødelagt, ødelagte|Vaskemaskinen er ødelagt.|Стиральная машина сломана.
verdifull|ценный|a|verdifullt, verdifulle|Ringen er gammel og verdifull.|Кольцо старинное и ценное.
`, texts: [
{ no: 'Leiligheten på Grünerløkka', ru: 'Квартира на Грюнерлёкке', level: 2,
  text: `Ida og Jonas har leid en liten leilighet {i|p|på,for,om|i tre år: действие длится три года} tre år. Husleien er høy, og strømmen kommer {i tillegg|d|i stedet,i orden,i fjor|i tillegg: сверх того, дополнительно}. Forrige uke sluttet varmtvannet {å|t|og,til,at|slutte å + инфинитив: перестать} virke. Ida ringte huseieren {med en gang|d|en gang i blant,av og til,om gangen|med en gang: сразу же}, men han svarte ikke før neste dag. Etter norsk lov {har|v|ha,å ha,hatt|Личная форма после подлежащего и обстоятельства: har} huseieren ansvar for slike feil. Til slutt kom det en mann {som|c|hvem,at,hvilken|Относительное местоимение: som} reparerte alt på ti minutter. Nå vil de {heller|d|helst,gjerne,hellest|heller … enn: скорее … чем} kjøpe enn å leie, {men|c|fordi,at,eller|~men: но} først må de spare til egenkapital.`,
  tr: 'Ида и Юнас уже три года снимают маленькую квартиру. Аренда высокая, а электричество оплачивается дополнительно. На прошлой неделе перестала течь горячая вода. Ида сразу позвонила хозяину, но он ответил только на следующий день. По норвежскому закону за такие неисправности отвечает хозяин. В конце концов пришёл мастер, который починил всё за десять минут. Теперь они хотели бы скорее купить жильё, чем снимать, но сначала надо накопить на первый взнос.' },
{ no: 'Et enkelt budsjett', ru: 'Простой бюджет', level: 3,
  text: `Mange vet ikke hvor pengene {blir|v|bli,å bli,blitt|blir av: деваются, глагол в настоящем времени} av. Et enkelt budsjett kan gi svaret. Skriv først ned {alle|pr|all,alt,hver|Перед множественным числом: alle} faste utgifter, som husleie, forsikring og lån. Skriv deretter hva du {bruker|v|bruke,å bruke,brukt|~В придаточном нужна личная форма: bruker} på mat, klær og fritid. Mange blir overrasket {over|p|av at,på,til|overrasket over: удивлён чему-то} hvor mye små kjøp koster {til sammen|d|sammen med,samtidig,samme|til sammen: в сумме}. En kaffe hver dag blir fort til flere tusen kroner {i|p|på,om en,av|i året: в год} året. Det er ikke meningen {at|c|om,som,hvis|det er meningen at: предполагается, что} du skal slutte å kose deg. Men {hvis|c|om at,at,da|hvis: если} du vet hvor pengene går, blir det {lettere|a|lettest,lette,mer lett|Сравнительная степень: lettere} å spare.`,
  tr: 'Многие не знают, куда деваются деньги. Ответ может дать простой бюджет. Сначала запиши все постоянные расходы: аренду, страховку, кредиты. Потом запиши, сколько тратишь на еду, одежду и отдых. Многие удивляются, во сколько в сумме обходятся мелкие покупки. Кофе каждый день быстро превращается в несколько тысяч крон в год. Никто не требует, чтобы ты перестал себя радовать. Но если ты знаешь, куда уходят деньги, копить становится легче.' }
]});
TOPICS.push({ id: 'ferie', lvl: 'b1', no: 'På reise', ru: 'В поездке', words: `
en opplevelse|впечатление, переживание|n|opplevelsen, opplevelser, opplevelsene|Turen var en stor opplevelse.|Поездка произвела сильное впечатление.
en overnatting|ночёвка|n|overnattingen, overnattinger, overnattingene|Prisen gjelder to overnattinger.|Цена указана за две ночёвки.
en rute|маршрут|n|ruten, ruter, rutene|Vi valgte den korteste ruten.|Мы выбрали самый короткий маршрут.
en forsinkelse|задержка, опоздание|n|forsinkelsen, forsinkelser, forsinkelsene|Forsinkelsen varte i tre timer.|Задержка продлилась три часа.
en avgang|отправление|n|avgangen, avganger, avgangene|Neste avgang er klokka ti.|Следующее отправление в десять часов.
en ankomst|прибытие|n|ankomsten, ankomster, ankomstene|Ring meg etter ankomst.|Позвони мне после прибытия.
en bagasje|багаж|n|bagasjen|Bagasjen kom ikke fram.|Багаж не доехал.
en utsikt|вид|n|utsikten, utsikter, utsiktene|Utsikten fra toppen er fantastisk.|Вид с вершины потрясающий.
en severdighet|достопримечательность|n|severdigheten, severdigheter, severdighetene|Byen har mange severdigheter.|В городе много достопримечательностей.
et mål|цель|n|målet, mål, målene|Målet vårt var Nordkapp.|Нашей целью был Нордкап.
en mulighet|возможность|n|muligheten, muligheter, mulighetene|Her er det mulighet for å fiske.|Здесь есть возможность порыбачить.
en fare|опасность|n|faren, farer, farene|Det er fare for snøskred.|Есть опасность схода лавин.
et telt|палатка|n|teltet, telt, teltene|Vi sov i telt ved elva.|Мы ночевали в палатке у реки.
en ulykke|авария, несчастный случай|n|ulykken, ulykker, ulykkene|Veien er stengt etter en ulykke.|Дорога закрыта после аварии.
en ferge|паром|n|fergen, ferger, fergene|Fergen går hver halvtime.|Паром ходит каждые полчаса.
en sti|тропа|n|stien, stier, stiene|Følg stien langs vannet.|Иди по тропе вдоль озера.
å planlegge|планировать|v|planlegger, planla, har planlagt|Vi planlegger en tur til Lofoten.|Мы планируем поездку на Лофотены.
å avlyse|отменять|v|avlyser, avlyste, har avlyst|Konserten ble avlyst på grunn av regn.|Концерт отменили из-за дождя.
å rekke|успевать|v|rekker, rakk, har rukket|Vi rakk så vidt toget.|Мы едва успели на поезд.
å miste|терять|v|mister, mistet, har mistet|Hun har mistet passet sitt.|Она потеряла паспорт.
å anbefale|рекомендовать, советовать|v|anbefaler, anbefalte, har anbefalt|Kan du anbefale et godt hotell?|Можешь посоветовать хорошую гостиницу?
å overnatte|ночевать|v|overnatter, overnattet, har overnattet|De overnattet på ei hytte.|Они переночевали в хижине.
å utforske|исследовать, изучать|v|utforsker, utforsket, har utforsket|Barna utforsket hele stranda.|Дети исследовали весь пляж.
å unngå|избегать|v|unngår, unngikk, har unngått|Reis tidlig for å unngå kø.|Выезжай рано, чтобы избежать пробок.
å følge|следовать, провожать|v|følger, fulgte, har fulgt|Jeg kan følge deg til stasjonen.|Я могу проводить тебя до станции.
å glemme|забывать|v|glemmer, glemte, har glemt|Ikke glem billettene!|Не забудь билеты!
uventet|неожиданный|a|uventet, uventede|Vi fikk en uventet gjest.|К нам пришёл неожиданный гость.
imponerende|впечатляющий|a|imponerende, imponerende|Fossen er høy og imponerende.|Водопад высокий и впечатляющий.
bratt|крутой, отвесный|a|bratt, bratte|Stien er bratt på slutten.|В конце тропа крутая.
trygg|безопасный|a|trygt, trygge|Er det trygt å bade her?|Здесь безопасно купаться?
`, texts: [
{ no: 'Fergen som aldri kom', ru: 'Паром, который не пришёл', level: 2,
  text: `Vi hadde {planlagt|v|planla,planlegge,planlegger|После hadde стоит перфектная форма: planlagt} turen i flere måneder. Målet var ei lita øy {uten|p|ikke,med ikke,unntatt|uten: без} biler. Da vi kom til kaia, {stod|v|står,stå,stått|~Рассказ в прошедшем времени: stod} det på skjermen at fergen var innstilt på {grunn|n|tross,vegne,måte|på grunn av: из-за} av storm. {Først|d|Første,Fremst,Før|Først: сначала} ble alle skuffet. Så fortalte en gammel mann at vi kunne {overnatte|v|overnatter,overnattet,å overnatte|После kunne стоит инфинитив без å} hos ham. Vi spiste fiskesuppe og hørte på historier fra {den|r|det,de,denne|Перед прилагательным: den gamle tiden} gamle tiden. Neste morgen var havet {helt|d|hele,hel,helst|helt: совершенно, наречие} stille. Forsinkelsen ble den {beste|a|best,god,godeste|Превосходная степень с den: beste} delen av ferien.`,
  tr: 'Мы планировали поездку несколько месяцев. Целью был маленький остров без машин. Когда мы пришли на причал, на экране было написано, что паром отменён из-за шторма. Сначала все расстроились. Потом один старик сказал, что мы можем переночевать у него. Мы ели рыбный суп и слушали истории о старых временах. На следующее утро море было совершенно спокойным. Задержка стала лучшей частью отпуска.' },
{ no: 'Trygt på fjellet', ru: 'Безопасно в горах', level: 3,
  text: `Hvert år må mange turister {hentes|v|hente,henter,hentet|må + s-форма: «должны быть забраны», hentes} ned fra norske fjell. De fleste har ikke tenkt {på|p|om,til,for|tenke på: подумать о чём-то} at været kan skifte fort. Selv {om|c|som,at,for|selv om: хотя} sola skinner når du går hjemmefra, kan det snø på toppen. Ta {derfor|d|fordi,for,siden|derfor: поэтому} alltid med varme klær og kart. Fortell noen {hvor|d|hva,der,hvilken|Куда идёшь: hvor du går} du går og når du regner med å være tilbake. Følg de merkede stiene, og snu {i|p|på,til,om|snu i tide: вовремя повернуть назад} tide. Det er {ingen|pr|ingenting,noen,intet|ingen skam: никакого стыда} skam å snu, sier nordmenn. {Jo|d|Enn,Så,Mer|jo … jo: чем … тем} mer du planlegger, jo tryggere blir turen.`,
  tr: 'Каждый год многих туристов приходится эвакуировать с норвежских гор. Большинство не подумало о том, что погода может быстро измениться. Хотя, когда ты выходишь из дома, светит солнце, на вершине может идти снег. Поэтому всегда бери тёплую одежду и карту. Сообщи кому-нибудь, куда идёшь и когда рассчитываешь вернуться. Иди по размеченным тропам и вовремя поворачивай назад. Повернуть не стыдно, говорят норвежцы. Чем лучше планируешь, тем безопаснее поход.' }
]});
TOPICS.push({ id: 'medier', lvl: 'b1', no: 'Medier og nett', ru: 'Новости и интернет', words: `
en avis|газета|n|avisen, aviser, avisene|Han leser avisen hver morgen.|Он читает газету каждое утро.
en artikkel|статья|n|artikkelen, artikler, artiklene|Artikkelen handler om skolen.|Статья о школе.
en overskrift|заголовок|n|overskriften, overskrifter, overskriftene|Mange leser bare overskriften.|Многие читают только заголовок.
en kilde|источник|n|kilden, kilder, kildene|Hvilken kilde har du brukt?|Какой источник ты использовал?
en journalist|журналист|n|journalisten, journalister, journalistene|Journalisten ringte meg i går.|Вчера мне звонил журналист.
et program|программа|n|programmet, programmer, programmene|Programmet starter klokka åtte.|Программа начинается в восемь часов.
en skjerm|экран|n|skjermen, skjermer, skjermene|Barna sitter for mye foran skjermen.|Дети слишком много сидят перед экраном.
et passord|пароль|n|passordet, passord, passordene|Velg et langt passord.|Выбери длинный пароль.
en melding|сообщение|n|meldingen, meldinger, meldingene|Jeg fikk en melding fra banken.|Мне пришло сообщение из банка.
en bruker|пользователь|n|brukeren, brukere, brukerne|Appen har mange nye brukere.|У приложения много новых пользователей.
et nettsted|сайт|n|nettstedet, nettsteder, nettstedene|Nettstedet virker ikke i dag.|Сайт сегодня не работает.
en reklame|реклама|n|reklamen, reklamer, reklamene|Reklamen kommer hvert tiende minutt.|Реклама идёт каждые десять минут.
et rykte|слух|n|ryktet, rykter, ryktene|Det er bare et rykte.|Это всего лишь слух.
en mening|мнение|n|meningen, meninger, meningene|Hva er din mening om saken?|Какое у тебя мнение об этом деле?
en påstand|утверждение|n|påstanden, påstander, påstandene|Påstanden er ikke riktig.|Это утверждение неверно.
en hendelse|событие, происшествие|n|hendelsen, hendelser, hendelsene|Politiet undersøker hendelsen.|Полиция расследует происшествие.
et abonnement|подписка|n|abonnementet, abonnementer, abonnementene|Jeg vil si opp abonnementet.|Я хочу отменить подписку.
å laste ned|скачивать|v|laster ned, lastet ned, har lastet ned|Du kan laste ned filen her.|Здесь можно скачать файл.
å dukke opp|появляться|v|dukker opp, dukket opp, har dukket opp|Det dukket opp et nytt problem.|Появилась новая проблема.
å spre|распространять|v|sprer, spredte, har spredt|Nyheten spredte seg fort.|Новость быстро разошлась.
å stemme|голосовать, быть верным|v|stemmer, stemte, har stemt|Det stemmer ikke.|Это не так.
å påvirke|влиять|v|påvirker, påvirket, har påvirket|Reklame påvirker oss alle.|Реклама влияет на всех нас.
å sjekke|проверять|v|sjekker, sjekket, har sjekket|Sjekk kilden før du deler.|Проверь источник, прежде чем делиться.
å slette|удалять|v|sletter, slettet, har slettet|Jeg slettet bildet ved en feil.|Я удалил фотографию по ошибке.
å oppdatere|обновлять|v|oppdaterer, oppdaterte, har oppdatert|Husk å oppdatere telefonen.|Не забудь обновить телефон.
pålitelig|надёжный|a|pålitelig, pålitelige|Er dette en pålitelig kilde?|Это надёжный источник?
falsk|ложный, поддельный|a|falskt, falske|Profilen var falsk.|Профиль был поддельным.
offentlig|общественный, публичный|a|offentlig, offentlige|Møtet er offentlig.|Встреча открыта для всех.
aktuell|актуальный|a|aktuelt, aktuelle|Temaet er svært aktuelt nå.|Эта тема сейчас очень актуальна.
tydelig|ясный, отчётливый|a|tydelig, tydelige|Skriv kort og tydelig.|Пиши коротко и ясно.
`, texts: [
{ no: 'Meldingen fra banken', ru: 'Сообщение из банка', level: 2,
  text: `Torsdag kveld fikk Anne en melding {fra|p|med,hos,til|få en melding fra: получить от кого-то} banken. Det stod at noen hadde prøvd {å|t|og,at,på|prøve å + инфинитив} logge inn på kontoen hennes. Hun {måtte|v|må,å måtte,måttet|~Рассказ в прошедшем времени: måtte} trykke på en lenke og skrive passordet sitt. Først ble hun redd, men så la hun merke {til|p|på,av,om|legge merke til: заметить} at språket var rart. Banken {skriver|v|skrive,skrev,skrevet|~Общее правило, настоящее время: skriver} aldri «Kjære kunde klikk her». Anne ringte banken, {som|c|hvem,hvilken,at|который: som} bekreftet at meldingen var falsk. Nå har hun lært at hun {ikke bør|v|bør ikke,ikke å bør,bør aldri ikke|В придаточном после at ikke стоит перед глаголом} trykke på slike lenker. {Hvis|c|Om at,Da,At|Hvis: если} du er i tvil, er det best å ringe selv.`,
  tr: 'В четверг вечером Анне пришло сообщение из банка. Там было написано, что кто-то пытался войти в её счёт. Она должна была нажать на ссылку и ввести пароль. Сначала она испугалась, но потом заметила, что язык какой-то странный. Банк никогда не пишет «Дорогой клиент нажмите здесь». Анна позвонила в банк, и там подтвердили, что сообщение поддельное. Теперь она усвоила, что по таким ссылкам переходить не стоит. Если сомневаешься, лучше позвонить самому.' },
{ no: 'Lokalavisa', ru: 'Местная газета', level: 3,
  text: `I Norge finnes det over to hundre aviser, og {de fleste|pr|flere enn,mest,det meste|de fleste: большинство} er små lokalaviser. De skriver {om|p|på,over,av|skrive om: писать о чём-то} skoler, idrett og folk i nabolaget. {Mens|c|Under,Når som,Imens at|Mens: в то время как} riksavisene kjemper om de store sakene, vet lokalavisa hvem som {har fått|v|fått,få,har få|Перфект: har + fått} barn og hvem som pusser opp butikken. Stadig flere leser avisen på {nett|n|linje,luft,ledning|på nett: в интернете}, og det betyr at inntektene fra reklame blir {mindre|a|mindreste,minst,liten|inntekter … blir mindre: становятся меньше}. Noen aviser er {blitt|v|bli,ble,blir|er blitt: перфект от bli} lagt ned. Mange mener at det er farlig for demokratiet, {fordi|c|derfor,selv om,for å|fordi: потому что} noen må følge med på {det|pr|den,som,dem|det politikerne gjør: то, что делают политики} politikerne gjør.`,
  tr: 'В Норвегии больше двухсот газет, и большинство из них небольшие местные. Они пишут о школах, спорте и людях по соседству. Пока крупные газеты борются за большие темы, местная знает, у кого родился ребёнок и кто делает ремонт в магазине. Всё больше людей читают газету в интернете, а значит, доходы от рекламы становятся меньше. Некоторые газеты закрылись. Многие считают, что это опасно для демократии, потому что кто-то должен следить за тем, что делают политики.' }
]});
TOPICS.push({ id: 'miljo', lvl: 'b1', no: 'Miljø og klima', ru: 'Экология и климат', words: `
et miljø|окружающая среда|n|miljøet, miljøer, miljøene|Vi må ta vare på miljøet.|Мы должны беречь окружающую среду.
et klima|климат|n|klimaet, klimaer, klimaene|Klimaet er mildt ved kysten.|У побережья климат мягкий.
en forurensning|загрязнение|n|forurensningen, forurensninger, forurensningene|Forurensningen kommer fra trafikken.|Загрязнение идёт от транспорта.
et avfall|мусор, отходы|n|avfallet|Avfallet hentes hver mandag.|Мусор вывозят каждый понедельник.
en energi|энергия|n|energien|Vannkraft gir ren energi.|Гидроэнергетика даёт чистую энергию.
et utslipp|выброс|n|utslippet, utslipp, utslippene|Utslippene må ned.|Выбросы нужно сократить.
en løsning|решение|n|løsningen, løsninger, løsningene|Vi fant en enkel løsning.|Мы нашли простое решение.
en endring|изменение|n|endringen, endringer, endringene|Små endringer kan bety mye.|Небольшие изменения могут много значить.
en temperatur|температура|n|temperaturen, temperaturer, temperaturene|Temperaturen falt i natt.|Ночью температура упала.
en tørke|засуха|n|tørken, tørker, tørkene|Tørken varte hele sommeren.|Засуха длилась всё лето.
en flom|наводнение|n|flommen, flommer, flommene|Flommen ødela flere hus.|Наводнение разрушило несколько домов.
en storm|шторм, буря|n|stormen, stormer, stormene|Stormen kom om natten.|Шторм пришёл ночью.
en bonde|фермер, крестьянин|n|bonden, bønder, bøndene|Bonden venter på regn.|Фермер ждёт дождя.
ei jord|земля, почва|n|jorda|Jorda er tørr og hard.|Земля сухая и твёрдая.
en avling|урожай|n|avlingen, avlinger, avlingene|Avlingen ble dårlig i år.|В этом году урожай плохой.
et rovdyr|хищник|n|rovdyret, rovdyr, rovdyrene|Ulven er et rovdyr.|Волк — хищник.
en art|вид (животных, растений)|n|arten, arter, artene|Mange arter er i fare.|Многие виды в опасности.
en isbre|ледник|n|isbreen, isbreer, isbreene|Isbreen blir mindre hvert år.|Ледник с каждым годом уменьшается.
å kaste|бросать, выбрасывать|v|kaster, kastet, har kastet|Ikke kast mat!|Не выбрасывай еду!
å sortere|сортировать|v|sorterer, sorterte, har sortert|Vi sorterer papir og plast.|Мы сортируем бумагу и пластик.
å redusere|сокращать, уменьшать|v|reduserer, reduserte, har redusert|Byen vil redusere trafikken.|Город хочет сократить движение.
å øke|расти, увеличивать|v|øker, økte, har økt|Prisene øker hvert år.|Цены растут каждый год.
å beskytte|защищать|v|beskytter, beskyttet, har beskyttet|Loven beskytter ville dyr.|Закон защищает диких животных.
å forsvinne|исчезать|v|forsvinner, forsvant, har forsvunnet|Fisken forsvant fra elva.|Рыба исчезла из реки.
å smelte|таять|v|smelter, smeltet, har smeltet|Snøen smelter om våren.|Весной снег тает.
å true|угрожать|v|truer, truet, har truet|Tørken truer avlingene.|Засуха угрожает урожаю.
fornybar|возобновляемый|a|fornybart, fornybare|Vind er en fornybar energikilde.|Ветер — возобновляемый источник энергии.
skadelig|вредный|a|skadelig, skadelige|Røyken er skadelig for alle.|Дым вреден для всех.
sjelden|редкий|a|sjeldent, sjeldne|Dette er en sjelden fugl.|Это редкая птица.
bærekraftig|устойчивый, экологичный|a|bærekraftig, bærekraftige|Vi trenger bærekraftig turisme.|Нам нужен экологичный туризм.
`, texts: [
{ no: 'Pant', ru: 'Залог за бутылку', level: 2,
  text: `Når du kjøper brus i Norge, betaler du litt {ekstra|d|mere enn,mest,ekstrem|litt ekstra: немного сверху} for flaska. Pengene får du {tilbake|d|bak,bakover,til bake|få tilbake: получить обратно} når du leverer den i butikken. Dette kalles pant, og ordningen {har|v|er,ha,blir|Перфект: har eksistert} eksistert i over hundre år. Omtrent ni av ti flasker {blir|v|bli,å bli,blitt|Пассив: blir levert} levert. Derfor finner man sjelden flasker i naturen, og nye flasker kan {lages|v|lage,lager,laget|kan + s-форма: «могут быть сделаны», lages} av gamle. Noen barn samler flasker {for|p|til,på,med|for å + инфинитив: чтобы} å tjene lommepenger. Andre trykker {på|p|til,i,over|trykke på knappen: нажать кнопку} en egen knapp og gir pengene {til|p|for,på,hos|gi til: отдать кому-то} et godt formål.`,
  tr: 'Когда покупаешь в Норвегии газировку, немного доплачиваешь за бутылку. Деньги возвращают, когда сдаёшь её в магазине. Это называется pant, залог, и система существует больше ста лет. Сдают примерно девять бутылок из десяти. Поэтому на природе бутылки попадаются редко, а новые можно делать из старых. Некоторые дети собирают бутылки, чтобы заработать на карманные расходы. Другие нажимают отдельную кнопку и отдают деньги на доброе дело.' },
{ no: 'Isbreen som trekker seg tilbake', ru: 'Ледник отступает', level: 3,
  text: `Bestefaren til Kari {pleide|v|pleier,pleie,pleid|~pleide å: раньше обычно, прошедшее время} å ta turister med til isbreen. Den gang kunne man gå fra parkeringsplassen til isen {på|p|i,for,om|på fem minutter: за сколько времени} fem minutter. I dag tar turen {nesten|d|nest,neste,nært|nesten: почти} en time, fordi breen har {smeltet|v|smelte,smelter,smeltes|har + перфектная форма: smeltet} så mye. {Ifølge|p|Etter at,Følge,Gjennom|Ifølge: согласно} forskerne kan mange små isbreer forsvinne i løpet {av|p|til,for,fra|i løpet av: в течение} dette århundret. Det påvirker ikke bare turismen, {men|c|og,eller,så|ikke bare … men også: не только … но и} også elvene og kraftverkene. Kari har tatt bilder fra det {samme|a|like,lik,sammen|det samme stedet: то же место} stedet hvert år siden hun var barn. {Når|c|Da,Hvis at,Mens at|~Når: когда, если действие повторяется или обычно} hun legger bildene ved siden av hverandre, trenger hun ikke å forklare noe.`,
  tr: 'Дедушка Кари раньше водил туристов к леднику. Тогда от парковки до льда можно было дойти за пять минут. Сегодня дорога занимает почти час, потому что ледник сильно растаял. По словам исследователей, многие небольшие ледники могут исчезнуть в течение этого века. Это влияет не только на туризм, но и на реки и электростанции. Кари с детства каждый год снимает ледник с одного и того же места. Когда она кладёт снимки рядом, ей не нужно ничего объяснять.' }
]});
TOPICS.push({ id: 'arbeidsliv', lvl: 'b1', no: 'Arbeidslivet', ru: 'Карьера и коллеги', words: `
en stilling|должность, вакансия|n|stillingen, stillinger, stillingene|Det er mange søkere til stillingen.|На эту должность много кандидатов.
en utdanning|образование|n|utdanningen, utdanninger, utdanningene|Hun tok utdanning i utlandet.|Она получила образование за границей.
en bransje|отрасль|n|bransjen, bransjer, bransjene|Hvilken bransje jobber du i?|В какой отрасли ты работаешь?
en bedrift|предприятие, фирма|n|bedriften, bedrifter, bedriftene|Bedriften har femti ansatte.|На предприятии пятьдесят сотрудников.
en leder|руководитель|n|lederen, ledere, lederne|En god leder lytter.|Хороший руководитель умеет слушать.
et samarbeid|сотрудничество|n|samarbeidet|Takk for godt samarbeid.|Спасибо за хорошее сотрудничество.
en ferdighet|навык|n|ferdigheten, ferdigheter, ferdighetene|Du trenger digitale ferdigheter.|Тебе нужны цифровые навыки.
en frist|срок|n|fristen, frister, fristene|Fristen går ut på fredag.|Срок истекает в пятницу.
en rettighet|право (на что-то)|n|rettigheten, rettigheter, rettighetene|Alle ansatte har rettigheter.|У всех сотрудников есть права.
en plikt|обязанность|n|plikten, plikter, pliktene|Det er din plikt å si fra.|Сообщить об этом — твоя обязанность.
en oppsigelse|увольнение|n|oppsigelsen, oppsigelser, oppsigelsene|Oppsigelsen kom som et sjokk.|Увольнение стало шоком.
en fagforening|профсоюз|n|fagforeningen, fagforeninger, fagforeningene|Er du medlem av en fagforening?|Ты состоишь в профсоюзе?
en attest|справка, рекомендация|n|attesten, attester, attestene|Be om en attest når du slutter.|Попроси рекомендацию, когда будешь увольняться.
en overtid|сверхурочная работа|n|overtiden|Hun jobbet overtid hele uka.|Она всю неделю работала сверхурочно.
et ansvar|ответственность|n|ansvaret|Jeg tar ansvar for feilen.|Я беру на себя ответственность за ошибку.
en praksis|практика, стажировка|n|praksisen|Studentene er ute i praksis.|Студенты сейчас на практике.
en kunnskap|знание|n|kunnskapen, kunnskaper, kunnskapene|Han deler gjerne kunnskapen sin.|Он охотно делится знаниями.
å ansette|принимать на работу|v|ansetter, ansatte, har ansatt|De ansatte to nye kokker.|Они наняли двух новых поваров.
å delta|участвовать|v|deltar, deltok, har deltatt|Alle kan delta i møtet.|В собрании могут участвовать все.
å fullføre|завершать|v|fullfører, fullførte, har fullført|Hun fullførte kurset i vår.|Она закончила курс весной.
å forbedre|улучшать|v|forbedrer, forbedret, har forbedret|Jeg vil forbedre norsken min.|Я хочу улучшить свой норвежский.
å oppnå|достигать|v|oppnår, oppnådde, har oppnådd|Vi har oppnådd mye sammen.|Мы многого достигли вместе.
å tilby|предлагать|v|tilbyr, tilbød, har tilbudt|De tilbød meg fast jobb.|Мне предложили постоянную работу.
å utsette|откладывать|v|utsetter, utsatte, har utsatt|Vi må utsette møtet.|Нам нужно отложить встречу.
å organisere|организовывать|v|organiserer, organiserte, har organisert|Hvem organiserer julebordet?|Кто организует рождественский ужин?
å si opp|увольнять, увольняться|v|sier opp, sa opp, har sagt opp|Han sa opp etter en måned.|Он уволился через месяц.
dyktig|умелый, способный|a|dyktig, dyktige|Vi søker en dyktig selger.|Мы ищем умелого продавца.
selvstendig|самостоятельный|a|selvstendig, selvstendige|Du må kunne jobbe selvstendig.|Нужно уметь работать самостоятельно.
erfaren|опытный|a|erfarent, erfarne|Hun er en erfaren leder.|Она опытный руководитель.
midlertidig|временный|a|midlertidig, midlertidige|Stillingen er midlertidig.|Должность временная.
`, texts: [
{ no: 'Første dag i ny jobb', ru: 'Первый день на новой работе', level: 2,
  text: `Samir har nettopp {begynt|v|begynne,begynte,begynner|har + перфектная форма: begynt} i en bedrift som bygger båter. Den første dagen ble han overrasket {over|p|av at,på,fra|overrasket over: удивлён чему-то} hvor uformelt alt var. Sjefen spiste lunsj {sammen|d|samme,til sammen,begge|sammen med: вместе с} med de ansatte og ville bli kalt ved fornavn. Ingen {sa|v|sier,si,sagt|~Рассказ в прошедшем времени: sa} tydelig hva han skulle gjøre. I stedet spurte de hva han {selv|pr|selve,seg,sin|~hva han selv mente: что он сам думает} mente. Samir var vant {til|p|av,på,for|vant til: привыкший к} at lederen bestemte alt. Etter {hvert|pr|hver,alle,annet|etter hvert: постепенно} forstod han at det forventes at man tar ansvar og jobber {selvstendig|a|selvstendige,selvstendigt,selvstendighet|Наречие от прилагательного на -ig без -t: selvstendig}.`,
  tr: 'Самир только что начал работать в фирме, которая строит лодки. В первый день его удивило, насколько всё неформально. Начальник обедал вместе с сотрудниками и хотел, чтобы его звали по имени. Никто чётко не говорил, что ему делать. Вместо этого спрашивали, что думает он сам. Самир привык, что всё решает руководитель. Постепенно он понял: здесь ожидают, что человек берёт на себя ответственность и работает самостоятельно.' },
{ no: 'Søknaden', ru: 'Заявка на работу', level: 3,
  text: `En god jobbsøknad er kort og {rettet|v|rette,retter,rettes|er rettet mot: направлен на, причастие} mot én bestemt stilling. Start med {hvorfor|d|fordi,derfor,grunnen|Косвенный вопрос «почему»: hvorfor} du søker, ikke med hvor du er født. Vis at du har {lest|v|leste,lese,leser|har + перфектная форма: lest} utlysningen nøye. {Dersom|c|Som om,Selv,Enten|Dersom: если, книжнее, чем hvis} arbeidsgiveren ber om samarbeidsevner, bør du gi et eksempel fra {tidligere|a|tidlig,tidligste,før|tidligere jobber: прежние места работы} jobber. Ikke skriv at du er dyktig {uten|p|uten om,utenfor,ikke|uten å + инфинитив: не делая чего-то} å vise det. La gjerne en venn {lese|v|leser,å lese,lest|la noen + инфинитив без å: lese} gjennom teksten før du sender den. Og husk fristen: Selv den {beste|a|best,bedre,god|Превосходная степень после den: beste} søknaden hjelper lite hvis den kommer for {sent|d|sen,senere,sene|for sent: слишком поздно}.`,
  tr: 'Хорошая заявка на работу коротка и рассчитана на одну конкретную должность. Начни с того, почему ты подаёшь заявку, а не с того, где родился. Покажи, что внимательно прочитал объявление. Если работодатель просит умения работать в команде, приведи пример с прежних мест работы. Не пиши, что ты умелый, не показав этого. Дай другу прочитать текст, прежде чем отправлять. И помни о сроке: даже лучшая заявка мало поможет, если придёт слишком поздно.' }
]});
