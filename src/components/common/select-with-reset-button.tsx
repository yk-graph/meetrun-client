'use '

import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface SelectWithResetButtonProps {
  defaultValue?: string
  items: string[]
  prefKey: number
  handleChangeValue: (value: string) => void
  handleResetValue: () => void
}

export const SelectWithResetButton = ({
  defaultValue,
  items,
  prefKey,
  handleChangeValue,
  handleResetValue,
}: SelectWithResetButtonProps) => {
  return (
    <div className="flex items-center gap-x-4 w-full">
      <Select key={prefKey} defaultValue={defaultValue} onValueChange={handleChangeValue}>
        <SelectTrigger className="flex-1">
          <SelectValue placeholder="都道府県" />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item} value={item}>
              {item}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button variant={'secondary'} type={'reset'} onClick={handleResetValue}>
        リセット
      </Button>
    </div>
  )
}
