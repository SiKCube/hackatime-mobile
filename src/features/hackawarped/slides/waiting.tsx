import StyledText from "@/components/ui/text";
import { useI18n } from "@/features/i18n/context/i18n-ctx-provider";
import { useTheme } from "@/features/theme/context/theme-ctx-provider";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import Svg, { Rect } from "react-native-svg";
import { useHackawarpped } from "../context/hackawarped-ctx-provider";

export default function Waiting() {
  const { progress, loading, setSlide } = useHackawarpped()
  const { themeData } = useTheme()
  const { Traductor } = useI18n()

  useEffect(() => {
    if (loading === false) setSlide(2)
  }, [loading])

  return (
    <View style={{ alignItems: "center", justifyContent: "space-evenly", height: "95%", gap: 40, margin: 20 }}>
      <ActivityIndicator
        size={190}
        color={themeData.primary}
      />
      <View style={{ alignItems: "center", justifyContent: "center", gap: 18, width: "100%" }}>
        <StyledText type="seconday" size={17}>
          {Traductor?.t("routes./in-app/settings/hackawarped.waiting.title")}
        </StyledText>
        <Svg height={20} width={"100%"}>
          <Rect
            x="0"
            y="0"
            rx="5"
            ry="5"
            width={`100%`}
            height={20}
            fill={themeData.darkless}
          />
          <Rect
            x="0"
            y="0"
            rx="5"
            ry="5"
            width={`${progress}%`}
            height={20}
            fill={themeData.primary}
          />
        </Svg>
      </View>
    </View>
  )
}