// app/_layout.tsx
import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import '../global.css'; // NativeWind setup
import { AppStateContext } from '../hooks/useAppState';

const queryClient = new QueryClient();

// Custom IAPES Dark Theme matching your asset profile
const IapesDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: '#0a0c10',
    card: '#111318',
    text: '#e8eaf0',
    border: '#1e2130',
    primary: '#a05ce0', // Student Purple Accent
  },
};

export default function RootLayout() {
  const [isOffline, setIsOffline] = useState(false);

  return (
    <AppStateContext.Provider value={{ isOffline, setIsOffline }}>
      <QueryClientProvider client={queryClient}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="profile" />
          <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
        </Stack>
        {/* <NetworkStatusOverlay /> */}
        <StatusBar style="light" />
      </QueryClientProvider>
    </AppStateContext.Provider>
  );
}