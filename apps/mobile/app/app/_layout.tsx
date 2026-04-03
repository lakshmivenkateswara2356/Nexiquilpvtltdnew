import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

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
    <QueryClientProvider client={queryClient}>
      <Stack screenOptions={{ headerShown: false }}>

        {/* Onboarding */}
        <Stack.Screen name="onboarding/index" />

        {/* Login */}
        <Stack.Screen name="auth/login" />

        {/* Main Tabs */}
        <Stack.Screen name="(tabs)" />

      </Stack>
    </QueryClientProvider>
  );
}