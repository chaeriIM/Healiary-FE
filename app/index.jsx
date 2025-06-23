import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

export default function Index() {
  const router = useRouter();
  
  useEffect(() => {
    const checkAppAccess = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');

        if (!token) {
          router.replace('/auth/login');
          return;
        }

        const appPin = await SecureStore.getItemAsync('appPin');

        if (appPin && appPin !== '') {
          router.replace('/auth/unlock');
        } else {
          router.replace('/(tabs)/calendar');
        }
      } catch (error) {
        console.error('앱 접근 검사 중 오류:', error);
        router.replace('/auth/login');
      }
    };

    checkAppAccess();
  }, []);

  return null;
}
