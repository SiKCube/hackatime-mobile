import AppInfoCard from "@/features/about/app-info-card";
import ContributionsList from "@/features/about/contributions/contributors-list";
import RepoInfoCard from "@/features/about/repo-info-card";
import { View } from "react-native";

export default function About() {
  return (
    <View style={{ margin: 20, gap: 20 }}>
      <AppInfoCard />
      <RepoInfoCard />
      <ContributionsList />
    </View>
  )
}