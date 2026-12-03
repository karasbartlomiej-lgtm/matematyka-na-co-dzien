import {curriculum} from './study.mjs'
import {exercise,matches as mathMatches,parse as mathParse} from './math.mjs'
import {narniaBank,narniaMatches} from './narnia-bank.mjs'
export const questionBank={
 "math": {
  "1": [
   {
    "prompt": "Ile przedmiotów jest w zbiorze: jabłko, gruszka, śliwka?",
    "answers": [
     "3"
    ]
   },
   {
    "prompt": "Ile to 3 + 2?",
    "answers": [
     "5"
    ]
   },
   {
    "prompt": "Ile to 7 − 3?",
    "answers": [
     "4"
    ]
   },
   {
    "prompt": "Który znak wstawisz: 8 ... 3?",
    "answers": [
     ">"
    ]
   },
   {
    "prompt": "Zosia ma 2 kredki i dostaje 4. Ile ma teraz?",
    "answers": [
     "6"
    ]
   },
   {
    "prompt": "Jaka liczba następuje po 19?",
    "answers": [
     "20"
    ]
   },
   {
    "prompt": "Ile jedności ma liczba 14?",
    "answers": [
     "4"
    ]
   },
   {
    "prompt": "Ile boków ma trójkąt?",
    "answers": [
     "3"
    ]
   },
   {
    "prompt": "Ile dni ma tydzień?",
    "answers": [
     "7"
    ]
   },
   {
    "prompt": "Ile groszy ma złotówka?",
    "answers": [
     "100"
    ]
   }
  ],
  "2": [
   {
    "prompt": "Ile to 27 + 5?",
    "answers": [
     "32"
    ]
   },
   {
    "prompt": "Ile to 40 − 8?",
    "answers": [
     "32"
    ]
   },
   {
    "prompt": "Ile to 3 × 4?",
    "answers": [
     "12"
    ]
   },
   {
    "prompt": "Ile to 12 : 3?",
    "answers": [
     "4"
    ]
   },
   {
    "prompt": "Ile minut ma godzina?",
    "answers": [
     "60"
    ]
   },
   {
    "prompt": "Ile złotych dają dwie monety po 5 zł?",
    "answers": [
     "10"
    ]
   },
   {
    "prompt": "Ola ma 8 jabłek, oddaje 3. Ile zostaje?",
    "answers": [
     "5"
    ]
   },
   {
    "prompt": "Ile dziesiątek jest w 83?",
    "answers": [
     "8"
    ]
   },
   {
    "prompt": "Ile centymetrów ma metr?",
    "answers": [
     "100"
    ]
   },
   {
    "prompt": "Ile boków ma kwadrat?",
    "answers": [
     "4"
    ]
   }
  ],
  "3": [
   {
    "prompt": "Ile to 7 × 8?",
    "answers": [
     "56"
    ]
   },
   {
    "prompt": "Ile to 56 : 8?",
    "answers": [
     "7"
    ]
   },
   {
    "prompt": "Ile to 125 + 36?",
    "answers": [
     "161"
    ]
   },
   {
    "prompt": "Ile gramów ma kilogram?",
    "answers": [
     "1000"
    ]
   },
   {
    "prompt": "Ile kątów prostych ma prostokąt?",
    "answers": [
     "4"
    ]
   },
   {
    "prompt": "Która liczba jest większa: 398 czy 389?",
    "answers": [
     "398"
    ]
   },
   {
    "prompt": "Ile to 2 + 3 × 4?",
    "answers": [
     "14"
    ]
   },
   {
    "prompt": "Jaka liczba spełnia x + 7 = 12?",
    "answers": [
     "5"
    ]
   },
   {
    "prompt": "Ile minut ma kwadrans?",
    "answers": [
     "15"
    ]
   },
   {
    "prompt": "W 6 pudełkach po 4 piłki jest ile piłek?",
    "answers": [
     "24"
    ]
   }
  ],
  "4": [
   {
    "prompt": "Jaka jest najmniejsza liczba naturalna w przyjętej tu konwencji?",
    "answers": [
     "0"
    ]
   },
   {
    "prompt": "Ile razy większą wartość ma pozycja cyfry o jedno miejsce w lewo?",
    "answers": [
     "10"
    ]
   },
   {
    "prompt": "Ile to 200 − 75?",
    "answers": [
     "125"
    ]
   },
   {
    "prompt": "Ile to 96 : 12?",
    "answers": [
     "8"
    ]
   },
   {
    "prompt": "Ile to (2 + 3) × 4?",
    "answers": [
     "20"
    ]
   },
   {
    "prompt": "Jak nazywa się liczba nad kreską ułamkową?",
    "answers": [
     "licznik"
    ]
   },
   {
    "prompt": "Zapisz pięć dziesiątych jako ułamek dziesiętny.",
    "answers": [
     "0,5"
    ]
   },
   {
    "prompt": "Ile stopni ma kąt prosty?",
    "answers": [
     "90"
    ]
   },
   {
    "prompt": "Ile metrów ma kilometr?",
    "answers": [
     "1000"
    ]
   },
   {
    "prompt": "Cztery bilety po 9 zł kosztują ile złotych?",
    "answers": [
     "36"
    ]
   }
  ],
  "5": [
   {
    "prompt": "Ile to 6 + 2 × 4?",
    "answers": [
     "14"
    ]
   },
   {
    "prompt": "Ile to 2/7 + 3/7?",
    "answers": [
     "5/7"
    ]
   },
   {
    "prompt": "Zapisz 1/4 dziesiętnie.",
    "answers": [
     "0,25"
    ]
   },
   {
    "prompt": "Jaka jest ostatnia cyfra najmniejszej dwucyfrowej liczby podzielnej przez 2?",
    "answers": [
     "0"
    ]
   },
   {
    "prompt": "Ile cm² ma prostokąt o bokach 3 i 8 cm?",
    "answers": [
     "24"
    ]
   },
   {
    "prompt": "Ile stopni ma suma kątów trójkąta?",
    "answers": [
     "180"
    ]
   },
   {
    "prompt": "Trzy zeszyty po 4 zł i ołówek za 2 zł kosztują ile?",
    "answers": [
     "14"
    ]
   },
   {
    "prompt": "Ile dodatnich dzielników ma liczba pierwsza?",
    "answers": [
     "2"
    ]
   },
   {
    "prompt": "Ile cm w rzeczywistości oznacza 1 cm w skali 1:100?",
    "answers": [
     "100"
    ]
   },
   {
    "prompt": "Zamień 2 i 1/2 na ułamek niewłaściwy.",
    "answers": [
     "5/2"
    ]
   }
  ],
  "6": [
   {
    "prompt": "Ile to −3 + 5?",
    "answers": [
     "2"
    ]
   },
   {
    "prompt": "Ile to 1/2 : 1/4?",
    "answers": [
     "2"
    ]
   },
   {
    "prompt": "Ile to 1,2 + 0,35?",
    "answers": [
     "1,55"
    ]
   },
   {
    "prompt": "Uprość 3x + 2x.",
    "answers": [
     "5x"
    ]
   },
   {
    "prompt": "Ile to 25% z 80?",
    "answers": [
     "20"
    ]
   },
   {
    "prompt": "Oblicz pole trójkąta o podstawie 8 i wysokości 5.",
    "answers": [
     "20"
    ]
   },
   {
    "prompt": "Oblicz objętość prostopadłościanu 2 × 3 × 4.",
    "answers": [
     "24"
    ]
   },
   {
    "prompt": "Jeżeli 2 kg kosztują 12 zł, ile kosztują 4 kg?",
    "answers": [
     "24"
    ]
   },
   {
    "prompt": "Jaka jest suma liczb przeciwnych?",
    "answers": [
     "0"
    ]
   },
   {
    "prompt": "Jak nazywa się wykres używający prostokątnych słupków?",
    "answers": [
     "słupkowy",
     "wykres słupkowy"
    ]
   }
  ],
  "7": [
   {
    "prompt": "Ile to 10% z 80?",
    "answers": [
     "8"
    ]
   },
   {
    "prompt": "Ile to 2³?",
    "answers": [
     "8"
    ]
   },
   {
    "prompt": "Ile wynosi √49?",
    "answers": [
     "7"
    ]
   },
   {
    "prompt": "Rozwiąż x + 8 = 15.",
    "answers": [
     "7"
    ]
   },
   {
    "prompt": "Rozwiń 2(x + 3).",
    "answers": [
     "2x+6",
     "2x + 6",
     "6+2x"
    ]
   },
   {
    "prompt": "Jakie miary mają kąty wierzchołkowe: równe czy różne?",
    "answers": [
     "równe"
    ]
   },
   {
    "prompt": "Przy proporcjonalności prostej y = 3x, ile wynosi y dla x = 4?",
    "answers": [
     "12"
    ]
   },
   {
    "prompt": "Jaka jest rzędna punktu (2,3)?",
    "answers": [
     "3"
    ]
   },
   {
    "prompt": "Jakie są kąty przy podstawie trójkąta równoramiennego?",
    "answers": [
     "równe"
    ]
   },
   {
    "prompt": "Ile wynosi wykładnik w zapisie 3000 = 3 × 10 do potęgi n?",
    "answers": [
     "3"
    ]
   }
  ],
  "8": [
   {
    "prompt": "Rozwiąż 2x = 10.",
    "answers": [
     "5"
    ]
   },
   {
    "prompt": "Jaki wykładnik ma iloczyn 2³ × 2⁴?",
    "answers": [
     "7"
    ]
   },
   {
    "prompt": "Ile wynosi √81?",
    "answers": [
     "9"
    ]
   },
   {
    "prompt": "Przyprostokątne mają długości 3 i 4. Jaka jest przeciwprostokątna?",
    "answers": [
     "5"
    ]
   },
   {
    "prompt": "Pole podstawy graniastosłupa to 6, wysokość 4. Ile wynosi objętość?",
    "answers": [
     "24"
    ]
   },
   {
    "prompt": "W woreczku są 2 czerwone i 3 niebieskie kule. Jakie jest prawdopodobieństwo czerwonej?",
    "answers": [
     "2/5",
     "0,4",
     "40%"
    ]
   },
   {
    "prompt": "Oblicz średnią liczb 2, 4, 6.",
    "answers": [
     "4"
    ]
   },
   {
    "prompt": "Ile cm to 2,5 m?",
    "answers": [
     "250"
    ]
   },
   {
    "prompt": "Punkt (3,2) odbijamy względem osi y. Jaka jest nowa odcięta?",
    "answers": [
     "-3",
     "−3"
    ]
   },
   {
    "prompt": "Jaka jest odległość punktów (2,5) i (7,5)?",
    "answers": [
     "5"
    ]
   }
  ]
 },
 "pol": {
  "1": [
   {
    "prompt": "Co porządkuje litery od A do Z?",
    "answers": [
     "alfabet"
    ]
   },
   {
    "prompt": "Co słyszymy, gdy wymawiamy wyraz: literę czy głoskę?",
    "answers": [
     "głoskę",
     "głoska"
    ]
   },
   {
    "prompt": "Ile sylab ma słowo mama?",
    "answers": [
     "2",
     "dwie"
    ]
   },
   {
    "prompt": "Czy a to samogłoska czy spółgłoska?",
    "answers": [
     "samogłoska"
    ]
   },
   {
    "prompt": "Ile wyrazów ma zdanie Kot śpi.?",
    "answers": [
     "2",
     "dwa"
    ]
   },
   {
    "prompt": "Jaką literą zaczynamy zdanie?",
    "answers": [
     "wielką",
     "wielka",
     "dużą",
     "duża"
    ]
   },
   {
    "prompt": "Kasia czyta książkę. Co czyta Kasia?",
    "answers": [
     "książkę",
     "książka"
    ]
   },
   {
    "prompt": "Co oddziela wyrazy podczas pisania?",
    "answers": [
     "odstępy",
     "spacje",
     "odstęp",
     "spacja"
    ]
   },
   {
    "prompt": "Który wyraz rymuje się z kot: płot czy pies?",
    "answers": [
     "płot"
    ]
   },
   {
    "prompt": "Czy w opisie obrazka należy podać, co robi postać?",
    "answers": [
     "tak"
    ]
   }
  ],
  "2": [
   {
    "prompt": "Który wyraz jest wcześniej w alfabecie: dom czy kot?",
    "answers": [
     "dom"
    ]
   },
   {
    "prompt": "Ile głosek oznacza dwuznak sz?",
    "answers": [
     "1",
     "jedną",
     "jedna"
    ]
   },
   {
    "prompt": "Jaką częścią mowy jest słowo pies?",
    "answers": [
     "rzeczownik"
    ]
   },
   {
    "prompt": "Jaką częścią mowy jest słowo biegnie?",
    "answers": [
     "czasownik"
    ]
   },
   {
    "prompt": "Jaką częścią mowy jest słowo zielony?",
    "answers": [
     "przymiotnik"
    ]
   },
   {
    "prompt": "Jaki znak kończy zdanie pytające?",
    "answers": [
     "znak zapytania",
     "?"
    ]
   },
   {
    "prompt": "Na jaką literę wymienia się ó w parze stół – stoły?",
    "answers": [
     "o"
    ]
   },
   {
    "prompt": "Na jaką literę wymienia się rz w parze morze – morski?",
    "answers": [
     "r"
    ]
   },
   {
    "prompt": "Czy opis przedmiotu powinien uwzględniać jego wygląd?",
    "answers": [
     "tak"
    ]
   },
   {
    "prompt": "Ania ma niebieską torbę. Jaki kolor ma torba?",
    "answers": [
     "niebieski",
     "niebieską"
    ]
   }
  ],
  "3": [
   {
    "prompt": "Jaki rodzaj ma rzeczownik książka?",
    "answers": [
     "żeński"
    ]
   },
   {
    "prompt": "W jakim czasie jest czasownik czytałem?",
    "answers": [
     "przeszłym",
     "przeszły"
    ]
   },
   {
    "prompt": "Który wyraz jest przymiotnikiem: wysoki, dom?",
    "answers": [
     "wysoki"
    ]
   },
   {
    "prompt": "Jaki znak kończy zwykłe zdanie oznajmujące?",
    "answers": [
     "kropka",
     "."
    ]
   },
   {
    "prompt": "Który wyraz należy do rodziny las: leśnik czy laska?",
    "answers": [
     "leśnik"
    ]
   },
   {
    "prompt": "Na jaką literę wymienia się ó w parze wóz – wozy?",
    "answers": [
     "o"
    ]
   },
   {
    "prompt": "Na jaki dwuznak wymienia się ch w parze mucha – musze?",
    "answers": [
     "sz"
    ]
   },
   {
    "prompt": "Co w opowiadaniu oznacza chronologia?",
    "answers": [
     "kolejność wydarzeń",
     "porządek czasowy"
    ]
   },
   {
    "prompt": "Jak nazywa się imię umieszczone na końcu listu?",
    "answers": [
     "podpis"
    ]
   },
   {
    "prompt": "Jak nazywa się najważniejsza postać w utworze?",
    "answers": [
     "bohater główny",
     "postać główna",
     "główny bohater"
    ]
   }
  ],
  "4": [
   {
    "prompt": "Kto jako pierwszy z rodzeństwa trafił do Narnii przez szafę?",
    "answers": [
     "Łucja",
     "Lucja"
    ]
   },
   {
    "prompt": "Który przypadek odpowiada na pytania kto? co?",
    "answers": [
     "mianownik"
    ]
   },
   {
    "prompt": "Jak nazywa się forma czasownika czytać?",
    "answers": [
     "bezokolicznik"
    ]
   },
   {
    "prompt": "Jaki stopień przymiotnika to wyraz wyższy?",
    "answers": [
     "wyższy"
    ]
   },
   {
    "prompt": "Jaką częścią mowy jest szybko?",
    "answers": [
     "przysłówek"
    ]
   },
   {
    "prompt": "Czy wyrażenie Piękny dzień! zawiera osobową formę czasownika?",
    "answers": [
     "nie"
    ]
   },
   {
    "prompt": "Na co wymienia się ó w słowie stół?",
    "answers": [
     "o"
    ]
   },
   {
    "prompt": "Który gatunek zwykle zawiera magiczne wydarzenia: baśń czy reportaż?",
    "answers": [
     "baśń"
    ]
   },
   {
    "prompt": "Czy odwaga jest cechą wyglądu czy charakteru?",
    "answers": [
     "charakteru",
     "charakter"
    ]
   },
   {
    "prompt": "Jak nazywa się rozmowa co najmniej dwóch osób?",
    "answers": [
     "dialog"
    ]
   }
  ],
  "5": [
   {
    "prompt": "Jaką częścią mowy jest on?",
    "answers": [
     "zaimek"
    ]
   },
   {
    "prompt": "Który przypadek odpowiada na pytanie kogo? czego?",
    "answers": [
     "dopełniacz"
    ]
   },
   {
    "prompt": "W zdaniu Ola czyta książkę, które słowo jest orzeczeniem?",
    "answers": [
     "czyta"
    ]
   },
   {
    "prompt": "Jak nazywa się zdanie z dwoma orzeczeniami: pojedyncze czy złożone?",
    "answers": [
     "złożone"
    ]
   },
   {
    "prompt": "Jaki znak oddziela elementy wyliczenia?",
    "answers": [
     "przecinek",
     ","
    ]
   },
   {
    "prompt": "Jak nazywa się opowieść o dawnych bogach i powstaniu świata?",
    "answers": [
     "mit"
    ]
   },
   {
    "prompt": "Jaki środek stylistyczny występuje w zwrocie biały jak śnieg?",
    "answers": [
     "porównanie"
    ]
   },
   {
    "prompt": "Jak nazywa się powód działania postaci?",
    "answers": [
     "motyw",
     "motywacja"
    ]
   },
   {
    "prompt": "Jak nazywa się moment największego napięcia opowiadania?",
    "answers": [
     "punkt kulminacyjny",
     "kulminacja"
    ]
   },
   {
    "prompt": "Jak nazywa się wypowiedź relacjonująca prawdziwe wydarzenie?",
    "answers": [
     "sprawozdanie",
     "relacja"
    ]
   }
  ],
  "6": [
   {
    "prompt": "Jaką częścią mowy jest słowo oraz?",
    "answers": [
     "spójnik"
    ]
   },
   {
    "prompt": "Która część zdania uzupełnia znaczenie orzeczenia?",
    "answers": [
     "dopełnienie"
    ]
   },
   {
    "prompt": "Jak nazywa się zdanie zależne od innego zdania?",
    "answers": [
     "podrzędne",
     "zdanie podrzędne"
    ]
   },
   {
    "prompt": "Jak nazywa się wyraz utworzony od innego wyrazu?",
    "answers": [
     "pochodny",
     "wyraz pochodny"
    ]
   },
   {
    "prompt": "Jak nazywają się wyrazy o przeciwnym znaczeniu?",
    "answers": [
     "antonimy"
    ]
   },
   {
    "prompt": "Jaki znak stawiamy zwykle przed ale?",
    "answers": [
     "przecinek",
     ","
    ]
   },
   {
    "prompt": "Który rodzaj literacki zawiera narrację?",
    "answers": [
     "epika"
    ]
   },
   {
    "prompt": "Jak nazywa się nadawanie rzeczom cech ludzkich?",
    "answers": [
     "personifikacja",
     "uosobienie"
    ]
   },
   {
    "prompt": "Czym najlepiej uzasadnić cechę bohatera: przykładem zachowania czy kolorem okładki?",
    "answers": [
     "przykładem zachowania",
     "przykładem"
    ]
   },
   {
    "prompt": "Co wspiera tezę w rozprawce?",
    "answers": [
     "argument",
     "argumenty"
    ]
   }
  ],
  "7": [
   {
    "prompt": "Czy głoska b jest dźwięczna czy bezdźwięczna?",
    "answers": [
     "dźwięczna"
    ]
   },
   {
    "prompt": "Jak nazywa się element tworzący wyraz pochodny?",
    "answers": [
     "formant"
    ]
   },
   {
    "prompt": "Jakimi znakami wyodrębnia się imiesłowowy równoważnik zdania?",
    "answers": [
     "przecinkami",
     "przecinki"
    ]
   },
   {
    "prompt": "Jaki imiesłów występuje w wyrażeniu biegnący chłopiec?",
    "answers": [
     "przymiotnikowy",
     "przymiotnikowy czynny",
     "czynny"
    ]
   },
   {
    "prompt": "Jak nazywa się utrwalone połączenie wyrazów o przenośnym znaczeniu?",
    "answers": [
     "frazeologizm",
     "związek frazeologiczny"
    ]
   },
   {
    "prompt": "Który rodzaj literacki jest przeznaczony m.in. na scenę?",
    "answers": [
     "dramat"
    ]
   },
   {
    "prompt": "Jak nazywa się powracający element utworu?",
    "answers": [
     "motyw"
    ]
   },
   {
    "prompt": "Jak nazywa się przenośnia?",
    "answers": [
     "metafora"
    ]
   },
   {
    "prompt": "Czym uzasadnia się tezę?",
    "answers": [
     "argumentami",
     "argumentem",
     "argumenty"
    ]
   },
   {
    "prompt": "Do kogo powinien być dostosowany język przemówienia?",
    "answers": [
     "odbiorców",
     "odbiorcy",
     "słuchaczy"
    ]
   }
  ],
  "8": [
   {
    "prompt": "Co oznacza główna myśl utworu: przesłanie czy tytuł?",
    "answers": [
     "przesłanie"
    ]
   },
   {
    "prompt": "Jaki motyw występuje w historii wędrówki bohatera?",
    "answers": [
     "podróży",
     "podróż",
     "wędrówki",
     "wędrówka"
    ]
   },
   {
    "prompt": "Jak nazywa się osoba mówiąca w wierszu?",
    "answers": [
     "podmiot liryczny"
    ]
   },
   {
    "prompt": "Jaka strona czasownika występuje w zdaniu List został napisany?",
    "answers": [
     "bierna",
     "strona bierna"
    ]
   },
   {
    "prompt": "Jaki znak często oddziela zdania składowe?",
    "answers": [
     "przecinek",
     ","
    ]
   },
   {
    "prompt": "Jak nazywa się wyraz o kilku znaczeniach?",
    "answers": [
     "wieloznaczny",
     "wyraz wieloznaczny"
    ]
   },
   {
    "prompt": "Co w rozprawce wynika z argumentacji?",
    "answers": [
     "wniosek",
     "wnioski"
    ]
   },
   {
    "prompt": "Jak nazywa się uporządkowany ciąg zdarzeń w opowiadaniu?",
    "answers": [
     "fabuła"
    ]
   },
   {
    "prompt": "Które pytanie dotyczy miejsca wydarzenia: gdzie czy kiedy?",
    "answers": [
     "gdzie"
    ]
   },
   {
    "prompt": "Czy odpowiedź egzaminacyjna powinna odnosić się do polecenia?",
    "answers": [
     "tak"
    ]
   }
  ]
 },
 "nature": {
  "1": [
   {
    "prompt": "Jaka pora roku następuje po zimie?",
    "answers": [
     "wiosna"
    ]
   },
   {
    "prompt": "Czym mierzymy temperaturę?",
    "answers": [
     "termometrem",
     "termometr"
    ]
   },
   {
    "prompt": "Jaka część rośliny pobiera wodę z gleby?",
    "answers": [
     "korzeń",
     "korzenie"
    ]
   },
   {
    "prompt": "Co zwierzę musi pić?",
    "answers": [
     "wodę",
     "woda"
    ]
   },
   {
    "prompt": "Gdzie rośnie wiele drzew razem?",
    "answers": [
     "las",
     "w lesie"
    ]
   },
   {
    "prompt": "Jakim narządem widzimy?",
    "answers": [
     "oczy",
     "oczami",
     "oko"
    ]
   },
   {
    "prompt": "Który narząd odbiera dźwięki?",
    "answers": [
     "ucho",
     "uszy"
    ]
   },
   {
    "prompt": "Co warto umyć przed jedzeniem?",
    "answers": [
     "ręce",
     "dłonie"
    ]
   },
   {
    "prompt": "Co w postaci płynu jest niezbędne organizmom?",
    "answers": [
     "woda",
     "wodę"
    ]
   },
   {
    "prompt": "Czy należy przestrzegać zasad ruchu drogowego?",
    "answers": [
     "tak"
    ]
   }
  ],
  "2": [
   {
    "prompt": "Jaki opad składa się z kropli wody?",
    "answers": [
     "deszcz"
    ]
   },
   {
    "prompt": "Z czego może wyrosnąć roślina?",
    "answers": [
     "nasiona",
     "nasiono",
     "z nasiona"
    ]
   },
   {
    "prompt": "Jak nazywa się główna zdrewniała część drzewa?",
    "answers": [
     "pień"
    ]
   },
   {
    "prompt": "Jakie zwierzę leśne gromadzi orzechy?",
    "answers": [
     "wiewiórka"
    ]
   },
   {
    "prompt": "Jak nazywa się sezonowe przemieszczanie się ptaków?",
    "answers": [
     "migracja",
     "wędrówka",
     "odlot"
    ]
   },
   {
    "prompt": "Jak nazywa się przenoszenie pyłku między kwiatami?",
    "answers": [
     "zapylanie",
     "zapylenie"
    ]
   },
   {
    "prompt": "Jak nazywa się woda w stanie stałym?",
    "answers": [
     "lód"
    ]
   },
   {
    "prompt": "Co robi człowiek nocą, aby odpocząć?",
    "answers": [
     "śpi",
     "sen"
    ]
   },
   {
    "prompt": "Jak nazywa się rozdzielanie odpadów według rodzaju?",
    "answers": [
     "segregacja",
     "segregowanie"
    ]
   },
   {
    "prompt": "W jakim kierunku w przybliżeniu wschodzi Słońce?",
    "answers": [
     "wschód",
     "wschodzie",
     "na wschodzie"
    ]
   }
  ],
  "3": [
   {
    "prompt": "Jak nazywa się układ organizmów wraz z ich środowiskiem?",
    "answers": [
     "ekosystem"
    ]
   },
   {
    "prompt": "Jak nazywa się warstwa niskich roślin w lesie?",
    "answers": [
     "runo",
     "runo leśne"
    ]
   },
   {
    "prompt": "Jak nazywamy grupę roślin obejmującą pszenicę i żyto?",
    "answers": [
     "zboża"
    ]
   },
   {
    "prompt": "Co u wielu ssaków ogranicza utratę ciepła?",
    "answers": [
     "futro",
     "sierść"
    ]
   },
   {
    "prompt": "Jak nazywa się przechodzenie wody w parę?",
    "answers": [
     "parowanie"
    ]
   },
   {
    "prompt": "Powietrze jest mieszaniną czego?",
    "answers": [
     "gazów",
     "gazy"
    ]
   },
   {
    "prompt": "Co wyjaśnia symbole na mapie?",
    "answers": [
     "legenda"
    ]
   },
   {
    "prompt": "Czy krajobraz może być przekształcony przez człowieka?",
    "answers": [
     "tak"
    ]
   },
   {
    "prompt": "Który narząd pompuje krew?",
    "answers": [
     "serce"
    ]
   },
   {
    "prompt": "Czy ograniczenie odpadów pomaga środowisku?",
    "answers": [
     "tak"
    ]
   }
  ],
  "4": [
   {
    "prompt": "Jak nazywa się uważne przyglądanie się zjawiskom?",
    "answers": [
     "obserwacja"
    ]
   },
   {
    "prompt": "Co pokazuje stosunek odległości na mapie do rzeczywistej?",
    "answers": [
     "skala"
    ]
   },
   {
    "prompt": "Jakie urządzenie wykorzystuje igłę magnetyczną do wskazywania kierunków?",
    "answers": [
     "kompas"
    ]
   },
   {
    "prompt": "Jak nazywa się ruch powietrza?",
    "answers": [
     "wiatr"
    ]
   },
   {
    "prompt": "Czy woda paruje także poniżej temperatury wrzenia?",
    "answers": [
     "tak"
    ]
   },
   {
    "prompt": "Jak nazywa się otoczenie, w którym żyje organizm?",
    "answers": [
     "środowisko",
     "siedlisko"
    ]
   },
   {
    "prompt": "Który narząd umożliwia wymianę gazową podczas oddychania?",
    "answers": [
     "płuca",
     "płuco"
    ]
   },
   {
    "prompt": "Do kogo należy zwrócić się w razie zagrożenia?",
    "answers": [
     "zaufanej osoby dorosłej",
     "dorosłego",
     "osoby dorosłej"
    ]
   },
   {
    "prompt": "Czy most jest elementem naturalnym czy stworzonym przez człowieka?",
    "answers": [
     "stworzonym przez człowieka",
     "stworzony przez człowieka",
     "sztucznym",
     "antropogenicznym"
    ]
   },
   {
    "prompt": "Który zasób oszczędzasz, zakręcając kran?",
    "answers": [
     "wodę",
     "woda"
    ]
   }
  ]
 },
 "chem": {
  "7": [
   {
    "prompt": "Jaką wielkość otrzymujemy, dzieląc masę przez objętość?",
    "answers": [
     "gęstość"
    ]
   },
   {
    "prompt": "Ile co najmniej składników ma mieszanina?",
    "answers": [
     "2",
     "dwa"
    ]
   },
   {
    "prompt": "Jak nazywa się podstawowa jednostka pierwiastka chemicznego?",
    "answers": [
     "atom"
    ]
   },
   {
    "prompt": "Jakie cząstki wyznaczają liczbę atomową?",
    "answers": [
     "protony",
     "protonów"
    ]
   },
   {
    "prompt": "Jak nazywa się wiązanie oparte na współdzieleniu elektronów?",
    "answers": [
     "kowalencyjne",
     "wiązanie kowalencyjne"
    ]
   },
   {
    "prompt": "Jaki związek ma wzór H₂O?",
    "answers": [
     "woda"
    ]
   },
   {
    "prompt": "Jak nazywa się proces, w którym powstają nowe substancje?",
    "answers": [
     "reakcja chemiczna",
     "reakcja"
    ]
   },
   {
    "prompt": "Co zachowuje stałą wartość w zamkniętym układzie podczas reakcji?",
    "answers": [
     "masa",
     "całkowita masa"
    ]
   },
   {
    "prompt": "Jaki gaz stanowi około jednej piątej objętości powietrza?",
    "answers": [
     "tlen"
    ]
   },
   {
    "prompt": "Jak nazywa się roztwór o równomiernie rozmieszczonych składnikach?",
    "answers": [
     "jednorodny",
     "roztwór jednorodny"
    ]
   }
  ],
  "8": [
   {
    "prompt": "Odczyn roztworu o pH 3 jest jaki?",
    "answers": [
     "kwasowy",
     "kwaśny"
    ]
   },
   {
    "prompt": "Odczyn wodnego roztworu zasady o pH 10 jest jaki?",
    "answers": [
     "zasadowy"
    ]
   },
   {
    "prompt": "Jakiego typu związkami są sole: jonowymi czy metalami?",
    "answers": [
     "jonowymi",
     "jonowe"
    ]
   },
   {
    "prompt": "Co zmienia barwę zależnie od odczynu?",
    "answers": [
     "wskaźnik",
     "wskaźnik pH"
    ]
   },
   {
    "prompt": "Jak nazywa się typowa reakcja kwasu z zasadą dająca sól i wodę?",
    "answers": [
     "zobojętnianie",
     "neutralizacja",
     "reakcja zobojętniania"
    ]
   },
   {
    "prompt": "Jak nazywają się związki zbudowane wyłącznie z węgla i wodoru?",
    "answers": [
     "węglowodory"
    ]
   },
   {
    "prompt": "Jak nazywa się grupa −OH w alkoholach?",
    "answers": [
     "hydroksylowa",
     "grupa hydroksylowa"
    ]
   },
   {
    "prompt": "Jak nazywa się grupa −COOH?",
    "answers": [
     "karboksylowa",
     "grupa karboksylowa"
    ]
   },
   {
    "prompt": "Jak nazywa się grupa związków, do której należy octan etylu?",
    "answers": [
     "estry",
     "ester"
    ]
   },
   {
    "prompt": "Do jakiej grupy związków należy glukoza: cukry czy białka?",
    "answers": [
     "cukry",
     "cukrów",
     "węglowodany"
    ]
   }
  ]
 },
 "phys": {
  "7": [
   {
    "prompt": "Jaka jest jednostka długości w SI?",
    "answers": [
     "metr",
     "m"
    ]
   },
   {
    "prompt": "Ciało ma masę 20 g i objętość 10 cm³. Ile wynosi gęstość w g/cm³?",
    "answers": [
     "2"
    ]
   },
   {
    "prompt": "Rower pokonuje 60 m w 10 s. Ile wynosi średnia prędkość w m/s?",
    "answers": [
     "6"
    ]
   },
   {
    "prompt": "Jaka jest jednostka siły?",
    "answers": [
     "niuton",
     "newton",
     "N"
    ]
   },
   {
    "prompt": "Czy niezrównoważona siła może zmienić prędkość ciała?",
    "answers": [
     "tak"
    ]
   },
   {
    "prompt": "Jak nazywa się iloraz siły nacisku i pola powierzchni?",
    "answers": [
     "ciśnienie"
    ]
   },
   {
    "prompt": "W którą stronę działa siła wyporu w wodzie?",
    "answers": [
     "w górę",
     "góra",
     "do góry"
    ]
   },
   {
    "prompt": "Jak nazywa się wielkość określająca pracę wykonaną w jednostce czasu?",
    "answers": [
     "moc"
    ]
   },
   {
    "prompt": "Jak nazywa się wielkość, która może zmieniać postać z kinetycznej na potencjalną?",
    "answers": [
     "energia"
    ]
   },
   {
    "prompt": "Od którego ciała płynie samorzutnie ciepło: cieplejszego czy chłodniejszego?",
    "answers": [
     "cieplejszego",
     "cieplejsze"
    ]
   }
  ],
  "8": [
   {
    "prompt": "Co robią ładunki o tym samym znaku: przyciągają czy odpychają?",
    "answers": [
     "odpychają",
     "odpychają się"
    ]
   },
   {
    "prompt": "Jaka jest jednostka natężenia prądu?",
    "answers": [
     "amper",
     "A"
    ]
   },
   {
    "prompt": "Jaka jest jednostka oporu elektrycznego?",
    "answers": [
     "om",
     "Ω",
     "ohm"
    ]
   },
   {
    "prompt": "Przy oporze 3 Ω i natężeniu 2 A, ile woltów wynosi napięcie?",
    "answers": [
     "6"
    ]
   },
   {
    "prompt": "Przy napięciu 5 V i natężeniu 2 A, ile watów wynosi moc?",
    "answers": [
     "10"
    ]
   },
   {
    "prompt": "Ile biegunów ma zwykły magnes sztabkowy?",
    "answers": [
     "2",
     "dwa"
    ]
   },
   {
    "prompt": "Jak nazywa się czas jednego pełnego drgania?",
    "answers": [
     "okres"
    ]
   },
   {
    "prompt": "Czy dźwięk rozchodzi się w próżni?",
    "answers": [
     "nie"
    ]
   },
   {
    "prompt": "Kąt padania to 30 stopni. Ile stopni ma kąt odbicia?",
    "answers": [
     "30"
    ]
   },
   {
    "prompt": "Jaki rodzaj soczewki skupia równoległe promienie?",
    "answers": [
     "skupiająca",
     "wypukła",
     "soczewka skupiająca"
    ]
   }
  ]
 },
 "en": {
  "1": [
   {
    "prompt": "Jak po angielsku powiesz cześć?",
    "answers": [
     "hello",
     "hi"
    ]
   },
   {
    "prompt": "Jak po angielsku jest trzy?",
    "answers": [
     "three"
    ]
   },
   {
    "prompt": "Jak po angielsku jest niebieski?",
    "answers": [
     "blue"
    ]
   },
   {
    "prompt": "Jak po angielsku jest siostra?",
    "answers": [
     "sister"
    ]
   },
   {
    "prompt": "Jak po angielsku jest kot?",
    "answers": [
     "cat"
    ]
   },
   {
    "prompt": "Jak po angielsku jest ołówek?",
    "answers": [
     "pencil"
    ]
   },
   {
    "prompt": "Jak po angielsku jest piłka?",
    "answers": [
     "ball"
    ]
   },
   {
    "prompt": "Jak po angielsku jest dłoń?",
    "answers": [
     "hand"
    ]
   },
   {
    "prompt": "Jak po angielsku jest jabłko?",
    "answers": [
     "apple"
    ]
   },
   {
    "prompt": "Jak po angielsku powiesz usiądź?",
    "answers": [
     "sit down"
    ]
   }
  ],
  "2": [
   {
    "prompt": "Jak po angielsku jest dwadzieścia?",
    "answers": [
     "twenty"
    ]
   },
   {
    "prompt": "Jak po angielsku jest poniedziałek?",
    "answers": [
     "Monday"
    ]
   },
   {
    "prompt": "Jak po angielsku jest przyjaciel?",
    "answers": [
     "friend"
    ]
   },
   {
    "prompt": "Jak po angielsku są buty?",
    "answers": [
     "shoes"
    ]
   },
   {
    "prompt": "Jak po angielsku jest woda?",
    "answers": [
     "water"
    ]
   },
   {
    "prompt": "Jak po angielsku jest kuchnia?",
    "answers": [
     "kitchen"
    ]
   },
   {
    "prompt": "Jak po angielsku jest słoneczny?",
    "answers": [
     "sunny"
    ]
   },
   {
    "prompt": "Jak po angielsku jest królik?",
    "answers": [
     "rabbit",
     "bunny"
    ]
   },
   {
    "prompt": "Uzupełnij: I ... swim (potrafię pływać).",
    "answers": [
     "can"
    ]
   },
   {
    "prompt": "Uzupełnij: I ... got a dog.",
    "answers": [
     "have"
    ]
   }
  ],
  "3": [
   {
    "prompt": "Uzupełnij: It's three ... (godzina trzecia).",
    "answers": [
     "o'clock",
     "oclock"
    ]
   },
   {
    "prompt": "Jak po angielsku jest wstawać z łóżka?",
    "answers": [
     "get up"
    ]
   },
   {
    "prompt": "Jak po angielsku jest styczeń?",
    "answers": [
     "January"
    ]
   },
   {
    "prompt": "Jak po brytyjsku jest matematyka?",
    "answers": [
     "maths",
     "mathematics",
     "math"
    ]
   },
   {
    "prompt": "Jak po angielsku jest biblioteka?",
    "answers": [
     "library"
    ]
   },
   {
    "prompt": "Jak po angielsku jest skręć w lewo?",
    "answers": [
     "turn left"
    ]
   },
   {
    "prompt": "Jak po angielsku jest czytanie?",
    "answers": [
     "reading"
    ]
   },
   {
    "prompt": "Uzupełnij: I ... football every Saturday (grać).",
    "answers": [
     "play"
    ]
   },
   {
    "prompt": "Uzupełnij: There ... two books.",
    "answers": [
     "are"
    ]
   },
   {
    "prompt": "Jakie angielskie słowo pytające oznacza gdzie?",
    "answers": [
     "where"
    ]
   }
  ],
  "4": [
   {
    "prompt": "Uzupełnij: He ... football every day (play).",
    "answers": [
     "plays"
    ]
   },
   {
    "prompt": "Uzupełnij: She ... reading now.",
    "answers": [
     "is"
    ]
   },
   {
    "prompt": "Uzupełnij: I ... a student.",
    "answers": [
     "am"
    ]
   },
   {
    "prompt": "Uzupełnij: She ... got a cat.",
    "answers": [
     "has"
    ]
   },
   {
    "prompt": "Jak po angielsku jest kuzyn lub kuzynka?",
    "answers": [
     "cousin"
    ]
   },
   {
    "prompt": "Jak po angielsku jest plan lekcji?",
    "answers": [
     "timetable",
     "schedule"
    ]
   },
   {
    "prompt": "Jak po angielsku jest szafa na ubrania?",
    "answers": [
     "wardrobe",
     "closet"
    ]
   },
   {
    "prompt": "Jak po angielsku jest śniadanie?",
    "answers": [
     "breakfast"
    ]
   },
   {
    "prompt": "Jak po angielsku jest pod?",
    "answers": [
     "under",
     "below"
    ]
   },
   {
    "prompt": "Uzupełnij: I ... swim (potrafię).",
    "answers": [
     "can"
    ]
   }
  ],
  "5": [
   {
    "prompt": "Które słowo oznacza zazwyczaj?",
    "answers": [
     "usually"
    ]
   },
   {
    "prompt": "Jaka jest przeszła forma go?",
    "answers": [
     "went"
    ]
   },
   {
    "prompt": "Jaki jest stopień wyższy od big?",
    "answers": [
     "bigger"
    ]
   },
   {
    "prompt": "Jaki jest stopień najwyższy od small?",
    "answers": [
     "smallest",
     "the smallest"
    ]
   },
   {
    "prompt": "Który rzeczownik jest policzalny: book czy water?",
    "answers": [
     "book",
     "books"
    ]
   },
   {
    "prompt": "Uzupełnij: Are there ... apples?",
    "answers": [
     "any"
    ]
   },
   {
    "prompt": "Jak po angielsku jest bilet?",
    "answers": [
     "ticket",
     "a ticket"
    ]
   },
   {
    "prompt": "Uzupełnij: How ... is this book?",
    "answers": [
     "much"
    ]
   },
   {
    "prompt": "Jak po angielsku jest pływanie?",
    "answers": [
     "swimming"
    ]
   },
   {
    "prompt": "Uzupełnij: I am going ... study tomorrow.",
    "answers": [
     "to"
    ]
   }
  ],
  "6": [
   {
    "prompt": "Uzupełnij: ... you see him yesterday?",
    "answers": [
     "did"
    ]
   },
   {
    "prompt": "Uzupełnij: I ... reading when she called.",
    "answers": [
     "was"
    ]
   },
   {
    "prompt": "Uzupełnij: Have you ever ... to London? (być)",
    "answers": [
     "been"
    ]
   },
   {
    "prompt": "Uzupełnij przewidywanie: I think it ... rain tomorrow.",
    "answers": [
     "will"
    ]
   },
   {
    "prompt": "Który czasownik modalny oznacza powinność lub radę?",
    "answers": [
     "should"
    ]
   },
   {
    "prompt": "Jak po angielsku jest ból głowy?",
    "answers": [
     "headache",
     "a headache"
    ]
   },
   {
    "prompt": "Jak po angielsku jest poddawać recyklingowi?",
    "answers": [
     "recycle"
    ]
   },
   {
    "prompt": "Jak po brytyjsku jest dworzec kolejowy?",
    "answers": [
     "railway station",
     "train station",
     "a railway station"
    ]
   },
   {
    "prompt": "Jak po angielsku jest idź prosto?",
    "answers": [
     "go straight on",
     "go straight",
     "go straight ahead"
    ]
   },
   {
    "prompt": "Uzupełnij typowe powitanie w e-mailu: ... Tom,",
    "answers": [
     "Dear",
     "Hi",
     "Hello"
    ]
   }
  ],
  "7": [
   {
    "prompt": "Uzupełnij: Look! He ... running.",
    "answers": [
     "is"
    ]
   },
   {
    "prompt": "Uzupełnij: I was sleeping when the phone ... (ring).",
    "answers": [
     "rang"
    ]
   },
   {
    "prompt": "Uzupełnij: I have lived here ... 2020.",
    "answers": [
     "since"
    ]
   },
   {
    "prompt": "Uzupełnij przewidywanie: I think she ... win.",
    "answers": [
     "will"
    ]
   },
   {
    "prompt": "Uzupełnij: If it rains, we ... stay home.",
    "answers": [
     "will"
    ]
   },
   {
    "prompt": "Które słowo modalne wyraża silną konieczność?",
    "answers": [
     "must"
    ]
   },
   {
    "prompt": "Jak po angielsku jest urządzenie?",
    "answers": [
     "device",
     "a device"
    ]
   },
   {
    "prompt": "Jak po angielsku jest występ?",
    "answers": [
     "performance",
     "a performance"
    ]
   },
   {
    "prompt": "Jak po angielsku jest zakwaterowanie?",
    "answers": [
     "accommodation"
    ]
   },
   {
    "prompt": "Który spójnik znaczy ponieważ?",
    "answers": [
     "because"
    ]
   }
  ],
  "8": [
   {
    "prompt": "Uzupełnij: He usually ... to school (go).",
    "answers": [
     "goes"
    ]
   },
   {
    "prompt": "Uzupełnij: If I had time, I ... read more.",
    "answers": [
     "would"
    ]
   },
   {
    "prompt": "Uzupełnij: The book was ... in English (write).",
    "answers": [
     "written"
    ]
   },
   {
    "prompt": "Uzupełnij mowę zależną: She said she ... tired.",
    "answers": [
     "was"
    ]
   },
   {
    "prompt": "Uzupełnij: The girl ... lives here is my friend.",
    "answers": [
     "who",
     "that"
    ]
   },
   {
    "prompt": "Jaki przedrostek dodasz do happy, aby uzyskać przeciwieństwo?",
    "answers": [
     "un",
     "un-"
    ]
   },
   {
    "prompt": "Jaki czasownik frazowy oznacza opiekować się?",
    "answers": [
     "look after"
    ]
   },
   {
    "prompt": "Uzupełnij uprzejmą prośbę: ... you help me, please?",
    "answers": [
     "could",
     "can",
     "would"
    ]
   },
   {
    "prompt": "Czy odpowiedź w czytaniu ze zrozumieniem musi być zgodna z tekstem?",
    "answers": [
     "tak",
     "yes"
    ]
   },
   {
    "prompt": "Czy trzeba uwzględnić wszystkie punkty polecenia pisemnego?",
    "answers": [
     "tak",
     "yes"
    ]
   }
  ]
 },
 "de": {
  "7": [
   {
    "prompt": "Jak po niemiecku powiesz dzień dobry rano?",
    "answers": [
     "Guten Morgen"
    ]
   },
   {
    "prompt": "Jak po niemiecku jest dziesięć?",
    "answers": [
     "zehn"
    ]
   },
   {
    "prompt": "Jak po niemiecku jest siostra?",
    "answers": [
     "die Schwester",
     "Schwester"
    ]
   },
   {
    "prompt": "Jak po niemiecku jest zeszyt?",
    "answers": [
     "das Heft",
     "Heft"
    ]
   },
   {
    "prompt": "Jak po niemiecku jest czerwony?",
    "answers": [
     "rot"
    ]
   },
   {
    "prompt": "Uzupełnij: Ich ... Schüler.",
    "answers": [
     "bin"
    ]
   },
   {
    "prompt": "Jaki niemiecki zaimek oznacza ja?",
    "answers": [
     "ich"
    ]
   },
   {
    "prompt": "Jaki rodzajnik określony występuje w wyrażeniu ... Heft?",
    "answers": [
     "das"
    ]
   },
   {
    "prompt": "Uzupełnij: Ich ... Tennis (spielen).",
    "answers": [
     "spiele"
    ]
   },
   {
    "prompt": "Jak po niemiecku jest woda?",
    "answers": [
     "das Wasser",
     "Wasser"
    ]
   }
  ],
  "8": [
   {
    "prompt": "Jak po niemiecku jest wstawać?",
    "answers": [
     "aufstehen"
    ]
   },
   {
    "prompt": "Uzupełnij: Es ist acht ... (godzina ósma).",
    "answers": [
     "Uhr"
    ]
   },
   {
    "prompt": "Jak po niemiecku jest pokój?",
    "answers": [
     "das Zimmer",
     "Zimmer"
    ]
   },
   {
    "prompt": "Jak po niemiecku jest dworzec?",
    "answers": [
     "der Bahnhof",
     "Bahnhof"
    ]
   },
   {
    "prompt": "Uzupełnij: Ich ... schwimmen (potrafię).",
    "answers": [
     "kann"
    ]
   },
   {
    "prompt": "Na jaki rodzajnik zmienia się der w bierniku?",
    "answers": [
     "den"
    ]
   },
   {
    "prompt": "Uzupełnij: Ich habe Deutsch ... (lernen).",
    "answers": [
     "gelernt"
    ]
   },
   {
    "prompt": "Jak po niemiecku jest podróż?",
    "answers": [
     "die Reise",
     "Reise"
    ]
   },
   {
    "prompt": "Jak po niemiecku jest głowa?",
    "answers": [
     "der Kopf",
     "Kopf"
    ]
   },
   {
    "prompt": "Jakiego zwrotu użyjesz na końcu nieformalnego listu: Viele Grüße czy Guten Morgen?",
    "answers": [
     "Viele Grüße",
     "Viele Gruesse"
    ]
   }
  ]
 },
 "bio": {
  "5": [
   {
    "prompt": "Jak nazywa się podstawowa jednostka budowy organizmów?",
    "answers": [
     "komórka"
    ]
   },
   {
    "prompt": "Co oddziela wnętrze komórki od otoczenia?",
    "answers": [
     "błona komórkowa",
     "błona"
    ]
   },
   {
    "prompt": "Jakie urządzenie powiększa obraz bardzo małych struktur?",
    "answers": [
     "mikroskop"
    ]
   },
   {
    "prompt": "Czy wirusy mają budowę komórkową?",
    "answers": [
     "nie"
    ]
   },
   {
    "prompt": "Czy niektóre protisty są jednokomórkowe?",
    "answers": [
     "tak"
    ]
   },
   {
    "prompt": "Czy grzyby przeprowadzają fotosyntezę?",
    "answers": [
     "nie"
    ]
   },
   {
    "prompt": "Jak nazywa się tkanka transportująca wodę i inne substancje w roślinie?",
    "answers": [
     "przewodząca",
     "tkanka przewodząca",
     "tkanki przewodzące"
    ]
   },
   {
    "prompt": "Jaki organ mocuje roślinę w glebie?",
    "answers": [
     "korzeń"
    ]
   },
   {
    "prompt": "Jaki proces wykorzystuje energię światła do wytwarzania związków organicznych?",
    "answers": [
     "fotosynteza"
    ]
   },
   {
    "prompt": "Z czego może rozwinąć się nowa roślina nasienna?",
    "answers": [
     "nasiona",
     "nasiono",
     "z nasiona"
    ]
   }
  ],
  "6": [
   {
    "prompt": "Czy zwierzęta są samożywne czy cudzożywne?",
    "answers": [
     "cudzożywne"
    ]
   },
   {
    "prompt": "Do jakiej grupy należą meduzy?",
    "answers": [
     "parzydełkowce",
     "parzydełkowców"
    ]
   },
   {
    "prompt": "Które zwierzęta mają zwykle wydłużone ciało: nicienie czy ptaki?",
    "answers": [
     "nicienie"
    ]
   },
   {
    "prompt": "Do jakiej grupy należy dżdżownica?",
    "answers": [
     "pierścienice",
     "pierścienic"
    ]
   },
   {
    "prompt": "Jakie odnóża mają stawonogi?",
    "answers": [
     "członowane",
     "członowe"
    ]
   },
   {
    "prompt": "Do jakiej grupy należą ślimaki?",
    "answers": [
     "mięczaki",
     "mięczaków"
    ]
   },
   {
    "prompt": "Czym ryby pobierają tlen z wody?",
    "answers": [
     "skrzelami",
     "skrzela"
    ]
   },
   {
    "prompt": "Do jakiej grupy należą żaby?",
    "answers": [
     "płazy",
     "płazów"
    ]
   },
   {
    "prompt": "Co pokrywa skórę wielu gadów?",
    "answers": [
     "łuski",
     "tarczki",
     "łuski lub tarczki"
    ]
   },
   {
    "prompt": "Która grupa zwierząt karmi młode mlekiem?",
    "answers": [
     "ssaki"
    ]
   }
  ],
  "7": [
   {
    "prompt": "Co powstaje z połączenia różnych tkanek pełniących określoną funkcję?",
    "answers": [
     "narząd",
     "narządy"
    ]
   },
   {
    "prompt": "Jaki narząd stanowi zewnętrzną barierę ochronną organizmu?",
    "answers": [
     "skóra"
    ]
   },
   {
    "prompt": "Jak nazywa się układ kości i mięśni umożliwiający ruch?",
    "answers": [
     "układ ruchu",
     "układ kostno-mięśniowy"
    ]
   },
   {
    "prompt": "Gdzie wchłania się większość składników odżywczych?",
    "answers": [
     "jelito cienkie",
     "w jelicie cienkim"
    ]
   },
   {
    "prompt": "Jaki narząd pompuje krew?",
    "answers": [
     "serce"
    ]
   },
   {
    "prompt": "Gdzie w płucach zachodzi wymiana gazowa?",
    "answers": [
     "pęcherzyki płucne",
     "w pęcherzykach płucnych"
    ]
   },
   {
    "prompt": "Które narządy filtrują krew i wytwarzają mocz?",
    "answers": [
     "nerki"
    ]
   },
   {
    "prompt": "Jaki narząd przetwarza informacje w układzie nerwowym?",
    "answers": [
     "mózg"
    ]
   },
   {
    "prompt": "Jak nazywają się chemiczne sygnały układu dokrewnego?",
    "answers": [
     "hormony"
    ]
   },
   {
    "prompt": "Jak nazywa się utrzymywanie względnie stałych warunków wewnętrznych?",
    "answers": [
     "homeostaza"
    ]
   }
  ],
  "8": [
   {
    "prompt": "Jaka cząsteczka przechowuje informację genetyczną?",
    "answers": [
     "DNA"
    ]
   },
   {
    "prompt": "Jak nazywają się struktury zbudowane z DNA i białek?",
    "answers": [
     "chromosomy"
    ]
   },
   {
    "prompt": "Jak nazywają się różne wersje tego samego genu?",
    "answers": [
     "allele"
    ]
   },
   {
    "prompt": "Co oprócz genów może wpływać na cechy organizmu?",
    "answers": [
     "środowisko",
     "warunki środowiska"
    ]
   },
   {
    "prompt": "Jak nazywa się mechanizm ewolucji związany z różnicami w przeżywaniu i rozmnażaniu?",
    "answers": [
     "dobór naturalny"
    ]
   },
   {
    "prompt": "Jak nazywa się grupa osobników jednego gatunku na określonym terenie?",
    "answers": [
     "populacja"
    ]
   },
   {
    "prompt": "Jak nazywa się rywalizacja organizmów o ograniczone zasoby?",
    "answers": [
     "konkurencja"
    ]
   },
   {
    "prompt": "Jak nazywa się organizmy wytwarzające związki organiczne z nieorganicznych, np. rośliny zielone?",
    "answers": [
     "producenci",
     "producent",
     "producentami"
    ]
   },
   {
    "prompt": "Co przepływa przez ekosystem, zamiast krążyć jak materia?",
    "answers": [
     "energia"
    ]
   },
   {
    "prompt": "Jak nazywa się zróżnicowanie życia na Ziemi?",
    "answers": [
     "bioróżnorodność",
     "różnorodność biologiczna"
    ]
   }
  ]
 }
}
export const studyId=(subject,index)=>'study-'+subject+'-'+index
export function isStudyId(grade,id){
 const m=/^study-(math|pol|nature|chem|phys|en|de|bio|hist|music|health|it)-(\d{1,2})$/.exec(id)
 return !!(m&&curriculum[m[1]]?.[grade]?.[+m[2]])
}
const norm=v=>String(v).normalize('NFC').trim().toLocaleLowerCase('pl').replace(/−/g,'-').replace(/’/g,"'").replace(/\s+/g,' ').replace(/[.!?]$/,'').trim()
export function studyMatches(input,q){
 if(!String(input).trim())return false
 if(q.type==='abc')return input===q.answer
 if(q.narnia)return narniaMatches(input,q.narnia)
 if(q.numeric)return mathMatches(input,q.answer)
 return q.answers.some(a=>norm(a)===norm(input))
}
export function shuffle(list,rng=Math.random){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const stopWords=new Set('a i o u w z ze do od na po za dla przez oraz lub albo czy to jest są się nie ma może mogą można które który która tego tej ten ta te tym ich jego jej jak jako gdy jeśli przy między nad pod bez co niż np także tylko zwykle często'.split(' '))
const wordTokens=s=>[...String(s).matchAll(/[\p{L}\p{N}]+(?:[-–][\p{L}\p{N}]+)*/gu)].map(m=>({word:m[0],start:m.index,end:m.index+m[0].length}))
const meaningful=w=>!stopWords.has(w.toLocaleLowerCase('pl'))&&(w.length>=3||/^\d+$/.test(w))
const distinct=(items)=>{const seen=new Set();return items.filter(v=>{const key=norm(v);if(seen.has(key))return false;seen.add(key);return true})}
function choicesFor(answer,aliases,others,level,rng){
 const a=String(answer),accepted=aliases.map(norm)
 let pool=[]
 if(/^(tak|nie|yes|no)$/i.test(a))pool=[a,/^(tak|yes)$/i.test(a)?(a.toLowerCase()==='yes'?'no':'nie'):(a.toLowerCase()==='no'?'yes':'tak')]
 else if(/^-?\d+(?:[,.]\d+)?$/.test(a)){
  const n=Number(a.replace(',','.'));pool=[a,...shuffle([n+1,n-1,n+2,n+5,n*2,n+10].filter(x=>x!==n).map(x=>String(Number(x.toFixed(5))).replace('.',',')),rng)]
 }else if(['>','<','='].includes(a))pool=[a,...['>','<','='].filter(x=>x!==a)]
 else pool=[a,...others]
 return shuffle(distinct([a,...pool.slice(1).filter(x=>!accepted.includes(norm(x)))]).slice(0,level===3?3:4),rng)
}
function topicPool(subject,grade,level,i,rng){
 const topics=curriculum[subject][grade],bank=questionBank[subject][grade],t=topics[i],b=bank[i],id=studyId(subject,i)
 const others=shuffle(topics.map((_,j)=>j).filter(j=>j!==i),rng),otherAnswers=others.map(j=>bank[j].answers[0])
 const otherWords=distinct(shuffle(others.flatMap(j=>wordTokens(topics[j].detail||topics[j].note).map(w=>w.word).filter(meaningful)),rng))
 const pool=[],seen=new Set()
 const add=(prompt,answers,type='open',options=[],explanation=t.detail||t.note,extra={})=>{
  if(!answers.length||!String(answers[0]).trim()||seen.has(prompt))return
  const answer=String(answers[0])
  if(type==='abc'){options=distinct(options);if(options.length<2||!options.includes(answer))return}
  seen.add(prompt);pool.push({id,prompt,answers,answer,type,options,explanation,topic:t.name,variant:pool.length,...extra})
 }
 if(t.links.includes('narnia')){
  const exact=shuffle(narniaBank.filter(x=>x.level===level),rng),rest=shuffle(narniaBank.filter(x=>x.level!==level),rng).sort((a,b)=>Math.abs(a.level-level)-Math.abs(b.level-level))
  const all=[...exact,...rest],abc=all.filter(x=>x.type==='abc'),open=all.filter(x=>x.type==='open')
  const ordered=Array.from({length:Math.max(abc.length,open.length)},(_,k)=>[abc[k],open[k]].filter(Boolean)).flat()
  for(const n of ordered)add(n.prompt,[n.answer,...(n.aliases||[])],n.type,n.options?shuffle(n.options,rng):[],n.steps.join(' '),{narnia:n})
  return pool
 }
 const kind=level===5?'open':'abc'
 add(b.prompt,b.answers,kind,kind==='abc'?choicesFor(b.answers[0],b.answers,otherAnswers,level,rng):[],'Odpowiedź: '+b.answers[0]+'. '+(t.detail||t.note))
 if(subject==='math'&&t.links.length){
  // The original numerical generator has a larger bank of distinct, genuinely varied exercises.
  for(let n=0;n<360&&pool.length<34;n++){
   const x=exercise(t.links[n%t.links.length],grade,level)
   if(!x||typeof x.prompt!=='string'||typeof x.answer!=='string'||mathParse(x.answer)===null)continue
   const opts=kind==='abc'?choicesFor(x.answer,[x.answer],otherAnswers,level,rng):[]
   add(x.prompt,[x.answer],kind,opts,(x.steps||[]).join(' '),{numeric:true})
  }
 }
 if(level===3)add('Która informacja dotyczy tematu „'+t.name+'”?',[t.note],'abc',shuffle([t.note,...others.slice(0,2).map(j=>topics[j].note)],rng))
 else add('Do którego tematu z listy przedmiotu pasuje ta informacja? '+t.note,[t.name],'abc',shuffle([t.name,...others.slice(0,level===4?3:4).map(j=>topics[j].name)],rng))
 const source=t.detail||t.note, tokens=wordTokens(source)
 const spans=[]
 for(let len=1;len<=4;len++)for(let j=0;j+len<=tokens.length;j++){
  const group=tokens.slice(j,j+len)
  if(!meaningful(group[0].word)||!meaningful(group[group.length-1].word))continue
  const start=group[0].start,end=group[group.length-1].end,answer=source.slice(start,end)
  spans.push({answer,blank:source.slice(0,start)+'[…]'+source.slice(end)})
 }
 // Short cloze exercises test the actual wording of the learning text.
 for(const item of spans){
  const ans=item.answer,answers=[ans],type=level===3?'abc':level===4&&pool.length%3!==0?'abc':'open'
  const distractors=otherWords.filter(w=>norm(w)!==norm(ans)).map(w=>ans.includes(' ')?w+' '+ans.split(' ').slice(1).join(' '):w)
  const opts=type==='abc'?choicesFor(ans,answers,distractors,level,rng):[]
  add('Uzupełnij lukę w notatce: '+item.blank,answers,type,opts,source)
 }
 // Additional retrieval formats recycle the same facts rather than inventing unsupported facts.
 for(const item of spans){
  const ans=item.answer,opts=choicesFor(ans,[ans],otherWords,level,rng)
  add('Odtwórz fragment tekstu (wpisz brakujące słowa): '+item.blank,[ans],'open',[],source)
  if(opts.length>=2)add('Wybierz dokładne brzmienie brakującego fragmentu: '+item.blank,[ans],'abc',opts,source)
 }
 // In very short notes, use exact-key verification of a proposed answer. This is recall practice.
 const proposed=distinct([b.answers[0],...otherAnswers.filter(x=>!b.answers.some(a=>norm(a)===norm(x))),...otherWords])
 for(const candidate of proposed){
  const correct=b.answers.some(a=>norm(a)===norm(candidate))
  const prompt='Sprawdź zgodność z kluczem odpowiedzi. '+b.prompt+' Proponowana odpowiedź: „'+candidate+'”. Czy jest zgodna z kluczem?'
  add(prompt,[correct?'tak':'nie'],'abc',shuffle(['tak','nie'],rng),'Klucz: '+b.answers[0]+'. '+source)
  if(pool.length>=45)break
 }
 return pool
}
export function studyQuestions(subject,grade,level,count,focus=null,rng=Math.random){
 const topics=curriculum[subject]?.[grade],bank=questionBank[subject]?.[grade]
 if(!topics||!bank||![3,4,5].includes(level)||!Number.isInteger(count)||count<=0)return []
 const indices=focus===null?shuffle(topics.map((_,i)=>i),rng):[focus]
 if(indices.some(i=>!topics[i]))return []
 const pools=indices.map(i=>topicPool(subject,grade,level,i,rng))
 const out=[],max=Math.min(count,80)
 // Round-robin across topics for whole-subject tests; a single-topic test stays on that topic.
 for(let round=0;out.length<max&&pools.some(p=>round<p.length);round++){
  for(const p of pools){if(p[round])out.push(p[round]);if(out.length===max)break}
 }
 return out
}

Object.assign(questionBank,{"hist":{"4":[{"prompt":"Ile lat liczy wiek?","answers":["100"]},{"prompt":"Jak nazywa się dokument z przeszłości służący do poznawania historii?","answers":["źródło historyczne"]},{"prompt":"Jaki ptak jest w godle Polski?","answers":["orzeł"]},{"prompt":"W którym roku odbył się chrzest Polski?","answers":["966"]},{"prompt":"Kto był pierwszym koronowanym królem Polski?","answers":["Bolesław Chrobry","Chrobry"]},{"prompt":"Kto założył Akademię Krakowską?","answers":["Kazimierz Wielki"]},{"prompt":"Jak miał na imię władca Litwy, który poślubił Jadwigę?","answers":["Władysław Jagiełło","Jagiełło"]},{"prompt":"Wokół czego krąży Ziemia?","answers":["Słońca","Słońce"]},{"prompt":"W którym roku Polska odzyskała niepodległość?","answers":["1918"]},{"prompt":"Co pozwala ustalić kolejność wydarzeń: data czy kolor zdjęcia?","answers":["data"]}],"5":[{"prompt":"Kto bada materialne pozostałości przeszłości?","answers":["archeolog","archeolodzy"]},{"prompt":"Jak nazywa się pismo używane w dawnej Mezopotamii?","answers":["klinowe","pismo klinowe"]},{"prompt":"Jaka rzeka przepływa przez Egipt?","answers":["Nil"]},{"prompt":"Jak nazywało się greckie miasto-państwo?","answers":["polis"]},{"prompt":"Jak nazywała się stolica państwa rzymskiego?","answers":["Rzym"]},{"prompt":"W którym wieku powstało chrześcijaństwo?","answers":["I","1","pierwszym"]},{"prompt":"Jak nazywa się epoka między starożytnością a nowożytnością?","answers":["średniowiecze"]},{"prompt":"Do jakiej dynastii należał Mieszko I?","answers":["Piastów","Piastowie"]},{"prompt":"W którym roku ogłoszono statut Krzywoustego?","answers":["1138"]},{"prompt":"Jak nazywała się dynastia Władysława Jagiełły?","answers":["Jagiellonowie","Jagiellonów"]}],"6":[{"prompt":"W którym roku wyprawa Kolumba dotarła do Ameryki?","answers":["1492"]},{"prompt":"Jak inaczej nazywa się renesans?","answers":["odrodzenie"]},{"prompt":"Kto ogłosił 95 tez w 1517 roku?","answers":["Marcin Luter","Luter"]},{"prompt":"W którym roku zawarto unię lubelską?","answers":["1569"]},{"prompt":"Kto został pierwszym królem wolnej elekcji?","answers":["Henryk Walezy","Walezy"]},{"prompt":"Jak nazywa się najazd szwedzki rozpoczęty w 1655 roku?","answers":["potop szwedzki","potop"]},{"prompt":"Jak nazywa się epoka rozumu w XVIII wieku?","answers":["oświecenie"]},{"prompt":"W którym roku uchwalono Konstytucję 3 maja?","answers":["1791"]},{"prompt":"W którym roku nastąpił trzeci rozbiór?","answers":["1795"]},{"prompt":"Jakie księstwo powstało w 1807 roku?","answers":["Księstwo Warszawskie"]}],"7":[{"prompt":"W którym roku zakończył się kongres wiedeński?","answers":["1815"]},{"prompt":"Jak nazywa się przejście od produkcji ręcznej do maszynowej?","answers":["rewolucja przemysłowa"]},{"prompt":"W którym roku wybuchło powstanie listopadowe?","answers":["1830"]},{"prompt":"W którym roku wybuchło powstanie styczniowe?","answers":["1863"]},{"prompt":"W którym roku rozpoczęła się Wiosna Ludów?","answers":["1848"]},{"prompt":"W którym roku proklamowano Cesarstwo Niemieckie?","answers":["1871"]},{"prompt":"Jak nazywała się idea wzmacniania społeczeństwa przez edukację i gospodarkę?","answers":["praca organiczna"]},{"prompt":"W którym roku zakończyła się I wojna światowa?","answers":["1918"]},{"prompt":"Jak nazywa się państwo polskie z lat 1918–1939?","answers":["II Rzeczpospolita","Druga Rzeczpospolita"]},{"prompt":"Które miasto rozbudowano jako port w II RP?","answers":["Gdynia"]}],"8":[{"prompt":"W którym roku zakończyła się II wojna światowa?","answers":["1945"]},{"prompt":"Jak nazywało się tajne nauczanie podczas okupacji?","answers":["tajne komplety","tajne nauczanie"]},{"prompt":"Jak nazywa się uprzedzenie i wrogość wobec Żydów?","answers":["antysemityzm"]},{"prompt":"Co oznacza skrót ONZ?","answers":["Organizacja Narodów Zjednoczonych"]},{"prompt":"Jak nazywa się okres rywalizacji USA i ZSRR po II wojnie światowej?","answers":["zimna wojna"]},{"prompt":"Co oznacza skrót PRL?","answers":["Polska Rzeczpospolita Ludowa"]},{"prompt":"W którym roku powstała Solidarność?","answers":["1980"]},{"prompt":"W którym roku odbyły się rozmowy Okrągłego Stołu?","answers":["1989"]},{"prompt":"W którym roku Polska weszła do UE?","answers":["2004"]},{"prompt":"Czy jedno źródło zawsze wystarcza do wyjaśnienia wydarzenia?","answers":["nie"]}]},"music":{"1":[{"prompt":"Czy dźwięk może być wysoki lub niski?","answers":["tak"]},{"prompt":"Co można wystukać lub wyklaskać?","answers":["rytm"]},{"prompt":"Jak nazywa się ciąg dźwięków, który można zanucić?","answers":["melodia"]},{"prompt":"Co określa szybkość utworu?","answers":["tempo"]},{"prompt":"Czy bardzo głośne dźwięki mogą szkodzić słuchowi?","answers":["tak"]},{"prompt":"Do jakiej grupy należy bęben?","answers":["perkusyjne","perkusyjnych"]},{"prompt":"Co drga w gitarze?","answers":["struny"]},{"prompt":"Czy głos może tworzyć melodię?","answers":["tak"]},{"prompt":"Co łączy taniec z muzyką?","answers":["rytm"]},{"prompt":"Jak nazywa się przerwa w muzyce?","answers":["pauza"]}],"2":[{"prompt":"Ile linii ma pięciolinia?","answers":["5","pięć"]},{"prompt":"Jak nazywa się znak zapisujący dźwięk?","answers":["nuta"]},{"prompt":"Ile ćwierćnut mieści się w całej nucie?","answers":["4","cztery"]},{"prompt":"Ile ćwierćnut trwa półnuta?","answers":["2","dwie"]},{"prompt":"Czy pauza ma określoną długość?","answers":["tak"]},{"prompt":"Jak nazywa się powtarzająca część piosenki?","answers":["refren"]},{"prompt":"Do jakiej grupy należy flet?","answers":["dęte","dętych"]},{"prompt":"Kto prowadzi orkiestrę?","answers":["dyrygent"]},{"prompt":"Jak nazywa się muzyka związana z tradycją regionu?","answers":["ludowa","muzyka ludowa"]},{"prompt":"Czy słuchając można rozpoznawać instrumenty?","answers":["tak"]}],"3":[{"prompt":"Jaki klucz wskazuje położenie dźwięku g?","answers":["wiolinowy","klucz wiolinowy"]},{"prompt":"Od jakiego dźwięku zaczyna się gama C-dur?","answers":["c"]},{"prompt":"Ile miar jest w takcie 3/4?","answers":["3","trzy"]},{"prompt":"Jak nazywa się fragment między kreskami taktowymi?","answers":["takt"]},{"prompt":"Co oznacza piano?","answers":["cicho"]},{"prompt":"Które oznaczenie jest szybsze: allegro czy adagio?","answers":["allegro"]},{"prompt":"Który taniec kojarzy się z Krakowem?","answers":["krakowiak"]},{"prompt":"Jaki jest tytuł hymnu Polski?","answers":["Mazurek Dąbrowskiego"]},{"prompt":"Kto tworzy utwory muzyczne?","answers":["kompozytor"]},{"prompt":"Ilu wykonawców ma trio?","answers":["3","trzech"]}],"4":[{"prompt":"Ile ósemek trwa ćwierćnuta?","answers":["2","dwie"]},{"prompt":"Jaki klucz często służy do zapisu niższych dźwięków?","answers":["basowy","klucz basowy"]},{"prompt":"Która miara taktu jest zwykle mocna?","answers":["pierwsza","1"]},{"prompt":"Jaki dźwięk następuje po e w gamie C-dur?","answers":["f"]},{"prompt":"Co oznacza forte?","answers":["głośno"]},{"prompt":"Czym najczęściej gra się na skrzypcach?","answers":["smyczkiem","smyczek"]},{"prompt":"Do jakiej grupy dętych należy trąbka?","answers":["blaszanych","blaszane"]},{"prompt":"Do jakiej grupy należy trójkąt?","answers":["perkusyjnych","perkusyjne"]},{"prompt":"Ile jest polskich tańców narodowych w tym zestawie?","answers":["5","pięć"]},{"prompt":"Gdzie urodził się Chopin?","answers":["Żelazowa Wola","w Żelazowej Woli"]}],"5":[{"prompt":"Który znak podwyższa dźwięk?","answers":["krzyżyk"]},{"prompt":"Jak nazywa się interwał obejmujący osiem stopni?","answers":["oktawa"]},{"prompt":"Jak nazywa się pierwszy stopień gamy?","answers":["tonika"]},{"prompt":"Jaka litera oznacza powrót pierwszej części w ABA?","answers":["A"]},{"prompt":"Który głos jest niższy: bas czy sopran?","answers":["bas"]},{"prompt":"Jak nazywa się zespół śpiewaków?","answers":["chór"]},{"prompt":"Jak nazywa się średniowieczny śpiew liturgiczny?","answers":["chorał gregoriański","chorał"]},{"prompt":"Jak nazywa się muzyka z kilkoma niezależnymi głosami?","answers":["polifonia","wielogłosowość"]},{"prompt":"Czy tradycje muzyczne mogą różnić się między regionami?","answers":["tak"]},{"prompt":"Kto skomponował operę Halka?","answers":["Stanisław Moniuszko","Moniuszko"]}],"6":[{"prompt":"Do jakiej epoki należy Bach?","answers":["barok","baroku"]},{"prompt":"Który kompozytor jest klasykiem wiedeńskim: Mozart czy Chopin?","answers":["Mozart"]},{"prompt":"Do jakiej epoki należy Chopin?","answers":["romantyzm","romantyzmu"]},{"prompt":"Na jaki zespół zwykle przeznaczona jest symfonia?","answers":["orkiestrę","orkiestra"]},{"prompt":"Jak nazywa się wykonawca partii solowej?","answers":["solista"]},{"prompt":"Jak nazywa się solowy utwór śpiewany w operze?","answers":["aria"]},{"prompt":"Jak nazywa się układ ruchów tanecznych?","answers":["choreografia"]},{"prompt":"Jak nazywa się forma ABACA?","answers":["rondo"]},{"prompt":"Która grupa obejmuje skrzypce?","answers":["smyczkowa","smyczkowe"]},{"prompt":"Jak nazywa się muzyka przedstawiająca pozamuzyczny temat?","answers":["muzyka programowa","programowa"]}],"7":[{"prompt":"Czy XX wiek przyniósł nowe techniki muzyczne?","answers":["tak"]},{"prompt":"Jak nazywa się tworzenie muzyki podczas wykonania?","answers":["improwizacja"]},{"prompt":"Jaki gatunek wpłynął na rozwój jazzu i rocka?","answers":["blues"]},{"prompt":"Jak nazywa się powracający motyw związany z postacią?","answers":["motyw przewodni","leitmotiv","lejtmotyw"]},{"prompt":"Jak nazywa się elektroniczny instrument wytwarzający dźwięki?","answers":["syntezator"]},{"prompt":"Czy gatunki muzyczne mogą się mieszać?","answers":["tak"]},{"prompt":"Jak nazywa się współbrzmienie kilku dźwięków?","answers":["akord"]},{"prompt":"Co określa szybkość wykonywania muzyki?","answers":["tempo"]},{"prompt":"Czy należy szanować innych słuchaczy na koncercie?","answers":["tak"]},{"prompt":"Czy należy podawać autora wykorzystywanej muzyki?","answers":["tak"]}]},"health":{"4":[{"prompt":"Co pomaga usunąć drobnoustroje z rąk: mydło czy kreda?","answers":["mydło"]},{"prompt":"Co pomaga organizmowi regenerować się w nocy?","answers":["sen"]},{"prompt":"Czy odpoczynek jest ważny przy aktywności fizycznej?","answers":["tak"]},{"prompt":"Jaki napój pomaga uzupełniać wodę w organizmie?","answers":["woda"]},{"prompt":"Czy wszystkie emocje można omawiać z zaufaną osobą?","answers":["tak"]},{"prompt":"Czy w przyjaźni trzeba zawsze mieć takie samo zdanie?","answers":["nie"]},{"prompt":"Czy wolno powiedzieć nie, gdy coś jest niekomfortowe?","answers":["tak"]},{"prompt":"Jaki numer alarmowy działa w Polsce i UE?","answers":["112"]},{"prompt":"Czy przerwy od ekranu pomagają odpocząć?","answers":["tak"]},{"prompt":"Czy jakość powietrza ma znaczenie dla zdrowia?","answers":["tak"]}],"5":[{"prompt":"Czy sam wygląd mówi wszystko o zdrowiu?","answers":["nie"]},{"prompt":"Czy proszenie o wsparcie jest dobrym sposobem dbania o siebie?","answers":["tak"]},{"prompt":"Czy jeden produkt dostarcza wszystkich potrzebnych składników?","answers":["nie"]},{"prompt":"Czy w czasie upału potrzeba wody może wzrosnąć?","answers":["tak"]},{"prompt":"Jak nazywa się proces odzyskiwania sił?","answers":["regeneracja"]},{"prompt":"Czy można nie zgadzać się z kimś i nadal go szanować?","answers":["tak"]},{"prompt":"Czy rozmowa z zaufaną osobą może pomóc przy stresie?","answers":["tak"]},{"prompt":"Czy szczepienia są jednym ze sposobów profilaktyki?","answers":["tak"]},{"prompt":"Czy warto wysyłać swój adres nieznajomym w internecie?","answers":["nie"]},{"prompt":"Jaki numer służy do zgłaszania nagłych zagrożeń?","answers":["112"]}],"6":[{"prompt":"Czy każdy dojrzewa dokładnie w tym samym czasie?","answers":["nie"]},{"prompt":"Do kogo zwrócić się z pytaniem o niepokojący objaw zdrowotny?","answers":["lekarza","lekarz"]},{"prompt":"Co wspiera pamięć i koncentrację w nocy?","answers":["sen"]},{"prompt":"Czy organizm potrzebuje energii także podczas odpoczynku?","answers":["tak"]},{"prompt":"Jak nazywa się zdolność rozumienia perspektywy i uczuć innych?","answers":["empatia"]},{"prompt":"Czy trzeba zgadzać się na coś niebezpiecznego, by zdobyć akceptację grupy?","answers":["nie"]},{"prompt":"Czy osoba z problemem uzależnienia może otrzymać pomoc?","answers":["tak"]},{"prompt":"Czy duża liczba polubień dowodzi prawdziwości porady?","answers":["nie"]},{"prompt":"Czy czas offline jest częścią higieny cyfrowej?","answers":["tak"]},{"prompt":"Czy hałas może wpływać na zdrowie?","answers":["tak"]}],"7":[{"prompt":"Czy dobrostan dotyczy także relacji społecznych?","answers":["tak"]},{"prompt":"Czy porównanie wyglądu z rówieśnikami pozwala ocenić zdrowie?","answers":["nie"]},{"prompt":"Jak nazywa się około 24-godzinny cykl organizmu?","answers":["rytm dobowy"]},{"prompt":"Czy jedzenie jest potrzebne także w dni bez treningu?","answers":["tak"]},{"prompt":"Czy przy długotrwałym stresie warto szukać wsparcia?","answers":["tak"]},{"prompt":"Czy szacunek dla granic jest ważny w relacjach?","answers":["tak"]},{"prompt":"Czy anonimowy wpis jest równie wiarygodny jak sprawdzone źródło medyczne?","answers":["nie"]},{"prompt":"Jak nazywa się zapobieganie chorobom i wczesne wykrywanie problemów?","answers":["profilaktyka"]},{"prompt":"Czy nękanie w internecie warto zgłosić?","answers":["tak"]},{"prompt":"Czy ochrona środowiska może wspierać zdrowie społeczeństwa?","answers":["tak"]}],"8":[{"prompt":"Jak nazywa się obszar zajmujący się zdrowiem społeczności?","answers":["zdrowie publiczne"]},{"prompt":"Czy pacjent może pytać o przebieg badania?","answers":["tak"]},{"prompt":"Czy korzystanie ze wsparcia psychologicznego jest dopuszczalne i normalne?","answers":["tak"]},{"prompt":"Czy można zmienić zdanie po wyrażeniu zgody?","answers":["tak"]},{"prompt":"Czy presja i poczucie winy mogą być sygnałem manipulacji?","answers":["tak"]},{"prompt":"Czy uzależnienie jest wyłącznie kwestią silnej woli?","answers":["nie"]},{"prompt":"Czy jedna relacja w mediach społecznościowych jest dowodem skuteczności leczenia?","answers":["nie"]},{"prompt":"Czy wyciszenie zbędnych powiadomień może ograniczyć rozproszenie?","answers":["tak"]},{"prompt":"Czy zanieczyszczenia powietrza wpływają na zdrowie publiczne?","answers":["tak"]},{"prompt":"Czy plan dbania o zdrowie powinien uwzględniać odpoczynek?","answers":["tak"]}]},"it":{"1":[{"prompt":"Jak nazywa się urządzenie wykonujące polecenia programu?","answers":["komputer"]},{"prompt":"Który klawisz tworzy odstęp?","answers":["spacja"]},{"prompt":"Co przesuwamy po ekranie za pomocą myszy?","answers":["wskaźnik","kursor"]},{"prompt":"Jak nazywa się urządzenie wyświetlające obraz komputera?","answers":["monitor","ekran"]},{"prompt":"W jakim programie można tworzyć rysunek?","answers":["edytor grafiki","program graficzny"]},{"prompt":"Jaki program służy do pisania?","answers":["edytor tekstu"]},{"prompt":"Jak nazywa się zapisany dokument lub obraz w komputerze?","answers":["plik"]},{"prompt":"Gdzie można grupować pliki?","answers":["folder","w folderze"]},{"prompt":"Czy kolejność poleceń ma znaczenie?","answers":["tak"]},{"prompt":"Czy warto wysyłać hasło nieznajomemu?","answers":["nie"]}],"2":[{"prompt":"Czy klawiatura jest urządzeniem wejścia?","answers":["tak"]},{"prompt":"Jakie urządzenie drukuje dokument na papierze?","answers":["drukarka"]},{"prompt":"Który klawisz rozpoczyna nowy akapit?","answers":["Enter"]},{"prompt":"Czy edytor grafiki może tworzyć prostokąty?","answers":["tak"]},{"prompt":"Czy zapisanie pliku pomaga zachować pracę po zamknięciu programu?","answers":["tak"]},{"prompt":"Jak nazywa się miejsce grupujące pliki?","answers":["folder"]},{"prompt":"Jak nazywa się uporządkowana instrukcja rozwiązania zadania?","answers":["algorytm"]},{"prompt":"Jak nazywa się powtarzanie poleceń w programie?","answers":["pętla"]},{"prompt":"Czy warto sprawdzać źródło znalezionej informacji?","answers":["tak"]},{"prompt":"Czy hasło należy publikować w internecie?","answers":["nie"]}],"3":[{"prompt":"Co zarządza działaniem komputera i programów?","answers":["system operacyjny"]},{"prompt":"Jaki skrót często służy do zapisu?","answers":["Ctrl+S","ctrl s"]},{"prompt":"Jak nazywa się pogrubiona odmiana tekstu?","answers":["pogrubienie"]},{"prompt":"Jak nazywa się pojedynczy element obrazu rastrowego?","answers":["piksel"]},{"prompt":"Jak nazywa się pojedyncza strona prezentacji?","answers":["slajd"]},{"prompt":"Czy bloki mogą reprezentować instrukcje programu?","answers":["tak"]},{"prompt":"Jak nazywa się instrukcja zależna od spełnienia warunku?","answers":["warunkowa","instrukcja warunkowa"]},{"prompt":"Co pozwala powtórzyć instrukcję kilka razy?","answers":["pętla"]},{"prompt":"Czy każda informacja z internetu jest prawdziwa?","answers":["nie"]},{"prompt":"Czy adres domowy jest daną osobową?","answers":["tak"]}],"4":[{"prompt":"Który element wykonuje instrukcje programu?","answers":["procesor","CPU"]},{"prompt":"Czy edytor tekstu jest aplikacją?","answers":["tak"]},{"prompt":"Który format obrazu ma rozszerzenie PNG?","answers":["PNG","png"]},{"prompt":"Co pomaga podzielić tekst na logiczne części?","answers":["akapity","nagłówki"]},{"prompt":"Z czego składa się obraz rastrowy?","answers":["piksele","pikseli"]},{"prompt":"Czy warto używać czytelnego kontrastu tekstu i tła?","answers":["tak"]},{"prompt":"Co może uruchomić skrypt w Scratchu?","answers":["zdarzenie"]},{"prompt":"Jak nazywa się powtarzająca część algorytmu?","answers":["pętla"]},{"prompt":"Czy zasady szacunku obowiązują też online?","answers":["tak"]},{"prompt":"Czy należy używać tego samego hasła wszędzie?","answers":["nie"]}],"5":[{"prompt":"Jak nazywa się dodatkowa kopia ważnych danych?","answers":["kopia zapasowa","backup"]},{"prompt":"Co pozwala ujednolicić wygląd nagłówków?","answers":["style","styl"]},{"prompt":"Która grafika opisuje kształty matematycznie?","answers":["wektorowa","grafika wektorowa"]},{"prompt":"Czy trzeba uwzględniać prawa do użytych ilustracji?","answers":["tak"]},{"prompt":"Jak nazywa się przecięcie wiersza i kolumny?","answers":["komórka"]},{"prompt":"Od jakiego znaku zwykle zaczyna się formuła arkusza?","answers":["=","równości","znak równości"]},{"prompt":"Co przechowuje zmienną wartość w programie?","answers":["zmienna"]},{"prompt":"Co pozwala wykonać instrukcję tylko wtedy, gdy coś jest prawdą?","answers":["warunek","instrukcja warunkowa"]},{"prompt":"Czy internet jest siecią połączonych sieci?","answers":["tak"]},{"prompt":"Czy data publikacji pomaga ocenić aktualność informacji?","answers":["tak"]}],"6":[{"prompt":"Która pamięć służy do bieżącej pracy programów?","answers":["RAM"]},{"prompt":"W którym wierszu znajduje się komórka B7?","answers":["7"]},{"prompt":"Jaka funkcja dodaje wartości?","answers":["SUMA","SUM"]},{"prompt":"Jaki wykres używa słupków do porównań?","answers":["słupkowy","wykres słupkowy"]},{"prompt":"Jak nazywa się proces zmniejszania rozmiaru danych?","answers":["kompresja"]},{"prompt":"Jak nazywa się graficzny zapis algorytmu?","answers":["schemat blokowy"]},{"prompt":"Jak nazywa się sprawdzanie działania programu?","answers":["testowanie"]},{"prompt":"Co grupuje instrukcje, które można ponownie wywołać?","answers":["funkcja","procedura"]},{"prompt":"Co określa zasady korzystania z utworu?","answers":["licencja"]},{"prompt":"Czy dodatkowe uwierzytelnianie może zwiększyć bezpieczeństwo?","answers":["tak"]}],"7":[{"prompt":"Ile różnych cyfr ma system binarny?","answers":["2","dwie"]},{"prompt":"Jak nazywa się podstawowa jednostka informacji cyfrowej?","answers":["bit"]},{"prompt":"Jak nazywa się sprawdzanie elementów kolejno?","answers":["wyszukiwanie liniowe","przeszukiwanie liniowe"]},{"prompt":"Jaką wartość ma x po instrukcji x = 5?","answers":["5"]},{"prompt":"Jakie słowo kluczowe rozpoczyna warunek w Pythonie?","answers":["if"]},{"prompt":"Które słowo kluczowe oznacza pętlę zależną od warunku?","answers":["while"]},{"prompt":"Jaki indeks ma pierwszy element listy Pythona?","answers":["0"]},{"prompt":"Jak nazywa się wyświetlanie danych spełniających warunek?","answers":["filtrowanie"]},{"prompt":"Jaki protokół oznacza szyfrowane połączenie z witryną?","answers":["HTTPS"]},{"prompt":"Czy aplikacja powinna mieć tylko potrzebne uprawnienia?","answers":["tak"]}],"8":[{"prompt":"Co opisuje zapotrzebowanie algorytmu na zasoby w zależności od rozmiaru danych?","answers":["złożoność","złożoność obliczeniowa"]},{"prompt":"Jak nazywa się porządkowanie danych według kryterium?","answers":["sortowanie"]},{"prompt":"Jakie słowo rozpoczyna definicję funkcji w Pythonie?","answers":["def"]},{"prompt":"Jaka funkcja Pythona zwraca długość listy?","answers":["len"]},{"prompt":"Jak nazywa się wyszukiwanie i usuwanie błędów w kodzie?","answers":["debugowanie"]},{"prompt":"Jaki język znaczników opisuje strukturę strony?","answers":["HTML"]},{"prompt":"Jaki język odpowiada za styl strony WWW?","answers":["CSS"]},{"prompt":"Czy warto sprawdzić jakość danych przed analizą?","answers":["tak"]},{"prompt":"Czy odpowiedź AI może być błędna?","answers":["tak"]},{"prompt":"Jak nazywa się wyłudzanie danych przez podszywanie się?","answers":["phishing"]}]}})

const additionalQuestions={"math":{"1":[{"prompt":"Który temat opisuje poniższa informacja? Liczbę parzystą można rozdzielić na dwie równe grupy. Osiem to cztery i cztery.","answers":["Liczby parzyste"]},{"prompt":"Który temat opisuje poniższa informacja? W ciągu koło, kwadrat, koło, kwadrat następne będzie koło. Elementy powtarzają się regularnie.","answers":["Układanie wzorów"]},{"prompt":"Który temat opisuje poniższa informacja? Długość krótkich przedmiotów mierzymy linijką w centymetrach. Początek ustawiamy przy zerze.","answers":["Mierzenie długości"]},{"prompt":"Który temat opisuje poniższa informacja? Słowa nad, pod, obok i między opisują położenie przedmiotów względem siebie.","answers":["Orientacja przestrzenna"]},{"prompt":"Który temat opisuje poniższa informacja? Liczbę 9 można rozłożyć na sumę 4 i 5. Możliwe są inne pary składników.","answers":["Rozkład liczby"]}],"2":[{"prompt":"Który temat opisuje poniższa informacja? Liczba 14 jest parzysta, a 15 nieparzysta. Liczby parzyste kończą się cyfrą 0, 2, 4, 6 lub 8.","answers":["Liczby parzyste i nieparzyste"]},{"prompt":"Który temat opisuje poniższa informacja? Na osi liczby rosną w prawo. Ruch o trzy jednostki w prawo od 8 prowadzi do 11.","answers":["Oś liczbowa"]},{"prompt":"Który temat opisuje poniższa informacja? Rok ma dwanaście miesięcy. Luty ma zwykle 28 dni, a w roku przestępnym 29.","answers":["Kalendarz"]},{"prompt":"Który temat opisuje poniższa informacja? Połowa to jedna z dwóch równych części, a ćwiartka jedna z czterech. Połowa 12 wynosi 6.","answers":["Połowa i ćwiartka"]},{"prompt":"Który temat opisuje poniższa informacja? Obwód to suma długości boków. Kwadrat o boku 3 cm ma obwód 12 cm.","answers":["Obwód prostych figur"]}],"3":[{"prompt":"Który temat opisuje poniższa informacja? Zaokrąglając 47 do pełnych dziesiątek otrzymujemy 50. Liczba 42 jest bliżej 40 niż 50.","answers":["Zaokrąglanie"]},{"prompt":"Który temat opisuje poniższa informacja? Mnożąc liczbę całkowitą przez 10, otrzymujemy liczbę dziesięć razy większą. Na przykład 23 razy 10 daje 230.","answers":["Mnożenie przez dziesięć"]},{"prompt":"Który temat opisuje poniższa informacja? Litr to jednostka pojemności. Pół litra odpowiada 500 mililitrom.","answers":["Pojemność"]},{"prompt":"Który temat opisuje poniższa informacja? Obwód prostokąta o bokach 4 i 7 cm wynosi 22 cm. Dodajemy długości wszystkich boków.","answers":["Obwody figur"]},{"prompt":"Który temat opisuje poniższa informacja? W tabeli dane są uporządkowane w wierszach i kolumnach. Nagłówki mówią, czego dotyczą wartości.","answers":["Tabele danych"]}],"4":[{"prompt":"Który temat opisuje poniższa informacja? Liczba 3 jest dzielnikiem 12, ponieważ 12 dzieli się przez 3 bez reszty. Liczba 12 jest wielokrotnością 3.","answers":["Dzielniki i wielokrotności"]},{"prompt":"Który temat opisuje poniższa informacja? Mnożenie licznika i mianownika przez tę samą niezerową liczbę nie zmienia wartości ułamka. Jedna druga to dwie czwarte.","answers":["Rozszerzanie ułamków"]},{"prompt":"Który temat opisuje poniższa informacja? Różne proste równoległe na płaszczyźnie nie przecinają się. Proste prostopadłe tworzą kąt prosty.","answers":["Proste równoległe i prostopadłe"]},{"prompt":"Który temat opisuje poniższa informacja? Obwód trójkąta o bokach 3, 4 i 5 cm wynosi 12 cm. Obwód mierzymy w jednostkach długości.","answers":["Obwód wielokąta"]},{"prompt":"Który temat opisuje poniższa informacja? Przy jednakowych mianownikach większy jest ułamek o większym liczniku. Trzy piąte są większe niż dwie piąte.","answers":["Porównywanie ułamków"]}],"5":[{"prompt":"Który temat opisuje poniższa informacja? Największy wspólny dzielnik liczb 12 i 18 wynosi 6. Jest największą liczbą dzielącą obie bez reszty.","answers":["Największy wspólny dzielnik"]},{"prompt":"Który temat opisuje poniższa informacja? Najmniejsza dodatnia wspólna wielokrotność 4 i 6 wynosi 12. Pomaga sprowadzać ułamki do wspólnego mianownika.","answers":["Najmniejsza wspólna wielokrotność"]},{"prompt":"Który temat opisuje poniższa informacja? Czworokąt ma sumę kątów wewnętrznych równą 360 stopni. Można go podzielić przekątną na dwa trójkąty.","answers":["Kąty w wielokątach"]},{"prompt":"Który temat opisuje poniższa informacja? Jeden metr kwadratowy zawiera 10000 centymetrów kwadratowych. Przelicznik pola różni się od przelicznika długości.","answers":["Jednostki pola"]},{"prompt":"Który temat opisuje poniższa informacja? Średnia liczb 4, 6 i 8 wynosi 6. Sumę liczb dzielimy przez liczbę składników.","answers":["Średnia arytmetyczna"]}],"6":[{"prompt":"Który temat opisuje poniższa informacja? Równanie x + 7 = 15 ma rozwiązanie x = 8. Odejmujemy 7 od obu stron.","answers":["Rozwiązywanie prostych równań"]},{"prompt":"Który temat opisuje poniższa informacja? Przy stałej prędkości drogę obliczamy mnożąc prędkość przez czas. Prędkość 12 km/h przez 2 godziny daje 24 km.","answers":["Prędkość droga czas"]},{"prompt":"Który temat opisuje poniższa informacja? Obniżka o 20 procent ceny 100 zł oznacza cenę 80 zł. Najpierw obliczamy wartość obniżki.","answers":["Procentowe obniżki"]},{"prompt":"Który temat opisuje poniższa informacja? Koło ma wnętrze, a okrąg jest jego brzegiem. Promień łączy środek z punktem okręgu.","answers":["Koło i jego brzeg"]},{"prompt":"Który temat opisuje poniższa informacja? Siatka sześcianu składa się z sześciu kwadratów. Po odpowiednim złożeniu powstaje bryła.","answers":["Siatki brył"]}],"7":[{"prompt":"Który temat opisuje poniższa informacja? Każda niezerowa liczba podniesiona do potęgi zerowej daje 1. Na przykład 5 do potęgi zero to 1.","answers":["Potęgi o wykładniku zero"]},{"prompt":"Który temat opisuje poniższa informacja? Pierwiastek sześcienny z 27 wynosi 3, ponieważ 3 razy 3 razy 3 daje 27.","answers":["Pierwiastki sześcienne"]},{"prompt":"Który temat opisuje poniższa informacja? Ze wzoru s = v razy t dla niezerowego czasu otrzymujemy v = s podzielone przez t. Dzielimy obie strony równania.","answers":["Przekształcanie wzorów"]},{"prompt":"Który temat opisuje poniższa informacja? Dwa wzrosty o 10 procent nie dają łącznie 20 procent. Wartość 100 rośnie kolejno do 110 i 121.","answers":["Procent składany"]},{"prompt":"Który temat opisuje poniższa informacja? Przekątne prostokąta są równej długości i przecinają się w połowie. Kwadrat ma dodatkowo przekątne prostopadłe.","answers":["Przekątne czworokątów"]}],"8":[{"prompt":"Który temat opisuje poniższa informacja? Dwie koszulki i trzy pary spodni dają sześć możliwych zestawów. Liczbę wyborów mnożymy.","answers":["Kombinatoryka"]},{"prompt":"Który temat opisuje poniższa informacja? Mediana jest środkową wartością uporządkowanego zestawu o nieparzystej liczbie elementów. Rozstęp to różnica maksimum i minimum.","answers":["Mediana i rozstęp"]},{"prompt":"Który temat opisuje poniższa informacja? Figury podobne mają odpowiadające sobie kąty równe, a długości boków proporcjonalne. Skala 2 podwaja długości.","answers":["Podobieństwo figur"]},{"prompt":"Który temat opisuje poniższa informacja? Długość okręgu wynosi dwa razy pi razy promień. Pole koła to pi razy kwadrat promienia.","answers":["Koło i okrąg"]},{"prompt":"Który temat opisuje poniższa informacja? Nierówność x większe od 3 spełniają 4 i 5. Mnożenie obu stron przez liczbę ujemną odwraca znak nierówności.","answers":["Nierówności"]}]},"pol":{"1":[{"prompt":"Który temat opisuje poniższa informacja? W słowie kot litery k i t oznaczają spółgłoski. Litera o oznacza samogłoskę.","answers":["Spółgłoski"]},{"prompt":"Który temat opisuje poniższa informacja? Imiona osób zapisujemy wielką literą. Przykładem jest imię Zosia.","answers":["Wielka litera w imionach"]},{"prompt":"Który temat opisuje poniższa informacja? Kropka kończy zwykłe zdanie oznajmujące. Znak zapytania kończy pytanie.","answers":["Znaki kończące zdania"]},{"prompt":"Który temat opisuje poniższa informacja? Duży i mały mają przeciwne znaczenia. Podobnie ciepły i zimny.","answers":["Wyrazy o przeciwnym znaczeniu"]},{"prompt":"Który temat opisuje poniższa informacja? W opowieści wydarzenia można ułożyć od początku do końca. Słowa najpierw i potem pomagają zachować kolejność.","answers":["Kolejność zdarzeń"]}],"2":[{"prompt":"Który temat opisuje poniższa informacja? Kot oznacza jednego kota, a koty więcej niż jednego. Rzeczowniki mogą zmieniać liczbę.","answers":["Liczba pojedyncza i mnoga"]},{"prompt":"Który temat opisuje poniższa informacja? Nazwy miast, na przykład Kraków, zapisujemy wielką literą. Nazwy pospolite zwykle małą.","answers":["Wielka litera w nazwach"]},{"prompt":"Który temat opisuje poniższa informacja? Wesoły i radosny mają podobne znaczenie. Pomagają unikać powtórzeń w tekście.","answers":["Wyrazy bliskoznaczne"]},{"prompt":"Który temat opisuje poniższa informacja? Zdanie rozkazujące może wyrażać prośbę lub polecenie. Przykład to Zamknij drzwi.","answers":["Zdania rozkazujące"]},{"prompt":"Który temat opisuje poniższa informacja? Zaproszenie informuje kto zaprasza, na co, kiedy i gdzie. Powinno być zrozumiałe dla odbiorcy.","answers":["Zaproszenie"]}],"3":[{"prompt":"Który temat opisuje poniższa informacja? Rzeczownik stół ma rodzaj męski, książka żeński, a okno nijaki. Rodzaj wpływa na formę przymiotnika.","answers":["Rodzaje rzeczownika"]},{"prompt":"Który temat opisuje poniższa informacja? Wyrazy mały, mniejszy i najmniejszy pokazują trzy stopnie cechy. Nie każdy przymiotnik można stopniować.","answers":["Stopniowanie przymiotników"]},{"prompt":"Który temat opisuje poniższa informacja? Przecinki oddzielają kolejne elementy wyliczenia. Przykład to jabłka, gruszki i śliwki.","answers":["Przecinek w wyliczeniu"]},{"prompt":"Który temat opisuje poniższa informacja? Opis postaci może zawierać informacje o wyglądzie, zachowaniu i zainteresowaniach. Szczegóły pomagają ją sobie wyobrazić.","answers":["Opis postaci"]},{"prompt":"Który temat opisuje poniższa informacja? Słownik ortograficzny pomaga sprawdzić poprawną pisownię. Wyrazy są zwykle ułożone alfabetycznie.","answers":["Słownik ortograficzny"]}],"4":[{"prompt":"Który temat opisuje poniższa informacja? Zaimek może zastąpić rzeczownik, na przykład on zamiast Piotr. Pozwala unikać powtórzeń.","answers":["Zaimek"]},{"prompt":"Który temat opisuje poniższa informacja? Liczebnik odpowiada na pytania ile lub który z kolei. Pięć i piąty są liczebnikami.","answers":["Liczebnik"]},{"prompt":"Który temat opisuje poniższa informacja? Podmiot wskazuje, o kim lub o czym mowa w zdaniu. W zdaniu Kot śpi podmiotem jest kot.","answers":["Podmiot"]},{"prompt":"Który temat opisuje poniższa informacja? Orzeczenie informuje o czynności lub stanie. W zdaniu Ola czyta orzeczeniem jest czyta.","answers":["Orzeczenie"]},{"prompt":"Który temat opisuje poniższa informacja? Narrator opowiada wydarzenia utworu. Może być bohaterem albo obserwatorem historii.","answers":["Narrator"]}],"5":[{"prompt":"Który temat opisuje poniższa informacja? Przyimek łączy się z innymi wyrazami, tworząc wyrażenie przyimkowe. Przykłady to pod stołem i do szkoły.","answers":["Przyimek"]},{"prompt":"Który temat opisuje poniższa informacja? Okolicznik może określać miejsce, czas lub sposób czynności. W zdaniu Idę jutro wyraz jutro określa czas.","answers":["Okolicznik"]},{"prompt":"Który temat opisuje poniższa informacja? Epitet określa cechę przedmiotu lub postaci w tekście. Przykład to złote słońce.","answers":["Epitet"]},{"prompt":"Który temat opisuje poniższa informacja? Bajka często jest krótkim utworem zawierającym morał. Bohaterami mogą być zwierzęta przedstawiające ludzkie cechy.","answers":["Bajka literacka"]},{"prompt":"Który temat opisuje poniższa informacja? Pamiętnik opisuje wydarzenia z perspektywy autora. Może zawierać jego wspomnienia i refleksje.","answers":["Pamiętnik"]}],"6":[{"prompt":"Który temat opisuje poniższa informacja? Przedrostek występuje przed podstawą słowotwórczą, a przyrostek po niej. Pomagają tworzyć nowe wyrazy.","answers":["Przedrostek i przyrostek"]},{"prompt":"Który temat opisuje poniższa informacja? Ja, ty, on i my wskazują osoby. Ich formy zmieniają się zależnie od przypadku.","answers":["Zaimki osobowe"]},{"prompt":"Który temat opisuje poniższa informacja? W niektórych zdaniach nie wskazuje się podmiotu. Przykładem jest Ściemnia się.","answers":["Zdanie bezpodmiotowe"]},{"prompt":"Który temat opisuje poniższa informacja? Hiperbola to celowe wyolbrzymienie. Wyrażenie czekałem wieki może podkreślać długie oczekiwanie.","answers":["Hiperbola"]},{"prompt":"Który temat opisuje poniższa informacja? Notatka syntetyczna zbiera główne informacje z kilku fragmentów. Pomija szczegóły niepotrzebne do celu.","answers":["Notatka syntetyczna"]}],"7":[{"prompt":"Który temat opisuje poniższa informacja? Mowa niezależna przytacza wypowiedź, a zależna przekazuje jej treść własnymi słowami. Zmienia się konstrukcja zdania.","answers":["Mowa zależna i niezależna"]},{"prompt":"Który temat opisuje poniższa informacja? Skrótowiec powstaje z elementów dłuższej nazwy. ONZ jest skrótowcem od Organizacja Narodów Zjednoczonych.","answers":["Skrótowce"]},{"prompt":"Który temat opisuje poniższa informacja? Neologizm to nowy wyraz lub nowe znaczenie istniejącego wyrazu. Może odpowiadać na potrzeby zmieniającego się języka.","answers":["Neologizmy"]},{"prompt":"Który temat opisuje poniższa informacja? Ironia polega na rozbieżności między dosłowną wypowiedzią a zamierzonym sensem. Kontekst pomaga ją rozpoznać.","answers":["Ironia"]},{"prompt":"Który temat opisuje poniższa informacja? Recenzja przedstawia ocenę dzieła wraz z uzasadnieniem. Powinna odróżniać opis od opinii.","answers":["Recenzja"]}],"8":[{"prompt":"Który temat opisuje poniższa informacja? Styl wypowiedzi dobieramy do sytuacji i odbiorcy. Inaczej brzmi tekst urzędowy, a inaczej rozmowa koleżeńska.","answers":["Styl językowy"]},{"prompt":"Który temat opisuje poniższa informacja? Perswazja ma skłaniać odbiorcę do określonego stanowiska. Warto oceniać argumenty i odróżniać je od emocjonalnych chwytów.","answers":["Środki perswazji"]},{"prompt":"Który temat opisuje poniższa informacja? Parafraza przekazuje sens tekstu innymi słowami. Nie powinna zmieniać znaczenia pierwowzoru.","answers":["Parafraza"]},{"prompt":"Który temat opisuje poniższa informacja? Utwory mogą nawiązywać do innych tekstów i motywów kultury. Rozpoznanie nawiązania pomaga interpretować dzieło.","answers":["Związki międzytekstowe"]},{"prompt":"Który temat opisuje poniższa informacja? Redakcja obejmuje sprawdzenie spójności, poprawności i jasności wypowiedzi. Warto przeczytać tekst ponownie.","answers":["Redagowanie tekstu"]}]},"nature":{"1":[{"prompt":"Który temat opisuje poniższa informacja? Rośliny dostarczają różnorodnych produktów, takich jak jabłka i marchew. Jemy między innymi owoce, korzenie i liście.","answers":["Owoce i warzywa"]},{"prompt":"Który temat opisuje poniższa informacja? Krowy, owce i kury są przykładami zwierząt gospodarskich. Potrzebują odpowiedniej opieki i warunków.","answers":["Zwierzęta gospodarskie"]},{"prompt":"Który temat opisuje poniższa informacja? Obrót Ziemi sprawia, że następuje dzień i noc. W dzień widzimy światło Słońca.","answers":["Dzień i noc"]},{"prompt":"Który temat opisuje poniższa informacja? Ptaki, wiatr i deszcz tworzą różne dźwięki. Możemy rozpoznawać je przez uważne słuchanie.","answers":["Odgłosy przyrody"]},{"prompt":"Który temat opisuje poniższa informacja? Rośliny potrzebują odpowiedniej ilości wody, światła i przestrzeni. Różne gatunki mają różne potrzeby.","answers":["Opieka nad roślinami"]}],"2":[{"prompt":"Który temat opisuje poniższa informacja? Owady mają trzy pary odnóży. Motyl i pszczoła należą do owadów.","answers":["Owady"]},{"prompt":"Który temat opisuje poniższa informacja? Gleba zawiera składniki mineralne, wodę, powietrze i materię organiczną. Jest środowiskiem życia wielu organizmów.","answers":["Gleba"]},{"prompt":"Który temat opisuje poniższa informacja? Niektóre zwierzęta gromadzą zapasy, inne migrują lub ograniczają aktywność. Takie strategie pomagają przetrwać zimę.","answers":["Zwierzęta zimą"]},{"prompt":"Który temat opisuje poniższa informacja? Chmury składają się z drobnych kropelek wody lub kryształków lodu. Ich wygląd zmienia się wraz z pogodą.","answers":["Obserwacja chmur"]},{"prompt":"Który temat opisuje poniższa informacja? Wyłączanie niepotrzebnego światła ogranicza zużycie energii. Warto korzystać ze światła dziennego.","answers":["Oszczędzanie energii"]}],"3":[{"prompt":"Który temat opisuje poniższa informacja? Łańcuch pokarmowy pokazuje, kto jest pokarmem dla kogo. Przykładem jest trawa, konik polny i ptak.","answers":["Łańcuch pokarmowy"]},{"prompt":"Który temat opisuje poniższa informacja? Ssaki karmią młode mlekiem, a ptaki mają pióra. Obie grupy obejmują wiele gatunków.","answers":["Ssaki i ptaki"]},{"prompt":"Który temat opisuje poniższa informacja? Magnes może przyciągać niektóre metale, na przykład żelazo. Nie każdy metal jest przyciągany przez magnes.","answers":["Magnesy"]},{"prompt":"Który temat opisuje poniższa informacja? Cień powstaje, gdy przedmiot zasłania drogę światła. Jego długość zależy między innymi od położenia źródła światła.","answers":["Cienie"]},{"prompt":"Który temat opisuje poniższa informacja? Rzeki, jeziora i stawy są przykładami wód powierzchniowych. Są ważnymi siedliskami organizmów.","answers":["Wody powierzchniowe"]}],"4":[{"prompt":"Który temat opisuje poniższa informacja? Skała może składać się z jednego lub wielu minerałów. Granit zawiera między innymi kwarc i skalenie.","answers":["Skały i minerały"]},{"prompt":"Który temat opisuje poniższa informacja? Termometr mierzy temperaturę, a deszczomierz ilość opadu. Jednostki pozwalają porównywać pomiary.","answers":["Przyrządy pomiarowe"]},{"prompt":"Który temat opisuje poniższa informacja? Wzgórza, doliny i równiny to różne formy ukształtowania powierzchni. Mapa może przedstawiać ich wysokość.","answers":["Formy terenu"]},{"prompt":"Który temat opisuje poniższa informacja? Martwe szczątki organizmów są rozkładane przez grzyby i drobnoustroje. Składniki wracają do środowiska.","answers":["Obieg substancji w przyrodzie"]},{"prompt":"Który temat opisuje poniższa informacja? Park narodowy chroni cenne obszary przyrodnicze. Odwiedzający przestrzegają zasad ochrony roślin i zwierząt.","answers":["Parki narodowe"]}]},"chem":{"7":[{"prompt":"Który temat opisuje poniższa informacja? Pierwiastek składa się z atomów o tej samej liczbie protonów. Związek chemiczny zawiera atomy różnych pierwiastków połączone chemicznie.","answers":["Pierwiastki i związki"]},{"prompt":"Który temat opisuje poniższa informacja? Izotopy danego pierwiastka mają taką samą liczbę protonów, lecz różną liczbę neutronów. Różnią się masą atomową.","answers":["Izotopy"]},{"prompt":"Który temat opisuje poniższa informacja? Rozpuszczalność określa ilość substancji, która może rozpuścić się w określonych warunkach. Zależy między innymi od temperatury.","answers":["Rozpuszczalność"]},{"prompt":"Który temat opisuje poniższa informacja? Stężenie procentowe masowe to masa substancji podzielona przez masę roztworu i pomnożona przez sto procent.","answers":["Stężenie procentowe"]},{"prompt":"Który temat opisuje poniższa informacja? W równaniu reakcji liczba atomów każdego pierwiastka jest taka sama po obu stronach. Współczynniki służą do bilansowania.","answers":["Równania reakcji"]}],"8":[{"prompt":"Który temat opisuje poniższa informacja? Związki w szeregu homologicznym mają podobną budowę i różnią się kolejnymi grupami CH₂. Ich właściwości zmieniają się stopniowo.","answers":["Szereg homologiczny"]},{"prompt":"Który temat opisuje poniższa informacja? Alkany mają wyłącznie pojedyncze wiązania między atomami węgla. Alkeny zawierają co najmniej jedno wiązanie podwójne.","answers":["Nasycenie węglowodorów"]},{"prompt":"Który temat opisuje poniższa informacja? Polimery są zbudowane z wielu powtarzających się jednostek. Występują w przyrodzie i materiałach wytwarzanych przez człowieka.","answers":["Polimery"]},{"prompt":"Który temat opisuje poniższa informacja? Aminokwasy zawierają grupę aminową i karboksylową. Są składnikami budulcowymi białek.","answers":["Budowa aminokwasów"]},{"prompt":"Który temat opisuje poniższa informacja? Emulsja jest układem dwóch cieczy, które zwykle się nie mieszają. Jedna jest rozproszona w drugiej w postaci kropelek.","answers":["Emulsje"]}]},"phys":{"7":[{"prompt":"Który temat opisuje poniższa informacja? Każdy pomiar ma ograniczoną dokładność. Wynik zapisujemy z jednostką i uwzględniamy możliwości przyrządu.","answers":["Niepewność pomiaru"]},{"prompt":"Który temat opisuje poniższa informacja? Bezwładność oznacza tendencję ciała do zachowania stanu ruchu. Większa masa wiąże się z większą bezwładnością.","answers":["Bezwładność"]},{"prompt":"Który temat opisuje poniższa informacja? Tarcie przeciwdziała względnemu ruchowi stykających się powierzchni. Może pomagać podczas chodzenia.","answers":["Tarcie"]},{"prompt":"Który temat opisuje poniższa informacja? Zmiana ciśnienia w zamkniętym płynie jest przekazywana we wszystkich kierunkach. Wyjaśnia działanie urządzeń hydraulicznych.","answers":["Prawo Pascala"]},{"prompt":"Który temat opisuje poniższa informacja? Energia kinetyczna zależy od ruchu, a potencjalna od położenia lub konfiguracji układu. Energia może zmieniać postać.","answers":["Energia kinetyczna i potencjalna"]}],"8":[{"prompt":"Który temat opisuje poniższa informacja? W obwodzie szeregowym elementy leżą na jednej drodze przepływu prądu. Przez wszystkie płynie to samo natężenie.","answers":["Obwód szeregowy"]},{"prompt":"Który temat opisuje poniższa informacja? W obwodzie równoległym gałęzie mają to samo napięcie. Natężenie całkowite jest sumą natężeń gałęzi.","answers":["Obwód równoległy"]},{"prompt":"Który temat opisuje poniższa informacja? Częstotliwość to liczba pełnych drgań w jednostce czasu. Jej jednostką jest herc.","answers":["Częstotliwość"]},{"prompt":"Który temat opisuje poniższa informacja? Światło widzialne obejmuje różne długości fal. Pryzmat może rozdzielać światło białe na barwy.","answers":["Widmo światła"]},{"prompt":"Który temat opisuje poniższa informacja? Zwierciadło płaskie tworzy obraz pozorny tej samej wielkości co przedmiot. Obraz znajduje się w tej samej odległości za zwierciadłem.","answers":["Zwierciadła"]}]},"en":{"1":[{"prompt":"Który temat opisuje poniższa informacja? Dog means pies, and fish means ryba. The sentence I have a dog describes a pet.","answers":["Pets"]},{"prompt":"Który temat opisuje poniższa informacja? Four, five and six mean cztery, pięć and sześć. Seven, eight, nine and ten complete the group.","answers":["Numbers 4–10"]},{"prompt":"Który temat opisuje poniższa informacja? Happy means wesoły and sad means smutny. I am happy describes a feeling.","answers":["Feelings"]},{"prompt":"Który temat opisuje poniższa informacja? A book is książka and a bag is torba. These words name things used at school.","answers":["Classroom objects"]},{"prompt":"Który temat opisuje poniższa informacja? What is it means co to jest. You can answer It is a cat.","answers":["Simple questions"]}],"2":[{"prompt":"Który temat opisuje poniższa informacja? Spring means wiosna and winter means zima. January is the first month of the year.","answers":["Months and seasons"]},{"prompt":"Który temat opisuje poniższa informacja? Bedroom means sypialnia and bathroom means łazienka. A room is part of a home.","answers":["Rooms"]},{"prompt":"Który temat opisuje poniższa informacja? Carrot means marchewka and pear means gruszka. I like pears expresses a preference.","answers":["Fruit and vegetables"]},{"prompt":"Który temat opisuje poniższa informacja? Run means biegać, jump means skakać and read means czytać. Verbs describe actions.","answers":["Action verbs"]},{"prompt":"Który temat opisuje poniższa informacja? Can you swim asks whether someone can swim. Yes, I can is a short affirmative answer.","answers":["Questions with can"]}],"3":[{"prompt":"Który temat opisuje poniższa informacja? Small means mały and tall means wysoki. Adjectives describe people and things.","answers":["Adjectives"]},{"prompt":"Który temat opisuje poniższa informacja? Next to means obok and behind means za. Prepositions help describe location.","answers":["Prepositions"]},{"prompt":"Który temat opisuje poniższa informacja? How much is it asks about price. A customer buys things in a shop.","answers":["At the shop"]},{"prompt":"Który temat opisuje poniższa informacja? In the morning means rano and at night means w nocy. These phrases describe time.","answers":["Daily time expressions"]},{"prompt":"Który temat opisuje poniższa informacja? Many English plural nouns end in s, such as books. Some are irregular, such as children.","answers":["Plural nouns"]}],"4":[{"prompt":"Który temat opisuje poniższa informacja? Me, him and her can be objects of a verb. She helps me uses me as the object.","answers":["Object pronouns"]},{"prompt":"Który temat opisuje poniższa informacja? Always means zawsze and sometimes means czasami. They describe how often something happens.","answers":["Adverbs of frequency"]},{"prompt":"Który temat opisuje poniższa informacja? An imperative gives an instruction or request. Please open the book is a polite example.","answers":["Imperatives"]},{"prompt":"Który temat opisuje poniższa informacja? My, your and their express possession. My book means moja książka.","answers":["Possessive adjectives"]},{"prompt":"Który temat opisuje poniższa informacja? Kind means życzliwy and friendly means przyjazny. These adjectives describe behaviour or personality.","answers":["Descriptions of people"]}],"5":[{"prompt":"Który temat opisuje poniższa informacja? Regular past forms often end in ed. The past form of play is played.","answers":["Past simple regular verbs"]},{"prompt":"Który temat opisuje poniższa informacja? Did not is followed by the base form of a verb. I did not go means nie poszedłem lub nie poszłam.","answers":["Past simple negatives"]},{"prompt":"Który temat opisuje poniższa informacja? Many is used with plural countable nouns. Much is used with uncountable nouns in suitable contexts.","answers":["Much and many"]},{"prompt":"Który temat opisuje poniższa informacja? Opposite means naprzeciwko and between means pomiędzy. They help describe locations.","answers":["Directions in town"]},{"prompt":"Który temat opisuje poniższa informacja? Let's go to the park is a suggestion. The expression let's is followed by the base form of the verb.","answers":["Making suggestions"]}],"6":[{"prompt":"Który temat opisuje poniższa informacja? For describes a duration in I have lived here for two years. Since describes a starting point.","answers":["Present perfect with for"]},{"prompt":"Który temat opisuje poniższa informacja? The forms of take are take, took and taken. Irregular verbs do not follow the regular ed pattern.","answers":["Irregular verbs"]},{"prompt":"Który temat opisuje poniższa informacja? Carefully means ostrożnie and slowly means powoli. They describe how an action is performed.","answers":["Adverbs of manner"]},{"prompt":"Który temat opisuje poniższa informacja? More interesting is the comparative form of interesting. Than introduces the second part of a comparison.","answers":["Comparing places"]},{"prompt":"Który temat opisuje poniższa informacja? Would you like to come is a polite invitation. You can accept or decline with a courteous response.","answers":["Invitations"]}],"7":[{"prompt":"Który temat opisuje poniższa informacja? A question tag is a short question added to a statement. You are ready, aren't you is an example.","answers":["Question tags"]},{"prompt":"Który temat opisuje poniższa informacja? Which often refers to things, while who refers to people. Relative clauses add information.","answers":["Relative pronouns"]},{"prompt":"Który temat opisuje poniższa informacja? After enjoy we normally use the ing form. The expression enjoy reading is an example.","answers":["Gerunds and infinitives"]},{"prompt":"Który temat opisuje poniższa informacja? Past perfect uses had and a past participle. It can describe an event before another past event.","answers":["Past perfect introduction"]},{"prompt":"Który temat opisuje poniższa informacja? However introduces contrast, and therefore introduces a result. Linking words make a text easier to follow.","answers":["Linking ideas"]}],"8":[{"prompt":"Który temat opisuje poniższa informacja? Past simple commonly refers to a finished past time. Present perfect can connect a past event with the present.","answers":["Present perfect versus past simple"]},{"prompt":"Który temat opisuje poniższa informacja? Must can express a strong deduction, while might expresses possibility. Context determines the meaning.","answers":["Modal deduction"]},{"prompt":"Który temat opisuje poniższa informacja? Reported questions usually use statement word order. She asked where I lived is an example.","answers":["Reported questions"]},{"prompt":"Który temat opisuje poniższa informacja? A formal email uses clear, polite language and an appropriate greeting. The message should have a clear purpose.","answers":["Formal email"]},{"prompt":"Który temat opisuje poniższa informacja? An inference is a conclusion based on clues in a text. It should be supported by evidence.","answers":["Reading inference"]}]},"de":{"7":[{"prompt":"Który temat opisuje poniższa informacja? Montag bedeutet poniedziałek und Freitag bedeutet piątek. Die Wochentage schreibt man groß.","answers":["Wochentage"]},{"prompt":"Który temat opisuje poniższa informacja? Der Plural von das Buch ist die Bücher. Deutsche Substantive haben unterschiedliche Pluralformen.","answers":["Pluralformen"]},{"prompt":"Który temat opisuje poniższa informacja? Wer bedeutet kto und wo bedeutet gdzie. Fragewörter helfen Informationen zu erfragen.","answers":["Fragewörter"]},{"prompt":"Który temat opisuje poniższa informacja? Ich lerne und du lernst sind Formen von lernen. Die Endung ändert sich mit der Person.","answers":["Regelmäßige Verben"]},{"prompt":"Który temat opisuje poniższa informacja? Mein bedeutet mój und dein bedeutet twój. Die Form richtet sich auch nach dem Nomen.","answers":["Possessivartikel"]}],"8":[{"prompt":"Który temat opisuje poniższa informacja? Bei aufstehen steht die Vorsilbe im Hauptsatz oft am Ende. Ich stehe früh auf ist ein Beispiel.","answers":["Trennbare Verben"]},{"prompt":"Który temat opisuje poniższa informacja? In und auf können je nach Bedeutung mit Dativ oder Akkusativ stehen. Eine Ortsangabe beantwortet oft wo.","answers":["Wechselpräpositionen"]},{"prompt":"Który temat opisuje poniższa informacja? Ich war ist die Vergangenheitsform von ich bin. Wir waren ist die entsprechende Pluralform.","answers":["Vergangenheit von sein"]},{"prompt":"Który temat opisuje poniższa informacja? Größer ist die Steigerungsform von groß. Als verbindet häufig zwei verglichene Dinge.","answers":["Vergleiche"]},{"prompt":"Który temat opisuje poniższa informacja? Weil bedeutet ponieważ. Im Nebensatz mit weil steht das finite Verb normalerweise am Ende.","answers":["Nebensätze mit weil"]}]},"bio":{"5":[{"prompt":"Który temat opisuje poniższa informacja? Komórki mogą tworzyć tkanki, a tkanki narządy. Organizmy jednokomórkowe wykonują czynności życiowe w jednej komórce.","answers":["Organizacja życia"]},{"prompt":"Który temat opisuje poniższa informacja? Klasyfikacja porządkuje organizmy według wspólnych cech i pokrewieństwa. Gatunek jest podstawową jednostką klasyfikacji.","answers":["Klasyfikacja organizmów"]},{"prompt":"Który temat opisuje poniższa informacja? Chloroplasty występują w komórkach roślin i niektórych protistów. Zawierają chlorofil i uczestniczą w fotosyntezie.","answers":["Chloroplasty"]},{"prompt":"Który temat opisuje poniższa informacja? Mchy i paprocie rozmnażają się między innymi przez zarodniki. Ich cykle życiowe różnią się od roślin nasiennych.","answers":["Rośliny zarodnikowe"]},{"prompt":"Który temat opisuje poniższa informacja? Kwiat uczestniczy w rozmnażaniu roślin okrytonasiennych. Po zapłodnieniu z zalążni może rozwinąć się owoc.","answers":["Kwiat i owoc"]}],"6":[{"prompt":"Który temat opisuje poniższa informacja? Gąbki są zwierzętami wodnymi filtrującymi drobne cząstki z wody. Mają prostą organizację ciała.","answers":["Gąbki"]},{"prompt":"Który temat opisuje poniższa informacja? Owady mają sześć odnóży krocznych, a pajęczaki osiem. Obie grupy należą do stawonogów.","answers":["Owady i pajęczaki"]},{"prompt":"Który temat opisuje poniższa informacja? Skorupiaki obejmują między innymi kraby i raki. Wiele gatunków żyje w środowisku wodnym.","answers":["Skorupiaki"]},{"prompt":"Który temat opisuje poniższa informacja? Pióra i skrzydła pomagają wielu ptakom latać. Nie wszystkie gatunki ptaków potrafią latać.","answers":["Przystosowania ptaków"]},{"prompt":"Który temat opisuje poniższa informacja? Ssaki żyją w różnych środowiskach i mają różne przystosowania. Wieloryby oddychają powietrzem za pomocą płuc.","answers":["Przystosowania ssaków"]}],"7":[{"prompt":"Który temat opisuje poniższa informacja? Krew zawiera osocze, krwinki czerwone, krwinki białe oraz płytki krwi. Każdy składnik pełni określone funkcje.","answers":["Krew i jej składniki"]},{"prompt":"Który temat opisuje poniższa informacja? Układ odpornościowy rozpoznaje i reaguje na zagrożenia biologiczne. Szczepienia pomagają przygotować odpowiedź odpornościową.","answers":["Odporność"]},{"prompt":"Który temat opisuje poniższa informacja? Trawienie rozkłada składniki pokarmowe na mniejsze cząsteczki. Enzymy wspomagają wiele etapów procesu.","answers":["Trawienie"]},{"prompt":"Który temat opisuje poniższa informacja? Odruch jest szybką odpowiedzią organizmu na bodziec. Niektóre odruchy zachodzą bez świadomej decyzji.","answers":["Odruchy"]},{"prompt":"Który temat opisuje poniższa informacja? Ucho odbiera drgania i przekazuje informacje do układu nerwowego. Ucho wewnętrzne uczestniczy także w utrzymywaniu równowagi.","answers":["Narząd słuchu"]}],"8":[{"prompt":"Który temat opisuje poniższa informacja? Mitoza pozwala rozdzielić materiał genetyczny do dwóch jąder potomnych. Jest ważna dla wzrostu i odnowy tkanek.","answers":["Mitoza"]},{"prompt":"Który temat opisuje poniższa informacja? Mejoza prowadzi do zmniejszenia liczby chromosomów o połowę. Uczestniczy w powstawaniu komórek rozrodczych.","answers":["Mejoza"]},{"prompt":"Który temat opisuje poniższa informacja? Mutacje są zmianami materiału genetycznego. Ich skutki mogą być różne i zależą od rodzaju zmiany.","answers":["Mutacje"]},{"prompt":"Który temat opisuje poniższa informacja? Sukcesja to zmiany składu zbiorowisk organizmów zachodzące w czasie. Przebieg zależy od warunków środowiska.","answers":["Sukcesja ekologiczna"]},{"prompt":"Który temat opisuje poniższa informacja? Ochrona gatunków obejmuje zachowanie siedlisk i ograniczanie zagrożeń. Wspiera utrzymanie różnorodności biologicznej.","answers":["Ochrona gatunków"]}]},"hist":{"4":[{"prompt":"Który temat opisuje poniższa informacja? Mapy historyczne pokazują granice i miejsca z przeszłości. Porównując mapy, można zauważyć zmiany terytoriów.","answers":["Dawne i współczesne mapy"]},{"prompt":"Który temat opisuje poniższa informacja? Bitwa pod Grunwaldem odbyła się w 1410 roku. Była ważnym wydarzeniem w historii Polski i Litwy.","answers":["Grunwald"]},{"prompt":"Który temat opisuje poniższa informacja? Badaczka otrzymała Nagrody Nobla w fizyce i chemii. Jej prace dotyczyły między innymi promieniotwórczości.","answers":["Maria Skłodowska-Curie"]},{"prompt":"Który temat opisuje poniższa informacja? Piłsudski odegrał ważną rolę w odzyskaniu niepodległości Polski. Wydarzenia 1918 roku upamiętniamy w listopadzie.","answers":["Józef Piłsudski"]},{"prompt":"Który temat opisuje poniższa informacja? Solidarność powstała w 1980 roku. Jej działalność przyczyniła się do przemian demokratycznych w Polsce.","answers":["Solidarność i pamięć"]}],"5":[{"prompt":"Który temat opisuje poniższa informacja? Fenicjanie rozwinęli alfabet oparty na znakach oznaczających głównie spółgłoski. Wpłynął na późniejsze alfabety.","answers":["Fenickie pismo"]},{"prompt":"Który temat opisuje poniższa informacja? Igrzyska w Olimpii były ważnym wydarzeniem religijnym i sportowym Greków. Współczesne igrzyska nawiązują do tej tradycji.","answers":["Igrzyska starożytne"]},{"prompt":"Który temat opisuje poniższa informacja? Republika rzymska miała urzędy i senat. Jej ustrój zmieniał się wraz z rozwojem państwa.","answers":["Republika rzymska"]},{"prompt":"Który temat opisuje poniższa informacja? Karol Wielki został koronowany na cesarza w 800 roku. Jego państwo wpłynęło na historię Europy Zachodniej.","answers":["Państwo Franków"]},{"prompt":"Który temat opisuje poniższa informacja? Miasta rozwijały handel i rzemiosło. Cechy skupiały rzemieślników wykonujących podobne zawody.","answers":["Miasta średniowieczne"]}],"6":[{"prompt":"Który temat opisuje poniższa informacja? Humanizm renesansowy podkreślał zainteresowanie człowiekiem i kulturą antyczną. Rozwijał studia nad literaturą i językami.","answers":["Humanizm"]},{"prompt":"Który temat opisuje poniższa informacja? Rozwój druku z ruchomymi czcionkami w XV wieku przyspieszył rozpowszechnianie książek. Gutenberg jest związany z tą przemianą.","answers":["Druk w Europie"]},{"prompt":"Który temat opisuje poniższa informacja? Szlachta uczestniczyła w sejmikach i sejmie. Prawa polityczne nie obejmowały wszystkich mieszkańców państwa.","answers":["Demokracja szlachecka"]},{"prompt":"Który temat opisuje poniższa informacja? Barok rozwijał się w sztuce i architekturze między innymi w XVII wieku. Często wykorzystywał bogate zdobienia i dynamiczne formy.","answers":["Barok"]},{"prompt":"Który temat opisuje poniższa informacja? Insurekcja kościuszkowska rozpoczęła się w 1794 roku. Była próbą obrony niezależności Rzeczypospolitej.","answers":["Powstanie kościuszkowskie"]}],"7":[{"prompt":"Który temat opisuje poniższa informacja? Rozwój miast i fabryk zmieniał warunki pracy oraz życia. Powstawały nowe grupy społeczne i organizacje pracownicze.","answers":["Przemiany społeczne XIX wieku"]},{"prompt":"Który temat opisuje poniższa informacja? Po powstaniach wielu Polaków wyjeżdżało za granicę. Wielka Emigracja rozwinęła działalność polityczną i kulturalną.","answers":["Emigracja polska"]},{"prompt":"Który temat opisuje poniższa informacja? Kolej, telegraf i rozwój elektryczności zmieniły transport oraz komunikację. Wynalazki wpływały na życie codzienne.","answers":["Wynalazki XIX wieku"]},{"prompt":"Który temat opisuje poniższa informacja? Po pierwszej wojnie światowej konferencja w Paryżu ustalała warunki pokoju. Traktat wersalski podpisano w 1919 roku.","answers":["Konferencja pokojowa w Paryżu"]},{"prompt":"Który temat opisuje poniższa informacja? W okresie międzywojennym rozwijały się literatura, kino i radio. Edukacja oraz instytucje kultury wspierały budowę państwa.","answers":["Kultura II Rzeczypospolitej"]}],"8":[{"prompt":"Który temat opisuje poniższa informacja? Po 1945 roku państwa odbudowywały miasta, gospodarkę i instytucje. Współpraca międzynarodowa pomagała w odbudowie.","answers":["Odbudowa Europy"]},{"prompt":"Który temat opisuje poniższa informacja? Po drugiej wojnie światowej wiele kolonii uzyskało niepodległość. Proces ten zmienił polityczną mapę świata.","answers":["Dekolonizacja"]},{"prompt":"Który temat opisuje poniższa informacja? Mur dzielił Berlin od 1961 roku. Jego otwarcie w 1989 roku stało się symbolem końca podziału Europy.","answers":["Mur berliński"]},{"prompt":"Który temat opisuje poniższa informacja? Konstytucja przyjęta w 1997 roku określa podstawy ustroju Polski. Zawiera prawa i obowiązki obywateli.","answers":["Konstytucja RP"]},{"prompt":"Który temat opisuje poniższa informacja? Polska przystąpiła do NATO w 1999 roku. Organizacja jest sojuszem państw współpracujących w zakresie bezpieczeństwa.","answers":["Polska w NATO"]}]},"music":{"1":[{"prompt":"Który temat opisuje poniższa informacja? Dźwięki mogą być wyższe lub niższe. Możemy porównywać je przez słuchanie melodii.","answers":["Wysokość dźwięku"]},{"prompt":"Który temat opisuje poniższa informacja? Barwa pozwala odróżnić brzmienie różnych instrumentów. Skrzypce i flet brzmią inaczej nawet przy tej samej wysokości.","answers":["Barwa dźwięku"]},{"prompt":"Który temat opisuje poniższa informacja? Powtarzanie krótkiego rytmu lub melodii po innej osobie ćwiczy pamięć muzyczną.","answers":["Echo muzyczne"]},{"prompt":"Który temat opisuje poniższa informacja? Zwierzęta wydają różne dźwięki. Możemy naśladować ich rytm głosem bez nadmiernego wysiłku.","answers":["Głosy zwierząt"]},{"prompt":"Który temat opisuje poniższa informacja? Równe uderzenia pomagają poczuć puls muzyki. Można je wykonywać klaskaniem.","answers":["Zabawy rytmiczne"]}],"2":[{"prompt":"Który temat opisuje poniższa informacja? Ósemka trwa połowę ćwierćnuty. Dwie ósemki mają razem czas trwania jednej ćwierćnuty.","answers":["Ósemka"]},{"prompt":"Który temat opisuje poniższa informacja? Cała nuta trwa tyle co cztery ćwierćnuty. Jest zapisywana pustą główką bez laseczki.","answers":["Cała nuta"]},{"prompt":"Który temat opisuje poniższa informacja? Puls to regularny przebieg miar. Pomaga muzykom utrzymać wspólne tempo.","answers":["Puls muzyczny"]},{"prompt":"Który temat opisuje poniższa informacja? Fortepian ma klawisze, które uruchamiają mechanizm wydobywania dźwięku. Organy także mają klawiaturę.","answers":["Instrumenty klawiszowe"]},{"prompt":"Który temat opisuje poniższa informacja? Znak repetycji wskazuje fragment do ponownego wykonania. Dzięki niemu zapis utworu jest krótszy.","answers":["Znak powtórzenia"]}],"3":[{"prompt":"Który temat opisuje poniższa informacja? Pauza ćwierćnutowa trwa tyle co ćwierćnuta. W tym czasie wykonawca zachowuje ciszę.","answers":["Pauza ćwierćnutowa"]},{"prompt":"Który temat opisuje poniższa informacja? Półton jest najmniejszą odległością między sąsiednimi dźwiękami w typowym zachodnim systemie równomiernie temperowanym.","answers":["Półton"]},{"prompt":"Który temat opisuje poniższa informacja? Solo wykonuje jeden wykonawca, a duet dwóch. Zespół może mieć również więcej osób.","answers":["Solo i duet"]},{"prompt":"Który temat opisuje poniższa informacja? Skrzypce, altówka i wiolonczela należą do instrumentów smyczkowych. Dźwięk często powstaje przez przesuwanie smyczka po strunach.","answers":["Instrumenty smyczkowe"]},{"prompt":"Który temat opisuje poniższa informacja? Tempo, dynamika i melodia wpływają na odbierany nastrój. Słuchacze mogą interpretować utwór nieco inaczej.","answers":["Nastrój muzyki"]}],"4":[{"prompt":"Który temat opisuje poniższa informacja? Cztery szesnastki trwają tyle co jedna ćwierćnuta. Krótsze wartości umożliwiają zapis szybszych rytmów.","answers":["Szesnastka"]},{"prompt":"Który temat opisuje poniższa informacja? Kropka wydłuża wartość nuty o połowę jej podstawowego czasu trwania. Półnuta z kropką trwa trzy ćwierćnuty.","answers":["Kropka przy nucie"]},{"prompt":"Który temat opisuje poniższa informacja? Utwór może zawierać powracające oraz odmienne części. Rozpoznawanie ich pomaga zrozumieć formę.","answers":["Powtórzenie i kontrast"]},{"prompt":"Który temat opisuje poniższa informacja? Muzyka wokalna wykorzystuje głos. Może być wykonywana solo lub przez zespół śpiewaków.","answers":["Muzyka wokalna"]},{"prompt":"Który temat opisuje poniższa informacja? Muzyka instrumentalna jest wykonywana na instrumentach. Nie wymaga tekstu śpiewanego.","answers":["Muzyka instrumentalna"]}],"5":[{"prompt":"Który temat opisuje poniższa informacja? Akord składa się z kilku współbrzmiących dźwięków. Trójdźwięk zawiera trzy różne składniki.","answers":["Akordy podstawowe"]},{"prompt":"Który temat opisuje poniższa informacja? Skale molowe różnią się układem odległości między dźwiękami od skal durowych. Przykładem jest a-moll naturalna.","answers":["Skala molowa"]},{"prompt":"Który temat opisuje poniższa informacja? W kanonie kolejne głosy zaczynają podobną melodię z opóźnieniem. Powstaje wielogłosowy przebieg.","answers":["Kanon"]},{"prompt":"Który temat opisuje poniższa informacja? Pieśń artystyczna łączy tekst poetycki i muzykę. Akompaniament może wzmacniać znaczenie słów.","answers":["Pieśń artystyczna"]},{"prompt":"Który temat opisuje poniższa informacja? Lutnia i klawesyn były używane w dawnych epokach. Ich konstrukcja wpływa na charakterystyczne brzmienie.","answers":["Instrumenty dawne"]}],"6":[{"prompt":"Który temat opisuje poniższa informacja? Fuga wykorzystuje temat pojawiający się kolejno w różnych głosach. Bach tworzył wiele fug.","answers":["Fuga"]},{"prompt":"Który temat opisuje poniższa informacja? Sonata jest utworem instrumentalnym, często złożonym z kilku części. Forma i obsada zależą od epoki.","answers":["Sonata"]},{"prompt":"Który temat opisuje poniższa informacja? Muzykę kameralną wykonuje niewielka grupa muzyków. Kwartet smyczkowy składa się z czterech wykonawców.","answers":["Muzyka kameralna"]},{"prompt":"Który temat opisuje poniższa informacja? Impresjonizm muzyczny kojarzy się z subtelnymi barwami i nastrojami. Claude Debussy jest ważnym przedstawicielem tego nurtu.","answers":["Impresjonizm muzyczny"]},{"prompt":"Który temat opisuje poniższa informacja? Poemat symfoniczny jest utworem orkiestrowym związanym z pozamuzycznym tematem. Może nawiązywać do literatury lub krajobrazu.","answers":["Poemat symfoniczny"]}],"7":[{"prompt":"Który temat opisuje poniższa informacja? Nagranie pozwala zachować wykonanie utworu. Mikrofony przekształcają drgania dźwięku w sygnał.","answers":["Nagrywanie muzyki"]},{"prompt":"Który temat opisuje poniższa informacja? Montaż polega na porządkowaniu i łączeniu fragmentów nagrania. Edycja może zmieniać czas i głośność materiału.","answers":["Montaż dźwięku"]},{"prompt":"Który temat opisuje poniższa informacja? Motyw to krótka charakterystyczna figura melodyczna lub rytmiczna. Może rozwijać się w dłuższym utworze.","answers":["Motyw muzyczny"]},{"prompt":"Który temat opisuje poniższa informacja? Różne kultury mają odmienne instrumenty, skale i tradycje wykonawcze. Warto poznawać je z szacunkiem dla kontekstu.","answers":["Muzyka świata"]},{"prompt":"Który temat opisuje poniższa informacja? Kompozytor tworzy muzykę, wykonawca ją interpretuje, a realizator dźwięku pracuje nad nagraniem. Role mogą się łączyć.","answers":["Zawody muzyczne"]}]},"health":{"4":[{"prompt":"Który temat opisuje poniższa informacja? Regularne szczotkowanie zębów pomaga chronić je przed próchnicą. Wizyty u dentysty wspierają profilaktykę.","answers":["Zdrowie jamy ustnej"]},{"prompt":"Który temat opisuje poniższa informacja? Odpoczynek może oznaczać spokojną zabawę, rozmowę lub sen. Warto wybierać aktywności dostosowane do samopoczucia.","answers":["Bezpieczny odpoczynek"]},{"prompt":"Który temat opisuje poniższa informacja? Uważne słuchanie oznacza dawanie drugiej osobie czasu na wypowiedź. Pomaga lepiej rozumieć jej potrzeby.","answers":["Słuchanie innych"]},{"prompt":"Który temat opisuje poniższa informacja? Głód, pragnienie i zmęczenie mogą informować o potrzebach organizmu. Warto reagować na te sygnały.","answers":["Rozpoznawanie potrzeb"]},{"prompt":"Który temat opisuje poniższa informacja? Nauczyciel, wychowawca lub pedagog mogą pomóc w trudnej sytuacji. Proszenie o pomoc jest ważną umiejętnością.","answers":["Wsparcie w szkole"]}],"5":[{"prompt":"Który temat opisuje poniższa informacja? Długotrwały hałas może szkodzić słuchowi. Warto robić przerwy i wybierać komfortową głośność.","answers":["Ochrona słuchu"]},{"prompt":"Który temat opisuje poniższa informacja? Dłuższe skupienie na ekranie może męczyć oczy. Przerwy i odpowiednie oświetlenie pomagają zachować komfort.","answers":["Wzrok i odpoczynek"]},{"prompt":"Który temat opisuje poniższa informacja? Mycie rąk i odpowiednie przechowywanie jedzenia pomagają ograniczać ryzyko zakażeń. W razie wątpliwości warto zapytać dorosłego.","answers":["Higiena żywności"]},{"prompt":"Który temat opisuje poniższa informacja? Rozmowa o potrzebach i spokojne słuchanie pomagają szukać rozwiązania. Nie trzeba zgadzać się na obrażanie.","answers":["Wspólne rozwiązywanie konfliktów"]},{"prompt":"Który temat opisuje poniższa informacja? Cień, odzież ochronna i właściwa ochrona przeciwsłoneczna pomagają ograniczyć nadmierną ekspozycję. W upał ważne są odpoczynek i woda.","answers":["Bezpieczne korzystanie ze słońca"]}],"6":[{"prompt":"Który temat opisuje poniższa informacja? Ludzie różnią się wyglądem i tempem rozwoju. Warto skupiać się na zdrowiu i traktować siebie oraz innych z szacunkiem.","answers":["Szacunek dla różnorodności"]},{"prompt":"Który temat opisuje poniższa informacja? Nie trzeba spełniać wszystkich oczekiwań innych osób. Rozmowa z zaufanym dorosłym może pomóc ustalić własne granice.","answers":["Odpoczynek od presji"]},{"prompt":"Który temat opisuje poniższa informacja? Dzielenie zadania na krótsze etapy ułatwia organizację. Przerwy wspierają koncentrację oraz regenerację.","answers":["Planowanie nauki i przerw"]},{"prompt":"Który temat opisuje poniższa informacja? Przyjaciel może wysłuchać i zachęcić do rozmowy z dorosłym. Nie musi sam rozwiązywać poważnych problemów.","answers":["Wsparcie rówieśnicze"]},{"prompt":"Który temat opisuje poniższa informacja? Podczas podróży warto pamiętać o wodzie, odpoczynku i odpowiednim ubraniu. Potrzeby zależą od warunków i samopoczucia.","answers":["Zdrowie w podróży"]}],"7":[{"prompt":"Który temat opisuje poniższa informacja? Mówienie o własnych uczuciach i potrzebach może ograniczyć nieporozumienia. Nie oznacza obwiniania drugiej osoby.","answers":["Komunikaty o emocjach"]},{"prompt":"Który temat opisuje poniższa informacja? Szacunek i reagowanie na nękanie wspierają dobrostan uczniów. Trudne sytuacje warto zgłaszać zaufanym dorosłym.","answers":["Bezpieczne środowisko szkolne"]},{"prompt":"Który temat opisuje poniższa informacja? Ludzie różnią się doświadczeniami i potrzebami. Równe traktowanie nie wymaga identyczności.","answers":["Różnorodność i akceptacja"]},{"prompt":"Który temat opisuje poniższa informacja? Pytania do lekarza pomagają zrozumieć zalecenia. Warto informować o niepokojących objawach zaufanego dorosłego.","answers":["Korzystanie z pomocy medycznej"]},{"prompt":"Który temat opisuje poniższa informacja? Nauka jest ważna, ale potrzebny jest również czas na sen, relacje i zainteresowania. Plan powinien uwzględniać indywidualne potrzeby.","answers":["Równowaga między nauką a odpoczynkiem"]}],"8":[{"prompt":"Który temat opisuje poniższa informacja? Lekarz podstawowej opieki zdrowotnej może pomóc ocenić objawy i skierować do specjalisty. W nagłym zagrożeniu korzysta się ze służb ratunkowych.","answers":["System ochrony zdrowia"]},{"prompt":"Który temat opisuje poniższa informacja? Badania profilaktyczne dobiera się do wieku i sytuacji zdrowotnej. Ich celem może być wcześniejsze wykrycie problemów.","answers":["Profilaktyka i badania"]},{"prompt":"Który temat opisuje poniższa informacja? Zgoda na udostępnienie prywatnej informacji powinna być dobrowolna. Nie należy przekazywać cudzych zdjęć bez pozwolenia.","answers":["Szacunek w relacjach cyfrowych"]},{"prompt":"Który temat opisuje poniższa informacja? Reklama może podkreślać korzyści produktu, pomijając ograniczenia. Informację warto porównywać z wiarygodnymi źródłami.","answers":["Rzetelność reklam zdrowotnych"]},{"prompt":"Który temat opisuje poniższa informacja? Szkoły, rodziny i instytucje mogą wspólnie wspierać zdrowie. Dostęp do pomocy ma znaczenie dla całej społeczności.","answers":["Wsparcie społeczności"]}]},"it":{"1":[{"prompt":"Który temat opisuje poniższa informacja? Klawisz Enter może zatwierdzić polecenie lub rozpocząć nowy akapit. Jego działanie zależy od programu.","answers":["Przycisk Enter"]},{"prompt":"Który temat opisuje poniższa informacja? Backspace usuwa zwykle znak przed kursorem. Dzięki temu łatwo poprawić literówkę.","answers":["Usuwanie znaków"]},{"prompt":"Który temat opisuje poniższa informacja? Program graficzny pozwala wybierać kolory i narzędzia. Gumka umożliwia poprawianie fragmentów rysunku.","answers":["Kolory w rysunku"]},{"prompt":"Który temat opisuje poniższa informacja? Zapisanie dokumentu pozwala wrócić do niego później. Nazwa pliku powinna pomagać go rozpoznać.","answers":["Zapamiętywanie pracy"]},{"prompt":"Który temat opisuje poniższa informacja? Wygodne ustawienie stanowiska i przerwy pomagają zachować komfort. Problemy z urządzeniem zgłaszamy dorosłemu.","answers":["Zasady przy komputerze"]}],"2":[{"prompt":"Który temat opisuje poniższa informacja? Kopiowanie tworzy drugi egzemplarz zaznaczonej treści. Wklejanie umieszcza ją w wybranym miejscu.","answers":["Kopiowanie tekstu"]},{"prompt":"Który temat opisuje poniższa informacja? Polecenie cofnięcia pozwala odwrócić ostatnią zmianę. W wielu programach działa skrót Ctrl+Z.","answers":["Cofanie zmian"]},{"prompt":"Który temat opisuje poniższa informacja? Program może rozpocząć działanie po kliknięciu lub naciśnięciu klawisza. Takie zdarzenie uruchamia polecenia.","answers":["Kolejność zdarzeń"]},{"prompt":"Który temat opisuje poniższa informacja? Komputer może przechowywać zdjęcia i nagrania. Różne rodzaje plików wymagają odpowiednich programów.","answers":["Obrazy i dźwięki"]},{"prompt":"Który temat opisuje poniższa informacja? Nieznana wiadomość może zawierać mylące informacje. W razie wątpliwości pokazujemy ją zaufanemu dorosłemu.","answers":["Bezpieczne wiadomości"]}],"3":[{"prompt":"Który temat opisuje poniższa informacja? Zrzut ekranu zapisuje obraz widoczny na wyświetlaczu. Przed udostępnieniem trzeba sprawdzić, czy nie zawiera prywatnych danych.","answers":["Zrzut ekranu"]},{"prompt":"Który temat opisuje poniższa informacja? Układ slajdu porządkuje tytuł, ilustracje i tekst. Czytelny projekt pomaga odbiorcy zrozumieć temat.","answers":["Układ slajdu"]},{"prompt":"Który temat opisuje poniższa informacja? Bloki ruchu w programowaniu mogą zmieniać położenie postaci. Kierunek i liczba kroków określają przesunięcie.","answers":["Bloki ruchu"]},{"prompt":"Który temat opisuje poniższa informacja? Testowanie polega na sprawdzeniu, czy instrukcje prowadzą do oczekiwanego wyniku. Można poprawić zauważone błędy.","answers":["Testowanie algorytmu"]},{"prompt":"Który temat opisuje poniższa informacja? Kopia ważnego pliku zmniejsza ryzyko jego utraty. Kopia powinna być przechowywana w bezpiecznym miejscu.","answers":["Kopie plików"]}],"4":[{"prompt":"Który temat opisuje poniższa informacja? Ctrl+C często kopiuje zaznaczenie, a Ctrl+V je wkleja. Skróty mogą różnić się między systemami.","answers":["Skróty i wydajność"]},{"prompt":"Który temat opisuje poniższa informacja? PNG i JPEG to popularne formaty obrazów. PNG może zachować przezroczystość, a JPEG dobrze nadaje się do fotografii.","answers":["Formaty obrazu"]},{"prompt":"Który temat opisuje poniższa informacja? Skalowanie zmienia wymiary obrazu. Zachowanie proporcji zapobiega zniekształceniu kształtów.","answers":["Zmiana rozmiaru grafiki"]},{"prompt":"Który temat opisuje poniższa informacja? W Scratchu duszek jest obiektem wykonującym polecenia. Scena stanowi tło projektu.","answers":["Duszek i scena"]},{"prompt":"Który temat opisuje poniższa informacja? Komunikat może uruchomić skrypt innego obiektu. Pozwala koordynować działania w projekcie.","answers":["Komunikaty w programie"]}],"5":[{"prompt":"Który temat opisuje poniższa informacja? Komórka B3 znajduje się w kolumnie B i wierszu 3. Adres pozwala użyć jej wartości w formule.","answers":["Adresy komórek"]},{"prompt":"Który temat opisuje poniższa informacja? Wykres słupkowy porównuje wartości w kategoriach. Tytuł i podpisy osi pomagają go zrozumieć.","answers":["Proste wykresy"]},{"prompt":"Który temat opisuje poniższa informacja? Położenie duszka opisują współrzędne x i y. Zmiana x przesuwa go poziomo.","answers":["Współrzędne w Scratchu"]},{"prompt":"Który temat opisuje poniższa informacja? Program może wylosować liczbę z określonego zakresu. Losowanie wykorzystuje się między innymi w grach edukacyjnych.","answers":["Losowanie w programie"]},{"prompt":"Który temat opisuje poniższa informacja? Netykieta obejmuje zasady uprzejmego zachowania w internecie. Przed wysłaniem wiadomości warto sprawdzić jej treść.","answers":["Kultura komunikacji cyfrowej"]}],"6":[{"prompt":"Który temat opisuje poniższa informacja? Adres względny zmienia się podczas kopiowania formuły do innej komórki. Pozwala automatycznie powtarzać obliczenia.","answers":["Adresowanie względne"]},{"prompt":"Który temat opisuje poniższa informacja? Arkusz pozwala wyświetlać liczby jako daty, waluty lub procenty. Format nie zawsze zmienia przechowywaną wartość.","answers":["Formatowanie danych"]},{"prompt":"Który temat opisuje poniższa informacja? Warunek ma wartość prawda lub fałsz. Program może wybrać działanie na podstawie wyniku warunku.","answers":["Warunki logiczne"]},{"prompt":"Który temat opisuje poniższa informacja? Duże zadanie można podzielić na mniejsze części. Ułatwia to projektowanie i testowanie rozwiązania.","answers":["Podział problemu"]},{"prompt":"Który temat opisuje poniższa informacja? Otwarte licencje określają warunki ponownego wykorzystania materiałów. Niektóre wymagają podania autora lub zachowania tej samej licencji.","answers":["Otwarte licencje"]}],"7":[{"prompt":"Który temat opisuje poniższa informacja? Operatory and, or i not łączą lub odwracają warunki. Pozwalają zapisywać bardziej złożone decyzje.","answers":["Operatory logiczne"]},{"prompt":"Który temat opisuje poniższa informacja? Liczby całkowite, napisy i wartości logiczne to różne typy danych. Typ wpływa na dostępne operacje.","answers":["Typy danych w Pythonie"]},{"prompt":"Który temat opisuje poniższa informacja? Funkcja input pobiera tekst od użytkownika, a print wyświetla wynik. Dane mogą wymagać przekształcenia.","answers":["Wejście i wyjście programu"]},{"prompt":"Który temat opisuje poniższa informacja? Napis jest uporządkowanym ciągiem znaków. W Pythonie można odczytać jego długość funkcją len.","answers":["Napisy"]},{"prompt":"Który temat opisuje poniższa informacja? Dane można przechowywać w plikach tekstowych lub tabelach. Czytelna struktura ułatwia ich późniejsze wykorzystanie.","answers":["Praca z plikami danych"]}],"8":[{"prompt":"Który temat opisuje poniższa informacja? W uporządkowanym zbiorze wyszukiwanie binarne dzieli obszar poszukiwań na połowy. Wymaga odpowiedniego uporządkowania danych.","answers":["Wyszukiwanie binarne"]},{"prompt":"Który temat opisuje poniższa informacja? Słownik przechowuje pary klucz i wartość. Klucz pozwala odszukać przypisaną wartość.","answers":["Słowniki w Pythonie"]},{"prompt":"Który temat opisuje poniższa informacja? Przypadki brzegowe to dane na granicach dopuszczalnego zakresu. Ich testowanie pomaga wykrywać błędy.","answers":["Testy przypadków brzegowych"]},{"prompt":"Który temat opisuje poniższa informacja? Czytelny kontrast, opisy obrazów i obsługa klawiaturą pomagają osobom o różnych potrzebach korzystać ze strony.","answers":["Dostępność stron"]},{"prompt":"Który temat opisuje poniższa informacja? Wyniki systemów AI mogą zawierać błędy lub uprzedzenia. Warto sprawdzać informacje i chronić prywatne dane.","answers":["Odpowiedzialne używanie AI"]}]}}
for(const [id,gs] of Object.entries(additionalQuestions))for(const [g,items] of Object.entries(gs))questionBank[id][g].push(...items)
