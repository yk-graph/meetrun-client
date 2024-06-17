'use client'

import { use, useCallback, useEffect, useRef, useState } from 'react'
import { PostStatus } from '@prisma/client'

import { HeadingWithSubtitle } from '@/components/common'
import { Calender, SelectTime, TextInput } from '@/components/input'
import { DataRow } from '@/components/post'
import { Post } from '@/types'
import SelectStatus from '@/components/input/select-status'

interface EditDetailSectionProps {
  post: Post
}

const EditDetailSection = ({ post }: EditDetailSectionProps) => {
  const getStringTime = useCallback(
    (date: Date) => {
      const hour = date.getHours().toString().padStart(2, '0')
      const minute = date.getMinutes().toString().padStart(2, '0')
      return `${hour}:${minute}`
    },
    [post.startDate, post.endDate]
  )

  const [startDate, setStartDate] = useState<Date | undefined>(post.startDate)
  const [startTime, setStartTime] = useState<string | undefined>(getStringTime(post.startDate))
  const [endDate, setEndDate] = useState<Date | undefined>(post.endDate)
  const [endTime, setEndTime] = useState<string | undefined>(getStringTime(post.endDate))
  const [limitDate, setLimitDate] = useState<Date | undefined>(post.limitDate)
  const [limitTime, setLimitTime] = useState<string | undefined>(getStringTime(post.limitDate))
  const [input, setInput] = useState<string | undefined>(post.title)

  const nowDate = useRef(new Date())

  const handleChengeStartDate = useCallback(
    (date: Date | undefined) => {
      if (!date || !startTime || !endDate) return

      // 時間を変更した場合、受け取った時間をDate型に変換して開始日時と比較する
      const newStartDate = new Date(date)
      newStartDate.setHours(Number(startTime.split(':')[0]), Number(startTime.split(':')[1]), 0, 0)

      if (newStartDate >= endDate) {
        alert('開始日時が終了日時より後になっています')
        return
      }

      setStartDate(newStartDate)
    },
    [startTime, endDate]
  )

  const handleChengeStartTime = useCallback(
    (time: string | undefined) => {
      if (!startDate || !endDate || !time) return

      // 時間を変更した場合、受け取った時間をDate型に変換して開始日時と比較する
      const newStartDate = new Date(startDate)
      newStartDate.setHours(Number(time.split(':')[0]), Number(time.split(':')[1]), 0, 0)

      if (newStartDate >= endDate) {
        alert('開始日時が終了日時より後になっています')
        return
      }

      setStartDate(newStartDate)
      setStartTime(time)
    },
    [startDate, endDate]
  )

  const handleChengeEndDate = useCallback(
    (date: Date | undefined) => {
      if (!date || !startDate || !endTime) return

      // 時間を変更した場合、受け取った時間をDate型に変換して開始日時と比較する
      const newEndDate = new Date(date)
      newEndDate.setHours(Number(endTime.split(':')[0]), Number(endTime.split(':')[1]), 0, 0)

      if (newEndDate <= startDate) {
        alert('終了日時が開始日時より前になっています')
        return
      }

      setEndDate(newEndDate)
    },
    [startDate, endTime]
  )

  const handleChengeEndTime = useCallback(
    (time: string | undefined) => {
      if (!startDate || !endDate || !time) return

      // 時間を変更した場合、受け取った時間をDate型に変換して開始日時と比較する
      const newEndDate = new Date(endDate)
      newEndDate.setHours(Number(time.split(':')[0]), Number(time.split(':')[1]), 0, 0)

      if (newEndDate <= startDate) {
        alert('終了日時が開始日時より前になっています')
        return
      }

      setEndDate(newEndDate)
      setEndTime(time)
    },
    [startDate, endDate]
  )

  const handleChengeLimitDate = useCallback(
    (date: Date | undefined) => {
      if (!date || !startDate || !limitTime) return

      // 時間を変更した場合、受け取った時間をDate型に変換して開始日時と比較する
      const newLimitDate = new Date(date)
      newLimitDate.setHours(Number(limitTime.split(':')[0]), Number(limitTime.split(':')[1]), 0, 0)

      if (newLimitDate > startDate) {
        alert('受付終了日時は開始日時と同じ時刻かそれ以前にしてください')
        return
      }

      setLimitDate(newLimitDate)
    },
    [startDate, limitDate]
  )

  const handleChengeLimitTime = useCallback(
    (time: string | undefined) => {
      if (!startDate || !limitDate || !time) return

      // 時間を変更した場合、受け取った時間をDate型に変換して開始日時と比較する
      const newlimitDate = new Date(limitDate)
      newlimitDate.setHours(Number(time.split(':')[0]), Number(time.split(':')[1]), 0, 0)

      if (newlimitDate > startDate) {
        alert('受付終了日時は開始日時と同じ時刻かそれ以前にしてください')
        return
      }

      setLimitDate(newlimitDate)
      setLimitTime(time)
    },
    [startDate, limitDate]
  )

  return (
    <section className="pt-[520px] md:pt-[480px] pb-10 w-full md:w-[600px] mx-auto">
      <HeadingWithSubtitle title="ポスト情報を更新" subtitle="update" center />
      {/* 開始日時 */}
      <DataRow label="開始日時">
        <div className="flex items-center gap-4">
          <Calender date={startDate} setDate={handleChengeStartDate} disabled={post.startDate > nowDate.current} />
          <SelectTime time={startTime} setTime={handleChengeStartTime} disabled={post.startDate > nowDate.current} />
        </div>
      </DataRow>

      {/* 終了日時 */}
      <DataRow label="終了日時">
        <div className="flex items-center gap-4">
          <Calender date={endDate} setDate={handleChengeEndDate} disabled={post.startDate > nowDate.current} />
          <SelectTime time={endTime} setTime={handleChengeEndTime} disabled={post.startDate > nowDate.current} />
        </div>
      </DataRow>

      {/* 受付日時 */}
      <DataRow label="受付日時">
        <div className="flex items-center gap-4">
          <Calender date={limitDate} setDate={handleChengeLimitDate} disabled={post.startDate > nowDate.current} />
          <SelectTime time={limitTime} setTime={handleChengeLimitTime} disabled={post.startDate > nowDate.current} />
        </div>
      </DataRow>

      {/* キャッチコピー */}
      <DataRow label="キャッチコピー">
        <TextInput
          input={input}
          setInput={setInput}
          placeholder={'4文字以上30文字以内'}
          minLength={4}
          maxLength={30}
          className="w-full md:w-[336px]"
          disabled={post.startDate > nowDate.current}
        />
      </DataRow>

      {/* ステータス */}
      <DataRow label="ステータス">
        <SelectStatus time={post.status} setTime={() => {}} />
      </DataRow>
    </section>
  )
}

export default EditDetailSection
