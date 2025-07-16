import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import MonthYearModal from '../../components/MonthYearModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import dayjs from 'dayjs';
import RNHTMLtoPDF from 'react-native-html-to-pdf';
import { API_URL } from '@env';
import { remoteEmotionIcons } from '../../assets/Emotions';

export default function PdfExportScreen() {
  const router = useRouter();
  const now = new Date();
  const [selectedYear, setSelectedYear] = useState(now.getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(now.getMonth() + 1);
  const [modalVisible, setModalVisible] = useState(false);
  const [diaryList, setDiaryList] = useState([]);

  // 다이어리 리스트 가져오기
  useEffect(() => {
    const fetchDiaries = async () => {
      try {
        const token = await AsyncStorage.getItem('userToken');
        if (!token) {
          console.error('토큰이 없습니다');
          setDiaryList([]);
          return;
        }

        const res = await axios.get(`${API_URL}/api/diary`, {
          params: { year: selectedYear, month: selectedMonth },
          headers: { Authorization: `Bearer ${token}` },
        });

        const sorted = Object.values(res.data).sort((a, b) => new Date(a.date) - new Date(b.date));
        setDiaryList(sorted);
      } catch (error) {
        console.error('일기 불러오기 실패:', error);
        setDiaryList([]);
      }
    };

    fetchDiaries();
  }, [selectedYear, selectedMonth]);

  // PDF 저장 함수
  const handleDownload = async () => {
    if (diaryList.length === 0) {
      Alert.alert('작성된 일기가 없습니다.');
      return;
    }

    try {
      const html = generateHTML(diaryList);

      const file = await RNHTMLtoPDF.convert({
        html,
        fileName: `${selectedYear}_${selectedMonth}_diary`,
        directory: 'Documents',
        base64: false,
      });

      console.log('PDF 저장 완료:', file.filePath);
    } catch (error) {
      console.error('PDF 생성 실패:', error);
      Alert.alert('오류', 'PDF 저장 중 오류가 발생했습니다.');
    }
  };

  // HTML 생성 함수
  const generateHTML = (diaryList) => {
    return `
      <html>
        <head>
          <meta charset="UTF-8" />
          <style>
            @font-face {
              font-family: 'insungitCutelivelyjisu';
              src: url('https://fastly.jsdelivr.net/gh/projectnoonnu/noonfonts_11-01@1.0/insungitCutelivelyjisu.woff2') format('woff2');
              font-weight: normal;
              font-style: normal;
            }
            body { font-family: insungitCutelivelyjisu; padding: 20px; }
            h2 { color: #427a5c; }
            .entry { margin-bottom: 80px; }
            .entry h3 { margin-bottom: 8px; }
            .entry p { margin: 5px 0; }
            .image { margin-top: 10px; }
            img { width: 200px; margin-right: 10px; border-radius: 8px; }
            img.emotion { width: 56px; height: auto; }
          </style>
        </head>
        <body>
          <h2>${selectedYear}년 ${selectedMonth}월 다이어리</h2>
          ${diaryList.map(d => `
            <div class="entry">
              <h3>${dayjs(d.date).format('YYYY.MM.DD dddd')}</h3>
              <img class="emotion" src="${remoteEmotionIcons[d.emotion] || ''}" />
              <div class="image">
                ${d.images.map(uri => `<img src="${uri}" />`).join('')}
              </div>
              <p>${d.content}</p>
            </div>
          `).join('')}
        </body>
      </html>
    `;
  };

  return (
    <View className="flex-1 bg-background px-4 pt-16">
      {/* 상단 헤더 */}
      <View className="relative items-center justify-center mb-6">
        <Text className="text-primary text-2xl font-custom">PDF 내보내기</Text>
        <TouchableOpacity onPress={() => router.back()} className="absolute left-0">
          <Ionicons name="chevron-back" size={24} color="#454545" />
        </TouchableOpacity>
      </View>

      {/* 년/월 선택 */}
      <TouchableOpacity onPress={() => setModalVisible(true)} className="mb-4">
        <Text className="text-center text-lg text-textPrimary font-custom m-3">
          {selectedYear}년 {selectedMonth}월 ▼
        </Text>
      </TouchableOpacity>

      {/* PDF 저장 버튼 */}
      <View className="bg-white rounded-xl shadow-md p-4 flex-row justify-between items-center mb-5">
        <Text className="text-base font-custom text-textPrimary">선택한 달의 작성된 일기 저장하기</Text>
        <TouchableOpacity onPress={handleDownload}>
          <Feather name="download" size={20} color="#79B796" />
        </TouchableOpacity>
      </View>

      <Text className="text-textSecondary text-sm text-left self-start px-5 font-custom">
        - {diaryList.length}개의 일기가 선택된 달에 작성되었습니다.
      </Text>

      {/* 월 선택 모달 */}
      <MonthYearModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        selectedYear={selectedYear}
        selectedMonth={selectedMonth - 1}
        onSelect={(year, monthIndex) => {
          setSelectedYear(year);
          setSelectedMonth(monthIndex + 1);
        }}
      />
    </View>
  );
}
