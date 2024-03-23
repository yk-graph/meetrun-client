'use client'

import { useMemo } from 'react'

import { Calender, SelectTime } from '@/components/input'
import { PostFormHeading, PostFormStep2 } from '@/components/post'
import { Button } from '@/components/ui/button'
import { useDateTime } from '@/hooks'
import { usePostEditModal } from '@/stores'

const PostFormStep1 = () => {
  const postEditModal = usePostEditModal()
  const { exchangeStringToDate } = useDateTime()

  const isDisabled = useMemo(() => {
    if (!postEditModal.date || !postEditModal.time) {
      return true
    }

    const selectedDate = exchangeStringToDate({
      date: postEditModal.date,
      stringTime: postEditModal.time,
    })
    const currentDate = new Date()

    return selectedDate < currentDate
  }, [postEditModal.date, postEditModal.time])

  const handleClickNext = () => {
    if (!postEditModal.date || !postEditModal.time) {
      return
    }

    postEditModal.setStep(2)
    postEditModal.setContent(<PostFormStep2 />)
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <PostFormHeading
        title="Step 1 - いつ運動しますか？"
        description={<p className="text-slate-500 text-center">運動する日付と開始時間を入力してください</p>}
      />

      <div className="flex flex-col items-center gap-1">
        <div className="flex justify-center items-center gap-4">
          <Calender date={postEditModal.date} setDate={postEditModal.setDate} />
          <SelectTime time={postEditModal.time} setTime={postEditModal.setTime} />
        </div>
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
