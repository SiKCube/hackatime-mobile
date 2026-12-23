import { LengJSON } from "../type";

const SPANISH: LengJSON = {
  name: "Spanish",
  key: "es",
  nativeName: "Español",
  written: "left-to-right",
  routes: {
    "/": {
      welcome: "Bienvenido a",
      start: "Empieza iniciando sesion con tu",
      "link-to-hackatime": "cuenta de Hackatime",
      login: "Iniciar sesion"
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
    loading: "Cargando"
  }
}

export default SPANISH