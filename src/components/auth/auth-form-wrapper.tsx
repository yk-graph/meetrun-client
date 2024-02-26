'use client'

import { useLoginModalStore, useRegisterModalStore } from '@/stores'
import { Button } from '@/components/ui/button'

interface AuthFormWrapperProps {
  children: React.ReactNode
  headerLabel: string
  footerLabel: string
}

const AuthFormWrapper = ({ children, headerLabel, footerLabel }: AuthFormWrapperProps) => {
  const loginModal = useLoginModalStore()
  const registerModal = useRegisterModalStore()

  const handleToggleAuth = () => {
    if (loginModal.isOpen) {
      loginModal.onClose()
      registerModal.onOpen()
    } else {
      registerModal.onClose()
      loginModal.onOpen()
    }
  }

  return (
    <div className="flex flex-col gap-y-4">
      <div className="text-2xl text-center font-bold">{headerLabel}</div>
      <div>{children}</div>
      <Button size="sm" variant="link" className="text-center" onClick={handleToggleAuth}>
        {footerLabel}
      </Button>
    </div>
  )
}

export default AuthFormWrapper
