import { Text, View } from 'react-native';
import { Link } from 'expo-router';
import {useEffect} from 'react';
import { getKeyHashAndroid, initializeKakaoSDK } from '@react-native-kakao/core';

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-4xl text-primary">메인 화면</Text>
      <Link href="/calendar">캘린더로 가기</Link>
      <Link href="/auth/login">로그인으로 가기</Link>
    </View>
  );
}

{/* //로그인 화면 보는 로직
  export default function Index() {
  const router = useRouter();

  useEffect(() => {
    InteractionManager.runAfterInteractions(() => {
      const isLoggedIn = false; 
      if (!isLoggedIn) {
        router.replace("/auth/login");
      } else {
        router.replace("/(tabs)");
      }
    });
  }, []);

  return null;
}*/}
