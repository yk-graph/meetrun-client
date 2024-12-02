'use client'

import { CalenderInput } from './calender-input'
import { SelectInput } from './select-input'

interface Props {
  dateName: string
  dateLabel: string
  dateDescription?: string
  hourName: string
  hourLabel: string
  hourPlaceholder?: string
  hourDescription?: string
  hourDisabled?: boolean
  minuteName: string
  minuteLabel: string
  minutePlaceholder?: string
  minuteDescription?: string
  minuteDisabled?: boolean
}

const hours = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'))
const minutes = Array.from({ length: 12 }, (_, i) => String(i * 5).padStart(2, '0'))
const hourItems = hours.map((hour) => ({ value: hour, label: hour }))
const minuteItems = minutes.map((minute) => ({ value: minute, label: minute }))

export const CalenderDateInput = ({
  dateName,
  dateLabel,
  dateDescription,
  hourName,
  hourLabel,
  hourPlaceholder,
  hourDescription,
  hourDisabled,
  minuteName,
  minuteLabel,
  minutePlaceholder,
  minuteDescription,
  minuteDisabled,
}: Props) => {
  return (
    <div className="flex items-center gap-x-4">
      <div className="w-1/2">
        <CalenderInput name={dateName} label={dateLabel} description={dateDescription} />
      </div>
      <div className="flex gap-x-4 w-1/2">
        <SelectInput
          name={hourName}
          label={hourLabel}
          placeholder={hourPlaceholder}
          description={hourDescription}
          disabled={hourDisabled}
          items={hourItems}
        />
        <SelectInput
          name={minuteName}
          label={minuteLabel}
          placeholder={minutePlaceholder}
          description={minuteDescription}
          disabled={minuteDisabled}
          items={minuteItems}
        />
      </div>
    </div>
  )
}
