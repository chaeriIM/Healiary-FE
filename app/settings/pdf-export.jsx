import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Pressable,
  ScrollView,
} from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function PdfExportScreen() {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedYear, setSelectedYear] = useState(2025);
  const [selectedMonth, setSelectedMonth] = useState(5);

  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  const handleDownload = () => {
    const target = `${selectedYear}년 ${selectedMonth}월`;
    console.log(`${target}의 일기를 PDF로 저장합니다.`);
    // TODO: PDF 저장 처리
  };

  return (
    <View className="flex-1 bg-[#FEFDF6] px-5 pt-16">
      {/* 뒤로가기 */}
      <View className="relative items-center justify-center mb-6">
        <Text className="text-green-600 font-bold text-2xl font-custom">PDF 내보내기</Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="absolute left-0"
        >
          <Ionicons name="chevron-back" size={24} color="black" />
        </TouchableOpacity>
      </View>

      {/* 년/월 선택 */}
      <TouchableOpacity onPress={() => setModalVisible(true)} className="mb-4">
        <Text className="text-center text-lg font-custom">
          {selectedYear}년 {selectedMonth}월 ▼
        </Text>
      </TouchableOpacity>

      {/* PDF 저장 버튼 */}
      <View className="bg-white rounded-xl shadow-md p-4 flex-row justify-between items-center">
        <Text className="text-base font-custom">선택한 달의 작성된 일기 저장하기</Text>
        <TouchableOpacity onPress={handleDownload}>
          <Feather name="download" size={20} color="#79B796" />
        </TouchableOpacity>
      </View>

      {/* 월 선택 모달 */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View className="flex-1 bg-black/30 justify-center items-center px-6">
          <View className="bg-white rounded-xl p-4 w-full max-w-[360px]">
            {/* 연도 선택 */}
            <View className="flex-row justify-between items-center mb-4">
              <TouchableOpacity onPress={() => setSelectedYear((prev) => prev - 1)}>
                <Ionicons name="chevron-back" size={24} color="black" />
              </TouchableOpacity>
              <Text className="text-lg font-custom">{selectedYear}년</Text>
              <TouchableOpacity onPress={() => setSelectedYear((prev) => prev + 1)}>
                <Ionicons name="chevron-forward" size={24} color="black" />
              </TouchableOpacity>
            </View>

            {/* 월 선택 */}
            <View className="flex-wrap flex-row justify-between">
              {months.map((month) => (
                <Pressable
                  key={`month-${month}`}
                  onPress={() => {
                    setSelectedMonth(month);
                    setTimeout(() => setModalVisible(false), 0); // ✅ 여기 수정
                  }}
                  className={`w-[30%] py-2 m-[1.5%] rounded-xl items-center ${
                    month === selectedMonth
                      ? 'bg-[#79B796]'
                      : 'bg-gray-200'
                  }`}
                >
                  <Text
                    className={`font-custom ${
                      month === selectedMonth ? 'text-white' : 'text-black'
                    }`}
                  >
                    {month}월
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
