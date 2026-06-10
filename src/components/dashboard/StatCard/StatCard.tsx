import { Card } from "@/components/ui";
import { cn } from "@/lib/utils";
import styles from "./StatCard.module.css";

type IconVariant = "primary" | "orange" | "yellow" | "success";

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  iconVariant?: IconVariant;
}

export function StatCard({ icon, label, value, iconVariant = "primary" }: StatCardProps) {
  return (
    <Card compact>
      <div className={styles.inner}>
        <div
          className={cn(
            styles.iconWrap,
            iconVariant === "orange" && styles.iconOrange,
            iconVariant === "yellow" && styles.iconYellow,
            iconVariant === "success" && styles.iconSuccess,
            iconVariant === "primary" && styles.iconPrimary,
          )}
        >
          {icon}
        </div>
        <div>
          <p className={styles.label}>{label}</p>
          <p className={styles.value}>{value}</p>
        </div>
      </div>
    </Card>
  );
}
