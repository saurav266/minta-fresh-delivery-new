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
  token: string | null;              // Delivery guy token
  deliveryId: string | null;         // Delivery guy ID
  fcmToken: string | null;           // Firebase token
  isAuthenticated: boolean;          // ✅ Whether user is logged in
  loading: boolean;                  // Whether session is being restored
  login: (deliveryId: string, token: string) => Promise<void>;
  logout: () => Promise<void>;
  setFcmToken: (token: string) => Promise<void>;
  setAuthStatus: (status: boolean) => Promise<void>; // ✅ Independent control
}

const DeliveryAuthContext = createContext<DeliveryAuthContextType | undefined>(
  undefined
);

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [deliveryId, setDeliveryId] = useState<string | null>(null);
  const [fcmToken, setFcmTokenState] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLogoutFunction(logout); // 🔥 expose logout globally
  });
  

  // 🔹 Restore delivery guy session on app start
  useEffect(() => {
    const loadAuthData = async () => {
      try {
        const [
          storedToken,
          storedDeliveryId,
          storedFcmToken,
          storedIsAuthenticated,
        ] = await Promise.all([
          AsyncStorage.getItem('deliveryToken'),
          AsyncStorage.getItem('deliveryId'),
          AsyncStorage.getItem('deliveryFcmToken'),
          AsyncStorage.getItem('deliveryIsAuthenticated'),
        ]);

        if (storedToken) setToken(storedToken);
        if (storedDeliveryId) setDeliveryId(storedDeliveryId);
        if (storedFcmToken) setFcmTokenState(storedFcmToken);
        if (storedIsAuthenticated === 'true') setIsAuthenticated(true);
      } catch (error) {
        console.error('Failed to load delivery auth data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadAuthData();
  }, []);

  // 🔹 Login → Save deliveryId + Token
  const login = async (newDeliveryId: string, newToken: string) => {
    try {
      setDeliveryId(newDeliveryId);
      setToken(newToken);
      await AsyncStorage.multiSet([
        ['deliveryId', newDeliveryId],
        ['deliveryToken', newToken],
      ]);
    } catch (error) {
      console.error('Failed to save delivery login data:', error);
    }
  };

  // 🔹 Save FCM Token
  const setFcmToken = async (newFcmToken: string) => {
    try {
      setFcmTokenState(newFcmToken);
      await AsyncStorage.setItem('deliveryFcmToken', newFcmToken);
    } catch (error) {
      console.error('Failed to save delivery FCM token:', error);
    }
  };

  // 🔹 Manually set authentication status
  const setAuthStatus = async (status: boolean) => {
    try {
      setIsAuthenticated(status);
      await AsyncStorage.setItem('deliveryIsAuthenticated', status ? 'true' : 'false');
    } catch (error) {
      console.error('Failed to update authentication status:', error);
    }
  };

  // 🔹 Logout → Clear all data
  const logout = async () => {
    try {
      setToken(null);
      setDeliveryId(null);
      setFcmTokenState(null);
      setIsAuthenticated(false);
      await AsyncStorage.multiRemove([
        'deliveryToken',
        'deliveryId',
        'deliveryFcmToken',
        'deliveryIsAuthenticated',
      ]);
    } catch (error) {
      console.error('Failed to clear delivery auth data:', error);
    }
  };

  return (
    <DeliveryAuthContext.Provider
      value={{
        token,
        deliveryId,
        fcmToken,
        isAuthenticated,
        loading,
        login,
        logout,
        setFcmToken,
        setAuthStatus, // ✅ Exposed function
      }}
    >
      {children}
    </DeliveryAuthContext.Provider>
  );
};

// 🔹 Custom Hook
export const useAuth = () => {
  const context = useContext(DeliveryAuthContext);
  if (context === undefined) {
    throw new Error('useDeliveryAuth must be used within DeliveryAuthProvider');
  }
  return context;
};

export default AuthProvider;
