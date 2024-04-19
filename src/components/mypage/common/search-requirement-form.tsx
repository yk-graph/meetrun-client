'use client'

import { FormWrapper, RadioGroupRow } from '@/components/mypage'
import { Button } from '@/components/ui/button'
import { useMypagePost, usePostModal } from '@/stores'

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
  const { selectedDateTerm, setSelectedDateTerm, filterPost, selectedStatusTerm, setSelectedStatusTerm } =
    useMypagePost()

  const handleChangeDateTerm = (value: string) => {
    setSelectedDateTerm(value)
  }

  const handleChangeStatusTerm = (value: string) => {
    setSelectedStatusTerm(value)
  }

  const handleSubmit = () => {
    filterPost({
      dateSearchTerm: selectedDateTerm,
      statusSearchTerm: selectedStatusTerm,
    })

    postModal.onClose()
  }

  return (
    <FormWrapper headerLabel="絞り込み条件を選択する">
      <div className="flex flex-col items-center space-y-8">
        <div className="flex flex-col gap-4">
          <RadioGroupRow
            title="日程"
            items={dateSearchItems}
            defaultValue={selectedDateTerm}
            onValueChange={handleChangeDateTerm}
          />
          <RadioGroupRow
            title="ステータス"
            items={statusSearchItems}
            defaultValue={selectedStatusTerm}
            onValueChange={handleChangeStatusTerm}
          />
        </div>

        <div className="flex gap-x-4">
          <Button variant="outline" className="w-full" onClick={postModal.onClose}>
            キャンセル
          </Button>
          <Button variant="default" className="w-full" onClick={handleSubmit}>
            条件を適用する
          </Button>
        </div>
      </div>
    </FormWrapper>
  )
}

export default SearchRequirementForm
