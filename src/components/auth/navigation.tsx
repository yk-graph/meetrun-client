'use client'

import type { Session } from 'next-auth'

import { useLoginModalStore, useRegisterModalStore } from '@/stores'
import { Menu } from '@/components/auth'
import { Button } from '@/components/ui/button'

interface NavigationProps {
  session: Session | null
}

const Navigation = ({ session }: NavigationProps) => {
  const loginModal = useLoginModalStore()
  const registerModal = useRegisterModalStore()

  const handleLogin = () => {
    if (registerModal.isOpen) {
      registerModal.onClose()
    }

    loginModal.onOpen()
  }

  if (session) {
    return <Menu user={session.user} />
  } else {
    return (
      <Button onClick={handleLogin} variant="outline">
        ログイン
      </Button>
    )
  }
}

export default Navigation
