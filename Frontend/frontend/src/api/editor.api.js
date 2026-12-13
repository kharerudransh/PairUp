import api from "@/api/axios";
import { API_ENDPOINTS } from "@/constants/routes";

export const createEditor = async ({ title, language }) => {
  const response = await api.post(API_ENDPOINTS.EDITOR.CREATE, {
    title,
    language,
  });
  return response.data;
};

export const getMyEditors = async () => {
  const response = await api.get(API_ENDPOINTS.EDITOR.LIST);
  return response.data;
};

export const getEditorById = async (id) => {
  const response = await api.get(API_ENDPOINTS.EDITOR.BY_ID(id));
  return response.data;
};

export const joinEditor = async (token) => {
  const response = await api.post(API_ENDPOINTS.EDITOR.JOIN(token));
  return response.data;
};
