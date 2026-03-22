import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { resetToLogin, triggerLogout } from '../helpers/navigationService';

const api = axios.create({
  baseURL: 'http://192.168.1.3:4000/api/v1/minta-fresh',
  // baseURL: 'https://api.mintafresh.com/api/v1/minta-fresh',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Avoid multiple logout triggers during simultaneous 401s
let isGlobalLoggingOut = false;

// Attach token
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('deliveryToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle Response Errors (Unauthorized Interceptor)
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status;

    if (status === 401) {
      if (!isGlobalLoggingOut) {
        isGlobalLoggingOut = true;
        console.log('⛔ Delivery Unauthorized — performing global logout');

        try {
          await triggerLogout();
          resetToLogin();
        } catch (e) {
          console.error('Logout failed during 401 intercept:', e);
        } finally {
          // Reset flag after a delay to allow redirection to settle
          setTimeout(() => { isGlobalLoggingOut = false; }, 5000);
        }
      }
    }

    return Promise.reject(error);
  }
);

export default api;
