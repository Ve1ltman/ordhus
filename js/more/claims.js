/* Вопросы к прочитанному: по три утверждения к каждому тексту, в том же порядке, что тексты темы.
   + верно, - неверно. После | слова из того предложения текста, где лежит ответ */
const CLAIMS = {
hilsen: [
  ['-Marta bor i Polen nå.|nå bor jeg i Bergen', '+Erik er naboen til Marta.|Han heter Erik', '-Marta og Erik drikker te.|drikker ofte kaffe'],
  ['+Norskkurset begynte i går.|begynte jeg på norskkurs', '-Jeg-personen forsto alt på kurset.|Jeg forsto ikke alt', '+De andre på kurset var hyggelige.|veldig hyggelige'],
  ['-Det var en ung mann som snakket på bussen.|en gammel dame', '+Jeg-personen er ganske ny i Norge.|i to måneder', '-Dama snakket veldig fort.|Hun snakket sakte']],
familie: [
  ['+Faren heter Jon.|faren min heter Jon', '-Jeg-personen har bare én bror.|to brødre', '-Det er mora som baker kake.|Bestemor baker kake'],
  ['+Bestefar ble åtti år.|fylte bestefar åtti år', '-Festen var på en restaurant.|kom til huset hans', '-Barna satt inne hele dagen.|lekte i hagen'],
  ['+Søstera skal gifte seg om sommeren.|gifte seg i juni', '-De skal ha et stort bryllup.|et lite bryllup', '+Jeg-personen skal hjelpe til med maten.|lage maten']],
hus: [
  ['+Leiligheten har to rom.|Den har to rom', '-Stua er mørk.|Stua er lys', '-Jeg-personen lager middag om morgenen.|Om kvelden lager'],
  ['-Det nye huset er mindre enn leiligheten.|Huset er større', '+Det nye huset har hage.|en fin hage', '+Nøklene ligger på bordet.|De ligger på bordet'],
  ['-De går på tur når det regner.|blir vi gjerne hjemme', '+Faren vasker badet.|Faren min vasker badet', '+Jeg-personen liker rolige søndager.|en rolig søndag']],
mat: [
  ['+Jeg-personen spiser brød med ost.|to skiver brød med ost', '-Barna drikker kaffe.|Barna drikker melk', '-Jeg-personen liker kald kaffe.|varm og sterk'],
  ['-Mannen bestilte fisk.|mannen min bestilte kjøtt', '+Maten var god.|Maten smakte veldig godt', '-De var fortsatt sultne etter middagen.|ikke sultne lenger'],
  ['+Potetene skal kokes i ti minutter.|i ti minutter', '-Suppa må koke etter at fisken er i.|skal ikke koke', '-Suppe fra pose er best.|bedre enn suppe fra pose']],
skole: [
  ['-Emma er atten år.|Emma er seks år', '+Det er atten elever i klassen.|atten elever', '+Emma liker seg på skolen.|liker skolen'],
  ['-Prøven er på mandag.|prøve på fredag', '+Jeg-personen øver om kvelden.|hver kveld', '-Alle ordene er lette å huske.|andre glemmer jeg'],
  ['+Jeg-personen likte historie best.|favorittfaget mitt', '-Jeg-personen gjorde alltid leksene i matte.|aldri gjorde leksene', '+Jeg-personen arbeider som lærer i dag.|lærer selv']],
jobb: [
  ['+Jeg-personen arbeider på sykehus.|et stort sykehus', '-Jeg-personen spiser lunsj alene.|sammen med kollegene', '-Jeg-personen liker ikke jobben.|trives godt'],
  ['-Intervjuet var på en kafé.|intervju i en butikk', '+Jeg-personen har jobbet på kafé før.|på kafé i to år', '+Sjefen skal ringe på mandag.|ringer deg på mandag'],
  ['+Jonas er snekker nå.|Nå er han snekker', '-Jonas tjener mer enn før.|tjener litt mindre', '-Jonas angrer på at han sluttet.|mye gladere']],
fritid: [
  ['-Hytta ligger ved sjøen.|Den ligger på fjellet', '+De spiller spill om kvelden.|spiller vi spill', '-Det er TV på hytta.|ingen TV der'],
  ['+De så en norsk film.|en norsk film', '-Billettene ble kjøpt i kinoen.|to billetter på nettet', '+Etter filmen gikk de på kafé.|gikk vi på kafé'],
  ['-Laget hadde vunnet mange kamper.|ikke vunnet en eneste', '+Sara skjøt ballen i mål.|skjøt Sara ballen', '+Kampen ble avgjort helt på slutten.|i siste minutt']],
by: [
  ['-Man skal gå til venstre ved banken.|til høyre ved banken', '-Det er langt til stasjonen.|Nei, du kan gå', '+Man kan gå til stasjonen på fem minutter.|på fem minutter'],
  ['+Mange ventet på bussen.|ti personer', '-Bussen kom etter tjue minutter.|begynte jeg å gå', '-Sjefen ble sint.|sjefen lo bare'],
  ['+Jeg-personen kjørte bil til jobben før.|Før kjørte jeg bil', '-Jeg-personen sykler også når det snør.|tar jeg toget', '+Det er billigere å sykle.|sparer jeg penger']],
butikk: [
  ['+Butikken stenger klokka ti.|til klokka ti', '-Det er ingen kø i kassa.|lang kø', '-Kunden vil ha en pose.|Nei takk, bare kvittering'],
  ['-Den røde jakka er billig.|for dyr', '+Jeg-personen finner ei jakke på tilbud.|ei jakke på tilbud', '-Den nye jakka er for stor.|passer perfekt'],
  ['+Jeg-personen hadde mistet lommeboka.|lommeboka var borte', '-Ekspeditøren betalte for varene.|Kunden bak meg', '-Jeg-personen trengte ikke å betale tilbake.|betale tilbake']],
helse: [
  ['-Pasienten har vondt i magen.|vondt i halsen', '+Pasienten har litt feber.|Ja, litt', '+Legen sier at pasienten må drikke vann.|drikke mye vann'],
  ['+Jeg-personen har vært syk i tre dager.|syk i tre dager', '-Jeg-personen gikk selv til apoteket.|gikk mannen min', '-Jeg-personen føler seg verre i dag.|litt bedre'],
  ['-Jeg-personen trener hver dag.|to ganger i uka', '+Jeg-personen går i trappa.|opp trappa', '+Ryggen er bedre nå.|mye bedre']],
natur: [
  ['+Det er fint vær i dag.|skinner sola', '-Vannet i fjorden er varmt.|fortsatt kaldt', '+Det blir regn i morgen.|skal det regne'],
  ['+De var i skogen for å plukke bær.|plukket vi blåbær', '-Elgen løp mot dem.|helt stille', '-De var tørre da de kom hjem.|Vi var våte'],
  ['-Det er lyst hele døgnet nord i landet om vinteren.|mørkt nesten hele døgnet', '+Man ser nordlyset når himmelen er klar.|se nordlyset', '+Det er viktig å ha på seg varme klær.|kle på deg godt']],
verden: [
  ['+De skal til Spania.|til Spania i dag', '-Flyet går om ti minutter.|om to timer', '-Jeg-personen har glemt passet hjemme.|Der er det'],
  ['+Jeg-personen har bodd i Japan.|bodde jeg i Japan', '-Jeg-personen forsto språket med en gang.|forsto jeg ingenting', '-Jeg-personen angrer på turen.|angrer ikke'],
  ['-Norge har en kort kystlinje.|lengste kystlinjer', '+Havet har vært viktig for folk i Norge.|levd av havet', '-Få nordmenn snakker engelsk.|norsk og engelsk']],
folelser: [
  ['-Erik hadde lånt penger av Lars.|Lars hadde lånt', '+Vennene møttes igjen ved en tilfeldighet.|møttes de tilfeldig', '-I dag låner de ofte bort penger til hverandre.|låner aldri bort penger'],
  ['+Maria kjente ingen i Bergen da hun flyttet dit.|kjente hun ingen', '-Maria ville gjerne på tur med én gang.|mest lyst til å si nei', '+Kollegaen hadde også vært redd for å ta kontakt.|begge hadde vært redde']],
okonomi: [
  ['-Strømmen er med i husleien.|strømmen kommer i tillegg', '-Huseieren svarte samme dag.|ikke før neste dag', '+Ida og Jonas ønsker å kjøpe sin egen bolig.|heller kjøpe enn å leie'],
  ['+Man bør begynne med de faste utgiftene.|alle faste utgifter', '-Små kjøp betyr lite for økonomien.|små kjøp koster', '-Teksten råder deg til å slutte å kose deg.|Det er ikke meningen']],
ferie: [
  ['+Fergen gikk ikke på grunn av været.|innstilt på grunn av storm', '-De sov på kaia den natten.|overnatte hos ham', '+Til slutt var de glade for forsinkelsen.|den beste delen'],
  ['-Ulykkene skyldes som oftest dårlig utstyr.|ikke tenkt på at været', '+Man bør si til noen hvor man går.|Fortell noen', '-Nordmenn synes det er flaut å snu.|ingen skam å snu']],
medier: [
  ['-Meldingen kom fra banken til Anne.|meldingen var falsk', '+Språket i meldingen gjorde Anne mistenksom.|språket var rart', '-Anne skrev inn passordet sitt.|Anne ringte banken'],
  ['+De fleste avisene i Norge er lokale.|små lokalaviser', '-Avisene tjener mer på reklame nå enn før.|inntektene fra reklame', '+Mange er bekymret når aviser blir borte.|farlig for demokratiet']],
miljo: [
  ['-Pant er en ganske ny ordning.|over hundre år', '+De fleste flaskene blir levert tilbake.|ni av ti flasker', '+Man kan gi pantepengene til et godt formål.|til et godt formål'],
  ['+Breen er mindre enn den var før.|breen har smeltet', '-I dag tar det fem minutter å gå til isen.|nesten en time', '-Det er bare turismen som merker endringen.|ikke bare turismen']],
arbeidsliv: [
  ['+Sjefen ville at de ansatte skulle bruke fornavnet hans.|kalt ved fornavn', '-Samir fikk en tydelig liste over oppgaver.|Ingen sa tydelig', '+På denne arbeidsplassen skal man ta ansvar selv.|tar ansvar og jobber'],
  ['-Du bør starte søknaden med hvor du er født.|hvorfor du søker', '+Et eksempel er bedre enn å bare skrive at du er dyktig.|uten å vise det', '-Fristen er ikke så viktig hvis søknaden er god.|husk fristen']],
samfunn: [
  ['+Innbyggerne mente at kommunen brukte gamle tall.|bygde på gamle tall', '-Politikerne vedtok å stenge skolen med en gang.|å utsette saken', '-Protestene hadde ingen virkning.|det nytter å si fra'],
  ['-De fleste nordmenn er imot å betale skatt.|villige til å betale', '+Naboen får vite det hvis du sjekker inntekten hans.|hvem som har sett', '+Kritikerne mener at høye skatter gjør folk mindre ivrige etter å jobbe.|mindre lønnsomt å arbeide']],
vitenskap: [
  ['+Bjørklund var misfornøyd med de tykke osteskivene.|så tykke skiver', '-Det første forsøket med høvel var mislykket.|genial', '-Osthøvelen brukes bare i Norge.|utenfor landets grenser'],
  ['-Det er alltid lett å se om en maskin har skrevet teksten.|knapt lar seg skille', '+Kalkulatoren møtte også motstand i sin tid.|den samme skepsisen', '-Forfatteren tror at utviklingen snart stopper.|lite som tyder på']],
kunst: [
  ['+Tradisjonen startet med en reklame.|reklame for en ny roman', '-Et tog ble virkelig plyndret i 1923.|reklame for en ny roman', '+Kontrasten mellom snø og mord er en del av sjarmen.|kontrasten mellom'],
  ['-Bøkene kan leses allerede i dag.|ingen ennå har fått lese', '+Papiret skal lages av trær som ble plantet i 2014.|plantet tusen grantrær', '-Alle er enige om at prosjektet er meningsfullt.|kaller prosjektet meningsløst']],
rett: [
  ['+Hanna fant igjen sykkelen på nettet.|til salgs på nettet', '-Hanna møtte selgeren helt alene.|ventet rundt hjørnet', '-Selgeren kunne vise fram en kvittering.|Hadde han hatt en kvittering'],
  ['+De innsatte dyrker mat og passer på dyr.|dyrker grønnsaker', '-Ordningen skal gjøre livet i fengselet så hardt som mulig.|ligne mest mulig', '+Færre begår nye lovbrudd etter et slikt opphold.|færre begår nye lovbrudd']],
livsstil: [
  ['-Søvnproblemer skyldes som regel sykdom.|vaner som er årsaken', '+Man bør stå opp til fast tid hver dag.|til samme tid hver dag', '-Sovetabletter er en god løsning over lang tid.|i korte perioder'],
  ['+Turer i naturen kan senke blodtrykket.|senker blodtrykket', '-En skogstur kan erstatte medisiner ved alvorlig sykdom.|Det betyr ikke', '-Man trenger dyrt utstyr for å ha nytte av turen.|ingen krav til utstyr']],
meninger: [
  ['+Tilhengerne mener at lufta blir renere uten biler.|renere luft', '-Butikkeierne gleder seg til forbudet.|redde for å miste kunder', '-Teksten slår fast at den ene siden har rett.|Begge parter'],
  ['-Nordmenn sier ofte rett ut at andre tar feil.|sjelden rett ut', '+Den som roper, kan miste respekt.|hever stemmen', '-Nordmenn har få meninger.|mangler meninger']],
akademisk: [
  ['-Is fører til drukningsulykker.|forhastet å slutte', '+Varmt vær forklarer trolig begge tallene.|en tredje faktor', '-Slike feilslutninger er sjeldne.|langt vanligere'],
  ['+Kritikerne mener at tungt språk kan skjule svake argumenter.|svake resonnementer', '-Å skrive enkelt er det samme som å forenkle.|ikke det samme', '+Den som skal skrive enkelt, må forstå stoffet godt.|til bunns']],
sprak: [
  ['+Å havne «midt i smørøyet» betyr å være heldig.|midt i smørøyet', '-Uttrykket om uglene handler om fugler.|verken om fugler', '-Uttrykket «ugler i mosen» oppstod i Norge.|hit fra dansk'],
  ['-Flertallet av nordmenn skriver nynorsk.|i mindretall', '-Talespråket har en offisiell norm.|ingen offisiell norm', '+Også statsråder snakker ofte dialekt.|som statsråder']],
naringsliv: [
  ['+Fabrikkene stengte gradvis.|én etter én', '-Stavanger manglet havn da oljen ble funnet.|klar med havn', '-Historien viser at en næring kan vare evig.|ingen næring varer evig'],
  ['-Pengene fra oljen går rett inn i statsbudsjettet.|ikke rett inn', '+Også de som kommer etter oss, skal få glede av fondet.|kommende generasjoner', '-Et fall i markedet gir politikerne mer å bruke.|krymper handlingsrommet']],
historie: [
  ['+Bare Irland sendte fra seg flere, målt mot folketallet.|bare Irland', '-Alle brevene fortalte om et lykkelig liv.|de angret', '-Triste brev ble lest høyt for hele bygda.|ikke for resten av bygda'],
  ['+I Hammerfest stod bare ett bygg igjen.|gravkapellet', '-Alle lot seg evakuere.|nektet å la seg evakuere', '-Folk ventet på tillatelse før de begynte å bygge.|ventet ikke på tillatelse']],
sinn: [
  ['-Psykologer mener at utsettelse først og fremst er latskap.|handler om følelser', '+Det hjelper å være snillere mot seg selv.|mildere mot deg selv', '-Oppgaven blir mindre av å vente.|vokser både oppgaven'],
  ['+En pause kan oppfattes ulikt i ulike land.|kulturelt betinget', '-I Norge betyr en pause alltid at noe er galt.|tenker seg om', '-Misforståelsene kommer av at folk ikke kan grammatikk.|reglene er ulike']],
etikk: [
  ['-Det er ulovlig for ansatte å varsle.|rett til å varsle', '+Mange som har varslet, ville ikke gjort det igjen.|ikke ville ha gjort det', '-Forfatteren mener at gode lover er nok.|ikke nøye seg'],
  ['+Mannen ble dømt da han var nitten år.|som nittenåring', '-Domstolene avgjør alle slike saker likt.|fra sak til sak', '+Et krav om sletting kan føre til at flere leser om saken.|desto flere leser']]
};
