import LoadingSkeleton from "@/components/loading-skeleton";
import { useEffect, useState } from "react";
import { View } from "react-native";
import { useStatsCtx } from "../context/statsCtxProvider";
import { gethoursAndMinutes } from "../get-stats";
import TopCard from "./top-card";
import Alert from "@/components/alert";
import { useI18n } from "@/features/i18n/context/i18n-ctx-provider";

interface Tops {
  total_time_secs: number
  top_project: string
  top_language: string
}

export default function TopList() {
  const { totalStats, loading, error } = useStatsCtx()
  const [tops, setTops] = useState<Tops | null>(null)
  const { Traductor } = useI18n()

  useEffect(() => {
    if (totalStats) {
      const totaltime = totalStats.total_seconds
      const topleng = totalStats.languages.length > 0 ?
        totalStats.languages.reduce((previous, current) => {
          if (previous.total_seconds > current.total_seconds) return previous
          return current
        }).name
        :
        "None"
      const topProject = totalStats.projects.length > 0 ?
        totalStats.projects.reduce((prv, current) => {
          if (prv.total_seconds > current.total_seconds) return prv
          return current
        }).name
        :
        "None"

      setTops({
        total_time_secs: totaltime,
        top_language: topleng,
        top_project: topProject
      })
    }
  }, [totalStats])

  return (
    <View style={{ flexDirection: "column", gap: 20 }}>
      <Alert type="error" msg={error} />
      {
        !loading && tops ?
          <>
            <TopCard
              title={Traductor?.t("routes./in-app.topCards.totalTime")}
              value={gethoursAndMinutes(tops.total_time_secs)}
              important
            />
            <TopCard
              title={Traductor?.t("routes./in-app.topCards.topLeng")}
              value={tops.top_language}
            />
            <TopCard
              title={Traductor?.t("routes./in-app.topCards.topProject")}
              value={tops.top_project}
            />
          </>
          :
          Array.from({ length: 3 }).map((_, i) => <LoadingSkeleton key={i} height={80} />)
      }
    </View>
  )
}