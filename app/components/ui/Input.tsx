"use client";

import { type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import styled from "styled-components";

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.375rem;
`;

const Label = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textLight};
`;

const baseInputStyles = `
  width: 100%;
  padding: 0.625rem 1rem;
  border-radius: var(--radius-sm, 0.75rem);
  border: 1px solid;
  background: white;
  transition: border-color 200ms, box-shadow 200ms;
  outline: none;
  font: inherit;
`;

const StyledInput = styled.input`
  ${baseInputStyles}
  border-color: ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  border-radius: ${({ theme }) => theme.radii.sm};

  &::placeholder {
    color: ${({ theme }) => theme.colors.textLighter};
  }

  &:focus {
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}66;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

const StyledTextArea = styled.textarea`
  ${baseInputStyles}
  border-color: ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.text};
  border-radius: ${({ theme }) => theme.radii.sm};
  resize: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textLighter};
  }

  &:focus {
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}66;
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, ...props }: InputProps) {
  return (
    <InputWrapper>
      {label && <Label>{label}</Label>}
      <StyledInput {...props} />
    </InputWrapper>
  );
}

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function TextArea({ label, ...props }: TextAreaProps) {
  return (
    <InputWrapper>
      {label && <Label>{label}</Label>}
      <StyledTextArea {...props} />
    </InputWrapper>
  );
}
