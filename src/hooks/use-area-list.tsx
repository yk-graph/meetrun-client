import * as React from 'react'

import { CityCodeType, PrefectureCodeType } from '@/types'

import CityData from '../../data/city.json'
import PrefectureData from '../../data/prefecture.json'

export function useAreaList() {
  const [selectedPrefecture, setPrefecture] = React.useState<string | undefined>()

  const displayPrefectureList = React.useMemo(() => {
    return PrefectureData.map((prefecture: PrefectureCodeType) => ({
      label: prefecture.name,
      value: prefecture.code,
    }))
  }, [])

  const displayCityList = React.useMemo(() => {
    if (!selectedPrefecture) return []

    return CityData.filter((city: CityCodeType) => city.prefectureCode === selectedPrefecture).map((item) => ({
      label: item.name,
      value: item.code,
    }))
  }, [selectedPrefecture])

  return {
    selectedPrefecture,
    setPrefecture,
    displayPrefectureList,
    displayCityList,
  }
}
