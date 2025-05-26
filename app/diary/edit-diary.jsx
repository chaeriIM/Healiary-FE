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
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import Colors from '../../assets/Colors';
import { emotionIcons } from '../../assets/Emotions';
import EmotionModal from '../../components/EmotionModal';
import dayjs from 'dayjs';
import 'dayjs/locale/ko';

dayjs.locale('ko');

const EditDiary = () => {
  const router = useRouter();
  const { date: dateParam, emotion: emotionParam, content: contentParam, imageUrls: imageUrlsParam } = useLocalSearchParams();

  const parsedImages = imageUrlsParam ? JSON.parse(imageUrlsParam) : [];

  const [diaryText, setDiaryText] = useState(contentParam || '');
  const [selectedEmotion, setSelectedEmotion] = useState(emotionParam || null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImages, setSelectedImages] = useState(parsedImages);

  const formattedDate = dateParam
    ? `${dayjs(dateParam).format('YYYY.MM.DD dddd')}`
    : '';

  const pickImages = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsMultipleSelection: true,
        quality: 1,
        selectionLimit: 3,
      });

      if (!result.canceled) {
        const uris = result.assets.map((asset) => asset.uri);
        setSelectedImages((prev) => {
          const combined = [...prev, ...uris];
          return combined.slice(0, 3);
        });
      }
    } catch (error) {
      console.error('이미지 선택 오류:', error);
    }
  };

  const removeImage = (uriToRemove) => {
    setSelectedImages((prev) => prev.filter((uri) => uri !== uriToRemove));
  };

  const handleEdit = () => {
    console.log('수정된 일기:', {
      date: dateParam,
      emotion: selectedEmotion,
      content: diaryText,
      images: selectedImages,
    });

    router.back();
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1 bg-background">
        {/* 헤더 */}
        <View className="flex-row justify-between items-center m-4">
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="chevron-back" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity onPress={pickImages}>
            <MaterialIcons name="add-photo-alternate" size={24} color={Colors.textPrimary} />
          </TouchableOpacity>
        </View>

        {/* 날짜 */}
        <Text className="text-center font-custom text-base">{formattedDate}</Text>

        {/* 이모지 선택 버튼 */}
        <TouchableOpacity 
          className="self-center m-5 bg-white w-10 h-10 rounded-full shadow items-center justify-center"
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="add" size={28} color={Colors.primary} />
        </TouchableOpacity>

        {/* 이모지 */}
        {selectedEmotion && (
          <Image
            source={emotionIcons[selectedEmotion]}
            className="w-14 h-14 self-center mb-5"
            resizeMode="contain"
          />
        )}

        {/* 이미지 */}
        {selectedImages.length > 0 && (
          <View className="flex-row px-4 mb-3">
            {selectedImages.map((uri, index) => (
              <View key={index} className="relative mr-2">
                <Image
                  source={{ uri }}
                  className="w-24 h-24 rounded-xl"
                  resizeMode="cover"
                />
                {/* 삭제 버튼 */}
                <TouchableOpacity
                  onPress={() => removeImage(uri)}
                  className="absolute top-0 right-0 bg-textPrimary bg-opacity-50 rounded-full p-1"
                  style={{ zIndex: 10 }}
                >
                  <Ionicons name="close" size={18} color="white" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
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

          {/* 수정 버튼 */}
          <TouchableOpacity
            className="bg-primary rounded-xl py-4 mx-4 mt-5 mb-8 shadow items-center"
            onPress={handleEdit}
          >
            <Text className="text-background font-custom text-base">수정</Text>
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
  );
};

export default EditDiary;