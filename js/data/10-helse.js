TOPICS.push({ id: 'helse', no: 'Helse', ru: 'Здоровье', words: `
en kropp|тело|n|kroppen, kropper, kroppene|Jeg har vondt i hele kroppen.|У меня болит всё тело.
et hode|голова|n|hodet, hoder, hodene|Jeg har vondt i hodet.|У меня болит голова.
ei hånd|рука (кисть)|n|hånda, hender, hendene|Husk å vaske hendene.|Не забудь помыть руки.
en fot|нога (стопа)|n|foten, føtter, føttene|Jeg er kald på føttene.|У меня замёрзли ноги.
en mage|живот|n|magen, mager, magene|Han har vondt i magen.|У него болит живот.
en rygg|спина|n|ryggen, rygger, ryggene|Hun har problemer med ryggen.|У неё проблемы со спиной.
en hals|горло, шея|n|halsen, halser, halsene|Jeg er sår i halsen.|У меня саднит горло.
en lege|врач|n|legen, leger, legene|Du bør gå til legen.|Тебе стоит пойти к врачу.
et sykehus|больница|n|sykehuset, sykehus, sykehusene|Hun ligger på sykehuset.|Она лежит в больнице.
et apotek|аптека|n|apoteket, apotek, apotekene|Apoteket er åpent til åtte.|Аптека открыта до восьми.
en medisin|лекарство|n|medisinen, medisiner, medisinene|Ta medisinen to ganger om dagen.|Принимай лекарство два раза в день.
en feber|температура, жар|n|feberen|Barnet har feber.|У ребёнка температура.
en forkjølelse|простуда|n|forkjølelsen, forkjølelser, forkjølelsene|Det er bare en forkjølelse.|Это просто простуда.
å føle|чувствовать|v|føler, følte, har følt|Jeg føler meg bedre i dag.|Сегодня я чувствую себя лучше.
å hvile|отдыхать, набираться сил|v|hviler, hvilte, har hvilt|Du må hvile litt.|Тебе нужно немного отдохнуть.
å trene|тренироваться|v|trener, trente, har trent|Hun trener tre ganger i uka.|Она тренируется три раза в неделю.
å puste|дышать|v|puster, pustet, har pustet|Pust dypt inn.|Вдохни глубоко.
å hoste|кашлять|v|hoster, hostet, har hostet|Han hoster hele natta.|Он кашляет всю ночь.
å skade|повредить, поранить|v|skader, skadet, har skadet|Han skadet foten på trening.|Он повредил ногу на тренировке.
syk|больной|a|sykt, syke|Jeg er syk i dag.|Я сегодня болею.
frisk|здоровый|a|friskt, friske|Jeg er frisk igjen.|Я снова здоров.
trøtt|сонный, уставший|a|trøtt, trøtte|Barna er trøtte om kvelden.|Вечером дети сонные.
vond|болезненный, плохой|a|vondt, vonde|Jeg har en vond tann.|У меня болит зуб.
kanskje|может быть|d||Kanskje du bør ringe legen.|Может быть, тебе стоит позвонить врачу.
et øye|глаз|n|øyet, øyne, øynene|Hun har blå øyne.|У неё голубые глаза.
et øre|ухо|n|øret, ører, ørene|Jeg har vondt i øret.|У меня болит ухо.
ei nese|нос|n|nesa, neser, nesene|Nesa mi er kald.|У меня замёрз нос.
en munn|рот|n|munnen, munner, munnene|Kan du åpne munnen?|Открой, пожалуйста, рот.
en tann|зуб|n|tannen, tenner, tennene|Jeg pusser tennene hver kveld.|Я чищу зубы каждый вечер.
en arm|рука (вся)|n|armen, armer, armene|Han har vondt i armen.|У него болит рука.
et bein|нога (вся), кость|n|beinet, bein, beina|Hun brakk beinet i fjor.|В прошлом году она сломала ногу.
en tannlege|зубной врач|n|tannlegen, tannleger, tannlegene|Jeg har time hos tannlegen.|Я записан к зубному врачу.
en resept|рецепт (на лекарство)|n|resepten, resepter, reseptene|Du trenger resept på denne medisinen.|На это лекарство нужен рецепт.
å legge seg|ложиться|v|legger seg, la seg, lagt seg|Jeg legger meg klokka elleve.|Я ложусь спать в одиннадцать.
svak|слабый|a|svakt, svake|Jeg føler meg litt svak.|Я чувствую небольшую слабость.
farlig|опасный|a|farlig, farlige|Er det farlig?|Это опасно?
`, texts: [
{ no: 'Hos legen', ru: 'У врача', level: 1,
  text: `«Hva kan jeg {hjelpe|v|hjelper,hjalp,hjulpet|После kan стоит инфинитив без å: hjelpe} deg med?» spør legen. «Jeg har {vondt|n|vond,vonde|ha vondt i: испытывать боль в. Здесь vondt существительное: боль} i halsen og hoster mye.» «Har du {feber|n|apotek,sykehus,rygg|ha feber: иметь температуру}?» «Ja, litt.» «Du må {hvile|v|hviler,hvilte,hvilt|После må стоит инфинитив без å: hvile} og drikke mye vann. Kom tilbake hvis du ikke blir {bedre|a|beste,best,godt|bli bedre: поправляться} før fredag.»`,
  tr: '«Чем я могу помочь?» — спрашивает врач. «У меня болит горло, и я много кашляю». «Температура есть?» «Да, небольшая». «Вам нужно отдыхать и пить много воды. Приходите снова, если до пятницы не станет лучше».' },
{ no: 'Syk hjemme', ru: 'Болею дома', level: 2,
  text: `Jeg {har|v|er,ha,blir|Har vært: составное прошедшее время} vært syk i tre dager. Hodet er tungt, og jeg er {trøtt/trett|a|trøtte,trøtthet|Jeg, единственное число: trøtt} hele tiden. I går gikk mannen min {til|p|av,med,ved|gå til apoteket: идти в аптеку} apoteket og kjøpte {medisin|n|feber,lege,rygg|В аптеке покупают лекарство: medisin}. I dag {føler|v|føle,følt,føl|Глагол в настоящем времени: føler} jeg meg litt bedre. {Kanskje|d|Aldri,Derfor,Enn|kanskje: может быть} jeg kan gå på jobb på mandag.`,
  tr: 'Я болею уже три дня. Голова тяжёлая, и я всё время сонная. Вчера муж сходил в аптеку и купил лекарство. Сегодня я чувствую себя немного лучше. Может быть, в понедельник я смогу пойти на работу.' },
{ no: 'En sunnere hverdag', ru: 'Здоровые будни', level: 3,
  text: `For et år siden {bestemte|v|bestemmer,bestemme,bestemt|For et år siden (год назад) требует прошедшего времени: bestemte} jeg meg for å leve {sunnere|d|sunn,sunne,sunnest|Здоровее, чем раньше, сравнительная степень: sunnere}. Nå {trener|v|trene,trent,trente|Nå указывает на настоящее время: trener} jeg to ganger {i|p|til,av,med|to ganger i uka: два раза в неделю} uka. {I stedet for|p|På grunn av,På vegne av|i stedet for: вместо того чтобы} å ta heisen går jeg opp trappa. Ryggen, som ofte var {vond|a|vondt,vonde|Ryggen, мужской род: vond}, er mye bedre. Det viktigste er {å|t|og,at,som|Перед инфинитивом sove стоит å} sove nok.`,
  tr: 'Год назад я решил вести более здоровый образ жизни. Теперь я тренируюсь два раза в неделю. Вместо того чтобы ехать на лифте, я поднимаюсь по лестнице. Спине, которая часто болела, гораздо лучше. Важнее всего высыпаться.' }
]});
