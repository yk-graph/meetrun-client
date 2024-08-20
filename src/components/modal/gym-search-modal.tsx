'use client'

import { ModalContainer } from '@/components/container'
import { useGymSearchModal } from '@/stores'

export const GymSearchModal = () => {
  const { isOpen, onClose, content } = useGymSearchModal()

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose}>
      {content}
    </ModalContainer>
  )
}
