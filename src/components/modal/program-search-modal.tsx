'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useState } from 'react'

import { ModalBaseContainer, ModalContentContainer } from '@/components/container'
import { SelectCheckbox, SelectDropdown } from '@/components/input'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useFetcher, useSelectList } from '@/hooks'
import { useProgramSearchModal } from '@/stores'
import { generateProgramIndexQuery } from '@/utils'

const Buttons = ({ handleSearch, handleReset }: { handleSearch: () => void; handleReset: () => void }) => {
  return (
    <div className="flex justify-between gap-x-4 w-full">
      <Button size={'sm'} variant={'ghost'} className="w-full" onClick={handleReset}>
        リセット
      </Button>
      <Button size={'sm'} className="w-full" onClick={handleSearch}>
        絞り込む
      </Button>
    </div>
  )
}

export const ProgramSearchModal = () => {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { isOpen, onClose } = useProgramSearchModal()
  const { fetchCreatorItems } = useFetcher()
  const { displayCategoryList } = useSelectList()

  // queryParams
  const creatorId = searchParams.get('creatorId')
  const categories = searchParams.getAll('categories')
  const keyword = searchParams.get('keyword')

  // state
  const [selectedCreatorId, setSelectedCreatorId] = useState(creatorId)
  const [creatorKey, setCreatorKey] = useState(+new Date())
  const [selectedCategories, setSelectedCategories] = useState(categories)
  const [selectedKeyword, setSelectedKeyword] = useState(keyword)

  // fetch
  const { creatorItems } = fetchCreatorItems()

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
    })

    router.push(`/programs?${query}`)
    onClose()
  }

  const handleReset = () => {
    setSelectedCreatorId('')
    setCreatorKey(+new Date())
    setSelectedCategories([])
    setSelectedKeyword('')
  }

  return (
    <ModalBaseContainer isOpen={isOpen} onClose={onClose}>
      <ModalContentContainer
        title="プログラムを絞り込む"
        footerContents={<Buttons handleSearch={handleSearch} handleReset={handleReset} />}
      >
        <div className="flex flex-col gap-y-8">
          {/* 提供者セレクトボックス */}
          <div className="flex items-center gap-x-2">
            <Label className="w-24">提供者</Label>
            <div className="flex-1">
              <SelectDropdown
                key={creatorKey}
                items={creatorItems}
                placeholder="プログラム提供者"
                width={'full'}
                defaultValue={selectedCreatorId || ''}
                handleChange={handleChangeCreator}
              />
            </div>
          </div>
          {/* カテゴリーチェックボックス */}
          <div className="flex items-start gap-x-2">
            <Label className="w-24">カテゴリー</Label>
            <div className="flex-1 -mt-1">
              <SelectCheckbox
                items={displayCategoryList}
                selectedValue={selectedCategories || []}
                defaultValue={selectedCategories || []}
                minmax={120}
                handleChange={hanedlChangeCategory}
              />
            </div>
          </div>
          {/* キーワード */}
          <div className="flex items-center gap-x-2">
            <Label className="w-24">キーワード</Label>
            <div className="flex-1">
              <Input
                value={selectedKeyword || ''}
                onChange={(e) => setSelectedKeyword(e.target.value)}
                placeholder="キーワードを入力"
                defaultValue={selectedKeyword || ''}
              />
            </div>
          </div>
        </div>
      </ModalContentContainer>
    </ModalBaseContainer>
  )
}
