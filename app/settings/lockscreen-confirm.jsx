import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function LockScreenConfirm() {
  const [pin, setPin] = useState('');
  const router = useRouter();
  const { pin: originalPin } = useLocalSearchParams();

  const handlePress = (value) => {
    if (value === 'del') {
      setPin((prev) => prev.slice(0, -1));
    } else if (pin.length < 4) {
      const newPin = pin + value;
      setPin(newPin);
      if (newPin.length === 4) {
        console.log("입력된 확인용 비밀번호:", newPin);
        setTimeout(() => {
          if (newPin === originalPin) {
            console.log("✅ 비밀번호 일치! 설정으로 이동");
            router.replace('/settings');
          } else {
            console.log("❌ 비밀번호 불일치! 다시 설정 화면으로");
            router.replace('/settings/lockscreen');
          }
        }, 200);
      }
    }
  };

  const keypad = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9'], [' ', '0', 'del']];

  return (
    <View className="flex-1 bg-[#FEFDF6] px-5 relative">
      {/* 뒤로가기 아이콘 */}
      <TouchableOpacity onPress={() => router.back()} className="absolute left-5 top-16 z-10">
        <Ionicons name="chevron-back" size={24} color="black" />
      </TouchableOpacity>

      {/* 본문 콘텐츠 */}
      <View className="flex-1 justify-center items-center">

        {/* 텍스트 + 점 묶음 */}
        <View className="items-center mb-10">
          <Text className="text-xl text-black font-custom font-bold mb-6">
            비밀번호를 한 번 더 입력해 주세요
          </Text>
          <View className="flex-row justify-center items-center pb-20">
            {[0, 1, 2, 3].map((i) => (
              <View
                key={`dot-${i}`}
                className={`w-4 h-4 mx-4 rounded-full ${
                  i < pin.length ? 'bg-[#79B796]' : 'bg-gray-300'
                }`}
              />
            ))}
          </View>
        </View>

        {/* 숫자 키패드 묶음 */}
        <View className="w-[260px] mt-4">
          {keypad.map((row, rowIndex) => (
            <View key={`row-${rowIndex}`} className="flex-row justify-between mb-4">
              {row.map((key, colIndex) => {
                const keyName = `key-${key}-${rowIndex}-${colIndex}`;
                if (key === ' ') return <View key={keyName} className="w-[60px]" />;
                return (
                  <TouchableOpacity
                    key={keyName}
                    onPress={() => handlePress(key)}
                    className="w-[60px] h-[60px] justify-center items-center"
                  >
                    {key === 'del' ? (
                      <Ionicons name="backspace-outline" size={26} color="#333" />
                    ) : (
                      <Text className="text-[35px] text-[#333] font-bold font-custom">{key}</Text>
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
