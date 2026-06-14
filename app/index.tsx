import { useAuth } from "@clerk/expo";
import { Redirect } from "expo-router";
import { View, Text, TextInput, Pressable } from "react-native";

export default function Index() {

  const {isLoaded ,isSignedIn} = useAuth()

  if(!isLoaded) return null

  //Redirect based on auth state

  if(isSignedIn) return <Redirect href="/(root)/(tabs)"/>

  return <Redirect href="/sign-up"/>
}