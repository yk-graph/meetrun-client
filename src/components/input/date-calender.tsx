'use client'

import { ja } from 'date-fns/locale'
import { CalendarDays } from 'lucide-react'

import { useDateTime } from '@/hooks'
import { cn } from '@/lib/utils'

import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'

interface DateCalendarProps {
  date: Date | undefined
  setDate: (date: Date | undefined) => void
}

const DateCalendar = ({ date, setDate }: DateCalendarProps) => {
  const { exchangeJaDate } = useDateTime()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <div className="w-24 mx-4 flex items-center">
          <span className={cn(date ? 'text-slate-700' : 'text-slate-500', 'text-sm')}>
            {date ? exchangeJaDate({ date, hour: false, minute: false }) : '日程選択'}
          </span>
          <CalendarDays height={16} width={16} className="ml-4 stroke-slate-500 cursor-pointer" />
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          locale={ja} // [Tips] カレンダーの言語を日本語に変更
          disabled={(date) => {
            const today = new Date()
            today.setHours(0, 0, 0, 0)

            return date < today
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

export default DateCalendar
