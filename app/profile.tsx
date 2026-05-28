import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'nativewind';
import React, { useState } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppState } from '../hooks/useAppState';

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colorScheme, setColorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const setIsDark = (val: boolean) => setColorScheme(val ? 'dark' : 'light');

  const { isOffline, setIsOffline } = useAppState();
  const [isEncrypted, setIsEncrypted] = useState(true);

  return (
    <ScrollView
      className="flex-1 bg-[#f4f5f9] dark:bg-[#0a0c10] px-5"
      style={{ paddingTop: insets.top > 0 ? insets.top + 20 : 60 }}
    >
      {/* Header */}
      <View className="mb-6 flex-row items-center">
        <TouchableOpacity
          onPress={() => router.replace('/(tabs)')}
          className="mr-4 h-10 w-10 bg-white dark:bg-[#111318] rounded-full items-center justify-center border border-[#e5e7eb] dark:border-[#1e2130]"
        >
          <Feather name="arrow-left" size={20} color={isDark ? '#ffffff' : '#111318'} />
        </TouchableOpacity>
        <View>
          <Text className="text-2xl font-bold text-[#111318] dark:text-white tracking-tight">Student Profile</Text>
        </View>
      </View>

      {/* Simulator Profile Panel */}
      <View className="bg-white dark:bg-[#111318] rounded-2xl p-5 mb-6 shadow-sm border border-transparent dark:border-[#1e2130]">

        {/* Profile Avatar Centered */}
        <View className="items-center mb-6 mt-2">
          <View className="h-20 w-20 rounded-full bg-[#f4f5f9] dark:bg-[#0a0c10] items-center justify-center border-2 border-[#a05ce0]/30 shadow-sm dark:shadow-none relative">
            <Text className="text-[#a05ce0] font-bold text-2xl">U</Text>
            <View className="absolute bottom-0 right-1 h-5 w-5 bg-[#5ce0a0] rounded-full border-2 border-white dark:border-[#111318]" />
          </View>
        </View>

        <Text className="text-xs font-mono tracking-widest text-[#5a6080] mb-4 uppercase">Edit Simulator Profile</Text>

        <View className="mb-4">
          <Text className="text-[10px] font-mono text-[#5a6080] mb-2 uppercase">Student Name</Text>
          <TextInput
            className="border border-[#e5e7eb] dark:border-[#1e2130] rounded-xl px-4 py-3 text-base text-[#111318] dark:text-white bg-[#f9fafb] dark:bg-[#0a0c10]"
            value="Unnat"
            editable={false}
          />
        </View>

        <View>
          <Text className="text-[10px] font-mono text-[#5a6080] mb-2 uppercase">Cohort / Class</Text>
          <TextInput
            className="border border-[#e5e7eb] dark:border-[#1e2130] rounded-xl px-4 py-3 text-base text-[#111318] dark:text-white bg-[#f9fafb] dark:bg-[#0a0c10]"
            value="IAPES-B2026"
            editable={false}
          />
        </View>
      </View>


      <View className="flex-row justify-between items-center mb-4">
        <TouchableOpacity className="w-full flex-row justify-center items-center bg-[#f55a5a] dark:bg-[#f55a5a] rounded-xl px-4 py-3 text-base text-[#111318] dark:text-white bg-[#f9fafb] dark:bg-[#0a0c10]" onPress={() => router.push('/')}>
          <Text className="text-base font-bold text-[#111318] dark:text-white mb-1">Sign Out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
