import React, { useState } from 'react';
import { View, Text, ScrollView, Modal, TouchableOpacity, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { G, Circle, Text as SvgText } from 'react-native-svg';

const DonutChart = () => {
  const radius = 80;
  const strokeWidth = 30;
  const center = radius + strokeWidth;
  const circumference = 2 * Math.PI * radius;

  const data = [
    { percentage: 45, color: '#DCEEFF', emoji: '😢' },
    { percentage: 26, color: '#FFD9EC', emoji: '😊' }, // 강조 대상
    { percentage: 12, color: '#D1F1E2', emoji: '😮' },
    { percentage: 7, color: '#FFEAC2', emoji: '😠' },
    { percentage: 5, color: '#EFD8FF', emoji: '😐' },
    { percentage: 5, color: '#FFE4C8', emoji: '🤔' },
  ];

  let rotation = -90;
  const topEmotion = data[1]; // 😊 26%

  return (
    <View className="items-center font-custom">
      <Svg width={center * 2.5} height={center * 2}>
        <G rotation="0" origin={`${center}, ${center}`}>
          {data.map((item, index) => {
            const strokeDasharray = `${(item.percentage / 100) * circumference}, ${circumference}`;
            const rotate = rotation;
            rotation += (item.percentage / 100) * 360;

            return (
              <G key={index} rotation={rotate} origin={`${center}, ${center}`}>
                <Circle
                  cx={center}
                  cy={center}
                  r={radius}
                  stroke={item.color}
                  strokeWidth={strokeWidth}
                  strokeDasharray={strokeDasharray}
                  fill="transparent"
                />
              </G>
            );
          })}

          {/* 중앙 (원 안) 이모지 + % 표시 */}
          <SvgText x={center} y={center - 5} textAnchor="middle" fontSize="24" fill="#333">
            {topEmotion.emoji}
          </SvgText>
          <SvgText x={center} y={center + 20} textAnchor="middle" fontSize="16" fill="#666">
            {topEmotion.percentage}%
          </SvgText>

          {/* 오른쪽 바깥쪽 강조 이모지 */}
          <G x={center * 2.05} y={center - 50}>
            <Circle cx="0" cy="0" r="14" fill="#FFE176" />
            <SvgText
              x="0"
              y="5"
              textAnchor="middle"
              fontSize="14"
              fill="#333"
            >
              {topEmotion.emoji}
            </SvgText>
            <SvgText
              x="24"
              y="5"
              fontSize="14"
              fill="#333"
              textAnchor="start"
            >
              {topEmotion.percentage}%
            </SvgText>
          </G>
        </G>
      </Svg>
    </View>
  );
};

export default function StatisticsScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedYear, setSelectedYear] = useState(2025);
  const [selectedMonth, setSelectedMonth] = useState(5);

  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <ScrollView className="flex-1 bg-[#FEFDF6] px-4 pt-14">
      <TouchableOpacity
        onPress={() => setModalVisible(true)}
        className="flex-row items-center justify-center mb-4"
      >
        <Text className="text-base font-semibold text-gray-800 mr-1 font-custom">
          {selectedYear}년 {selectedMonth}월
        </Text>
        <Ionicons name="chevron-down" size={18} color="#4B5563" />
      </TouchableOpacity>

      <View className="bg-white p-4 rounded-2xl shadow mb-4">
        <Text className="text-green-600 font-custom font-bold mb-2 text-left">기분 통계</Text>
        <DonutChart />
      </View>

      <View className="bg-white p-4 rounded-2xl shadow mb-6">
        <Text className="text-green-600 font-bold mb-2 font-custom text-left">월간 리포트</Text>
        <Text className="text-sm font-custom text-gray-700 leading-relaxed text-left">
          ~~~ 생각이다. ~~~ 해봤다.{"\n"}
          블라블라블라블라블라블라블라블라블라블라...
        </Text>
      </View>

      <Modal visible={modalVisible} transparent animationType="fade">
        <View className="flex-1 bg-black/30 justify-center items-center px-6">
          <View className="bg-white rounded-xl p-4 w-full max-w-[360px]">
            <View className="flex-row justify-between items-center mb-4">
              <TouchableOpacity onPress={() => setSelectedYear((prev) => prev - 1)}>
                <Ionicons name="chevron-back" size={24} color="black" />
              </TouchableOpacity>
              <Text className="text-lg font-custom">{selectedYear}년</Text>
              <TouchableOpacity onPress={() => setSelectedYear((prev) => prev + 1)}>
                <Ionicons name="chevron-forward" size={24} color="black" />
              </TouchableOpacity>
            </View>

            <View className="flex-wrap flex-row justify-between">
              {months.map((month) => (
                <Pressable
                  key={month}
                  onPress={() => {
                    setSelectedMonth(month);
                    setTimeout(() => setModalVisible(false), 0);
                  }}
                  className={`w-[30%] py-2 m-[1.5%] rounded-xl items-center ${
                    month === selectedMonth ? 'bg-[#79B796]' : 'bg-gray-200'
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
    </ScrollView>
  );
}
