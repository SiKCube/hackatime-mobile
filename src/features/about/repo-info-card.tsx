import StyledCard from "@/components/ui/card";
import StyledText from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import * as Linking from "expo-linking";
import { TouchableOpacity, View } from "react-native";
import { useTheme } from "../theme/context/theme-ctx-provider";

export default function RepoInfoCard() {
  const { themeData } = useTheme()

  return (
    <>
      <TouchableOpacity onPress={() => Linking.openURL("https://github.com/SiKCube/hackatime-mobile")}>
        <StyledCard>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
            <Ionicons
              name="code-slash"
              size={30}
              color={themeData.on_primary}
            />
            <View>
              <StyledText weight="bold" size={20}>Repository</StyledText>
              <StyledText type="seconday">Check our repo!</StyledText>
            </View>
          </View>
        </StyledCard>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => Linking.openURL("https://github.com/SiKCube/hackatime-mobile")}>
        <StyledCard>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 20 }}>
            <Ionicons
              name="star"
              size={30}
              color={themeData.on_primary}
            />
            <View>
              <StyledText weight="bold" size={20}>Star us</StyledText>
              <StyledText type="seconday">Give us a star, pls</StyledText>
            </View>
          </View>
        </StyledCard>
      </TouchableOpacity>

    </>
  )
}