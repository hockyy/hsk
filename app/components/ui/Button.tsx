"use client";

import { type ButtonHTMLAttributes } from "react";
import styled, { css } from "styled-components";

export type ButtonVariant = "primary" | "secondary" | "accent" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

const sizeStyles: Record<ButtonSize, ReturnType<typeof css>> = {
  sm: css`padding: 0.375rem 1rem; font-size: 0.875rem;`,
  md: css`padding: 0.625rem 1.5rem; font-size: 1rem;`,
  lg: css`padding: 0.75rem 2rem; font-size: 1.125rem;`,
};

const variantStyles: Record<ButtonVariant, ReturnType<typeof css>> = {
  primary: css`
    background: ${({ theme }) => theme.colors.primary};
    color: white;
    border-bottom: 4px solid ${({ theme }) => theme.colors.primaryBorder};
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.primaryHover};
      box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
    }
    &:active:not(:disabled) { border-bottom-width: 0; margin-top: 4px; }
  `,
  secondary: css`
    background: ${({ theme }) => theme.colors.secondary};
    color: white;
    border-bottom: 4px solid ${({ theme }) => theme.colors.secondaryBorder};
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.secondaryHover};
      box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
    }
    &:active:not(:disabled) { border-bottom-width: 0; margin-top: 4px; }
  `,
  accent: css`
    background: ${({ theme }) => theme.colors.accent};
    color: white;
    border-bottom: 4px solid ${({ theme }) => theme.colors.accentBorder};
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.accentHover};
      box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
    }
    &:active:not(:disabled) { border-bottom-width: 0; margin-top: 4px; }
  `,
  ghost: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.text};
    border: 1px solid ${({ theme }) => theme.colors.border};
    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.border}80;
    }
  `,
  danger: css`
    background: ${({ theme }) => theme.colors.danger};
    color: white;
    border-bottom: 4px solid ${({ theme }) => theme.colors.dangerBorder};
    box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
    &:hover:not(:disabled) {
      background: ${({ theme }) => theme.colors.dangerHover};
    }
    &:active:not(:disabled) { border-bottom-width: 0; margin-top: 4px; }
  `,
};

interface StyledButtonProps {
  $variant: ButtonVariant;
  $size: ButtonSize;
}

const StyledButton = styled.button<StyledButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 600;
  border-radius: 9999px;
  transition: all 150ms ease;
  cursor: pointer;
  border: none;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  ${({ $size }) => sizeStyles[$size]}
  ${({ $variant }) => variantStyles[$variant]}
`;

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  return (
    <StyledButton $variant={variant} $size={size} {...props}>
      {children}
    </StyledButton>
  );
}
