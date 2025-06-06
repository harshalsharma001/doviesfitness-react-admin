import axios from "axios";
import { STATUS_CODES } from "../utils/statusCodes";
import { store } from "@/redux/store";
import { handleLoading, userLogoutClear } from "@/redux/slices/authSlice";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    device_type: import.meta.env.VITE_APP_DEVICE_TYPE,
    device_id: import.meta.env.VITE_APP_DEVICE_ID,
    device_token: import.meta.env.VITE_APP_DEVICE_TOKEN,
  },
});

// Dynamically get token from Redux store before every request
// apiInstance.interceptors.request.use(
//   (config) => {
//     store.dispatch(handleLoading(true));
//     const state = store.getState();
//     const token = state.auth?.authToken;
//     if (token) {
//       config.headers.authtoken = token;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

apiInstance.interceptors.request.use(
  (config) => {
    if (!config.skipLoader) {
      store.dispatch(handleLoading(true));
    }

    const token = store.getState()?.auth?.authToken;
    if (token) {
      config.headers.authtoken = token;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

apiInstance.interceptors.response.use(
  (response) => {
    store.dispatch(handleLoading(false));
    const code = response?.data.settings?.success;
    // in case of invalid authentication token
    if (code === STATUS_CODES.INVALID_TOKEN) {
      store.dispatch(userLogoutClear());
    }
    return response;
  },
  (error) => {
    if (error) {
      store.dispatch(handleLoading(false));
      return Promise.reject(error);
    }
  }
);

// API methods
export const getMethod = async (url, params, config = {}) => {
  const response = await apiInstance.get(url, { params, ...config });
  return response.data;
};

export const postMethod = async (url, data) => {
  const response = await apiInstance.post(url, data);
  return response.data;
};

export const putMethod = async (url, data) => {
  const response = await apiInstance.put(url, data);
  return response.data;
};

export const deleteMethod = async (url) => {
  const response = await apiInstance.delete(url);
  return response.data;
};

export const patchMethod = async (url, data) => {
  const response = await apiInstance.patch(url, data);
  return response.data;
};
