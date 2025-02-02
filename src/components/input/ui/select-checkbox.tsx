'use client'

import { memo } from 'react'

import { GridContainer } from '@/components/container'
import { Checkbox } from '@/components/ui/checkbox'
import { SelectOptionType } from '@/types'

interface Props {
  items: SelectOptionType[]
  selectedValue: string[]
  defaultValue?: string[]
  minmax: 120 | 160 | 200 | 240 | 280 | 320 | 360 | 420 | 480
  handleChange: (value: string) => void
}

export const SelectCheckboxComponent = ({ items, selectedValue, defaultValue, minmax, handleChange }: Props) => {
  return (
    <GridContainer minmax={minmax} gap={4}>
      {items.map((item) => (
        <div key={item.value} className="flex items-center gap-x-2">
          <Checkbox
            id={item.value}
            checked={selectedValue.includes(item.value)}
            defaultChecked={defaultValue && defaultValue.includes(item.value)}
            onCheckedChange={() => handleChange(item.value)}
          />
          <label htmlFor={item.value} className="text-sm truncate cursor-pointer">
            {item.label}
          </label>
        </div>
      ))}
    </GridContainer>
  )
}

SelectCheckboxComponent.displayName = 'SelectCheckbox'

export const SelectCheckbox = memo(SelectCheckboxComponent)
