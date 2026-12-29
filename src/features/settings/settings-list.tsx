import StyledText from "@/components/ui/text";
import { useRouter } from "expo-router";
import { View } from "react-native";
import { useTheme } from "../theme/context/theme-ctx-provider";
import SettingCard from "./setting-card";
import { type SettingOption } from "./types";
import { useI18n } from "../i18n/context/i18n-ctx-provider";

export default function SettingsList() {
  const { theme } = useTheme()
  const { push } = useRouter()
  const { Traductor } = useI18n()

  const SETTINGS_OPTIONS: SettingOption[] = [
    {
      title: Traductor!.t("routes./in-app/settings.theme.title", { theme: theme }),
      desc: Traductor!.t("routes./in-app/settings.theme.desc"),
      icon: "color-palette",
      onclick: () => push({
        pathname: "/in-app/settings/theme"
      }),
    },
    {
      title: Traductor!.t("routes./in-app/settings.language.title"),
      desc: Traductor!.t("routes./in-app/settings.language.desc"),
      icon: "language",
      onclick: () => push({
        pathname: "/in-app/settings/leng"
      }),
    },
    {
      title: "Hackawarped",
      desc: Traductor!.t("routes./in-app/settings.hackawarpedDesc"),
      icon: "timer",
      onclick: () => push({
        pathname: "/in-app/settings/hackawarped"
      }),
    },
    {
      title: Traductor!.t("routes./in-app/settings.about.title"),
      desc: Traductor!.t("routes./in-app/settings.about.desc"),
      icon: "information-circle",
      onclick: () => push({
        pathname: "/in-app/settings/about"
      }),
    },
  ]

  return (
    <View style={{ gap: 20 }}>
      {
        SETTINGS_OPTIONS.map((opt, i) => <SettingCard
          key={i}
          title={opt.title}
          icon={opt.icon}
          desc={opt.desc}
          onclick={opt.onclick}
        >{opt.children}</SettingCard>)
      }
    </View>
  )
}