// hooks/usePushNotifications.ts
import * as Notifications from 'expo-notifications';
import { useEffect } from 'react';
import { LogBox } from 'react-native';

// Expo Go SDK 53 automatically throws a warning when expo-notifications is imported
// because remote push functionality was removed. We suppress this purely informational warning.
LogBox.ignoreLogs(['expo-notifications: Android Push notifications']);

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export const usePushNotifications = () => {
  useEffect(() => {
    async function registerForPush() {
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;

      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }

      if (finalStatus !== 'granted') return;

      // In Expo Go SDK 53, fetching remote push tokens without an EAS build throws an internal warning/error.
      // Since this app currently uses local Mock Push (scheduleNotificationAsync), we can safely bypass this.
      /*
      try {
        const token = (await Notifications.getExpoPushTokenAsync({ projectId: '00000000-0000-0000-0000-000000000000' })).data;
        console.log('Expo Push Token:', token);
      } catch (error) {
        console.log('Failed to fetch Expo push token (expected in local dev without EAS config):', error);
      }
      */
    }

    registerForPush();
  }, []);
};