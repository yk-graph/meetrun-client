'use client'

import { Menu } from '@/components/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useLoginModal, useRegisterModal } from '@/stores'
import { SafeUser } from '@/types/safe-user'
interface UserNavProps {
  user: SafeUser | null
  isOffset: boolean
}

const UserNav = ({ user, isOffset }: UserNavProps) => {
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
      <Button
        onClick={handleLogin}
        className={cn(
          isOffset
            ? 'bg-white border-2 text-primary hover:bg-primary/10'
            : 'bg-transparent border border-white hover:bg-white/10'
        )}
      >
        ログイン
      </Button>
    )
  }
}

export default UserNav
