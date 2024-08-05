'use client'

import { FormContainer, ModalContainer } from '@/components/container'
import { RegisterForm } from '@/components/form'
import { useRegisterModal } from '@/stores'

export const RegisterModal = () => {
  const { isOpen, onClose } = useRegisterModal()

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose}>
      <FormContainer title="メンバー登録">
        <RegisterForm />
      </FormContainer>
    </ModalContainer>
  )
}
