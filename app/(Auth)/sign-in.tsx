import {  useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
View,
Text,
ScrollView,
TextInput,
TouchableOpacity,
Image,
ActivityIndicator,
KeyboardAvoidingView,
Platform
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import LottieView from "lottie-react-native";
import { Feather } from "@expo/vector-icons";

import Animated, {
useSharedValue,
useAnimatedStyle,
withTiming,
withDelay,
withSpring,
} from "react-native-reanimated";
import {useSignIn } from "@clerk/expo";
import { KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'

const AnimatedView = Animated.View;

export default function SignIn() {

const cardOpacity = useSharedValue(0);
const cardY = useSharedValue(40);

const emailField = useSharedValue(0);
const passwordField = useSharedValue(0);
const buttonScale = useSharedValue(1);

const {signIn ,errors , fetchStatus} = useSignIn()

const router = useRouter()

const [email ,setEmail] = useState('')
const [password ,setPassword] = useState('')
const[code , setCode] = useState(''); 

const isLoading = fetchStatus === 'fetching'

const onSignInPress = async ()=>{
    const {error} = await signIn.password({
      emailAddress:email,
      password,
    })

    if (error) {
      console.error('Sign-in error:', error.message)
      return;
    }
// checking the email and sending the code 
    if (signIn.status === 'complete') {
      await signIn.finalize({
        navigate : ({session ,decorateUrl}) => {
          if (session?.currentTask){
            console.log(session?.currentTask);
            return;
          }
          const url = decorateUrl('/');
          router.replace(url as any);
        }
      })
    }else if (signIn.status === 'needs_second_factor'){
      const {error} = await signIn.mfa.sendPhoneCode();
      if(error){
        console.error('Faield to send code:',error.message)
      }
    }else if (signIn.status === 'needs_client_trust') {
      const emailCodeFactor = signIn.supportedSecondFactors.find((factor)=> factor.strategy === 'email_code')

      if(emailCodeFactor){
        const {error} = await signIn.mfa.sendEmailCode();
        if(error){
          console.error('Failed to send email code:', error.message)
        }
      }
    }else{
      console.error("Sign-In attempt not complete:" ,signIn)
    }
  }

  const onVerifyPress  = async ()=>{
    const {error} = await signIn.mfa.verifyEmailCode({
      code,
    })

    if(error){
      console.error('Verification error:', error.message);
      return
    }

    if (signIn.status === 'complete'){
      await signIn.finalize({
        navigate : ({session ,decorateUrl}) => {
          if (session?.currentTask){
            console.log(session?.currentTask);
            return;
          }
          const url = decorateUrl('/');
          router.replace(url as any);
        }
      })
    }
  }

  const handelResendCode = async ()=>{
    const {error} = await signIn.mfa.sendEmailCode();
    if(error){
      console.error('Failed to resend code:', error.message);
    }else{
      console.log('Verification code resent successfully');
    }
  }

  if (
      signIn.status === "needs_client_trust"){
      return (
    <View className="flex-1 bg-[#020617]">
  
      {/* Logo */}
      <SafeAreaView>
        <Image
          source={require("../../assets/images/kribb.png")}
          style={{
            width: 120,
            height: 45,
            top: 10,
            left: 5,
          }}
        />
      </SafeAreaView>
  
      {/* Underline */}
      <LottieView
        source={require("../../assets/animation/line.json")}
        autoPlay
        loop
        style={{
          width: 95,
          height: 100,
          top: -75,
          left: 20,
        }}
      />
  
      {/* Left Glow */}
      <View
        style={{
          position: "absolute",
          width: 200,
          height: 200,
          borderRadius: 999,
          backgroundColor: "#7C3AED",
          opacity: 0.15,
          top: -10,
          left: -80,
        }}
      />
  
      {/* Right Glow */}
      <View
        style={{
          position: "absolute",
          width: 300,
          height: 300,
          borderRadius: 999,
          backgroundColor: "#7C3AED",
          opacity: 0.15,
          top: -100,
          right: -100,
        }}
      />
  
      {/* Bottom Glow */}
      <View
        style={{
          position: "absolute",
          width: 250,
          height: 250,
          borderRadius: 999,
          backgroundColor: "#06B6D4",
          opacity: 0.12,
          bottom: -50,
          left: -80,
        }}
      />
  
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingHorizontal: 24,
          paddingVertical: 40,
        }}
      >
        {/* Verification Animation */}
        <LottieView
          source={require("../../assets/animation/verfiy.json")}
          autoPlay
          loop
          style={{
            width: 220,
            height: 220,
            alignSelf: "center",
            top: -90,
          }}
        />
  
        <BlurView
          intensity={40}
          tint="dark"
          style={{
            top: -130,
            borderRadius: 30,
            overflow: "hidden",
            borderWidth: 1,
            borderColor: "rgba(255,255,255,0.08)",
          }}
        >
          <View className="p-6">
  
            {/* Badge */}
            <View className="self-start px-3 py-2 rounded-full bg-violet-500/20 mb-4">
              <Text className="text-violet-300 font-semibold">
                ✨ Email Verification
              </Text>
            </View>
  
            {/* Heading */}
            <Text className="text-white text-4xl font-extrabold">
              Verify Account
            </Text>
  
            <Text className="text-slate-400 mt-3 mb-8 text-base">
              Enter the 6-digit verification code sent to
            </Text>
  
            <Text className="text-violet-400 font-semibold mb-6">
              {email}
            </Text>
  
            {/* Verification Code */}
            <View className="h-16 bg-white/5 rounded-2xl px-5 flex-row items-center mb-6 border border-white/10">
              <Feather
                name="shield"
                size={20}
                color="#94A3B8"
              />
  
              <TextInput
                placeholder="Enter Verification Code"
                placeholderTextColor="#94A3B8"
                keyboardType="number-pad"
                value={code}
                onChangeText={setCode}
                className="flex-1 text-white ml-3"
              />
            </View>
  
            {/* Verify Button */}
            <TouchableOpacity
              activeOpacity={0.9}
              disabled={isLoading}
              onPress={onVerifyPress}
            >
              <LinearGradient
                colors={["#8B5CF6", "#6366F1"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                  height: 60,
                  borderRadius: 18,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {isLoading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text className="text-white font-bold text-lg">
                    Verify Account
                  </Text>
                )}
              </LinearGradient>
            </TouchableOpacity>
  
            {/* Resend Code */}
            <TouchableOpacity
              className="mt-6"
              onPress={handelResendCode
              }
            >
              <Text className="text-center text-violet-400 font-medium">
                Resend Code
              </Text>
            </TouchableOpacity>
  
          </View>
        </BlurView>
      </ScrollView>
    </View>
  );
    }

useEffect(() => {
cardOpacity.value = withTiming(1, {
duration: 700,
});


cardY.value = withTiming(0, {
  duration: 700,
});

emailField.value = withDelay(
  200,
  withTiming(1, { duration: 500 })
);

passwordField.value = withDelay(
  350,
  withTiming(1, { duration: 500 })
);


}, []);

const cardStyle = useAnimatedStyle(() => ({
opacity: cardOpacity.value,
transform: [{ translateY: cardY.value }],
}));

const emailStyle = useAnimatedStyle(() => ({
opacity: emailField.value,
transform: [
{
translateY: 20 * (1 - emailField.value),
},
],
}));

const passwordStyle = useAnimatedStyle(() => ({
opacity: passwordField.value,
transform: [
{
translateY: 20 * (1 - passwordField.value),
},
],
}));

const buttonStyle = useAnimatedStyle(() => ({
transform: [{ scale: buttonScale.value }],
}));

return ( <View className="flex-1 bg-[#020617]">

  {/* Logo */}
  <SafeAreaView>
    <Image
      source={require("../../assets/images/kribb.png")}
      style={{
        width: 120,
        height: 70,
        marginLeft: 8,
      }}
      resizeMode="contain"
    />
  </SafeAreaView>

  {/* Underline Animation */}
  <LottieView
    source={require("../../assets/animation/line.json")}
    autoPlay
    loop
    style={{
      width: 80,
      height: 100,
      marginTop: -80,
      marginLeft: 28,
      top:-20
    }}
  />

  {/* Glow Left */}
  <View
    style={{
      position: "absolute",
      width: 200,
      height: 200,
      borderRadius: 999,
      backgroundColor: "#7C3AED",
      opacity: 0.15,
      top: -10,
      left: -80,
    }}
  />

  {/* Glow Right */}
  <View
    style={{
      position: "absolute",
      width: 300,
      height: 300,
      borderRadius: 999,
      backgroundColor: "#7C3AED",
      opacity: 0.15,
      top: -100,
      right: -100,
    }}
  />
  

  {/* Bottom Glow */}
  <View
    style={{
      position: "absolute",
      width: 250,
      height: 250,
      borderRadius: 999,
      backgroundColor: "#06B6D4",
      opacity: 0.12,
      bottom: -50,
      left: -80,
    }}
  />


  <KeyboardAvoidingView 
  style={{flex:1}}
  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
  >
    <KeyboardAwareScrollView
    keyboardShouldPersistTaps="handled"
    showsVerticalScrollIndicator={false}
    contentContainerStyle={{
      flexGrow: 1,
      justifyContent: "center",
      paddingHorizontal: 24,
      paddingBottom: 40,
    }}
  >

    {/* Login Animation */}
    <LottieView
      source={require("../../assets/animation/login.json")}
      autoPlay
      loop
      style={{
        width: 220,
        height: 220,
        alignSelf: "center",
        marginBottom: -20,
        top: -30
      }}
    />

    <AnimatedView style={cardStyle}>
      <BlurView
        intensity={40}
        tint="dark"
        style={{
          top:-12,
          borderRadius: 30,
          overflow: "hidden",
          borderWidth: 1,
          borderColor: "rgba(255,255,255,0.08)",
        }}
      >
        <View className="p-6">

          {/* Badge */}
          <View className="self-start px-3 py-2 rounded-full bg-violet-500/20 mb-4">
            <Text className="text-violet-300 font-semibold">
              👋 Welcome Back
            </Text>
          </View>

          {/* Title */}
          <Text className="text-white text-4xl font-extrabold">
            Sign In
          </Text>

          <Text className="text-slate-400 mt-3 mb-8 text-base">
            Continue your journey with Kribb.
          </Text>

          {/* Email */}
          <AnimatedView style={emailStyle}>
            <View className="h-16 bg-white/5 rounded-2xl px-5 flex-row items-center mb-4 border border-white/10">
              <Feather
                name="mail"
                size={20}
                color="#94A3B8"
              />

              <TextInput
                placeholder="Email Address"
                keyboardType="email-address"
                placeholderTextColor="#94A3B8"
                className="flex-1 text-white ml-3"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
              />
              
            </View>
            {errors.fields.identifier && (
                <Text className="text-red-500 mb-4">
                  {errors.fields.identifier.message}
                </Text>
              )}
          </AnimatedView>

          {/* Password */}
          <AnimatedView style={passwordStyle}>
            <View className="h-16 bg-white/5 rounded-2xl px-5 flex-row items-center mb-3 border border-white/10">
              <Feather
                name="lock"
                size={20}
                color="#94A3B8"
              />

              <TextInput
                placeholder="Password"
                secureTextEntry
                placeholderTextColor="#94A3B8"
                className="flex-1 text-white ml-3"
                value={password}
                onChangeText={setPassword}
              />
              {errors.fields.password && (
                <Text className="text-red-500 mb-4">
                  {errors.fields.password.message}
                </Text>
              )}
            </View>
          </AnimatedView>

          {/* Forgot Password */}
          <TouchableOpacity className="self-end mb-6">
            <Text className="text-violet-400">
              Forgot Password?
            </Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <AnimatedView style={buttonStyle}>
            <TouchableOpacity
            onPress={onSignInPress}
            disabled={isLoading}
              activeOpacity={0.9}
              onPressIn={() => {
                buttonScale.value = withSpring(0.96);
              }}
              onPressOut={() => {
                buttonScale.value = withSpring(1);
              }}
            >
              <LinearGradient
                colors={["#8B5CF6", "#6366F1"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                  height: 60,
                  borderRadius: 18,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                {isLoading ? (
                  <ActivityIndicator color="white"/>
                ):(
                  <Text className="text-white font-bold text-lg">
                  Sign In
                </Text>
                )}
                
              </LinearGradient>
            </TouchableOpacity>
          </AnimatedView>

          {/* Footer */}
          <View className="flex-row justify-center mt-7">
            <Text className="text-slate-400">
              Don't have an account?
            </Text>

            <TouchableOpacity
              onPress={() =>
                router.push("/(Auth)/sign-up")
              }
            >
              <Text className="text-violet-400 font-semibold ml-1">
                Sign Up
              </Text>
            </TouchableOpacity>
          </View>

        </View>
      </BlurView>
    </AnimatedView>
  </KeyboardAwareScrollView>
  </KeyboardAvoidingView>
</View>


);
}
