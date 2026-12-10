import { ImageBackground } from "expo-image";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChangeSlideBtns from "./change-slide-btns";
import { useHackawarpped } from "./context/hackawarped-ctx-provider";
import SelectYear from "./slides/select-year";
import Waiting from "./slides/waiting";
import Welcome from "./slides/welcome";
import TabDots from "./tabDots";

const SLIDES: React.ReactNode[] = [
  <SelectYear key={0} />,
  <Waiting key={1} />,
  <Welcome key={2} />,
  <Welcome key={2} />,
  <Welcome key={2} />,
]

export default function Slides() {
  const { slide } = useHackawarpped()

  const image = { uri: 'https://legacy.reactjs.org/logo-og.png' };

  return (
    <ImageBackground source={image} style={{ height: "100%" }}>
      <SafeAreaView style={{ position: "relative" }}>
        <TabDots slides={SLIDES} />
        <View>
          {slide >= 2 ? <ChangeSlideBtns slides={SLIDES} /> : null}
          {
            SLIDES.map((SLIDE, i) => {
              if (i === slide) return SLIDE
            })
          }
        </View>
      </SafeAreaView>
    </ImageBackground>
  )
}