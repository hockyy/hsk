interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`bg-school-card rounded-[var(--school-radius)] shadow-lg
        border border-school-border/50 p-6 ${className}`}
    >
      {children}
    </div>
  );
}
