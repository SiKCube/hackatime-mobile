import StyledCard from "@/components/ui/card";
import StyledText from "@/components/ui/text";
import { useI18n } from "@/features/i18n/context/i18n-ctx-provider";
import { useWindowDimensions, View } from "react-native";
import { useHackawarpped } from "../context/hackawarped-ctx-provider";
import ShareBtn from "../share-btn";

export default function Welcome() {
  const { year } = useHackawarpped()
  const { width } = useWindowDimensions()
  const { Traductor } = useI18n()

  return (
    <View style={{ height: "95%", justifyContent: "space-between", marginLeft: 20, marginRight: 20 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
        <StyledText type="primary" weight="bold" size={30}>Hackawarpped</StyledText>
        <ShareBtn />
      </View>
      <View style={{ alignItems: "center" }}>
        <StyledText size={width / 3} weight="bold" type="primary">{year}</StyledText>
        <StyledText type="seconday">
          {Traductor?.t("routes./in-app/settings/hackawarped.welcome.frase")}
        </StyledText>
      </View>
      <StyledCard>
        <StyledText type="seconday">
          {Traductor?.t("routes./in-app/settings/hackawarped.welcome.tabBorders")}          
        </StyledText>
      </StyledCard>
    </View>
  )
}
