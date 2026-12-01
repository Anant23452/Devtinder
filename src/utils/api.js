import axios from "axios";

export const getApiErrorMessage = (error, fallback = "Unable to complete the request. Please try again.") => {
  const data = error?.response?.data;
  if (typeof data === "string" && data.trim()) return data;
  if (typeof data?.message === "string" && data.message.trim()) return data.message;
  if (typeof data?.msg === "string" && data.msg.trim()) return data.msg;
  return fallback;
};

export const createApiClient = (onUnauthorized = () => {}) => {
  const client = axios.create({ withCredentials: true });
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      const path = new URL(error.config?.url || "/", "http://localhost").pathname;
      const isCredentialForm = /\/(login|signup)\/?$/.test(path);
      if (error.response?.status === 401 && !isCredentialForm) onUnauthorized();
      return Promise.reject(error);
    }
  );
  return client;
};

let unauthorizedHandler;
export const setUnauthorizedHandler = (handler) => { unauthorizedHandler = handler; };

export default createApiClient(() => unauthorizedHandler?.());
