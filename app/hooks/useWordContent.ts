"use client";

import { useStore } from "@hocky/easy-router";
import { useCallback, useState } from "react";
import { generateText } from "ai";
import type { WordContent, WordContentMap } from "../lib/types";

function buildPrompt(word: string): string {
  return `You are a Chinese language learning assistant. Given the Chinese word/phrase "${word}", provide:
1. Its English meaning (concise, 1-2 sentences max)
2. 3 example sentences using this word (format each as "Chinese sentence | English translation")
3. 3-5 similar or related Chinese words/phrases

Respond ONLY with valid JSON in this exact format, no markdown, no extra text:
{"meaning":"English meaning","exampleSentences":["Chinese | English","Chinese | English","Chinese | English"],"similarWords":["word1","word2","word3"]}`;
}

export function useWordContent(getModel: () => ReturnType<ReturnType<typeof import("@hocky/easy-router").useOpenRouter>["getModel"]>) {
  const [contentMap, setContentMap] = useStore<WordContentMap>(
    "hsk-word-content",
    {},
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getContent = useCallback(
    (word: string): WordContent | null => contentMap[word] ?? null,
    [contentMap],
  );

  const saveContent = useCallback(
    (word: string, content: WordContent) => {
      setContentMap((prev: WordContentMap) => ({ ...prev, [word]: content }));
    },
    [setContentMap],
  );

  const updateImageURL = useCallback(
    (word: string, url: string) => {
      const defaults: WordContent = {
        meaning: "",
        exampleSentences: [],
        similarWords: [],
        imageURL: "",
      };
      setContentMap((prev: WordContentMap) => ({
        ...prev,
        [word]: { ...defaults, ...prev[word], imageURL: url },
      }));
    },
    [setContentMap],
  );

  const fillWithAI = useCallback(
    async (word: string) => {
      setIsLoading(true);
      setError(null);
      try {
        const { text } = await generateText({
          model: getModel(),
          prompt: buildPrompt(word),
        });
        const cleaned = text
          .replace(/```json\n?/g, "")
          .replace(/```\n?/g, "")
          .trim();
        const parsed = JSON.parse(cleaned);
        const content: WordContent = {
          meaning: parsed.meaning ?? "",
          imageURL: contentMap[word]?.imageURL ?? "",
          exampleSentences: parsed.exampleSentences ?? [],
          similarWords: parsed.similarWords ?? [],
        };
        saveContent(word, content);
        return content;
      } catch (e: unknown) {
        const msg =
          e instanceof Error ? e.message : "Failed to generate content";
        setError(msg);
        return null;
      } finally {
        setIsLoading(false);
      }
    },
    [getModel, contentMap, saveContent],
  );

  const deleteContent = useCallback(
    (word: string) => {
      setContentMap((prev: WordContentMap) => {
        const next = { ...prev };
        delete next[word];
        return next;
      });
    },
    [setContentMap],
  );

  return {
    getContent,
    saveContent,
    updateImageURL,
    fillWithAI,
    deleteContent,
    isLoading,
    error,
    setError,
  };
}
