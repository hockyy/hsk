"use client";

import { Text } from "./ui/Text";
import type { WordContent } from "../lib/types";

interface WordContentDisplayProps {
  content: WordContent;
}

export function WordContentDisplay({ content }: WordContentDisplayProps) {
  return (
    <div className="flex flex-col gap-5 mt-4 w-full text-left">
      {content.imageURL && (
        <div className="flex justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={content.imageURL}
            alt="Word illustration"
            className="max-h-48 rounded-xl object-cover border border-school-border shadow-sm"
          />
        </div>
      )}

      <div className="bg-school-cream/60 rounded-xl px-5 py-3 border border-school-border/50">
        <Text variant="label" className="mb-1">
          Meaning
        </Text>
        <Text variant="body" className="text-lg">
          {content.meaning}
        </Text>
      </div>

      {content.exampleSentences.length > 0 && (
        <div>
          <Text variant="label" className="mb-2 block">
            Example Sentences
          </Text>
          <ul className="flex flex-col gap-2">
            {content.exampleSentences.map((sentence, i) => (
              <li
                key={i}
                className="bg-school-cream/60 rounded-xl px-5 py-3 border border-school-border/50"
              >
                <Text variant="body">{sentence}</Text>
              </li>
            ))}
          </ul>
        </div>
      )}

      {content.similarWords.length > 0 && (
        <div>
          <Text variant="label" className="mb-2 block">
            Similar Words
          </Text>
          <div className="flex flex-wrap gap-2">
            {content.similarWords.map((word, i) => (
              <span
                key={i}
                className="inline-block bg-school-primary/15 text-school-primary-hover
                  font-semibold px-3.5 py-1.5 rounded-full text-sm"
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
