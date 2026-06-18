import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'nativewind';
import React, { useState, useEffect } from 'react';
import { ScrollView, Text, TextInput, TouchableOpacity, View, ActivityIndicator, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAppState } from '../hooks/useAppState';
import api from './services/api';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colorScheme, setColorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';
  const setIsDark = (val: boolean) => setColorScheme(val ? 'dark' : 'light');

  const { isOffline, setIsOffline } = useAppState();
  const [isEncrypted, setIsEncrypted] = useState(true);
  
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get('/profile');
      if (response.data && response.data.student) {
        setProfileData(response.data);
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      Alert.alert('Error', 'Failed to load profile details.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      // Attempt to invalidate token on the backend
      try {
        await api.post('/logout');
      } catch (e) {
        console.warn('Backend logout failed or token already invalid', e);
      }
      
      // Clear local storage
      await AsyncStorage.removeItem('auth_token');
      await AsyncStorage.removeItem('user_data');
      
      // Redirect to login page
      router.replace('/');
    } catch (error) {
      console.error('Logout error:', error);
      Alert.alert('Error', 'Failed to sign out completely. Please try again.');
      setIsLoggingOut(false);
    }
  };

  const getInitials = (name: string) => {
    if (!name) return 'U';
    const words = name.trim().split(/\s+/);
    if (words.length > 1) {
      return (words[0][0] + words[words.length - 1][0]).toUpperCase();
    }
    return name.charAt(0).toUpperCase();
  };

  const studentName = profileData?.student?.first_name
    ? `${profileData.student.first_name} ${profileData.student.last_name || ''}`.trim()
    : profileData?.user?.name || 'Student';
  const programName = profileData?.student?.program?.name || profileData?.user?.program || 'N/A';
  const cohortName = profileData?.student?.cohort?.name || profileData?.user?.cohort || 'N/A';
  const cohortCode = profileData?.student?.cohort?.code || profileData?.user?.cohort_code || 'N/A';
  const institutionName = profileData?.student?.institution?.name || profileData?.user?.institution || 'N/A';
  const initials = getInitials(studentName);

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

      {/* Profile Panel */}
      <View className="bg-white dark:bg-[#111318] rounded-2xl p-5 mb-6 shadow-sm border border-transparent dark:border-[#1e2130]">
        {loading ? (
          <View className="py-10 items-center justify-center">
            <ActivityIndicator size="large" color="#a05ce0" />
            <Text className="text-[#5a6080] mt-4 font-mono text-xs uppercase tracking-widest">Loading Profile...</Text>
          </View>
        ) : (
          <>
            {/* Profile Avatar Centered */}
            <View className="items-center mb-6 mt-2">
              <View className="h-20 w-20 rounded-full bg-[#f4f5f9] dark:bg-[#0a0c10] items-center justify-center border-2 border-[#a05ce0]/30 shadow-sm dark:shadow-none relative">
                <Text className="text-[#a05ce0] font-bold text-2xl">{initials}</Text>
                <View className="absolute bottom-0 right-1 h-5 w-5 bg-[#5ce0a0] rounded-full border-2 border-white dark:border-[#111318]" />
              </View>
            </View>

            <Text className="text-xs font-mono tracking-widest text-[#5a6080] mb-4 uppercase">Profile Details</Text>

            <View className="mb-4">
              <Text className="text-[10px] font-mono text-[#5a6080] mb-2 uppercase">Student Name</Text>
              <TextInput
                className="border border-[#e5e7eb] dark:border-[#1e2130] rounded-xl px-4 py-3 text-base text-[#111318] dark:text-white bg-[#f9fafb] dark:bg-[#0a0c10]"
                value={studentName}
                editable={false}
              />
            </View>

            <View className="mb-4">
              <Text className="text-[10px] font-mono text-[#5a6080] mb-2 uppercase">Email Address</Text>
              <TextInput
                className="border border-[#e5e7eb] dark:border-[#1e2130] rounded-xl px-4 py-3 text-base text-[#111318] dark:text-white bg-[#f9fafb] dark:bg-[#0a0c10]"
                value={profileData?.user?.email || 'N/A'}
                editable={false}
              />
            </View>

            <View className="mb-4">
              <Text className="text-[10px] font-mono text-[#5a6080] mb-2 uppercase">Institution</Text>
              <TextInput
                className="border border-[#e5e7eb] dark:border-[#1e2130] rounded-xl px-4 py-3 text-base text-[#111318] dark:text-white bg-[#f9fafb] dark:bg-[#0a0c10]"
                value={institutionName}
                editable={false}
              />
            </View>

            <View className="mb-4">
              <Text className="text-[10px] font-mono text-[#5a6080] mb-2 uppercase">Program</Text>
              <TextInput
                className="border border-[#e5e7eb] dark:border-[#1e2130] rounded-xl px-4 py-3 text-base text-[#111318] dark:text-white bg-[#f9fafb] dark:bg-[#0a0c10]"
                value={programName}
                editable={false}
              />
            </View>

            <View>
              <Text className="text-[10px] font-mono text-[#5a6080] mb-2 uppercase">Cohort</Text>
              <TextInput
                className="border border-[#e5e7eb] dark:border-[#1e2130] rounded-xl px-4 py-3 text-base text-[#111318] dark:text-white bg-[#f9fafb] dark:bg-[#0a0c10]"
                value={`${cohortName} (${cohortCode})`}
                editable={false}
              />
            </View>
          </>
        )}
      </View>

      <View className="flex-row justify-between items-center mb-4">
        <TouchableOpacity 
          className="w-full flex-row justify-center items-center bg-[#f55a5a] dark:bg-[#f55a5a] rounded-xl px-4 py-3 opacity-90" 
          onPress={handleLogout}
          disabled={isLoggingOut}
        >
          {isLoggingOut ? (
            <ActivityIndicator color="white" className="mr-2" />
          ) : null}
          <Text className="text-base font-bold text-white mb-1">
            {isLoggingOut ? 'Signing Out...' : 'Sign Out'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
