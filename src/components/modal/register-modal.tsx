'use client'

import { ModalBaseContainer } from '@/components/container'
import { RegisterProvider } from '@/components/form'
import { PasswordInput, TextInput } from '@/components/field-value-input'
import { useRegisterModal } from '@/stores'

export const RegisterModal = () => {
  const { isOpen, onClose } = useRegisterModal()

  return (
    <ModalBaseContainer isOpen={isOpen} onClose={onClose}>
      <RegisterProvider>
        <TextInput name="email" label="email" type="email" placeholder="example@sample.com" />
      </RegisterProvider>
    </ModalBaseContainer>
  )
}
