import editorWorker from "monaco-editor/editor/editor.worker.js?worker";
import cssWorker from "monaco-editor/language/css/css.worker.js?worker";
import htmlWorker from "monaco-editor/language/html/html.worker.js?worker";
import jsonWorker from "monaco-editor/language/json/json.worker.js?worker";
import tsWorker from "monaco-editor/language/typescript/ts.worker.js?worker";

export const PAIRUP_MONACO_THEME = "pairup-dark";

let isInitialized = false;

export const definePairUpMonacoTheme = (monaco) => {
  monaco.editor.defineTheme(PAIRUP_MONACO_THEME, {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "71717A", fontStyle: "italic" },
      { token: "keyword", foreground: "818CF8" },
      { token: "string", foreground: "34D399" },
      { token: "number", foreground: "FBBF24" },
      { token: "type", foreground: "38BDF8" },
      { token: "function", foreground: "C4B5FD" },
    ],
    colors: {
      "editor.background": "#0A0A0B",
      "editor.foreground": "#FAFAFA",
      "editor.lineHighlightBackground": "#111113",
      "editor.selectionBackground": "#6366F140",
      "editor.inactiveSelectionBackground": "#6366F122",
      "editorCursor.foreground": "#6366F1",
      "editorLineNumber.foreground": "#52525B",
      "editorLineNumber.activeForeground": "#A1A1AA",
      "editorIndentGuide.background1": "#27272A",
      "editorIndentGuide.activeBackground1": "#3F3F46",
      "editorWidget.background": "#18181B",
      "editorWidget.border": "#27272A",
      "editorSuggestWidget.background": "#18181B",
      "editorSuggestWidget.border": "#27272A",
      "editorSuggestWidget.selectedBackground": "#27272A",
      "editorBracketMatch.background": "#6366F133",
      "editorBracketMatch.border": "#6366F1",
      "scrollbarSlider.background": "#27272A80",
      "scrollbarSlider.hoverBackground": "#3F3F46B0",
      "scrollbarSlider.activeBackground": "#52525B",
    },
  });
};

export const setupMonaco = (monaco) => {
  if (isInitialized) return;
  isInitialized = true;

  if (typeof self !== "undefined" && !self.MonacoEnvironment) {
    self.MonacoEnvironment = {
      getWorker(_, label) {
        if (label === "json") return new jsonWorker();
        if (label === "css" || label === "scss" || label === "less") {
          return new cssWorker();
        }
        if (label === "html" || label === "handlebars" || label === "razor") {
          return new htmlWorker();
        }
        if (label === "typescript" || label === "javascript") {
          return new tsWorker();
        }
        return new editorWorker();
      },
    };
  }

  definePairUpMonacoTheme(monaco);
};
