import { LengJSON } from "./type";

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
      indexHeader: {
        keepTrack: "Keep Track Of",
        your: "Your",
        codingTime: "Coding Time"
      },
      periods: {
        allTime: "All time",
        thisYear: "This year",
        today: "Today",
        yesterday: "Yesterday",
        thisWeek: "This week",
        thisMonth: "This month", 
        last30days: "Last 30 days",
        last12months: "Last 12 months"
      },
      topCards: {
        totalTime: "Total time",
        topLeng: "Top language",
        topProject: "Top Project"
      },
      projectDurations: "Project Durations",
      topLanguages: "Languages",
      projectTimeline: "Project Timeline",
      rhythm: {
        title: "Coding Rhythm",
        hour: "Hour"
      },
      codingTimeToday: {
        title: "Coding Time Today",
        desc: "Compared with your last eight days",
        responses: {
          below: "%{score}% below usual daily total",
          perfect: "PERFECT!",
          timeToCode: "TIME TO CODE! You have not coded today",
          above: "+%{score}% above usual daily total"
        },
        total: "Today %{time}",
        usual: "Usual %{time}"
      },
      avarageCoding: {
        title: "Average Coding Time Per Day",
        across: "Across %{period}",
        perDayAcross: "per day across %{days} days",
        total: "Total %{time}"
      },
      iavshuman: {
        title: "AI vs Human Coding",
        funnyFrase: "Better by hand?",
        iacoding: "AI coding",
        humanCoding: "Human coding",
      },
      developmentActivity: {
        title: "Development Activity",
        currentYear: "Current year"
      },
    },
    "/in-app/leaderboard": {
      title: "Leaderboard",
      search: "Search",
      daily: "Daily",
      weekly: "Weekly",
      updated: {
        justNow: "Updated just now",
        minAgo: "Updated %{time} minutes ago",
        hourAgo: "Updated %{time} hours ago"
      },
      notAvailable: "No data available"
    },
    "/in-app/streak": {
      welcome: "asdas"
    },
    "/in-app/streak/new-reminder": {
      welcome: "asdas"
    },
    "/in-app/projects": {
      title: "Projects",
      resume: "You've spent %{time} coding across active projects",
      projectCard: {
        lastHeartBeat: "Last heartbeat: %{time} ago",
      },
    },
    "/in-app/settings": {
      title: "Your Settings",
      logout: {
        btn: "Log out",
        loading: "Logging out..."
      },
      theme: {
        title: "Theme (%{theme})",
        desc: "One of the sames themes of the original hackatime.",
      },
      language: {
        title: "Language",
        desc: "Bored of English? Here you can change it."
      },
      hackawarpedDesc: "What you did this year?",
      about: {
        title: "About",
        desc: "What the hell is Hackatime Mobile?"
      }
    },
    "/in-app/settings/about": {
      title: "About",
      contributors: "Contributors",
      repoOptions: {
        repo: {
          title: "Repository",
          desc: "Check our repo!"
        },
        star: {
          title: "Give us a star",
          desc: "A way to show that the proyect is cool, and us just a click"
        }
      }
    },
    "/in-app/settings/hackawarped": {
      selectDay: {
        title: "Select a year"
      },
      waiting: {
        title: "Getting your data..."
      },
      welcome: {
        frase: "A year goes on, let's see it",
        tabBorders: "Tab the borders to go back and forward."
      },
      totalTime: {
        title: "Total time",
        seconds: "%{total} seconds",
        daysWithOutStop: "Days straight without stop!",
        ofTheYear: "Of the year"
      },
      topProyects: {
        title: "Top projects",
        totalSpend: "%{total} spend in this projects",
        morethatTop2: "%{secs} more that the top 2",
        ofYourTotalTime: "Of your total time was spend on your tops"
      },
      topLengs: {
        title: "Top 5 languages",
        totalSpend: "%{total} spend in this languages",
        moreThatTop2: "%{secs} more that the top 2"
      },
      bestStreak: {
        title: "Your best streak",
        days: "Days",
        comment: {
          good: "Good number!",
          goodStart: "You always start with something"
        }
      },
      topDays: {
        title: "Best Days",
        totalOf: "An total of %{total}"
      },
      topWeeks: {
        title: "Best Weeks and chillest",
        chillestWeek: "Chillest week"
      },
      topMonths: {
        title: "Month tier list",
        ofYourTotal: "Of your total time was spend on your top months",
        moreThatTop2: "%{secs} more that the top 2"
      },
      resume: {
        topProjects: "Top Projects",
        topLanguages: "Top Languages",
        bests: {
          title: "Best",
          bestWeek: "Best week",
          bestDay: "Best day",
          bestMonth: "Best month"
        },
        totalTime: "Total time"
      }
    },
    "/in-app/settings/leng": {
      title: "Language",
    },
    "/in-app/settings/programs": {
      welcome: "asdas"
    },
    "/in-app/settings/theme": {
      title: "Pick a theme",
      selected: "Selected"
    },
  },
  generals: {
    error: "Error",
    loading: "Loading"
  },
  navbar: {
    home: "Home",
    projects: "Projects",
    leaderboard: "Leaderboard",
    goal: "Goals",
    settings: "Settings"
  } 
}

export default ENGLISH