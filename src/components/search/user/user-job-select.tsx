'use client'

import { Job } from '@prisma/client'

import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { JOB } from '@/constants'
import { useUserModal } from '@/stores'

export const UserJobSelect = () => {
  const { jobKey, job, setJob } = useUserModal()

  const handleOnChange = (value: Job) => {
    setJob(value)
  }

  return (
    <Select key={jobKey} onValueChange={handleOnChange} defaultValue={job}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="職業を選択" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {Object.entries(JOB).map(([key, value]) => (
            <SelectItem key={key} value={key}>
              {value}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
