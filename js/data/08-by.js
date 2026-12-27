TOPICS.push({ id: 'by', no: 'Byen', ru: 'Город и транспорт', words: `
en by|город|n|byen, byer, byene|Bergen er en vakker by.|Берген — красивый город.
ei gate|улица|n|gata, gater, gatene|Kafeen ligger i denne gata.|Кафе находится на этой улице.
en buss|автобус|n|bussen, busser, bussene|Bussen går hvert tiende minutt.|Автобус ходит каждые десять минут.
et tog|поезд|n|toget, tog, togene|Toget er forsinket.|Поезд опаздывает.
en bil|машина|n|bilen, biler, bilene|Bilen står i garasjen.|Машина стоит в гараже.
en sykkel|велосипед|n|sykkelen, sykler, syklene|Sykkelen min er rød.|Мой велосипед красный.
en stasjon|станция, вокзал|n|stasjonen, stasjoner, stasjonene|Toget står på stasjonen.|Поезд стоит на станции.
en holdeplass|остановка|n|holdeplassen, holdeplasser, holdeplassene|Neste holdeplass er rådhuset.|Следующая остановка — ратуша.
en flyplass|аэропорт|n|flyplassen, flyplasser, flyplassene|Hvordan kommer jeg til flyplassen?|Как мне добраться до аэропорта?
et sentrum|центр города|n|sentrumet|Vi møtes i sentrum.|Встречаемся в центре.
et kart|карта|n|kartet, kart, kartene|Har du et kart over byen?|У тебя есть карта города?
ei bru|мост|n|brua, bruer, bruene|Gå over brua og ta til høyre.|Перейди мост и поверни направо.
et hjørne|угол|n|hjørnet, hjørner, hjørnene|Banken ligger på hjørnet.|Банк находится на углу.
å kjøre|ехать, вести машину|v|kjører, kjørte, har kjørt|Kan du kjøre meg hjem?|Можешь отвезти меня домой?
å gå|идти, ходить|v|går, gikk, har gått|Jeg går til jobben.|Я хожу на работу пешком.
å vente|ждать|v|venter, ventet, har ventet|Jeg venter på bussen.|Я жду автобус.
å reise|ездить, путешествовать|v|reiser, reiste, har reist|Vi reiser med tog.|Мы едем на поезде.
å finne|находить|v|finner, fant, har funnet|Jeg finner ikke veien.|Я не могу найти дорогу.
å sykle|ездить на велосипеде|v|sykler, syklet, har syklet|Hun sykler til skolen.|Она ездит в школу на велосипеде.
nær|близкий|a|nært, nære|De er nære venner.|Они близкие друзья.
lang|длинный|a|langt, lange|Det er lang vei til flyplassen.|До аэропорта долгая дорога.
rask|быстрый|a|raskt, raske|Toget er raskere enn bussen.|Поезд быстрее автобуса.
stengt|закрытый|a|stengt, stengte|Veien er stengt.|Дорога закрыта.
rett fram|прямо|d||Gå rett fram to hundre meter.|Иди прямо двести метров.
en vei|дорога, путь|n|veien, veier, veiene|Kan du vise meg veien?|Можешь показать мне дорогу?
et torg|площадь|n|torget, torg, torgene|Vi møtes på torget.|Встречаемся на площади.
en bygning|здание|n|bygningen, bygninger, bygningene|Rådhuset er en stor bygning.|Ратуша находится в большом здании.
en park|парк|n|parken, parker, parkene|Vi går en tur i parken.|Мы гуляем в парке.
et bibliotek|библиотека|n|biblioteket, bibliotek, bibliotekene|Biblioteket stenger klokka sju.|Библиотека закрывается в семь часов.
en trikk|трамвай|n|trikken, trikker, trikkene|Trikken kommer om fem minutter.|Трамвай придёт через пять минут.
ei kirke|церковь|n|kirka, kirker, kirkene|Kirka ligger ved torget.|Церковь стоит у площади.
å stoppe|останавливаться|v|stopper, stoppet, stoppet|Stopper bussen her?|Автобус здесь останавливается?
å parkere|парковать|v|parkerer, parkerte, parkert|Hvor kan jeg parkere?|Где можно припарковаться?
forsinket|опаздывающий, задержанный|a|forsinket, forsinkede|Toget er ti minutter forsinket.|Поезд опаздывает на десять минут.
til høyre|направо|d||Gå til høyre ved kirka.|У церкви поверни направо.
til venstre|налево|d||Banken ligger til venstre.|Банк находится слева.
`, texts: [
{ no: 'Hvor er stasjonen?', ru: 'Где вокзал?', level: 1,
  text: `«Unnskyld, hvor {er|v|være,vært,bor|Глагол в настоящем времени: er} stasjonen?» «Gå rett fram og {ta|v|tar,tok,tatt|Совет или просьба, повелительная форма: ta} til høyre ved banken.» «Er det {langt|a|lang,lange|После det er без существительного прилагательное в среднем роде: langt}?» «Nei, du kan {gå|v|går,gikk,gått|После kan стоит инфинитив без å: gå} dit på fem {minutter/minutt|n|time,minuttet,minuttene|После fem нужно множественное число без артикля: minutter (форма minutt тоже допустима)}.» «Tusen {takk|n|god,hei,nei|tusen takk: большое спасибо} for hjelpen!»`,
  tr: '«Извините, где вокзал?» «Идите прямо и поверните направо у банка». «Это далеко?» «Нет, туда можно дойти за пять минут». «Большое спасибо за помощь!»' },
{ no: 'Forsinket', ru: 'Опоздание', level: 2,
  text: `I går morges {kom|v|kommer,komme,kommet|I går morges (вчера утром) требует прошедшего времени: kom} ikke bussen. Vi var ti personer som sto og {ventet/venta|v|venter,vente,vent|Sto стоит в прошедшем времени, ventet тоже} på {holdeplassen|n|holdeplass,holdeplasser|Речь о конкретной остановке, определённая форма: holdeplassen}. Etter tjue minutter begynte jeg {å|t|og,at,som|Перед инфинитивом gå стоит å} gå. Jeg kom for {sent/seint|d|sen,sene,senest|komme for sent: опоздать} til jobben, {men|c|fordi,hvis,at|men: но} sjefen lo bare. Hun hadde {mistet/mista|v|mister,miste,mist|После hadde нужно причастие: mistet} bussen selv.`,
  tr: 'Вчера утром автобус не пришёл. Нас было десять человек, мы стояли и ждали на остановке. Через двадцать минут я пошёл пешком. Я опоздал на работу, но начальница только засмеялась. Она сама опоздала на автобус.' },
{ no: 'På sykkel til jobben', ru: 'На работу на велосипеде', level: 3,
  text: `Før kjørte jeg bil, men nå {sykler|v|syklet,sykle,sykkel|Nå указывает на настоящее время: sykler} jeg til jobben. Det er {raskere|a|rask,raskest,raske|Перед enn нужна сравнительная степень: raskere} enn å sitte i kø. Den {lengste|a|lang,langt,lenge|Самая длинная часть, превосходная степень с -e после den: lengste} delen av veien går langs elva. {Hvis|c|Enn,Derfor,At|hvis: если} det snør, tar jeg toget. Siden jeg begynte å sykle, har jeg {følt|v|føler,følte,føle|После har нужно причастие: følt} meg mye friskere. Dessuten {sparer|v|spare,spart,spar|После dessuten сразу идёт глагол: sparer jeg} jeg penger.`,
  tr: 'Раньше я ездил на машине, а теперь езжу на работу на велосипеде. Это быстрее, чем стоять в пробке. Самая длинная часть пути идёт вдоль реки. Если идёт снег, я еду на поезде. С тех пор как я начал ездить на велосипеде, я чувствую себя гораздо бодрее. К тому же я экономлю деньги.' }
]});
