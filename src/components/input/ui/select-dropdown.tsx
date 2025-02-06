'use clent'

import { memo } from 'react'

import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { SelectOptionType } from '@/types'
import { cn } from '@/lib/utils'

interface Props {
  items: SelectOptionType[]
  placeholder: string
  width?: 20 | 24 | 32 | 40 | 48 | 56 | 64 | 72 | 80 | 'full'
  defaultValue?: string
  key?: number
  handleChange?: (value: string) => void
}

export const SelectDropdownComponent = ({ items, placeholder, width = 40, defaultValue, key, handleChange }: Props) => {
  return (
    <Select key={key} onValueChange={handleChange} defaultValue={defaultValue}>
      <SelectTrigger
        className={cn(
          width === 20 && 'w-20',
          width === 24 && 'w-24',
          width === 32 && 'w-32',
          width === 40 && 'w-40',
          width === 48 && 'w-48',
          width === 56 && 'w-56',
          width === 64 && 'w-64',
          width === 72 && 'w-72',
          width === 80 && 'w-80',
          width === 'full' && 'w-full',
        )}
      >
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent className="max-h-60 sm:max-h-80">
        <SelectGroup>
          {items.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

SelectDropdownComponent.displayName = 'SelectDropdown'

export const SelectDropdown = memo(SelectDropdownComponent)
