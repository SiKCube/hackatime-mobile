import { useAuthCtx } from "@/features/auth-ctx/auth-ctx-provider";
import { createContext, useContext, useState } from "react";
import useDays from "./hooks/useDays";
import useTopStats from "./hooks/useTopStats";
import { HackawarpedCtxType } from "./types";
import { Text } from "react-native";

const DEFAULT: HackawarpedCtxType = {
  slide: 0,
  setSlide: () => { },
  year: new Date().getFullYear(),
  setYear: () => { },
  error: null,
  loading: false,
  progress: 0,
  data: {
    dateRelated: null,
    general: null
  }
}

const HackawarpedCtx = createContext<HackawarpedCtxType>(DEFAULT)

export default function HackawarpedCtxProvider({ children }: { children: React.ReactNode }) {
  const [slide, setSlide] = useState<number>(DEFAULT.slide)
  const [year, setYear] = useState<number>(DEFAULT.year)

  const { user, userApikey } = useAuthCtx()

  const generalStats = useTopStats(year, user?.username ?? null, userApikey)
  const { favDay, topMonths, topStreak, topWeeks, badWeek, topDays,
    loading, error, progress
  } = useDays(year)

  return (
    <HackawarpedCtx.Provider value={{
      slide, setSlide,
      year, setYear,
      error,
      loading, progress, 
      data: {
        dateRelated: {
          chillWeek: badWeek,
          favday: favDay,
          topMonths: topMonths,
          topWeeks: topWeeks,
          topStreak: topStreak,
          topDays: topDays
        },
        general: generalStats
      }
    }}>
      {children}
    </HackawarpedCtx.Provider>
  )
};

export const useHackawarpped = () => useContext(HackawarpedCtx);
