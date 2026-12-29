import { useI18n } from "@/features/i18n/context/i18n-ctx-provider";
import { useTheme } from "@/features/theme/context/theme-ctx-provider";
import { Ionicons } from "@expo/vector-icons";
import { Tabs, usePathname } from "expo-router";
import { ChartKitProvider } from "react-native-chart-kit/v2";

export default function AppTabLayout() {
  const { themeData, chartTheme } = useTheme()
  const pathname = usePathname()
  const { Traductor } = useI18n()

  return (
    <ChartKitProvider preset={"chartTheme"} presets={{ chartTheme }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: themeData.darkless,
            borderWidth: 0,
            display: pathname === "/in-app/settings/hackawarped" ? "none" : "flex"
          },
          sceneStyle: {
            backgroundColor: themeData.darker,
          },
          tabBarActiveTintColor: themeData.primary,
          tabBarInactiveTintColor: themeData.secondary,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: Traductor?.t("navbar.home"),
            tabBarIcon: ({ focused, color }) => focused ?
              <Ionicons name="home" size={24} color={color} />
              :
              <Ionicons name="home-outline" size={24} color={color} />
          }}
        />
        <Tabs.Screen
          name="projects"
          options={{
            title: Traductor?.t("navbar.projects"),
            tabBarIcon: ({ focused, color }) => focused ?
              <Ionicons name="list-circle" size={24} color={color} />
              :
              <Ionicons name="list-circle-outline" size={24} color={color} />
          }}
        />
        <Tabs.Screen
          name="leaderboard"
          options={{
            title: Traductor?.t("navbar.leaderboard"),
            tabBarIcon: ({ focused, color }) => focused ?
              <Ionicons name="podium" size={24} color={color} />
              :
              <Ionicons name="podium-outline" size={24} color={color} />
          }}
        />
        <Tabs.Screen
          name="streak"
          options={{
            title: Traductor?.t("navbar.goal"),
            tabBarIcon: ({ focused, color }) => focused ?
              <Ionicons name="flame" size={24} color={color} />
              :
              <Ionicons name="flame-outline" size={24} color={color} />
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: Traductor?.t("navbar.settings"),
            tabBarIcon: ({ focused, color }) => focused ?
              <Ionicons name="settings" size={24} color={color} />
              :
              <Ionicons name="settings-outline" size={24} color={color} />
          }}
        />
      </Tabs>
    </ChartKitProvider>
  )
}
