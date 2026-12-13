const readCssVar = (name) => {
  if (typeof window === "undefined") return "";
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
};

export const getSceneThemePalette = () => ({
  surface: readCssVar("--color-surface"),
  surfaceRaised: readCssVar("--color-surface-raised"),
  border: readCssVar("--color-border"),
  text: readCssVar("--color-text"),
  textMuted: readCssVar("--color-text-muted"),
  accent: readCssVar("--color-accent"),
  success: readCssVar("--color-success"),
  userColors: [
    readCssVar("--user-color-1"),
    readCssVar("--user-color-2"),
    readCssVar("--user-color-3"),
    readCssVar("--user-color-4"),
    readCssVar("--user-color-5"),
    readCssVar("--user-color-6"),
    readCssVar("--user-color-7"),
    readCssVar("--user-color-8"),
  ],
});
