import { useI18n } from "@/features/i18n/context/i18n-ctx-provider";
import { useTheme } from "@/features/theme/context/theme-ctx-provider";
import { Stack } from "expo-router";

export default function ProjectsLayout() {
  const { themeData } = useTheme()
  const { Traductor } = useI18n()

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
      <Stack.Screen name="hackawarped" options={{ headerShown: false }} />
      <Stack.Screen name="leng" options={{ headerTitle: Traductor?.t("routes./in-app/settings/leng.title"), headerTintColor: themeData.surface_content }} />
      <Stack.Screen name="theme" options={{ headerTitle: Traductor?.t("routes./in-app/settings/theme.title"), headerTintColor: themeData.surface_content }} />
      <Stack.Screen name="about" options={{ headerTitle: Traductor?.t("routes./in-app/settings/about.title"), headerTintColor: themeData.surface_content }} />
    </Stack>
  )
}