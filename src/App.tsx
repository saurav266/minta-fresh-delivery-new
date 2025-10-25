import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import StackNavigation from './navigation/Stack'
import AuthProvider from './context/AuthContext'

const App = () => {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <StackNavigation />
      </AuthProvider>
    </SafeAreaProvider>
  )
}

export default App

const styles = StyleSheet.create({})