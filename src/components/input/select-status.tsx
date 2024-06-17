'use client'

import { memo } from 'react'
import { PostStatus } from '@prisma/client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PostStatus as PostItem } from '@/enums'

interface SelectStatusProps {
  time: string | undefined
  setTime: (time: string | undefined) => void
}

const SelectStatus = ({ time, setTime }: SelectStatusProps) => {
  return (
    <Select onValueChange={setTime} defaultValue={time} value={time}>
      <SelectTrigger className="w-40">
        <SelectValue placeholder="ステータスを選択" />
      </SelectTrigger>
      <SelectContent>
        {Object.keys(PostStatus).map((status) => (
          <SelectItem key={status} value={status}>
            {PostItem[status as keyof typeof PostStatus]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default memo(SelectStatus)
