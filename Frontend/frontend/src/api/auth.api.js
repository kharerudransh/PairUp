import api from "@/api/axios";
import { API_ENDPOINTS } from "@/constants/routes";

export const registerUser = async ({ name, email, password }) => {
  const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, {
    name,
    email,
    password,
  });
  return response.data;
};

export const loginUser = async ({ email, password }) => {
  const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, {
    email,
    password,
  });
  return response.data;
};

export const getMe = async () => {
  const response = await api.get(API_ENDPOINTS.AUTH.GET_ME);
  return response.data;
};

export const logoutUser = async () => {
  const response = await api.post(API_ENDPOINTS.AUTH.LOGOUT);
  return response.data;
};

export const getGoogleAuthUrl = () => {
  const baseUrl = import.meta.env.VITE_API_URL || "";
  return `${baseUrl}${API_ENDPOINTS.AUTH.GOOGLE}`;
};
