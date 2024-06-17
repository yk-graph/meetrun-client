'use client'

import { CalendarIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { useDateTime } from '@/hooks'
import { cn } from '@/lib/utils'

interface CalenderProps {
  date: Date | undefined
  setDate: (date: Date | undefined) => void
  disabled?: boolean
}

const Calender = ({ date, setDate, disabled = false }: CalenderProps) => {
  const { exchangeJaDate } = useDateTime()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={cn('w-40 pl-4', !date && 'text-muted-foreground', disabled && 'pointer-events-none opacity-50')}
        >
          {date ? exchangeJaDate({ date, hour: false, minute: false }) : <span>日時を選択してください</span>}
          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          disabled={(date) => date < new Date()}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  )
}

export default Calender
