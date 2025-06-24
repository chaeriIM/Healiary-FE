import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { FontAwesome6 } from '@expo/vector-icons';
import { API_URL } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';

// 알림 기본 처리 설정
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

// 알림 권한 요청 + 푸시 토큰 받아오기
const requestNotificationPermission = async () => {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  if (!Device.isDevice) {
    console.error('실제 기기에서만 작동합니다!');
    return null;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    Alert.alert('알림 권한 필요', '설정 > 앱 > 알림에서 권한을 허용해주세요.');
    return null;
  }

  try {
    const tokenData = await Notifications.getExpoPushTokenAsync({
      projectId: '4aca018e-de0b-438e-8bc8-110d978a35b1'
    });    
    console.log('푸시 토큰:', tokenData.data);
    return tokenData.data;
  } catch (err) {
    console.error('푸시 토큰 발급 실패:', err);
    return null;
  }
};

// 알림 예약 (매일 저녁 8시)
const scheduleDiaryNotification = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync(); // 중복 방지
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '오늘의 감정 다이어리 ✍️',
      body: '하루를 돌아보며 감정을 기록해보세요!',
    },
    trigger: {
      hour: 20,
      minute: 0,
      repeats: true,
    },
  });
};

// 테스트용: 5초 후 알림
const testImmediateNotification = async () => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '🔔 테스트 알림입니다',
      body: '5초 후 알림 테스트 성공!',
    },
    trigger: { seconds: 5 }, // 5초 후 실행
  });
};

// 서버에 알림 설정 저장
const updateNotificationSetting = async (newState) => {
  try {
    const token = await AsyncStorage.getItem('userToken');
    if (!token) {
      console.error('토큰이 없습니다');
      return;
    }

    await axios.put(
      `${API_URL}/api/auth/notifications`,
      { enabled: newState },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log(`서버에 알림 설정 ${newState ? 'ON' : 'OFF'}`);
  } catch (error) {
    console.error('알림 설정 업데이트 실패:', error);
  }
};

export default function NotificationScreen() {
  const router = useRouter();
  const [enabled, setEnabled] = useState(false);

  // 토글 버튼 처리
  const toggleNotification = async () => {
    const newState = !enabled;
    setEnabled(newState);

    console.log('전송 전 알림 상태:', newState, typeof newState);

    if (newState) {
      const token = await requestNotificationPermission();
      console.log('token', token);
      if (!token) return;

      await testImmediateNotification();
      Alert.alert('알림 설정 완료', '곧 테스트 알림이 전송됩니다.');
      // await scheduleDiaryNotification();
      // Alert.alert('알림 설정 완료', '매일 저녁 8시에 알림이 전송됩니다.');
    } else {
      await Notifications.cancelAllScheduledNotificationsAsync();
      Alert.alert('알림 해제됨', '앞으로 알림이 전송되지 않습니다.');
    }

    await updateNotificationSetting(newState);
  };

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('userToken');
      if (!token) {
        console.error('토큰이 없습니다');
        return;
      }

      try {
        const res = await axios.get(`${API_URL}/api/auth/notifications`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log('서버에서 받아온 알림 설정 상태:', res.data.enabled);
        setEnabled(res.data.enabled);
      } catch (err) {
        console.error('알림 설정 조회 실패:', err);
      }
    })();
  }, []);

  return (
    <View className="flex-1 bg-background px-4 pt-16">
      {/* 상단 헤더 */}
      <View className="relative items-center justify-center mb-6">
        <Text className="text-primary font-custom text-2xl">알림</Text>
        <TouchableOpacity onPress={() => router.back()} className="absolute left-0">
          <Ionicons name="chevron-back" size={24} color="#454545" />
        </TouchableOpacity>
      </View>

      {/* 알림 토글 영역 */}
      <View className="bg-white shadow-md rounded-xl p-4 flex-row justify-between items-center">
        <Text className="text-base font-custom text-textPrimary">일기 알림 받기</Text>
        <TouchableOpacity onPress={toggleNotification}>
          <FontAwesome6 name={enabled ? 'toggle-on' : 'toggle-off'} size={35} color={enabled ? '#79B796' : '#E2E2E2'} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

/*import { View, Text, TouchableOpacity, Platform } from 'react-native';
import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { FontAwesome6 } from '@expo/vector-icons';
import { API_URL } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';


// 알림 기본 처리 설정
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

// 알림 권한 요청 + 푸시 토큰 받아오기
const requestNotificationPermission = async () => {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  if (!Device.isDevice) {
    console.error('실제 기기에서만 작동합니다!');
    return null;
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;

  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  if (finalStatus !== 'granted') {
    Alert.alert('알림 권한 필요', '설정 > 앱 > 알림에서 권한을 허용해주세요.');
    return null;
  }

  try {
    const tokenData = await Notifications.getExpoPushTokenAsync({
      projectId: '4aca018e-de0b-438e-8bc8-110d978a35b1'
    });
    console.log('푸시 토큰:', tokenData.data);
    return tokenData.data;
  } catch (err) {
    console.error('푸시 토큰 발급 실패:', err);
    return null;
  }
};

// 알림 예약 (매일 저녁 8시)
const scheduleDiaryNotification = async () => {
  await Notifications.cancelAllScheduledNotificationsAsync(); // 중복 방지
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '오늘의 감정 다이어리 ✍️',
      body: '하루를 돌아보며 감정을 기록해보세요!',
    },
    trigger: {
      hour: 20,
      minute: 0,
      repeats: true,
    },
  });
};

// 테스트용: 5초 후 알림
const testImmediateNotification = async () => {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: '🔔 테스트 알림입니다',
      body: '5초 후 알림 테스트 성공!',
    },
    trigger: { seconds: 5 }, // 5초 후 실행
  });
};

// 서버에 알림 설정 저장
const updateNotificationSetting = async (newState) => {
  try {
    const token = await AsyncStorage.getItem('userToken');
    console.log('🔑 AsyncStorage에서 가져온 토큰:', token);
    if (!token) {
      console.error('토큰이 없습니다');
      return;
    }

    console.log('서버에 보낼 상태:', newState); 
    
    await axios.put(
      ${API_URL}/api/auth/notifications,
      { enabled: newState },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: Bearer ${token},
        },
      }
    );
    console.log(서버에 알림 설정 ${newState ? 'ON' : 'OFF'});
  } catch (error) {
    console.error('알림 설정 업데이트 실패:', error);
  }
};

export default function NotificationScreen() {
  const router = useRouter();
  const [enabled, setEnabled] = useState(false);

  // 토글 버튼 처리
  const toggleNotification = async () => {
    const newState = !enabled;
    console.log('전송 전 알림 상태:', newState, typeof newState);
    setEnabled(newState);

    if (newState) {
      const token = await requestNotificationPermission();
      console.log('token', token);
      if (!token) return;

      await testImmediateNotification();
      Alert.alert('알림 설정 완료', '곧 테스트 알림이 전송됩니다.');
      // await scheduleDiaryNotification();
      // Alert.alert('알림 설정 완료', '매일 저녁 8시에 알림이 전송됩니다.');
    } else {
      await Notifications.cancelAllScheduledNotificationsAsync();
      Alert.alert('알림 해제됨', '앞으로 알림이 전송되지 않습니다.');
    }

    await updateNotificationSetting(newState);
  };

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('userToken');
      if (!token) {
        console.error('토큰이 없습니다');
        return;
      }

      try {
        const res = await axios.get(${API_URL}/api/auth/notifications, {
          headers: {
            Authorization: Bearer ${token},
          },
        });

        console.log('서버에서 받아온 알림 설정 상태:', res.data.enabled);
        setEnabled(res.data.enabled);
        console.log('서버 전체 응답:', res.data);
      } catch (err) {
        console.error('알림 설정 조회 실패:', err);
      }
    })();
  }, []);

*/