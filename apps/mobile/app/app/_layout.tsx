import { Stack } from "expo-router";
import { useFonts } from "expo-font";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "montserrat-regular": require("../assets/fonts/Montserrat/static/Montserrat-Regular.ttf"),
    "montserrat-bold": require("../assets/fonts/Montserrat/static/Montserrat-Bold.ttf"),
    "montserrat-medium": require("../assets/fonts/Montserrat-Medium.ttf"),
    "montserrat-semibold": require("../assets/fonts/Montserrat-SemiBold.ttf"),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      
      {/* Onboarding will open first */}
      <Stack.Screen name="onboarding/index" />

      {/* Login screen */}
      <Stack.Screen name="auth/login" />

      {/* Main app tabs */}
      <Stack.Screen name="(tabs)" />

    </Stack>
  );
}