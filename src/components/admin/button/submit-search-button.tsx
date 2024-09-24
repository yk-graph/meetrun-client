'use client'

import { useRouter } from 'next/navigation'

import { Button } from '@/components/ui/button'
import useGymSearch from '@/stores/admin/use-gym-search'

interface SubmitSearchButtonProps {
  searchType: 'gym' | 'program' | 'user'
}

export const SubmitSearchButton = ({ searchType }: SubmitSearchButtonProps) => {
  const router = useRouter()
  const gymSearch = useGymSearch()

  const handleClickSearch = async () => {
    if (searchType === 'gym') {
      const queryParams = new URLSearchParams()

      // [Tips] URLSearchParamsを使って並列型のクエリパラメータを設定する方法
      gymSearch.prefectureId && queryParams.append('prefecture', gymSearch.prefectureId)
      gymSearch.cityId && queryParams.append('city', gymSearch.cityId)
      gymSearch.keyword && queryParams.append('keyword', gymSearch.keyword)

      const queryString = queryParams.toString()

      // 検索条件をクエリパラメータにしてURLを変更する　→　ページが再読み込みされて検索結果が表示される
      router.push(`/admin/gyms?${queryString}`, { scroll: false })
    }
  }

  return <Button onClick={handleClickSearch}>検索</Button>
}
