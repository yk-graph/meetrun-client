'use client'

import { ModalContainer } from '@/components/container'
import { useContentModal } from '@/stores'

export const ContentModal = () => {
  const { isOpen, onClose, content } = useContentModal()

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose}>
      {content}
    </ModalContainer>
  )
}
