'use client'

import { FormContainer, ModalContainer } from '@/components/container'
import { RegisterForm } from '@/components/form'
import { useLoginModal, useRegisterModal } from '@/stores'

export const RegisterModal = () => {
  const loginModal = useLoginModal()
  const registerModal = useRegisterModal()

  const handleToggle = () => {
    registerModal.onClose()
    loginModal.onOpen()
  }

  return (
    <ModalContainer isOpen={registerModal.isOpen} onClose={registerModal.onClose}>
      <FormContainer
        title="メンバー登録"
        footer={
          <button className="text-sm" onClick={handleToggle}>
            アカウントをお持ちの方はこちら
          </button>
        }
      >
        <RegisterForm />
      </FormContainer>
    </ModalContainer>
  )
}
