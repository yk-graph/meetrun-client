'use client'

import { ModalContainer } from '@/components/container'
import { useEditModal } from '@/stores'

export const EditModal = () => {
  const { isOpen, onClose, content } = useEditModal()

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose}>
      {content}
    </ModalContainer>
  )
}
