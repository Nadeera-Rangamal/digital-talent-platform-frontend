import axios, { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { toast } from 'react-toastify';
import { defaultConfig } from "../configs/common";

const axiosInstance = axios.create({
  baseURL: `${defaultConfig.BASE_API_URL}`, 

  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const authToken = localStorage.getItem('authToken');
    if (authToken) {
      config.headers.Authorization = `Bearer ${authToken}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 401) {
        toast.error('Session expired. Please log in again.');
        localStorage.removeItem('authToken');
        window.location.href = '/';
      } else if (error.response?.status === 403) {
        toast.error('Access forbidden. You do not have permission.');
        window.location.href = '/';
      } else if (error.response?.status === 500) {
        toast.error('Internal Server Error. Please try again later.');
      }
    } else if (error instanceof Error) {
      toast.error('An unexpected error occurred: ' + error.message);
    } else {
      toast.error('An unexpected error occurred');
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
