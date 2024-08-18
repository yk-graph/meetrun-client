'use client'

import { UserSearchForm } from '@/components/form'
import { Button } from '@/components/ui/button'
import { useUserSearchModal } from '@/stores'
import { UserSearchParams } from '@/types'

interface UserSearchButtonProps {
  searchParams: UserSearchParams
}

export const UserSearchButton = ({ searchParams }: UserSearchButtonProps) => {
  const { onOpen, setContent } = useUserSearchModal()

  const handleOpen = () => {
    setContent(<UserSearchForm searchParams={searchParams} />)
    onOpen()
  }

  return (
    <Button variant={'outline'} onClick={handleOpen}>
      条件を絞り込む
    </Button>
  )
}
