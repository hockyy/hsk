"use client";

import { memo } from "react";
import styled from "styled-components";
import { Text } from "./ui/Text";
import { messages } from "../lib/messages";
import type { WordContent } from "../lib/types";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-top: 1rem;
  width: 100%;
  text-align: left;
`;

const ImageWrapper = styled.div`
  display: flex;
  justify-content: center;
`;

const WordImage = styled.img`
  max-height: 12rem;
  border-radius: ${({ theme }) => theme.radii.xl};
  object-fit: cover;
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
`;

const ContentBlock = styled.div`
  background: ${({ theme }) => theme.colors.cream}99;
  border-radius: ${({ theme }) => theme.radii.xl};
  padding: 0.75rem 1.25rem;
  border: 1px solid ${({ theme }) => theme.colors.border}80;
`;

const SentenceList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  list-style: none;
  padding: 0;
  margin: 0;
`;

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
`;

const Tag = styled.span`
  display: inline-block;
  background: ${({ theme }) => theme.colors.primary}26;
  color: ${({ theme }) => theme.colors.primaryHover};
  font-weight: 600;
  padding: 0.375rem 0.875rem;
  border-radius: 9999px;
  font-size: 0.875rem;
`;

interface WordContentDisplayProps {
  content: WordContent;
}

export const WordContentDisplay = memo(function WordContentDisplay({
  content,
}: WordContentDisplayProps) {
  const t = messages.wordContent;

  return (
    <Container>
      {content.imageURL && (
        <ImageWrapper>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <WordImage src={content.imageURL} alt={t.imageAlt} />
        </ImageWrapper>
      )}

      <ContentBlock>
        <Text variant="label" style={{ marginBottom: "0.25rem", display: "block" }}>
          {t.meaning}
        </Text>
        <Text variant="body" style={{ fontSize: "1.125rem" }}>
          {content.meaning}
        </Text>
      </ContentBlock>

      {content.exampleSentences.length > 0 && (
        <div>
          <Text variant="label" style={{ marginBottom: "0.5rem", display: "block" }}>
            {t.exampleSentences}
          </Text>
          <SentenceList>
            {content.exampleSentences.map((sentence, i) => (
              <ContentBlock as="li" key={i}>
                <Text variant="body">{sentence}</Text>
              </ContentBlock>
            ))}
          </SentenceList>
        </div>
      )}

      {content.similarWords.length > 0 && (
        <div>
          <Text variant="label" style={{ marginBottom: "0.5rem", display: "block" }}>
            {t.similarWords}
          </Text>
          <TagList>
            {content.similarWords.map((word, i) => (
              <Tag key={i}>{word}</Tag>
            ))}
          </TagList>
        </div>
      )}
    </Container>
  );
});
