export const LANGUAGES = [
  { value: "javascript", label: "JavaScript", monacoId: "javascript" },
  { value: "python", label: "Python", monacoId: "python" },
  { value: "java", label: "Java", monacoId: "java" },
  { value: "c", label: "C", monacoId: "c" },
  { value: "cpp", label: "C++", monacoId: "cpp" },
];

export const LANGUAGE_MAP = Object.fromEntries(
  LANGUAGES.map((lang) => [lang.value, lang])
);

export const getLanguageMeta = (value) => {
  return (
    LANGUAGE_MAP[value] || {
      value,
      label: value || "Plain Text",
      monacoId: value || "plaintext",
    }
  );
};
