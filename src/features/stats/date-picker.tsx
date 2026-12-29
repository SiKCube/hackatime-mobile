import OptionBtn from '@/components/ui/option-btn';
import { ScrollView, View } from 'react-native';
import { useI18n } from '../i18n/context/i18n-ctx-provider';
import { useStatsCtx } from './context/statsCtxProvider';

interface Option {
  text: string
  key: string
  icon: string
  onClick: () => [Date, Date]
}

export const getFirstDateOfTheWeekByISOString = (isoString: string, firstDayofTheWeek: number = 1): Date => {
  const date = new Date(isoString.slice(0, 10))

  const dayNumber = date.getUTCDay() || 7
  date.setUTCDate(date.getUTCDate() + firstDayofTheWeek - dayNumber)

  return date
}

export default function DateRangePickerDialogExample() {
  const { loading,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    selectedPeriod,
    setSelectedPeriod,
    selectedPeriodName,
    setSelectedPeriodName
  } = useStatsCtx()
  const { Traductor } = useI18n()

  const OPTIONS: Option[] = [
    {
      text: Traductor?.t("routes./in-app.periods.allTime") ?? "loading", icon: "time", key: "alltime", /*5 years ago*/
      onClick: () => {
        const start = new Date(new Date().getFullYear() - 5, 0, 1, 1)
        const end = new Date(new Date(new Date().getFullYear() + 1, 0, 1).getTime() - 24 * 60 * 60 * 1000)

        return [start, end]
      }
    },
    {
      text: Traductor?.t("routes./in-app.periods.thisYear") ?? "loading", icon: "flag", key: "thisyear",
      onClick: () => {
        const start = new Date(new Date().getFullYear(), 0, 1, 1)
        const end = new Date()

        return [start, end]
      }
    },
    {
      text: Traductor?.t("routes./in-app.periods.today") ?? "loading", icon: "sunny", key: "today",
      onClick: () => {
        const today = new Date()

        const start = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 1)
        const end = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23)

        return [start, end]
      }
    },
    {
      text: Traductor?.t("routes./in-app.periods.yesterday") ?? "loading", icon: "watch", key: "yesterday",
      onClick: () => {
        const today = new Date()

        const start = new Date(new Date(today.getFullYear(), today.getMonth(), today.getDate(), 1).getTime() - 24 * 60 * 60 * 1000)
        const end = new Date(new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23).getTime() - 24 * 60 * 60 * 1000)

        return [start, end]
      }
    },
    {
      text: Traductor?.t("routes./in-app.periods.thisWeek") ?? "loading", icon: "calendar", key: "thisweek",
      onClick: () => {
        const today = new Date()
        const monday = getFirstDateOfTheWeekByISOString(today.toISOString())
        const sunday = new Date(monday.getTime() + 7 * 24 * 60 * 60 * 1000)

        return [monday, sunday]
      }
    },
    {
      text: Traductor?.t("routes./in-app.periods.thisMonth") ?? "loading", icon: "calendar-number", key: "thismonth",
      onClick: () => {
        const today = new Date()

        const start = new Date(today.getFullYear(), today.getMonth(), 1, 0)
        const end = new Date(new Date(today.getFullYear(), today.getMonth() + 1, 1, 23).getTime() - 24 * 60 * 60 * 1000)

        return [start, end]
      }
    },
    {
      text: Traductor?.t("routes./in-app.periods.last30days") ?? "loading", icon: "calendar-number", key: "last30days",
      onClick: () => {
        const today = new Date()

        const start = new Date(new Date(today.getFullYear(), today.getMonth(), today.getDate(), 1).getTime() - 30 * 24 * 60 * 60 * 1000)
        const end = new Date(new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23).getTime() - 24 * 60 * 60 * 1000)

        return [start, end]
      }
    },
    {
      text: Traductor?.t("routes./in-app.periods.last12months") ?? "loading", icon: "flag", key: "last12months",
      onClick: () => {
        const today = new Date()

        const start = new Date(new Date(today.getFullYear(), today.getMonth(), today.getDate(), 1).getTime() - 12 * 30 * 24 * 60 * 60 * 1000)
        const end = new Date(new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23).getTime() - 24 * 60 * 60 * 1000)

        return [start, end]
      }
    }
  ]

  return (
    <View style={{ margin: 10 }}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ alignItems: "center", flexDirection: "row", gap: 10 }}>
        {
          OPTIONS.map((opt, i) => <OptionBtn
            text={opt.text}
            icon={opt.icon}
            key={i}
            selectedKey={opt.key}
            onClick={() => {
              const [start, end] = opt.onClick()

              setSelectedPeriod(opt.key)
              setSelectedPeriodName(opt.text)

              setStartDate(start)
              setEndDate(end)
            }}
            selected={selectedPeriod}
            disable={loading}
          />)
        }
      </ScrollView>
    </View>
  );
}
