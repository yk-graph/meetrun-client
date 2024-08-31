'use client'

import { useRouter } from 'next/navigation'

import { UserSearchForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useTermSearchModal } from '@/stores'
import { UserSearchParams } from '@/types'

interface UserSearchButtonProps {
  searchParams: UserSearchParams
}

export const UserSearchButton = ({ searchParams }: UserSearchButtonProps) => {
  const router = useRouter()
  const { onOpen, setContent } = useTermSearchModal()

  const handleOpen = () => {
    setContent(<UserSearchForm searchParams={searchParams} />)
    onOpen()
  }

  return (
    <div className="flex flex-col gap-y-2">
      <Button variant={'outline'} onClick={handleOpen}>
        条件を絞り込む
      </Button>
      <button className="text-white text-sm" onClick={() => router.push('/users')}>
        条件をクリア
      </button>
    </div>
  )
}
