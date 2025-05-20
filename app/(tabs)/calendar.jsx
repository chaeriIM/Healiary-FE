import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'

const calendar = () => {
  const router = useRouter();

  return (
    <View className="flex-1 justify-center items-center bg-background">
      <TouchableOpacity
        onPress={() => router.push('/write-diary')}
        className="bg-primary px-6 py-3 rounded-lg"
      >
        <Text>다이어리 작성</Text>
      </TouchableOpacity>
    </View>
  )
}

export default calendar