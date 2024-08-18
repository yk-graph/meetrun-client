'use client'

import { ChangeEvent } from 'react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface InputKeywordProps {
  value?: string
  handleChangeValue: (value: string) => void
  handleResetValue: () => void
}

export const InputKeyword = ({ value, handleChangeValue, handleResetValue }: InputKeywordProps) => {
  return (
    <div className="flex items-center gap-x-4 w-full">
      <Input
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => handleChangeValue(e.target.value)}
        placeholder="複数条件はスペース区切りで入力"
        className="flex-1"
      />
      <Button variant={'secondary'} type={'reset'}>
        リセット
      </Button>
    </div>
  )
}
