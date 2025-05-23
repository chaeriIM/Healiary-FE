import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, ScrollView, KeyboardAvoidingView, Platform, Keyboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ChatBotScreen() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { type: 'bot', text: '안녕하세요. 당신의 친구 리아예요.\n대화를 시작하시겠어요?' }
  ]);
  const router = useRouter();

  const handleSend = () => {
    if (input.trim() === '') return;

    // 🟡 [LOG] 대화 시작 여부 (첫 유저 메시지일 때만)
    const userMessageCount = messages.filter(msg => msg.type === 'user').length;
    if (userMessageCount === 0) {
      console.log(`[${new Date().toLocaleTimeString()}] [LOG] 대화가 시작되었습니다.`);
    }

    // 🟢 [USER] 로그 출력
    console.log(`[${new Date().toLocaleTimeString()}] [USER] ${input}`);

    setMessages([...messages, { type: 'user', text: input }]);
    setInput('');

    // 🔁 선택: 간단한 Bot 응답도 콘솔에 추가 (예시)
    setTimeout(() => {
      const reply = '좋아요. 무엇을 도와드릴까요?';
      console.log(`[${new Date().toLocaleTimeString()}] [BOT] ${reply}`);
      setMessages(current => [...current, { type: 'bot', text: reply }]);
    }, 1000);
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-[#FEFDF6]"
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      {/* 🔙 뒤로가기 버튼 */}
      <TouchableOpacity onPress={() => router.back()} className="absolute left-5 top-16 z-10">
        <Ionicons name="chevron-back" size={24} color="black" />
      </TouchableOpacity>

      {/* 🔵 챗봇 상단 */}
      <View className="items-center pt-12 pb-4 bg-white">
        <Image
          source={require('../../assets/images/chatbot.png')}
          className="w-20 h-20"
          resizeMode="contain"
        />
        <Text className="mt-2 text-gray-600 font-semibold font-custom">리아</Text>
      </View>

      {/* 💬 메시지 목록 */}
      <ScrollView className="flex-1 px-4 mt-4">
        {messages.map((msg, index) => (
          <View key={index} className={`mb-3 ${msg.type === 'bot' ? 'items-start' : 'items-end'}`}>
            <View
              className={`max-w-[80%] rounded-2xl px-4 py-2 shadow-sm ${
                msg.type === 'bot' ? 'bg-white' : 'bg-[#79B796]'
              }`}
            >
              <Text
                className={`text-base ${msg.type === 'bot' ? 'text-gray-700' : 'text-white'}`}
              >
                {msg.text}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* 🔴 입력창 */}
      <View className="flex-row items-end px-3 py-2 items-center border-t border-gray-200 bg-[#FEFDF6]">
        <View className="flex-1 relative">
          <TextInput
            className="bg-white w-full px-5 pr-10 py-4 rounded-full font-custom text-sm shadow"
            placeholder="내용을 입력하세요."
            value={input}
            onChangeText={setInput}
            returnKeyType="send"
            onSubmitEditing={handleSend}
            multiline
          />
          {/* ⌨️ 키보드 닫기 아이콘 */}
          <TouchableOpacity
            onPress={() => Keyboard.dismiss()}
            className="absolute right-4 top-3"
            activeOpacity={0.6}
          >
            <MaterialCommunityIcons name="keyboard-close" size={20} color="#E2E2E2" />
          </TouchableOpacity>
        </View>

        {/* 전송 버튼 */}
        <TouchableOpacity
          onPress={handleSend}
          className="ml-3 bg-[#79B796] px-5 py-4 rounded-full shadow"
        >
          <Text className="text-white font-semibold font-custom">전송</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}