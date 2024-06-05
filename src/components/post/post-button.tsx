'use client'

import { useEffect } from 'react'
import { Plus } from 'lucide-react'

import { PostFormIsContinue, PostFormStep1, RedirectLogin } from '@/components/post'
import { ADD_HOUR } from '@/constants'
import { useDateTime } from '@/hooks'
import { useLocation, usePostModal } from '@/stores'
import { SafeUser } from '@/types/safe-user'

interface PostButtonProps {
  user: SafeUser | null
}

const PostButton = ({ user }: PostButtonProps) => {
  const postModal = usePostModal()
  const { exchangeJaDate, getTargetTime } = useDateTime()
  const { setLocation } = useLocation()

  useEffect(() => {
    const currentDate = new Date()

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
    return () => {
      postModal.setDate(undefined)
      postModal.setTime(undefined)
    }
  }, [])

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        })
      },
      (error) => {
        console.error('位置情報の取得に失敗しました', error)
      }
    )
  }, [])

  const handleClickPostButton = () => {
    postModal.onOpen()

    if (!user) {
      postModal.setContent(<RedirectLogin />)
      return
    }

    // 都道府県を含むそれ以降の入力がある場合は「入力途中」と判定する
    if (postModal.prefectureId) {
      postModal.setContent(<PostFormIsContinue />)
      return
    }

    postModal.setContent(<PostFormStep1 />)
  }

  return (
    <div
      className="fixed z-50 bottom-4 right-4 md:bottom-10 md:right-16 h-16 w-16 bg-primary rounded-full flex justify-center items-center cursor-pointer shadow-md shadow-slate-500"
      onClick={handleClickPostButton}
    >
      <Plus height={32} width={32} className="stroke-white" />
    </div>
  )
}

export default PostButton
