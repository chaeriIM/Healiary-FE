import { View, Text, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { FontAwesome6 } from '@expo/vector-icons';
import * as SecureStore from 'expo-secure-store';

export default function LockScreen() {
  const router = useRouter();
  const [enabled, setEnabled] = useState(false);

  // 기존 비밀번호 존재 여부 확인
  useFocusEffect(() => {
    const checkPin = async () => {
      const storedPin = await SecureStore.getItemAsync('appPin');
      setEnabled(!!storedPin); // true면 설정됨
    };
    checkPin();
  });

  // 토글 버튼 처리
  const toggleLockScreen = async () => {
    const newState = !enabled;
    setEnabled(newState);

    if (newState) {
      // ON → 비밀번호 설정 화면으로 이동
      router.push('/settings/lockscreen-setup');
    } else {
      // OFF → 저장된 비밀번호 삭제
      await SecureStore.deleteItemAsync('appPin');
    }
  };

  return (
    <View className="flex-1 bg-background px-4 pt-16">
      {/* 상단 헤더 */}
      <View className="relative items-center justify-center mb-6">
        <Text className="text-primary font-custom text-2xl">화면 잠금</Text>
        <TouchableOpacity onPress={() => router.replace('/(tabs)/settings')} className="absolute left-0">
          <Ionicons name="chevron-back" size={24} color="#454545" />
        </TouchableOpacity>
      </View>

      {/* 알림 토글 영역 */}
      <View className="bg-white shadow-md rounded-xl p-4 flex-row justify-between items-center mb-5">
        <Text className="text-base font-custom text-textPrimary">화면 잠금 설정</Text>
        <TouchableOpacity onPress={toggleLockScreen}>
          <FontAwesome6 name={enabled ? 'toggle-on' : 'toggle-off'} size={35} color={enabled ? '#79B796' : '#E2E2E2'} />
        </TouchableOpacity>
      </View>

      {/* 탈퇴 안내문 */}
      <Text className="text-notice text-xs text-left self-start px-5 font-custom">
        설정한 비밀번호는 분실 시 복구가 불가능하므로 반드시 기억해 주세요.
      </Text>
    </View>
  );
}
