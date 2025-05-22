import { View, Text, TouchableOpacity, Image } from 'react-native';
import React, { useState } from 'react';
import dayjs from 'dayjs';
import { useRouter } from 'expo-router';
import { emotionIcons } from '../../assets/Emotions';
import MonthYearModal from '../../components/MonthYearModal';

const dummyDiaries = {
  '2025-05-09': 'emotion3',
  '2025-05-11': 'emotion1',
};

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
const CalendarDay = ({ date, isToday, emotion }) => (
  <View className="w-10 h-16 m-1 mb-3 items-center">
    {/* 감정 이모지 */}
    <View
      className={`w-12 h-12 rounded-full items-center justify-center bg-gray ${
        isToday ? 'border-2 border-primary' : ''
      }`}
    >
      {emotion && (
        <Image
          source={emotionIcons[emotion]}
          className="w-12 h-12"
          resizeMode="contain"
        />
      )}
    </View>
    {/* 날짜 숫자 */}
    <Text
      className={`mt-1 text-sm font-custom ${
        isToday ? 'text-primary' : 'text-textPrimary'
      }`}
    >
      {date.date()}
    </Text>
  </View>
);

const calendar = () => {
  const router = useRouter();

  const today = dayjs();
  const [currentDate, setCurrentDate] = useState(today);

  const year = currentDate.year();
  const month = currentDate.month();

  // 날짜 리스트 생성
  const calendarDates = generateCalendarDates(year, month);
  const weeks = getWeeks(calendarDates);

  const [modalVisible, setModalVisible] = useState(false);

  // 개별 날짜 셀을 조건에 따라 렌더링하는 함수
  const renderDay = (date, index) => {
    if (!date) {
      return <View key={index} className="w-10 h-16 m-1" />;
    }

    const dateStr = date.format('YYYY-MM-DD');
    const isToday = date.isSame(today, 'day');
    const emotion = dummyDiaries[dateStr];

    return (
      <CalendarDay
        key={index}
        date={date}
        isToday={isToday}
        emotion={emotion}
      />
    );
  };

  return (
    <View className="flex-1 bg-background px-4 pt-20">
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

      {/* 다이어리 작성 버튼 */}
      <TouchableOpacity
        onPress={() => router.push('/write-diary')}
        className="bg-primary px-6 py-3 rounded-lg mt-6 self-center"
      >
        <Text className="text-white font-custom text-base">다이어리 작성</Text>
      </TouchableOpacity>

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
    </View>
  );
};

export default calendar;
