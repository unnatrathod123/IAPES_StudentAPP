import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Platform } from 'react-native';

// Determine the base URL based on platform and environment
const getBaseUrl = () => {
    // If an environment variable is provided, use it
    if (process.env.EXPO_PUBLIC_API_URL) {
        return process.env.EXPO_PUBLIC_API_URL;
    }

    // Default for Android Emulator
    if (Platform.OS === 'android') {
        return 'http://192.168.1.18:8000/api';
    }

    // Default for iOS Simulator
    if (Platform.OS === 'ios') {
        return 'http://192.168.1.18:8000/api';
    }

    // Fallback (for physical devices without EXPO_PUBLIC_API_URL set, this likely won't work out of the box, 
    // it's highly recommended to set EXPO_PUBLIC_API_URL to your machine's local IP)
    return 'http://192.168.1.18:8000/api';
};

export const API_BASE_URL = getBaseUrl();

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    },
});

// Add an interceptor to inject the token into requests
api.interceptors.request.use(
    async (config) => {
        try {
            const token = await AsyncStorage.getItem('auth_token');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (error) {
            console.error('Error fetching token from storage:', error);
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;