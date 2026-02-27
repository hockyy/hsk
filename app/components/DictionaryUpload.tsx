"use client";

import { useCallback, useRef } from "react";
import { Card } from "./ui/Card";
import { Text } from "./ui/Text";
import { Button } from "./ui/Button";

interface DictionaryUploadProps {
  onLoad: (text: string) => void;
}

export function DictionaryUpload({ onLoad }: DictionaryUploadProps) {
  const fileRef = useRef<HTMLInputElement>(null);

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
    <Card className="w-full max-w-2xl mx-auto text-center">
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        className="border-2 border-dashed border-school-primary/40 rounded-2xl p-12
          hover:border-school-primary/70 hover:bg-school-primary/5 transition-colors cursor-pointer"
        onClick={() => fileRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && fileRef.current?.click()}
      >
        <input
          ref={fileRef}
          type="file"
          accept=".txt"
          className="hidden"
          onChange={handleChange}
        />
        <span className="text-5xl block mb-4">📝</span>
        <Text variant="heading" className="mb-2">
          Upload Your Dictionary
        </Text>
        <Text variant="body" className="text-school-text-light mb-4">
          Drop a .txt file here or click to browse
        </Text>
        <Text variant="caption">One Chinese word per line</Text>
        <div className="mt-6">
          <Button
            variant="primary"
            size="lg"
            onClick={(e) => {
              e.stopPropagation();
              fileRef.current?.click();
            }}
          >
            Choose File
          </Button>
        </div>
      </div>
    </Card>
  );
}
