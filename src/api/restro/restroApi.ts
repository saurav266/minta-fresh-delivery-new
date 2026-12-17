
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { RESTRO_API_BASE_URL } from "../../constants/config";

const restroApi = axios.create({
  baseURL: RESTRO_API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

restroApi.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("restroDeliveryToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default restroApi;
