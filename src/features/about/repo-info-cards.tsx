import * as Linking from "expo-linking";
import SettingCard from "../settings/setting-card";
import { SettingOption } from "../settings/types";
import { useTheme } from "../theme/context/theme-ctx-provider";

export default function RepoInfoCards() {
  const REPO_OPTIONS: SettingOption[] = [
    {
      title: "Repository",
      desc: "Check our repo!",
      icon: "code-slash",
      onclick: () => Linking.openURL("https://github.com/SiKCube/hackatime-mobile")
    },
    {
      title: "Give us a star",
      desc: "A way to show that the proyect is cool, and is just a click.",
      icon: "star",
      onclick: () => Linking.openURL("https://github.com/SiKCube/hackatime-mobile")
    }
  ]

  return (
    <>
      {
        REPO_OPTIONS.map((opt, i) => <SettingCard
          key={i}
          title={opt.title}
          icon={opt.icon}
          desc={opt.desc}
          onclick={opt.onclick}
        >{opt.children}</SettingCard>)
      }
    </>
  )
}