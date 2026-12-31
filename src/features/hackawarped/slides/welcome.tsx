import StyledCard from "@/components/ui/card";
import StyledText from "@/components/ui/text";
import { useWindowDimensions, View } from "react-native";
import { useHackawarpped } from "../context/hackawarped-ctx-provider";
import ShareBtn from "../share-btn";

export default function Welcome() {
  const { year } = useHackawarpped()
  const { width } = useWindowDimensions()

  return (
    <View style={{ height: "95%", justifyContent: "space-between", marginLeft: 20, marginRight: 20 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
        <StyledText type="primary" weight="bold" size={30}>Hackawarpped</StyledText>
        <ShareBtn />
      </View>
      <View style={{ alignItems: "center" }}>
        <StyledText size={width / 3} weight="bold" type="primary">{year}</StyledText>
        <StyledText type="seconday">A year goes on, let's see it</StyledText>
      </View>
      <StyledCard>
        <StyledText type="seconday">Tab the borders to go back and forward.</StyledText>
      </StyledCard>
    </View>
  )
}
