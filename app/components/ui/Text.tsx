export type TextVariant =
  | "chinese"
  | "heading"
  | "subheading"
  | "body"
  | "caption"
  | "label";

const variantClasses: Record<TextVariant, string> = {
  chinese:
    "text-[var(--school-chinese-size)] font-bold text-school-text leading-tight",
  heading: "text-[var(--school-heading-size)] font-bold text-school-text",
  subheading: "text-lg font-semibold text-school-text",
  body: "text-[var(--school-body-size)] text-school-text",
  caption: "text-[var(--school-caption-size)] text-school-text-light",
  label: "text-xs font-semibold uppercase tracking-wider text-school-text-lighter",
};

const defaultTags: Record<TextVariant, keyof React.JSX.IntrinsicElements> = {
  chinese: "h1",
  heading: "h2",
  subheading: "h3",
  body: "p",
  caption: "p",
  label: "span",
};

interface TextProps {
  variant?: TextVariant;
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

export function Text({
  variant = "body",
  children,
  className = "",
  as,
}: TextProps) {
  const Tag = (as ?? defaultTags[variant]) as React.ElementType;
  return <Tag className={`${variantClasses[variant]} ${className}`}>{children}</Tag>;
}
