import { LengJSON } from "./type";

const SPANISH: LengJSON = {
  name: "Spanish",
  key: "es",
  nativeName: "Español",
  written: "left-to-right",
  routes: {
    "/": {
      welcome: "Bienvenido a",
      start: "Empieza por iniciar sesión con tu",
      "link-to-hackatime": "Cuenta de Hackatime",
      login: "Iniciar sesión"
    },
    "/in-app": {
      indexHeader: {
        keepTrack: "Controla",
        your: "Tu",
        codingTime: "Tiempo Programando"
      },
      periods: {
        allTime: "Todo el tiempo",
        thisYear: "Este año",
        today: "Hoy",
        yesterday: "Ayer",
        thisWeek: "Esta semana",
        thisMonth: "Este mes",
        last30days: "Ultimos 30 dias",
        last12months: "Ultimos 12 meses"
      },
      topCards: {
        totalTime: "Tiempo total",
        topLeng: "Mejor lenguaje",
        topProject: "Mejor proyecto"
      },
      projectDurations: "Duración de projectos",
      topLanguages: "Lenguajes",
      projectTimeline: "Linea de tiempo",
      rhythm: {
        title: "Ritmo the programación",
        hour: "Hora"
      },
      codingTimeToday: {
        title: "Tiempo programando hoy",
        desc: "Comparado con tus ultimos ocho dias",
        responses: {
          below: "%{score}% debajo del diario usual",
          perfect: "PERFECTO!",
          timeToCode: "A PROGRAMAR! No has programado hoy",
          above: "+%{score}% arriba del diaro usual"
        },
        total: "Hoy %{time}",
        usual: "Usual %{time}"
      },
      avarageCoding: {
        title: "Promedio de tiempo de programar por dia",
        across: "Atraves de %{period}",
        perDayAcross: "por dia atraves de %{days} dias",
        total: "Total %{time}"
      },
      iavshuman: {
        title: "IA vs Programacion humana",
        funnyFrase: "Mejor a mano?",
        iacoding: "Programacion con IA ",
        humanCoding: "Programacion humana",
      },
      developmentActivity: {
        title: "Actividad de desarrollo",
        currentYear: "Año actual"
      },
    },
    "/in-app/leaderboard": {
      title: "Tablero",
      search: "Busqueda",
      daily: "Diario",
      weekly: "Semanal",
      updated: {
        justNow: "Actualizado justo ahora",
        minAgo: "Actualizado hace %{time} minutos",
        hourAgo: "Updated hace %{time} horas"
      },
      notAvailable: "Datos no disponibles"
    },
    "/in-app/streak": {
      welcome: "asdas"
    },
    "/in-app/streak/new-reminder": {
      welcome: "asdas"
    },
    "/in-app/projects": {
      title: "Proyectos",
      resume: "Estuviste %{time} programando entre tus proyectos activos",
      projectCard: {
        lastHeartBeat: "Ultimo heartbeat: hace %{time}",
      },
    },
    "/in-app/settings": {
      title: "Tus Ajustes",
      logout: {
        btn: "Cerrar sesion",
        loading: "Cerrando sesion..."
      },
      theme: {
        title: "Tema (%{theme})",
        desc: "Uno de los mismos del Hackatime original.",
      },
      language: {
        title: "Lenguaje",
        desc: "Aburrido del Español? Aqui puedes cambiarlo."
      },
      hackawarpedDesc: "Que hiciste este año?",
      about: {
        title: "Nosotros",
        desc: "Que pedo con Hackatime Mobile?"
      }
    },
    "/in-app/settings/about": {
      title: "Nosotros",
      contributors: "Contribuidores",
      repoOptions: {
        repo: {
          title: "Repositorio",
          desc: "Checa nuesto repo!"
        },
        star: {
          title: "Danos una estrella",
          desc: "Una forma de mostrar apoyo, y solo es un click"
        }
      }
    },
    "/in-app/settings/hackawarped": {
      welcome: "asdas"
    },
    "/in-app/settings/leng": {
      title: "Lenguaje",
    },
    "/in-app/settings/programs": {
      welcome: "asdas"
    },
    "/in-app/settings/theme": {
      title: "Escoje un tema",
      selected: "Actual"
    },
  },
  generals: {
    error: "Error",
    loading: "Cargando"
  },
  navbar: {
    home: "Inicio",
    projects: "Proyectos",
    leaderboard: "Tablero",
    goal: "Objetivos",
    settings: "Ajustes"
  } 
}

export default SPANISH