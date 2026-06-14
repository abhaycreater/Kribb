import { View, Text } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function HomeScreen() {
  return (
    <SafeAreaView >
        <View className='flex  items-center top-20 gap-8'>
            <Text className='font-bold text-3xl '>
                hello Guys...!
            </Text>
            <Text className='font-bold text-xl'>This is a Home Screen....</Text>
        </View>
    </SafeAreaView>
  )
}