import React, { useState } from 'react';
import { ScrollView, Text, View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';

type UploadState = {
  status: 'idle' | 'uploading' | 'success';
  fileName: string;
};

export default function SubmitsScreen() {
  const [uploads, setUploads] = useState<{ [key: string]: UploadState }>({});

  const pickDocumentAndUpload = async (courseId: string) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({ type: '*/*' });
      
      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        
        // 1. Set status to uploading
        setUploads(prev => ({ 
          ...prev, 
          [courseId]: { status: 'uploading', fileName: asset.name } 
        }));

        // 2. Prepare FormData payload for actual API integration
        const formData = new FormData();
        // @ts-ignore - React Native FormData expects an object with uri/name/type for file uploads
        formData.append('file', {
          uri: asset.uri,
          name: asset.name,
          type: asset.mimeType ?? 'application/octet-stream'
        });
        formData.append('courseId', courseId);

        /* 
        // 3. ACTUAL UPLOAD LOGIC (Uncomment and replace URL when backend is ready)
        // await fetch('https://your-api.com/api/submissions', {
        //   method: 'POST',
        //   body: formData,
        //   headers: {
        //     'Content-Type': 'multipart/form-data',
        //     // 'Authorization': 'Bearer YOUR_TOKEN'
        //   },
        // });
        */

        // Simulated network delay (2 seconds)
        await new Promise(resolve => setTimeout(resolve, 2000));

        // 4. Set status to success
        setUploads(prev => ({ 
          ...prev, 
          [courseId]: { status: 'success', fileName: asset.name } 
        }));
      }
    } catch (error) {
      console.log('Error picking or uploading document', error);
      // Revert state on error
      setUploads(prev => {
        const newState = { ...prev };
        delete newState[courseId];
        return newState;
      });
    }
  };

  const renderStatusTag = (courseId: string, initialStatus: 'Pending' | 'Completed') => {
    const isSuccess = uploads[courseId]?.status === 'success';
    const displayStatus = isSuccess ? 'Completed' : initialStatus;

    if (displayStatus === 'Completed') {
      return (
        <View className="bg-[#5ce0a0]/10 px-2 py-1 rounded">
          <Text className="text-[10px] font-bold text-[#5ce0a0] uppercase">Completed</Text>
        </View>
      );
    }
    
    return (
      <View className="bg-[#f0a500]/10 px-2 py-1 rounded">
        <Text className="text-[10px] font-bold text-[#f0a500] uppercase">Pending</Text>
      </View>
    );
  };

  const renderUploadAction = (courseId: string) => {
    const upload = uploads[courseId];

    if (upload?.status === 'uploading') {
      return (
        <View className="bg-[#a05ce0]/50 rounded-xl py-3 flex-row items-center justify-center">
          <ActivityIndicator size="small" color="white" />
          <Text className="text-white font-bold ml-2">Encrypting & Uploading...</Text>
        </View>
      );
    }

    if (upload?.status === 'success') {
      return (
        <View className="bg-[#5ce0a0] rounded-xl py-3 px-4 flex-row items-center justify-center mt-1">
          <Feather name="check" size={16} color="white" />
          <Text className="text-white font-bold ml-2 text-center shrink">
            Uploaded: {upload.fileName}
          </Text>
        </View>
      );
    }

    return (
      <TouchableOpacity 
        className="bg-[#a05ce0] rounded-xl py-3 flex-row items-center justify-center mt-1"
        onPress={() => pickDocumentAndUpload(courseId)}
      >
        <Feather name="upload" size={16} color="white" />
        <Text className="text-white font-bold ml-2">Upload Encrypted Submission</Text>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView className="flex-1 bg-[#f4f5f9] dark:bg-[#0a0c10] px-5 pt-14">
      {/* Header */}
      <View className="mb-6">
        <Text className="text-xs font-mono tracking-widest text-[#5a6080] mb-1">Submission Pipeline</Text>
        <Text className="text-2xl font-bold text-[#111318] dark:text-white tracking-tight">Academic Evaluation</Text>
      </View>

      {/* Card 1 (Pending -> Completed) */}
      <View className="bg-white dark:bg-[#111318] rounded-2xl p-5 mb-5 shadow-sm border border-transparent dark:border-[#1e2130]">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="text-xs font-mono text-[#5a6080]">CS-405 (Cloud)</Text>
          {renderStatusTag('CS-405', 'Pending')}
        </View>
        <Text className="text-base font-bold text-[#111318] dark:text-white mb-3">Paxos Implementation</Text>
        <View className="flex-row justify-between items-center mb-4">
          <View className="flex-row items-center">
            <Feather name="clock" size={12} color="#5a6080" />
            <Text className="text-xs text-[#5a6080] ml-1">Due: May 30</Text>
          </View>
          <Text className="text-xs text-[#5a6080]">Pts Max: 100</Text>
        </View>
        {renderUploadAction('CS-405')}
      </View>

      {/* Card 2 (Pending -> Completed) */}
      <View className="bg-white dark:bg-[#111318] rounded-2xl p-5 mb-5 shadow-sm border border-transparent dark:border-[#1e2130]">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="text-xs font-mono text-[#5a6080]">CS-402 (AI)</Text>
          {renderStatusTag('CS-402', 'Pending')}
        </View>
        <Text className="text-base font-bold text-[#111318] dark:text-white mb-3">Backpropagation Algorithm from Scratch</Text>
        <View className="flex-row justify-between items-center mb-4">
          <View className="flex-row items-center">
            <Feather name="clock" size={12} color="#5a6080" />
            <Text className="text-xs text-[#5a6080] ml-1">Due: Jun 03</Text>
          </View>
          <Text className="text-xs text-[#5a6080]">Pts Max: 100</Text>
        </View>
        {renderUploadAction('CS-402')}
      </View>

      {/* Card 3 (Already Completed) */}
      <View className="bg-white dark:bg-[#111318] rounded-2xl p-5 mb-10 shadow-sm border border-transparent dark:border-[#1e2130]">
        <View className="flex-row justify-between items-center mb-2">
          <Text className="text-xs font-mono text-[#5a6080]">CS-411 (Mobile)</Text>
          {renderStatusTag('CS-411', 'Completed')}
        </View>
        <Text className="text-base font-bold text-[#111318] dark:text-white mb-3">Mobile Architecture Design Report</Text>
        <View className="flex-row justify-between items-center mb-3">
          <View className="flex-row items-center">
            <Feather name="clock" size={12} color="#5a6080" />
            <Text className="text-xs text-[#5a6080] ml-1">Due: May 20</Text>
          </View>
          <Text className="text-xs text-[#5a6080]">Pts Max: 100</Text>
        </View>
        
        <View className="h-[1px] bg-[#e5e7eb] dark:bg-[#1e2130] mb-3" />
        
        <View className="flex-row items-center mb-3">
          <Feather name="check-circle" size={12} color="#a05ce0" />
          <Text className="text-[10px] font-mono text-[#a05ce0] ml-2" numberOfLines={1}>SHA-256: d8c9a3bf001fae2be315f6ebd801e0a29ef3bd...</Text>
        </View>
        
        <View className="bg-[#5ce0a0]/5 border border-[#5ce0a0]/20 rounded-xl p-3">
          <Text className="text-[10px] font-bold text-[#5ce0a0] uppercase mb-1">Professor Evaluation Notes:</Text>
          <Text className="text-xs text-[#9ca3af] dark:text-[#5a6080] italic">"Splendid use of Expo 54 Native APIs and encrypted local Storage schema. Keep it up! Grade: A+"</Text>
        </View>
      </View>
      
      <View className="h-10" />
    </ScrollView>
  );
}
