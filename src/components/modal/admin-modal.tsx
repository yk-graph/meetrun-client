'use client'

import { ModalContainer } from '@/components/container'
import { useAdminModal } from '@/stores'

export const AdminModal = () => {
  const { isOpen, onClose, content } = useAdminModal()

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose}>
      {content}
    </ModalContainer>
  )
}
