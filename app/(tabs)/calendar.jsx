import { View, Text, TouchableOpacity, Image, ScrollView, Alert } from 'react-native';
import React, { useState } from 'react';
import dayjs from 'dayjs';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { emotionIcons } from '../../assets/Emotions';
import MonthYearModal from '../../components/MonthYearModal';
import Colors from '../../assets/Colors';

const dummyDiaries = {
  '2025-05-14': {
    date: '2025-05-14',
    emotion: 'happy',
    content: '오늘은 산책을 해서 기분이 좋았다.',
    imageUrls: [
      'https://www.chosun.com/resizer/v2/A27TEELC23MV4ELGZCI5CUKFNE.jpg?auth=fa2d2dc1b082e0fc5a494d90908a485c2d7d91bb67036e0096fb1cfd347e1c19&width=540&height=429&smart=true',
      'https://i.namu.wiki/i/sJP57jG46ZMxtguzyqmOl-xyOqW6yteOiTfiKzlLkJFrO0HmDQh_DVdnTJp_zo7MWkjVbpFHDwnJJIcWrq-ViQ.webp',
    ]
  },
  '2025-05-18': {
    date: '2025-05-18',
    emotion: 'worried',
    content: '비가 와서 살짝 우울했지만, 따뜻한 차를 마시며 여유로운 시간을 보냈다.',
    imageUrls: [
      'https://blog.kakaocdn.net/dn/dRv0f4/btsjX3Y3oP0/T5o2Ds9IkkKwFeKEwm0vfK/img.png',
    ]
  },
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
const CalendarDay = ({ date, isToday, emotion, isSelected }) => (
  <View className="w-10 h-16 m-1 mb-3 items-center">
    {/* 감정 이모지 */}
    <View
      className={`w-12 h-12 rounded-full items-center justify-center ${
        emotion ? '' : 'bg-gray'
      } ${isToday ? 'border-2 border-primary' : ''}`}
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

// 다이어리 삭제 핸들러 함수
const handleDelete = () => {
  Alert.alert(
    '알림',
    '일기를 삭제할까요?',
    [
      { text: '취소', style: 'cancel' },
      { text: '삭제', style: 'destructive', onPress: () => {
          // 삭제 로직
        }
      },
    ],
    { cancelable: true }
  );
};

const Calendar = () => {
  const router = useRouter();

  const today = dayjs();
  const [currentDate, setCurrentDate] = useState(today);
  const [selectedDiary, setSelectedDiary] = useState(null);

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
    const diary = dummyDiaries[dateStr];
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
            setSelectedDiary(diary);
          } else {
            setSelectedDiary(null);
            router.push({ pathname: 'diary/write-diary', params: { date: dateStr } });
          }
        }}
      >
        <CalendarDay date={date} isToday={isToday} emotion={emotion} isSelected={isSelected} />
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView className="flex-1 bg-background px-4 pt-20">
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
          {/* 수정 & 삭제 */}
          <View className="mt-4 flex-row justify-end gap-2">
            <TouchableOpacity
              className="py-2"
              onPress={() =>
                router.push({
                  pathname: 'diary/edit-diary',
                  params: {
                    date: selectedDiary.date,
                    emotion: selectedDiary.emotion,
                    content: selectedDiary.content,
                    images: JSON.stringify(selectedDiary.imageUrls),
                  },
                })
              }
            >
              <MaterialIcons name="edit" size={24} color={Colors.textSecondary} />
            </TouchableOpacity>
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
            {selectedDiary.imageUrls && selectedDiary.imageUrls.length > 0 && (
              <View className="flex-row flex-wrap gap-2 mb-3">
                {selectedDiary.imageUrls.map((url, idx) => (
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
            <Text className="font-custom text-sm text-background">블라블라블라블라</Text>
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
