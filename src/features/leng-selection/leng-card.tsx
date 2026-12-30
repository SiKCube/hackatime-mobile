import StyledCard from "@/components/ui/card";
import StyledText from "@/components/ui/text";
import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity, View } from "react-native";
import { useTheme } from "../theme/context/theme-ctx-provider";
import { useI18n } from "../i18n/context/i18n-ctx-provider";

interface Props {
  lengName: string
  leng: string
}

export default function LengCard({ lengName, leng }: Props) {
  const { themeData } = useTheme()
  const { loading, error, language, setLanguage } = useI18n()

  return (
    <TouchableOpacity onPress={() => {
      if (!loading && !error) setLanguage(leng)
    }}>
      <StyledCard important={leng === language}>
        <View style={{ gap: 10, flexDirection: "row", alignItems: "center" }}>
          <Ionicons
            name="language"
            size={20}
            color={themeData.surface_content}
          />
          <StyledText size={20} weight="bold">{lengName}</StyledText>
        </View>
      </StyledCard>
    </TouchableOpacity>
  )
}