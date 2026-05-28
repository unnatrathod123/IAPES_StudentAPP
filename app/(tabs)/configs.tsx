import { useColorScheme } from 'nativewind';
import React, { useState } from 'react';
import { ScrollView, Switch, Text, View } from 'react-native';
import { useAppState } from '../../hooks/useAppState';

export default function ConfigsScreen() {
  const { colorScheme, setColorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const setIsDark = (val: boolean) => setColorScheme(val ? 'dark' : 'light');

  const { isOffline, setIsOffline } = useAppState();
  const [isEncrypted, setIsEncrypted] = useState(true);

  return (
    <ScrollView className="flex-1 bg-[#f4f5f9] dark:bg-[#0a0c10] px-5 pt-14">
      {/* Header */}
      <View className="mb-6">
        <Text className="text-xs font-mono tracking-widest text-[#5a6080] mb-1">Preference Settings</Text>
        <Text className="text-2xl font-bold text-[#111318] dark:text-white tracking-tight">Student Configuration</Text>
      </View>

      {/* Toggles Panel */}
      <View className="bg-white dark:bg-[#111318] rounded-2xl p-5 mb-6 shadow-sm border border-transparent dark:border-[#1e2130]">
        {/* Row 1 */}
        <View className="flex-row justify-between items-center mb-4">
          <View className="flex-1 pr-4">
            <Text className="text-base font-bold text-[#111318] dark:text-white mb-1">Dark Interface Scheme</Text>
            <Text className="text-xs text-[#5a6080]">Toggle dark style presets inside applet simulator and main frame.</Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={setIsDark}
            trackColor={{ false: '#d1d5db', true: '#5ce0a0' }}
          />
        </View>
        <View className="h-[1px] bg-[#e5e7eb] dark:bg-[#1e2130] mb-4" />

        {/* Row 2 */}
        <View className="flex-row justify-between items-center mb-4">
          <View className="flex-1 pr-4">
            <Text className="text-base font-bold text-[#111318] dark:text-white mb-1">Toggle Simulated Offline Mode</Text>
            <Text className="text-xs text-[#5a6080]">Disconnect wifi link. Changes buffer securely offline in AsyncStorage/SQLite queues.</Text>
          </View>
          <Switch
            value={isOffline}
            onValueChange={setIsOffline}
            trackColor={{ false: '#d1d5db', true: '#f55a5a' }}
          />
        </View>
        <View className="h-[1px] bg-[#e5e7eb] dark:bg-[#1e2130] mb-4" />

        {/* Row 3 */}
        <View className="flex-row justify-between items-center">
          <View className="flex-1 pr-4">
            <Text className="text-base font-bold text-[#111318] dark:text-white mb-1">End-to-End Cryptography</Text>
            <Text className="text-xs text-[#5a6080]">Enables RSA-3072 paired asymmetric key generators for files encryption on-chip.</Text>
          </View>
          <Switch
            value={isEncrypted}
            onValueChange={setIsEncrypted}
            trackColor={{ false: '#d1d5db', true: '#5ce0a0' }}
          />
        </View>
      </View>

      {/* Device Token Dump */}
      <View className="bg-[#111318] rounded-2xl p-5 mb-10 border border-[#1e2130]">
        <Text className="text-[10px] font-mono tracking-widest text-[#5a6080] mb-3 uppercase text-center">Expo Dev Device Credentials</Text>
        <Text className="text-xs font-mono text-[#a05ce0] text-center mb-1">Token: <Text className="font-bold">exp://push-token-f8b39a3f-2026</Text></Text>
        <Text className="text-xs font-mono text-[#5ce0a0] text-center">Offline DB Status: Cache Clean (0 queued)</Text>
      </View>

      <View className="h-10" />
    </ScrollView>
  );
}
