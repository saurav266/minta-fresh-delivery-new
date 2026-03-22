import { createNavigationContainerRef, CommonActions } from '@react-navigation/native';
import { RootStackParamList } from '../types/type';

export const navigationRef = createNavigationContainerRef<RootStackParamList>();

/**
 * 🔹 General Navigation Helper
 */
export function navigate(name: keyof RootStackParamList, params?: any) {
  if (navigationRef.isReady()) {
    // Correct usage for ContainerRef proxy
    navigationRef.dispatch(
      CommonActions.navigate(name as string, params)
    );
  }
}

/**
 * 🔹 Force Reset to Login screen and Clear All Stack
 * Used for logout or unauthorized redirection.
 */
export function resetToLogin() {
  if (navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  } else {
    // Defensive retry if ref is not quite ready
    setTimeout(() => {
      if (navigationRef.isReady()) {
        navigationRef.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      }
    }, 500);
  }
}

// 🔹 Global Logout Hooks
let logoutFn: (() => Promise<void>) | null = null;

export const setLogoutFunction = (fn: () => Promise<void>) => {
  logoutFn = fn;
};

export const triggerLogout = async () => {
  if (logoutFn) {
    try {
      await logoutFn();
    } catch (error) {
      console.error('[NavigationService] Error during triggerLogout callback:', error);
    }
  }
};
