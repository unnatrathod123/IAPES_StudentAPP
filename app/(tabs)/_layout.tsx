import { Feather } from '@expo/vector-icons';
import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { useColorScheme } from 'nativewind';

export default function TabLayout() {
  const { colorScheme } = useColorScheme();
  const isDark = colorScheme === 'dark';

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#a05ce0',
        tabBarInactiveTintColor: '#5a6080',
        tabBarStyle: {
          backgroundColor: isDark ? '#0a0c10' : '#ffffff',
          borderTopColor: isDark ? '#1e2130' : '#e5e7eb',
        },
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Feather size={24} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="schedules"
        options={{
          title: "Schedules",
          tabBarIcon: ({ color }) => <Feather size={24} name="calendar" color={color} />,
        }}
      />
      <Tabs.Screen
        name="submits"
        options={{
          title: "Submits",
          tabBarIcon: ({ color }) => <Feather size={24} name="check-square" color={color} />,
        }}
      />
      <Tabs.Screen
        name="alerts"
        options={{
          title: "Alerts",
          tabBarIcon: ({ color }) => <Feather size={24} name="bell" color={color} />,
        }}
      />
      <Tabs.Screen
        name="configs"
        options={{
          title: "Configs",
          tabBarIcon: ({ color }) => <Feather size={24} name="settings" color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}
