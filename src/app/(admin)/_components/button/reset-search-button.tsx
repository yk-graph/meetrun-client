'use client'

import { Button } from '@/components/ui/button'
import useGymSearch from '@/stores/admin/use-gym-search'

interface ResetSearchButtonProps {
  searchType: 'gym' | 'program' | 'user'
}

export const ResetSearchButton = ({ searchType }: ResetSearchButtonProps) => {
  const gymSearch = useGymSearch()

  const handleClickReset = () => {
    if (searchType === 'gym') {
      // 選択された都道府県IDをセット
      gymSearch.reset()
    }
  }

  return (
    <Button onClick={handleClickReset} variant={'ghost'}>
      リセット
    </Button>
  )
}
