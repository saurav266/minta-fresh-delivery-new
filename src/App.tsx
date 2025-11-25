import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import AuthProvider from './context/AuthContext'
import StackNavigation from './navigation/Stack'

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
    <SafeAreaProvider>
      <AuthProvider>
        <StackNavigation />
      </AuthProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  )
}

export default App
