import { ImageBackground } from "expo-image";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChangeSlideBtns from "./change-slide-btns";
import { useHackawarpped } from "./context/hackawarped-ctx-provider";
import BestStreak from "./slides/bestStreak";
import SelectYear from "./slides/select-year";
import TopDays from "./slides/topDays";
import TopLengs from "./slides/topLengs";
import TopProyects from "./slides/topProyects";
import TotalTime from "./slides/totalTime";
import Waiting from "./slides/waiting";
import Welcome from "./slides/welcome";
import TabDots from "./tabDots";
import TopWeek from "./slides/topWeeks";
import TopMonths from "./slides/topMonths";
import Resume from "./slides/resume";

const SLIDES: React.ReactNode[] = [
  <SelectYear key={0} />,
  <Waiting key={1} />,
  <Welcome key={2} />,
  <TotalTime key={3} />,
  <TopProyects key={4} />,
  <TopLengs key={5} />,
  <BestStreak key={6} />,
  <TopDays key={7} />,
  <TopWeek key={8} />,
  <TopMonths key={9} />,
  <Resume key={10} />
]

export default function Slides() {
  const { slide } = useHackawarpped()

  const image = { uri: 'https://legacy.reactjs.org/logo-og.png' };

  return (
    <ImageBackground style={{ height: "100%" }}>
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