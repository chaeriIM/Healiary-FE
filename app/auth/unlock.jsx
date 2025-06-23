import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as SecureStore from 'expo-secure-store';
import { useRouter } from 'expo-router';

export default function UnlockScreen() {
  const [pin, setPin] = useState('');
  const router = useRouter();

  const handlePress = async (value) => {
    if (value === 'del') {
      setPin((prev) => prev.slice(0, -1));
    } else if (pin.length < 4) {
      const newPin = pin + value;
      setPin(newPin);

      if (newPin.length === 4) {
        const storedPin = await SecureStore.getItemAsync('appPin');

        if (newPin === storedPin) {
          // 잠금 해제 성공
          router.replace('/(tabs)/calendar');
        } else {
          Alert.alert('비밀번호가 일치하지 않습니다.');
          setPin('');
        }
      }
    }
  };

  const keypad = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    [' ', '0', 'del'],
  ];

  return (
    <View className="flex-1 bg-background px-5 pt-20 items-center">
      <Text className="text-xl text-textPrimary font-custom mb-6 mt-20 pt-20">비밀번호를 입력해 주세요</Text>

      {/* 입력된 PIN 표시 */}
      <View className="flex-row justify-center items-center pb-20 mb-10">
        {[0, 1, 2, 3].map((i) => (
          <View key={`dot-${i}`} className={`w-4 h-4 mx-4 rounded-full ${i < pin.length ? 'bg-primary' : 'bg-gray'}`} />
        ))}
      </View>

      {/* 키패드 */}
      <View className="w-full max-w-[300px] mt-4 px-4">
        {keypad.map((row, rowIndex) => (
          <View
            key={`row-${rowIndex}`}
            className="flex-row justify-between mb-4"
          >
            {row.map((key, colIndex) => {
              const keyName = `key-${key}-${rowIndex}-${colIndex}`;
      
              if (key === ' ') {
                return <View key={keyName} className="w-[60px]" />;
              }
      
              return (
                <TouchableOpacity
                  key={keyName}
                  onPress={() => handlePress(key)}
                  className="w-[60px] aspect-square justify-center items-center"
                >
                  {key === 'del' ? (
                    <Ionicons name="backspace-outline" size={26} color="#454545" />
                  ) : (
                    <Text className="text-4xl text-textPrimary font-custom">
                      {key}
                    </Text>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View> 
    </View>
  );
}
