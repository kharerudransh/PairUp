import { useEffect, useRef } from "react";
import * as monaco from "monaco-editor";
import { getLanguageMeta } from "@/constants/languages";
import { PAIRUP_MONACO_THEME, setupMonaco } from "@/lib/monacoTheme";

const EDITOR_OPTIONS = {
  fontFamily: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
  fontSize: 14,
  lineHeight: 22,
  tabSize: 2,
  minimap: { enabled: false },
  scrollBeyondLastLine: false,
  automaticLayout: true,
  padding: { top: 16, bottom: 16 },
  smoothScrolling: true,
  cursorSmoothCaretAnimation: "on",
  renderLineHighlight: "line",
  wordWrap: "on",
};

const CodeEditor = ({ language, onMount }) => {
  const containerRef = useRef(null);
  const editorInstanceRef = useRef(null);
  const onMountRef = useRef(onMount);
  const initialLanguageRef = useRef(getLanguageMeta(language).monacoId);

  useEffect(() => {
    onMountRef.current = onMount;
  }, [onMount]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    setupMonaco(monaco);

    const editor = monaco.editor.create(container, {
      value: "",
      language: initialLanguageRef.current,
      theme: PAIRUP_MONACO_THEME,
      ...EDITOR_OPTIONS,
    });

    editorInstanceRef.current = editor;
    onMountRef.current?.(editor);

    return () => {
      onMountRef.current?.(null);
      editorInstanceRef.current = null;
      const model = editor.getModel();
      editor.dispose();
      if (model && !model.isDisposed()) {
        model.dispose();
      }
    };
  }, []);

  useEffect(() => {
    const editor = editorInstanceRef.current;
    if (!editor) return;

    const model = editor.getModel();
    if (!model || model.isDisposed()) return;

    const nextLanguage = getLanguageMeta(language).monacoId;
    if (model.getLanguageId() !== nextLanguage) {
      monaco.editor.setModelLanguage(model, nextLanguage);
    }
  }, [language]);

  return (
    <div
      ref={containerRef}
      aria-label="Collaborative code editor"
      className="relative h-full w-full flex-1 bg-background"
    />
  );
};

export default CodeEditor;
