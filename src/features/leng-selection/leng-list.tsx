import { LengJSON } from "../i18n/locales/type"
import { ScrollView } from "react-native"
import { useI18n } from "../i18n/context/i18n-ctx-provider"
import LengCard from "./leng-card"
import Alert from "@/components/alert"

export default function LengList() {
  const { language, Traductor } = useI18n()

  return (
    <ScrollView contentContainerStyle={{ gap: 20, margin: 20 }}>
      {
        Traductor ?
          Object.values(Traductor.translations).map((value: LengJSON) => <LengCard
            leng={value.key}
            lengName={value.nativeName}
            key={value.key}
          />)
          :
          <Alert
            msg={"Can't get Languages"}
            type="error"
          />
      }
    </ScrollView>
  )
}