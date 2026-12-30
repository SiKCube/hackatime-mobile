import StyledCard from "@/components/ui/card"
import StyledText from "@/components/ui/text"
import { useWindowDimensions, View } from "react-native"
import { useHackawarpped } from "../context/hackawarped-ctx-provider"
import ShareBtn from "../share-btn"

export default function BestStreak() {
  const { data } = useHackawarpped()
  const { width } = useWindowDimensions()

  const topStreak = data.dateRelated?.topStreak ?? 0

  return (
    <View style={{ height: "95%", justifyContent: "space-between", marginLeft: 20, marginRight: 20 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
        <StyledText size={30} weight="bold">Your <StyledText type="primary" size={30}>best</StyledText> streak</StyledText>
        <ShareBtn />
      </View>
      <View style={{ alignItems: "center" }}>
        <StyledText size={width / 3} weight="bold" type="primary">{topStreak}</StyledText>
        <StyledText weight="bold" size={30}>Days</StyledText>
      </View>
      <StyledCard>
        <StyledText type="seconday">
          {
            topStreak > 1 ?
              "Good number!"
              :
              "You always start with something"
          }
        </StyledText>
      </StyledCard>
    </View>
  )
}