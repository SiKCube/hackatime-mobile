import * as Linking from "expo-linking";
import { useI18n } from "../i18n/context/i18n-ctx-provider";
import SettingCard from "../settings/setting-card";
import { SettingOption } from "../settings/types";

export default function RepoInfoCards() {
  const { Traductor } = useI18n()

  const REPO_OPTIONS: SettingOption[] = [
    {
      title: Traductor!.t("routes./in-app/settings/about.repoOptions.repo.title"),
      desc: Traductor!.t("routes./in-app/settings/about.repoOptions.repo.desc"),
      icon: "code-slash",
      onclick: () => Linking.openURL("https://github.com/SiKCube/hackatime-mobile")
    },
    {
      title: Traductor!.t("routes./in-app/settings/about.repoOptions.star.title"),
      desc: Traductor!.t("routes./in-app/settings/about.repoOptions.star.desc"),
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