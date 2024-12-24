'use client'

import { Button } from '@/components/ui/button'
import { useUserModal } from '@/stores'
import { UserSearchParams } from '@/types'

export const UserModalButtom = ({ searchParams }: UserSearchParams) => {
  const { onOpen } = useUserModal()

  return (
    <Button size={'sm'} variant={'transparent'} onClick={() => onOpen()}>
      条件を変更して検索
    </Button>
  )
}
