'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { generateUserIndexQuery } from '@/utils'

const UserSearchTerms = () => {
  const searchParams = useSearchParams()
  const router = useRouter()

  const keyword = searchParams.get('keyword')
  const page = searchParams.get('page')

  const [selectedKeyword, setSelectedKeyword] = useState(keyword)
  const [selectedPage, setSelectedPage] = useState(page)
  const [order, setOrder] = useState<'desc' | 'asc'>()

  const handleSearch = () => {
    const query = generateUserIndexQuery({
      keyword: selectedKeyword || undefined,
      page: selectedPage || undefined,
      order: order || undefined,
    })

    router.push(`/admin/users?${query}`)
  }

  const hancleReset = () => {
    setSelectedKeyword('')
    setSelectedPage('')
    router.push('/admin/users')
  }

  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex items-center gap-x-4">
        <div className="flex-1">
          <Input
            value={selectedKeyword || ''}
            onChange={(e) => setSelectedKeyword(e.target.value)}
            placeholder="ユーザー名,アドレス,電話番号,会社名 が部分一致検索されます"
          />
        </div>
        <Button onClick={handleSearch}>この条件で絞り込み</Button>
        <Button onClick={hancleReset} variant={'ghost'}>
          リセット
        </Button>
      </div>
    </div>
  )
}

export default UserSearchTerms
