'use client'

import { ModalFormHeading, PostFormStep1, PostFormStep2, PostFormStep3 } from '@/components/post'
import { Button } from '@/components/ui/button'
import { ADD_HOUR } from '@/constants'
import { useDateTime } from '@/hooks'
import { usePostModal } from '@/stores'

const PostFormIsContinue = () => {
  const postModal = usePostModal()
  const { exchangeJaDate, exchangeStringToDate, getTargetTime } = useDateTime()

  const handleClickReStart = () => {
    postModal.setPrefectureId(undefined)
    postModal.setCityId(undefined)
    postModal.setTitle(undefined)
    postModal.setPlace(undefined)
    postModal.setPostCategories([])
    postModal.setStep(1)
    postModal.setContent(<PostFormStep1 />)
  }

  const handleClickContinue = () => {
    // 前回入力されていた時間が現在時刻より前の場合は現在時刻に変更する
    if (postModal.date && postModal.time) {
      const selectedDate = exchangeStringToDate({
        date: postModal.date,
        stringTime: postModal.time,
      })
      const currentDate = new Date()

      if (selectedDate < currentDate) {
        alert('前回入力した開始時刻が現在時刻より以前の時刻であったため、設定可能時刻に変更しました')

        // 現在時刻にaddHourを加算した時刻が24時を超える場合は翌日に設定する
        const currentJaStringHour = exchangeJaDate({
          date: currentDate,
          month: false,
          day: false,
          minute: false,
          weekday: false,
        })
        const regexpTime = currentJaStringHour.match(/^(\d+)時$/) as RegExpMatchArray
        const currentJaHour = Number(regexpTime[1])

        if (currentJaHour + ADD_HOUR >= 24) {
          currentDate.setDate(currentDate.getDate() + 1)
        } else {
          postModal.setDate(currentDate)
        }

        // 開始時刻を設定する
        postModal.setTime(
          getTargetTime({
            currentDate,
            addHour: ADD_HOUR,
          })
        )
      }
    }

    switch (postModal.step) {
      case 1:
        postModal.setContent(<PostFormStep1 />)
        break
      case 2:
        postModal.setContent(<PostFormStep2 />)
        break
      case 3:
        postModal.setContent(<PostFormStep3 />)
        break
    }
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <ModalFormHeading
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
