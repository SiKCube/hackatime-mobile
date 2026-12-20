import StyledLinkButton from "@/components/ui/button-link";
import StyledCard from "@/components/ui/card";
import StyledText from "@/components/ui/text";
import { Image } from "expo-image";
import { View } from "react-native";
import { ContributorItem } from "./type";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "@/features/theme/context/theme-ctx-provider";

export default function ContributorCard({ avatar_url, contributions, html_url, login }: ContributorItem) {
  const { themeData } = useTheme()
  
  return (
    <StyledCard>
      <View style={{ flexDirection: "row", alignContent: "center", justifyContent: "space-between" }}>
        <View style={{ flexDirection: "row", gap: 10 }}>
          <Image
            source={{
              uri: avatar_url
            }}
            style={{ width: 45, height: 45, borderRadius: 6 }}
          />
          <View>
            <StyledText weight="bold" size={20}>
              {login}
            </StyledText>
            <StyledText type="seconday">
              {contributions} contributions
            </StyledText>
          </View>
        </View>
        <View>
          <StyledLinkButton type="primary" href={html_url as any}>
            <Ionicons
              name="logo-github"
              size={25}
              color={themeData.on_primary}
            />
          </StyledLinkButton>
        </View>
      </View>
    </StyledCard>
  )
}