
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { COMMON_IDENTITY_API_BASE_URL } from "../constants/config";

const commonIdentityApi = axios.create({
  baseURL: COMMON_IDENTITY_API_BASE_URL,
  timeout: 30000,
});

commonIdentityApi.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("commonIdentityToken");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Let Axios set the correct multipart boundary for FormData.
  if (typeof FormData !== "undefined" && config.data instanceof FormData) {
    config.headers.delete?.("Content-Type");

    if (config.headers.set) {
      config.headers.set("Content-Type", "multipart/form-data");
    } else {
      delete (config.headers as any)["Content-Type"];
      (config.headers as any)["Content-Type"] = "multipart/form-data";
    }
  } else {
    config.headers["Content-Type"] = "application/json";
  }

  return config;
});

export default commonIdentityApi;
