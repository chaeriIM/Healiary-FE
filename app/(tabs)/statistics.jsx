// 📁 StatisticsScreen.jsx
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Modal, TouchableOpacity, Pressable, Image, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Dimensions } from 'react-native';
import axios from 'axios';
import { API_URL } from '@env';
import 'expo-linear-gradient';
import { PieChart } from 'react-native-gifted-charts';
import Toast from 'react-native-toast-message';

const screenWidth = Dimensions.get('window').width;

const emotionMap = {
  happy: { emoji: require("../../assets/images/emotions/happy.png"), color: '#FFD9EC' },
  sad: { emoji: require("../../assets/images/emotions/sad.png"), color: '#DCEEFF' },
  excited: { emoji: require("../../assets/images/emotions/excited.png"), color: '#D1F1E2' },
  worried: { emoji: require("../../assets/images/emotions/worried.png"), color: '#FFEAC2' },
  normal: { emoji: require("../../assets/images/emotions/normal.png"), color: '#EFD8FF' },
};

const fetchEmotionSummary = async (year, month) => {
  try {
    const token = await AsyncStorage.getItem('userToken');
      if (!token) {
        console.error('토큰이 없습니다');
        return;
      }

    const res = await axios.get(`${API_URL}/api/static/emotion-ratio-with-summary`, {
      timeout: 50000,
      params: { year, month },
      headers: { Authorization: `Bearer ${token}` },
    });

    return res.data;

  } catch (err) { 
    if (err.response?.status === 403) {
      return { errorMessage: err.response.data.message };
    } else {
      console.log('[❌ Emotion Summary API 요청 실패]', err.message);
      return { errorMessage: '리포트 불러오는 중 문제가 발생했습니다.' };
    }
  }
};

const EmotionDonutChart = ({ emotions, gptMessage }) => {
  const hasEmotions = emotions && emotions.length > 0;
  const hasGPT = gptMessage && gptMessage.trim() !== '';
  if (!hasEmotions && !hasGPT) return null;

  const total = emotions.reduce((sum, item) => sum + item.count, 0);
  const topEmotion = emotions.reduce((max, curr) => (curr.count > max.count ? curr : max), emotions[0]);

  const [selectedEmotion, setSelectedEmotion] = useState(null);

  const chartData = emotions.map(({ emotion, count }) => ({
    value: count,
    color: emotionMap[emotion]?.color || '#ccc',
    onPress: () => setSelectedEmotion({ emotion, count }),
  }));

  const renderLegend = (emotionKey, index) => {
    const emotion = emotionMap[emotionKey];
    if (!emotion) return null;
    return (
      <View key={`legend-${index}`} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
        <View style={{ height: 18, width: 18, marginRight: 10, borderRadius: 4, backgroundColor: emotion.color }} />
        <Image source={emotion.emoji} style={{ width: 18, height: 18, marginRight: 4 }} resizeMode="contain" />
      </View>
    );
  };

  return (
    <View className="w-full">
      {hasEmotions && (
        <View className="bg-white p-4 rounded-2xl shadow mb-6">
          <Text className="text-green-600 font-bold mb-2 font-custom text-left" style = {{marginTop: 10}}>기분 통계</Text>
          <View style={{
            marginVertical: 10,
            marginHorizontal: 10,
            borderRadius: 10,
            paddingVertical: 20,
            backgroundColor: 'white',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <View style={{ position: 'relative', width: 250, height: 250 }}>
              <PieChart
                strokeColor="white"
                strokeWidth={4}
                donut
                data={chartData}
                innerCircleColor="white"
                innerCircleBorderWidth={10}
                innerCircleBorderColor="white"
                showText={false}
                showValuesAsLabels
                textSize={13}
                showTextBackground
                centerLabelComponent={() => (
                  <View style={{ alignItems: 'center' }}>
                    {selectedEmotion ? (
                      <>
                        <Image source={emotionMap[selectedEmotion.emotion]?.emoji} style={{ width: 30, height: 30, marginBottom: 4 }} resizeMode="contain" />
                        <Text style={{ fontSize: 14 }}>{Math.round((selectedEmotion.count / total) * 100)}%</Text>
                      </>
                    ) : (
                      <Image source={emotionMap[topEmotion.emotion]?.emoji} style={{ width: 50, height: 50 }} resizeMode="contain" />
                    )}
                  </View>
                )}
              />
            </View>

            <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-evenly', marginTop: 40 }}>
              {emotions.map(({ emotion }, index) => renderLegend(emotion, index))}
            </View>
          </View>
        </View>
      )}

      {hasGPT && (
        <View className="bg-white p-4 rounded-2xl shadow mb-6">
          <Text className="text-green-600 font-bold mb-2 font-custom text-left" style={{ marginBottom: 15, marginTop: 10}}>월간 리포트</Text>
          <Text className="text-sm font-custom text-gray-700 leading-relaxed text-left ">
            {gptMessage.split('\n').map((line, idx) => (
              <Text key={`gpt-line-${idx}`}>{line}{'\n'}</Text>
            ))}
          </Text>
        </View>
      )}
    </View>
  );
};

export default function StatisticsScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedYear, setSelectedYear] = useState(2025);
  const [selectedMonth, setSelectedMonth] = useState(6);
  const [emotions, setEmotions] = useState([]);
  const [gptMessage, setGptMessage] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const data = await fetchEmotionSummary(selectedYear, selectedMonth);
      console.log('📦 result:', data)

      if (data?.errorType === 'FUTURE') {
        setEmotions([]);
        setGptMessage('');
        Alert.alert('❌ 리포트 생성 불가 ❌', '미래 달의 리포트는 생성할 수 없습니다.');
        return;
      }

      if (data?.errorMessage) {
        setEmotions([]);
        setGptMessage('');
        Alert.alert('❌ 리포트 생성 불가 ❌', data.errorMessage);
        return;
      }

      if (data?.total === null) {
        setEmotions([]);
        setGptMessage('');
        Alert.alert('❌ 리포트 생성 불가 ❌', '작성된 일기가 아직 7개 미만입니다.');
        return;
      }
      
      const emotionMap = data.emotionMap || {};
      const parsedEmotions = Object.entries(emotionMap).map(([emotion, count]) => ({ emotion, count }));
      setEmotions(parsedEmotions);
      setGptMessage(data.aiMessage || '');

      if (data.total !== null) {
        Toast.show({
          type: 'info',
          text1: '✏️ 월간 리포트 갱신',
          text2: '새 일기 작성으로 리포트가 새로고침되었습니다.',
          visibilityTime: 3000,
          position: 'bottom',
        });
      }
    };

    fetchData();
  }, [selectedYear, selectedMonth]);

  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <ScrollView className="flex-1 bg-[#FEFDF6] px-4 pt-14">
      <TouchableOpacity onPress={() => setModalVisible(true)} className="flex-row items-center justify-center mb-4">
        <Text className="text-base font-semibold text-gray-800 mr-1 font-custom">
          {selectedYear}년 {selectedMonth}월
        </Text>
        <Ionicons name="chevron-down" size={18} color="#4B5563" />
      </TouchableOpacity>

      <EmotionDonutChart emotions={emotions} gptMessage={gptMessage} />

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
                  <Text className={`font-custom ${month === selectedMonth ? 'text-white' : 'text-black'}`}>{month}월</Text>
                </Pressable>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}
