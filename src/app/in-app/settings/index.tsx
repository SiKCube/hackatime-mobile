import StyledText from "@/components/ui/text";
import ProfileCard from "@/features/profile/profile-card";
import SettingsList from "@/features/settings/settings-list";
import { ScrollView, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

// import Appi18n from "@/i18n/i18n";
// import { getLocales } from "expo-localization";

export default function Settings() {
  return (
    <SafeAreaView edges={["top"]}>
      <ScrollView contentContainerStyle={{ gap: 20, padding: 20 }}>
        <StyledText weight="bold" size={20}><StyledText weight="bold" type="primary" size={20}>Your</StyledText> Settings</StyledText>
        <ProfileCard />
        <SettingsList />
        {/* <StyledText>Current locate: {Appi18n.locale}</StyledText>
        <StyledText>Device locate: {getLocales()[0].languageCode}</StyledText> */}
      </ScrollView>
    </SafeAreaView>
  )
}