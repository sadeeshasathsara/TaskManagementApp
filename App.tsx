import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ToastHost from './src/components/Toast/Toast';
import { AuthProvider } from './src/context/AuthContext';
import { TaskProvider } from './src/context/TaskContext';
import { ToastProvider } from './src/context/ToastContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <ToastProvider>
        <AuthProvider>
          <TaskProvider>
            <AppNavigator />
            <ToastHost />
          </TaskProvider>
        </AuthProvider>
      </ToastProvider>
    </SafeAreaProvider>
  );
}
