'use client'

import { ModalContainer } from '@/components/container'
import { useUserSearchModal } from '@/stores'

export const UserSearchModal = () => {
  const { isOpen, onClose, content } = useUserSearchModal()

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose}>
      {content}
    </ModalContainer>
  )
}
