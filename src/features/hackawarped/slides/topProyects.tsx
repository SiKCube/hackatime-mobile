import StyledCard from "@/components/ui/card"
import StyledText from "@/components/ui/text"
import { gethoursAndMinutes } from "@/features/stats/get-stats"
import { useTheme } from "@/features/theme/context/theme-ctx-provider"
import { Ionicons } from "@expo/vector-icons"
import { View } from "react-native"
import { useHackawarpped } from "../context/hackawarped-ctx-provider"
import ShareBtn from "../share-btn"

export default function TopProyects() {
  const { data } = useHackawarpped()
  const { themeData } = useTheme()

  const topProj = data.general?.top3Projects ?? []
  let totalTop3 = 0
  topProj.forEach((prj) => { totalTop3 += prj.secs })
  const totalSecs = data.general?.totalsecs ?? 0

  return (
    <View style={{ height: "95%", justifyContent: "space-between", marginLeft: 20, marginRight: 20 }}>
      <View style={{ alignItems: "flex-start" }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <StyledText size={30} weight="bold">Top 3 <StyledText type="primary" size={30}>projects</StyledText></StyledText>
          <ShareBtn />
        </View>
        <StyledText type="seconday">{gethoursAndMinutes(totalTop3)} spend in this projects</StyledText>
      </View>
      <View style={{ gap: 20 }}>
        {topProj.map((proj, i) => {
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
              {
                i == 0 ?
                  <StyledText size={13} type="seconday">{gethoursAndMinutes(proj.secs - topProj[1].secs)} more that the top 2</StyledText>
                  :
                  null
              }
            </StyledCard>
          )
        })}
      </View>
      <StyledCard>
        <StyledText type="primary" weight="bold" size={25}>{((totalTop3 * 100) / totalSecs).toFixed(2)}%</StyledText>
        <StyledText type="seconday">Of your total time was spend on your tops</StyledText>
      </StyledCard>
    </View>
  )
}