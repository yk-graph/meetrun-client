'use client'

import { ModalBaseContainer } from '@/components/container'
import { LoginProvider } from '@/components/form'
import { PasswordInput, TextInput } from '@/components/field-value-input'
import { useLoginModal } from '@/stores'

export const LoginModal = () => {
  const { isOpen, onClose } = useLoginModal()

  return (
    <ModalBaseContainer isOpen={isOpen} onClose={onClose}>
      <LoginProvider>
        <TextInput name="email" label="email" type="email" placeholder="example@sample.com" />
        <PasswordInput name="password" label="password" />
      </LoginProvider>
    </ModalBaseContainer>
  )
}
