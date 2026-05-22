import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="signup" />
        <Stack.Screen name="signin" />
        <Stack.Screen name="otp" />
        <Stack.Screen name="profile" />
        <Stack.Screen name="feed" />
        <Stack.Screen name="order" />
        <Stack.Screen name="post-trip" />
        <Stack.Screen name="my-orders" />
        <Stack.Screen name="my-requests" />
        <Stack.Screen name="user-profile" />
        <Stack.Screen name="explore" />
      </Stack>
    </SafeAreaProvider>
  );
}
