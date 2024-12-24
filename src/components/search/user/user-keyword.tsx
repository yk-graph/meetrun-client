'use client'

import { Input } from '@/components/ui/input'
import { useUserModal } from '@/stores'

export const UserKeyword = () => {
  const { keyword, setKeyword } = useUserModal()

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setKeyword(e.target.value)
  }

  return <Input type="text" placeholder="名前や会社名など" value={keyword} onChange={handleOnChange} />
}
