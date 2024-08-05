'use client'

import { FormContainer, ModalContainer } from '@/components/container'
import { LoginForm } from '@/components/form'
import { useLoginModal, useRegisterModal } from '@/stores'

export const LoginModal = () => {
  const loginModal = useLoginModal()
  const registerModal = useRegisterModal()

  const handleToggle = () => {
    loginModal.onClose()
    registerModal.onOpen()
  }

  return (
    <ModalContainer isOpen={loginModal.isOpen} onClose={loginModal.onClose}>
      <FormContainer
        title="ログイン"
        footer={
          <button className="text-sm" onClick={handleToggle}>
            メンバー登録はこちら
          </button>
        }
      >
        <LoginForm />
      </FormContainer>
    </ModalContainer>
  )
}
