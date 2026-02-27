"use client";

import { useStore } from "@hocky/easy-router";
import { useCallback, useEffect, useState } from "react";

export function useDictionary() {
  const [words, setWords] = useStore<string[]>("hsk-dictionary", []);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const hasDictionary = words.length > 0;
  const currentWord =
    currentIndex >= 0 && currentIndex < words.length
      ? words[currentIndex]
      : null;

  const loadDictionary = useCallback(
    (text: string) => {
      const parsed = text
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0);
      const unique = [...new Set(parsed)];
      setWords(unique);
      if (unique.length > 0) {
        setCurrentIndex(Math.floor(Math.random() * unique.length));
      }
    },
    [setWords],
  );

  const nextWord = useCallback(() => {
    if (words.length === 0) return;
    if (words.length === 1) {
      setCurrentIndex(0);
      return;
    }
    let next: number;
    do {
      next = Math.floor(Math.random() * words.length);
    } while (next === currentIndex);
    setCurrentIndex(next);
  }, [words.length, currentIndex]);

  useEffect(() => {
    if (hasDictionary && currentIndex === -1) {
      setCurrentIndex(Math.floor(Math.random() * words.length));
    }
  }, [hasDictionary, currentIndex, words.length]);

  const clearDictionary = useCallback(() => {
    setWords([]);
    setCurrentIndex(-1);
  }, [setWords]);

  return {
    words,
    currentWord,
    currentIndex,
    hasDictionary,
    totalWords: words.length,
    loadDictionary,
    nextWord,
    clearDictionary,
  };
}
