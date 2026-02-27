"use client";

import { useState } from "react";
import { useOpenRouter } from "@hocky/easy-router";
import { Header } from "./components/Header";
import { Settings } from "./components/Settings";
import { DictionaryUpload } from "./components/DictionaryUpload";
import { FlashCard } from "./components/FlashCard";
import { useDictionary } from "./hooks/useDictionary";
import { useWordContent } from "./hooks/useWordContent";

export default function Home() {
  const [showSettings, setShowSettings] = useState(false);
  const [showUpload, setShowUpload] = useState(false);

  const { apiKey, setApiKey, model, setModel, getModel } = useOpenRouter({
    defaultModel: "openai/gpt-4o",
  });

  const {
    currentWord,
    hasDictionary,
    totalWords,
    loadDictionary,
    nextWord,
  } = useDictionary();

  const {
    getContent,
    fillWithAI,
    updateImageURL,
    isLoading,
    error,
  } = useWordContent(getModel);

  const content = currentWord ? getContent(currentWord) : null;

  return (
    <div className="min-h-screen bg-school-cream">
      <div className="flex flex-col gap-4 px-4 pb-8">
        <Header
          onSettingsToggle={() => setShowSettings((v) => !v)}
          onReupload={() => setShowUpload((v) => !v)}
          hasDictionary={hasDictionary}
          settingsOpen={showSettings}
        />

        {showSettings && (
          <Settings
            apiKey={apiKey}
            setApiKey={setApiKey}
            model={model}
            setModel={setModel}
          />
        )}

        {(!hasDictionary || showUpload) && (
          <DictionaryUpload
            onLoad={(text) => {
              loadDictionary(text);
              setShowUpload(false);
            }}
          />
        )}

        {hasDictionary && currentWord && (
          <FlashCard
            key={currentWord}
            word={currentWord}
            content={content}
            isLoading={isLoading}
            error={error}
            totalWords={totalWords}
            hasApiKey={!!apiKey}
            onFillWithAI={() => fillWithAI(currentWord)}
            onAddImage={(url) => updateImageURL(currentWord, url)}
            onNext={nextWord}
          />
        )}
      </div>
    </div>
  );
}
