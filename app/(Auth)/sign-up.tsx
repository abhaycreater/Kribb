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
} from "react-native";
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
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth, useSignUp } from "@clerk/expo";

const AnimatedView = Animated.View;

export default function SignUp() {
  const {signUp ,errors ,fetchStatus} = useSignUp();
  const {isSignedIn} = useAuth();

  const router = useRouter()

  const[firstName ,setFirstName] = useState(''); 
  const[lastName ,setLastName] = useState(''); 
  const[email , setEmail] = useState(''); 
  const[password ,setPassword] = useState(''); 
  const[code , setCode] = useState(''); 

  const isLoading = fetchStatus === 'fetching'


  const onSignUpPress = async ()=>{
    const {error} = await signUp.password({
      emailAddress:email,
      password,
      firstName,
      lastName
    })

    if (error) {
      console.error('Sign-up error:', error.message);
      return;
    }

    const {error: emailError} = await signUp.verifications.sendEmailCode();
    if (emailError) {
      console.error('Failed to send verification email:', emailError.message);
    }
  }

  const onVerifyPress  = async ()=>{
    const {error} = await signUp.verifications.verifyEmailCode({
      code,
    })

    if(error){
      console.error('Verification error:', error.message);
      return;
    }

    if (signUp.status === 'complete'){
      await signUp.finalize({
        navigate : ({decorateUrl}) => {
          const url = decorateUrl('/');
          router.replace(url as any);
        }
      })
    }
  }

  if (
    signUp.status === 'missing_requirements' &&
    signUp.unverifiedFields.includes('email_address') &&
    signUp.missingFields.length === 0
  ){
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
            onPress={() =>
              signUp.verifications.sendEmailCode()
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


  const cardOpacity = useSharedValue(0);
  const cardY = useSharedValue(40);

  const field1 = useSharedValue(0);
  const field2 = useSharedValue(0);
  const field3 = useSharedValue(0);
  const field4 = useSharedValue(0);

  const buttonScale = useSharedValue(1);

  useEffect(() => {
    cardOpacity.value = withTiming(1, { duration: 700 });
    cardY.value = withTiming(0, { duration: 700 });

    field1.value = withDelay(200, withTiming(1, { duration: 500 }));
    field2.value = withDelay(350, withTiming(1, { duration: 500 }));
    field3.value = withDelay(500, withTiming(1, { duration: 500 }));
    field4.value = withDelay(640 , withTiming(1,{ duration: 500 }));
  }, []);

  const cardStyle = useAnimatedStyle(() => ({
    opacity: cardOpacity.value,
    transform: [{ translateY: cardY.value }],
  }));

  const fieldStyle1 = useAnimatedStyle(() => ({
    opacity: field1.value,
    transform: [{ translateY: 20 * (1 - field1.value) }],
  }));

  const fieldStyle2 = useAnimatedStyle(() => ({
    opacity: field2.value,
    transform: [{ translateY: 20 * (1 - field2.value) }],
  }));

  const fieldStyle3 = useAnimatedStyle(() => ({
    opacity: field3.value,
    transform: [{ translateY: 20 * (1 - field3.value) }],
  }));

  const fieldStyle4 = useAnimatedStyle(() => ({
    opacity: field4.value,
    transform: [{ translateY: 20 * (1 - field4.value) }]
  }))

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));


  if (signUp.status === 'complete' || isSignedIn){
    return null;
  }



  return (
    <View className="flex-1 bg-[#020617]">
      {/* top left logo */}
      <SafeAreaView >
        <Image 
        source={require('../../assets/images/kribb.png')}
        style={{
          width:120,
          height:45,
          top:10,
          left:5
        }}
        />
      </SafeAreaView>

      {/* underline for logo */}
      <LottieView 
      source={require('../../assets/animation/line.json')}
      autoPlay
      loop
      style={{
        width:95,
        height:100,
        top:-75,
        left:20
      }}

      />
      {/* glow top left for logo */}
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

      {/* Glow Top right */}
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

      {/* Glow Bottom */}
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
        {/* Animation */}
        <LottieView
          source={require("../../assets/animation/signup.json")}
          autoPlay
          loop
          style={{ 
            width: 220,
            height: 220,
            alignSelf: "center",
            top:-91
          }}
        />

        <AnimatedView style={cardStyle}>
          <BlurView
            intensity={40}
            tint="dark"
            style={{
              top:-180,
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
                  ✨ Welcome
                </Text>
              </View>

              {/* Heading */}
              <Text className="text-white text-4xl font-extrabold">
                Create Account
              </Text>

              <Text className="text-slate-400 mt-3 mb-8 text-base">
                Join thousands of users building amazing things.
              </Text>

              {/* First name */}
              <AnimatedView style={fieldStyle1}>
                <View className="h-16 bg-white/5 rounded-2xl px-5 flex-row items-center mb-4 border border-white/10">
                  <Feather name="user" size={20} color="#94A3B8" />

                  <TextInput
                    placeholder="Full Name"
                    placeholderTextColor="#94A3B8"
                    className="flex-1 text-white ml-3"
                    autoCapitalize="words"
                    value={firstName}
                    onChangeText={setFirstName}
                  />
                </View>
              </AnimatedView>

              {/* Last name */}
              <AnimatedView style={fieldStyle2}>
                <View className="h-16 bg-white/5 rounded-2xl px-5 flex-row items-center mb-4 border border-white/10">
                  <Feather name="user" size={20} color="#94A3B8"/>

                  <TextInput
                  placeholder="Last Name"
                  placeholderTextColor="#94A3B8"
                  className="flex-1 text-white ml-3"
                  autoCapitalize="words"
                  value={lastName}
                  onChangeText={setLastName}
                  />
                </View>
              </AnimatedView>

              {/* Email */}
              <AnimatedView style={fieldStyle3}>
                <View className="h-16 bg-white/5 rounded-2xl px-5 flex-row items-center mb-4 border border-white/10">
                  <Feather name="mail" size={20} color="#94A3B8" />

                  <TextInput
                    placeholder="Email Address"
                    keyboardType="email-address"
                    placeholderTextColor="#94A3B8"
                    className="flex-1 text-white ml-3"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                  />
                  {errors.fields.emailAddress && (
                    <Text className="text-red-500 mb-4">
                      {errors.fields.emailAddress.message}
                    </Text>
                  )}
                </View>
              </AnimatedView>

              {/* Password */}
              <AnimatedView style={fieldStyle4}>
                <View className="h-16 bg-white/5 rounded-2xl px-5 flex-row items-center mb-6 border border-white/10">
                  <Feather name="lock" size={20} color="#94A3B8" />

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

              {/* Button */}
              <AnimatedView style={buttonStyle}>
                <TouchableOpacity
                onPress={onSignUpPress}
                  activeOpacity={0.9}
                  onPressIn={() => {
                    buttonScale.value = withSpring(0.96);
                  }}
                  onPressOut={() => {
                    buttonScale.value = withSpring(1);
                  }}
                  disabled={isLoading}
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
                      <ActivityIndicator color='white'/>
                    ):(
                      <Text className="text-white font-bold text-lg">
                      Create Account
                    </Text>
                    )}
                    
                  </LinearGradient>
                </TouchableOpacity>
              </AnimatedView>

              {/* Footer */}
              <View className="flex-row justify-center mt-7">
                <Text className="text-slate-400">
                  Already have an account?
                </Text>

                <TouchableOpacity 
                onPress={() => router.push('/(Auth)/sign-in')}>
                  <Text className="text-violet-400 font-semibold ml-1">
                    Sign In
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </BlurView>
        </AnimatedView>
      </ScrollView>
      <View nativeID="clerk-captcha"/>
    </View>
  );
}