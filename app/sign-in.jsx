import { View, Text, TextInput, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { useRouter } from "expo-router";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);

  const router = useRouter();

  // Higher Order Functions
  const handleInputChange = (setter) => (value) => {
    setter(value);
    if (errorMessage) {
      setErrorMessage(null);
    }
  };

  const handleSignIn = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        const user = userCredential.user;
        if (user.emailVerified) {
          alert("Login Successfully!");
          router.push("/welcome");
        } else {
          setErrorMessage("Please verify email before login");
        }
        setEmail("");
        setPassword("");
      })
      .catch((error) => {
        const errorMsg = error.message;
        setErrorMessage(errorMsg);
      });
  };

  return (
    <View className="flex-1 justify-center items-center bg-gray-50 px-6">
      <Text className="text-3xl font-bold text-gray-800 mb-4">Sign In</Text>
      <View className="w-full mb-4">
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={handleInputChange(setEmail)}
          keyboardType="email-address"
          className="bg-white px-4 py-3 rounded-lg border border-gray-300 text-gray-900 focus:border-blue-500 focus:ring focus:ring-blue-200 transition"
        />
      </View>
      <View className="w-full mb-4">
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={handleInputChange(setPassword)}
          secureTextEntry
          className="bg-white px-4 py-3 rounded-lg border border-gray-300 text-gray-900 focus:border-blue-500 focus:ring focus:ring-blue-200 transition"
        />
      </View>
      {errorMessage && (
        <Text className="text-red-500 mb-4 text-center">{errorMessage}</Text>
      )}

      <TouchableOpacity
        onPress={handleSignIn}
        className="bg-blue-500 py-3 px-10 rounded-lg shadow-md w-full"
      >
        <Text className="text-center text-white text-lg font-semibold">
          Sign In
        </Text>
      </TouchableOpacity>
      <View className="mt-4">
        <Text className="text-gray-600">
          don't have an account?{" "}
          <Text
            className="text-blue-500 font-semibold"
            onPress={() => router.push("sign-up")}
          >
            Signup
          </Text>
        </Text>
      </View>
    </View>
  );
};

export default SignIn;
