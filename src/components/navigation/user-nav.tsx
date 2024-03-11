'use client'

import { Menu } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import { useLoginModal, useRegisterModal } from '@/stores'
import { SafeUser } from '@/types/safe-user'

interface UserNavProps {
  user: SafeUser | null
}

const UserNav = ({ user }: UserNavProps) => {
  const loginModal = useLoginModal()
  const registerModal = useRegisterModal()

  const handleLogin = () => {
    if (registerModal.isOpen) {
      registerModal.onClose()
    }

    loginModal.onOpen()
  }

  if (user) {
    return <Menu user={user} />
  } else {
    return (
      <Button onClick={handleLogin} variant="outline">
        ログイン
      </Button>
    )
  }
}

export default UserNav
