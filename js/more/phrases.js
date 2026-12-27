/* Готовые фразы по темам. Формат: норвежский | русский | когда говорят (необязательно) */
const PHRASES = {};
const phrases = (id, s) => { PHRASES[id] = s.trim().split('\n').map(l => { const [no, ru, note] = l.split('|'); return { no, ru, note: note || '', topic: id }; }); };
phrases('hilsen', `
Hei, hva heter du?|Привет, как тебя зовут?
Hyggelig å møte deg!|Приятно познакомиться!
Hvor kommer du fra?|Откуда ты?
Hvordan går det?|Как дела?|Обычный ответ: Bra, takk.
Bare bra, takk. Og med deg?|Всё хорошо, спасибо. А у тебя?
Jeg snakker litt norsk.|Я немного говорю по-норвежски.
Unnskyld, jeg forstår ikke.|Извини, я не понимаю.
Kan du si det en gang til?|Можешь сказать это ещё раз?
Hva betyr det?|Что это значит?
Ha det bra! Vi sees!|Пока! Увидимся!|Коротко говорят просто Ha det!`);
phrases('familie', `
Har du søsken?|У тебя есть братья или сёстры?
Jeg har en bror og to søstre.|У меня брат и две сестры.
Hvor gammel er datteren din?|Сколько лет твоей дочери?
Gratulerer med dagen!|С днём рождения!|Так поздравляют и с днём рождения, и с праздником 17 мая.
Er du gift?|Ты женат? Ты замужем?
Vi har vært sammen i tre år.|Мы вместе три года.
Hils familien din!|Передавай привет семье!
Hun ligner på moren sin.|Она похожа на свою маму.
Barna går i barnehagen.|Дети ходят в детский сад.
Jeg er veldig glad i deg.|Ты мне очень дорог.|Тёплые слова для родных и друзей.`);
phrases('hus', `
Kom inn!|Заходи!
Velkommen til oss!|Добро пожаловать к нам!
Du må ta av deg skoene.|Обувь нужно снять.|В норвежских домах так принято.
Hvor er badet?|Где ванная?|Так вежливо спрашивают и про туалет.
Leiligheten har to soverom.|В квартире две спальни.
Hvor mye koster leia i måneden?|Сколько стоит аренда в месяц?
Er strøm inkludert?|Электричество включено?
Vi skal flytte neste uke.|Мы переезжаем на следующей неделе.
Kan du slå av lyset?|Можешь выключить свет?
Takk for sist!|Спасибо за прошлую встречу!|Говорят при следующей встрече после гостей или вечеринки.`);
phrases('mat', `
Kan jeg få menyen?|Можно мне меню?
Jeg vil gjerne ha fiskesuppe.|Я бы хотел рыбный суп.
Hva anbefaler du?|Что ты посоветуешь?
Jeg er allergisk mot nøtter.|У меня аллергия на орехи.
Er det kjøtt i denne retten?|В этом блюде есть мясо?
Kan vi få regningen, takk?|Можно нам счёт, пожалуйста?
Det smaker veldig godt!|Очень вкусно!
Vil du ha mer kaffe?|Хочешь ещё кофе?
Nei takk, jeg er mett.|Нет, спасибо, я уже не голоден.
Takk for maten!|Спасибо за еду!|Говорят, вставая из-за стола.`);
phrases('skole', `
Kan du hjelpe meg?|Можешь мне помочь?
Hvordan skriver man det?|Как это пишется?
Hva heter det på norsk?|Как это называется по-норвежски?
Jeg har et spørsmål.|У меня вопрос.
Hvilken side er vi på?|На какой мы странице?
Når er det friminutt?|Когда перемена?
Jeg har glemt boka hjemme.|Я забыл книгу дома.
Kan du snakke litt saktere?|Можешь говорить чуть медленнее?
Vi har prøve på fredag.|В пятницу у нас контрольная.
Lykke til!|Удачи!`);
phrases('jobb', `
Hva jobber du med?|Кем ты работаешь?
Jeg jobber på et sykehus.|Я работаю в больнице.
Jeg søker jobb.|Я ищу работу.
Når kan du begynne?|Когда ты можешь начать?
Jeg blir litt forsinket i dag.|Я сегодня немного опоздаю.
Jeg er syk og kan ikke komme.|Я болею и не смогу прийти.
Skal vi ta en pause?|Сделаем перерыв?
Kan vi ta et møte i morgen?|Можем встретиться завтра?
Kan du sende meg en e-post?|Можешь прислать мне электронное письмо?
God helg!|Хороших выходных!|Так прощаются в пятницу.`);
phrases('fritid', `
Hva liker du å gjøre?|Чем ты любишь заниматься?
Skal vi gå på kino?|Пойдём в кино?
Har du lyst til å bli med?|Хочешь пойти с нами?
Ja, gjerne!|Да, с удовольствием!
Jeg har dessverre ikke tid.|У меня, к сожалению, нет времени.
Når begynner konserten?|Когда начинается концерт?
To billetter, takk.|Два билета, пожалуйста.
Vi går ofte på tur.|Мы часто ходим в походы.
Hva gjorde du i helgen?|Что ты делал на выходных?
God tur!|Хорошей прогулки!|Говорят и тем, кто уезжает в поездку.`);
phrases('by', `
Unnskyld, hvor er stasjonen?|Извините, где вокзал?
Går denne bussen til sentrum?|Этот автобус идёт в центр?
Når går neste tog?|Когда следующий поезд?
Hvor kan jeg kjøpe billett?|Где можно купить билет?
Er det langt herfra?|Это далеко отсюда?
Nei, det tar bare fem minutter.|Нет, всего пять минут.
Gå rett fram og så til venstre.|Иди прямо, а потом налево.
Hvor skal jeg gå av?|Где мне выходить?
Jeg har gått meg bort.|Я заблудился.
Er denne plassen ledig?|Это место свободно?`);
phrases('butikk', `
Hvor mye koster det?|Сколько это стоит?
Kan jeg hjelpe deg?|Могу я вам помочь?|Продавец в Норвегии обращается к покупателю на «ты».
Jeg bare ser, takk.|Спасибо, я просто смотрю.
Har dere denne i en annen størrelse?|У вас есть это другого размера?
Kan jeg prøve den?|Можно это примерить?
Den er litt for liten.|Немного мало.
Jeg tar den.|Я это беру.
Trenger du pose?|Пакет нужен?
Vil du ha kvittering?|Чек нужен?
Kan jeg bytte den hvis den ikke passer?|Можно обменять, если не подойдёт?`);
phrases('helse', `
Jeg føler meg ikke bra.|Я плохо себя чувствую.
Jeg har vondt i hodet.|У меня болит голова.
Hvor lenge har du vært syk?|Как долго ты болеешь?
Jeg må bestille time hos legen.|Мне нужно записаться к врачу.
Jeg har hatt feber i to dager.|У меня два дня температура.
Er du allergisk mot noe?|У тебя есть на что-нибудь аллергия?
Ta denne medisinen tre ganger om dagen.|Принимай это лекарство три раза в день.
Ring 113!|Звони 113!|Номер скорой помощи в Норвегии.
Det går bedre nå.|Сейчас уже лучше.
God bedring!|Выздоравливай!`);
phrases('natur', `
Hvordan er været i dag?|Какая сегодня погода?
Det regner ute.|На улице дождь.
Det er kaldt i dag.|Сегодня холодно.
I morgen blir det sol.|Завтра будет солнечно.
Ta på deg varme klær!|Оденься теплее!
Skal vi gå en tur i skogen?|Пойдём погуляем в лесу?
Så vakkert det er her!|Как здесь красиво!
Er det langt til toppen?|До вершины далеко?
Kan man drikke vannet?|Эту воду можно пить?
Husk regnjakka!|Не забудь дождевик!`);
phrases('verden', `
Hvilket land kommer du fra?|Из какой ты страны?
Hvilke språk snakker du?|На каких языках ты говоришь?
Har du vært i Norge før?|Ты уже бывал в Норвегии?
Jeg har bodd her i to år.|Я живу здесь два года.
Jeg savner familien min.|Я скучаю по своей семье.
Når går flyet?|Когда вылетает самолёт?
Jeg har mistet passet mitt.|Я потерял паспорт.
Kan jeg få se passet ditt?|Можно ваш паспорт?
God reise!|Счастливого пути!
Vi gleder oss til turen.|Мы с нетерпением ждём поездки.`);
