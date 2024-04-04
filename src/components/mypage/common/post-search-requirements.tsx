'use client'

import { X } from 'lucide-react'

import { SearchRequirementForm } from '@/components/mypage'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { usePostModal } from '@/stores'

const dateSearchItems = [
  { value: 'today', label: '本日' },
  { value: 'tomorrow', label: '明日' },
  { value: 'week', label: '1週間以内' },
  { value: 'month', label: '1ヶ月以内' },
  { value: 'all', label: 'すべて' },
]

const statusSearchItems = [
  { value: 'OPEN', label: '募集中の投稿' },
  { value: 'DONE', label: '開催済みの投稿' },
  { value: 'CANCEL', label: 'キャンセルした投稿' },
  { value: 'ALL', label: 'すべて' },
]

const displayDateTerm = (dateTerm: string) => {
  const item = dateSearchItems.find((item) => item.value === dateTerm)
  return item ? (
    <Badge>
      {item.label}
      <X height={16} width={16} className="ml-2 cursor-pointer" />
    </Badge>
  ) : null
}

const displayStatusTerm = (statusTerm: string) => {
  const item = statusSearchItems.find((item) => item.value === statusTerm)
  return item ? (
    <Badge>
      {item.label}
      <X height={16} width={16} className="ml-2 cursor-pointer" />
    </Badge>
  ) : null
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
        {displayDateTerm(postModal.dateTerm)}
        {displayStatusTerm(postModal.statusTerm)}
      </div>
    </div>
  )
}

export default PostSearchRequirements
