import { cn } from "@/lib/utils";
import styles from "./Button.module.css";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  align?: "center" | "start";
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  fullWidth,
  align = "center",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        styles.button,
        styles[variant],
        styles[size],
        fullWidth && styles.fullWidth,
        align === "start" && styles.alignStart,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
