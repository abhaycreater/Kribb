
import { View, Text, TouchableOpacity, Image, Animated } from 'react-native'
import React, { useRef } from 'react'
import { Property } from '@/types'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { formatPrice } from '@/Lib/utils'
import { LinearGradient } from 'expo-linear-gradient'

export default function FeaturedCard({ property }: { property: Property }) {
  const router = useRouter()
  const scale = useRef(new Animated.Value(1)).current
  const isSaved = true;

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start()
  }

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start()
  }

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        activeOpacity={0.95}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onPress={() => router.push(`/(root)/property/${property.id}`)}
        className='w-72 mr-3 rounded-3xl bg-white overflow-hidden'
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.1,
          shadowRadius: 14,
          elevation: 6,
          opacity: property.is_sold ? 0.75 : 1,
        }}
      >

        {/* IMAGE SECTION */}
        <View className='relative'>

          <Image
            source={{
              uri: property.images?.[0] || 'https://via.placeholder.com/400'
            }}
            className='w-full h-48'
            resizeMode='cover'
          />

          {/* DARK GRADIENT */}
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.6)']}
            className='absolute bottom-0 left-0 right-0 h-24'
          />

          {/* TYPE BADGE */}
          <View className='absolute top-3 left-3 bg-white px-3 py-1 rounded-full'>
            <Text className='text-xs font-extrabold text-blue-600 capitalize'>
              {property.type}
            </Text>
          </View>

          {/* SOLD BADGE */}
          {property.is_sold && (
            <View
              style={{
                position: 'absolute',
                top: 12,
                right: 12,
                backgroundColor: '#EF4444',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 999,
                zIndex: 50,
                elevation: 10,
              }}
            >
              <Text style={{ color: 'white', fontSize: 11, fontWeight: '800' }}>
                SOLD
              </Text>
            </View>
          )}

          {/* FAVORITE BUTTON */}
          <View className='absolute bottom-3 right-3 bg-white w-10 h-10 rounded-full items-center justify-center'>
            <Ionicons
             name={isSaved ? "heart" : 'heart-outline'} 
             size={18} color={isSaved ? "#EF4444" : "#9CA3AF"} />
          </View>

        </View>

        {/* CONTENT */}
        <View className='p-4'>

          {/* TITLE */}
          <Text
            className='text-[16px] font-extrabold text-gray-900'
            numberOfLines={1}
          >
            {property.title}
          </Text>

          {/* LOCATION */}
          <View className='flex-row items-center mt-2'>
            <Ionicons name='location-outline' size={14} color='#6B7280' />
            <Text
              className='text-xs text-gray-500 ml-1 flex-1'
              numberOfLines={1}
            >
              {property.address}, {property.city}
            </Text>
          </View>

          {/* PRICE + INFO */}
          <View className='flex-row items-center justify-between mt-4'>

            <View>
              <Text className='text-blue-600 font-extrabold text-lg'>
                {formatPrice(property.price)}
              </Text>
              <Text className='text-[10px] text-gray-400'>
                Starting price
              </Text>
            </View>

            <View className='flex-row items-center gap-4'>

              <View className='items-center'>
                <Ionicons name='bed-outline' size={16} color='#6B7280' />
                <Text className='text-xs text-gray-500'>
                  {property.bedrooms}
                </Text>
              </View>

              <View className='items-center'>
                <Ionicons name='water-outline' size={16} color='#6B7280' />
                <Text className='text-xs text-gray-500'>
                  {property.bathrooms}
                </Text>
              </View>

            </View>

          </View>

        </View>

      </TouchableOpacity>
    </Animated.View>
  )
}