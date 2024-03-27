'use client'

import { Plus } from 'lucide-react'
import { useEffect } from 'react'

import { PostFormIsContinue, PostFormStep1, RedirectLogin } from '@/components/post'
import { ADD_HOUR } from '@/constants'
import { useDateTime } from '@/hooks'
import { usePostEditModal } from '@/stores'
import { SafeUser } from '@/types/safe-user'

interface PostButtonProps {
  user: SafeUser | null
}

const PostButton = ({ user }: PostButtonProps) => {
  const postEditModal = usePostEditModal()
  const { exchangeJaDate, getTargetTime } = useDateTime()

  useEffect(() => {
    const currentDate = new Date()

    // 現在時刻にaddHourを加算した時刻が24時を超える場合は翌日に設定する
    const currentJaHour = exchangeJaDate({ date: currentDate, month: false, day: false, minute: false, weekday: false })

    if (Number(currentJaHour) + ADD_HOUR >= 24) {
      currentDate.setDate(currentDate.getDate() + 1)
    } else {
      postEditModal.setDate(currentDate)
    }

    // 開始時刻を設定する
    postEditModal.setTime(
      getTargetTime({
        currentDate,
        addHour: ADD_HOUR,
      })
    )
    return () => {
      postEditModal.setDate(undefined)
      postEditModal.setTime(undefined)
    }
  }, [])

  const handleClickPostEditButton = () => {
    postEditModal.onOpen()

    if (!user) {
      postEditModal.setContent(<RedirectLogin />)
      return
    }

    // 都道府県を含むそれ以降の入力がある場合は「入力途中」と判定する
    if (postEditModal.prefectureId) {
      postEditModal.setContent(<PostFormIsContinue />)
      return
    }

    postEditModal.setContent(<PostFormStep1 />)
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
