import Alert from "@/components/alert";
import LoadingSpinner from "@/components/loading-spinner";
import axios from "axios";
import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import ContributorCard from "./contributors-card";
import { ContributorItem } from "./type";
import { View } from "react-native";
import StyledText from "@/components/ui/text";

export default function ContributionsList() {
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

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
      <StyledText size={20} weight="bold">
        Contributors
      </StyledText>
      {
        loading ?
          <LoadingSpinner size={20} />
          :
          error ?
            <Alert
              msg={error}
              type="error"
            />
            :
            <FlatList
              data={data}
              ItemSeparatorComponent={<View style={{ height: 20 }} />}
              renderItem={(contributior) => <ContributorCard
                key={contributior.index}
                {...contributior.item}
              />}
            />
      }
    </>
  )
}