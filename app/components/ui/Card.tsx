"use client";

import { memo, type ReactNode, type CSSProperties } from "react";
import styled from "styled-components";

const StyledCard = styled.div`
  background: ${({ theme }) => theme.colors.card};
  border-radius: ${({ theme }) => theme.radii.md};
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  border: 1px solid ${({ theme }) => theme.colors.border}80;
  padding: 1.5rem;
`;

interface CardProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export const Card = memo(function Card({ children, className, style }: CardProps) {
  return <StyledCard className={className} style={style}>{children}</StyledCard>;
});
