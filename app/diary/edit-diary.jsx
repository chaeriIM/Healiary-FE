import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';
import Colors from '../../assets/Colors';
import { emotionIcons } from '../../assets/Emotions';
import EmotionModal from '../../components/EmotionModal';
import axios from 'axios';
import dayjs from 'dayjs';
import { API_URL } from '@env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import 'dayjs/locale/ko';

dayjs.locale('ko');

const EditDiary = () => {
  const router = useRouter();
  const { date: dateParam, emotion: emotionParam, content: contentParam, images: imagesParam } = useLocalSearchParams();

  const parsedImages = imagesParam ? JSON.parse(imagesParam) : [];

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

  // 수정 버튼 누를 때 처리 함수
  const handleEdit = async () => {
    if (!selectedEmotion) {
      Alert.alert('알림', '감정 이모티콘을 선택해 주세요.');
      return;
    }
    if (!diaryText.trim()) {
      Alert.alert('알림', '내용을 입력해 주세요.');
      return;
    }

    const formData = new FormData();
    formData.append('date', dayjs(dateParam).format('YYYY-MM-DD'));
    formData.append('emotion', selectedEmotion);
    formData.append('content', diaryText);

    selectedImages.forEach((uri, index) => {
      const filename = uri.split('/').pop();
      const match = /\.(\w+)$/.exec(filename ?? '');
      const type = match ? `image/${match[1] === 'jpg' ? 'jpeg' : match[1]}` : `image`;

      formData.append('images', {
        uri,
        name: filename ?? `image_${index}`,
        type,
      });
    });

    try {
      const token = await AsyncStorage.getItem('userToken');
      if (!token) {
        console.error('토큰이 없습니다');
        return;
      }

      const response = await axios.put(`${API_URL}/api/diary`, formData, {
        timeout: 50000,
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
        timeout: 15000,
      });

      if (response.status === 200) {
        Alert.alert('알림', '다이어리가 수정되었습니다.');
        router.push('/(tabs)/calendar');
      }
    } catch (error) {
      console.error('수정 중 오류 발생:', error);
    }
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