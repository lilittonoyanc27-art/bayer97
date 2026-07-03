export interface WordPair {
  id: number;
  spanish: string; // with article, e.g. "el teléfono"
  spanishNoArticle: string; // e.g. "teléfono"
  article: 'el' | 'la';
  armenian: string; // Armenian translation, e.g. "հեռախոս"
}

export interface MultipleChoiceQuestion {
  id: number;
  word: string; // spanish word
  correctAnswer: string; // armenian translation
  options: string[]; // 3 options
}

export interface ArticleQuestion {
  id: number;
  wordNoArticle: string; // e.g. "montaña"
  correctAnswer: 'el' | 'la';
}

export interface SentenceQuestion {
  id: number;
  sentenceBefore: string; // e.g. "Yo como "
  sentenceAfter: string; // e.g. " en el desayuno."
  correctAnswer: string; // e.g. "el huevo"
  options: string[]; // 3 options, e.g. ["el huevo", "la llave", "el sombrero"]
  translation: string; // Russian translation of the sentence for context
}

export interface DialogueLine {
  id: number;
  speaker: 'Carlos' | 'Anna';
  avatar: string;
  textBefore: string;
  textAfter: string;
  blankId: number;
  correctAnswer: string; // e.g. "el almuerzo"
  options: string[]; // list of Spanish choices
  translation: string; // Russian translation of the sentence
}
