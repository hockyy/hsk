"use client";

import { useCallback, useRef } from "react";
import styled from "styled-components";
import { Card } from "./ui/Card";
import { Text } from "./ui/Text";
import { Button } from "./ui/Button";
import { messages } from "../lib/messages";

const DropZone = styled.div`
  border: 2px dashed ${({ theme }) => theme.colors.primary}66;
  border-radius: 1rem;
  padding: 3rem;
  cursor: pointer;
  transition: border-color 200ms, background 200ms;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary}b3;
    background: ${({ theme }) => theme.colors.primary}0d;
  }
`;

const Emoji = styled.span`
  font-size: 3rem;
  display: block;
  margin-bottom: 1rem;
`;

const DropHintText = styled(Text)`
  color: ${({ theme }) => theme.colors.textLight};
  margin-bottom: 1rem;
`;

const HiddenInput = styled.input`
  display: none;
`;

interface DictionaryUploadProps {
  onLoad: (text: string) => void;
}

export function DictionaryUpload({ onLoad }: DictionaryUploadProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const t = messages.dictionaryUpload;

  const handleFile = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result;
        if (typeof text === "string") onLoad(text);
      };
      reader.readAsText(file);
    },
    [onLoad],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile],
  );

  return (
    <Card style={{ width: "100%", maxWidth: "42rem", margin: "0 auto", textAlign: "center" }}>
      <DropZone
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => fileRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && fileRef.current?.click()}
      >
        <HiddenInput
          ref={fileRef}
          type="file"
          accept=".txt"
          onChange={handleChange}
        />
        <Emoji>📝</Emoji>
        <Text variant="heading" style={{ marginBottom: "0.5rem" }}>
          {t.title}
        </Text>
        <DropHintText variant="body">
          {t.dropHint}
        </DropHintText>
        <Text variant="caption">{t.formatHint}</Text>
        <div style={{ marginTop: "1.5rem" }}>
          <Button
            variant="primary"
            size="lg"
            onClick={(e) => {
              e.stopPropagation();
              fileRef.current?.click();
            }}
          >
            {t.chooseFile}
          </Button>
        </div>
      </DropZone>
    </Card>
  );
}
