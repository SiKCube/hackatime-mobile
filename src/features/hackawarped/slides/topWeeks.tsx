import StyledCard from "@/components/ui/card"
import StyledText from "@/components/ui/text"
import { useI18n } from "@/features/i18n/context/i18n-ctx-provider"
import { gethoursAndMinutes } from "@/features/stats/get-stats"
import { useTheme } from "@/features/theme/context/theme-ctx-provider"
import { Ionicons } from "@expo/vector-icons"
import { View } from "react-native"
import { useHackawarpped } from "../context/hackawarped-ctx-provider"
import ShareBtn from "../share-btn"

export default function TopWeek() {
  const { data, year } = useHackawarpped()
  const { themeData } = useTheme()
  const { Traductor } = useI18n()

  const topWeeks = data.dateRelated?.topWeeks ?? []
  const badWeek = data.dateRelated?.chillWeek!

  return (
    <View style={{ height: "95%", justifyContent: "space-between", marginLeft: 20, marginRight: 20 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
        <StyledText size={30} weight="bold">
          {Traductor?.t("routes./in-app/settings/hackawarped.topWeeks.title")}
        </StyledText>
        <ShareBtn />
      </View>

      <View style={{ gap: 20 }}>
        {topWeeks.map((proj, i) => {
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
        <StyledCard>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 5, justifyContent: "space-between" }}>
            <StyledText type="seconday">
              {Traductor?.t("routes./in-app/settings/hackawarped.topWeeks.chillestWeek")}
            </StyledText>
            <Ionicons name="trending-down" size={24} color={themeData.primary} />
          </View>
          <StyledText type="primary" weight="bold" size={35}>{badWeek.name}</StyledText>
        </StyledCard>
      </View>
      <View></View>
    </View>
  )
}