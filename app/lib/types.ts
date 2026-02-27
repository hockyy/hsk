export interface WordContent {
  meaning: string;
  imageURL: string;
  exampleSentences: string[];
  similarWords: string[];
}

export type WordContentMap = Record<string, WordContent>;
