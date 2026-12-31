import StyledCard from "@/components/ui/card"
import StyledText from "@/components/ui/text"
import { useI18n } from "@/features/i18n/context/i18n-ctx-provider"
import { gethoursAndMinutes } from "@/features/stats/get-stats"
import { useWindowDimensions, View } from "react-native"
import { useHackawarpped } from "../context/hackawarped-ctx-provider"
import ShareBtn from "../share-btn"

export default function TotalTime() {
  const { data } = useHackawarpped()
  const { width } = useWindowDimensions()
  const { Traductor } = useI18n()

  const totalSecs = data.general?.totalsecs ?? 0
  const days = Number((totalSecs / 86400).toFixed(1))

  return (
    <View style={{ height: "95%", justifyContent: "space-between", marginLeft: 20, marginRight: 20 }}>
      <View style={{ alignItems: "flex-start" }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 10, width: "100%" }}>
          <StyledText size={30} weight="bold">
            {Traductor?.t("routes./in-app/settings/hackawarped.totalTime.title")}
          </StyledText>
          <ShareBtn />
        </View>
        <StyledText type="seconday">
          {Traductor?.t("routes./in-app/settings/hackawarped.totalTime.seconds", { total: totalSecs })}
        </StyledText>
      </View>
      <StyledText size={width / 4} type="primary" textAling="center" weight="bold">{gethoursAndMinutes(totalSecs)}</StyledText>
      <View style={{ gap: 20 }}>
        <StyledCard>
          <StyledText type="primary" weight="bold" size={35}>{days}</StyledText>
          <StyledText type="seconday">
            {Traductor?.t("routes./in-app/settings/hackawarped.totalTime.daysWithOutStop")}
          </StyledText>
        </StyledCard>
        <StyledCard>
          <StyledText type="primary" weight="bold" size={35}>{((days * 100) / 365).toFixed(2)}%</StyledText>
          <StyledText type="seconday">
            {Traductor?.t("routes./in-app/settings/hackawarped.totalTime.ofTheYear")}
          </StyledText>
        </StyledCard>
      </View>
    </View>
  )
}