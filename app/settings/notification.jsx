import { View, Text, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { FontAwesome6 } from '@expo/vector-icons'; 

export default function NotificationScreen() {
  const [enabled, setEnabled] = useState(false);
  const router = useRouter();

  return (
    <View className="flex-1 bg-[#FEFDF6] px-5 pt-16">
      {/* 상단 헤더 */}
      <View className="relative items-center justify-center mb-6">
        <Text className="text-green-600 font-bold font-custom text-2xl">알림</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="absolute left-0"
        >
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
      </View>

      {/* 알림 토글 영역 */}
      <View className="bg-white shadow-md rounded-xl p-4 flex-row justify-between items-center">
        <Text className="text-base font-custom">일기 알림 받기</Text>
        <TouchableOpacity
          onPress={() => {
            setEnabled(!enabled);
            console.log(`알림 ${!enabled ? "ON" : "OFF"}`);
          }}
        >
          <FontAwesome6
            name={enabled ? 'toggle-on' : 'toggle-off'}
            size={35}
            color={enabled ? '#79B796' : '#ccc'}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}
