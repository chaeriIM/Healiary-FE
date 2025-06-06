import React, { useState } from 'react';
import { Modal, Pressable, View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../assets/Colors';

const MonthYearModal = ({
  visible,
  onClose,
  selectedYear,
  selectedMonth,
  onSelect,
}) => {
  const [modalYear, setModalYear] = useState(selectedYear);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* 배경 누르면 닫힘 */}
      <Pressable
        onPress={onClose}
        className="flex-1 justify-center items-center bg-black/40 px-5"
      >
        {/* 모달 본문 클릭 시 닫히지 않도록 */}
        <Pressable
          onPress={(e) => e.stopPropagation()}
          className="bg-white rounded-2xl p-5 w-full max-w-md"
        >
          {/* 연도 조절 */}
          <View className="flex-row justify-between items-center mb-5">
            <TouchableOpacity onPress={() => setModalYear((prev) => prev - 1)}>
              <Ionicons name="chevron-back" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
            <Text className="text-lg font-custom">{modalYear}년</Text>
            <TouchableOpacity onPress={() => setModalYear((prev) => prev + 1)}>
              <Ionicons name="chevron-forward" size={24} color={Colors.textPrimary} />
            </TouchableOpacity>
          </View>

          {/* 1~12월 배열 */}
          <View className="flex-row flex-wrap justify-between">
            {Array.from({ length: 12 }, (_, i) => (
              <Pressable
                key={i}
                onPress={() => {
                  onSelect(modalYear, i);
                  onClose();
                }}
                className={`w-[30%] m-[1.5%] py-3 rounded-full items-center ${
                  modalYear === selectedYear && i === selectedMonth
                    ? 'bg-primary'
                    : 'bg-gray'
                }`}
              >
                <Text
                  className={`font-custom ${
                    modalYear === selectedYear && i === selectedMonth
                      ? 'text-background'
                      : 'text-textSecondary'
                  }`}
                >
                  {i + 1}월
                </Text>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default MonthYearModal;
