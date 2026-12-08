const cases = [
  ['Mianownik', 'Kto? Co?'],
  ['Dopełniacz', 'Kogo? Czego?'],
  ['Celownik', 'Komu? Czemu?'],
  ['Biernik', 'Kogo? Co?'],
  ['Narzędnik', 'Z kim? Z czym?'],
  ['Miejscownik', 'O kim? O czym?'],
  ['Wołacz', 'Zawołaj!']
]

// Każdy wiersz zawiera siedem form w szkolnej kolejności przypadków.
const paradigms = [
  'książka książki książce książkę książką książce książko',
  'długopis długopisu długopisowi długopis długopisem długopisie długopisie',
  'okno okna oknu okno oknem oknie okno',
  'świeczka świeczki świeczce świeczkę świeczką świeczce świeczko',
  'brat brata bratu brata bratem bracie bracie',
  'jabłko jabłka jabłku jabłko jabłkiem jabłku jabłko',
  'szkoła szkoły szkole szkołę szkołą szkole szkoło',
  'pies psa psu psa psem psie psie',
  'krzesło krzesła krzesłu krzesło krzesłem krześle krzesło',
  'rzeka rzeki rzece rzekę rzeką rzece rzeko',
  'stół stołu stołowi stół stołem stole stole',
  'lustro lustra lustru lustro lustrem lustrze lustro',
  'piłka piłki piłce piłkę piłką piłce piłko',
  'ogród ogrodu ogrodowi ogród ogrodem ogrodzie ogrodzie',
  'jezioro jeziora jezioru jezioro jeziorem jeziorze jezioro',
  'żaba żaby żabie żabę żabą żabie żabo',
  'koń konia koniowi konia koniem koniu koniu',
  'pióro pióra pióru pióro piórem piórze pióro',
  'lampa lampy lampie lampę lampą lampie lampo',
  'rower roweru rowerowi rower rowerem rowerze rowerze',
  'morze morza morzu morze morzem morzu morze',
  'droga drogi drodze drogę drogą drodze drogo',
  'wilk wilka wilkowi wilka wilkiem wilku wilku',
  'miasto miasta miastu miasto miastem mieście miasto',
  'tablica tablicy tablicy tablicę tablicą tablicy tablico',
  'motyl motyla motylowi motyla motylem motylu motylu',
  'gniazdo gniazda gniazdu gniazdo gniazdem gnieździe gniazdo',
  'sowa sowy sowie sowę sową sowie sowo',
  'las lasu lasowi las lasem lesie lesie',
  'wiadro wiadra wiadru wiadro wiadrem wiadrze wiadro',
  'chmura chmury chmurze chmurę chmurą chmurze chmuro',
  'zeszyt zeszytu zeszytowi zeszyt zeszytem zeszycie zeszycie',
  'dziecko dziecka dziecku dziecko dzieckiem dziecku dziecko',
  'gruszka gruszki gruszce gruszkę gruszką gruszce gruszko',
  'zegar zegara zegarowi zegar zegarem zegarze zegarze',
  'drzewo drzewa drzewu drzewo drzewem drzewie drzewo',
  'noga nogi nodze nogę nogą nodze nogo',
  'ptak ptaka ptakowi ptaka ptakiem ptaku ptaku',
  'słońce słońca słońcu słońce słońcem słońcu słońce',
  'łyżka łyżki łyżce łyżkę łyżką łyżce łyżko'
]

export function nounCaseQuestions(id) {
  return paradigms.flatMap((row, nounIndex) => {
    const forms = row.split(' ')
    const noun = forms[0]
    return cases.map(([name, hint], caseIndex) => {
      const answer = forms[caseIndex]
      return {
        id, type: 'open', answers: [answer],
        topic: 'Rzeczownik ' + (nounIndex + 1) + ' z ' + paradigms.length + ' · Przypadek ' + (caseIndex + 1) + ' z ' + cases.length,
        prompt: '„' + noun + '” · ' + name + ' liczby pojedynczej. ' + hint,
        explanation: name + ' · ' + answer
      }
    })
  })
}
