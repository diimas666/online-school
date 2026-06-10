export const colors = {
  primary: "#7C5CFC",
  primaryLight: "#EDE9FF",
  primaryHover: "#F1EFFF",

  success: "#4CAF50",
  successBright: "#58CC02",

  orange: "#FF6B35",
  yellow: "#F5A623",

  background: "#F4F6FB",
  surface: "#FFFFFF",

  text: "#1A1A2E",
  textSecondary: "#2D3748",
  textMuted: "#8A8AAA",

  border: "#E2E8F0",
  borderLight: "#E5E7EB",
} as const;

export type ColorKey = keyof typeof colors;
