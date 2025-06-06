// components/Calendar.jsx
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

const days = ['일', '월', '화', '수', '목', '금', '토'];

const generateCalendarDates = (year, month) => {
  const startOfMonth = dayjs(`${year}-${month + 1}-01`);
  const daysInMonth = startOfMonth.endOf('month').date();
  const startDay = startOfMonth.day();

  const dates = [];
  for (let i = 0; i < startDay; i++) dates.push(null);
  for (let i = 1; i <= daysInMonth; i++) dates.push(dayjs(`${year}-${month + 1}-${i}`));
  const remaining = 7 - (dates.length % 7);
  if (remaining < 7) for (let i = 0; i < remaining; i++) dates.push(null);
  return dates;
};

const getWeeks = (dates) => {
  const weeks = [];
  for (let i = 0; i < dates.length; i += 7) weeks.push(dates.slice(i, i + 7));
  return weeks;
};

const CalendarDay = ({ date, isToday, emotion, isSelected }) => (
  <View className="w-10 h-16 m-1 mb-3 items-center">
    <View className={`w-12 h-12 rounded-full items-center justify-center ${emotion ? '' : 'bg-gray'} ${isToday ? 'border-2 border-primary' : ''}`}>
      {emotion && <Image source={emotionIcons[emotion]} className="w-14 h-14" resizeMode="contain" />}
    </View>
    <View className={`mt-1 w-8 items-center justify-center rounded-full ${isSelected ? 'bg-primary' : ''}`}>
      <Text className={`text-sm font-custom ${isSelected ? 'text-background' : isToday ? 'text-primary' : 'text-textPrimary'}`}>{date.date()}</Text>
    </View>
  </View>
);

const Calendar = () => {
  const router = useRouter();
  const today = dayjs();
  const [currentDate, setCurrentDate] = useState(today);
  const [selectedDiary, setSelectedDiary] = useState(null);
  const [diaries, setDiaries] = useState({});
  const [summary, setSummary] = useState('');
  const year = currentDate.year();
  const month = currentDate.month();
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const fetchDiaries = async () => {
      try {
        const res = await axios.get(`${API_URL}/api/diary`, {
          params: { year: year, month: month + 1 },
        });
        setDiaries(res.data);
        setSelectedDiary(null);
      } catch (error) {
        console.error(error);
      }
    };
    fetchDiaries();
  }, [year, month]);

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

  const renderDay = (date, index) => {
    if (!date) return <View key={index} className="w-10 h-16 m-1" />;
    const dateStr = date.format('YYYY-MM-DD');
    const isToday = date.isSame(today, 'day');
    const diary = diaries[dateStr];
    const emotion = diary?.emotion;
    const isSelected = selectedDiary?.date === dateStr;

    return (
      <TouchableOpacity
        key={index}
        onPress={() => {
          if (date.isAfter(today, 'day')) return Alert.alert('알림', '미래의 하루는 기록할 수 없습니다.');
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

  const handleDelete = async () => {
    Alert.alert('알림', '일기를 삭제할까요?', [
      { text: '취소', style: 'cancel' },
      {
        text: '삭제',
        style: 'destructive',
        onPress: async () => {
          try {
            await axios.delete(`${API_URL}/api/diary`, { data: { date: selectedDiary.date } });
            const updatedDiaries = { ...diaries };
            delete updatedDiaries[selectedDiary.date];
            setDiaries(updatedDiaries);
            setSelectedDiary(null);
            Alert.alert('알림', '일기가 삭제되었습니다.');
          } catch (error) {
            console.error(error);
          }
        },
      },
    ]);
  };

  const calendarDates = generateCalendarDates(year, month);
  const weeks = getWeeks(calendarDates);

  return (
    <ScrollView className="flex-1 bg-background px-4 pt-20">
      <TouchableOpacity onPress={() => setModalVisible(true)}>
        <Text className="text-center text-lg text-textPrimary font-custom m-3">
          {year}년 {month + 1}월 ▼
        </Text>
      </TouchableOpacity>

      <View className="flex-row justify-between my-5">
        {days.map((day, idx) => (
          <Text key={idx} className="w-10 text-center text-primary text-base font-custom">
            {day}
          </Text>
        ))}
      </View>

      <View className="gap-y-2">
        {weeks.map((week, rowIndex) => (
          <View key={rowIndex} className="flex-row justify-between">
            {week.map((date, colIndex) => renderDay(date, rowIndex * 7 + colIndex))}
          </View>
        ))}
      </View>

      {selectedDiary && (
        <>
          <View className="mt-4 flex-row justify-end gap-2">
            <TouchableOpacity className="py-2" onPress={handleEdit}>
              <MaterialIcons name="edit" size={24} color={Colors.textSecondary} />
            </TouchableOpacity>
            <TouchableOpacity className="py-2" onPress={handleDelete}>
              <MaterialIcons name="delete" size={24} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <View className="mb-5 p-4 rounded-xl bg-white shadow-md">
            <View className="flex-row items-center mb-3">
              <Image source={emotionIcons[selectedDiary.emotion]} className="w-10 h-10 mr-3" resizeMode="contain" />
              <Text className="text-base font-custom text-textPrimary">
                {dayjs(selectedDiary.date).format('YYYY년 M월 D일 dddd')}
              </Text>
            </View>

            <Text className="font-custom text-sm text-textSecondary mb-3">
              {selectedDiary.content}
            </Text>

            {selectedDiary.images?.length > 0 && (
              <View className="flex-row flex-wrap gap-2 mb-3">
                {selectedDiary.images.map((url, idx) => (
                  <Image key={idx} source={{ uri: url }} className="w-24 h-24 rounded-lg" resizeMode="cover" />
                ))}
              </View>
            )}
          </View>

          <View className="mb-6 p-4 rounded-xl bg-primary shadow-md">
            <Text className="font-custom text-sm text-background">{summary || '일일 리포트 없음'}</Text>
          </View>
        </>
      )}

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
