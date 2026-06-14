import { View, Text, TextInput, Pressable } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function SearchScreen() {
  return (
    <SafeAreaView>
        <View className='flex items-center justify-center flex-col gap-5'>
            <Text className='font-bold text-3xl text-wrap p-2 top-10'>What You Wnat to Text Here Guys...</Text>
            <TextInput placeholder='Write Herer Now...!' className='top-30 border px-20 py-2 rounded-2xl '/>

            <Pressable >
                <Text className='border px-4 py-2 rounded-xl bg-emerald-300 top-30'>
                    Submit here..
                </Text>
            </Pressable>
        </View>
    </SafeAreaView>
  )
}