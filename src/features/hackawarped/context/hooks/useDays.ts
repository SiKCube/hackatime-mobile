import { useAuthCtx } from "@/features/auth-ctx/auth-ctx-provider";
import { getStats } from "@/features/stats/get-stats";
import { useEffect, useState } from "react";
import { Top } from "../types";

export interface DayType {
  day: Date,
  totalSecs: number
  leng: DayItem[]
  proj: DayItem[]
}

export interface DayItem {
  name: string;
  totalSecs: number;
}

interface ReturnType {
  favDay: Top | null
  topMonths: Top[] | null
  topWeeks: Top[] | null
  badWeek: Top | null
  topStreak: number | null
  topDays: Top[] | null
  progress: number
  loading: boolean
  error: string | null
}

const getBestStreak = (days: DayType[]): number => {
  let currentStreakCount = 0
  let bestStreakCount = 0
  days.map((day, i) => {
    if (day.totalSecs > 0) {
      currentStreakCount++
    } else {
      if (currentStreakCount > bestStreakCount) bestStreakCount = currentStreakCount
      currentStreakCount = 0
    }
  })

  return bestStreakCount
}

const getFavDay = (days: DayType[]): Top => {
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  const dayTotals: number[] = Array.from({ length: 7 }, (_): number => 0)
  const dayCounts: number[] = Array.from({ length: 7 }, (_): number => 0)

  days.forEach((day, i) => {
    const dayNum = day.day.getDay()

    dayTotals[dayNum] += day.totalSecs
    dayCounts[dayNum]++
  })

  let bestDayIndex = 0;
  let maxAvg = 0;
  for (let i = 0; i < 7; i++) {
    const avg = dayTotals[i] ? dayTotals[i] / dayCounts[i] : 0;
    if (avg > maxAvg) {
      maxAvg = avg;
      bestDayIndex = i;
    }
  }
  const favoriteDay = dayNames[bestDayIndex];
  const favoriteDayAvg = maxAvg;

  return {
    name: favoriteDay,
    secs: favoriteDayAvg
  }
}

const getTopDays = (days: DayType[]) => {
  const sortedDays = [...days]
    .sort((a, b) => b.totalSecs - a.totalSecs)
    .slice(0, 3).map((day): Top => {
      return {
        name: day.day.toLocaleDateString(undefined, {
          dayPeriod: "short",
          month: "short",
          day: "2-digit"
        }), secs: day.totalSecs
      }
    });

  return sortedDays
}

const getTopMonths = (days: DayType[]): Top[] => {
  const monthsNames = ["Junary", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
  const months: Top[] = Array.from({ length: 12 }, (_, i): Top => {
    return {
      name: monthsNames[i],
      secs: 0
    }
  })

  days.forEach((day) => {
    if (day.totalSecs > 0) {
      const monthindex = day.day.getMonth()
      const currentMonth = months[monthindex]

      months[monthindex] = {
        name: currentMonth.name,
        secs: currentMonth.secs + day.totalSecs
      }
    }
  })

  const sortedMonths = months
    .sort((a, b) => b.secs - a.secs)
    .slice(0, 3);

  return sortedMonths
}

const getWeeks = (days: DayType[]): [Top[], Top] => {
  const weeks: Record<string, number> = {};
  days.forEach((d) => {
    const date = new Date(d.day);
    const day = date.getDay();
    const diff = date.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(date);
    monday.setDate(diff);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);

    const key = `${monday.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    })} - ${sunday.toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    })}`;
    if (!weeks[key]) weeks[key] = 0;
    weeks[key] += d.totalSecs;
  });
  const sortedWeeks = Object.entries(weeks).sort((a, b) => b[1] - a[1]);
  const topWeeks: Top[] = sortedWeeks.slice(0, 3).map(([k, v]): Top => { return { name: k, secs: v } });
  const worstWeekLast = sortedWeeks[sortedWeeks.length - 1];
  const worstWeek: Top = {
    name: worstWeekLast[0],
    secs: worstWeekLast[1]
  }

  return [topWeeks, worstWeek]
}

export default function useDays(year: number): ReturnType {
  const { user, userApikey } = useAuthCtx()
  const [progress, setProgress] = useState<number>(0)

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const [favDay, setFavDay] = useState<Top | null>(null)

  const [topMonths, setTopMonths] = useState<Top[] | null>(null)
  const [topWeeks, setTopWeeks] = useState<Top[] | null>(null)
  const [badWeek, setBadWeek] = useState<Top | null>(null)
  const [topDays, setTopDays] = useState<Top[] | null>(null)

  const [topStreak, setTopStreak] = useState<number>(0)

  useEffect(() => {
    const getAllYear = async (username: string, apikey: string) => {
      try {
        setLoading(true)

        const startDate = new Date(`${year}-01-01`)
        const daysToFetch = []

        const today = new Date()

        let day = new Date(startDate)
        while (day <= today) {
          daysToFetch.push(new Date(day))
          day.setDate(day.getDate() + 1)
        }

        let completition = 0
        const daysRes: DayType[] = []
        const SECTION_SIZE = 10
        for (let i = 0; i < daysToFetch.length; i += SECTION_SIZE) {
          const section = daysToFetch.slice(i, i + SECTION_SIZE)
          await Promise.all(
            section.map(async (day) => {
              const nextDate = new Date(day)
              nextDate.setDate(day.getDate() + 1)

              const res = await getStats(username, apikey, {
                features: ["languages", "projects"],
                filter_by_category: [],
                filter_by_project: [],
                start_date: day.toISOString(),
                end_date: nextDate.toISOString()
              })

              daysRes.push({
                totalSecs: res.data.total_seconds,
                day: new Date(res.data.start),
                leng: res.data.languages ?
                  res.data.languages.map((leng) => {
                    return { name: leng.name, totalSecs: leng.total_seconds }
                  }) : [],
                proj: res.data.projects ?
                  res.data.projects.map((prj) => {
                    return { name: prj.name, totalSecs: prj.total_seconds }
                  }) : []
              })

              completition++
              setProgress((completition / daysToFetch.length) * 100)
            })
          )
        }
        daysRes.sort((a, b) => a.day.getTime() - b.day.getTime())

        const favDay = getFavDay(daysRes)
        const bestStreakCount = getBestStreak(daysRes)
        const bestDays = getTopDays(daysRes)
        const bestMonths = getTopMonths(daysRes)
        const [topWeeks, badWeek] = getWeeks(daysRes)
        
        setTopStreak(bestStreakCount)
        setFavDay(favDay)
        setTopDays(bestDays)
        setTopMonths(bestMonths)
        setTopWeeks(topWeeks)
        setBadWeek(badWeek)
        
        setLoading(false)
      } catch (e) {
        setError(`${e}`)
        setLoading(false)
      }
    }

    if (user && userApikey) {
      getAllYear(user.username, userApikey)
    }
  }, [year])

  return { progress, badWeek, topStreak, favDay, topWeeks, topMonths, topDays, error, loading }
}