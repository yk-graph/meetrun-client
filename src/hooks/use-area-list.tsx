import * as React from 'react'

import CityData from '@/data/city.json'
import PrefectureData from '@/data/prefecture.json'
import { SelectOptionType } from '@/types'

export function useAreaList() {
  const [selectedPrefecture, setPrefecture] = React.useState<string | undefined>()

  const displayPrefectureList: SelectOptionType[] = React.useMemo(() => {
    return PrefectureData.map((prefecture) => ({
      label: prefecture.name,
      value: prefecture.code.toString(),
    }))
  }, [])

  const displayCityList: SelectOptionType[] = React.useMemo(() => {
    if (!selectedPrefecture) return []

    return CityData.filter((city) => city.prefectureCode.toString() === selectedPrefecture).map((item) => ({
      label: item.name,
      value: item.code.toString(),
    }))
  }, [selectedPrefecture])

  return {
    selectedPrefecture,
    setPrefecture,
    displayPrefectureList,
    displayCityList,
  }
}
