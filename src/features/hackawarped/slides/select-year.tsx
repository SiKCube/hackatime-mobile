import { ScrollView } from "react-native";
import WarppedButton from "../button-warpped";
import { useHackawarpped } from "../context/hackawarped-ctx-provider";
import StyledText from "@/components/ui/text";

export default function SelectYear() {
  const { setSlide, setYear } = useHackawarpped()

  return (
    <ScrollView contentContainerStyle={{ gap: 20, margin: 20, justifyContent: "center", height: "90%" }}>
      <StyledText size={35} weight="bold">Select a <StyledText size={35} weight="bold" type="primary">year</StyledText></StyledText>
      {
        Array.from({ length: (new Date().getFullYear() + 1) - 2024 }, (_, i) => i).map((_, index) => {
          return (
            <WarppedButton
              type={index === 0 ? 'primary' : "secondary"}
              text={`${new Date().getFullYear() - index}`}
              fontSize={20}
              key={index}
              onClick={() => {
                setYear(new Date().getFullYear() - index);
                setSlide(1);
              }}
            />
          )
        })
      }
    </ScrollView>
  )
}