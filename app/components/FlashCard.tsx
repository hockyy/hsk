"use client";

import { useState } from "react";
import { Card } from "./ui/Card";
import { Text } from "./ui/Text";
import { Button } from "./ui/Button";
import { Input } from "./ui/Input";
import { WordContentDisplay } from "./WordContent";
import type { WordContent } from "../lib/types";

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

  const handleImageSubmit = () => {
    if (imageURL.trim()) {
      onAddImage(imageURL.trim());
      setShowImageInput(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <div className="flex flex-col items-center gap-2 py-4">
        <Text variant="label">
          {totalWords} word{totalWords !== 1 ? "s" : ""} in dictionary
        </Text>

        <Text variant="chinese" className="py-6 select-all text-center">
          {word}
        </Text>

        {content && <WordContentDisplay content={content} />}

        {error && (
          <div className="w-full bg-red-50 border border-red-200 rounded-xl px-4 py-3 mt-2">
            <Text variant="caption" className="!text-school-danger">
              {error}
            </Text>
          </div>
        )}

        {showImageInput && (
          <div className="w-full flex gap-2 mt-2">
            <div className="flex-1">
              <Input
                placeholder="Paste image URL..."
                value={imageURL}
                onChange={(e) => setImageURL(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleImageSubmit()}
              />
            </div>
            <Button variant="secondary" size="sm" onClick={handleImageSubmit}>
              Save
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowImageInput(false)}
            >
              Cancel
            </Button>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-center gap-3 mt-4 w-full">
          <Button
            variant="primary"
            onClick={onFillWithAI}
            disabled={isLoading || !hasApiKey}
            title={!hasApiKey ? "Set your API key in Settings first" : undefined}
          >
            {isLoading
              ? "✨ Generating..."
              : content
                ? "🔄 Regenerate"
                : "✨ Fill with AI"}
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              setImageURL(content?.imageURL ?? "");
              setShowImageInput(!showImageInput);
            }}
          >
            🖼️ {content?.imageURL ? "Change Image" : "Add Image"}
          </Button>
          <Button variant="accent" onClick={onNext} disabled={isLoading}>
            ➡️ Next
          </Button>
        </div>

        {!hasApiKey && (
          <Text variant="caption" className="mt-2">
            Open <strong>Settings</strong> to add your OpenRouter API key
          </Text>
        )}
      </div>
    </Card>
  );
}
