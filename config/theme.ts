/**
 * Mirrors the CSS variables in app/globals.css.
 * Terracotta is decorative. It is below 4.5:1 on limestone and is not a text color.
 */
export const theme = {
  background: "#F5F3ED",
  surface: "#FFFFFF",
  foreground: "#202521",
  primary: "#163D32",
  primaryForeground: "#FFFFFF",
  border: "#DCD8CE",
  muted: "#555E56",
  accent: "#A66B43",
  ink: "#1B2420",
  forestMuted: "#D5DDD6",
  status: {
    included: { text: "#0E4A38", surface: "#E5F0EA" },
    clarification: { text: "#6B3E0B", surface: "#F8EBD4" },
    unpriced: { text: "#1A3654", surface: "#E4EAF2" },
    outside: { text: "#3A403C", surface: "#ECEAE4" },
  },
  danger: { text: "#7F1D1D", surface: "#F8E8E4" },
} as const;
