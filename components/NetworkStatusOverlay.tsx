import React from 'react';
import { View, Text } from 'react-native';
import { useAppState } from '../hooks/useAppState';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function NetworkStatusOverlay() {
  const { isOffline } = useAppState();
  const insets = useSafeAreaInsets();

  return (
    <View 
      className="absolute right-6 flex-row items-center pointer-events-none z-50" 
      style={{ top: insets.top > 0 ? insets.top + 8 : 45 }}
    >
      {isOffline ? (
        <View className="flex-row items-center border border-[#f55a5a]/30 bg-[#f55a5a]/10 px-2 py-0.5 rounded">
          <Feather name="wifi-off" size={10} color="#f55a5a" />
          <Text className="text-[10px] font-bold text-[#f55a5a] ml-1 uppercase">Offline</Text>
        </View>
      ) : (
        <View className="flex-row items-center border border-[#5ce0a0]/30 bg-[#5ce0a0]/10 px-2 py-0.5 rounded">
          <Text className="text-[10px] font-bold text-[#5ce0a0] uppercase">Connected</Text>
        </View>
      )}
    </View>
  );
}
