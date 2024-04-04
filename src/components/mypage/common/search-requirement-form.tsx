'use client'

import { FormWrapper, RadioGroupRow } from '@/components/mypage'
import { Button } from '@/components/ui/button'
import { usePostModal } from '@/stores'
import { useState } from 'react'

interface SearchRequirementFormProps {
  dateSearchItems: {
    value: string
    label: string
  }[]
  statusSearchItems: {
    value: string
    label: string
  }[]
}

const SearchRequirementForm = ({ dateSearchItems, statusSearchItems }: SearchRequirementFormProps) => {
  const postModal = usePostModal()

  const [dateTerm, setDateTerm] = useState<string>(postModal.dateTerm)
  const [statusTerm, setStatusTerm] = useState<string>(postModal.statusTerm)

  const handleChangeDateTerm = (value: string) => {
    setDateTerm(value)
  }

  const handleChangeStatusTerm = (value: string) => {
    setStatusTerm(value)
  }

  const handleSubmit = () => {
    postModal.setDateTerm(dateTerm as 'today' | 'tomorrow' | 'week' | 'month' | 'all')
    postModal.setStatusTerm(statusTerm as 'OPEN' | 'DONE' | 'CANCEL' | 'ALL')
    postModal.onClose()
  }

  return (
    <FormWrapper headerLabel="検索条件を選択する">
      <div className="flex flex-col items-center space-y-8">
        <div className="flex flex-col gap-4">
          <RadioGroupRow
            title="日程"
            items={dateSearchItems}
            defaultValue={postModal.dateTerm}
            onValueChange={handleChangeDateTerm}
          />
          <RadioGroupRow
            title="ステータス"
            items={statusSearchItems}
            defaultValue={postModal.statusTerm}
            onValueChange={handleChangeStatusTerm}
          />
        </div>

        <div className="flex gap-x-4">
          <Button variant="outline" className="w-full" onClick={postModal.onClose}>
            キャンセル
          </Button>
          <Button variant="default" className="w-full" onClick={handleSubmit}>
            条権を適用する
          </Button>
        </div>
      </div>
    </FormWrapper>
  )
}

export default SearchRequirementForm
