import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { navigate, triggerLogout } from '../helpers/navigationService';

const api = axios.create({
  // baseURL: 'http://10.160.248.106:4000/api/v1/minta-fresh',
  baseURL: 'https://api.mintafresh.com/api/v1/minta-fresh',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});


// Attach token
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('deliveryToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      console.log('⛔ Delivery Unauthorized — logging out');

      await triggerLogout();  // global logout
      navigate('Login');      // go to login screen
    }

    return Promise.reject(error);
  }
);

export default api;
