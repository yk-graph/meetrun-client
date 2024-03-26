'use client'

import { PostFormHeading, PostFormStep1, PostFormStep2, PostFormStep3 } from '@/components/post'
import { Button } from '@/components/ui/button'
import { useDateTime } from '@/hooks'
import { usePostEditModal } from '@/stores'

const PostFormIsContinue = () => {
  const postEditModal = usePostEditModal()
  const { exchangeJaDate, exchangeStringToDate, getTargetTime } = useDateTime()

  const handleClickReStart = () => {
    postEditModal.setPrefectureId(undefined)
    postEditModal.setCityId(undefined)
    postEditModal.setTitle(undefined)
    postEditModal.setPlace(undefined)
    postEditModal.setPostCategories(undefined)
    postEditModal.setStep(1)
    postEditModal.setContent(<PostFormStep1 />)
  }

  const handleClickContinue = () => {
    // 前回入力されていた時間が現在時刻より前の場合は現在時刻に変更する
    if (postEditModal.date && postEditModal.time) {
      const selectedDate = exchangeStringToDate({
        date: postEditModal.date,
        stringTime: postEditModal.time,
      })
      const currentDate = new Date()

      if (selectedDate < currentDate) {
        alert('前回入力した開始時刻が現在時刻より以前の時刻であったため、設定可能時刻に変更しました')

        // デフォルトで生じする際に加算する時間を設定
        const addHour = 1

        // 現在時刻にaddHourを加算した時刻が24時を超える場合は翌日に設定する
        const currentJaHour = exchangeJaDate({
          date: currentDate,
          month: false,
          day: false,
          minute: false,
          weekday: false,
        })

        if (Number(currentJaHour) + addHour >= 24) {
          currentDate.setDate(currentDate.getDate() + 1)
        } else {
          postEditModal.setDate(currentDate)
        }

        // 開始時刻を設定する
        postEditModal.setTime(
          getTargetTime({
            currentDate,
            addHour,
          })
        )
      }
    }

    switch (postEditModal.step) {
      case 1:
        postEditModal.setContent(<PostFormStep1 />)
        break
      case 2:
        postEditModal.setContent(<PostFormStep2 />)
        break
      case 3:
        postEditModal.setContent(<PostFormStep3 />)
        break
    }
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <PostFormHeading
        label=""
        title="入力途中の内容があります"
        description={
          <p className="text-slate-500 text-center">始めから入力するか、途中から入力するか選択してください</p>
        }
      />

      <div className="flex justify-center items-center gap-4">
        <Button onClick={handleClickReStart}>始めから入力</Button>
        <Button onClick={handleClickContinue}>途中から入力</Button>
      </div>
    </div>
  )
}

export default PostFormIsContinue
