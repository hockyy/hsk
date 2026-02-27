"use client";

import { useCallback, useState } from "react";
import styled from "styled-components";
import { useOpenRouter } from "@hocky/easy-router";
import { Header } from "./components/Header";
import { Settings } from "./components/Settings";
import { DictionaryUpload } from "./components/DictionaryUpload";
import { FlashCard } from "./components/FlashCard";
import { useDictionary } from "./hooks/useDictionary";
import { useWordContent } from "./hooks/useWordContent";

const PageWrapper = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.cream};
`;

const ContentColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 0 1rem 2rem;
`;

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

  const handleFillWithAI = useCallback(() => {
    if (currentWord) fillWithAI(currentWord);
  }, [currentWord, fillWithAI]);

  const handleAddImage = useCallback(
    (url: string) => {
      if (currentWord) updateImageURL(currentWord, url);
    },
    [currentWord, updateImageURL],
  );

  const handleLoadDictionary = useCallback(
    (text: string) => {
      loadDictionary(text);
      setShowUpload(false);
    },
    [loadDictionary],
  );

  return (
    <PageWrapper>
      <ContentColumn>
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
          <DictionaryUpload onLoad={handleLoadDictionary} />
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
            onFillWithAI={handleFillWithAI}
            onAddImage={handleAddImage}
            onNext={nextWord}
          />
        )}
      </ContentColumn>
    </PageWrapper>
  );
}
