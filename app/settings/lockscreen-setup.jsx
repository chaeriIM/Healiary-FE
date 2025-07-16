import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';

export default function LockScreenSetup() {
  const [step, setStep] = useState(1); // 1: 입력, 2: 확인
  const [firstPin, setFirstPin] = useState('');
  const [pin, setPin] = useState('');
  const router = useRouter();

  const handlePress = (value) => {
    if (value === 'del') {
      setPin((prev) => prev.slice(0, -1));
    } else if (pin.length < 4) {
      const newPin = pin + value;
      setPin(newPin);

      if (newPin.length === 4) {
        setTimeout(async () => {
          if (step === 1) {
            setFirstPin(newPin);
            setPin('');
            setStep(2);
          } else {
            if (newPin === firstPin) {
              await SecureStore.setItemAsync('appPin', newPin);
              Alert.alert('비밀번호가 설정되었습니다.');
              router.replace('/settings/lockscreen');
            } else {
              Alert.alert('비밀번호가 일치하지 않습니다.');
              setPin('');
              setFirstPin('');
              setStep(1);
            }
          }
        }, 200);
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
    <View className="flex-1 bg-background px-5 relative">
      {/* ← 뒤로가기 아이콘 */}
      <TouchableOpacity onPress={() => router.back()} className="absolute left-5 top-16 z-10">
        <Ionicons name="chevron-back" size={24} color="#454545" />
      </TouchableOpacity>

      {/* 본문 콘텐츠 */}
      <View className="flex-1 justify-center items-center">
        {/* 텍스트 + 점 묶음 */}
        <View className="items-center mb-10">
          <Text className="text-xl text-textPrimary font-custom mb-6">비밀번호를 설정해 주세요</Text>
          <View className="flex-row justify-center items-center pb-20">
            {[0, 1, 2, 3].map((i) => (
              <View key={`dot-${i}`} className={`w-4 h-4 mx-4 rounded-full ${i < pin.length ? 'bg-primary' : 'bg-gray'}`} />
            ))}
          </View>
        </View>

        {/* 숫자 키패드 묶음 */}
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
    </View>
  );
}
