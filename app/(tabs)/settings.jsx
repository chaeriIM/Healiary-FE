import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { logout } from '@react-native-seoul/kakao-login';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_URL } from '@env';
import axios from 'axios';

export default function SettingsScreen() {
  const router = useRouter();

  const [name, setName] = useState(''); 
  const [email, setEmail] = useState('');

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        if (!token) {
          console.error('토큰이 없습니다');
          return;
        }

        const response = await axios.get(`${API_URL}/api/auth/info`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          timeout: 50000,
        });

        const data = response.data;
        setName(data.name);
        setEmail(data.email);
      } catch (error) {
        console.error('❌ 사용자 정보 불러오기 실패:', error.message, error.config?.url);
      }
    };

    fetchUserProfile();
  }, []);

  const handleLogout = () => {
    Alert.alert("로그아웃 할까요?", "", [
      { text: "취소", style: "cancel" },
      {
        text: "로그아웃",
        style: "destructive",
        onPress: async () => {
          try {
            const provider = await AsyncStorage.getItem('provider');

            if (provider === 'google') {
              await GoogleSignin.signOut();
            } else if (provider === 'kakao') {
              await logout();
            }

            await AsyncStorage.removeItem('userToken');
            await AsyncStorage.removeItem('provider');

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
        onPress: async () => {
          try {
            const token = await AsyncStorage.getItem('userToken');
            const provider = await AsyncStorage.getItem('provider');

            await axios.delete(`${API_URL}/api/auth/withdraw`, {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            });

            if (provider === 'google') {
              await GoogleSignin.signOut();
            } else if (provider === 'kakao') {
              await logout();
            }

            await AsyncStorage.removeItem('userToken');
            await AsyncStorage.removeItem('provider');

            Alert.alert("회원탈퇴가 완료되었습니다.");
            router.replace('/auth/login');
          } catch (error) {
            console.error("탈퇴 중 오류 발생:", error);
          }
        },
      },
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-1 px-4 pt-5 items-center">
        {/* 프로필 박스 */}
        <View className="bg-primary rounded-xl mb-5 p-4 w-full justify-center items-center shadow-md">
          <Text className="text-background text-5xl font-custom mt-2">{name}</Text>
          <Text className="text-textPrimary text-sm mt-1 font-custom">{email}</Text>
        </View>

        {/* 설정 항목 */}
        <View className="bg-white rounded-xl mb-5 w-full py-2 shadow-md">
          <TouchableOpacity className="p-4" onPress={() => router.push("/settings/notification")}>
            <View className="flex-row items-center">
              <Ionicons name="notifications" size={21} color="#79B796" />
              <Text className="ml-3 text-base font-custom text-textPrimary">알림</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity className="p-4" onPress={() => router.push("/settings/lockscreen")}>
            <View className="flex-row items-center">
              <Feather name="lock" size={20} color="#79B796" />
              <Text className="ml-3 text-base font-custom text-textPrimary">화면 잠금</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity className="p-4" onPress={() => router.push("/settings/pdf-export")}>
            <View className="flex-row items-center">
              <MaterialIcons name="picture-as-pdf" size={20} color="#79B796" />
              <Text className="ml-3 text-base font-custom text-textPrimary">PDF 내보내기</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* 앱 버전 */}
        <View className="bg-white rounded-xl mb-5 w-full py-2 shadow-md">
          <View className="flex-row items-center justify-between p-4">
            <View className="flex-row items-center">
              <Ionicons name="information-circle-outline" size={20} color="#79B796" />
              <Text className="ml-3 text-base font-custom text-textPrimary">앱 버전</Text>
            </View>
            <Text className="text-sm font-custom text-textSecondary">1.1.1</Text>
          </View>
        </View>

        {/* 로그아웃 / 계정 탈퇴 */}
        <View className="bg-white rounded-xl mb-5 w-full py-2 shadow-md">
          <TouchableOpacity className="flex-row justify-between items-center p-4" onPress={handleLogout}>
            <Text className="text-base font-custom text-textPrimary">로그아웃</Text>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row justify-between items-center p-4" onPress={handleWithdraw}>
            <Text className="text-base text-notice font-custom">계정 탈퇴하기</Text>
          </TouchableOpacity>
        </View>

        {/* 탈퇴 안내문 */}
        <Text className="text-notice text-xs text-left self-start px-5 font-custom">
          계정을 탈퇴하면 지금까지 작성한 모든 일기와 설정이 다시 복구될 수 없습니다.
        </Text>
        <Text className="text-notice text-xs text-left self-start px-5 font-custom">
          신중하게 진행해 주세요.
        </Text>
      </View>
    </SafeAreaView>
  );
}
