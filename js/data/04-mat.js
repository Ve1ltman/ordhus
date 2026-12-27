TOPICS.push({ id: 'mat', no: 'Mat og drikke', ru: 'Еда', words: `
et brød|хлеб|n|brødet, brød, brødene|Jeg kjøper ferskt brød hver dag.|Я каждый день покупаю свежий хлеб.
en ost|сыр|n|osten, oster, ostene|Vil du ha ost på brødet?|Хочешь сыр на хлеб?
en fisk|рыба|n|fisken, fisker, fiskene|Vi spiser fisk to ganger i uka.|Мы едим рыбу два раза в неделю.
et kjøtt|мясо|n|kjøttet|Hun spiser ikke kjøtt.|Она не ест мясо.
en grønnsak|овощ|n|grønnsaken, grønnsaker, grønnsakene|Du bør spise flere grønnsaker.|Тебе стоит есть больше овощей.
en frukt|фрукт|n|frukten, frukter, fruktene|Det ligger frukt på bordet.|На столе лежат фрукты.
et eple|яблоко|n|eplet, epler, eplene|Hun spiser et eple hver dag.|Она каждый день ест яблоко.
en potet|картофелина|n|poteten, poteter, potetene|Kan du skrelle potetene?|Можешь почистить картошку?
ei melk|молоко|n|melka|Jeg tar melk i kaffen.|Я пью кофе с молоком.
et vann|вода|n|vannet, vann, vannene|Kan jeg få et glass vann?|Можно мне стакан воды?
en frokost|завтрак|n|frokosten, frokoster, frokostene|Vi spiser frokost klokka sju.|Мы завтракаем в семь часов.
en middag|горячий обед, ужин|n|middagen, middager, middagene|Hva skal vi ha til middag?|Что у нас будет на ужин?
en regning|счёт|n|regningen, regninger, regningene|Kan vi få regningen, takk?|Можно нам счёт, пожалуйста?
å spise|есть, кушать|v|spiser, spiste, har spist|Vi spiser klokka fem.|Мы едим в пять часов.
å drikke|пить|v|drikker, drakk, har drukket|Hva vil du drikke?|Что ты будешь пить?
å bestille|заказывать|v|bestiller, bestilte, har bestilt|Er dere klare til å bestille?|Вы готовы сделать заказ?
å smake|пробовать, быть на вкус|v|smaker, smakte, har smakt|Suppa smaker veldig godt.|Суп очень вкусный.
å steke|жарить|v|steker, stekte, har stekt|Jeg steker egg til frokost.|Я жарю яйца на завтрак.
å koke|варить, кипятить|v|koker, kokte, har kokt|Potetene må koke i tjue minutter.|Картошка должна вариться двадцать минут.
sulten|голодный|a|sultent, sultne|Er du sulten?|Ты хочешь есть?
god|хороший, вкусный|a|godt, gode|Kaka var veldig god.|Торт был очень вкусный.
fersk|свежий|a|ferskt, ferske|Fisken er helt fersk.|Рыба совсем свежая.
søt|сладкий|a|søtt, søte|Denne kaka er for søt.|Этот торт слишком сладкий.
gjerne|охотно, с удовольствием|d||Jeg vil gjerne ha en kaffe.|Мне, пожалуйста, кофе.
et egg|яйцо|n|egget, egg, eggene|Jeg spiser et egg til frokost.|Я ем яйцо на завтрак.
et smør|сливочное масло|n|smøret|Vil du ha smør på brødet?|Хочешь масла на хлеб?
et salt|соль|n|saltet|Suppa trenger litt salt.|Супу не хватает соли.
et sukker|сахар|n|sukkeret|Jeg drikker kaffe uten sukker.|Я пью кофе без сахара.
ei suppe|суп|n|suppa, supper, suppene|Suppa er varm.|Суп горячий.
en kniv|нож|n|kniven, kniver, knivene|Kniven ligger på bordet.|Нож лежит на столе.
en gaffel|вилка|n|gaffelen, gafler, gaflene|Kan jeg få en gaffel?|Можно мне вилку?
ei skje|ложка|n|skjea, skjeer, skjeene|Hun spiser suppe med skje.|Она ест суп ложкой.
en kopp|чашка|n|koppen, kopper, koppene|Vil du ha en kopp te?|Хочешь чашку чая?
å kutte|резать, нарезать|v|kutter, kuttet, kuttet|Kan du kutte brødet?|Можешь нарезать хлеб?
tørst|испытывающий жажду|a|tørst, tørste|Jeg er veldig tørst.|Я очень хочу пить.
sterk|крепкий, острый, сильный|a|sterkt, sterke|Kaffen er for sterk.|Кофе слишком крепкий.
`, texts: [
{ no: 'Frokost', ru: 'Завтрак', level: 1,
  text: `Jeg {spiser|v|spise,spist,spis|После jeg нужен глагол в настоящем времени: spiser} frokost klokka sju hver {dag|n|dager,dagene|После hver нужно единственное число: dag}. Jeg tar to skiver {brød|n|brødet,brødene|После меры (to skiver) нужна неопределённая форма: brød} med ost. Barna drikker {melk|n|ost,eple,brød|Пить можно молоко: melk}, men jeg drikker kaffe. Kaffen må {være|v|er,var,vært|После må стоит инфинитив без å: være} varm og sterk. Etterpå spiser jeg {et|r|en,ei|Eple среднего рода: et eple} eple.`,
  tr: 'Я завтракаю в семь часов каждый день. Я беру два куска хлеба с сыром. Дети пьют молоко, а я пью кофе. Кофе должен быть горячим и крепким. Потом я ем яблоко.' },
{ no: 'På restaurant', ru: 'В ресторане', level: 2,
  text: `I går var vi {på|p|til,av,om|på restaurant: в ресторане} restaurant. Kelneren spurte: «Hva vil dere {ha|v|har,hadde,hatt|После vil стоит инфинитив без å: ha}?» Jeg {bestilte|v|bestiller,bestille,bestill|Рассказ идёт в прошедшем времени: bestilte} fisk, og mannen min bestilte kjøtt. Maten smakte veldig {godt|d|god,gode,best|После smake нужно наречие: godt}. Etter middagen var vi ikke {sultne|a|sulten,sultent|Vi, множественное число: sultne} lenger, {så|c|fordi,eller,at|så: поэтому} vi tok bare kaffe. Til slutt ba vi om {regningen|n|frokosten,poteten,grønnsaken|be om regningen: попросить счёт}.`,
  tr: 'Вчера мы были в ресторане. Официант спросил: «Что вы будете?» Я заказала рыбу, а муж заказал мясо. Еда была очень вкусная. После ужина мы уже не были голодны, поэтому взяли только кофе. В конце мы попросили счёт.' },
{ no: 'Fiskesuppe', ru: 'Рыбный суп', level: 3,
  text: `Først må du {skrelle|v|skreller,skrelte,skrelt|После må стоит инфинитив без å: skrelle} potetene og {kutte|v|kutter,kuttet,kutt|Må относится и ко второму глаголу: kutte} dem i små biter. Kok dem {i|p|ved,til,av|i ti minutter: в течение десяти минут} ti minutter. Så har du i fløte, melk og {fersk|a|ferskt,ferske|Fisk мужского рода: fersk fisk} fisk. Suppa skal bli varm, {men|c|fordi,at,om|men: но} den skal ikke koke. Smak på suppa {før|c|enn,at,som|før: прежде чем} du serverer den. Den smaker {bedre|d|godt,best,god|Перед enn нужна сравнительная степень: bedre} enn suppe fra pose.`,
  tr: 'Сначала нужно почистить картошку и нарезать её маленькими кусочками. Вари её десять минут. Затем добавь сливки, молоко и свежую рыбу. Суп должен стать горячим, но кипеть не должен. Попробуй суп, прежде чем подавать. Он вкуснее, чем суп из пакета.' }
]});
