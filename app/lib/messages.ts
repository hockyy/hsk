export const messages = {
  header: {
    title: "HSK Flashcards",
    dictionary: "Dictionary",
    settings: "Settings",
  },
  flashCard: {
    generating: "Generating...",
    regenerate: "Regenerate",
    fillWithAI: "Fill with AI",
    changeImage: "Change Image",
    addImage: "Add Image",
    next: "Next",
    save: "Save",
    cancel: "Cancel",
    imageUrlPlaceholder: "Paste image URL...",
    apiKeyHint: "Open {settings} to add your OpenRouter API key",
    wordsInDictionary: (count: number) =>
      `${count} word${count !== 1 ? "s" : ""} in dictionary`,
  },
  dictionaryUpload: {
    title: "Upload Your Dictionary",
    dropHint: "Drop a .txt file here or click to browse",
    formatHint: "One Chinese word per line",
    chooseFile: "Choose File",
  },
  wordContent: {
    meaning: "Meaning",
    exampleSentences: "Example Sentences",
    similarWords: "Similar Words",
    imageAlt: "Word illustration",
  },
  settings: {
    title: "Settings",
    apiKeyLabel: "OpenRouter API Key",
    modelLabel: "Model",
    apiKeyHint: "Get your API key from",
    apiKeyLinkText: "openrouter.ai/keys",
    apiKeyLinkUrl: "https://openrouter.ai/keys",
  },
} as const;
