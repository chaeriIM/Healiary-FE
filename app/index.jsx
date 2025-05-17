import { Text, View } from 'react-native';
import { Link } from 'expo-router';

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center">
      <Text className="text-4xl text-primary">메인 화면</Text>
      <Link href="/calendar">캘린더로 가기</Link>
    </View>
  );
}