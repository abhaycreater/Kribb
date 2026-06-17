import { View, Text, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useCallback, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useUser } from '@clerk/expo'
import { useFocusEffect, useRouter } from 'expo-router'
import { Property } from '@/types'
import { supabase } from '@/Lib/supabase'
import { Ionicons } from '@expo/vector-icons'
import FeaturedCard from '@/components/FeaturedCard'
import PropertyCard from '@/components/PropertyCard'

export default function HomeScreen() {

  const {user} = useUser();
  const router = useRouter();

  const [featured ,setFeatured] = useState<Property[]>([]);
  const [recommended ,setRecommended] = useState<Property[]>([]);
  const [loading ,setLoading] = useState(true);

  

  try {
    const fetchProperties = async ()=>{
    setLoading(true);

    const {data : featuredData} = await supabase
    .from('properties')
    .select('*')
    .eq('is_featured',true)
    .order('created_at',{ascending : false})

    const {data : recommendedData} = await supabase
    .from('properties')
    .select('*')
    .eq('is_featured',false)
    .order('created_at',{ascending : false})

    setFeatured(featuredData ?? []);
    setRecommended(recommendedData ?? []);
    setLoading(false)
  }

  useFocusEffect(
    useCallback(()=>{
      fetchProperties()
    },[])
  )
  } catch (error) {
    console.log("data is not featching" ,error)
  }
  return (
    <SafeAreaView >
        <FlatList
        data={recommended }
        keyExtractor={(item)=> item.id}
        contentContainerStyle={{paddingBottom: 1000}}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            {/* Header */}
            <View className='flex-row items-center justify-between px-5 pt-4 pb-6'>

              {/* Left side */}
              <View className='flex-row items-center'>
                <View className='bg-gray-100 p-2 rounded-2xl'>
                  <Image
                    source={require('../../../assets/images/kribb.png')}
                    style={{ width: 55, height: 55 }}
                    resizeMode='contain'
                  />
                </View>

                <View className='ml-3'>
                  <Text className='text-gray-400 text-sm font-medium'>
                    Good Morning 👋
                  </Text>

                  <Text className='text-gray-900 text-xl font-extrabold'>
                    {user?.firstName ?? "User"}
                  </Text>
                </View>
              </View>

              {/* Right side profile */}
              <View className='bg-gray-100 h-12 w-12 rounded-full items-center justify-center'>
                <Text className='text-lg font-bold text-gray-800'>
                  {user?.firstName?.charAt(0) || "U"}
                </Text>
              </View>

            </View>

            {/* search bar */}
              <View className='px-5 mb-6'>

                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => router.push('/(root)/(tabs)/search')}
                  className='flex-row items-center bg-white rounded-3xl px-4 py-4 border border-gray-100'
                  style={{
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.05,
                    shadowRadius: 10,
                    elevation: 3
                  }}
                >

                  {/* Search Icon */}
                  <View className='w-10 h-10 bg-gray-100 rounded-2xl items-center justify-center'>
                    <Ionicons
                      name='search-outline'
                      size={20}
                      color="#374151"
                    />
                  </View>

                  {/* Search Text */}
                  <View className='flex-1 ml-3'>
                    <Text className='text-gray-900 text-sm font-semibold'>
                      Search Properties
                    </Text>

                    <Text className='text-gray-400 text-xs mt-1'>
                      Apartments, Villas, Cities...
                    </Text>
                  </View>

                  {/* Divider */}
                  <View className='h-10 w-[1px] bg-gray-200 mx-3' />

                  {/* Filter Button */}
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() =>
                      router.push('/(root)/(tabs)/search?openFilters=true')
                    }
                    className='w-12 h-12 bg-black rounded-2xl items-center justify-center'
                  >
                    <Ionicons
                      name='options-outline'
                      size={18}
                      color='white'
                    />
                  </TouchableOpacity>

                </TouchableOpacity>

              </View>

            {/* featured section */} 
            <View className='mb-6'>
              <Text className='text-gray-900 text-lg font-bold px-5 mb-4'>Featured
              </Text>

              {loading ? (
                <ActivityIndicator
                size='small'
                color='#2563EB'
                className='py-10'
                />
              ):(
                <FlatList
                data={featured}
                keyExtractor={(item) => item.id}
                renderItem={({item}) => <FeaturedCard property={item}/>}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{paddingHorizontal : 20}}/>
              )}
            </View>

            {/* Recommended Header */}
            <Text className='text-gray-900 text-lg font-bold px-5 mb-4'>Recommended</Text>
          </View>
        }

        renderItem={({item})=> (
          <View className='px-5'>
            <PropertyCard property={item}/>
          </View>
        )}
        ListEmptyComponent={
          !loading ? (
            <View className='items-center py-10'>
              <Text className='text-gray-400'>No Properties found</Text>
            </View>
          ): null
        }
        />
    </SafeAreaView>
  )
}