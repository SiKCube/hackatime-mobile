import { TouchableOpacity } from "react-native";
import { useHackawarpped } from "./context/hackawarped-ctx-provider";

export default function ChangeSlideBtns({ slides }: { slides: React.ReactNode[] }) {
  const { setSlide, slide } = useHackawarpped()

  const handleer = (up: boolean) => {
    if (slide >= 2) {
      if (up && slide + 1 < slides.length) {
        setSlide(slide + 1)
      } else if (!up && (slide !== 2)) {
        setSlide(slide - 1)
      }
    }
  }

  return (
    <>
      <TouchableOpacity
        activeOpacity={0.05}
        onPress={() => handleer(true)}
        style={{
          position: "absolute", right: 0, zIndex: 10, opacity: 0,
          backgroundColor: "white", height: "100%", width: "20%",
        }}
      />
      <TouchableOpacity
        activeOpacity={0.05}
        onPress={() => handleer(false)}
        style={{
          position: "absolute", left: 0, zIndex: 10, opacity: 0,
          backgroundColor: "white", height: "100%", width: "20%",
        }}
      />
    </>
  )
}