'use client'

import { useCallback, useMemo } from 'react'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PREFECTURE } from '@/constants'
import useGymSearch from '@/stores/admin/use-gym-search'

interface PrefectureInputProps {
  searchType: 'gym' | 'program' | 'user'
}

export const PrefectureInput = ({ searchType }: PrefectureInputProps) => {
  const gymSearch = useGymSearch()

  const handleChangeValue = useCallback(
    (prefectureId: string) => {
      if (searchType === 'gym') {
        // 選択された都道府県IDをセット
        gymSearch.setPrefectureId(prefectureId)
      }
    },
    [gymSearch, searchType]
  )

  const prefKey = useMemo(() => {
    if (searchType === 'gym') {
      return gymSearch.prefKey
    }
  }, [gymSearch.prefKey, searchType])

  const defaultPrefectureId = useMemo(() => {
    if (searchType === 'gym') {
      return gymSearch.prefectureId
    }
  }, [gymSearch.prefectureId, searchType])

  return (
    <Select key={prefKey} onValueChange={handleChangeValue} defaultValue={defaultPrefectureId}>
      <SelectTrigger>
        <SelectValue placeholder="都道府県を選択する" />
      </SelectTrigger>
      <SelectContent>
        {PREFECTURE.map((prefecture) => (
          <SelectItem key={prefecture.id} value={prefecture.id.toString()}>
            {prefecture.value}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
