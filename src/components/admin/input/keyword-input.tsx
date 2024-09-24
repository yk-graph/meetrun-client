'use client'

import { useCallback, useMemo } from 'react'

import { Input } from '@/components/ui/input'
import useGymSearch from '@/stores/admin/use-gym-search'

interface KeywordInputProps {
  searchType: 'gym' | 'program' | 'user'
}

export const KeywordInput = ({ searchType }: KeywordInputProps) => {
  const gymSearch = useGymSearch()

  const handleChangeValue = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (searchType === 'gym') {
        gymSearch.setKeyword(e.target.value)
      }
    },
    [gymSearch, searchType]
  )

  const handleInputValue = useMemo(() => {
    if (searchType === 'gym') {
      return gymSearch.keyword
    }
  }, [gymSearch.keyword, searchType])

  return <Input type="text" placeholder="キーワードを入力" onChange={handleChangeValue} value={handleInputValue} />
}
