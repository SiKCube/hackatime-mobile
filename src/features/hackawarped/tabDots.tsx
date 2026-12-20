import { useWindowDimensions, View } from "react-native";
import Svg, { Rect } from "react-native-svg";
import { useTheme } from "../theme/context/theme-ctx-provider";
import { useHackawarpped } from "./context/hackawarped-ctx-provider";
import StyledText from "@/components/ui/text";

export default function TabDots({ slides }: { slides: React.ReactNode[] }) {
  const { themeData } = useTheme()
  const { slide, setSlide, year } = useHackawarpped()
  const { width } = useWindowDimensions()

  const size = ((width - 40) / (slides.length - 2))

  return (
    <View style={{ display: slide <= 1 ? "none" : "flex", gap: 7, marginLeft: 20, marginTop: 20, marginRight: 20 }}>
      <Svg height={7} width={"100%"}>
        {
          slides.map((_, index) => {
            if (index > 1) return (
              <Rect
                key={index}
                onPress={() => setSlide(index)}
                x={(index - 2) * (size)}
                y={0}
                width={size - 5}
                height={7}
                rx={5}
                ry={5}
                fill={
                  index === slide ?
                    themeData.primary
                    :
                    themeData.surface_300
                }
              />
            )
          })
        }
      </Svg>
      <StyledText size={12} type="seconday">Hackawarpped {year}</StyledText>
    </View>
  )
}