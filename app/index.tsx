import { Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useColorScheme } from 'nativewind';
import { useState } from 'react';
import { ActivityIndicator, Alert, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import api from './services/api';

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleLogin = async () => {
    let isValid = true;

    if (!username.trim()) {
      setUsernameError('Username or email is required');
      isValid = false;
    } else {
      setUsernameError('');
    }

    if (!password) {
      setPasswordError('Password is required');
      isValid = false;
    } else {
      setPasswordError('');
    }

    if (!isValid) return;

    setLoading(true);
    let success = false;
    try {
      const response = await api.post('/login', {
        email: username.trim(),
        password: password,
      });

      if (response.data.token) {
        await AsyncStorage.setItem('auth_token', response.data.token);
        await AsyncStorage.setItem('user_data', JSON.stringify(response.data.user));
        success = true;
        router.replace('/(tabs)');
      } else {
        Alert.alert('Login Failed', 'Invalid response from server.');
      }
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to connect to the server. Please check your network or try again later.';
      Alert.alert('Login Error', message);
    } finally {
      if (!success) {
        setLoading(false);
      }
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-[#f4f5f9] dark:bg-[#0a0c10]"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: insets.top > 0 ? insets.top + 40 : 80, paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header Section */}
        <View className="mb-12 mt-10">
          <View className="h-16 w-16 bg-[#a05ce0]/10 rounded-2xl items-center justify-center mb-6">
            <Feather name="book-open" size={32} color="#a05ce0" />
          </View>
          <Text className="text-3xl font-bold text-[#111318] dark:text-white tracking-tight mb-2">Welcome Back!</Text>
          <Text className="text-base text-[#5a6080]">Sign in to access your IAPES student portal and academic evaluations.</Text>
        </View>

        {/* Form Section */}
        <View className="space-y-5">
          {/* Email / Username */}
          <View>
            <Text className="text-[10px] font-mono text-[#5a6080] mb-2 uppercase tracking-widest">Username / Email ID</Text>
            <View className={`flex-row items-center border rounded-xl px-4 bg-white dark:bg-[#111318] ${usernameError ? 'border-red-500 dark:border-red-500' : 'border-[#e5e7eb] dark:border-[#1e2130] focus:border-[#a05ce0] dark:focus:border-[#a05ce0]'}`}>
              <Feather name="user" size={18} color={usernameError ? "#ef4444" : "#5a6080"} />
              <TextInput
                className="flex-1 py-4 px-3 text-base text-[#111318] dark:text-white"
                placeholder="Enter your username or email"
                placeholderTextColor="#5a6080"
                value={username}
                onChangeText={(text) => {
                  setUsername(text);
                  if (usernameError) setUsernameError('');
                }}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>
            {usernameError ? (
              <Text className="text-red-500 text-xs mt-1 ml-1">{usernameError}</Text>
            ) : null}
          </View>

          {/* Password */}
          <View className="mt-5">
            <Text className="text-[10px] font-mono text-[#5a6080] mb-2 uppercase tracking-widest">Password</Text>
            <View className={`flex-row items-center border rounded-xl px-4 bg-white dark:bg-[#111318] ${passwordError ? 'border-red-500 dark:border-red-500' : 'border-[#e5e7eb] dark:border-[#1e2130] focus:border-[#a05ce0] dark:focus:border-[#a05ce0]'}`}>
              <Feather name="lock" size={18} color={passwordError ? "#ef4444" : "#5a6080"} />
              <TextInput
                className="flex-1 py-4 px-3 text-base text-[#111318] dark:text-white"
                placeholder="Enter your password"
                placeholderTextColor="#5a6080"
                value={password}
                onChangeText={(text) => {
                  setPassword(text);
                  if (passwordError) setPasswordError('');
                }}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)} className="p-2">
                <Feather name={showPassword ? "eye" : "eye-off"} size={18} color="#5a6080" />
              </TouchableOpacity>
            </View>
            {passwordError ? (
              <Text className="text-red-500 text-xs mt-1 ml-1">{passwordError}</Text>
            ) : null}
          </View>

          <TouchableOpacity className="items-end mt-3 mb-8">
            <Text className="text-sm font-bold text-[#a05ce0]">Forgot Password?</Text>
          </TouchableOpacity>

          {/* Login Button */}
          <TouchableOpacity
            className="bg-[#a05ce0] rounded-xl py-4 items-center justify-center shadow-sm shadow-[#a05ce0]/30 flex-row"
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" className="mr-2" />
            ) : null}
            <Text className="text-white font-bold text-lg">
              {loading ? 'Authenticating...' : 'Secure Login'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View className="mt-auto pt-10 items-center">
          <Text className="text-xs font-mono text-[#5a6080]">IAPES STUDENT SECURE PORTAL v1.0</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
