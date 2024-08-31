'use client'

import { X } from 'lucide-react'
import { ChangeEvent } from 'react'

import { Input } from '@/components/ui/input'

interface InputKeywordProps {
  value?: string
  handleChangeValue: (value: string) => void
  handleResetValue: () => void
}

export const InputKeyword = ({ value, handleChangeValue, handleResetValue }: InputKeywordProps) => {
  return (
    <div className="relative w-full">
      <Input
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => handleChangeValue(e.target.value)}
        placeholder="複数条件はスペース区切りで入力"
        className="pr-8"
      />

      {value && (
        <button onClick={handleResetValue} className="absolute top-3 right-2.5">
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}
