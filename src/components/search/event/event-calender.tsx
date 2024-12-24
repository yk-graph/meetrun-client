'use client'

import { addMonths, endOfMonth, format } from 'date-fns'
import { ja } from 'date-fns/locale'

import { CalendarIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { useEventModal } from '@/stores'

export const EventCalender = () => {
  const { date, setDate } = useEventModal()

  const today = new Date()
  const toDate = endOfMonth(addMonths(today, 2)) // Tips: date-fns の関数を使って2ヶ月後の日付を取得し、その月の末日を設定する方法

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant={'outline'}
          className={cn('w-full justify-start text-left font-normal', !date && 'text-muted-foreground')}
        >
          <CalendarIcon />
          {date ? format(date, 'yyyy/MM/dd') : <span>選択してください</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          locale={ja} // Tips: date-fns/locale から ja をインポートして指定する
          ISOWeek={true} // Tips: 月曜始まりにする場合は true を指定する
          selected={date}
          onSelect={setDate}
          disabled={(date) => date <= new Date()} // Tips: 今日以前の日付を選択不可にする
          toDate={toDate} // Tips: 範囲を指定する場合は toDate にDate型の日付を指定する
          initialFocus
        />
      </PopoverContent>
    </Popover>
  )
}
