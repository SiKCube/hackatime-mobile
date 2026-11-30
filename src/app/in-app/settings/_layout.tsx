import { useTheme } from "@/features/theme/context/theme-ctx-provider";
import { Stack } from "expo-router";

export default function ProjectsLayout() {
  const { themeData } = useTheme()

  return (
    <Stack screenOptions={{
      contentStyle: {
        backgroundColor: themeData.darker
      },
      headerStyle: {
        backgroundColor: themeData.darkless,
      },
      headerTitleStyle: {
        fontWeight: "bold"
      }
    }}>
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="programs" options={{ headerTitle: "Programs", headerTintColor: themeData.surface_content }} />
      <Stack.Screen name="hackawarped" options={{ headerTitle: "Your year", headerTintColor: themeData.surface_content }} />
      <Stack.Screen name="leng" options={{ headerTitle: "Language", headerTintColor: themeData.surface_content }} />
      <Stack.Screen name="theme" options={{ headerTitle: "Pick a theme", headerTintColor: themeData.surface_content }} />
      <Stack.Screen name="about" options={{ headerTitle: "About", headerTintColor: themeData.surface_content }} />
    </Stack>
  )
}