'use client'

import { useRouter } from 'next/navigation'
import qs from 'query-string'

import { useEventSearch } from '@/stores'
import { Button } from '@/components/ui/button'

export const EventSearchButton = () => {
  const router = useRouter()
  const { date, prefectureCode, cityCode, category } = useEventSearch()

  const handleClickSearch = () => {
    const query = qs.stringify({
      date: date
        ? `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(
            2,
            '0'
          )}`
        : undefined,
      prefectureCode,
      cityCode,
      category,
    })

    router.push(`/events?${query}`)
  }

  return (
    <Button size={'sm'} variant={'transparent'} onClick={handleClickSearch} className="w-24">
      検索
    </Button>
  )
}
