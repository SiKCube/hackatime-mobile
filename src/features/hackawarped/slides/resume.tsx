import StyledCard from "@/components/ui/card"
import StyledText from "@/components/ui/text"
import { gethoursAndMinutes } from "@/features/stats/get-stats"
import { useTheme } from "@/features/theme/context/theme-ctx-provider"
import { Ionicons } from "@expo/vector-icons"
import { View } from "react-native"
import { useHackawarpped } from "../context/hackawarped-ctx-provider"
import ShareBtn from "../share-btn"

export default function Resume() {
  const { data, year, shareScreen } = useHackawarpped()
  const { themeData } = useTheme()

  const topProj = data.general?.top3Projects ?? []
  const topLengs = data.general?.top5Lengs ?? []
  const totalSecs = data.general?.totalsecs ?? 0

  const bestSreake = data.dateRelated?.topStreak ?? 0
  const bestDay = data.dateRelated?.topDays ?? []
  const bestWeek = data.dateRelated?.topWeeks ?? []
  const bestMonth = data.dateRelated?.topMonths ?? []

  return (
    <View style={{ height: "95%", justifyContent: "space-between", marginLeft: 20, marginRight: 20 }}>
      <View style={{ gap: 20 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <StyledText size={30} weight="bold"><StyledText type="primary" size={30}>Hackawarpped</StyledText> {year}</StyledText>
          <ShareBtn />
        </View>

        <View style={{ width: "100%", justifyContent: "space-between", gap: 20 }}>
          <StyledCard>
            <StyledText weight="bold">Top Projects</StyledText>
            <View style={{ gap: 20, flexDirection: "row", flexWrap: "wrap", marginTop: 5 }}>
              {topProj.map((proj, i) => {
                return (
                  <View key={i}>
                    <StyledText type="seconday" size={13}>{proj.name}</StyledText>
                    <StyledText type="primary" weight="bold" size={17} >{gethoursAndMinutes(proj.secs)}</StyledText>
                  </View>
                )
              })}
            </View>
          </StyledCard>
          <StyledCard>
            <StyledText weight="bold">Top Languages</StyledText>
            <View style={{ gap: 20, flexDirection: "row", flexWrap: "wrap", marginTop: 5 }}>
              {topLengs.map((leng, i) => {
                if (i < 3) return (
                  <View key={i}>
                    <StyledText type="seconday" size={13}>{leng.name}</StyledText>
                    <StyledText type="primary" weight="bold" size={17} >{gethoursAndMinutes(leng.secs)}</StyledText>
                  </View>
                )
              })}
            </View>
          </StyledCard>
        </View>
        <StyledCard>
          <StyledText weight="bold">Time</StyledText>
          <StyledText weight="bold" size={45}>{gethoursAndMinutes(totalSecs)}</StyledText>
          <View style={{ justifyContent: "space-between", flexDirection: "row" }}>
            <View style={{ alignItems: "center" }}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Ionicons name="flame" size={30} color={themeData.primary} />
                <StyledText type="primary" weight="bold">
                  {bestSreake}
                </StyledText>
              </View>
              <StyledText type="seconday" size={13}>Best streak</StyledText>
            </View>
            <View style={{ alignItems: "center" }}>
              <StyledText type="primary" weight="bold">
                {bestDay[0].name}
              </StyledText>
              <StyledText type="primary" weight="bold">
                {gethoursAndMinutes(bestDay[0].secs)}
              </StyledText>
              <StyledText type="seconday" size={13}>Best day</StyledText>
            </View>
            <View style={{ alignItems: "center" }}>
              <StyledText type="primary" weight="bold">
                {bestMonth[0].name}
              </StyledText>
              <StyledText type="primary" weight="bold">
                {gethoursAndMinutes(bestMonth[0].secs)}
              </StyledText>
              <StyledText type="seconday" size={13}>Best monthk</StyledText>
            </View>
          </View>
        </StyledCard>
      </View>
    </View>
  )

}