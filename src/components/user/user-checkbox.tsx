'use client'

import { Dispatch, SetStateAction } from 'react'

import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

interface UserCheckboxProps {
  head: string
  dislayItems: {
    value: number
    label: string
  }[]
  items: number[]
  setItems: Dispatch<SetStateAction<number[]>>
}

const UserCheckbox = ({ head, dislayItems, items, setItems }: UserCheckboxProps) => {
  return (
    <div className="flex-cal md:flex w-full">
      <div className="text-sm font-bold w-24">{head}</div>
      <div className="flex-1 flex flex-wrap gap-y-2 gap-x-4">
        {dislayItems.map((item) => (
          <div key={item.value} className="flex items-center gap-x-2">
            <Checkbox
              id={item.label}
              checked={item.value === items.find((value) => value === item.value)}
              onCheckedChange={(checked) => {
                return checked
                  ? setItems((prev) => [...prev, item.value])
                  : setItems((prev) => prev.filter((value) => value !== item.value))
              }}
              className="h-4 w-4"
            />
            <Label htmlFor={item.label} className="leading-5">
              {item.label}
            </Label>
          </div>
        ))}
      </div>
    </div>
  )
}

export default UserCheckbox
