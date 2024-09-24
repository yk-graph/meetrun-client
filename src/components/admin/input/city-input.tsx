'use client'

import { useMemo } from 'react'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import useGymSearch from '@/stores/admin/use-gym-search'

interface PrefectureInputProps {
  searchType: 'gym' | 'program' | 'user'
}

export const CityInput = ({ searchType }: PrefectureInputProps) => {
  const gymSearch = useGymSearch()

  const handleChangeValue = (cityId: string) => {
    if (searchType === 'gym') {
      // 選択された都道府県IDをセット
      gymSearch.setCityId(cityId)
    }
  }

  const cityKey = useMemo(() => {
    if (searchType === 'gym') {
      return gymSearch.cityKey
    }
  }, [gymSearch.cityKey, searchType])

  const defaultPrefectureId = useMemo(() => {
    if (searchType === 'gym') {
      return gymSearch.prefectureId
    }
  }, [gymSearch.prefectureId, searchType])

  const anableSelectCities = useMemo(() => {
    if (searchType === 'gym') {
      return gymSearch.anableSelectCities
    }
  }, [gymSearch.anableSelectCities, searchType])

  return (
    <Select key={cityKey} onValueChange={handleChangeValue} defaultValue={defaultPrefectureId}>
      <SelectTrigger>
        <SelectValue placeholder="市区町村を選択する" />
      </SelectTrigger>
      <SelectContent>
        {anableSelectCities?.map((city) => (
          <SelectItem key={city.id} value={city.id.toString()}>
            {city.value}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
