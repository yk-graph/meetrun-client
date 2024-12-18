'use client'

import { useEffect, useState } from 'react'
import { useFormContext } from 'react-hook-form'

import { addMonths, endOfMonth, format } from 'date-fns'
import { ja } from 'date-fns/locale'
import { X } from 'lucide-react'

import { FormInputContainer } from '@/components/container'
import { CalenderInput, SelectInput, TextInput } from '@/components/input'
import { Button } from '@/components/ui/button'
import { type EventSchemaType } from '@/validations'

const HOURS = Array.from({ length: 24 }, (_, i) => {
  const value = String(i).padStart(2, '0')
  return { value, label: value }
})

const MINUTES = Array.from({ length: 12 }, (_, i) => {
  const value = String(i * 5).padStart(2, '0')
  return { value, label: value }
})

const LIMIT_OPTIONS = [1, 2, 3, 6, 12, 18, 24, 36, 48, 72].map((limit) => ({
  value: limit.toString(),
  label: `${limit}時間前`,
}))

const generateCalendarCode = (date: Date, hour: string, minute: string): string => {
  const startDate = generateDate(date, hour, minute)
  const startJapanTime = new Date(startDate.toLocaleDateString('ja-JP', { timeZone: 'Asia/Tokyo' })) // calendarCodeは日本時間の生年月日で生成するため、toLocaleDateString()メソッドで日本時間に変換する
  return `${startJapanTime.getFullYear()}${String(startJapanTime.getMonth() + 1).padStart(2, '0')}${String(
    startJapanTime.getDate()
  ).padStart(2, '0')}` // 日付のフォーマットはYYYYMMDDに変換する
}

const generateDate = (date: Date, hour: string, minute: string): Date => {
  const newDate = new Date(date)
  return new Date(newDate.setHours(Number(hour), Number(minute)))
}

export const CreateEventForm = () => {
  const [itemCount, setItemCount] = useState<number>(0) // EventSchemaのeventDataの数を管理するためのstate
  const { getValues, setValue, setError } = useFormContext<EventSchemaType>()

  const today = new Date()
  const toDate = endOfMonth(addMonths(today, 2)) // Tips: date-fns の関数を使って2ヶ月後の日付を取得し、その月の末日を設定する方法

  useEffect(() => {
    const eventData = getValues('eventData')
    if (eventData.length === itemCount) {
      const prevValues = itemCount > 0 ? getValues(`eventData.${itemCount - 1}`) : null // 前の項目が存在する場合、その値を取得する

      setValue(`eventData.${itemCount}`, {
        calenderCode: '',
        date: new Date(),
        hour: prevValues?.hour || '08',
        minute: prevValues?.minute || '00',
        limit: prevValues?.limit || '6',
        eventFee: prevValues?.eventFee || '',
      })
    }
  }, [itemCount, getValues, setValue])

  const handleClickAddDate = () => {
    const { date, hour, minute, eventFee } = getValues(`eventData.${itemCount}`)

    if (eventFee === '') {
      setError(`eventData.${itemCount}.eventFee`, { message: '必須項目です' })
      return
    }

    const calenderCode = generateCalendarCode(date, hour, minute) // カレンダーコードの生成
    const isDuplicate = getValues('eventData').some((event) => event.calenderCode === calenderCode) // 日程の重複チェック

    if (getValues('eventData').length > 1) {
      if (isDuplicate) {
        setError(`eventData.${itemCount}.date`, {
          message: '日程が重複しています。別の日程を選択してください',
        })
        return
      }
    }

    setValue(`eventData.${itemCount}.date`, generateDate(date, hour, minute))
    setValue(`eventData.${itemCount}.calenderCode`, calenderCode)
    setItemCount((prev) => prev + 1)
  }

  const handleClickRemove = (calenderCode: string) => {
    const eventData = getValues('eventData').filter((event) => event.calenderCode !== calenderCode)
    setValue('eventData', eventData)
    setItemCount((prev) => prev - 1)
  }

  return (
    <FormInputContainer>
      <div className="space-y-4">
        {/* 入力欄 */}
        <div className="border border-slate-300 rounded-md p-4 space-y-4">
          <div className="flex gap-x-2">
            <CalenderInput name={`eventData.${itemCount}.date`} label="開催日時" toDate={toDate} />
            <SelectInput
              name={`eventData.${itemCount}.hour`}
              label="時刻"
              defaultValues={getValues(`eventData.${itemCount}.hour`)}
              items={HOURS}
            />
            <SelectInput
              name={`eventData.${itemCount}.minute`}
              label="分"
              defaultValues={getValues(`eventData.${itemCount}.minute`)}
              items={MINUTES}
            />
          </div>
          <div className="flex gap-x-2">
            <div className="flex-1">
              <TextInput
                name={`eventData.${itemCount}.eventFee`}
                label="参加費"
                placeholder="例）1,000円 , 初回無料 など"
                description="参加者に分かりやすい表記で入力してください"
              />
            </div>
            <div className="flex-1">
              <SelectInput
                name={`eventData.${itemCount}.limit`}
                label="受付締め切り"
                defaultValues={getValues(`eventData.${itemCount}.limit`)}
                items={LIMIT_OPTIONS}
              />
            </div>
            <Button className="mt-8" type={'reset'} onClick={handleClickAddDate}>
              登録
            </Button>
          </div>
        </div>

        {/* 日付表示 */}
        {itemCount !== 0 &&
          getValues('eventData')
            .filter((event) => !!event.calenderCode)
            .sort((a, b) => Number(a.calenderCode) - Number(b.calenderCode))
            .map((event) => (
              <div
                key={event.calenderCode}
                className="w-full my-2 p-2 flex items-center gap-x-4 border-b border-slate-300"
              >
                <p className="text-xs">{format(event.date, 'MM/dd HH:mm (E)', { locale: ja })}</p>
                <p className="text-xs flex-1">{event.eventFee}</p>
                <p className="text-xs w-16">{`${event.limit}時間前`}</p>
                <Button
                  size={'icon'}
                  variant={'outline'}
                  type={'reset'}
                  className="w-6 h-6 rounded-full ml-auto"
                  onClick={() => handleClickRemove(event.calenderCode!)}
                >
                  <X className="h-3 w-3 stroke-slate-500" />
                </Button>
              </div>
            ))}
      </div>
    </FormInputContainer>
  )
}
