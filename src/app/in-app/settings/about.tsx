import AppInfoCard from "@/features/about/app-info-card";
import ContributionsList from "@/features/about/contributions/contributors-list";
import RepoInfoCards from "@/features/about/repo-info-cards";
import { ScrollView, View } from "react-native";

export default function About() {
  return (
    <ScrollView contentContainerStyle={{ margin: 20, gap: 20 }}>
      <AppInfoCard />
      <RepoInfoCards />
      <ContributionsList />
    </ScrollView>
  )
}