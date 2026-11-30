import StyledCard from "@/components/ui/card"
import StyledText from "@/components/ui/text"
import { Ionicons } from "@expo/vector-icons"
import { TouchableOpacity, View } from "react-native"
import { useTheme } from "../theme/context/theme-ctx-provider"
import { type SettingOption } from "./types"

export default function SettingCard({ title, desc, onclick, children, icon }: SettingOption) {
  const { themeData } = useTheme()

  return (
    <TouchableOpacity onPress={onclick}>
      <StyledCard>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 7 }}>
          <Ionicons name={icon as any} size={25} color={themeData.surface_content} />
          <StyledText size={20} weight="bold">{title}</StyledText>
        </View>
        <StyledText type="seconday">{desc}</StyledText>
        {children}
      </StyledCard>
    </TouchableOpacity>
  )
}