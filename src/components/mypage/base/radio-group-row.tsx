'use client'

import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'

interface RadioGroupRowProps {
  title: string
  items: {
    value: string
    label: string
  }[]
  defaultValue: string
  onValueChange: (value: string) => void
}

const RadioGroupRow = ({ title, items, defaultValue, onValueChange }: RadioGroupRowProps) => {
  return (
    <div className="flex items-start">
      <div className="w-24 leading-4 py-0.5">{title}</div>

      <RadioGroup
        className="flex flex-1 before:content-[''] before:h-auto before:w-[1px] before:bg-slate-300 before:mr-4"
        defaultValue={defaultValue}
        onValueChange={onValueChange}
      >
        <div className="flex flex-wrap gap-4 py-0.5">
          {items.map((item) => (
            <div key={item.value} className="flex items-center space-x-2">
              <RadioGroupItem value={item.value} id={item.value} />
              <Label htmlFor={item.value}>{item.label}</Label>
            </div>
          ))}
        </div>
      </RadioGroup>
    </div>
  )
}

export default RadioGroupRow
