import StyledCard from "@/components/ui/card"
import StyledText from "@/components/ui/text"
import { gethoursAndMinutes } from "@/features/stats/get-stats"
import { useTheme } from "@/features/theme/context/theme-ctx-provider"
import { Ionicons } from "@expo/vector-icons"
import { useWindowDimensions, View } from "react-native"
import { useHackawarpped } from "../context/hackawarped-ctx-provider"
import ShareBtn from "../share-btn"

export default function TopDays() {
  const { data, year } = useHackawarpped()
  const { themeData } = useTheme()
  const { width } = useWindowDimensions()

  const topDays = data.dateRelated?.topDays ?? []

  let totalDays = 0
  topDays.map((top) => {
    totalDays += top.secs
  })

  return (
    <View style={{ height: "95%", justifyContent: "space-between", marginLeft: 20, marginRight: 20 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
        <StyledText size={30} weight="bold">Best <StyledText type="primary" size={30}>Days</StyledText></StyledText>
        <ShareBtn />
      </View>

      <View style={{ gap: 20 }}>
        {topDays.map((proj, i) => {
          return (
            <StyledCard important={i === 0} key={i}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 5, justifyContent: "space-between" }}>
                <StyledText type="seconday">{proj.name}</StyledText>
                {i === 0 ?
                  <Ionicons name="trophy" size={24} color={themeData.primary} />
                  :
                  <StyledText weight="bold" type="primary">{i + 1}</StyledText>
                }
              </View>
              <StyledText type="primary" weight="bold" size={35}>{gethoursAndMinutes(proj.secs)}</StyledText>
            </StyledCard>
          )
        })}
      </View>
      <StyledCard>
        <StyledText type="seconday">An total of {gethoursAndMinutes(totalDays)}</StyledText>
      </StyledCard>
    </View>
  )
}