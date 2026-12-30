import Alert from "@/components/alert";
import LoadingSkeleton from "@/components/loading-skeleton";
import StyledButton from "@/components/ui/button";
import StyledText from "@/components/ui/text";
import { useI18n } from "@/features/i18n/context/i18n-ctx-provider";
import { useTheme } from "@/features/theme/context/theme-ctx-provider";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList, View } from "react-native";
import ContributorCard from "./contributors-card";
import { ContributorItem } from "./type";

export default function ContributionsList() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  const { themeData } = useTheme()
  const { Traductor } = useI18n()

  const [data, setData] = useState<ContributorItem[]>([])

  const fetch = async () => {
    try {
      setError(null)
      setLoading(true)

      const { data }: { data: ContributorItem[] | null } = await axios.request({
        method: "GET",
        url: "https://api.github.com/repos/sikcube/hackatime-mobile/contributors"
      })

      if (!data) {
        throw Error("Can't get Contributors")
      }

      setData(data)
      setLoading(false)
    } catch (e) {
      setError(`${e}`)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetch()
  }, [])

  return (
    <>
      <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
        <StyledText size={20} weight="bold">
          {Traductor?.t("routes./in-app/settings/about.contributors")}
        </StyledText>
        <StyledButton type="primary" onClick={fetch}>
          <Ionicons
            name="reload"
            color={themeData.on_primary}
          />
        </StyledButton>
      </View>

      {
        loading ?
          <LoadingSkeleton height={85} />
          :
          error ?
            <Alert
              msg={error}
              type="error"
            />
            :
            <FlatList
              scrollEnabled={false}
              data={data}
              ItemSeparatorComponent={<View style={{ height: 20 }} />}
              ListFooterComponent={<View style={{ height: 40 }} />}
              renderItem={(contributior) => <ContributorCard
                key={contributior.index}
                {...contributior.item}
              />}
            />
      }
    </>
  )
}