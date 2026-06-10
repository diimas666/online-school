import { cn } from "@/lib/utils";
import styles from "./SectionHeader.module.css";

interface SectionHeaderProps {
  title: string;
  className?: string;
  withMargin?: boolean;
}

export function SectionHeader({ title, className, withMargin }: SectionHeaderProps) {
  return (
    <h2 className={cn(styles.header, withMargin && styles.marginBottom, className)}>
      {title}
    </h2>
  );
}
