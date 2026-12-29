import type { Href, HrefInputParams } from "expo-router";

export type LengJSON = {
  name: string,
  nativeName: string,
  key: string
  written: "left-to-right" | "right-to-left",
  routes: Record<Exclude<Href, ".." | "/_sitemap">, Record<string, string | number | Record>>
  generals: {
    loading: string,
    error: string,
  },
  navbar: {
    home: string,
    projects: string,
    leaderboard: string,
    goal: string,
    settings: string
  }
}
