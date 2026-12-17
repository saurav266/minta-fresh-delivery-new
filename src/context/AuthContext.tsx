
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setLogoutFunction } from '../helpers/navigationService';

interface DeliveryAuthContextType {
  // Existing Fresh authentication
  token: string | null;
  deliveryId: string | null;

  // Common Identity authentication
  commonIdentityToken: string | null;
  identityId: string | null;
  commonIdentityLogin: (
    identityId: string,
    token: string
  ) => Promise<void>;

  // Existing app state
  fcmToken: string | null;
  isAuthenticated: boolean;
  loading: boolean;

  // Existing functions
  login: (deliveryId: string, token: string) => Promise<void>;
  logout: () => Promise<void>;
  setFcmToken: (token: string) => Promise<void>;
  setAuthStatus: (status: boolean) => Promise<void>;
}

const DeliveryAuthContext = createContext<
  DeliveryAuthContextType | undefined
>(undefined);

const AuthProvider = ({ children }: { children: ReactNode }) => {
  // Fresh authentication
  const [token, setToken] = useState<string | null>(null);
  const [deliveryId, setDeliveryId] = useState<string | null>(null);

  // Common Identity authentication
  const [commonIdentityToken, setCommonIdentityToken] =
    useState<string | null>(null);
  const [identityId, setIdentityId] = useState<string | null>(null);

  // Existing app state
  const [fcmToken, setFcmTokenState] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Expose logout globally
  useEffect(() => {
    setLogoutFunction(logout);
  });

  // Restore all saved authentication data
  useEffect(() => {
    const loadAuthData = async () => {
      try {
        const [
          storedToken,
          storedDeliveryId,
          storedFcmToken,
          storedIsAuthenticated,
          storedCommonIdentityToken,
          storedIdentityId,
        ] = await Promise.all([
          AsyncStorage.getItem('deliveryToken'),
          AsyncStorage.getItem('deliveryId'),
          AsyncStorage.getItem('deliveryFcmToken'),
          AsyncStorage.getItem('deliveryIsAuthenticated'),
          AsyncStorage.getItem('commonIdentityToken'),
          AsyncStorage.getItem('identityId'),
        ]);

        if (storedToken) setToken(storedToken);
        if (storedDeliveryId) setDeliveryId(storedDeliveryId);
        if (storedFcmToken) setFcmTokenState(storedFcmToken);

        if (storedIsAuthenticated === 'true') {
          setIsAuthenticated(true);
        }

        if (storedCommonIdentityToken) {
          setCommonIdentityToken(storedCommonIdentityToken);
        }

        if (storedIdentityId) {
          setIdentityId(storedIdentityId);
        }
      } catch (error) {
        console.error('Failed to restore auth data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadAuthData();
  }, []);

  // Existing Fresh login
  const login = async (
    newDeliveryId: string,
    newToken: string
  ) => {
    try {
      await AsyncStorage.multiSet([
        ['deliveryId', newDeliveryId],
        ['deliveryToken', newToken],
      ]);

      setDeliveryId(newDeliveryId);
      setToken(newToken);
    } catch (error) {
      console.error('Failed to save delivery login data:', error);
      throw error;
    }
  };

  // Common Identity login
  const commonIdentityLogin = async (
    newIdentityId: string,
    newToken: string
  ) => {
    try {
      await AsyncStorage.multiSet([
        ['identityId', newIdentityId],
        ['commonIdentityToken', newToken],
      ]);

      setIdentityId(newIdentityId);
      setCommonIdentityToken(newToken);
    } catch (error) {
      console.error('Failed to save Common Identity login:', error);
      throw error;
    }
  };

  // Save FCM token
  const setFcmToken = async (newFcmToken: string) => {
    try {
      await AsyncStorage.setItem('deliveryFcmToken', newFcmToken);
      setFcmTokenState(newFcmToken);
    } catch (error) {
      console.error('Failed to save FCM token:', error);
      throw error;
    }
  };

  // Existing authentication status
  const setAuthStatus = async (status: boolean) => {
    try {
      await AsyncStorage.setItem(
        'deliveryIsAuthenticated',
        status ? 'true' : 'false'
      );

      setIsAuthenticated(status);
    } catch (error) {
      console.error('Failed to update authentication status:', error);
      throw error;
    }
  };

  // Logout all authentication sessions
  const logout = async () => {
    try {
      await AsyncStorage.multiRemove([
        'deliveryToken',
        'deliveryId',
        'deliveryFcmToken',
        'deliveryIsAuthenticated',
        'restroDeliveryToken',
        'commonIdentityToken',
        'identityId',
      ]);

      setToken(null);
      setDeliveryId(null);
      setCommonIdentityToken(null);
      setIdentityId(null);
      setFcmTokenState(null);
      setIsAuthenticated(false);
    } catch (error) {
      console.error('Failed to clear auth data:', error);
      throw error;
    }
  };

  return (
    <DeliveryAuthContext.Provider
      value={{
        token,
        deliveryId,
        commonIdentityToken,
        identityId,
        commonIdentityLogin,
        fcmToken,
        isAuthenticated,
        loading,
        login,
        logout,
        setFcmToken,
        setAuthStatus,
      }}
    >
      {children}
    </DeliveryAuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(DeliveryAuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used within AuthProvider'
    );
  }

  return context;
};

export default AuthProvider;
