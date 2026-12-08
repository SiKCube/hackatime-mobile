import { useAuthCtx } from "@/features/auth-ctx/auth-ctx-provider";
import { getStats } from "@/features/stats/get-stats";
import { useEffect, useState } from "react";
import { GeneralStats } from "../types";

export default function useTopStats(year: number,
  userUsername: string | null,
  userApikey: string | null): GeneralStats | null {
  const [generalStats, setGeneralStats] = useState<GeneralStats | null>(null)

  useEffect(() => {
    const fetch = async (currentYear: number, username: string, apikey: string) => {
      const start = new Date(currentYear, 0, 1, 0)
      const end = new Date(currentYear + 1, 0, 1, 0)

      const res = await getStats(username, apikey, {
        start_date: start.toISOString(),
        end_date: end.toISOString(),
        features: ["languages", "projects"],
        filter_by_category: [],
        filter_by_project: [],
      })

      if (res.data.projects && res.data.languages) {
        const top3Projects = res.data.projects.slice(0, 3).map((prj) => {
          return { name: prj.name, secs: prj.total_seconds }
        })

        const top5Leng = res.data.languages.slice(0, 5).map((leng) => {
          return { name: leng.name, secs: leng.total_seconds }
        })

        setGeneralStats({
          totalsecs: res.data.total_seconds,
          top3Projects: top3Projects,
          top5Lengs: top5Leng 
        })
      }
    }

    if (userUsername && userApikey) fetch(year, userUsername, userApikey)
  }, [year])

  return generalStats 
}
