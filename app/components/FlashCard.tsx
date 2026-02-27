"use client";

import { useState } from "react";
import styled from "styled-components";
import { Card } from "./ui/Card";
import { Text } from "./ui/Text";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { WordContentDisplay } from "./WordContent";
import { messages } from "../lib/messages";
import type { WordContent } from "../lib/types";

const FlashCardInner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 0;
`;

const ChineseWordWrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 1.5rem 0;
`;

const ChineseWord = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.chinese};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.1;
  user-select: all;
  text-align: center;
  padding: 1.25rem 2.5rem;
  border-radius: 1rem;
  background: ${({ theme }) => theme.colors.chineseHighlight}99;
  border: 1px solid ${({ theme }) => theme.colors.primary}26;
  letter-spacing: 0.05em;
  text-shadow: 3px 3px 6px ${({ theme }) => theme.colors.chineseShadow};
`;

const ErrorBox = styled.div`
  width: 100%;
  background: ${({ theme }) => theme.colors.dangerLight};
  border: 1px solid ${({ theme }) => theme.colors.dangerLightBorder};
  border-radius: ${({ theme }) => theme.radii.xl};
  padding: 0.75rem 1rem;
  margin-top: 0.5rem;
`;

const ImageInputRow = styled.div`
  width: 100%;
  display: flex;
  gap: 0.5rem;
  margin-top: 0.5rem;
`;

const ErrorText = styled(Text)`
  color: ${({ theme }) => theme.colors.danger};
`;

const ActionBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1rem;
  width: 100%;
`;

interface FlashCardProps {
  word: string;
  content: WordContent | null;
  isLoading: boolean;
  error: string | null;
  totalWords: number;
  hasApiKey: boolean;
  onFillWithAI: () => void;
  onAddImage: (url: string) => void;
  onNext: () => void;
}

export function FlashCard({
  word,
  content,
  isLoading,
  error,
  totalWords,
  hasApiKey,
  onFillWithAI,
  onAddImage,
  onNext,
}: FlashCardProps) {
  const [showImageInput, setShowImageInput] = useState(false);
  const [imageURL, setImageURL] = useState(content?.imageURL ?? "");
  const t = messages.flashCard;

  const handleImageSubmit = () => {
    if (imageURL.trim()) {
      onAddImage(imageURL.trim());
      setShowImageInput(false);
    }
  };

  return (
    <Card style={{ width: "100%", maxWidth: "42rem", margin: "0 auto" }}>
      <FlashCardInner>
        <Text variant="label">
          {t.wordsInDictionary(totalWords)}
        </Text>

        <ChineseWordWrapper>
          <ChineseWord>{word}</ChineseWord>
        </ChineseWordWrapper>

        {content && <WordContentDisplay content={content} />}

        {error && (
          <ErrorBox>
            <ErrorText variant="caption">
              {error}
            </ErrorText>
          </ErrorBox>
        )}

        {showImageInput && (
          <ImageInputRow>
            <div style={{ flex: 1 }}>
              <Input
                placeholder={t.imageUrlPlaceholder}
                value={imageURL}
                onChange={(e) => setImageURL(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleImageSubmit()}
              />
            </div>
            <Button variant="secondary" size="sm" onClick={handleImageSubmit}>
              {t.save}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowImageInput(false)}
            >
              {t.cancel}
            </Button>
          </ImageInputRow>
        )}

        <ActionBar>
          <Button
            variant="primary"
            onClick={onFillWithAI}
            disabled={isLoading || !hasApiKey}
            title={!hasApiKey ? t.apiKeyHint : undefined}
          >
            {isLoading
              ? `✨ ${t.generating}`
              : content
                ? `🔄 ${t.regenerate}`
                : `✨ ${t.fillWithAI}`}
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              setImageURL(content?.imageURL ?? "");
              setShowImageInput(!showImageInput);
            }}
          >
            🖼️ {content?.imageURL ? t.changeImage : t.addImage}
          </Button>
          <Button variant="accent" onClick={onNext} disabled={isLoading}>
            ➡️ {t.next}
          </Button>
        </ActionBar>

        {!hasApiKey && (
          <Text variant="caption" style={{ marginTop: "0.5rem" }}>
            {t.apiKeyHint}
          </Text>
        )}
      </FlashCardInner>
    </Card>
  );
}
