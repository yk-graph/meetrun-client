'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useState } from 'react'

import { SelectCheckbox, SelectDropdown } from '@/components/input'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useSelectList } from '@/hooks'
import { SelectOptionType } from '@/types'
import { generateProgramIndexQuery } from '@/utils'

interface Props {
  creatorItems: SelectOptionType[]
}

const ProgramSearchTerms = ({ creatorItems }: Props) => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { displayCategoryList } = useSelectList()

  const creatorId = searchParams.get('creatorId')
  const categories = searchParams.getAll('categories')
  const keyword = searchParams.get('keyword')
  const page = searchParams.get('page')

  const [selectedCreatorId, setSelectedCreatorId] = useState(creatorId)
  const [creatorKey, setCreatorKey] = useState(+new Date())
  const [selectedCategories, setSelectedCategories] = useState(categories)
  const [selectedKeyword, setSelectedKeyword] = useState(keyword)
  const [selectedPage, setSelectedPage] = useState(page)
  const [order, setOrder] = useState<'desc' | 'asc'>()

  const handleChangeCreator = useCallback((value: string) => {
    setSelectedCreatorId((prev) => {
      if (prev === value) return ''
      return value
    })
  }, [])

  const hanedlChangeCategory = useCallback((value: string) => {
    setSelectedCategories((prev) => {
      if (prev.includes(value)) {
        return prev.filter((category) => category !== value)
      }

      return [...prev, value]
    })
  }, [])

  const handleSearch = () => {
    const query = generateProgramIndexQuery({
      creatorId: selectedCreatorId || undefined,
      categories: selectedCategories || undefined,
      keyword: selectedKeyword || undefined,
      page: selectedPage || undefined,
      order: order || undefined,
    })

    router.push(`/admin/programs?${query}`)
  }

  const hancleReset = () => {
    setSelectedCreatorId('')
    setCreatorKey(+new Date())
    setSelectedCategories([])
    setSelectedKeyword('')
    setSelectedPage('')
    router.push('/admin/programs')
  }

  return (
    <div className="flex flex-col gap-y-4">
      <div className="flex gap-x-4">
        <SelectDropdown
          key={creatorKey}
          items={creatorItems}
          placeholder="ジム運営者"
          width={40}
          defaultValue={selectedCreatorId || ''}
          handleChange={handleChangeCreator}
        />
        <div className="flex-1 mt-2">
          <SelectCheckbox
            items={displayCategoryList}
            selectedValue={selectedCategories || []}
            defaultValue={selectedCategories || []}
            minmax={160}
            handleChange={hanedlChangeCategory}
          />
        </div>
      </div>

      <div className="flex items-center gap-x-4">
        <div className="flex-1">
          <Input
            value={selectedKeyword || ''}
            onChange={(e) => setSelectedKeyword(e.target.value)}
            placeholder="キーワードを入力"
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

export default ProgramSearchTerms
