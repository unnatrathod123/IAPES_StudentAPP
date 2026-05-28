import React, { useState } from 'react';
import { ScrollView, Text, View, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';

const initialAlerts = [
  {
    id: '1',
    type: 'SYSTEM',
    title: 'Booking Approved',
    description: 'Sarah Jenkins accepted your Virtual Mentor Sync request tomorrow.',
    time: '11:56 AM',
    unread: false,
    iconColor: '#5aa0f5',
    iconBgClass: 'bg-[#5aa0f5]/10',
    borderClass: 'border-[#d8c3f3] dark:border-[#a05ce0]/30'
  },
  {
    id: '2',
    type: 'SYSTEM',
    title: 'Booking Approved',
    description: 'Sarah Jenkins accepted your Virtual Mentor Sync request tomorrow.',
    time: '11:56 AM',
    unread: true,
    iconColor: '#5aa0f5',
    iconBgClass: 'bg-[#5aa0f5]/10',
    borderClass: 'border-[#d8c3f3] dark:border-[#a05ce0]/30'
  },
  {
    id: '3',
    type: 'FEEDBACK',
    title: 'New evaluation feedback!',
    description: 'Dr. Carter left comments on your Backpropagation proposal draft.',
    time: '10:00 AM',
    unread: false,
    iconColor: '#5ce0a0',
    iconBgClass: 'bg-[#5ce0a0]/10',
    borderClass: 'border-[#d8c3f3] dark:border-[#a05ce0]/30'
  },
  {
    id: '4',
    type: 'EXAM',
    title: 'Exam Alert: CS-402 AI',
    description: 'Neural Networks Final Exam is scheduled on June 1 at Auditorium Hall B.',
    time: '02:30 PM',
    unread: false,
    iconColor: '#f55a5a',
    iconBgClass: 'bg-[#f55a5a]/10',
    borderClass: 'border-[#111318] dark:border-[#1e2130]'
  },
  {
    id: '5',
    type: 'SYSTEM',
    title: 'Offline Sync active',
    description: 'System data securely stored on mobile SQLite fallback storage.',
    time: '05:30 PM',
    unread: false,
    iconColor: '#5aa0f5',
    iconBgClass: 'bg-[#5aa0f5]/10',
    borderClass: 'border-[#111318] dark:border-[#1e2130]'
  }
];

export default function AlertsScreen() {
  const [alerts, setAlerts] = useState(initialAlerts);

  const triggerMockPush = async () => {
    // 1. Schedule native push notification immediately
    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'IAPES STUDENT HUB', // Use the title from the screenshot top label
        body: 'Professor Evaluation A+\nDr Carter released final grades for Neural Networks draft. Excellent feedback details.',
        sound: true,
      },
      trigger: null, // trigger immediately
    });

    // 2. Add to top of local alerts list to match the screenshot state
    const newAlert = {
      id: Date.now().toString(),
      type: 'FEEDBACK',
      title: 'Professor Evaluation A+',
      description: 'Dr Carter released final grades for Neural Networks draft. Excellent feedback details.',
      time: '11:57 AM',
      unread: true,
      iconColor: '#5ce0a0',
      iconBgClass: 'bg-[#5ce0a0]/10',
      borderClass: 'border-[#d8c3f3] dark:border-[#a05ce0]/30'
    };

    setAlerts([newAlert, ...alerts]);
  };

  return (
    <ScrollView className="flex-1 bg-[#f4f5f9] dark:bg-[#0a0c10] px-5 pt-14">
      {/* Header */}
      <View className="mb-6 flex-row justify-between items-start">
        <View>
          <Text className="text-xs font-mono tracking-widest text-[#5a6080] mb-1">Expo Notifications</Text>
          <Text className="text-2xl font-bold text-[#111318] dark:text-white tracking-tight">Notification Center</Text>
        </View>
        <TouchableOpacity 
          className="flex-row items-center bg-[#5ce0a0]/10 px-3 py-2 rounded-full border border-[#5ce0a0]/30"
          onPress={triggerMockPush}
        >
          <Feather name="plus" size={14} color="#5ce0a0" />
          <Text className="text-xs font-bold text-[#5ce0a0] ml-1">Mock Push</Text>
        </TouchableOpacity>
      </View>

      {/* Alerts List */}
      <View className="mb-10">
        {alerts.map((alert) => (
          <View 
            key={alert.id}
            className={`bg-white dark:bg-[#111318] rounded-2xl p-4 mb-4 shadow-sm border ${alert.borderClass} flex-row`}
          >
            {/* Left Icon */}
            <View className={`w-10 h-10 rounded-full items-center justify-center mr-4 mt-1 ${alert.iconBgClass}`}>
              <Feather name="bell" size={16} color={alert.iconColor} />
            </View>

            {/* Content Right */}
            <View className="flex-1">
              <View className="flex-row justify-between items-center mb-1">
                <Text className="text-[10px] font-mono font-bold text-[#5a6080] uppercase tracking-wider">{alert.type}</Text>
                <View className="flex-row items-center">
                  <Text className="text-[10px] text-[#5a6080] font-mono mr-1">{alert.time}</Text>
                  {alert.unread && (
                    <View className="w-2 h-2 rounded-full bg-[#a05ce0] ml-1" />
                  )}
                </View>
              </View>
              <Text className="text-sm font-bold text-[#111318] dark:text-white mb-1">{alert.title}</Text>
              <Text className="text-xs text-[#5a6080] leading-tight">{alert.description}</Text>
            </View>
          </View>
        ))}
      </View>
      
      <View className="h-10" />
    </ScrollView>
  );
}
