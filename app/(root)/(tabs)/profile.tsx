import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { useState } from 'react'
import { useAuth } from '@clerk/expo'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function ProfileScreen() {
  const [isSigningOut, setIsSigningOut] = useState(false)
  const {signOut} = useAuth()

  const router = useRouter();

  const handelSignOut = async () =>{
    if (isSigningOut) return
    setIsSigningOut(true)
    try{
      await signOut();
      router.replace('/sign-in')
    }catch(error){
      console.error("Error signing out:" ,error)
    } finally{
      setIsSigningOut(false)
    }
  }
  return (
    <SafeAreaView>
      <Text>ProfileScreen</Text>
      <TouchableOpacity onPress={handelSignOut} disabled={isSigningOut}>
        <Text>Sign Out</Text>
      </TouchableOpacity>
    </SafeAreaView>
  )
}