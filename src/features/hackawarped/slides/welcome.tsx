import StyledCard from "@/components/ui/card";
import StyledText from "@/components/ui/text";
import { useWindowDimensions, View } from "react-native";
import { useHackawarpped } from "../context/hackawarped-ctx-provider";

export default function Welcome() {
  const { year, setSlide } = useHackawarpped()
  const { width } = useWindowDimensions()

  return (
    <View style={{ height: "95%", justifyContent: "space-between", marginLeft: 20, marginRight: 20 }}>
      <StyledText size={30} weight="bold">Your <StyledText type="primary" size={30}>Hackawarpped</StyledText></StyledText>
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
