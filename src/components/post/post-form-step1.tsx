'use client'

import { useState } from 'react'

import { Calender, SelectTime } from '@/components/input'
import { PostFormHeading, PostFormStep2 } from '@/components/post'
import { Button } from '@/components/ui/button'
import { useDateTime } from '@/hooks'
import { usePostEditModal } from '@/stores'

const PostFormStep1 = () => {
  const postEditModal = usePostEditModal()
  const { exchangeStringToDate } = useDateTime()

  const [error, setError] = useState('')

  const handleClickNext = () => {
    if (!postEditModal.date || !postEditModal.time) {
      return
    }

    const selectedDate = exchangeStringToDate({
      date: postEditModal.date,
      stringTime: postEditModal.time,
    })
    const currentDate = new Date()

    if (selectedDate < currentDate) {
      setError('過去の日付は選択できません')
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
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>

      <div className="flex justify-center">
        <Button onClick={handleClickNext} disabled={!postEditModal.date || !postEditModal.time}>
          次へ
        </Button>
      </div>
    </div>
  )
}

export default PostFormStep1
