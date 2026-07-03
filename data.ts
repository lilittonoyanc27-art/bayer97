import { WordPair, MultipleChoiceQuestion, ArticleQuestion, SentenceQuestion, DialogueLine } from './types';

export const WORDS_DATABASE: WordPair[] = [
  { id: 1, spanish: 'el teléfono', spanishNoArticle: 'teléfono', article: 'el', armenian: 'հեռախոս' },
  { id: 2, spanish: 'el ordenador', spanishNoArticle: 'ordenador', article: 'el', armenian: 'համակարգիչ' },
  { id: 3, spanish: 'la llave', spanishNoArticle: 'llave', article: 'la', armenian: 'բանալի' },
  { id: 4, spanish: 'el cuaderno', spanishNoArticle: 'cuaderno', article: 'el', armenian: 'տետր' },
  { id: 5, spanish: 'el lápiz', spanishNoArticle: 'lápiz', article: 'el', armenian: 'մատիտ' },
  { id: 6, spanish: 'el bolígrafo', spanishNoArticle: 'bolígrafo', article: 'el', armenian: 'գրիչ' },
  { id: 7, spanish: 'la montaña', spanishNoArticle: 'montaña', article: 'la', armenian: 'սար' },
  { id: 8, spanish: 'el río', spanishNoArticle: 'río', article: 'el', armenian: 'գետ' },
  { id: 9, spanish: 'el cielo', spanishNoArticle: 'cielo', article: 'el', armenian: 'երկինք' },
  { id: 10, spanish: 'la estrella', spanishNoArticle: 'estrella', article: 'la', armenian: 'աստղ' },
  { id: 11, spanish: 'la película', spanishNoArticle: 'película', article: 'la', armenian: 'ֆիլմ' },
  { id: 12, spanish: 'el espejo', spanishNoArticle: 'espejo', article: 'el', armenian: 'հայելի' },
  { id: 13, spanish: 'el peine', spanishNoArticle: 'peine', article: 'el', armenian: 'սանր' },
  { id: 14, spanish: 'la cuchara', spanishNoArticle: 'cuchara', article: 'la', armenian: 'գդալ' },
  { id: 15, spanish: 'el tenedor', spanishNoArticle: 'tenedor', article: 'el', armenian: 'պատառաքաղ' },
  { id: 16, spanish: 'el cuchillo', spanishNoArticle: 'cuchillo', article: 'el', armenian: 'դանակ' },
  { id: 17, spanish: 'el abrigo', spanishNoArticle: 'abrigo', article: 'el', armenian: 'վերարկու' },
  { id: 18, spanish: 'la chaqueta', spanishNoArticle: 'chaqueta', article: 'la', armenian: 'բաճկոն' },
  { id: 19, spanish: 'el pantalón', spanishNoArticle: 'pantalón', article: 'el', armenian: 'տաբատ' },
  { id: 20, spanish: 'el sombrero', spanishNoArticle: 'sombrero', article: 'el', armenian: 'գլխարկ' },
  { id: 21, spanish: 'la pregunta', spanishNoArticle: 'pregunta', article: 'la', armenian: 'հարց' },
  { id: 22, spanish: 'la respuesta', spanishNoArticle: 'respuesta', article: 'la', armenian: 'պատասխան' },
  { id: 23, spanish: 'la canción', spanishNoArticle: 'canción', article: 'la', armenian: 'երգ' },
  { id: 24, spanish: 'el desayuno', spanishNoArticle: 'desayuno', article: 'el', armenian: 'նախաճաշ' },
  { id: 25, spanish: 'el almuerzo', spanishNoArticle: 'almuerzo', article: 'el', armenian: 'ճաշ' },
  { id: 26, spanish: 'la cena', spanishNoArticle: 'cena', article: 'la', armenian: 'ընթրիք' },
  { id: 27, spanish: 'el queso', spanishNoArticle: 'queso', article: 'el', armenian: 'պանիր' },
  { id: 28, spanish: 'el huevo', spanishNoArticle: 'huevo', article: 'el', armenian: 'ձու' },
  { id: 29, spanish: 'el arroz', spanishNoArticle: 'arroz', article: 'el', armenian: 'բրինձ' },
  { id: 30, spanish: 'la sopa', spanishNoArticle: 'sopa', article: 'la', armenian: 'ապուր' },
  { id: 31, spanish: 'la carne', spanishNoArticle: 'carne', article: 'la', armenian: 'միս' },
  { id: 32, spanish: 'el pescado', spanishNoArticle: 'pescado', article: 'el', armenian: 'ձուկ' },
  { id: 33, spanish: 'la verdura', spanishNoArticle: 'verdura', article: 'la', armenian: 'բանջարեղեն' },
  { id: 34, spanish: 'la zanahoria', spanishNoArticle: 'zanahoria', article: 'la', armenian: 'գազար' },
  { id: 35, spanish: 'la patata', spanishNoArticle: 'patata', article: 'la', armenian: 'կարտոֆիլ' },
  { id: 36, spanish: 'el tomate', spanishNoArticle: 'tomate', article: 'el', armenian: 'լոլիկ' },
  { id: 37, spanish: 'el pepino', spanishNoArticle: 'pepino', article: 'el', armenian: 'վարունգ' },
  { id: 38, spanish: 'la cebolla', spanishNoArticle: 'cebolla', article: 'la', armenian: 'սոխ' },
  { id: 39, spanish: 'la mantequilla', spanishNoArticle: 'mantequilla', article: 'la', armenian: 'կարագ' },
  { id: 40, spanish: 'la nevera', spanishNoArticle: 'nevera', article: 'la', armenian: 'սառնարան' }
];

export const PART_1_QUESTIONS: MultipleChoiceQuestion[] = [
  {
    id: 1,
    word: 'el teléfono',
    correctAnswer: 'հեռախոս',
    options: ['հեռախոս', 'գետ', 'պանիր']
  },
  {
    id: 2,
    word: 'el ordenador',
    correctAnswer: 'համակարգիչ',
    options: ['գդալ', 'համակարգիչ', 'սար']
  },
  {
    id: 3,
    word: 'la llave',
    correctAnswer: 'բանալի',
    options: ['տետր', 'սառնարան', 'բանալի']
  },
  {
    id: 4,
    word: 'el bolígrafo',
    correctAnswer: 'գրիչ',
    options: ['գրիչ', 'մատիտ', 'աստղ']
  },
  {
    id: 5,
    word: 'la estrella',
    correctAnswer: 'աստղ',
    options: ['երկինք', 'աստղ', 'ֆիլմ']
  },
  {
    id: 6,
    word: 'la chaqueta',
    correctAnswer: 'բաճկոն',
    options: ['վերարկու', 'տաբատ', 'բաճկոն']
  },
  {
    id: 7,
    word: 'el desayuno',
    correctAnswer: 'նախաճաշ',
    options: ['նախաճաշ', 'ճաշ', 'ընթրիք']
  },
  {
    id: 8,
    word: 'la carne',
    correctAnswer: 'միս',
    options: ['միս', 'ձուկ', 'բանջարեղեն']
  },
  {
    id: 9,
    word: 'la zanahoria',
    correctAnswer: 'գազար',
    options: ['սոխ', 'գազար', 'լոլիկ']
  },
  {
    id: 10,
    word: 'el pepino',
    correctAnswer: 'վարունգ',
    options: ['կարագ', 'կարտոֆիլ', 'վարունգ']
  }
];

export const PART_2_QUESTIONS: ArticleQuestion[] = [
  { id: 1, wordNoArticle: 'cuaderno', correctAnswer: 'el' },
  { id: 2, wordNoArticle: 'montaña', correctAnswer: 'la' },
  { id: 3, wordNoArticle: 'río', correctAnswer: 'el' },
  { id: 4, wordNoArticle: 'película', correctAnswer: 'la' },
  { id: 5, wordNoArticle: 'espejo', correctAnswer: 'el' },
  { id: 6, wordNoArticle: 'cuchara', correctAnswer: 'la' },
  { id: 7, wordNoArticle: 'sombrero', correctAnswer: 'el' },
  { id: 8, wordNoArticle: 'pregunta', correctAnswer: 'la' },
  { id: 9, wordNoArticle: 'canción', correctAnswer: 'la' },
  { id: 10, wordNoArticle: 'cena', correctAnswer: 'la' }
];

export const PART_3_WORDS: WordPair[] = [
  { id: 5, spanish: 'el lápiz', spanishNoArticle: 'lápiz', article: 'el', armenian: 'մատիտ' },
  { id: 9, spanish: 'el cielo', spanishNoArticle: 'cielo', article: 'el', armenian: 'երկինք' },
  { id: 13, spanish: 'el peine', spanishNoArticle: 'peine', article: 'el', armenian: 'սանր' },
  { id: 15, spanish: 'el tenedor', spanishNoArticle: 'tenedor', article: 'el', armenian: 'պատառաքաղ' },
  { id: 16, spanish: 'el cuchillo', spanishNoArticle: 'cuchillo', article: 'el', armenian: 'դանակ' },
  { id: 17, spanish: 'el abrigo', spanishNoArticle: 'abrigo', article: 'el', armenian: 'վերարկու' },
  { id: 19, spanish: 'el pantalón', spanishNoArticle: 'pantalón', article: 'el', armenian: 'տաբատ' },
  { id: 22, spanish: 'la respuesta', spanishNoArticle: 'respuesta', article: 'la', armenian: 'պատասխան' },
  { id: 25, spanish: 'el almuerzo', spanishNoArticle: 'almuerzo', article: 'el', armenian: 'ճաշ' },
  { id: 28, spanish: 'el huevo', spanishNoArticle: 'huevo', article: 'el', armenian: 'ձու' }
];

export const PART_4_QUESTIONS: SentenceQuestion[] = [
  {
    id: 1,
    sentenceBefore: 'Yo como ',
    sentenceAfter: ' en el desayuno.',
    correctAnswer: 'el huevo',
    options: ['el huevo', 'la llave', 'el sombrero'],
    translation: 'Ես ձու եմ ուտում նախաճաշին։'
  },
  {
    id: 2,
    sentenceBefore: 'La mantequilla y el queso están en ',
    sentenceAfter: ' .',
    correctAnswer: 'la nevera',
    options: ['la nevera', 'el río', 'el peine'],
    translation: 'Կարագը և պանիրը սառնարանում են։'
  },
  {
    id: 3,
    sentenceBefore: 'Para comer la sopa rica necesito ',
    sentenceAfter: ' .',
    correctAnswer: 'la cuchara',
    options: ['la cuchara', 'el lápiz', 'la chaqueta'],
    translation: 'Համեղ ապուր ուտելու համար ինձ գդալ է պետք։'
  },
  {
    id: 4,
    sentenceBefore: 'Hoy en la escuela escribo con ',
    sentenceAfter: ' en mi cuaderno.',
    correctAnswer: 'el bolígrafo',
    options: ['el bolígrafo', 'el queso', 'la película'],
    translation: 'Այսօր դպրոցում ես գրիչով գրում եմ իմ տետրում։'
  },
  {
    id: 5,
    sentenceBefore: 'Por la noche me gusta mirar ',
    sentenceAfter: ' en el cielo.',
    correctAnswer: 'la estrella',
    options: ['la estrella', 'la patata', 'el teléfono'],
    translation: 'Գիշերը ինձ դուր է գալիս նայել երկնքի աստղին։'
  },
  {
    id: 6,
    sentenceBefore: 'Corto el queso rico con ',
    sentenceAfter: ' .',
    correctAnswer: 'el cuchillo',
    options: ['el cuchillo', 'el espejo', 'el río'],
    translation: 'Ես կտրում եմ համեղ պանիրը դանակով։'
  },
  {
    id: 7,
    sentenceBefore: 'Cuando hace frío llevo ',
    sentenceAfter: ' caliente.',
    correctAnswer: 'el abrigo',
    options: ['el abrigo', 'la zanahoria', 'la cuchara'],
    translation: 'Երբ ցուրտ է, ես տաք վերարկու եմ հագնում։'
  },
  {
    id: 8,
    sentenceBefore: 'El profesor hace ',
    sentenceAfter: ' difícil en la clase.',
    correctAnswer: 'la pregunta',
    options: ['la pregunta', 'la cena', 'el ordenador'],
    translation: 'Ուսուցիչը դասարանում բարդ հարց է տալիս։'
  },
  {
    id: 9,
    sentenceBefore: 'Me gusta comer la ensalada con el tomate y ',
    sentenceAfter: ' .',
    correctAnswer: 'el pepino',
    options: ['el pepino', 'el cuaderno', 'la estrella'],
    translation: 'Ինձ դուր է գալիս ուտել աղցան լոլիկով և վարունգով։'
  },
  {
    id: 10,
    sentenceBefore: 'En el cine vemos ',
    sentenceAfter: ' muy interesante.',
    correctAnswer: 'la película',
    options: ['la película', 'el tenedor', 'el desayuno'],
    translation: 'Կինոթատրոնում մենք շատ հետաքրքիր ֆիլմ ենք դիտում։'
  }
];

export const PART_5_DIALOGUE: DialogueLine[] = [
  {
    id: 1,
    speaker: 'Carlos',
    avatar: '👨‍🎓',
    textBefore: '¡Hola Anna! ¿Qué comes en ',
    textAfter: '?',
    blankId: 1,
    correctAnswer: 'el almuerzo',
    options: ['el almuerzo', 'el teléfono', 'la chaqueta'],
    translation: 'Ողջույն, Աննա։ Ի՞նչ ես ուտում ճաշին։'
  },
  {
    id: 2,
    speaker: 'Anna',
    avatar: '👩‍🎓',
    textBefore: 'Hola Carlos. Yo prefiero comer ',
    textAfter: ' caliente.',
    blankId: 2,
    correctAnswer: 'la sopa',
    options: ['la sopa', 'la montaña', 'el peine'],
    translation: 'Ողջույն, Կարլոս։ Ես նախընտրում եմ ուտել տաք ապուր։'
  },
  {
    id: 3,
    speaker: 'Carlos',
    avatar: '👨‍🎓',
    textBefore: '¡Qué rico! Y yo prefiero el arroz con ',
    textAfter: '.',
    blankId: 3,
    correctAnswer: 'la carne',
    options: ['la carne', 'el bolígrafo', 'la llave'],
    translation: 'Ինչ համեղ է։ Իսկ ես նախընտրում եմ բրինձ մսով։'
  },
  {
    id: 4,
    speaker: 'Anna',
    avatar: '👩‍🎓',
    textBefore: '¡Excelente! ¿Իսկ ի՞նչ ես ուտում նախաճաշին? En el desayuno me gusta comer pan con ',
    textAfter: '.',
    blankId: 4,
    correctAnswer: 'la mantequilla',
    options: ['la mantequilla', 'la estrella', 'el espejo'],
    translation: 'Գերազանց է։ Իսկ ի՞նչ ես ուտում նախաճաշին։ Նախաճաշին ինձ դուր է գալիս ուտել հաց կարագով։'
  },
  {
    id: 5,
    speaker: 'Carlos',
    avatar: '👨‍🎓',
    textBefore: 'A mí me gusta el huevo frito. ¿Y qué cenamos hoy? Para ',
    textAfter: ' quiero pescado.',
    blankId: 5,
    correctAnswer: 'la cena',
    options: ['la cena', 'el ordenador', 'el pepino'],
    translation: 'Ինձ դուր է գալիս տապակած ձուն։ Իսկ ի՞նչ ենք ընթրում այսօր։ Ընթրիքին ես ձուկ եմ ուզում։'
  }
];
