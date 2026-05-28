import { Feather } from '@expo/vector-icons';
import React, { useState, useMemo, useRef } from 'react';
import { ScrollView, Text, TouchableOpacity, View, PanResponder } from 'react-native';

export default function SchedulesScreen() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedDate, setSelectedDate] = useState('2026-05-28');

  // Hardcoded events to show dots
  const markedDates = ['2026-05-28', '2026-05-30', '2026-06-01'];

  const currentWeek = useMemo(() => {
    // We use a fixed base date matching the mock data context, but it could be new Date()
    const base = new Date('2026-05-28T12:00:00');
    base.setDate(base.getDate() + (weekOffset * 7));
    const day = base.getDay();
    const diff = base.getDate() - day + (day === 0 ? -6 : 1); 
    const start = new Date(base.setDate(diff));
    
    const week = [];
    const dayNames = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    for (let i = 0; i < 7; i++) {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      week.push({
        dateString: date.toISOString().split('T')[0],
        dayNum: date.getDate(),
        dayName: dayNames[date.getDay()],
      });
    }
    return week;
  }, [weekOffset]);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (evt, gestureState) => Math.abs(gestureState.dx) > 20,
      onPanResponderRelease: (evt, gestureState) => {
        if (gestureState.dx > 50) {
          // Swipe Right -> Previous Week
          setWeekOffset(prev => prev - 1);
        } else if (gestureState.dx < -50) {
          // Swipe Left -> Next Week
          setWeekOffset(prev => prev + 1);
        }
      },
    })
  ).current;

  return (
    <ScrollView className="flex-1 bg-[#f4f5f9] dark:bg-[#0a0c10] px-5 pt-14">
      {/* Header */}
      <View className="mb-6 flex-row justify-between items-start">
        <View className="flex-1 pr-4">
          <Text className="text-xs font-mono tracking-widest text-[#5a6080] mb-2 uppercase">Academic Tracker</Text>
          <Text className="text-3xl font-bold text-[#111318] dark:text-white tracking-tight leading-10">Schedules &{"\n"}Calendar</Text>
        </View>
        <TouchableOpacity className="flex-row items-center bg-[#f0e6fa] dark:bg-[#a05ce0]/20 px-4 py-3 rounded-full border border-[#d8c3f3] dark:border-[#a05ce0]/30">
          <Feather name="refresh-cw" size={14} color="#a05ce0" />
          <Text className="text-xs font-mono font-bold text-[#a05ce0] ml-2">Sync Native{"\n"}iCal</Text>
        </TouchableOpacity>
      </View>

      {/* Calendar Strip (Custom & Responsive) */}
      <View className="bg-white dark:bg-[#111318] rounded-2xl p-5 mb-8 shadow-sm border border-transparent dark:border-[#1e2130]">
        <View {...panResponder.panHandlers} className="flex-row justify-between items-center w-full">
          {currentWeek.map((day) => {
            const isActive = day.dateString === selectedDate;
            const hasEvent = markedDates.includes(day.dateString);
            
            return (
              <TouchableOpacity 
                key={day.dateString} 
                onPress={() => setSelectedDate(day.dateString)}
                className="items-center flex-1"
                activeOpacity={0.7}
              >
                <Text className={`text-xs font-mono mb-2 ${isActive ? 'text-[#a05ce0] font-bold' : 'text-[#5a6080]'}`}>
                  {day.dayName}
                </Text>
                
                {isActive ? (
                  <View className="bg-[#a05ce0] rounded-xl w-10 h-11 items-center justify-center pt-1 shadow-sm">
                    <Text className="text-base font-bold text-white">{day.dayNum}</Text>
                    {hasEvent && <View className="w-1 h-1 bg-white rounded-full mt-0.5" />}
                  </View>
                ) : (
                  <View className="w-10 h-10 items-center justify-center relative">
                    <Text className="text-base font-bold text-[#111318] dark:text-white">{day.dayNum}</Text>
                    {hasEvent && <View className="w-1 h-1 bg-[#a05ce0] rounded-full absolute bottom-0" />}
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Events List */}
      <Text className="text-xs font-mono tracking-widest text-[#5a6080] mb-4 uppercase">Academic Events</Text>

      {/* Event 1 */}
      <View className="bg-white dark:bg-[#111318] rounded-2xl p-4 mb-4 shadow-sm border border-transparent dark:border-[#1e2130] flex-row">
        <View className="border border-[#111318] dark:border-[#1e2130] rounded-xl w-14 h-20 items-center justify-center mr-4">
          <Text className="text-[10px] font-mono text-[#5a6080] mb-1">JUN</Text>
          <Text className="text-xl font-black text-[#a05ce0]">01</Text>
        </View>
        <View className="flex-1 justify-center">
          <View className="flex-row justify-between items-center mb-1">
            <View className="flex-row items-center">
              <Text className="text-[10px] font-mono text-[#5a6080] mr-2">CS-402 (AI)</Text>
              <View className="border border-[#f55a5a]/30 bg-[#f55a5a]/10 px-1.5 py-0.5 rounded">
                <Text className="text-[8px] font-bold text-[#f55a5a] uppercase">Exam</Text>
              </View>
            </View>
            <Text className="text-[10px] text-[#f55a5a] font-mono">Unsynced</Text>
          </View>
          <Text className="text-sm font-bold text-[#111318] dark:text-white mb-2 leading-tight">Neural Networks Final Exam</Text>
          <View className="flex-row items-center mb-1">
            <Feather name="clock" size={10} color="#5a6080" />
            <Text className="text-[11px] text-[#5a6080] ml-1">02:30 PM</Text>
          </View>
          <View className="flex-row items-center">
            <Feather name="map-pin" size={10} color="#f55a5a" />
            <Text className="text-[11px] text-[#5a6080] ml-1">Auditorium Hall B</Text>
          </View>
        </View>
      </View>

      {/* Event 2 */}
      <View className="bg-white dark:bg-[#111318] rounded-2xl p-4 mb-4 shadow-sm border border-transparent dark:border-[#1e2130] flex-row">
        <View className="border border-[#111318] dark:border-[#1e2130] rounded-xl w-14 h-20 items-center justify-center mr-4">
          <Text className="text-[10px] font-mono text-[#5a6080] mb-1">MAY</Text>
          <Text className="text-xl font-black text-[#a05ce0]">30</Text>
        </View>
        <View className="flex-1 justify-center">
          <View className="flex-row justify-between items-center mb-1">
            <View className="flex-row items-center flex-wrap flex-1 mr-2">
              <Text className="text-[10px] font-mono text-[#5a6080] mr-2">CS-405 (Cloud)</Text>
              <View className="border border-[#f0a500]/30 bg-[#f0a500]/10 px-1.5 py-0.5 rounded mt-0.5 mb-0.5">
                <Text className="text-[8px] font-bold text-[#f0a500] uppercase">Submission Deadline</Text>
              </View>
            </View>
            <Text className="text-[10px] text-[#f55a5a] font-mono">Unsynced</Text>
          </View>
          <Text className="text-sm font-bold text-[#111318] dark:text-white mb-2 leading-tight">Distributed Consensus Project Submission</Text>
          <View className="flex-row items-center mb-1">
            <Feather name="clock" size={10} color="#5a6080" />
            <Text className="text-[11px] text-[#5a6080] ml-1">05:29 AM</Text>
          </View>
          <View className="flex-row items-center">
            <Feather name="map-pin" size={10} color="#f55a5a" />
            <Text className="text-[11px] text-[#5a6080] ml-1">Online Portal</Text>
          </View>
        </View>
      </View>

      {/* Event 3 */}
      <View className="bg-white dark:bg-[#111318] rounded-2xl p-4 mb-10 shadow-sm border border-transparent dark:border-[#1e2130] flex-row">
        <View className="border border-[#111318] dark:border-[#1e2130] rounded-xl w-14 h-20 items-center justify-center mr-4">
          <Text className="text-[10px] font-mono text-[#5a6080] mb-1">MAY</Text>
          <Text className="text-xl font-black text-[#a05ce0]">28</Text>
        </View>
        <View className="flex-1 justify-center">
          <View className="flex-row justify-between items-center mb-1">
            <View className="flex-row items-center">
              <Text className="text-[10px] font-mono text-[#5a6080] mr-2">CS-402 (AI)</Text>
              <View className="border border-[#5aa0f5]/30 bg-[#5aa0f5]/10 px-1.5 py-0.5 rounded">
                <Text className="text-[8px] font-bold text-[#5aa0f5] uppercase">Lecture</Text>
              </View>
            </View>
            <View className="flex-row items-center bg-[#5ce0a0]/10 px-1.5 py-0.5 rounded border border-[#5ce0a0]/30">
              <Feather name="shield" size={8} color="#5ce0a0" />
              <Text className="text-[10px] text-[#5ce0a0] font-mono font-bold ml-1">Sync</Text>
            </View>
          </View>
          <Text className="text-sm font-bold text-[#111318] dark:text-white mb-2 leading-tight">AI Lab Session</Text>
          <View className="flex-row items-center mb-1">
            <Feather name="clock" size={10} color="#5a6080" />
            <Text className="text-[11px] text-[#5a6080] ml-1">08:00 PM</Text>
          </View>
          <View className="flex-row items-center">
            <Feather name="map-pin" size={10} color="#f55a5a" />
            <Text className="text-[11px] text-[#5a6080] ml-1">Lab Room 102</Text>
          </View>
        </View>
      </View>

      <View className="h-10" />
    </ScrollView>
  );
}
