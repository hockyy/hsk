"use client";

import { memo, type ReactNode } from "react";
import styled, { css } from "styled-components";

export type TextVariant =
  | "chinese"
  | "heading"
  | "subheading"
  | "body"
  | "caption"
  | "label";

const variantStyles: Record<TextVariant, ReturnType<typeof css>> = {
  chinese: css`
    font-size: ${({ theme }) => theme.fontSizes.chinese};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.1;
  `,
  heading: css`
    font-size: ${({ theme }) => theme.fontSizes.heading};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
  `,
  subheading: css`
    font-size: ${({ theme }) => theme.fontSizes.subheading};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
  `,
  body: css`
    font-size: ${({ theme }) => theme.fontSizes.body};
    color: ${({ theme }) => theme.colors.text};
  `,
  caption: css`
    font-size: ${({ theme }) => theme.fontSizes.caption};
    color: ${({ theme }) => theme.colors.textLight};
  `,
  label: css`
    font-size: ${({ theme }) => theme.fontSizes.label};
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: ${({ theme }) => theme.colors.textLighter};
  `,
};

const defaultTags: Record<TextVariant, keyof React.JSX.IntrinsicElements> = {
  chinese: "p",
  heading: "h2",
  subheading: "h3",
  body: "p",
  caption: "p",
  label: "span",
};

interface StyledTextProps {
  $variant: TextVariant;
}

const StyledText = styled.span<StyledTextProps>`
  ${({ $variant }) => variantStyles[$variant]}
`;

interface TextProps {
  variant?: TextVariant;
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: keyof React.JSX.IntrinsicElements;
}

export const Text = memo(function Text({
  variant = "body",
  children,
  className,
  style,
  as,
}: TextProps) {
  const tag = as ?? defaultTags[variant];
  return (
    <StyledText as={tag} $variant={variant} className={className} style={style}>
      {children}
    </StyledText>
  );
});
