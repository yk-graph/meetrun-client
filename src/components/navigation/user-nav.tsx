'use client'

import type { Session } from 'next-auth'

import { Menu } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import { useLoginModal, useRegisterModal } from '@/stores'

interface UserNavProps {
  session: Session | null
}

const UserNav = ({ session }: UserNavProps) => {
  const loginModal = useLoginModal()
  const registerModal = useRegisterModal()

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

export default UserNav
