'use client'

import { Input } from '@/components/ui/input'
import { useEventModal } from '@/stores'

export const EventKeyword = () => {
  const { keyword, setKeyword } = useEventModal()

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(e.target.value)
  }

  return <Input type="text" placeholder="駅名や公園名など" value={keyword} onChange={handleOnChange} />
}
