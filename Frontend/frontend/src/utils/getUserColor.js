const USER_COLOR_VARS = [
  "var(--user-color-1)",
  "var(--user-color-2)",
  "var(--user-color-3)",
  "var(--user-color-4)",
  "var(--user-color-5)",
  "var(--user-color-6)",
  "var(--user-color-7)",
  "var(--user-color-8)",
];

export const getUserColor = (email = "") => {
  const normalized = String(email).trim().toLowerCase();
  if (!normalized) return USER_COLOR_VARS[0];

  let hash = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }

  return USER_COLOR_VARS[hash % USER_COLOR_VARS.length];
};
