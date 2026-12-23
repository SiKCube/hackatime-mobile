import Alert from "@/components/alert"
import StyledButton from "@/components/ui/button"
import StyledCard from "@/components/ui/card"
import StyledText from "@/components/ui/text"
import StyledTextLink from "@/components/ui/text-link"
import { Image } from "expo-image"
import { View } from "react-native"
import { useAuthCtx } from "../auth-ctx/auth-ctx-provider"
import LoadingSpinner from "@/components/loading-spinner"
import { useI18n } from "../i18n/context/i18n-ctx-provider"

export default function LoginCard() {
  const { startLogin, loading, error } = useAuthCtx()
  const { Traductor } = useI18n()

  return (
    <>
      <View style={{ width: "100%" }}>
        <Alert
          msg={error}
          type="error"
        />
      </View>
      <StyledCard>
        <View style={{ gap: 30 }}>
          <View style={{ justifyContent: "center", alignItems: "center", gap: 10 }}>
            <Image
              source={require("@/assets/hackatime-mobile.png")}
              style={{ width: 200, height: 200 }}
            />
            <StyledText textAling="center" weight="bold" size={20}>{Traductor?.t("routes./.welcome")}
              <StyledText weight="bold" size={20} type="primary"> Hackatime Mobile</StyledText>
            </StyledText>
          </View>
          <View style={{ gap: 20 }}>
            <StyledText type="seconday">
              {Traductor?.t("routes./.start")}
              <StyledTextLink href={"https://hackatime.hackclub.com/"} type="primary"> {Traductor?.t("routes./.link-to-hackatime")}</StyledTextLink>.
            </StyledText>
            <StyledButton
              text={loading ? Traductor?.t("generals.loading") : Traductor?.t("routes./.login")}
              type="primary"
              onClick={startLogin}
              disable={loading}
            >
              {loading && <LoadingSpinner size={"small"} />}
            </StyledButton>
          </View>
        </View>
      </StyledCard>
    </>
  )
}
