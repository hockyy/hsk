"use client";

import { Text } from "./ui/Text";
import { Button } from "./ui/Button";

interface HeaderProps {
  onSettingsToggle: () => void;
  onReupload: () => void;
  hasDictionary: boolean;
  settingsOpen: boolean;
}

export function Header({
  onSettingsToggle,
  onReupload,
  hasDictionary,
  settingsOpen,
}: HeaderProps) {
  return (
    <header className="flex items-center justify-between w-full max-w-2xl mx-auto py-4">
      <div className="flex items-center gap-3">
        <span className="text-3xl" role="img" aria-label="books">
          📚
        </span>
        <Text variant="heading">HSK Flashcards</Text>
      </div>
      <div className="flex items-center gap-2">
        {hasDictionary && (
          <Button variant="ghost" size="sm" onClick={onReupload}>
            📖 Dictionary
          </Button>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={onSettingsToggle}
          className={settingsOpen ? "!bg-school-primary/10 !border-school-primary/30" : ""}
        >
          ⚙️ Settings
        </Button>
      </div>
    </header>
  );
}
