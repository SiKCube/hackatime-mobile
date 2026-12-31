import StyledCard from "@/components/ui/card"
import StyledText from "@/components/ui/text"
import { useI18n } from "@/features/i18n/context/i18n-ctx-provider"
import { gethoursAndMinutes } from "@/features/stats/get-stats"
import { useTheme } from "@/features/theme/context/theme-ctx-provider"
import { Ionicons } from "@expo/vector-icons"
import { View } from "react-native"
import { useHackawarpped } from "../context/hackawarped-ctx-provider"
import ShareBtn from "../share-btn"

export default function TopMonths() {
  const { data } = useHackawarpped()
  const { themeData } = useTheme()
  const { Traductor } = useI18n()

  const totalSecs = data.general?.totalsecs ?? 0
  const topMonths = data.dateRelated?.topMonths ?? []

  let totalTop3 = 0
  topMonths.map((topMonths) => {
    totalTop3 += topMonths.secs
  })

  return (
    <View style={{ height: "95%", justifyContent: "space-between", marginLeft: 20, marginRight: 20 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
        <StyledText size={30} weight="bold">
          {Traductor?.t("routes./in-app/settings/hackawarped.topMonths.title")}
        </StyledText>
        <ShareBtn />
      </View>

      <View style={{ gap: 20 }}>
        {topMonths.map((month, i) => {
          return (
            <StyledCard important={i === 0} key={i}>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 5, justifyContent: "space-between" }}>
                <StyledText type="seconday">{month.name}</StyledText>
                {i === 0 ?
                  <Ionicons name="trophy" size={24} color={themeData.primary} />
                  :
                  <StyledText weight="bold" type="primary">{i + 1}</StyledText>
                }
              </View>
              <StyledText type="primary" weight="bold" size={35}>{gethoursAndMinutes(month.secs)}</StyledText>
              {
                i == 0 ?
                  <StyledText size={13} type="seconday">
                    {Traductor?.t("routes./in-app/settings/hackawarped.topMonths.moreThatTop2", { secs: gethoursAndMinutes(month.secs - topMonths[1].secs) })}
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
          {Traductor?.t("routes./in-app/settings/hackawarped.topMonths.ofYourTotal")}
        </StyledText>
      </StyledCard>

    </View>
  )
}