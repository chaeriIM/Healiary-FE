import React from 'react';
import { View, Text, Modal, Image, Pressable, TouchableWithoutFeedback } from 'react-native';
import { emotionIcons } from '../assets/Emotions';

const EmotionModal = ({ modalVisible, setModalVisible, setSelectedEmotion }) => {
  return (
    <Modal visible={modalVisible} transparent animationType="fade">
      <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
        <View className="flex-1 justify-center items-center bg-black/50">
          <TouchableWithoutFeedback onPress={(e) => e.stopPropagation()}>
            <View className="bg-white rounded-2xl p-6 w-5/6 items-center shadow-lg">
              <Text className="text-lg font-custom mb-4">어떤 하루였나요?</Text>
              <View className="flex-row justify-between w-full px-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <Pressable
                    key={num}
                    onPress={() => {
                      setSelectedEmotion(num);
                      setModalVisible(false);
                    }}
                  >
                    <Image source={emotionIcons[`emotion${num}`]} className="w-10 h-10 mx-1" resizeMode="contain" />
                  </Pressable>
                ))}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default EmotionModal;
