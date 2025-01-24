'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useState } from 'react'
import qs from 'query-string'

import { SelectDropdown } from '@/components/select'
import { SelectOptionType } from '@/types'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PROGRAM_CATEGORY } from '@/constants'

interface Props {
  creatorItems: SelectOptionType[]
}

const categoryItems = Object.entries(PROGRAM_CATEGORY).map(([key, value]) => ({
  value: key,
  label: value,
}))

const ProgramSearchTerms = ({ creatorItems }: Props) => {
  const searchParams = useSearchParams()
  const router = useRouter()

  const creatorId = searchParams.get('creatorId')
  const category = searchParams.get('category')
  const keyword = searchParams.get('keyword')
  const page = searchParams.get('page')

  const [selectedCreatorId, setSelectedCreatorId] = useState(creatorId)
  const [creatorKey, setCreatorKey] = useState(+new Date()) // Tips: keyを変更することでSelectDropdownの初期値を変更する
  const [selectedCategory, setSelectedCategory] = useState(category)
  const [categoryKey, setCategoryKey] = useState(+new Date() + 100) // Tips: keyを変更することでSelectDropdownの初期値を変更する
  const [selectedKeyword, setSelectedKeyword] = useState(keyword)
  const [selectedPage, setSelectedPage] = useState(page)

  const handleChangeCreator = useCallback((value: string) => {
    setSelectedCreatorId((prev) => {
      if (prev === value) return ''
      return value
    })
  }, [])

  const handleChangeCategory = useCallback((value: string) => {
    setSelectedCategory((prev) => {
      if (prev === value) return ''
      return value
    })
  }, [])

  const handleSearch = () => {
    const query = qs.stringify({
      creatorId: selectedCreatorId,
      category: selectedCategory,
      keyword: selectedKeyword,
      page: selectedPage,
    })

    router.push(`/admin/programs?${query}`)
  }

  const hancleClear = () => {
    setSelectedCreatorId('')
    setCreatorKey((prev) => prev + 1)
    setSelectedCategory('')
    setCategoryKey((prev) => prev + 100)
    setSelectedKeyword('')

    router.push('/admin/programs')
  }

  return (
    <>
      <div className="flex gap-x-4">
        <SelectDropdown
          items={creatorItems}
          placeholder="提供者を選択"
          width={40}
          defaultValue={selectedCreatorId || ''}
          key={creatorKey}
          handleChange={handleChangeCreator}
        />
        <SelectDropdown
          items={categoryItems}
          placeholder="カテゴリを選択"
          width={40}
          defaultValue={selectedCategory || ''}
          key={categoryKey}
          handleChange={handleChangeCategory}
        />
        <div className="flex-1">
          <Input
            value={selectedKeyword || ''}
            onChange={(e) => setSelectedKeyword(e.target.value)}
            placeholder="キーワードを入力"
          />
        </div>
        <Button onClick={handleSearch}>この条件で絞り込み</Button>
        <Button onClick={hancleClear} variant={'ghost'}>
          クリア
        </Button>
      </div>
    </>
  )
}

export default ProgramSearchTerms
