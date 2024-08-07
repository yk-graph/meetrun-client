'use client'

import { FormContainer, ModalContainer } from '@/components/container'
import { LoginForm } from '@/components/form'
import { useEditModal } from '@/stores'

export const EditModal = () => {
  const { isOpen, onClose } = useEditModal()

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose}>
      <div>モーダル！！</div>
    </ModalContainer>
  )
}
