"use client";

import { Input } from "./ui/Input";
import { Card } from "./ui/Card";
import { Text } from "./ui/Text";

interface SettingsProps {
  apiKey: string;
  setApiKey: (key: string) => void;
  model: string;
  setModel: (model: string) => void;
}

export function Settings({ apiKey, setApiKey, model, setModel }: SettingsProps) {
  return (
    <Card className="w-full max-w-2xl mx-auto animate-in">
      <Text variant="subheading" className="mb-4">
        🔧 Settings
      </Text>
      <div className="flex flex-col gap-4">
        <Input
          label="OpenRouter API Key"
          type="password"
          placeholder="sk-or-..."
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
        />
        <Input
          label="Model"
          placeholder="openai/gpt-4o"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />
        <Text variant="caption">
          Get your API key from{" "}
          <a
            href="https://openrouter.ai/keys"
            target="_blank"
            rel="noopener noreferrer"
            className="text-school-primary hover:underline font-medium"
          >
            openrouter.ai/keys
          </a>
        </Text>
      </div>
    </Card>
  );
}
