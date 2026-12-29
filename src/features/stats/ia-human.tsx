import Alert from "@/components/alert";
import LoadingSkeleton from "@/components/loading-skeleton";
import StyledCard from "@/components/ui/card";
import StyledText from "@/components/ui/text";
import { useEffect, useState } from "react";
import { View } from "react-native";
import Svg, { Rect } from "react-native-svg";
import { useI18n } from "../i18n/context/i18n-ctx-provider";
import { useTheme } from "../theme/context/theme-ctx-provider";
import { useStatsCtx } from "./context/statsCtxProvider";
import { gethoursAndMinutes, getStats } from "./get-stats";

export interface MainRequest {
  total_seconds: number
}

interface BarData {
  texttime: string
  porcentage: number
}

const getTotalSecs = async (
  username: string, apikey: string | null,
  noia: boolean, projects: string[],
  startDate: Date, endDate: Date
): Promise<number> => {
  const { data } = await getStats(username, apikey, {
    features: [],
    filter_by_project: projects,
    filter_by_category: [],
    no_ia: noia,
    start_date: startDate.toISOString(),
    end_date: endDate.toISOString(),
    total_seconds: false
  })

  return data.total_seconds
}

const get100porcent = (value: number, your100: number): number => {
  if (your100 === 0 || value == 0) return 0
  const r = Number(((value * 100) / your100).toFixed(1))
  return r
}

interface Props {
  start_date: Date
  end_date: Date
}

export default function IaVsHumanChart({ start_date, end_date }: Props) {
  const { themeData } = useTheme()
  const { projects, includeIA, username, userApikey } = useStatsCtx()
  const { Traductor } = useI18n()

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [chartData, setChartData] = useState<[BarData, BarData] | null>(null)

  const getStat = async (username: string, apikey: string | null, selectedProjects: string[], selectedIncludeIA: boolean) => {
    try {
      setLoading(true)
      setError(null)

      const total = await getTotalSecs(
        username, apikey,
        false,
        selectedProjects,
        start_date, end_date
      )
      const totalNotAI = await getTotalSecs(
        username, apikey,
        true, selectedProjects,
        start_date, end_date
      )

      const iaCodingSecs = total - totalNotAI

      setChartData([
        {
          texttime: gethoursAndMinutes(totalNotAI),
          porcentage: get100porcent(totalNotAI, total)
        },
        {
          texttime: gethoursAndMinutes(iaCodingSecs),
          porcentage: get100porcent(iaCodingSecs, total)
        }
      ])
      setLoading(false)
    } catch (e) {
      setError(`${e}`)
      setLoading(false)
    }
  }

  useEffect(() => {
    if (username) {
      getStat(username, userApikey, projects, includeIA)
    }
  }, [])

  useEffect(() => {
    if (username) {
      getStat(username, userApikey, projects, includeIA)
    }
  }, [start_date, end_date, projects, includeIA])

  return (
    <StyledCard>
      <StyledText weight="bold" size={20}>{Traductor?.t("routes./in-app.iavshuman.title")}</StyledText>
      <StyledText type="seconday" size={15}>{Traductor?.t("routes./in-app.iavshuman.funnyFrase")}</StyledText>
      <Alert msg={error} type="error" />
      {
        !loading && chartData ?
          <View style={{ marginTop: 20 }}>
            <View style={{ width: "100%", height: 20, borderRadius: 100, overflow: "hidden" }}>
              <Svg width={"100%"} height={20}>
                <Rect
                  x={`${chartData[1].porcentage}%`}
                  y={0}
                  width={`${chartData[0].porcentage}%`}
                  height={20}
                  fill={themeData.blue}
                />
                <Rect
                  x={0}
                  y={0}
                  width={`${chartData[1].porcentage}%`}
                  height={20}
                  fill={themeData.primary}
                />
              </Svg>
            </View>
            <View style={{ flexDirection: "row", justifyContent: "space-between", padding: 10 }}>
              <View style={{ flexDirection: "column", justifyContent: "flex-start" }}>
                <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10 }}>
                  <View style={{ width: 10, height: 10, backgroundColor: themeData.primary, borderRadius: 100 }} />
                  <StyledText size={13} type="seconday">{Traductor?.t("routes./in-app.iavshuman.iacoding")}</StyledText>
                </View>
                <StyledText weight="bold" size={20}>{chartData[1].porcentage}%</StyledText>
                <StyledText size={13} type="seconday">{chartData[1].texttime}</StyledText>
              </View>
              <View>
                <View style={{ flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 10 }}>
                  <StyledText size={13} type="seconday">{Traductor?.t("routes./in-app.iavshuman.humanCoding")}</StyledText>
                  <View style={{ width: 10, height: 10, backgroundColor: themeData.blue, borderRadius: 100 }} />
                </View>
                <StyledText weight="bold" size={20}>{chartData[0].porcentage}%</StyledText>
                <StyledText size={13} type="seconday">{chartData[0].texttime}</StyledText>
              </View>
            </View>
          </View>
          :
          <LoadingSkeleton height={120} />
      }
    </StyledCard>
  )
}