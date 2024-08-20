'use client'

import { ModalContainer } from '@/components/container'
import { useGymModal } from '@/stores'

export const GymModal = () => {
  const { isOpen, onClose, content } = useGymModal()

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose}>
      {content}
    </ModalContainer>
  )
}
