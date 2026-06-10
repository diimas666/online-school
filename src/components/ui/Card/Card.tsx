import { cn } from "@/lib/utils";
import styles from "./Card.module.css";

interface CardProps {
  className?: string;
  children: React.ReactNode;
  compact?: boolean;
  tight?: boolean;
  interactive?: boolean;
  center?: boolean;
  relative?: boolean;
  onClick?: () => void;
}

export function Card({
  className,
  onClick,
  children,
  compact,
  tight,
  interactive,
  center,
  relative,
}: CardProps) {
  return (
    <div
      className={cn(
        styles.card,
        compact && styles.compact,
        tight && styles.tight,
        interactive && styles.interactive,
        center && styles.center,
        relative && styles.relative,
        className,
      )}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
