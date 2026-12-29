import Alert from "@/components/alert";
import StyledCard from "@/components/ui/card";
import StyledText from "@/components/ui/text";
import { useState } from "react";
import { ScrollView } from "react-native";
import { SvgUri } from "react-native-svg";
import { useI18n } from "../i18n/context/i18n-ctx-provider";
import { useStatsCtx } from "./context/statsCtxProvider";

export default function YearHeatMap({ labels }: { labels?: boolean }) {
  const { username } = useStatsCtx()
  const [error, setError] = useState<string | null>(null)
  const { Traductor } = useI18n()

  return (
    <StyledCard>
      <StyledText weight="bold" size={20}>{Traductor?.t("routes./in-app.developmentActivity.title")}</StyledText>
      <StyledText size={15} type="seconday">{Traductor?.t("routes./in-app.developmentActivity.currentYear")}</StyledText>
      <Alert type="error" msg={error} />
      {
        !error ?
          <ScrollView
            horizontal>
            <SvgUri
              width={700}
              height={150}
              uri={`https://heatmap.shymike.dev/?id=${username}&year=current&labels=${labels ? labels : false}`}
              onError={(e) => setError(`${e}`)}
            />
          </ScrollView>
          :
          null
      }
    </StyledCard>
  )
}