import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AuthProvider from './context/AuthContext';
import StackNavigation from './navigation/Stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { COLORS } from './themes/theme';
import { WebSocketProvider } from './context/WebSocketContext';

const queryClient = new QueryClient();

const App = () => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <QueryClientProvider client={queryClient}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <StatusBar
          barStyle={isDarkMode ? 'light-content' : 'dark-content'}
          backgroundColor={COLORS.background}
          translucent
        />
        <SafeAreaProvider>
          <AuthProvider>
            <WebSocketProvider>
              <StackNavigation />
            </WebSocketProvider>
          </AuthProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </QueryClientProvider>
  );
};

export default App;
