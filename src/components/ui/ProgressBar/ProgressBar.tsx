import { cn } from "@/lib/utils";
import styles from "./ProgressBar.module.css";

interface ProgressBarProps {
  value: number;
  className?: string;
  variant?: "success" | "primary";
}

export function ProgressBar({ value, className, variant = "success" }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className={cn(styles.track, className)}>
      <div
        className={cn(styles.bar, variant === "primary" && styles.barPrimary)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
