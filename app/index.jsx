import { useRouter } from 'expo-router'
import { View, Text, TouchableOpacity } from 'react-native'

const App = () => {
  const router = useRouter()
  return (
    <View className="flex-1 justify-center items-center ">
      <Text className="text-gray-800 text-3xl">
        firebase authentication
      </Text>

      <TouchableOpacity onPress={() => router.push("/sign-up")} asChild className="bg-orange-500  rounded-lg px-5 py-3 mt-2">
        <Text className="text-white text-lg px-4">Register</Text>
      </TouchableOpacity>
    </View>
  )
}

export default App