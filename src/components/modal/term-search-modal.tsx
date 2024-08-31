'use client'

import { ModalContainer } from '@/components/container'
import { useTermSearchModal } from '@/stores'

export const TermSearchModal = () => {
  const { isOpen, onClose, content } = useTermSearchModal()

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose}>
      {content}
    </ModalContainer>
  )
}
