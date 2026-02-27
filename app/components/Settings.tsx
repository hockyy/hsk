"use client";

import styled from "styled-components";
import { Input } from "./ui/Input";
import { Card } from "./ui/Card";
import { Text } from "./ui/Text";
import { messages } from "../lib/messages";

const SettingsForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const Link = styled.a`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 500;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

interface SettingsProps {
  apiKey: string;
  setApiKey: (key: string) => void;
  model: string;
  setModel: (model: string) => void;
}

export function Settings({ apiKey, setApiKey, model, setModel }: SettingsProps) {
  const t = messages.settings;

  return (
    <Card style={{ width: "100%", maxWidth: "42rem", margin: "0 auto" }}>
      <Text variant="subheading" style={{ marginBottom: "1rem" }}>
        🔧 {t.title}
      </Text>
      <SettingsForm>
        <Input
          label={t.apiKeyLabel}
          type="password"
          placeholder="sk-or-..."
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
        />
        <Input
          label={t.modelLabel}
          placeholder="openai/gpt-4o"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />
        <Text variant="caption">
          {t.apiKeyHint}{" "}
          <Link href={t.apiKeyLinkUrl} target="_blank" rel="noopener noreferrer">
            {t.apiKeyLinkText}
          </Link>
        </Text>
      </SettingsForm>
    </Card>
  );
}
