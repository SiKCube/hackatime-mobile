import StyledText from "@/components/ui/text";
import { useI18n } from "@/features/i18n/context/i18n-ctx-provider";
import ProfileCard from "@/features/profile/profile-card";
import SettingsList from "@/features/settings/settings-list";
import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// import Appi18n from "@/i18n/i18n";
// import { getLocales } from "expo-localization";

export default function Settings() {
  const { Traductor } = useI18n()

  return (
    <SafeAreaView edges={["top"]}>
      <ScrollView contentContainerStyle={{ gap: 20, padding: 20 }}>
        <StyledText weight="bold" size={20}>
          {Traductor!.t("routes./in-app/settings.title")}
        </StyledText>
        <ProfileCard />
        <SettingsList />
        {/* <StyledText>Current locate: {Appi18n.locale}</StyledText>
        <StyledText>Device locate: {getLocales()[0].languageCode}</StyledText> */}
      </ScrollView>
    </SafeAreaView>
  )
}