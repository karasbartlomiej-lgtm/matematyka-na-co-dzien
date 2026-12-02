// Original reading-comprehension questions, not quotations from the book.
const rows=[
 [
  3,
  "Kto napisał książkę?",
  "C.S. Lewis",
  "J.R.R. Tolkien",
  "Roald Dahl",
  "Jakie nazwisko nosiło rodzeństwo?",
  "Pevensie"
 ],
 [
  3,
  "Dokąd wysłano dzieci?",
  "Na wieś",
  "Nad morze",
  "W góry",
  "Z jakiego miasta wyjechało rodzeństwo?",
  "Londyn",
  "Londynu"
 ],
 [
  4,
  "Podczas której wojny rozpoczyna się akcja?",
  "Drugiej światowej",
  "Pierwszej światowej",
  "Wojny stuletniej",
  "Jak nazywała się odkryta przez dzieci kraina?",
  "Narnia",
  "Narnii"
 ],
 [
  3,
  "Kto był najmłodszy z rodzeństwa?",
  "Łucja",
  "Zuzanna",
  "Edmund",
  "Jakie ubrania wisiały w starej szafie?",
  "Futra",
  "Futro"
 ],
 [
  4,
  "Dlaczego dzieci zaczęły zwiedzać dom profesora?",
  "Padał deszcz",
  "Zgubiły klucze",
  "Szukały skarbu",
  "Jak nazywał się faun poznany przez Łucję?",
  "Tumnus",
  "Tumnusa"
 ],
 [
  3,
  "Jakiego zwierzęcia nogi przypominały nogi fauna?",
  "Kozy",
  "Wilka",
  "Niedźwiedzia",
  "Gdzie mieszkał faun?",
  "Jaskinia",
  "Jaskini",
  "Pieczara",
  "Pieczarze",
  "Grota",
  "Grocie"
 ],
 [
  4,
  "Na jaki posiłek faun zaprosił Łucję?",
  "Podwieczorek",
  "Śniadanie",
  "Kolację",
  "Co faun trzymał nad sobą i Łucją?",
  "Parasol",
  "Parasolem"
 ],
 [
  4,
  "Jak zachował się faun mimo rozkazu Czarownicy?",
  "Pomógł Łucji wrócić",
  "Zostawił ją w lesie",
  "Uwięził ją",
  "Na jakim instrumencie grał faun?",
  "Flet",
  "Flecie",
  "Flecie"
 ],
 [
  3,
  "Jaka pora roku początkowo panowała w krainie?",
  "Zima",
  "Lato",
  "Jesień",
  "Co oświetlało drogę w magicznym lesie?",
  "Latarnia",
  "Latarnię"
 ],
 [
  3,
  "Jak rodzeństwo zareagowało na pierwszą opowieść Łucji?",
  "Nie uwierzyło jej",
  "Natychmiast jej uwierzyło",
  "Pobiegło po profesora",
  "W co bawiły się dzieci przed drugim wejściem Łucji do szafy?",
  "Chowanego",
  "Chowany"
 ],
 [
  3,
  "Kto jako drugi odkrył magiczną krainę?",
  "Edmund",
  "Piotr",
  "Zuzanna",
  "Jak miała na nazwisko gospodyni profesora?",
  "Macready"
 ],
 [
  4,
  "Jakim słodyczem Czarownica poczęstowała Edmunda?",
  "Ptasim mleczkiem (rachatłukum)",
  "Czekoladą",
  "Piernikiem",
  "Jakim pojazdem podróżowała Czarownica zimą?",
  "Sanie",
  "Saniami"
 ],
 [
  4,
  "Czego Czarownica oczekiwała od Edmunda?",
  "Przyprowadzenia rodzeństwa",
  "Odnalezienia skarbu",
  "Zbudowania domu",
  "Kim był woźnica Czarownicy?",
  "Karzeł",
  "Karłem",
  "Krasnolud",
  "Krasnoludem"
 ],
 [
  4,
  "Co zrobił Edmund po powrocie do domu profesora?",
  "Zaprzeczył opowieści Łucji",
  "Opowiedział wszystkim prawdę",
  "Od razu przeprosił Łucję",
  "Kim Czarownica obiecała uczynić Edmunda?",
  "Król",
  "Królem"
 ],
 [
  4,
  "Dlaczego cała czwórka schowała się w szafie?",
  "Unikała zwiedzających dom",
  "Szukała zabawek",
  "Chciała się przebrać",
  "Jaki przedmiot Łucji pokazał dzieciom pan Bóbr?",
  "Chusteczka",
  "Chusteczkę",
  "Chustka",
  "Chustkę"
 ],
 [
  3,
  "Co dzieci zastały w domu fauna?",
  "Zniszczone wnętrze",
  "Przyjęcie",
  "Śpiącego mieszkańca",
  "Co pan Bóbr złowił na obiad?",
  "Ryby",
  "Ryba",
  "Rybę"
 ],
 [
  4,
  "Dlaczego faun został aresztowany?",
  "Pomógł człowiekowi",
  "Ukradł koronę",
  "Opuścił królestwo",
  "Na jakiej budowli znajdował się dom Bobrów?",
  "Tama",
  "Tamie",
  "Zapora",
  "Zaporze"
 ],
 [
  3,
  "Jakiego święta nie obchodzono pod rządami Czarownicy?",
  "Bożego Narodzenia",
  "Wielkanocy",
  "Nowego Roku",
  "Jak miał na imię prawowity władca Narnii?",
  "Aslan",
  "Aslana",
  "Aslanem"
 ],
 [
  4,
  "Dlaczego Czarownica obawiała się ludzkich dzieci?",
  "Przepowiednia zapowiadała koniec jej rządów",
  "Miały magiczne księgi",
  "Znały tajne przejście",
  "Ile tronów czekało na ludzkich władców?",
  "Cztery",
  "4",
  "Czterech"
 ],
 [
  5,
  "Dokąd Edmund udał się po opuszczeniu domu Bobrów?",
  "Do zamku Czarownicy",
  "Do profesora",
  "Do domu fauna",
  "Jak nazywał się wilk dowodzący tajną policją?",
  "Maugrim",
  "Maugrima",
  "Fenris",
  "Fenrisulf"
 ],
 [
  4,
  "Co Edmund zobaczył na dziedzińcu zamku Czarownicy?",
  "Kamienne posągi",
  "Wodospad",
  "Ogród kwiatów",
  "Czym Edmund rysował po posągu lwa?",
  "Ołówek",
  "Ołówkiem"
 ],
 [
  4,
  "Dlaczego Czarownica rozgniewała się na Edmunda w zamku?",
  "Przybył bez rodzeństwa",
  "Zgubił koronę",
  "Nie znał jej imienia",
  "Co Edmund dorysował kamiennemu lwu wokół oczu?",
  "Okulary"
 ],
 [
  3,
  "Kogo dzieci i Bobry spotkały podczas ucieczki?",
  "Świętego Mikołaja",
  "Profesora",
  "Króla olbrzymów",
  "Jakie pieczywo dostał Edmund w zamku?",
  "Chleb",
  "Chleba"
 ],
 [
  5,
  "Co pani Bobrowa otrzymała od Świętego Mikołaja?",
  "Maszynę do szycia",
  "Nowy płaszcz",
  "Koszyk owoców",
  "Jakie zwierzęta ciągnęły pojazd Czarownicy?",
  "Renifery",
  "Renifer"
 ],
 [
  3,
  "Jakie prezenty otrzymał Piotr od Mikołaja?",
  "Miecz i tarczę",
  "Książkę i koronę",
  "Płaszcz i pierścień",
  "Jaka pora roku nastała po ustąpieniu magicznej zimy?",
  "Wiosna",
  "Wiosnę"
 ],
 [
  4,
  "Gdzie rodzeństwo miało spotkać się z prawowitym władcą?",
  "Przy Kamiennym Stole",
  "Przy Białej Wieży",
  "Na Złotym Moście",
  "Jaki prezent pozwalał Zuzannie wzywać pomoc?",
  "Róg",
  "Rogiem"
 ],
 [
  5,
  "Dlaczego sanie Czarownicy przestały być przydatne?",
  "Śnieg stopniał",
  "Czarownica zgubiła drogę",
  "Zapadła noc",
  "Z jakich roślin sporządzono magiczne lekarstwo Łucji?",
  "Kwiaty",
  "Kwiatów"
 ],
 [
  3,
  "Kto uratował Zuzannę przed wilkiem?",
  "Piotr",
  "Edmund",
  "Pan Bóbr",
  "Na co wspięła się Zuzanna, uciekając przed wilkiem?",
  "Drzewo"
 ],
 [
  5,
  "Jak zachowało się rodzeństwo po uwolnieniu Edmunda?",
  "Przyjęło go z powrotem",
  "Wygnało go",
  "Odmówiło rozmowy",
  "Kim został Piotr po uroczystym pasowaniu?",
  "Rycerz",
  "Rycerzem"
 ],
 [
  5,
  "Na co powołała się Czarownica, domagając się wydania Edmunda?",
  "Na dawne prawa dotyczące zdrajców",
  "Na obietnicę koronacji",
  "Na potrzebę przewodnika",
  "Jakie małe zwierzęta pomogły uwolnić lwa z więzów?",
  "Myszy",
  "Myszki",
  "Mysz"
 ],
 [
  4,
  "Które dzieci towarzyszyły lwu podczas nocnej wędrówki?",
  "Łucja i Zuzanna",
  "Piotr i Edmund",
  "Piotr i Łucja",
  "O jakiej porze dnia lew powrócił do życia?",
  "Świt",
  "Świcie",
  "Ranek",
  "Rano",
  "Poranek",
  "Poranku"
 ],
 [
  3,
  "Co stało się z Kamiennym Stołem?",
  "Pękł",
  "Zniknął",
  "Zamienił się w złoto",
  "Za pomocą czego lew ożywiał posągi?",
  "Oddech",
  "Oddechu",
  "Oddechem",
  "Tchnienie",
  "Tchnieniem",
  "Tchnienia"
 ],
 [
  5,
  "Dlaczego lew dobrowolnie się poświęcił?",
  "Chciał ocalić Edmunda",
  "Chciał zdobyć koronę",
  "Chciał opuścić krainę",
  "Jak nazywał się olbrzym uwolniony z zaklęcia?",
  "Grzmotołup",
  "Grzmototułup"
 ],
 [
  5,
  "Jak dziewczynki dotarły do zamku Czarownicy z lwem?",
  "Jechały na jego grzbiecie",
  "Płynęły łodzią",
  "Poleciały na skrzydłach ptaków",
  "Co zburzył olbrzym, aby wszyscy mogli opuścić zamek?",
  "Mur",
  "Mury",
  "Brama",
  "Bramę",
  "Wrota"
 ],
 [
  3,
  "Kto ostatecznie pokonał Białą Czarownicę?",
  "Wielki lew",
  "Piotr",
  "Edmund",
  "Jaki magiczny przedmiot Czarownicy zniszczył Edmund?",
  "Różdżka",
  "Różdżkę"
 ],
 [
  5,
  "Do czego służyło magiczne lekarstwo Łucji?",
  "Do leczenia ran",
  "Do stawania się niewidzialnym",
  "Do przewidywania przyszłości",
  "Jak nazywał się zamek koronacji rodzeństwa?",
  "Ker-Paravel",
  "KerParavel",
  "CairParavel",
  "Cair-Paravel"
 ],
 [
  5,
  "Jak rodzeństwo sprawowało władzę?",
  "Mądrze i uczciwie",
  "Okrutnie",
  "Obojętnie wobec mieszkańców",
  "Jaki przydomek otrzymał król Piotr?",
  "Wspaniały",
  "Wspaniałego"
 ],
 [
  4,
  "Jakie zwierzę rodzeństwo tropiło pod koniec książki?",
  "Białego jelenia",
  "Białego królika",
  "Złotego wilka",
  "Jaki przydomek otrzymał król Edmund?",
  "Sprawiedliwy",
  "Sprawiedliwego"
 ],
 [
  5,
  "Jaką niezwykłą moc miał biały jeleń?",
  "Spełniał życzenia",
  "Zatrzymywał czas",
  "Stawał się niewidzialny",
  "Jaki przydomek otrzymała królowa Zuzanna?",
  "Łagodna",
  "Łagodnej"
 ],
 [
  3,
  "Co stało się z rodzeństwem po powrocie do domu profesora?",
  "Ponownie stało się dziećmi",
  "Pozostało dorosłymi",
  "Zapomniało o wszystkich przygodach",
  "Jaki przydomek otrzymała królowa Łucja?",
  "Mężna",
  "Mężnej"
 ]
]
export const narniaBank=rows.flatMap(([level,prompt,answer,b,c,open,word,...aliases],i)=>[
 {id:2*i+1,level,type:'abc',prompt,answer,options:[answer,b,c],steps:['Prawidłowa odpowiedź: '+answer]},
 {id:2*i+2,level,type:'open',prompt:open,answer:word,aliases:[...new Set(aliases)],steps:['Prawidłowa odpowiedź: '+word]}
])
export const normalizeWord=s=>String(s).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').replace(/[.!?]+$/,'').replace(/-/g,'')
function near(a,b){
 if(!/^[a-z]+$/.test(a)||!/^[a-z]+$/.test(b)||Math.min(a.length,b.length)<4||Math.abs(a.length-b.length)>1)return false
 if(a.length===b.length){const d=[...a].map((x,i)=>x===b[i]?-1:i).filter(i=>i>=0);return d.length===1||(d.length===2&&d[1]===d[0]+1&&a[d[0]]===b[d[1]]&&a[d[1]]===b[d[0]])}
 if(a.length>b.length)[a,b]=[b,a]
 return [...b].some((_,i)=>b.slice(0,i)+b.slice(i+1)===a)
}
export function narniaMatches(input,q){
 if(q.type==='abc')return input===q.answer
 const a=normalizeWord(input), accepted=[q.answer,...q.aliases].map(normalizeWord)
 if(accepted.includes(a))return true
 // Do not mistake another known answer for a typo.
 if(narniaBank.some(other=>other.type==='open'&&other.id!==q.id&&[other.answer,...other.aliases].some(word=>normalizeWord(word)===a)))return false
 return accepted.some(b=>near(a,b))
}
function shuffle(xs){const a=[...xs];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function narniaSession(level=0,limit=80){
 const pool=narniaBank.filter(q=>!level||q.level===level)
 const abc=shuffle(pool.filter(q=>q.type==='abc')), open=shuffle(pool.filter(q=>q.type==='open'))
 return abc.flatMap((q,i)=>[{...q,options:shuffle(q.options)},open[i]]).slice(0,limit)
}
