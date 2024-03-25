'use client'

import { PostFormHeading, PostFormStep1, PostFormStep2, PostFormStep3 } from '@/components/post'
import { Button } from '@/components/ui/button'
import { useDateTime } from '@/hooks'
import { usePostEditModal } from '@/stores'

const PostFormIsContinue = () => {
  const postEditModal = usePostEditModal()
  const { exchangeStringToDate, getTargetTime } = useDateTime()

  const handleClickReStart = () => {
    postEditModal.setStep(1)
    postEditModal.setDate(new Date())
    postEditModal.setTime(
      getTargetTime({
        currentDate: new Date(),
        addHour: 1,
      })
    )
    postEditModal.setPrefectureId(undefined)
    postEditModal.setCityId(undefined)
    postEditModal.setTitle(undefined)
    postEditModal.setPlace(undefined)
    postEditModal.setPostCategories(undefined)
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
        postEditModal.setDate(currentDate)
        postEditModal.setTime(
          getTargetTime({
            currentDate: new Date(),
            addHour: 1,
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
