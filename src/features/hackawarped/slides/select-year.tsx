import { ScrollView } from "react-native";
import WarppedButton from "../button-warpped";
import { useHackawarpped } from "../context/hackawarped-ctx-provider";
import StyledText from "@/components/ui/text";
import { useI18n } from "@/features/i18n/context/i18n-ctx-provider";

export default function SelectYear() {
  const { setSlide, setYear } = useHackawarpped()
  const { Traductor } = useI18n()

  return (
    <ScrollView contentContainerStyle={{ gap: 20, margin: 20, justifyContent: "center", height: "90%" }}>
      <StyledText size={35} weight="bold">
        {Traductor?.t("routes./in-app/settings/hackawarped.selectDay.title")}
      </StyledText>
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