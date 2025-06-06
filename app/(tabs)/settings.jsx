import React from 'react';
import { View, Text, Image, TouchableOpacity, Alert } from 'react-native';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert("로그아웃 할까요?", "", [
      { text: "취소", style: "cancel" },
      {
        text: "로그아웃",
        style: "destructive",
        onPress: async () => {
          try {
            await GoogleSignin.signOut();
            await AsyncStorage.removeItem('userToken');
            router.replace('/auth/login');
          } catch (error) {
            console.error("로그아웃 중 오류 발생:", error);
          }
        },
      },
    ]);
  };

  const handleWithdraw = () => {
    Alert.alert("계정을 탈퇴할까요?", "", [
      { text: "취소", style: "cancel" },
      {
        text: "탈퇴",
        style: "destructive",
        onPress: () => {
          console.log("회원탈퇴 처리");
          // 여기에 실제 탈퇴 처리 로직 추가
        },
      },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FEFDF6] items-center px-5">
      {/* 프로필 박스 */}
      <View className="bg-[#79B796] rounded-xl mb-5 w-[361px] h-[105px] justify-center items-center shadow-md">
        <Text className="text-white text-[40px] font-bold font-custom mt-2">느린키위</Text>
        <Text className="text-black text-sm mt-1 font-custom">slowkiwee@gmail.com</Text>
      </View>

      {/* 설정 항목 */}
      <View className="bg-white rounded-xl mb-4 w-[361px] py-2 shadow-md">
        <TouchableOpacity className="px-4 py-[14px]" onPress={() => router.push("/settings/notification")}>
          <View className="flex-row items-center">
            <Ionicons name="notifications" size={21} color="#79B796" />
            <Text className="ml-2 text-base font-custom">알림</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity className="px-4 py-[14px]" onPress={() => router.push("/settings/lockscreen")}>
          <View className="flex-row items-center">
            <Feather name="lock" size={20} color="#79B796" />
            <Text className="ml-2 text-base font-custom">화면 잠금</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity className="px-4 py-[14px]" onPress={() => router.push("/settings/pdf-export")}>
          <View className="flex-row items-center">
            <MaterialIcons name="picture-as-pdf" size={20} color="#79B796" />
            <Text className="ml-2 text-base font-custom">PDF 내보내기</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* 앱 버전 */}
      <View className="bg-white rounded-xl mb-4 w-[361px] py-2 shadow-md">
        <View className="flex-row items-center justify-between px-4 py-[14px]">
          <View className="flex-row items-center">
            <Ionicons name="information-circle-outline" size={20} color="#79B796" />
            <Text className="ml-2 text-base font-custom">앱 버전</Text>
          </View>
          <Text className="text-[#888] text-sm font-custom">1.1.1</Text>
        </View>
      </View>

      {/* 로그아웃 / 계정 탈퇴 */}
      <View className="bg-white rounded-xl mb-4 w-[361px] py-2 shadow-md">
        <TouchableOpacity className="flex-row justify-between items-center px-4 py-[14px]" onPress={handleLogout}>
          <Text className="text-base font-custom">로그아웃</Text>
        </TouchableOpacity>

        <TouchableOpacity className="flex-row justify-between items-center px-4 py-[14px]" onPress={handleWithdraw}>
          <Text className="text-base text-red-600 font-custom font-bold">계정 탈퇴하기</Text>
        </TouchableOpacity>
      </View>

      {/* 탈퇴 안내문 */}
      <Text className="text-red-600 text-xs text-left self-start px-5 leading-4 font-custom">
        계정을 탈퇴하면 지금까지 작성한 모든 일기와 설정이 다시 복구될 수 없습니다.
      </Text>
      <Text className="text-red-600 text-xs text-left self-start px-5 leading-4 font-custom">
        신중하게 진행해 주세요.
      </Text>
    </SafeAreaView>
  );
}
