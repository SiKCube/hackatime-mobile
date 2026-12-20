import StyledCard from "@/components/ui/card";
import StyledText from "@/components/ui/text";
import * as Aplication from "expo-application";
import { Image } from "expo-image";
import { View } from "react-native";

export default function AppInfoCard() {
  return (
    <StyledCard>
      <View style={{ flexDirection: "row", gap: 20, alignContent: "center" }}>
        <Image
          source={require("@/assets/hackatime-mobile.png")}
          style={{ width: 75, height: 75 }}
        />
        <View>
          <StyledText weight="bold" size={20}>
            Hackatime Mobile
          </StyledText>
          <StyledText type="seconday">
            Version: {Aplication.nativeApplicationVersion} 
          </StyledText>
          <StyledText type="seconday">
            Build version: {Aplication.nativeBuildVersion}
          </StyledText>
        </View>
      </View>
    </StyledCard>
  )
}