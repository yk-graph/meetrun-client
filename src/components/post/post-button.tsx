'use client'

import { useEffect } from 'react'
import { Plus } from 'lucide-react'

import { PostFormIsContinue, PostFormStep1, PostFormStep2, PostFormStep3 } from '@/components/post'
import { useDateTime } from '@/hooks'
import { usePostEditModal } from '@/stores'

const PostButton = () => {
  const postEditModal = usePostEditModal()
  const { getTargetTime } = useDateTime()

  useEffect(() => {
    const currentDate = new Date()
    postEditModal.setDate(currentDate)
    postEditModal.setTime(
      getTargetTime({
        currentDate,
        addHour: 1,
      })
    )
  }, [])

  const handleClickPostEditButton = () => {
    postEditModal.onOpen()

    // 入力されている内容がある場合（zustandに値がある場合）は確認ダイアログを表示する
    const isInputted =
      postEditModal.prefectureId ||
      postEditModal.cityId ||
      postEditModal.title ||
      postEditModal.place ||
      postEditModal.postCategories
    if (isInputted) {
      postEditModal.setContent(<PostFormIsContinue />)
      return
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
    <div
      className="fixed z-50 bottom-10 right-16 h-16 w-16 bg-primary rounded-full flex justify-center items-center cursor-pointer shadow-md shadow-slate-500"
      onClick={handleClickPostEditButton}
    >
      <Plus height={32} width={32} className="stroke-white" />
    </div>
  )
}

export default PostButton
