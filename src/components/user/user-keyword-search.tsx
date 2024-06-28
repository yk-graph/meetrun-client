'use client'

import { ChangeEvent, Dispatch, SetStateAction } from 'react'

import { Input } from '@/components/ui/input'

interface UserKeywordSearchProps {
  head: string
  input: string
  setInput: Dispatch<SetStateAction<string>>
}

const UserKeywordSearch = ({ head, input, setInput }: UserKeywordSearchProps) => {
  return (
    <div className="flex-cal md:flex items-center w-full">
      <div className="text-sm font-bold w-24">{head}</div>
      <div className="flex-1 flex flex-wrap gap-y-2 gap-x-4">
        <Input
          placeholder="キーワードを入力"
          value={input}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
          className="w-full"
        />
      </div>
    </div>
  )
}

export default UserKeywordSearch
