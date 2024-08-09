'use client'

import { ModalContainer } from '@/components/container'
import { RegisterForm } from '@/components/form'
import { useRegisterModal } from '@/stores'

export const RegisterModal = () => {
  const registerModal = useRegisterModal()

  return (
    <ModalContainer isOpen={registerModal.isOpen} onClose={registerModal.onClose}>
      <RegisterForm />
    </ModalContainer>
  )
}
