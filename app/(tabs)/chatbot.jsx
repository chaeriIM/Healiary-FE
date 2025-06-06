import { useState } from 'react';
import { 
  View, Text, TextInput, 
  TouchableOpacity, Image, 
  ScrollView, KeyboardAvoidingView, 
  Platform, Keyboard } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import axios from 'axios';
import { API_URL } from '@env';


export default function ChatBotScreen() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { type: 'bot', text: '안녕하세요. 당신의 친구 리아예요.\n대화를 시작하시겠어요?' }
  ]);
  const router = useRouter();

  const handleSend = async() => {
    if (input.trim() === '') return;

    const newMassage = [...messages, {type: 'user', text: input}];
    setMessages(newMassage);
    setInput('');

    try{
      const userId = '683edd7e0e6051b391864bf1' //임시

      const response = await axios.post(`${API_URL}/api/chat`, {
        userId,
        messages: newMassage.map(msg => ({
          role: msg.type === 'user' ? 'user' : 'assistant',
          content: msg.text 
        }))
      });
      
      const botReply = response.data.reply;

      setMessages(prev => [...prev, {type: 'bot', text: botReply}]);
      console.log(`[🤖 BOT]: ${botReply}`);

    } catch (error) {
      console.error('❌ 서버 오류:', error.response?.data || error.message);
      setMessages(prev => [...prev, {type: 'bot', text: '서버 오류가 발생했습니다. 다시 시도해주세요.'}])
    }

    // 🟡 [LOG] 대화 시작 여부 (첫 유저 메시지일 때만)
    const userMessageCount = messages.filter(msg => msg.type === 'user').length;
    if (userMessageCount === 0) {
      console.log(`[${new Date().toLocaleTimeString()}] [LOG] 대화가 시작되었습니다.`);
    }

    // 🟢 [USER] 로그 출력
    console.log(`[${new Date().toLocaleTimeString()}] [USER] ${input}`);

  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-background"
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
        <Text className="mt-2 text-textPrimary font-custom">리아</Text>
      </View>

      {/* 💬 메시지 목록 */}
      <ScrollView className="flex-1 px-4 mt-4">
        {messages.map((msg, index) => (
          <View key={index} className={`mb-3 ${msg.type === 'bot' ? 'items-start' : 'items-end'}`}>
            <View
              className={`max-w-[80%] rounded-2xl px-4 py-2 shadow-sm ${
                msg.type === 'bot' ? 'bg-white' : 'bg-primary'
              }`}
            >
              <Text
                className={`text-base font-custom ${msg.type === 'bot' ? 'text-textPrimary' : 'text-background'}`}
              >
                {msg.text}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* 🔴 입력창 */}
      <View className="flex-row items-end px-3 py-2 items-center">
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
          className="ml-3 bg-primary px-5 py-4 rounded-full shadow"
        >
          <Text className="text-background font-custom">전송</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}