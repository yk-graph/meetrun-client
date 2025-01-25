'use client'

import { Button } from '@/components/ui/button'
import { useLoginModal } from '@/stores'

export const OpenModalLogin = () => {
  const { onOpen } = useLoginModal()

  return <Button onClick={onOpen}>ログイン</Button>
}
