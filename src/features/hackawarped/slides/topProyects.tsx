import StyledCard from "@/components/ui/card"
import StyledText from "@/components/ui/text"
import { useI18n } from "@/features/i18n/context/i18n-ctx-provider"
import { gethoursAndMinutes } from "@/features/stats/get-stats"
import { useTheme } from "@/features/theme/context/theme-ctx-provider"
import { Ionicons } from "@expo/vector-icons"
import { View } from "react-native"
import { useHackawarpped } from "../context/hackawarped-ctx-provider"
import ShareBtn from "../share-btn"

export default function TopProyects() {
  const { data } = useHackawarpped()
  const { themeData } = useTheme()
  const { Traductor } = useI18n()

  const topProj = data.general?.top3Projects ?? []
  let totalTop3 = 0
  topProj.forEach((prj) => { totalTop3 += prj.secs })
  const totalSecs = data.general?.totalsecs ?? 0

  return (
    <View style={{ height: "95%", justifyContent: "space-between", marginLeft: 20, marginRight: 20 }}>
      <View style={{ alignItems: "flex-start" }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <StyledText size={30} weight="bold">
            {Traductor?.t("routes./in-app/settings/hackawarped.topProyects.title")}
          </StyledText>
          <ShareBtn />
        </View>
        <StyledText type="seconday">
          {Traductor?.t("routes./in-app/settings/hackawarped.topProyects.totalSpend", { total: gethoursAndMinutes(totalTop3) })}
        </StyledText>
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
                  <StyledText size={13} type="seconday">
                    {Traductor?.t("routes./in-app/settings/hackawarped.topProyects.morethatTop2",
                      { secs: gethoursAndMinutes(proj.secs - topProj[1].secs) })}
                  </StyledText>
                  :
                  null
              }
            </StyledCard>
          )
        })}
      </View>
      <StyledCard>
        <StyledText type="primary" weight="bold" size={25}>{((totalTop3 * 100) / totalSecs).toFixed(2)}%</StyledText>
        <StyledText type="seconday">
          {Traductor?.t("routes./in-app/settings/hackawarped.topProyects.ofYourTotalTime")}
        </StyledText>
      </StyledCard>
    </View>
  )
}