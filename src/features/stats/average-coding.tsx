import Alert from "@/components/alert";
import LoadingSkeleton from "@/components/loading-skeleton";
import StyledCard from "@/components/ui/card";
import StyledText from "@/components/ui/text";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { useStatsCtx } from "./context/statsCtxProvider";
import { gethoursAndMinutes, getStats } from "./get-stats";
import { useI18n } from "../i18n/context/i18n-ctx-provider";

export interface SpansRequest {
  spans: Spans[];
}

export interface Spans {
  start_time: number;
  end_time: number;
  duration: number;
}

interface ChartData {
  total: number
  promedio: number
}

interface Props {
  start_date: Date,
  end_date: Date,
}

const getDaysBetweenDates = (startDate: Date, endDate: Date): number => { 
  const timeDiff = Math.abs(endDate.getTime() - startDate.getTime());
  return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
}

export default function AvarageCoding({ start_date, end_date }: Props) {
  const { projects, includeIA, selectedPeriodName, username, userApikey } = useStatsCtx()
  const { Traductor } = useI18n()

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [chartData, setChartData] = useState<ChartData | null>(null)

  const getAvarage = async (username: string, apikey: string | null) => {
    try {
      setLoading(true)
      setError(null)

      const { data } = await getStats(username, apikey, {
        features: [],
        filter_by_category: [],
        filter_by_project: projects,
        start_date: start_date.toISOString(),
        end_date: end_date.toISOString(),
        no_ia: !includeIA
      })

      setChartData({
        total: data.total_seconds,
        promedio: data.daily_average,
      })
      setLoading(false)
    } catch (e) {
      setError(`${e}`)
      setLoading(false)
    }
  }

  useEffect(() => {
    if (username) {
      getAvarage(username, userApikey)
    }
  }, [])

  useEffect(() => {
    if (username) {
      getAvarage(username, userApikey)
    }
  }, [start_date, end_date, projects, includeIA])

  return (
    <StyledCard>
      <StyledText weight="bold" size={20}>{Traductor?.t("routes./in-app.avarageCoding.title")}</StyledText>
      <StyledText type="seconday" size={15}>{Traductor?.t("routes./in-app.avarageCoding.across", { period: selectedPeriodName })}</StyledText>
      <Alert msg={error} type="error" />
      {
        !loading && chartData && !error ?
          <View style={{ flexDirection: "column", justifyContent: "center", alignItems: "center", margin: 30, gap: 20 }}>
            <View style={{ flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 5 }}>
              <StyledText type="primary" weight="bold" size={35}>
                {gethoursAndMinutes(chartData.promedio)}
              </StyledText>
              <StyledText type="seconday" weight="bold" size={15}>
                {Traductor?.t("routes./in-app.avarageCoding.perDayAcross",
                  { days: getDaysBetweenDates(start_date, end_date) })}
              </StyledText>
            </View>
            <StyledText type="seconday" weight="bold">
              {Traductor?.t("routes./in-app.avarageCoding.total",
                { time: gethoursAndMinutes(chartData.total) })}
            </StyledText>
          </View>
          :
          <LoadingSkeleton height={200} />
      }
    </StyledCard>
  )
}