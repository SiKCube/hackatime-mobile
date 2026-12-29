import StyledText from "@/components/ui/text"
import { RefreshControl, ScrollView, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { useI18n } from "../i18n/context/i18n-ctx-provider"
import AvarageCoding from "../stats/average-coding"
import CodingTimeTodayChart from "../stats/coding-t-today"
import { useStatsCtx } from "../stats/context/statsCtxProvider"
import DatePicker from "../stats/date-picker"
import IaVsHumanChart from "../stats/ia-human"
import LenguajesPie from "../stats/lenguajes-pie"
import ProjectsChart from "../stats/projects-chart"
import WeeklyProjectsTimeline from "../stats/projects-timeline/weekly-projects-timeline"
import RhythmChart from "../stats/rhythm"
import TopList from "../stats/top-cards/top-list"
import YearHeatMap from "../stats/year-heatmap"
import { useTheme } from "../theme/context/theme-ctx-provider"

export default function GeneralPanel() {
  const { startDate, endDate, selectedPeriod, loadStats, loading } = useStatsCtx()
  const { themeData } = useTheme()
  const { Traductor } = useI18n()

  return (
    <SafeAreaView>
      <DatePicker />
      <ScrollView
        contentContainerStyle={{ padding: 20, gap: 20 }}
        refreshControl={
          <RefreshControl refreshing={loading}
            onRefresh={loadStats}
            colors={[themeData.primary]}
            progressBackgroundColor={themeData.darkless}
            progressViewOffset={-30}
          />
        }
      >
        <StyledText weight="bold" size={20}>
          {Traductor?.t("routes./in-app.indexHeader.keepTrack")}
          <StyledText size={20} type="primary" weight="bold"> {Traductor?.t("routes./in-app.indexHeader.your")} </StyledText>
          {Traductor?.t("routes./in-app.indexHeader.codingTime")}
        </StyledText>
        <TopList />
        <ProjectsChart />
        <LenguajesPie />
        <WeeklyProjectsTimeline
          startDate={startDate}
          endDate={endDate}
          projects={[]}
        />
        <RhythmChart
          start_date={startDate}
          end_date={endDate}
        />
        {
          selectedPeriod === "alltime" || selectedPeriod === "today" ?
            <CodingTimeTodayChart
            />
            :
            <AvarageCoding
              start_date={startDate}
              end_date={endDate}
            />
        }
        <IaVsHumanChart
          start_date={startDate}
          end_date={endDate}
        />
        <YearHeatMap labels />
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  )
}