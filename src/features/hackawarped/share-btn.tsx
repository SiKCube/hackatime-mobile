import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity } from "react-native";
import { useTheme } from "../theme/context/theme-ctx-provider";
import { useHackawarpped } from "./context/hackawarped-ctx-provider";

export default function ShareBtn() {
  const { themeData } = useTheme()
  const { shareScreen } = useHackawarpped()

  return (
    <TouchableOpacity style={{ zIndex: 100 }} activeOpacity={0} onPress={shareScreen}>
      <Ionicons
        name="share-social"
        color={themeData.primary}
        size={28}
      />
    </TouchableOpacity>
  )
}