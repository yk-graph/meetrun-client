'use client'

import { X } from 'lucide-react'

import { SearchRequirementForm } from '@/components/mypage'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useMypagePost, usePostModal } from '@/stores'

const dateSearchItems = [
  { value: 'today', label: '本日' },
  { value: 'tomorrow', label: '明日' },
  { value: 'week', label: '1週間以内' },
  { value: 'month', label: '1ヶ月以内' },
  { value: 'afterNow', label: '本日以降' },
]
// [Tips] オブジェクトのvalueから型を定義するTypescriptの記述方法
export type DateSearchItem = (typeof dateSearchItems)[number]['value'] | 'all'

const statusSearchItems = [
  { value: 'OPEN', label: '募集中の投稿' },
  { value: 'DONE', label: '開催済みの投稿' },
  { value: 'CANCEL', label: 'キャンセルした投稿' },
]
// [Tips] オブジェクトのvalueから型を定義するTypescriptの記述方法
export type StatusSearchItem = (typeof statusSearchItems)[number]['value'] | 'ALL'

const DisplayDateTerm = () => {
  const { filterPost, selectedDateTerm, selectedStatusTerm, setSelectedDateTerm } = useMypagePost()

  const item = dateSearchItems.find((item) => item.value === selectedDateTerm)

  const handleDeleteDateTerm = () => {
    filterPost({
      dateSearchTerm: 'all',
      statusSearchTerm: selectedStatusTerm,
    })
    setSelectedDateTerm('all')
  }

  if (selectedStatusTerm === 'all' || !item) {
    return null
  }

  if (item) {
    return (
      <Badge>
        {item.label}
        <X height={16} width={16} className="ml-2 cursor-pointer" onClick={handleDeleteDateTerm} />
      </Badge>
    )
  }
}

const DisplayStatusTerm = () => {
  const { filterPost, selectedDateTerm, selectedStatusTerm, setSelectedStatusTerm } = useMypagePost()

  const item = statusSearchItems.find((item) => item.value === selectedStatusTerm)

  const handleDeleteStatusTerm = () => {
    filterPost({
      dateSearchTerm: selectedDateTerm,
      statusSearchTerm: 'ALL',
    })
    setSelectedStatusTerm('ALL')
  }

  if (selectedStatusTerm === 'ALL' || !item) {
    return null
  }

  if (item) {
    return (
      <Badge>
        {item.label}
        <X height={16} width={16} className="ml-2 cursor-pointer" onClick={handleDeleteStatusTerm} />
      </Badge>
    )
  }
}

const PostSearchRequirements = () => {
  const postModal = usePostModal()

  const handleClickSearchRequirements = () => {
    postModal.onOpen()
    postModal.setContent(
      <SearchRequirementForm dateSearchItems={dateSearchItems} statusSearchItems={statusSearchItems} />
    )
  }

  return (
    <div className="flex flex-wrap gap-4 items-center">
      <Button variant="outline" size="sm" onClick={handleClickSearchRequirements}>
        検索条件を選択
      </Button>
      {/* Badge */}
      <div className="flex flex-wrap gap-2 h-6">
        <DisplayDateTerm />
        <DisplayStatusTerm />
      </div>
    </div>
  )
}

export default PostSearchRequirements
