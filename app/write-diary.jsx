import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
} from 'react-native';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import Colors from '../assets/Colors';
import { emotionIcons } from '../assets/Emotions';
import EmotionModal from '../components/EmotionModal';

const writeDiary = () => {
  const router = useRouter();
  const [diaryText, setDiaryText] = useState('');
  const [selectedEmotion, setSelectedEmotion] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  const date = '2025.05.12 월요일';

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1 bg-background">
        {/* 헤더 */}
        <View className="flex-row justify-between items-center m-4">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity>
            <MaterialIcons name="add-photo-alternate" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* 날짜 */}
        <Text className="text-center font-custom text-base">{date}</Text>

        {/* 이모지 추가 버튼 */}
        <TouchableOpacity 
          className="self-center m-5 bg-white w-10 h-10 rounded-full shadow items-center justify-center"
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="add" size={28} color={Colors.primary} />
        </TouchableOpacity>

        {/* 이모지 */}
        {selectedEmotion && (
          <Image
            source={emotionIcons[`emotion${selectedEmotion}`]}
            className="w-14 h-14 self-center mb-5"
            resizeMode="contain"
          />
        )}

        <View className="flex-1 justify-between">
          {/* 입력 창 */}
          <View className="flex-1 px-4">
            <TextInput
              className="font-custom text-sm text-textPrimary bg-white rounded-xl p-4 shadow flex-1"
              placeholder="오늘 하루를 기록하세요."
              value={diaryText}
              onChangeText={setDiaryText}
              textAlignVertical="top"
              multiline
            />
          </View>

          {/* 저장 버튼 */}
          <TouchableOpacity className="bg-primary rounded-xl py-4 mx-4 mt-5 mb-8 shadow items-center">
            <Text className="text-background font-custom text-base">저장</Text>
          </TouchableOpacity>
        </View>

        {/* 감정 선택 모달 */}
        <EmotionModal
          modalVisible={modalVisible}
          setModalVisible={setModalVisible}
          setSelectedEmotion={setSelectedEmotion}
        />

      </View>
    </TouchableWithoutFeedback> 
  )
}

export default writeDiary;