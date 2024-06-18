'use client'

import { memo } from 'react'
import { PostStatus } from '@prisma/client'

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { PostStatus as PostEnum } from '@/enums'

interface SelectStatusProps {
  status: PostStatus
  setStatus: (status: PostStatus) => void
}

const SelectStatus = ({ status, setStatus }: SelectStatusProps) => {
  return (
    <Select onValueChange={setStatus} defaultValue={status} value={status}>
      <SelectTrigger className="w-40">
        <SelectValue placeholder="ステータスを選択" />
      </SelectTrigger>
      <SelectContent>
        {Object.keys(PostStatus).map((status) => (
          <SelectItem key={status} value={status}>
            {PostEnum[status as keyof typeof PostStatus]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default memo(SelectStatus)
