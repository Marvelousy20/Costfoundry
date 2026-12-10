import assert from "node:assert/strict";
import test from "node:test";
import { theme } from "./theme.ts";

function linear(channel: number) {
  const value = channel / 255;
  return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function luminance(hex: string) {
  const value = Number.parseInt(hex.slice(1), 16);
  const red = linear((value >> 16) & 255);
  const green = linear((value >> 8) & 255);
  const blue = linear(value & 255);
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(foreground: string, background: string) {
  const lighter = Math.max(luminance(foreground), luminance(background));
  const darker = Math.min(luminance(foreground), luminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

const pairs: Array<[string, string, string]> = [
  [theme.foreground, theme.background, "body on limestone"],
  [theme.muted, theme.background, "muted on limestone"],
  [theme.muted, theme.surface, "muted on white"],
  [theme.primaryForeground, theme.primary, "button label"],
  [theme.background, theme.primary, "limestone on forest"],
  [theme.forestMuted, theme.primary, "secondary on forest"],
  [theme.background, theme.ink, "footer text"],
  [theme.status.included.text, theme.status.included.surface, "included"],
  [theme.status.included.text, theme.surface, "included on white"],
  [theme.status.clarification.text, theme.status.clarification.surface, "clarification"],
  [theme.status.unpriced.text, theme.status.unpriced.surface, "unpriced"],
  [theme.status.outside.text, theme.status.outside.surface, "outside"],
  [theme.danger.text, theme.surface, "error"],
];

test("text pairs meet WCAG AA contrast", () => {
  for (const [foreground, background, label] of pairs) {
    assert.ok(contrast(foreground, background) >= 4.5, label);
  }
});
