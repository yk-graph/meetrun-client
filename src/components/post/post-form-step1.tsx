'use client'

import { useMemo } from 'react'

import { Calender, SelectTime } from '@/components/input'
import { ModalFormHeading, PostFormStep2 } from '@/components/post'
import { Button } from '@/components/ui/button'
import { useDateTime } from '@/hooks'
import { usePostModal } from '@/stores'

const PostFormStep1 = () => {
  const postModal = usePostModal()
  const { exchangeStringToDate } = useDateTime()

  const isDisabled = useMemo(() => {
    if (!postModal.date || !postModal.time) {
      return true
    }

    const selectedDate = exchangeStringToDate({
      date: postModal.date,
      stringTime: postModal.time,
    })
    const currentDate = new Date()

    return selectedDate < currentDate
  }, [postModal.date, postModal.time])

  const handleClickNext = () => {
    if (!postModal.date || !postModal.time) {
      return
    }

    postModal.setStep(2)
    postModal.setContent(<PostFormStep2 />)
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <ModalFormHeading
        title="Step 1 - いつ運動しますか？"
        description={<p className="text-slate-500 text-center">運動する日付と開始時間を入力してください</p>}
      />

      <div className="flex justify-center items-center gap-4">
        <Calender date={postModal.date} setDate={postModal.setDate} />
        <SelectTime time={postModal.time} setTime={postModal.setTime} />
      </div>

      <div className="flex justify-center">
        <Button onClick={handleClickNext} disabled={isDisabled}>
          次へ
        </Button>
      </div>
    </div>
  )
}

export default PostFormStep1
