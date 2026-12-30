import { Dispatch, SetStateAction } from "react"
import { DayType } from "./hooks/useDays"

export interface HackawarpedCtxType {
  slide: number
  setSlide: Dispatch<SetStateAction<number>>
  year: number
  setYear: Dispatch<SetStateAction<number>>
  loading: boolean
  error: string | null
  data: {
    general: GeneralStats | null
    dateRelated: GeneralDateRelated | null
  }
  progress: number,
  shareScreen: () => void
}

export interface GeneralDateRelated {
  favday: Top | null
  topMonths: Top[] | null
  topWeeks: Top[] | null
  chillWeek: Top | null
  topStreak: number | null
  topDays: Top[] | null
}

export interface GeneralStats {
  totalsecs: number
  top3Projects: Top[]
  top5Lengs: Top[]
}

export type Top = { name: string, secs: number }
