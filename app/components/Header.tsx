"use client";

import styled from "styled-components";
import { Text } from "./ui/Text";
import { Button } from "./ui/Button";
import { messages } from "../lib/messages";

const HeaderWrapper = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  max-width: 42rem;
  margin: 0 auto;
  padding: 1rem 0;
`;

const TitleGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const Logo = styled.span`
  font-size: 1.875rem;
`;

const ButtonGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SettingsButton = styled(Button)<{ $active: boolean }>`
  ${({ $active, theme }) =>
    $active &&
    `
    background: ${theme.colors.primary}1a;
    border-color: ${theme.colors.primary}4d;
  `}
`;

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
  const t = messages.header;

  return (
    <HeaderWrapper>
      <TitleGroup>
        <Logo role="img" aria-label="books">📚</Logo>
        <Text variant="heading">{t.title}</Text>
      </TitleGroup>
      <ButtonGroup>
        {hasDictionary && (
          <Button variant="ghost" size="sm" onClick={onReupload}>
            📖 {t.dictionary}
          </Button>
        )}
        <SettingsButton
          variant="ghost"
          size="sm"
          onClick={onSettingsToggle}
          $active={settingsOpen}
        >
          ⚙️ {t.settings}
        </SettingsButton>
      </ButtonGroup>
    </HeaderWrapper>
  );
}
