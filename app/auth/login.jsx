import React, { useEffect } from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { login, logout, me } from "@react-native-kakao/user";
import { initializeKakaoSDK } from "@react-native-kakao/core";
import { useRouter } from 'expo-router';
import {
  GoogleSignin,
  isSuccessResponse,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GOOGLE_WEB_CLIENT_ID, GOOGLE_IOS_CLIENT_ID, API_URL } from '@env';
import axios from 'axios';

GoogleSignin.configure({
  "webClientId": GOOGLE_WEB_CLIENT_ID,
  "iosClientId": GOOGLE_IOS_CLIENT_ID
});

const Login = () => {
  const router = useRouter();

  useEffect(() => {
    initializeKakaoSDK('d95f3e2600ac11f7ea4a833e038a5d29');

    const checkLoginStatus = async () => {
      const token = await AsyncStorage.getItem('userToken');
      if (token) {
        router.replace('/(tabs)/calendar');
      }
    };

    checkLoginStatus();
  }, []);

  // 구글 로그인 처리 함수
  const handleGoogleSignIn = async () => {
    try {
      await GoogleSignin.hasPlayServices();
      const response = await GoogleSignin.signIn();

        if (isSuccessResponse(response)) {
          const userInfo = response.data;

          const result = await axios.post(`${API_URL}/api/auth/google`, {
            name: userInfo.user.name,
            email: userInfo.user.email,
            provider: 'google',
            providerId: userInfo.user.id,
          });

          if (result.status === 200 || result.status === 201) {
            const { token } = result.data;
            await AsyncStorage.setItem('userToken', token);
            router.push('/(tabs)/calendar');
          }
        } else {
          console.log('사용자가 로그인 취소함');
        }
    } catch (error) {
      console.error('axios 요청 실패:', error.message);
      if (isErrorWithCode(error)) {
        switch (error.code) {
          case statusCodes.IN_PROGRESS:
            console.error("로그인이 진행 중입니다");
            break;
          case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
            console.error("Google Play 서비스가 사용 불가능하거나 최신 버전이 아닙니다");
            break;
          case statusCodes.SIGN_IN_CANCELLED:
            console.error("사용자가 로그인 취소");
            break;
          case statusCodes.SIGN_IN_REQUIRED:
            console.error("로그인이 필요합니다.")
            break;
          case statusCodes.DEVELOPER_ERROR:
            console.error("[⚠️ SHA-1 키가 Firebase 또는 Google Cloud Console에 등록되지 않았을 수 있습니다]");
            console.error("⛳ 해결 방법: Google Cloud Console에서 Android OAuth 클라이언트 생성 후 SHA-1 등록");
            break;
          default:
        }
      } else {
        console.error("Google 로그인과 관련 없는 오류가 발생했습니다");
      }
    }
  }

  // 카카오 로그인 처리 함수
  const handleKakaoSignIn = async () => {
    try {
      console.log('카카오 로그인');
      const kakaoUser = await login();
      console.log('카카오 로그인 성공:', kakaoUser);

      const userInfo = await me();
      console.log('카카오 유저 정보:', userInfo);

      // const result = await axios.post(`${API_URL}/api/auth/kakao`, {
      //   name: userInfo.kakaoAccount?.profile?.nickname,
      //   email: userInfo.kakaoAccount?.email,
      //   provider: 'kakao',
      //   providerId: userInfo.id,
      // });

      // if (result.status === 200 || result.status === 201) {
      //   const { token } = result.data;
      //   await AsyncStorage.setItem('userToken', token);
      //   router.push('/(tabs)/calendar');
      // }

    } catch (error) {
      console.error('카카오 로그인 실패:', error);
    }
  };

  return (
    <View className="flex-1 justify-center items-center bg-background">
      {/* 상단 로고 이미지 */}
      <Image
        source={require("../../assets/images/logo-icon.png")}
        className="mb-[100px]"
        resizeMode="contain"
      />

      {/* 카카오 로그인 버튼 */}
      <TouchableOpacity 
        className="w-96 h-14 bg-[#FEE500] rounded-full justify-center items-center mb-5"
        onPress={handleKakaoSignIn}
      >
        <View className="flex-row items-center">
          <Image
            source={require("../../assets/images/kakaologo.png")}
            className="w-6 h-6 mr-4"
            resizeMode="contain"
          />
          <Text className="text-lg text-textPrimary font-custom">카카오 로그인</Text>
        </View>
      </TouchableOpacity>

      {/* 임시 카카오 로그아웃 버튼 */}
      <TouchableOpacity className="w-[300px] h-[45px] bg-[#ddd] rounded-full justify-center items-center mb-4"
      onPress={() => {
        logout().then(console.log).catch(console.error)
      }}>
        <Text className="text-[16px] text-black font-custom font-bold">
          로그아웃
        </Text>
      </TouchableOpacity>

      {/* 구글 로그인 버튼 */}
      <TouchableOpacity 
        className="w-96 h-14 bg-white rounded-full justify-center items-center"
        onPress={handleGoogleSignIn}
      >
        <View className="flex-row items-center">
          <Image
            source={require("../../assets/images/googlelogo.png")}
            className="w-6 h-6 mr-4"
            resizeMode="contain"
          />
          <Text className="text-lg text-textPrimary font-custom ml-3">
            구글 로그인
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}

export default Login;