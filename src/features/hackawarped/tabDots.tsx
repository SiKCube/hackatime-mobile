import { useWindowDimensions } from "react-native";
import { Rect, Svg } from "react-native-svg";
import { useTheme } from "../theme/context/theme-ctx-provider";
import { useHackawarpped } from "./context/hackawarped-ctx-provider";

export default function TabDots({ slides }: { slides: React.ReactNode[] }) {
  const { themeData } = useTheme()
  const { slide, setSlide } = useHackawarpped()
  const { width } = useWindowDimensions()

  const size = (width / (slides.length - 2))

  return (
    <Svg height={10} width={"100%"} style={{ marginTop: 10, marginBottom: 10, display: slide <= 1 ? "none" : "flex" }}>
      {
        slides.map((_, index) => {
          if (index > 1) return (
            <Rect
              onPress={() => setSlide(index)}
              x={(index - 2) * (size)}
              y={0}
              width={size - 5}
              height={10}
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
  )
}