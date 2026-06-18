import { Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { usePushNotifications } from '../../hooks/usePushNotifications';

export default function StudentDashboard() {
  usePushNotifications(); // Core loop initialization
  const router = useRouter();
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [studentName, setStudentName] = useState('Student');
  const [initials, setInitials] = useState('S');
  const [cohortName, setCohortName] = useState('N/A');
  const [cohortCode, setCohortCode] = useState('N/A');
  const [programName, setProgramName] = useState('N/A');
  const [institutionName, setInstitutionName] = useState('N/A');

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const userDataStr = await AsyncStorage.getItem('user_data');
        if (userDataStr) {
          const user = JSON.parse(userDataStr);
          const name = user.name || 'Student';
          setStudentName(name);
          setCohortName(user.cohort || 'N/A');
          setCohortCode(user.code || 'N/A');
          setProgramName(user.program || 'N/A');
          setInstitutionName(user.institution || 'N/A');

          const words = name.trim().split(/\s+/);
          if (words.length > 1) {
            setInitials((words[0][0] + words[words.length - 1][0]).toUpperCase());
          } else {
            setInitials(name.charAt(0).toUpperCase());
          }
        }
      } catch (e) {
        console.error('Error loading user data:', e);
      }
    };
    loadUserData();
  }, []);

  return (
    <ScrollView className="flex-1 bg-[#f4f5f9] dark:bg-[#0a0c10] px-5 pt-14">
      {/* Header Profile Module */}
      <View className="mb-6 z-50">
        <Text className="text-xs font-mono tracking-widest text-[#5a6080] mb-1 uppercase">{institutionName}</Text>
        <Text className="text-[10px] font-mono tracking-widest text-[#a05ce0] mb-2 uppercase">{programName} • {cohortName} ({cohortCode})</Text>
        <View className="flex-row justify-between items-center z-50">
          <Text className="text-2xl font-bold text-[#111318] dark:text-white tracking-tight">Hey, {studentName.split(' ')[0]} ! 🎓</Text>
          <View className="relative z-50">
            {/* Profile Page Avatar */}
            <TouchableOpacity
              onPress={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
              className="h-12 w-12 rounded-full bg-white dark:bg-[#1e2130] items-center justify-center border border-[#a05ce0]/30 shadow-sm dark:shadow-none"
            >
              <Text className="text-[#a05ce0] font-medium text-lg">{initials}</Text>
            </TouchableOpacity>
            <View className="absolute bottom-0 right-0 h-4 w-4 bg-[#5ce0a0] rounded-full border-2 border-[#f4f5f9] dark:border-[#0a0c10]" />

            {/* Dropdown Menu */}
            {isProfileMenuOpen && (
              <View className="absolute top-14 right-0 w-40 bg-white dark:bg-[#111318] rounded-xl shadow-md border border-[#e5e7eb] dark:border-[#1e2130] overflow-hidden z-50">
                <TouchableOpacity
                  className="flex-row items-center px-4 py-3 border-b border-[#e5e7eb] dark:border-[#1e2130]"
                  onPress={() => {
                    setIsProfileMenuOpen(false);
                    router.push('/profile');
                  }}
                >
                  <Feather name="user" size={16} color="#5a6080" />
                  <Text className="ml-3 font-bold text-[#111318] dark:text-white">Profile</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className="flex-row items-center px-4 py-3"
                  onPress={() => {
                    setIsProfileMenuOpen(false);
                    router.replace('/(tabs)');
                  }}
                >
                  <Feather name="log-out" size={16} color="#f55a5a" />
                  <Text className="ml-3 font-bold text-[#f55a5a]">Logout</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </View>

      {/* Metrics Row */}
      <View className="flex-row justify-between mb-6 gap-4">
        {/* GPA Card */}
        <View className="flex-1 rounded-2xl border border-transparent dark:border-[#1e2130] p-4 bg-white dark:bg-[#111318] shadow-sm dark:shadow-none">
          <View className="flex-row justify-between items-start mb-2">
            <Text className="text-xs font-mono tracking-wider text-[#5a6080] uppercase">Cumulative{"\n"}GPA</Text>
            <View className="bg-[#a05ce0]/10 p-2 rounded-lg">
              <Feather name="award" size={16} color="#a05ce0" />
            </View>
          </View>
          <View className="flex-row items-baseline mb-2 mt-2">
            <Text className="text-3xl font-bold text-[#111318] dark:text-white">3.54</Text>
            <Text className="text-sm font-bold text-[#a05ce0] ml-1">/ 4.0</Text>
          </View>
          <Text className="text-[10px] font-bold text-[#a05ce0] mt-1">★ Dean's List</Text>
        </View>

        {/* Attendance Card */}
        <View className="flex-1 rounded-2xl border border-transparent dark:border-[#1e2130] p-4 bg-white dark:bg-[#111318] shadow-sm dark:shadow-none">
          <View className="flex-row justify-between items-start mb-2">
            <Text className="text-xs font-mono tracking-wider text-[#5a6080] uppercase">Attendance</Text>
            <View className="bg-[#5ce0a0]/10 p-2 rounded-lg">
              <Feather name="trending-up" size={16} color="#5ce0a0" />
            </View>
          </View>
          <View className="flex-row items-baseline mb-2 mt-2">
            <Text className="text-3xl font-bold text-[#111318] dark:text-white">92%</Text>
            <Text className="text-[10px] text-[#5ce0a0] ml-2 font-medium">Required{"\n"}85%</Text>
          </View>
          {/* Progress Bar */}
          <View className="h-1.5 bg-[#e5e7eb] dark:bg-[#1e2130] rounded-full w-full overflow-hidden mt-1">
            <View className="h-full bg-[#5ce0a0] rounded-full" style={{ width: '92%' }} />
          </View>
        </View>
      </View>

      {/* Task Submission Summary */}
      <View className="rounded-2xl border border-transparent dark:border-[#1e2130] p-5 mb-6 bg-white dark:bg-[#111318] shadow-sm dark:shadow-none">
        <View className="flex-row items-center mb-4">
          <Feather name="check-square" size={16} color="#a05ce0" />
          <Text className="text-sm font-mono font-bold tracking-wider text-[#a05ce0] uppercase ml-2">Task Submission Summary</Text>
        </View>
        <View className="flex-row justify-between gap-3">
          <View className="flex-1 bg-[#f4f5f9] dark:bg-white rounded-xl py-3 items-center">
            <Text className="text-xl font-bold text-[#f55a5a]">2</Text>
            <Text className="text-[10px] font-mono text-[#5a6080] uppercase mt-1">Pending</Text>
          </View>
          <View className="flex-1 bg-[#f4f5f9] dark:bg-white rounded-xl py-3 items-center">
            <Text className="text-xl font-bold text-[#5aa0f5]">0</Text>
            <Text className="text-[10px] font-mono text-[#5a6080] uppercase mt-1">Submitted</Text>
          </View>
          <View className="flex-1 bg-[#f4f5f9] dark:bg-white rounded-xl py-3 items-center">
            <Text className="text-xl font-bold text-[#5ce0a0]">0</Text>
            <Text className="text-[10px] font-mono text-[#5a6080] uppercase mt-1">Graded</Text>
          </View>
        </View>
      </View>

      {/* Performance By Course */}
      <View className="rounded-2xl border border-transparent dark:border-[#1e2130] p-5 mb-6 bg-white dark:bg-[#111318] shadow-sm dark:shadow-none">
        <View className="flex-row justify-between items-center mb-5">
          <View className="flex-row items-center">
            <Feather name="book-open" size={16} color="#a05ce0" />
            <Text className="text-sm font-mono font-bold tracking-wider text-[#a05ce0] uppercase ml-2">Performance By Course</Text>
          </View>
          <Text className="text-[10px] font-mono font-bold text-[#a05ce0] uppercase">Grades Report</Text>
        </View>

        {/* Course 1 */}
        <View className="mb-4">
          <View className="flex-row justify-between items-center mb-2">
            <View className="flex-1 flex-row flex-wrap items-center">
              <Text className="text-sm font-bold text-[#111318] dark:text-white mr-1">CS-405 (Cloud)</Text>
              <Text className="text-[11px] text-[#5a6080]">Paxos Implementation</Text>
            </View>
            <Text className="text-xs font-bold text-[#5aa0f5] ml-2">(Pending)</Text>
          </View>
          <View className="h-2 bg-[#e5e7eb] dark:bg-[#1e2130] rounded-full w-full overflow-hidden">
            <View className="h-full bg-[#a05ce0] rounded-full" style={{ width: '40%' }} />
          </View>
        </View>

        {/* Course 2 */}
        <View className="mb-4">
          <View className="flex-row justify-between items-center mb-2">
            <View className="flex-1 flex-row flex-wrap items-center">
              <Text className="text-sm font-bold text-[#111318] dark:text-white mr-1">CS-40...</Text>
              <Text className="text-[11px] text-[#5a6080]">Backpropagation Algorithm{"\n"}from Scratch</Text>
            </View>
            <Text className="text-xs font-bold text-[#5aa0f5] ml-2">(Pending)</Text>
          </View>
          <View className="h-2 bg-[#e5e7eb] dark:bg-[#1e2130] rounded-full w-full overflow-hidden">
            <View className="h-full bg-[#5aa0f5] rounded-full" style={{ width: '30%' }} />
          </View>
        </View>

        {/* Course 3 */}
        <View>
          <View className="flex-row justify-between items-center mb-2">
            <View className="flex-1 flex-row flex-wrap items-center">
              <Text className="text-sm font-bold text-[#111318] dark:text-white mr-1">CS-411 (M...</Text>
              <Text className="text-[11px] text-[#5a6080]">Mobile Architecture{"\n"}Design Report</Text>
            </View>
            <Text className="text-xs font-bold text-[#5aa0f5] ml-2">(Pending)</Text>
          </View>
          <View className="h-2 bg-[#e5e7eb] dark:bg-[#1e2130] rounded-full w-full overflow-hidden">
            <View className="h-full bg-[#f55a5a] rounded-full" style={{ width: '60%' }} />
          </View>
        </View>
      </View>

      {/* Course Attendance Details (partial view at bottom) */}
      <View className="rounded-2xl border border-transparent dark:border-[#1e2130] p-5 mb-10 bg-white dark:bg-[#111318] shadow-sm dark:shadow-none">
        <View className="flex-row justify-between items-center">
          <View className="flex-row items-center">
            <Feather name="calendar" size={16} color="#5ce0a0" />
            <Text className="text-sm font-mono font-bold tracking-wider text-[#a05ce0] uppercase ml-2">Course Attendance{"\n"}Details</Text>
          </View>
          <Text className="text-[10px] font-mono font-bold text-[#5ce0a0] uppercase">Passed{"\n"}Metric</Text>
        </View>
      </View>

      <View className="h-10" />
    </ScrollView>
  );
}