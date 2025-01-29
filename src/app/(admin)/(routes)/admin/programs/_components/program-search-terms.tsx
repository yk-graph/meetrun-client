'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useState } from 'react'

import { SelectDropdown } from '@/components/input'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useSelectList } from '@/hooks'
import { SelectOptionType } from '@/types'
import { generateProgramIndexQuery } from '@/utils'
import { Category } from '@prisma/client'

interface Props {
  creatorItems: SelectOptionType[]
}

const ProgramSearchTerms = ({ creatorItems }: Props) => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { displayCategoryList: categoryItems } = useSelectList()

  const creatorId = searchParams.get('creatorId')
  const category = searchParams.get('category') as Category | undefined
  const keyword = searchParams.get('keyword')
  const page = searchParams.get('page')

  const [selectedCreatorId, setSelectedCreatorId] = useState(creatorId)
  const [creatorKey, setCreatorKey] = useState(+new Date())
  const [selectedCategory, setSelectedCategory] = useState<Category | undefined>(category)
  const [categoryKey, setCategoryKey] = useState(+new Date() + 10)
  const [selectedKeyword, setSelectedKeyword] = useState(keyword)
  const [selectedPage, setSelectedPage] = useState(page)
  const [order, setOrder] = useState<'desc' | 'asc'>()

  const handleChangeCreator = useCallback((value: string) => {
    setSelectedCreatorId((prev) => {
      if (prev === value) return ''
      return value
    })
  }, [])

  const handleChangeCategory = useCallback((value: string) => {
    const categoryValue = value as Category
    setSelectedCategory((prev) => {
      if (prev === categoryValue) return undefined
      return categoryValue
    })
  }, [])

  const handleSearch = () => {
    const query = generateProgramIndexQuery({
      creatorId: selectedCreatorId || undefined,
      category: selectedCategory || undefined,
      keyword: selectedKeyword || undefined,
      page: selectedPage || undefined,
      order: order || undefined,
    })

    router.push(`/admin/programs?${query}`)
  }

  const hancleReset = () => {
    setSelectedCreatorId('')
    setCreatorKey(+new Date())
    setSelectedCategory(undefined)
    setCategoryKey(+new Date() + 10)
    setSelectedKeyword('')
    setSelectedPage('')
    router.push('/admin/programs')
  }

  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex gap-x-4">
        <SelectDropdown
          items={creatorItems}
          placeholder="ジム運営者"
          width={40}
          defaultValue={selectedCreatorId || ''}
          handleChange={handleChangeCreator}
        />
        <SelectDropdown
          items={categoryItems}
          placeholder="カテゴリー"
          width={40}
          defaultValue={selectedCategory || undefined}
          handleChange={handleChangeCategory}
        />
        <div className="flex-1">
          <Input
            value={selectedKeyword || ''}
            onChange={(e) => setSelectedKeyword(e.target.value)}
            placeholder="キーワードを入力"
          />
        </div>
      </div>

      <div className="flex justify-center gap-x-4">
        <Button onClick={handleSearch}>この条件で絞り込み</Button>
        <Button onClick={hancleReset} variant={'ghost'}>
          リセット
        </Button>
      </div>
    </div>
  )
}

export default ProgramSearchTerms
