import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import AppTabs from '@/components/app-tabs';

export default function TabLayout() {
  return (
    // The root layout wires up global providers once for every screen in the app.
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <AppTabs />
    </SafeAreaProvider>
  );
}
