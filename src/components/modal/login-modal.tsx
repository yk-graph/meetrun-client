'use client'

import { ModalContainer } from '@/components/container'
import { LoginForm } from '@/components/form'
import { useLoginModal } from '@/stores'

export const LoginModal = () => {
  const { isOpen, onClose } = useLoginModal()

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose}>
      <LoginForm />
    </ModalContainer>
  )
}
