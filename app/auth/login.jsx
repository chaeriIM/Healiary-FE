import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";

export default function Login() {
  return (
    <View className="flex-1 justify-center items-center bg-[#FEFDF6]">
      {/* 상단 로고 이미지 */}
      <Image
        source={require("../../assets/images/logo-icon.png")}
        className="w-[300px] h-[209px] mb-[90px]"
        resizeMode="contain"
      />

      {/* 카카오 로그인 버튼 */}
      <TouchableOpacity className="w-[300px] h-[45px] bg-[#FEE500] rounded-full justify-center items-center mb-4">
        <View className="flex-row items-center">
          <Image
            source={require("../../assets/images/kakaologo.png")}
            className="w-[18px] h-[18px] mr-2"
            resizeMode="contain"
          />
          <Text className="text-[16px] text-black font-custom font-extrabold ">카카오 로그인</Text>
        </View>
      </TouchableOpacity>

      {/* 구글 로그인 버튼 */}
      <TouchableOpacity className="w-[300px] h-[45px] bg-white rounded-full justify-center items-center border border-gray-300">
        <View className="flex-row items-center">
          <Image
            source={require("../../assets/images/googlelogo.png")}
            className="w-[18px] h-[18px] mr-2"
            resizeMode="contain"
          />
          <Text className="text-[16px] text-black font-custom font-extrabold ml-3">
            구글 로그인
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );
}
