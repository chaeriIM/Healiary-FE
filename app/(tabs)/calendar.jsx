import { View, Text, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import React, { useState, useEffect } from 'react';
import dayjs from 'dayjs';
import axios from 'axios';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { emotionIcons } from '../../assets/Emotions';
import MonthYearModal from '../../components/MonthYearModal';
import Colors from '../../assets/Colors';
import { API_URL } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';

console.log('[✅] API_URL:', API_URL);


const days = ['일', '월', '화', '수', '목', '금', '토'];

// 해당 월의 캘린더용 날짜 배열을 생성
const generateCalendarDates = (year, month) => {
  const startOfMonth = dayjs(`${year}-${month + 1}-01`);
  const daysInMonth = startOfMonth.endOf('month').date();
  const startDay = startOfMonth.day();

  const dates = [];
  // 앞쪽 빈칸
  for (let i = 0; i < startDay; i++) {
    dates.push(null);
  }
  // 날짜 채우기
  for (let i = 1; i <= daysInMonth; i++) {
    dates.push(dayjs(`${year}-${month + 1}-${i}`));
  }
  // 뒤쪽 빈칸
  const remaining = 7 - (dates.length % 7);
  if (remaining < 7) {
    for (let i = 0; i < remaining; i++) {
      dates.push(null);
    }
  }
  return dates;
};

// 날짜 배열을 7일 단위로 잘라 주별 날짜 배열로 반환
const getWeeks = (dates) => {
  const weeks = [];
  for (let i = 0; i < dates.length; i += 7) {
    weeks.push(dates.slice(i, i + 7));
  }
  return weeks;
};

// 달력의 하루를 렌더링하는 컴포넌트
const CalendarDay = ({ date, isToday, emotion, isSelected }) => (
  <View className="w-10 h-16 m-1 mb-3 items-center">
    {/* 감정 이모지 */}
    <View
      className={`w-12 h-12 rounded-full items-center justify-center ${
        emotion ? '' : 'bg-gray'
      } ${isToday && !emotion ? 'border-2 border-primary' : ''}`}
    >
      {emotion && (
        <Image
          source={emotionIcons[emotion]}
          className="w-14 h-14"
          resizeMode="contain"
        />
      )}
    </View>
    {/* 날짜 숫자 */}
    <View
      className={`mt-1 w-8 items-center justify-center rounded-full ${
        isSelected ? 'bg-primary' : ''
      }`}
    >
      <Text
        className={`text-sm font-custom ${
          isSelected ? 'text-background' : isToday ? 'text-primary' : 'text-textPrimary'
        }`}
      >
        {date.date()}
      </Text>
    </View>
  </View>
);

const Calendar = () => {
  const router = useRouter();
  const today = dayjs();
  const [currentDate, setCurrentDate] = useState(today);
  const [selectedDiary, setSelectedDiary] = useState(null);
  const [summary, setSummary] = useState('');
  const [diaries, setDiaries] = useState({});
  const year = currentDate.year();
  const month = currentDate.month();
  const [modalVisible, setModalVisible] =useState(false);

  // 월별 다이어리 불러오기
  useEffect(() => {
    const fetchDiaries = async () => {
      try {
        //token test위한 임시부여
        const token = await AsyncStorage.getItem('userToken');
      if (!token) {
        console.error('토큰이 없습니다');
        return;
      }

        if (!token) {
          console.log(token)
          console.error('토큰이 없습니다');
          return;
        }

        const res = await axios.get(`${API_URL}/api/diary`, {
          timeout: 100000,
          params: { year: year, month: month + 1 },
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setDiaries(res.data);
        setSelectedDiary(null); // 월 변경시 선택된 일기 초기화
      } catch (error) {
        console.error(error);
      }
    };

    fetchDiaries();
  }, [year, month]);

  // 날짜 리스트 생성
  const calendarDates = generateCalendarDates(year, month);
  const weeks = getWeeks(calendarDates);

  // 개별 날짜 셀을 조건에 따라 렌더링하는 함수
  const renderDay = (date, index) => {
    if (!date) {
      return <View key={index} className="w-10 h-16 m-1" />;
    }

    const dateStr = date.format('YYYY-MM-DD');
    const isToday = date.isSame(today, 'day');
    const diary = diaries[dateStr];
    const emotion = diary?.emotion;
    const isSelected = selectedDiary?.date === dateStr;

    return (
      <TouchableOpacity
        key={index}
        onPress={() => {
          if (date.isAfter(today, 'day')) {
            Alert.alert('알림', '미래의 하루는 기록할 수 없습니다.');
            return;
          }
          
          if (diary) {
            const diaryId = diary?.diaryId || diary?._id;
            console.log('diary', diary);
            console.log('diaryId', diaryId);
            setSelectedDiary(diary);
            fetchSummaryByDiaryId(diaryId, diary);
          } else {
            setSelectedDiary(null);
            setSummary('');
            router.push({ pathname: 'diary/write-diary', params: { date: dateStr } });
          }
        }}
      >
        <CalendarDay date={date} isToday={isToday} emotion={emotion} isSelected={isSelected} />
      </TouchableOpacity>
    );
  };

  // 다이어리 수정 처리 함수
  const handleEdit = () => {
    if (!selectedDiary) return;

    router.push({
      pathname: 'diary/edit-diary',
      params: {
        date: selectedDiary.date,
        emotion: selectedDiary.emotion,
        content: selectedDiary.content,
        images: JSON.stringify(selectedDiary.images),
      },
    });
  };

  // 다이어리 삭제 처리 함수
  const handleDelete = async () => {
    Alert.alert(
      '알림',
      '일기를 삭제할까요?',
      [
        { text: '취소', style: 'cancel' },
        { text: '삭제', style: 'destructive', onPress: async () => {
            try {
              //const token = await AsyncStorage.getItem('userToken');
              //if (!token) {
              //  console.error('토큰이 없습니다');
              //  return;
              //}
              let token = await AsyncStorage.getItem('userToken');

              if (!token && __DEV__){
                console.warn('개발 모드: 임시 토큰 사용');
                token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODI3N2ZmMzMyNGY4NTJlYmJkMGYxMzUiLCJlbWFpbCI6ImpvaG5AZXhhbXBsZS5jb20iLCJpYXQiOjE3NDk4NjkwNTYsImV4cCI6MTc1MDQ3Mzg1Nn0.YRhZnXPzlj6KUd8hYzJeuzl0vuq14wrRTNAHtx2tRbQ'
              }

              if (!token) {
                console.log(token)
                console.error('토큰이 없습니다');
              return;
              }

              await axios.delete(`${API_URL}/api/diary`, {
                timeout: 100000,
                data: { date: selectedDiary.date },
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              });

              // 삭제 후 UI 갱신
              const updatedDiaries = { ...diaries };
              delete updatedDiaries[selectedDiary.date];
              setDiaries(updatedDiaries);
              setSelectedDiary(null);

              Alert.alert('알림', '일기가 삭제되었습니다.');
            } catch (error) {
              console.error(error);
            }
          }
        },
      ],
      { cancelable: true }
    );
  };

  // 일기 분석 처리 함수
  const analyzeDiarySummary = async (diaryId, content, emoji) => {
    try {
      const res = await axios.post(`${API_URL}/api/monthly-report/analyze`, {
        diaryId,
        content,
        emoji,
      });
      if (res.data.summary) {
        setSummary(res.data.summary);
      } else {
        setSummary('요약 분석 실패');
      }
    } catch (error) {
      console.error('GPT 분석 오류:', error.message);
      setSummary('GPT 요약 생성 실패');
    }
  };

  // 일일 리포트 불러오는 함수
  const fetchSummaryByDiaryId = async (diaryId, diary) => {
    try {
      const res = await axios.get(`${API_URL}/api/monthly-report/summary/by-diary/${diaryId}`);
      if (res.data.summary) {
        setSummary(res.data.summary);
      } else {
        await analyzeDiarySummary(diaryId, diary.content, diary.emotion);
      }
    } catch (error) {
      console.error('Summary 가져오기 실패:', error.message);
      setSummary('요약 가져오기 실패');
    }
  };

  return (
    <ScrollView className="flex-1 bg-background px-4 pt-20"
     contentContainerStyle={{ paddingBottom: 100 }}>
      {/* 년/월 표시 */}
      <TouchableOpacity onPress={() => setModalVisible(true)}>
        <Text className="text-center text-lg text-textPrimary font-custom m-3">
          {year}년 {month + 1}월 ▼
        </Text>
      </TouchableOpacity>

      {/* 요일 헤더 */}
      <View className="flex-row justify-between my-5">
        {days.map((day, idx) => (
          <Text
            key={idx}
            className="w-10 text-center text-primary text-base font-custom"
          >
            {day}
          </Text>
        ))}
      </View>

      {/* 날짜들 */}
      <View className="gap-y-2">
        {weeks.map((week, rowIndex) => (
          <View key={rowIndex} className="flex-row justify-between">
            {week.map((date, colIndex) =>
              renderDay(date, rowIndex * 7 + colIndex)
            )}
          </View>
        ))}
      </View>

      {/* 선택된 일기 표시 */}
      {selectedDiary && (
        <>
          <View className="mt-4 flex-row justify-end gap-2">
            {/* 수정 버튼 */}
            <TouchableOpacity className="py-2" onPress={handleEdit}>
              <MaterialIcons name="edit" size={24} color={Colors.textSecondary} />
            </TouchableOpacity>
            {/* 삭제 버튼 */}
            <TouchableOpacity className="py-2" onPress={handleDelete}>
              <MaterialIcons name="delete" size={24} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>
          <View className="mb-5 p-4 rounded-xl bg-white shadow-md">
            {/* 이모지와 날짜 */}
            <View className="flex-row items-center mb-3">
              <Image
                source={emotionIcons[selectedDiary.emotion]}
                className="w-10 h-10 mr-3"
                resizeMode="contain"
              />
              <Text className="text-base font-custom text-textPrimary">
                {dayjs(selectedDiary.date).format('YYYY년 M월 D일 dddd')}
              </Text>
            </View>

            {/* 일기 내용 */}
            <Text className="font-custom text-sm text-textSecondary mb-3">
              {selectedDiary.content}
            </Text>

            {/* 이미지 */}
            {selectedDiary.images && selectedDiary.images.length > 0 && (
              <View className="flex-row flex-wrap gap-2 mb-3">
                {selectedDiary.images.map((url, idx) => (
                  <Image
                    key={idx}
                    source={{ uri: url }}
                    className="w-24 h-24 rounded-lg"
                    resizeMode="cover"
                  />
                ))}
              </View>
            )}
          </View>

          {/* 일일 리포트 */}
          <View className="mb-6 p-4 rounded-xl bg-primary shadow-md">
            <Text className="font-custom text-sm text-background">{summary || '생성중...'}</Text>
          </View>
        </>
      )}
      
      {/* 월 선택 모달 */}
      <MonthYearModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        selectedYear={year}
        selectedMonth={month}
        onSelect={(newYear, newMonth) =>
          setCurrentDate(dayjs(`${newYear}-${newMonth + 1}-01`))
        }
      />
    </ScrollView>
  );
};

export default Calendar;