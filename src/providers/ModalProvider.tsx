'use client'

import { BaseModal } from '@/components/modals'
import { useAuthModal } from '@/stores'

export const ModalProvider = () => {
  const { isOpen, onClose, content } = useAuthModal()

  return (
    <BaseModal isOpen={isOpen} onClose={onClose}>
      {content}
    </BaseModal>
  )
}
