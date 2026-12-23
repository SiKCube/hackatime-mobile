import { LengJSON } from "../type";

const ENGLISH: LengJSON = {
  name: "English",
  key: "en",
  nativeName: "English",
  written: "left-to-right",
  routes: {
    "/": {
      welcome: "Welcome to",
      start: "Start by logging in with your",
      "link-to-hackatime": "Hackatime account",
      login: "Login"
    },
    "/in-app": {
      welcome: "asdas"
    },
    "/in-app/leaderboard": {
      welcome: "asdas"
    },
    "/in-app/streak": {
      welcome: "asdas"
    },
    "/in-app/streak/new-reminder": {
      welcome: "asdas"
    },
    "/in-app/projects": {
      welcome: "asdas"
    },
    "/in-app/settings": {
      welcome: "asdas"
    },
    "/in-app/settings/about": {
      welcome: "asdas"
    },
    "/in-app/settings/hackawarped": {
      welcome: "asdas"
    },
    "/in-app/settings/leng": {
      welcome: "asdas"
    },
    "/in-app/settings/programs": {
      welcome: "asdas"
    },
    "/in-app/settings/theme": {
      welcome: "asdas"
    },
  },
  generals: {
    error: "Error",
    loading: "Loading"
  }
}

export default ENGLISH