import { useAuthCtx } from "@/features/auth-ctx/auth-ctx-provider";
import { shareAsync } from "expo-sharing";
import { createContext, useContext, useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import ViewShot from "react-native-view-shot";
import useDays from "./hooks/useDays";
import useTopStats from "./hooks/useTopStats";
import { HackawarpedCtxType } from "./types";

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
  },
  shareScreen: () => { }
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

  const ref = useRef(null)

  const takePhoto = () => {
    ref!.current!.capture().then(uri => {
      console.log(uri)

      shareAsync(uri, { dialogTitle: `My Hackawarped ${year}` })
    })
  }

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
      },
      shareScreen: takePhoto
    }}>
      <SafeAreaView style={{ position: "relative" }}>
        <ViewShot
          ref={ref}
          options={{ format: "jpg", quality: 0.9, fileName: "hackawarped" }}
        >
          {children}
        </ViewShot>
      </SafeAreaView>
    </HackawarpedCtx.Provider>
  )
};

export const useHackawarpped = () => useContext(HackawarpedCtx);
