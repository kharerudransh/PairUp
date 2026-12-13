export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  EDITOR: "/editor/:id",
  JOIN_EDITOR: "/join/editor/:token",
};

export const HOME_ANCHORS = {
  FEATURES: "features",
  HOW_IT_WORKS: "how-it-works",
};

export const getEditorPath = (id) => `/editor/${id}`;

export const getSafeRedirect = (rawRedirect, fallback = ROUTES.DASHBOARD) => {
  if (
    typeof rawRedirect === "string" &&
    rawRedirect.startsWith("/") &&
    !rawRedirect.startsWith("//")
  ) {
    return rawRedirect;
  }
  return fallback;
};

export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: "/api/auth/register",
    LOGIN: "/api/auth/login",
    GET_ME: "/api/auth/getMe",
    LOGOUT: "/api/auth/logout",
    GOOGLE: "/api/auth/google",
  },
  EDITOR: {
    CREATE: "/api/editor/create",
    LIST: "/api/editor/owned",
    BY_ID: (id) => `/api/editor/${id}`,
    JOIN: (token) => `/api/editor/join/${token}`,
  },
};
