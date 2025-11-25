import { createNavigationContainerRef } from '@react-navigation/native';
import { RootStackParamList } from '../types/type';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

export function navigate(name: keyof RootStackParamList, params?: any) {
  if (navigationRef.isReady()) {
    navigationRef.reset({ index: 0, routes: [{ name, params }] });
  }
}



let logoutFn: (() => Promise<void>) | null = null;

export const setLogoutFunction = (fn: () => Promise<void>) => {
  logoutFn = fn;
};

export const triggerLogout = async () => {
  if (logoutFn) {
    await logoutFn();
  }
};
